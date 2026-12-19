const mongoose = require("mongoose");
const request = require("supertest");
const createApp = require("../app");
const Job = require("../models/Job");

const firstId = "64b000000000000000000001";

function createTestModel() {
  const records = [];
  let sequence = 1;

  function findMatches(filter) {
    return records.filter((job) => {
      if (filter.status && job.status !== filter.status) return false;
      if (
        filter.$or &&
        !filter.$or.some((condition) =>
          Object.values(condition).some((expression) =>
            expression.test(`${job.company} ${job.role} ${job.location || ""}`),
          ),
        )
      ) {
        return false;
      }
      return true;
    });
  }

  return {
    records,
    find: jest.fn((filter) => ({
      sort: jest.fn(async (sort) => {
        const [field, direction] = Object.entries(sort)[0];
        return findMatches(filter).sort((left, right) => {
          const a = left[field] ?? "";
          const b = right[field] ?? "";
          return (a < b ? -1 : a > b ? 1 : 0) * direction;
        });
      }),
    })),
    findById: jest.fn(async (id) => records.find((job) => job._id === id) || null),
    create: jest.fn(async (values) => {
      if (values.company === "Conflict") {
        const error = new Error("duplicate key details");
        error.code = 11000;
        throw error;
      }
      const job = {
        ...values,
        _id: sequence === 1 ? firstId : `64b${String(sequence).padStart(21, "0")}`,
        createdAt: new Date("2026-12-18T00:00:00.000Z"),
      };
      sequence += 1;
      records.push(job);
      return job;
    }),
    findByIdAndUpdate: jest.fn(async (id, values) => {
      const job = records.find((record) => record._id === id);
      if (job) Object.assign(job, values);
      return job || null;
    }),
    findByIdAndDelete: jest.fn(async (id) => {
      const index = records.findIndex((job) => job._id === id);
      return index < 0 ? null : records.splice(index, 1)[0];
    }),
    countDocuments: jest.fn(async () => records.length),
    aggregate: jest.fn(async () => {
      const counts = records.reduce((result, job) => {
        result[job.status] = (result[job.status] || 0) + 1;
        return result;
      }, {});
      return Object.entries(counts).map(([_id, count]) => ({ _id, count }));
    }),
  };
}

let model;
let app;

beforeEach(() => {
  model = createTestModel();
  app = createApp({ JobModel: model });
});

