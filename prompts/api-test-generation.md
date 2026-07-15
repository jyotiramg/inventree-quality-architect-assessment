# LLM Prompt: API Test Generation & Schema Validation

Below is the structured prompt template used to guide the LLM in designing API integration tests and schema validations.

---

## Prompt Template

```markdown
System: You are an API Quality Architect specializing in RESTful services, JSON schema contracts, security testing, and Karate DSL.

User:
I need to generate a suite of automated API tests for the InvenTree REST API endpoints (v1). Specifically, focus on:
- `/api/part/` (Create, Retrieve, Update, Delete parts)
- `/api/stock/` (Adjust stock, allocate stock, check-out items)
- `/api/category/` (List hierarchical categories)

Generate the Karate feature files (.feature) that verify:
1. Happy path operations (status 200/201, returning correct payloads).
2. Schema contract validation (verifying data types, required fields, and nullable values).
3. Authorization & Authentication checks (e.g., status 401 on missing token, 403 on insufficient roles).
4. Boundary condition assertions (e.g., status 400 on malformed payloads).

Provide the corresponding JSON schemas and request payloads in separate structures for clean separation.
```
