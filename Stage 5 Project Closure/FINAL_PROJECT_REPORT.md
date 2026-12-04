# MAMAR — Final Project Closure Report

**Project:** MAMAR — Temporary Traffic Control Management Platform\
**Stage:** Stage 5 — Project Closure\
**Project Team:** Razan Kashr, Kayan Alnazari, Shouq Alqarni, Jana Alhazmi

---

# 1. Project Results & Objectives Evaluation

## 1.1 Project Overview

MAMAR is a GIS-based B2B platform designed to streamline temporary traffic control operations by connecting contractors with traffic control service providers.

The platform centralizes project management, geographic work-zone mapping, service requests, quotations, provider selection, field execution documentation, and project monitoring within an integrated digital workflow.

The Minimum Viable Product (MVP) was developed through an Agile approach, with functionality evaluated using automated testing, manual User Acceptance Testing (UAT), and production deployment verification.

## 1.2 Initial Objectives vs. Final Outcomes

The project's achievements were evaluated against the SMART objectives established in the Stage 2 Project Charter.

| **Initial Objective**                                                                                                                                                     | **Final Outcome**                                                                                                                                 | **Status** |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Develop and integrate six core MVP features: user authentication, project creation, work-zone mapping, service requests, provider selection, and project status tracking. | Six core capabilities are reported as implemented; the QA report and UAT evidence document the tested operational workflow.                                               | Achieved within tested scope |
| Implement a field documentation workflow allowing providers to record site information, attach photos, and update implementation status.                                  | Field execution updates, site photo uploads, and completion documentation were implemented and verified.                                          | Achieved within tested scope |
| Complete and test an integrated end-to-end workflow covering the project's main operational stages.                                                                       | The critical workflow was validated across Contractor, Service Provider, and Field Worker roles, from project creation through completion review. | Achieved within tested scope |

The documented results support functional achievement of the three objectives within the tested MVP scope. Achievement against original deadlines is not established by the available test results.

## 1.3 MVP Features Delivered

The final MAMAR MVP includes the following capabilities:

### User Authentication and Role-Based Access

Supports role-based authentication and authorization for Contractors, Service Providers, Field Workers, and Administrators, with access permissions aligned with their designated platform responsibilities.

### Project Creation and Management

Enables contractors to create projects, manage project information, and track project status.

### GIS Work-Zone Mapping

Enables contractors to define geographic work zones through interactive ArcGIS maps. Work-zone geometry is stored in PostgreSQL and retrieved across authorized user interfaces, ensuring consistent access to project-specific spatial information. The platform also integrates geographic layers and planned traffic control device locations to support field execution and monitoring.

### Service Requests and Quotations

Enables contractors to request temporary traffic control services and service providers to submit quotations.

### Provider Selection and Assignment

Supports quotation review, provider selection, and field worker assignment.

### Field Execution and Documentation

Enables field workers to verify their location, update execution activities, and upload photographic site evidence.

### Project Monitoring and Completion

Supports project progress tracking, completion submissions, and contractor review of completed work.

### Additional MVP Integration

A payment workflow was implemented and evaluated using PayPal Sandbox. This functionality was validated in a test environment and does not represent live financial transaction processing.

## 1.4 Quality Assurance and Testing Results

The documented QA activities include separate automated test executions, integration testing, manual UAT, and deployed application checks.

### Automated Testing Results

| **Testing Category**              | **Result** |
| --------------------------------- | ---------- |
| Frontend Unit and Component Tests | 806 Passed |
| Backend Unit Tests                | 15 Passed  |
| Backend Integration Tests         | 240 Passed |
| Total Automated Tests Passed      | 1,061      |
| Reported Test Failures            | 0          |
| Frontend Statement Coverage       | 91.37%     |
| Backend Statement Coverage        | 93%        |

**Testing Notes:**

- The total of 1,061 represents the latest separately documented frontend and backend test executions.
- Frontend coverage of 91.37% was measured during an earlier execution containing 807 passing tests, rather than the subsequent 806-test execution.
- Backend automated tests used an isolated PostgreSQL test database.
- These results do not establish that both automated suites were rerun together against the final production release.

### Manual User Acceptance Testing

Manual UAT evaluated the primary business workflows across three operational roles:

- Contractor
- Service Provider
- Field Worker

The documented testing covered:

- Project creation and GIS work-zone configuration.
- Service request submission and quotation management.
- Provider selection and payment sandbox interactions.
- Field worker assignment and location verification.
- Field execution updates and site photo documentation.
- Project monitoring and completion review.

The final QA report recorded successful verification of the critical MVP workflow.

### Defect Resolution

During final testing, the team identified and resolved defects involving:

