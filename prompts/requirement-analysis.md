# LLM Prompt: Requirement Analysis & Feature Extraction

Below is the structured prompt template used to guide the LLM in analyzing the InvenTree requirement documents, performing functional breakdown, and preparing the test coverage matrix.

---

## Prompt Template

```markdown
System: You are an expert Principal QA Architect specializing in enterprise ERP, inventory, and warehouse management systems. Your goal is to dissect system requirements and create highly detailed, structured test requirements.

User:
I am preparing a QA strategy and test coverage matrix for "InvenTree" (an open-source inventory management platform). 
I need you to analyze the project documentation and extract:
1. Core Functional Areas (e.g., Part Management, Stock Control, Build Orders, Purchases, Sales).
2. Key User Personas (e.g., Inventory Manager, Production Engineer, Purchasing Agent, Sales Clerk, Administrator).
3. Detailed functional requirements, constraints, and business rules for each feature.
4. Edge cases, boundary values, and state transition pathways (e.g., stock item moving from 'In Stock' -> 'Reserved' -> 'Shipped' -> 'Returned').

Please output the analysis in a structured format suitable for conversion into a Requirement Traceability Matrix (RTM) and a Feature Breakdown document.

Focus heavily on:
- Parent/Child part relationships.
- Stock allocation rules for build assemblies.
- Data validation rules (e.g., uniqueness of Part IPN, numerical limits on quantities).
- Non-functional requirements (security/role-based access, concurrency, and performance under peak load).
```
