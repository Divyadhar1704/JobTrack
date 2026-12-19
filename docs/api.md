# JobTrack API

The API is served from `http://localhost:5000` by default. Requests and
responses use JSON unless noted otherwise.

## Health

`GET /api/health`

Returns `{ "status": "ok", "service": "jobtrack-api" }`.

## Applications

### List and filter

`GET /api/jobs`

Optional query parameters:

| Parameter | Values | Description |
| --- | --- | --- |
| `q` | Text, up to 100 characters | Case-insensitive company, role, and location search |
| `status` | `Applied`, `Interview`, `Offer`, `Rejected`, `Withdrawn` | Filter by application status |
| `sortBy` | `company`, `role`, `appliedDate`, `status`, `createdAt` | Sort field; defaults to `appliedDate` |
| `order` | `asc`, `desc` | Sort direction; defaults to `desc` |

Returns `{ "jobs": [...] }`.

### Dashboard statistics

`GET /api/jobs/stats`

Returns `{ "stats": { "total", "byStatus", "interviews", "offers" } }`.
`byStatus` includes a count for each supported status, including zero counts.

### Read one

`GET /api/jobs/:id`

Returns `{ "job": {...} }`. Invalid IDs return `400`; missing records return
`404`.

### Create

`POST /api/jobs`

`company` and `role` are required. The remaining fields are optional:

```json
{
  "company": "Acme",
  "role": "Software Engineer",
  "location": "Remote",
  "jobType": "Full-time",
  "salary": "$90k-$110k",
  "appliedDate": "2026-12-18",
  "status": "Applied",
  "website": "https://example.com/jobs/1",
  "description": "Role details",
  "notes": "Follow up next week",
  "interviewDate": "2026-12-29"
}
```

Valid `jobType` values are `Full-time`, `Part-time`, `Contract`, `Internship`,
`Temporary`, and `Other`. Status defaults to `Applied`; job type defaults to
`Other`; application date defaults to the current date. Dates use ISO 8601.

Returns `201` and `{ "job": {...} }`.

### Update

`PUT /api/jobs/:id`

Accepts one or more supported fields from the create body. Unknown fields and
empty updates are rejected. Returns `{ "job": {...} }`.

### Delete

`DELETE /api/jobs/:id`

Returns `204` with no response body.

## Errors

Validation errors return `400` with a message and, where applicable, an `errors`
array. Missing records/routes return `404`; record conflicts return `409`;
unexpected server errors return a generic `500` message.
