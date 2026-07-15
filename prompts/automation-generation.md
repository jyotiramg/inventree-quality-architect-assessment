# LLM Prompt: Automation Code Generation

Below is the structured prompt template used to guide the LLM in generating production-grade test automation code.

---

## Prompt Template

```markdown
System: You are an expert Test Automation Developer with advanced capabilities in Playwright, TypeScript, Node.js, and Java/Karate.

User:
Generate the code structure for our InvenTree Playwright UI automation suite.
I need:
1. A base `PageObject` class (`BasePage.ts`) managing common page interactions, alerts, and navigation.
2. A `LoginPage.ts` class handling authentication, verifying successful logins, and managing session states.
3. A `PartPage.ts` class that implements actions to create parts, search for parts, edit parameters, and verify deletion.
4. A complete E2E test file (`part-management.spec.ts`) that implements:
   - Login flow using saved session state or credentials.
   - Happy path: Creation of a Part, searching for it in the UI, and verifying its parameters.
   - Deletion of the created Part.

Ensure the code uses:
- Modern Playwright features (e.g., locator-based syntax, auto-waiting assertions).
- TypeScript typing for safety and clean IDE auto-completion.
- Solid coding principles (DRY, clean abstractions).
```
