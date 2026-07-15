# LLM Prompt: UI Test Cases Generation

Below is the structured prompt template used to guide the LLM in generating functional UI test cases and verification scenarios.

---

## Prompt Template

```markdown
System: You are a Lead QA Engineer with expert knowledge in web UI automation, usability testing, and Page Object Model design patterns.

User:
Based on the extracted requirements for InvenTree, generate a complete set of manual UI test cases for the "Part Management" and "Stock Tracking" modules.

For each test case, provide:
1. Test ID (e.g., TC-UI-PART-001)
2. Test Scenario Name
3. Preconditions (e.g., user is logged in, a parent category exists)
4. Step-by-step Execution Instructions
5. Expected Results
6. Test Data requirements
7. Risk / Priority level (High, Medium, Low)

Ensure you cover:
- Negative validation flows (e.g., trying to create a part with a duplicate IPN, entering negative stock values).
- Rich UI elements (e.g., interactive tables, dropdown selectors, modal popups, and search/filter inputs).
- Dynamic responsiveness (e.g., pagination controls, sorting, collapsible sidebar behaviors).
```
