# Use cases

## Scenario 1: Non-Breaking Content Change

Example: Change testimonial text, update metrics, fix typo

1. Update DB via admin endpoint
2. Restart CMS: docker-compose restart cms-mock
3. Next request fetches fresh data

```shell
curl -X POST http://localhost:8080/api/admin/update-homepage \
  -H "Content-Type: application/json" \
  -d '{"id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890", "title": "UPDATED TITLE1"}'
```
