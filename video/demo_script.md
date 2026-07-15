# Demo Video Script & Walkthrough

This document outlines the demo script, narration, and step-by-step actions for recording the **InvenTree Quality Architect Assessment Demo** (`video/assessment_demo.mp4`).

---

## 🎬 Video Overview
- **Duration**: ~5 Minutes
- **Target Audience**: Quality Engineering Directors, Team Leads, and Project Stakeholders
- **Objective**: Demonstrate the QA framework, manual test suites, automated E2E UI testing using Playwright, and automated API testing using Karate.

---

## 📝 Script Walkthrough

### 1. Introduction (0:00 - 0:45)
- **Visual**: Show the repository structure in VS Code and the project's README.
- **Narrator Script**:
  > "Hello and welcome to the InvenTree Quality Architect Assessment demo. In this walkthrough, I will show you the end-to-end quality engineering framework built for InvenTree—an open-source inventory management platform. We will review our requirement analysis, the manual test design repository, and run both our automated UI and API test suites."

### 2. QA Strategy & Requirement Traceability (0:45 - 1:30)
- **Visual**: Open `docs/03_Test_Strategy.docx` and `RTM/Requirement_Traceability_Matrix.xlsx`.
- **Narrator Script**:
  > "First, we established a rigorous QA strategy. Our Requirement Traceability Matrix maps key business rules like Part Hierarchies, Stock Allocations, and Role-Based Access Controls directly to our manual and automated test cases. This ensures 100% feature coverage and clear traceability."

### 3. Manual Test Cases & Data Templates (1:30 - 2:15)
- **Visual**: Show `manual-test-cases/UI_Manual_Test_Cases.xlsx` and `test-data/Parts.csv`.
- **Narrator Script**:
  > "Our manual test suite contains step-by-step UI actions and negative validation scenarios. We've also created structured test data sheets—such as Parts.csv and Categories.csv—which allow teams to quickly seed the database or run bulk import validations."

### 4. Playwright UI Automation Run (2:15 - 3:30)
- **Visual**: Open terminal, run `npm run test` inside `automation/ui-playwright`, and show the browser spawning or test running. Then, open `reports/html-report/index.html`.
- **Narrator Script**:
  > "Now, let's look at the UI automation. We are using Playwright with TypeScript and the Page Object Model pattern. As I run the test suite, Playwright launches chromium, firefox, and webkit browsers in parallel, executes our end-to-end tests for creating, searching, and deleting parts, and generates this detailed HTML report. We can see that all tests passed successfully with video captures saved for defect reporting."

### 5. Karate API Automation Run (3:30 - 4:30)
- **Visual**: In the terminal, navigate to `automation/api-karate` and run `mvn test`. Show the test execution in the console, then open the Karate Cucumber report in a browser.
- **Narrator Script**:
  > "Next, we have our API automated suite using Karate DSL. It tests REST endpoints for schema compliance, HTTP codes, and authentication. Because Karate features use Gherkin syntax, it is highly readable for both developers and QA engineers. Running the maven command builds our project, runs the specs, and outputs a complete reporting dashboard showing every API response, request payload, and response header."

### 6. Conclusion (4:30 - 5:00)
- **Visual**: Bring up the main README.md again.
- **Narrator Script**:
  > "In summary, this Quality Architect framework guarantees code quality, prevents regression issues, and establishes a clear pipeline for CI/CD automation. Thank you for watching."