1. Navigation following quotation submission.
2. Site photo upload and visibility.
3. Service provider information displayed during completion review.

The final QA documentation reports corrections and subsequent verification of these defects. Earlier navigation and GIS gaps should not be considered closed unless a corresponding retest establishes closure.

**Reported QA Assessment: PASS — MVP Critical Workflows Validated (documented UAT scope only).** This assessment is not a certification of every feature or of the final release as a whole.

### Validation Scope and Remaining Limitations

- Automated frontend and backend results are separate snapshots; a combined regression run against the same final release is not documented.
- Earlier navigation and GIS issues require issue-specific evidence before being treated as resolved. The successful critical-path UAT does not establish exhaustive coverage of all roles or edge cases.
- Payment verification is limited to PayPal Sandbox. Commercial readiness, security assurance, performance and scalability are outside the demonstrated testing scope.

## 1.5 Deployment and Project Achievements

The MAMAR MVP was deployed using the following infrastructure:

| **Component**     | **Technology**                                   |
| ----------------- | ------------------------------------------------ |
| Frontend          | React — Vercel                                   |
| Backend           | FastAPI — Render                                 |
| Database          | PostgreSQL — Supabase                            |
| GIS Integration   | ArcGIS Maps SDK for JavaScript and ArcGIS Online |
| Version Control   | GitHub                                           |
| Automated Testing | Vitest and Pytest                                |

The reported deployment checks established accessibility and operation of the critical workflows at the time of testing; they do not establish continuous availability or validation of every subsequent release.

### Key Achievements

1. Delivered the six core MVP features established in the Project Charter.
2. Implemented the additional field documentation workflow.
3. Integrated GIS capabilities into temporary traffic control management.
4. Connected the primary operational roles through a centralized digital workflow.
5. Completed documented automated and manual testing activities.
6. Documented fixes and retests for the critical workflow defects listed in Section 1.4.
7. Successfully deployed and verified the MVP.

## 1.6 Overall Project Evaluation

Based on the reported implementation and QA results, MAMAR met the functional intent of its three primary objectives within the tested scope; schedule compliance and full final-release regression remain unverified.

The MVP demonstrates how GIS technology can support the coordination, monitoring, and documentation of temporary traffic control operations.

The project also demonstrates the successful integration of frontend development, backend services, database management, and geospatial functionality.

The documented QA assessment supports academic demonstration of the tested MVP workflow.

Further performance, security, scalability, and broader real-world validation are recommended before commercial production deployment.

---

# 2. Technical Results & Lessons Learned

## 2.1 Technical Implementation and System Integration

This section presents the technical outcomes of the MAMAR backend development, system integrations, implementation challenges, technical lessons learned, and recommendations for future improvements.

