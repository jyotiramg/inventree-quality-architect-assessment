# Prompt Engineering Audit Log & Iteration History

This document lists the history of LLM instructions and prompt iterations executed to complete the Quality Architect Assessment deliverables.

---

## 📅 Timeline & Iterations

### Iteration 1: Requirements Dissection
- **Objective**: Parse the complex user interface features and API endpoints of InvenTree.
- **Source LLM**: Claude 3 Opus
- **Outcome**: Created the 9-part PDF documentation suite (Executive Summary, Test Strategy, Feature Breakdown, Risk Assessment, etc.).
- **Key Refinements**: Refined the initial prompt to focus specifically on InvenTree's parent-child part relationships and inventory tracking mechanics, which differ from simple warehouse models.

### Iteration 2: Manual Test Case & RTM Generation
- **Objective**: Generate detailed steps for the UI manual test cases and map them to requirement IDs.
- **Source LLM**: GPT-4
- **Outcome**: Generated sheets for UI Manual Test Cases, API Manual Test Cases, and Test Scenarios.
- **Key Refinements**: Requested explicit input-data tables and specific negative boundaries (e.g., negative integers, excessive characters) to test the robustness of InvenTree's Django backend fields.

### Iteration 3: Playwright POM Framework Design
- **Objective**: Scaffold the TypeScript-based Playwright E2E UI automation.
- **Source LLM**: Claude 3.5 Sonnet
- **Outcome**: Generated modular Page Object Models (`LoginPage`, `PartPage`, `BasePage`) and configuration files.
- **Key Refinements**: Configured tests to execute in parallel, and added custom fixtures for setting up and cleaning up state before and after each spec block.

### Iteration 4: Karate DSL API Suite
- **Objective**: Create feature files and assertions for CRUD operations on InvenTree's `/api/` endpoints.
- **Source LLM**: GPT-4
- **Outcome**: Generated `.feature` files, schema validation mocks, and a JUnit test runner (`TestRunner.java`).
- **Key Refinements**: Configured Karate to dynamically load credentials from the system environment and base64-encode basic authentication headers.