describe("JobTrack API", () => {
  test.each([
    "https://jobtrack-frontend-chmv.onrender.com",
    "http://localhost:5173",
  ])("allows the configured frontend origin %s", async (origin) => {
    await request(app)
      .get("/api/health")
      .set("Origin", origin)
      .expect(200)
      .expect("Access-Control-Allow-Origin", origin);
  });

  test("does not allow arbitrary origins", async () => {
    const response = await request(app)
      .get("/api/health")
      .set("Origin", "https://untrusted.example")
      .expect(200);

    expect(response.headers["access-control-allow-origin"]).toBeUndefined();
  });

  test("reports service health", async () => {
    await request(app)
      .get("/api/health")
      .expect(200)
      .expect(({ body }) => expect(body).toEqual({ status: "ok", service: "jobtrack-api" }));
  });

  test("creates an application with supported fields", async () => {
    const response = await request(app)
      .post("/api/jobs")
      .send({
        company: "Acme",
        role: "Software Engineer",
        location: "Remote",
        jobType: "Full-time",
        salary: "$95k",
        appliedDate: "2026-12-18",
        status: "Applied",
        website: "https://example.com/jobs/1",
        description: "Build useful software.",
        notes: "Follow up next week.",
        interviewDate: "2026-12-29",
      })
      .expect(201);

    expect(response.body.job.company).toBe("Acme");
    expect(response.body.job.status).toBe("Applied");
    expect(response.body.job.interviewDate).toContain("2026-12-29");
    expect(model.records).toHaveLength(1);
    expect(model.records[0].appliedDate).toBeInstanceOf(Date);
  });

  test("filters and sorts applications by search text and status", async () => {
    await request(app).post("/api/jobs").send({ company: "Beta", role: "Designer", status: "Applied" });
    await request(app).post("/api/jobs").send({ company: "Acme", role: "Engineer", status: "Interview" });
    await request(app).post("/api/jobs").send({ company: "Acme Labs", role: "Analyst", status: "Applied" });

    const response = await request(app)
      .get("/api/jobs")
      .query({ q: "Acme", status: "Applied", sortBy: "company", order: "asc" })
      .expect(200);

    expect(response.body.jobs).toHaveLength(1);
    expect(response.body.jobs[0].company).toBe("Acme Labs");

    const literalSearch = await request(app).get("/api/jobs?q=.*").expect(200);
    expect(literalSearch.body.jobs).toHaveLength(0);
  });

  test("supports read, update, and delete by ID", async () => {
    await request(app).post("/api/jobs").send({ company: "Northwind", role: "Intern" }).expect(201);

    await request(app).get(`/api/jobs/${firstId}`).expect(200).expect(({ body }) => {
      expect(body.job.company).toBe("Northwind");
    });

    await request(app)
      .put(`/api/jobs/${firstId}`)
      .send({ status: "Interview", notes: "Technical interview" })
      .expect(200)
      .expect(({ body }) => {
        expect(body.job.status).toBe("Interview");
        expect(body.job.notes).toBe("Technical interview");
      });

    await request(app).delete(`/api/jobs/${firstId}`).expect(204);
    expect(model.records).toHaveLength(0);
  });

  test("returns dashboard status totals", async () => {
    await request(app).post("/api/jobs").send({ company: "One", role: "Engineer", status: "Applied" });
    await request(app).post("/api/jobs").send({ company: "Two", role: "Designer", status: "Interview" });
    await request(app).post("/api/jobs").send({ company: "Three", role: "Analyst", status: "Offer" });

    await request(app)
      .get("/api/jobs/stats")
      .expect(200)
      .expect(({ body }) => {
        expect(body.stats).toMatchObject({
          total: 3,
          interviews: 1,
          offers: 1,
          byStatus: { Applied: 1, Interview: 1, Offer: 1, Rejected: 0, Withdrawn: 0 },
        });
      });

    await request(app)
      .get("/api/jobs")
      .expect(200)
      .expect(({ body }) => {
        expect(body.jobs).toHaveLength(3);
        expect(body.jobs.map((job) => job.company)).toEqual(
          expect.arrayContaining(["One", "Two", "Three"]),
        );
      });
  });

  test("rejects invalid fields, values, IDs, and empty updates", async () => {
    await request(app).post("/api/jobs").send({ company: "Acme" }).expect(400);
    await request(app)
      .post("/api/jobs")
      .send({ company: "Acme", role: "Engineer", status: "Unknown" })
      .expect(400);
    await request(app)
      .post("/api/jobs")
      .send({ company: "Acme", role: "Engineer", website: "javascript:alert(1)" })
      .expect(400);
    await request(app)
      .post("/api/jobs")
      .send({ company: "Acme", role: "Engineer", isAdmin: true })
      .expect(400);
    await request(app).put("/api/jobs/not-an-object-id").send({ status: "Offer" }).expect(400);
    await request(app).put(`/api/jobs/${firstId}`).send({}).expect(400);
    await request(app).get("/api/jobs?status=unknown").expect(400);
  });

  test("returns not-found and conflict responses", async () => {
    const id = new mongoose.Types.ObjectId().toString();
    await request(app).get(`/api/jobs/${id}`).expect(404);
    await request(app).put(`/api/jobs/${id}`).send({ status: "Offer" }).expect(404);
    await request(app).delete(`/api/jobs/${id}`).expect(404);
    await request(app).get("/api/unknown").expect(404);

    const conflict = await request(app)
      .post("/api/jobs")
      .send({ company: "Conflict", role: "Engineer" })
      .expect(409);
    expect(conflict.body.message).not.toContain("duplicate key details");
  });

  test("returns a client error for malformed JSON", async () => {
    await request(app).post("/api/jobs").set("Content-Type", "application/json").send("{").expect(400);
  });
});

describe("Job model", () => {
  test("requires company and role, defaults status, and rejects invalid statuses", () => {
    const missing = new Job({});
    expect(missing.validateSync().errors.company).toBeDefined();
    expect(missing.validateSync().errors.role).toBeDefined();

    const valid = new Job({ company: " Acme ", role: " Engineer " });
    expect(valid.validateSync()).toBeUndefined();
    expect(valid.company).toBe("Acme");
    expect(valid.status).toBe("Applied");

    const invalid = new Job({ company: "Acme", role: "Engineer", status: "Unknown" });
    expect(invalid.validateSync().errors.status).toBeDefined();
  });
});