Detailed system architecture, technical diagrams, and API documentation are available in the [Technical Architecture Documentation](https://github.com/janaalhazmi/MAMAR/blob/main/Stage%205%20Project%20Closure/Technical%20Architecture/README.md), associated with [Issue #88](https://github.com/janaalhazmi/MAMAR/issues/88).

### 2.1.1 Technical Results Summary

The MAMAR backend was developed using FastAPI and integrated with a PostgreSQL database, the frontend application, and multiple external services to support the platform's operational workflows.

The reported implementation expanded beyond the initial Stage 3 technical estimates. The following counts are drawn from the project technical documentation and are not an independent audit of the final checkout.

| **Measure**                | **Stage 3 Plan** | **Final MVP** |
| -------------------------- | ---------------- | ------------- |
| REST API Endpoints         | 12               | 86            |
| API Routers                | 5                | 17            |
| Database Tables            | 6                | 16            |
| Foreign Key Constraints    | —                | 26            |
| Backend Unit Tests         | —                | 15            |
| Backend Integration Tests  | —                | 240           |
| Total Backend Tests        | —                | 255           |
| Backend Statement Coverage | —                | 93%           |

The backend is supported by extensive automated testing, achieving 93% statement coverage. Integration tests were conducted using a PostgreSQL database to improve confidence in system reliability and database operations.

### 2.1.2 Key Technical Deliverables

| **Area**                          | **Implementation Results**                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend Architecture              | FastAPI-based backend supporting the platform's operational workflows through structured REST APIs and modular routing.                                                                                                                                                                                                                                                                                                                           |
| Authentication and Security       | JWT-based authentication with a 60-minute expiration period, Argon2 password hashing, role-based authorization, project-level access validation, login lockout after 10 failed attempts within 15 minutes, Cloudflare Turnstile verification, and email passcode verification during account registration.                                                                                                                                        |
| Database Management               | PostgreSQL database supporting project information, user accounts, service requests, quotations, field operations, and other platform data.                                                                                                                                                                                                                                                                                                       |
| GIS Integration                   | Integration of ArcGIS Maps SDK for JavaScript and ArcGIS Online to support interactive mapping, work-zone delineation, geographic layers, and planned traffic control device locations. Browser-based geolocation and backend spatial distance validation support geographically referenced field operations. Work-zone geometry and operational spatial data are stored in PostgreSQL to support consistent access across authorized user roles. |
| Location-Based Field Verification | Location-based check-in within 300 meters of the project site and device verification within 50 meters of the planned device location. Verification results are stored and made available to contractors and service providers.                                                                                                                                                                                                                   |
| Field Documentation               | Support for JPEG, PNG, and WebP image uploads, with a maximum size of 5 MB per image and up to 10 images per upload. Images are categorized according to project execution stages: before, during, and after implementation.                                                                                                                                                                                                                      |
| Traffic Information               | Integration with TomTom to support traffic-related information.                                                                                                                                                                                                                                                                                                                                                                                   |
| Weather Information               | Integration with Open-Meteo through browser-based requests to provide location-based weather information.                                                                                                                                                                                                                                                                                                                                         |
| Communication and Notifications   | Integration with Twilio WhatsApp and EmailJS to support platform communication and notification capabilities.                                                                                                                                                                                                                                                                                                                                     |
| Payment Integration               | Integration with PayPal Sandbox to demonstrate the payment workflow in a controlled testing environment. Live financial transactions remain outside the current MVP scope.                                                                                                                                                                                                                                                                        |
| AI-Assisted Features              | Integration with Anthropic Claude to support intelligent platform features using structured responses, result caching, and request rate limiting.                                                                                                                                                                                                                                                                                                 |
| Automated Testing                 | Implementation of 255 backend tests, including 15 unit tests and 240 integration tests, with a GitHub Actions workflow configured for automated execution.                                                                                                                                                                                                                                                                                                          |
| Deployment                        | Backend deployment through Render and frontend deployment through Vercel. The `develop` branch was used for collaborative development and feature integration throughout the project. The project reports delivery through the `main` branch; the exact deployed commit is not established in this report.                                                                                                                                          |
| System Monitoring                 | Integration with UptimeRobot to monitor backend availability through the `/health` endpoint.                                                                                                                                                                                                                                                                                                                                                      |

These technical deliverables contributed to the development of an integrated MVP supporting the operational requirements of contractors, service providers, and field workers.

### 2.1.3 Technical Challenges and Resolutions

During the development and deployment phases, several technical challenges were identified across database operations, external service integrations, frontend-backend communication, automated testing, and production deployment.

The following table summarizes the major challenges, their causes, implemented resolutions, and supporting references.

| **Technical Challenge**                                 | **Root Cause**                                                                                                                                                     | **Implemented Resolution**                                                                                                                                                                                                                                      | **Supporting Evidence**                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Backend deployment failure on Render                    | A database deadlock occurred during a startup schema modification while an existing application instance was accessing the same database table.                    | A manual redeployment of the same commit successfully restored deployment. Conditional schema statements using `ADD COLUMN IF NOT EXISTS` supported repeatable execution. A dedicated migration process is recommended to reduce future database locking risks. | Render Deployment Log                                                    |
| Weather service unavailable in production               | Requests to Open-Meteo from Render's shared infrastructure were unsuccessful, despite functioning in the local development environment.                            | Weather requests were moved to the frontend, while the backend provides the required project location information.                                                                                                                                              | [PR #70](https://github.com/janaalhazmi/MAMAR/pull/70), [PR #71](https://github.com/janaalhazmi/MAMAR/pull/71)                                                           |
| AI response parsing failures                            | AI-generated responses occasionally included additional text outside the expected JSON structure, resulting in parsing errors.                                     | Structured tool-based responses were introduced to improve output consistency. Results are cached in the `ai_results` table, with a rate limit of 40 requests per user per hour.                                                                                | `core/ai.py`                                                             |
| Loss of device verification after page refresh          | The original verification endpoint calculated the distance but did not persist verification results in the database.                                               | The `project_devices` table was introduced to store verification timestamps, positions, and distances. Contractor notifications were also incorporated into the workflow.                                                                                       | [PR #75](https://github.com/janaalhazmi/MAMAR/pull/75)                                                                   |
| Incorrect project navigation after payment              | The payment return workflow did not consistently retain the identifier of the associated project.                                                                  | The project identifier is retained throughout the payment workflow, allowing users to return to the corresponding project after payment capture in the sandbox environment.                                                                                     | [PR #75](https://github.com/janaalhazmi/MAMAR/pull/75)                                                                   |
| Loss of field documentation images                      | Selected images were uploaded only after a subsequent user action, resulting in potential data loss when leaving the page.                                         | Images are uploaded immediately after selection. Retry functionality and warnings for pending uploads were introduced to improve reliability.                                                                                                                   | [Issue #79](https://github.com/janaalhazmi/MAMAR/issues/79), [PR #81](https://github.com/janaalhazmi/MAMAR/pull/81)                                                        |
| Inconsistent automated test results across environments | Differences between Python versions used in CI and production contributed to inconsistent behavior and exposed a missing import.                                   | The missing import in `schemas/workflow.py` was corrected. Standardizing Python versions across environments was identified as a future improvement.                                                                                                            | [PR #81](https://github.com/janaalhazmi/MAMAR/pull/81)                                                                   |
| Merge conflicts during Stage 4                          | Multiple contributors modified overlapping application components during the same development period, resulting in merge conflicts and failing frontend tests.     | Conflicting changes were reviewed and reconciled while preserving relevant team contributions. Failing tests were addressed before completing the merge.                                                                                                        | [PR #81](https://github.com/janaalhazmi/MAMAR/pull/81)                                                                   |
| Incorrect system availability alerts                    | UptimeRobot issued `HEAD` requests, while the health endpoint initially supported only `GET` requests, resulting in HTTP 405 responses.                            | The `/health` endpoint was updated to support both `GET` and `HEAD` requests.                                                                                                                                                                                   | `routers/health.py`                                                      |
| Cross-role work-zone map persistence                    | Work-zone geometry needed to remain available beyond temporary browser state and be accessible across authorized user interfaces associated with the same project. | Integrated work-zone geometry with project data through React, FastAPI, and PostgreSQL, enabling persistent storage and consistent retrieval of geographic information across operational roles.                                                                | Project schema, GIS integration implementation, and manual UAT evidence. |

The resolution of these challenges contributed to improved system stability, deployment reliability, data persistence, and integration consistency.

### 2.1.4 Technical Lessons Learned

#### 1. Production Environment Validation

Local development and production environments may behave differently due to infrastructure restrictions, software versions, database concurrency, and external service availability.

The project demonstrated the importance of validating application behavior in the deployed environment and reviewing deployment logs following significant changes.

#### 2. External Service Reliability

Integrating external services introduces dependencies that may affect individual platform features when service availability changes.

The weather integration challenge highlighted the importance of implementing appropriate error handling, alternative integration approaches, and graceful degradation where possible.

Future development should include systematic validation of fallback mechanisms across external service integrations.

#### 3. Database Integration Testing

Testing against a PostgreSQL database provided valuable insights into database behavior that may not be identified through isolated unit tests or mocked database operations.

Integration testing is particularly important when validating schema modifications, data persistence, relationships, and differences between newly initialized and existing databases.

#### 4. Persistent Application State

Critical operational information should be maintained through reliable persistence mechanisms rather than depending exclusively on temporary browser state.

The project demonstrated this requirement through device verification, payment-related project navigation, and completion workflow information.

Persisting critical verification data in the backend and maintaining consistent project identifiers improved workflow reliability.

#### 5. Incremental Development and Pull Requests

Large pull requests involving overlapping application components increased the complexity of code integration and conflict resolution.

Smaller, focused pull requests support more efficient code reviews, reduce integration risks, and make technical changes easier to validate.

#### 6. Frontend and Backend Coordination

Several implementation challenges involved interactions between the frontend, backend, and database.

This emphasized the importance of establishing clear API contracts, coordinating changes between development contributors, and validating integrated workflows throughout the development process rather than only during final testing.

### 2.1.5 Recommended Technical Improvements

Based on the technical outcomes and challenges encountered during development, the following improvements are recommended for future versions of MAMAR.

| **Recommended Improvement**                                                                          | **Expected Benefit**                                                                                 | **Priority** |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------ |
| Implement Alembic database migrations as a dedicated pre-deployment process.                         | Improve database schema management and reduce deployment-related locking risks.                      | High         |
| Standardize Python versions across local development, CI, and production environments.               | Reduce environment-specific inconsistencies and improve reproducibility.                             | High         |
| Introduce automated end-to-end testing for contractor, service provider, and field worker workflows. | Identify cross-role integration issues earlier and reduce reliance on manual regression testing.     | High         |
| Establish consistent API contracts before implementing new features.                                 | Improve coordination between frontend and backend development and reduce integration-related rework. | Medium       |
| Introduce object storage for field documentation images, such as Supabase Storage.                   | Reduce database storage requirements and improve scalability and backup efficiency.                  | Medium       |
| Validate fallback and error-handling mechanisms for external service integrations.                   | Improve platform resilience and minimize the impact of external service interruptions.               | Medium       |
| Adopt smaller and more focused pull requests throughout development.                                 | Simplify code reviews, reduce merge conflicts, and improve integration efficiency.                   | Medium       |

### 2.1.6 Technical Conclusion

The backend development and system integration activities contributed significantly to the successful implementation of the MAMAR MVP.

The final implementation exceeded the initial Stage 3 technical scope, expanding from 12 planned REST API endpoints to 86 implemented endpoints and from 6 planned database tables to 16 implemented tables.

The platform incorporates authentication and authorization mechanisms, location-based field verification, field documentation, external service integrations, automated testing, and cloud-based deployment.

A total of 255 backend tests and 93% statement coverage demonstrate substantial progress in automated quality assurance.

The technical challenges encountered throughout the development process provided valuable lessons in production deployment, database management, system integration, testing, and collaborative software development.

These outcomes provide a technical foundation for the continued development of MAMAR, with future improvements focusing on scalability, reliability, maintainability, and operational readiness.

# 3. Team Retrospective Highlights

## 3.1 Individual Retrospective – Razan Kashr

**Project:** MAMAR – Temporary Traffic Control Management Platform\
**Stage:** Stage 5 – Project Closure\
**Team Member:** Razan Kashr\
**Role:** Project Manager & GIS Integration Lead

### 1. My Contributions and Achievements

As the originator of MAMAR and the Project Manager & GIS Integration Lead, I combined strategic leadership with hands-on technical implementation, driving the project from initial concept to deployment.

My main contributions included:

- Conceiving the original MAMAR idea and designing the operational workflows, requirements, and interactions for all four user roles: Contractor, Service Provider, Field Worker, and Administrator.
- Leading project planning, scope definition, task allocation, milestone tracking, and delivery across all five project stages.
- Preparing, organizing, and georeferencing the spatial datasets, including planned traffic control device locations.
- Implementing ArcGIS map integration across the platform's user interfaces, ensuring consistent access to project-specific geographic information.
- Implementing work-zone geometry persistence and retrieval through frontend, backend, and database integration.
- Overseeing the team's deliverables, reviewing implemented features, identifying technical and functional defects, and coordinating their resolution.
- Coordinating team discussions, preparing meeting agendas and discussion topics, and coordinating project presentations.
- Managing project progress, technical dependencies, and deliverables through GitHub Issues and GitHub Projects.
- Conducting end-to-end UAT, documenting testing evidence, and evaluating the final MVP against the original project objectives.
- Preparing the Arabic user guide, generating its QR code, and refining the final technical architecture documentation and project report.

### 2. Challenges I Faced

One of my biggest technical challenges was implementing a persistent, project-specific mapping system. The work zone created by the contractor needed to be stored in PostgreSQL and retrieved consistently across all authorized user interfaces, rather than remaining a temporary drawing in the browser.

Another challenge was integrating ArcGIS Maps SDK with React, FastAPI, and PostgreSQL while maintaining consistency between geographic coordinates, geometry structures, project identifiers, and API responses.

Preparing accurate spatial datasets and integrating planned traffic control device locations into GPS-based field verification workflows also required careful coordination between geographic data, browser geolocation, and backend spatial validation.

From a system integration perspective, I faced challenges involving database schemas, API compatibility, map rendering, and cross-role data consistency. I addressed these through debugging, reviewing data flows, and validating integrated functionality.

Overseeing the complete platform also required extensive end-to-end testing to identify defects that were not apparent when individual components were tested independently.

### 3. Lessons Learned

Throughout this project, I strengthened my technical and project management skills, particularly in:

- Integrating GIS technologies into full-stack software applications.
- Managing spatial data persistence, retrieval, and consistency across multiple user roles.
- Connecting business requirements with technical architecture and implementation.
- Identifying integration defects through systematic testing and technical reviews.
- Managing software development from concept definition to deployment and project closure.

Most importantly, I learned how to combine my professional GIS expertise with the software engineering skills I acquired at Holberton to build a practical solution addressing real operational challenges.

### 4. Future Improvements

For future projects, I would focus on:

- Establishing spatial data models and API contracts earlier in the development lifecycle.
- Expanding automated testing for geographic data persistence and cross-role access.
- Improving spatial validation, GPS accuracy assessment, and geographic data quality.
- Introducing continuous integration reviews and end-to-end testing throughout development.
- Strengthening technical governance, quality assurance, and release management practices.

### 5. Overall Reflection

MAMAR represents my ability to transform an original business concept into a functional, multidisciplinary software solution by combining project management, GIS expertise, and software engineering.

Leading the project from ideation to closure allowed me to contribute beyond project coordination by actively implementing geospatial functionality, overseeing technical quality, and ensuring alignment between the original vision and the delivered platform.

I am particularly proud of originating the MAMAR concept, leading its development, and successfully applying my professional experience and Holberton education to deliver an integrated GIS-based platform.

## 3.2 Individual Retrospective – Kayan Alnazari

**Project:** MAMAR – Temporary Traffic Control Management Platform\
**Stage:** Stage 5 – Project Closure\
**Team Member:** Kayan Alnazari\
**Role:** Frontend Developer

### 1. My Contributions and Achievements

During the MAMAR project, I was responsible for developing and improving several frontend features using React.

My main contributions included:

- Developing and improving the Provider Dashboard, Prepare Quotation, Provider Projects, and Field Worker interfaces.
- Connecting frontend components with backend APIs to support project and quotation workflows.
- Improving UI layouts, page consistency, and navigation between different sections.
- Fixing issues related to quotation submission, provider project tracking, and page navigation.
- Writing and organizing automated frontend tests using Vitest and React Testing Library.
- Testing user interactions, validating form inputs, and fixing bugs to improve application reliability.
- Collaborating with team members through GitHub and development discussions.

These contributions helped improve the functionality, usability, and overall quality of the MAMAR MVP.

### 2. Challenges I Faced

One of my biggest challenges was balancing my university responsibilities with the intensive schedule of the academy. Managing university assignments, exams, project deadlines, and academy tasks at the same time required strong time management and organization.

From a technical perspective, integrating frontend features with backend APIs was challenging, especially when some workflows depended on other team members' implementations.

I also faced Git merge conflicts, navigation issues, and difficulties testing workflows that involved multiple user roles.

Despite these challenges, I worked on prioritizing tasks, communicating with my teammates, and solving problems step by step.

### 3. Lessons Learned

Throughout this project, I gained valuable technical and personal skills.

I improved my knowledge of React, API integration, debugging, automated testing, and GitHub collaboration.

I learned the importance of writing tests early, maintaining clean and organized code, and ensuring consistent UI design across different pages.

I also learned that clear communication and teamwork are essential when developing a project with multiple interconnected components.

Most importantly, balancing university and academy responsibilities taught me how to manage my time, work under pressure, and stay committed to deadlines.

### 4. Future Improvements

For future projects, I would focus on:

- Starting frontend and backend integration earlier to identify issues before final testing.
- Writing automated tests throughout development instead of leaving them until later stages.
- Creating more reusable components to improve code organization and consistency.
- Improving task planning and time management to balance academic and project responsibilities.
- Allocating more time for debugging, user testing, and UI improvements.
- Strengthening communication between team members to reduce integration delays.

### 5. Overall Reflection

Working on MAMAR was a valuable experience that helped me grow as a frontend developer and team member.

Although balancing university and academy responsibilities was challenging, the project gave me practical experience in building a real-world application, solving technical problems, and collaborating with a development team.

I am proud of my contributions to MAMAR and the skills I developed throughout the project.

## 3.3 Individual Retrospective – Jana Alhazmi

**Project:** MAMAR – Temporary Traffic Control Management Platform\
**Stage:** Stage 5 – Project Closure\
**Team Member:** Jana Alhazmi\
**Role:** Frontend Developer

### 1. My Contributions and Achievements

During the development of MAMAR, I was responsible for frontend development and improving the user interface and overall user experience of the platform.

My contributions included developing and maintaining frontend components using React, working on page layouts and styling, and ensuring consistency across different sections of the application. I also worked on organizing CSS files and resolving styling conflicts to maintain a consistent design throughout the platform.

In addition, I contributed to improving the application’s functionality, debugging frontend issues, and supporting integration between frontend components and backend services. I also worked on setting up and improving automated testing using Vitest, fixing failing tests, and improving test coverage to help ensure application reliability.

### 2. Challenges I Faced

One of the main challenges I faced was managing CSS across multiple pages and components. As the application grew, shared styles and page-specific styles sometimes conflicted, resulting in unexpected changes to layouts and elements. Resolving these issues required careful debugging and better organization of styling files.

Another challenge was debugging frontend errors. Some syntax issues and changes in one component could affect other parts of the application, making it necessary to review the code carefully and identify the source of each problem.

Frontend and backend integration was also challenging because some frontend features depended on API changes and updates. This sometimes caused mismatches between the expected and actual data structures, requiring adjustments and coordination with other team members.

Automated testing was another important challenge. Setting up Vitest, fixing failing tests, and improving test coverage required understanding how different components and services interacted. I learned that maintaining tests alongside application changes is essential to avoid introducing new problems.

### 3. Lessons Learned

Throughout this project, I learned the importance of writing clean, organized, and maintainable frontend code. I also understood how important it is to separate shared styles from page-specific styles to avoid conflicts and make future changes easier.

I gained practical experience with React, debugging, API integration, and automated testing. I also learned that frontend development is closely connected to backend development, and that communication between team members is essential when working on integrated features.

Most importantly, I learned that testing should be part of the development process from the beginning rather than something left until the final stages.

### 4. Future Improvements

For future projects, I would focus on:

- Planning the frontend structure more carefully before implementation.
- Establishing clear CSS conventions to reduce styling conflicts.
- Creating more reusable components to improve code organization and consistency.
- Writing automated tests throughout development instead of leaving them until later stages.
- Starting frontend and backend integration earlier to identify issues sooner.
- Allocating more time for debugging, user testing, and UI improvements.
- Improving communication and coordination between team members during integration.

### 5. Overall Reflection

Working on MAMAR was a valuable experience that helped me grow as a frontend developer and team member.

Although I faced technical challenges during development, the project gave me practical experience in building a real-world application, solving frontend problems, integrating different parts of the system, and improving software quality through automated testing.

I am proud of my contributions to MAMAR and the technical skills I developed throughout the project.

## 3.4 Individual Retrospective – Shouq Alqarni

**Project:** MAMAR – Temporary Traffic Control Management Platform\
**Stage:** Stage 5 – Project Closure\
**Team Member:** Shouq Alqarni\
**Role:** Backend and Database Developer

### 1. My Contributions and Achievements

During the MAMAR project, I was responsible for developing the backend and the database using FastAPI and PostgreSQL.

My main contributions included:

- Building the backend APIs that support the contractor, provider, field worker, and admin workflows.
- Designing the database and managing the project, quotation, payment, and field work data.
- Implementing login, sign up with email verification, role-based access, and project-level permissions.
- Developing the site check-in with QR code and GPS, and the traffic device verification.
- Integrating the PayPal Sandbox payment with a PDF receipt, and connecting the payment page to the backend.
- Connecting external services such as ArcGIS, TomTom, Open-Meteo, WhatsApp, and the AI features.
- Writing 255 automated backend tests and configuring GitHub Actions for automated testing.
- Preparing the API and technical documentation for the team.

These contributions supported the MVP backend and its implemented security controls.

### 2. Challenges I Faced

One of my biggest challenges was that the backend grew much larger than what we planned in Stage 3. Every new feature had to work with the existing workflows and permissions without breaking them.

I also faced problems that only appeared after deployment, such as the weather service not working from Render and a database error during startup.

Working with many external services was another challenge, because a problem in one service could affect a page, so I had to make sure the main workflow keeps working.

Despite these challenges, I solved them step by step by testing, checking the deployment logs, and communicating with my teammates.

### 3. Lessons Learned

Throughout this project, I gained valuable experience in backend development.

I improved my knowledge of FastAPI, PostgreSQL, API design, security, automated testing, and deployment.

I learned the importance of testing the live system and not only the local version, and that testing with a real database finds problems that are easy to miss.

Most importantly, I learned that important checks must be done on the server, not trusted from the browser.

### 4. Future Improvements

For future projects, I would focus on:

- Using database migrations instead of changing tables when the server starts.
- Agreeing on the API with the frontend team before building each feature.
- Adding end-to-end tests for the main workflow of each role.
- Using the same Python version in development, testing, and production.
- Making smaller and more focused pull requests.

### 5. Overall Reflection

MAMAR was my first experience building a full backend for a real system with multiple user roles and external services.

The project taught me how the different parts of a system connect, and how important security, testing, and teamwork are.

I am proud of the backend I built for MAMAR and the skills I gained throughout the project.

## 3.5 Team Retrospective Summary

As part of Stage 5, the four team members documented individual reflections on project outcomes, development experience, technical challenges, and opportunities for improvement. This section consolidates those written reflections; a separate meeting record is not included in the available evidence.

The following consolidated findings summarize the key themes identified across the four individual retrospectives.

### What Went Well

- Successful delivery of the core MVP objectives.
- Integration of frontend, backend, database, and GIS technologies into a functional platform.
- Effective resolution of technical and integration challenges.
- Extensive automated testing and manual user acceptance testing.
- Successful deployment and preparation of project documentation.

### Key Challenges and Resolutions

- Maintaining consistent data structures across system components.
- Integrating geographic information and ensuring persistent spatial data access across user roles.
- Resolving frontend-backend integration issues and Git merge conflicts.
- Addressing production environment inconsistencies and external service limitations.
- Identifying and resolving defects through systematic testing and technical reviews.

### Lessons for Future Projects

- Define technical requirements, data models, and API contracts earlier.
- Conduct incremental integration and testing throughout development.
- Establish clear development standards and acceptance criteria.
- Improve code maintainability through reusable components and focused pull requests.
- Allocate sufficient time for production validation, quality assurance, and documentation.

**Retrospective documentation:** All four individual reflections and the consolidated team summary are included in this report.

**Related Issue:** [#85 — Stage 5 Team Retrospective](https://github.com/janaalhazmi/MAMAR/issues/85).

---

# 4. Future Recommendations

Based on the project outcomes, technical challenges, and documented team reflections, the following recommendations are proposed to support the continued development of MAMAR beyond its current MVP scope.

### 4.1 GIS and Spatial Capabilities

- Implement real-time geographic tracking of field teams and traffic control operations.
- Introduce advanced spatial analysis to support traffic diversion planning and work-zone assessment.
- Enhance GPS accuracy, spatial validation, and geographic data quality.
- Develop interactive GIS dashboards for operational monitoring and spatial decision-making.

### 4.2 Platform Functionality and Business Expansion

- Transition from sandbox payment integration to secure production payment processing.
- Introduce advanced reporting and operational performance indicators.
- Expand intelligent features to support automated recommendations and operational planning.
- Develop a dedicated mobile application to improve accessibility for field workers.
- Explore integration with relevant government systems and regulatory authorities.

### 4.3 Technical Architecture and Scalability

- Adopt structured database migration processes and scalable storage solutions.
- Optimize application performance, API response times, and database operations.
- Strengthen security, access control, and data protection mechanisms.
- Improve system reliability through enhanced monitoring and external service fallback mechanisms.

### 4.4 Quality Assurance and Development Practices

- Expand automated end-to-end testing across all user roles.
- Introduce dedicated testing for spatial data persistence, map retrieval, and geographic validation.
- Establish clear API contracts and technical standards before implementation.
- Adopt smaller pull requests, continuous code reviews, and incremental integration.
- Conduct usability testing and pilot implementations with actual industry stakeholders.

These recommendations provide a roadmap for transforming MAMAR from an academic MVP with documented workflow validation into a scalable, reliable, and commercially viable platform for temporary traffic control management.

---

# 5. Supporting Documentation

- **Project Repository:** [MAMAR GitHub Repository](https://github.com/janaalhazmi/MAMAR)
- **Project Charter:** [Stage 2 — Project Charter Development](https://github.com/janaalhazmi/MAMAR/tree/main/Stage%202%20Project%20Charter%20Development)
- **Technical Documentation:** [Stage 3 — Technical Documentation](https://github.com/janaalhazmi/MAMAR/tree/main/Stage%203%20Technical%20Documentation)
- **QA Testing Report:** [Stage 4 — QA Testing Report](https://github.com/janaalhazmi/MAMAR/blob/main/Stage%204%20MVP%20Development%20and%20Execution/docs/testing/QA_Testing_Report.md)
- **Manual UAT Evidence:** [End-to-End Testing Evidence](https://github.com/janaalhazmi/MAMAR/tree/main/Stage%204%20MVP%20Development%20and%20Execution/docs/testing/evidence/UAT-008-project-83-end-to-end)
- **Technical Architecture:** [System Architecture, Database ERD, and Main Workflow](https://github.com/janaalhazmi/MAMAR/tree/main/Stage%205%20Project%20Closure/Technical%20Architecture)
- **Final Presentation:** [MAMAR Final Presentation (PDF)](Presentation/MAMAR_Final_Presentation.pdf)
- **Arabic User Guide:** [User Guide and QR Code](https://github.com/janaalhazmi/MAMAR/tree/main/Stage%205%20Project%20Closure/User%20Guide)
- **Issue Tracking:** [MAMAR GitHub Issues](https://github.com/janaalhazmi/MAMAR/issues)
- **Project Management:** [MAMAR GitHub Project Board](https://github.com/users/janaalhazmi/projects/6)
- **Deployed Application:** [MAMAR Platform](https://mammar-blush.vercel.app/)

---

# 6. Project Conclusion

MAMAR successfully progressed from an original business concept into a functional GIS-driven software platform for temporary traffic control management.

The project demonstrated the functional intent of its primary MVP objectives within the documented testing scope by integrating geospatial technology, software engineering, database management, and operational workflows within a centralized digital solution.

Through five project stages, the team gained practical experience in project planning, technical implementation, system integration, quality assurance, deployment, and collaborative software development.

The documented results demonstrate the platform's potential to address operational challenges in temporary traffic control management and provide a foundation for future development, scalability, and real-world adoption.
