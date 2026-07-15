# InvenTree Quality Architect Assessment

[![Test Suite](https://img.shields.io/badge/test--suite-Playwright%20%7C%20Karate%20DSL-blueviolet)](https://github.com/inventree/InvenTree)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Docker](https://img.shields.io/badge/Docker-Enabled-blue)](docker/README.md)

Welcome to the **InvenTree Quality Architect Assessment** repository. This project establishes a comprehensive, industry-grade quality engineering framework for **InvenTree**—an open-source, web-based inventory management system designed for lightweight manufacturing, parts tracking, and stock control.

This repository serves as a showcase of a modern, multi-layered QA architecture combining requirement analysis, manual testing assets, and automated end-to-end (E2E) and API test frameworks.

---

## 📂 Repository Structure

The project is structured logically to separate documentation, test planning artifacts, test data, manual test scripts, and automated test frameworks:

```text
inventree-quality-architect-assessment/
├── README.md                           # Main project overview and getting started guide
├── LICENSE                             # MIT License
├── .gitignore                          # Git ignore patterns for Node, Maven, and OS files
│
├── docs/                               # QA Strategy and Analysis Documents
│   ├── 01_Executive_Summary.docx       # QA vision, goals, and architectural highlights
│   ├── 02_Requirement_Analysis.docx    # Deep dive into InvenTree features and user stories
│   ├── 03_Test_Strategy.docx           # Automation patterns, environments, and tooling decisions
│   ├── 04_Feature_Breakdown.docx       # Detailed breakdown of Parts, Categories, and Stock items
│   ├── 05_Risk_Assessment.docx         # Technical and operational risks with mitigation plans
│   ├── 06_Assumptions_and_Dependencies.docx # System scope, limitations, and environment details
│   ├── 07_NFR_Testing.docx             # Performance, security, and accessibility test approach
│   ├── 08_Test_Execution_Strategy.docx # CI/CD integration, defect lifecycle, and test gates
│   └── 09_Final_Test_Report.docx       # Summary of test runs, metrics, and quality sign-off
│
├── RTM/                                # Requirement Traceability Matrix
│   └── Requirement_Traceability_Matrix.xlsx # Excel matrix mapping requirements to test cases
│
├── test-data/                          # Data files for import/seeding and testing
│   ├── Parts.csv                       # Part templates for bulk import tests
│   ├── Categories.csv                  # Multi-level category hierarchy imports
│   ├── Parameters.csv                  # Specification parameter test values
│   ├── Revisions.csv                   # Revision history and tracking entries
│   └── Sample_Test_Data.xlsx           # Consolidated Excel sample datasets
│
├── manual-test-cases/                  # Manual test designs and scenario lists
│   ├── UI_Manual_Test_Cases.xlsx       # Step-by-step UI manual test suite
│   ├── API_Manual_Test_Cases.xlsx      # API endpoint verification scenarios
│   └── Test_Scenarios.xlsx             # High-level end-to-end user workflows
│
├── automation/                         # Test Automation Frameworks
│   ├── ui-playwright/                  # Playwright + TypeScript E2E UI Test Framework
│   │   ├── package.json                # Node dependencies and scripts
│   │   ├── playwright.config.ts        # Playwright test execution config
│   │   ├── pages/                      # Page Object Models (POM)
│   │   ├── tests/                      # UI test specs (E2E workflows, auth, part creation)
│   │   ├── utils/                      # Helper methods (auth helpers, date formatters)
│   │   ├── fixtures/                   # Custom Playwright fixtures
│   │   └── reports/                    # Generated test execution reports
│   │
│   └── api-karate/                     # Karate DSL API Test Framework
│       ├── pom.xml                     # Maven configuration & dependency manager
│       ├── karate-config.js            # Environment and global variables config
│       ├── features/                   # API test definitions (Gherkin syntax)
│       ├── payloads/                   # JSON payloads for POST/PUT requests
│       ├── schemas/                    # JSON Schema files for API contract verification
│       ├── runners/                    # JUnit runners for launching Karate tests
│       └── reports/                    # Cucumber-style Karate reports
│
├── prompts/                            # AI-Assisted Engineering Prompt Logs
│   ├── requirement-analysis.md         # Prompts used for unpacking requirements
│   ├── ui-test-generation.md           # Prompts used for designing UI test cases
│   ├── api-test-generation.md          # Prompts used for Karate API test structures
│   ├── automation-generation.md        # Prompts used for generating Playwright/Karate code
│   └── prompt-history.md               # Audit log of interactions with LLMs (Claude, GPT-4)
│
├── evidence/                           # Proof of testing and artifacts validation
│   ├── AI_Conversation.pdf             # Exported chat logs with AI assistants
│   ├── Cursor_Screenshots/             # Screenshots of code generation and execution
│   ├── Claude_Output/                  # Raw text files of Claude responses
│   └── ChatGPT_Output/                 # Raw text files of ChatGPT responses
│
├── video/                              # Demo materials
│   ├── assessment_demo.mp4             # Screen recording demonstrating the test run
│   └── demo_script.md                  # Script and notes for the demo video
│
└── docker/                             # Local Sandbox Environment
    ├── docker-compose.yml              # Local containerized setup for InvenTree
    └── setup.md                        # Quickstart instructions for the local environment
```

---

## 🚀 Quick Start

### 1. Spin up the Local InvenTree Application
To execute tests locally, spin up InvenTree using Docker:
```bash
cd docker
# Follow instructions in docker/setup.md to build and start the environment
docker-compose up -d
```
Once up, access the application at `http://localhost:8000`.

### 2. UI Test Automation (Playwright + TypeScript)
Navigate to the Playwright directory, install dependencies, and run tests:
```bash
cd automation/ui-playwright
npm install
# Run tests in headless mode
npx playwright test
# Run tests with HTML report view
npx playwright show-report
```

### 3. API Test Automation (Karate DSL)
Karate tests require **Java SDK 17+** and **Maven 3.8+**.
Navigate to the Karate folder and run:
```bash
cd automation/api-karate
mvn test
```
Reports will be generated under `automation/api-karate/target/karate-reports/karate-summary.html`.

---

## 🛠 Tech Stack and Decisions

- **UI Automation: Playwright**: Selected for its exceptional speed, built-in auto-waiting, visual regression testing support, and native API request context sharing. Written in TypeScript using Page Object Models (POM) for clean maintenance.
- **API Automation: Karate DSL**: Chosen for its codeless approach to API assertions. Karate treats HTTP requests as native Gherkin operations, simplifying contract validation and schema compliance.
- **Reporting: Playwright HTML Report & Karate Cucumber Reports**: Provides interactive, detailed, step-by-step logs with screenshots on failure.
- **Sandbox: Docker Compose**: Guarantees a deterministic state for test execution, isolating the database and worker nodes.

---

## 📝 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
