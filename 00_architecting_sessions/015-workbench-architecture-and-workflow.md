# Session 015 — Workbench Architecture & Workflow

**Session:** 015  
**Date:** 2026-12-15  
**Lifecycle stage:** 00 — Architecture / Architecting Sessions  
**Status:** Closed — customer-facing Workbench workflow and conceptual experience established; detailed UX, technical design, and implementation remain open  
**Objective:** Define the customer-facing Workbench from configuration through generation, incorporating the approved direction from Sessions 008–014.

---

## 1. Executive summary

Session 015 defines the customer-facing Workbench journey from the point a customer enters the Workbench to the point a generated dataset has passed independent Check-All acceptance and can be retrieved again later.

The approved experience is customer-led and organized around a saved-configuration landing page, a flexible five-step Configuration Workbench, a consolidated Review & Generate page, a dedicated Generation Progress page, and a separate Completion & Results page. A unified Generation History is accessible throughout the Workbench through a secondary side button rather than becoming one of the four primary navigation headers.

The five configuration components remain those established in Session 008: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences. Customers can move freely among the five steps; the experience is not a rigid wizard. The stepper is a clear visual orientation and navigation aid, not a gate that forces linear completion.

A preview becomes available once the customer is confident in Step 4 (Distributions & Behavior) and remains visible through Steps 4 and 5. It refreshes automatically after relevant changes without repeated approval. This preview is distinct from a sample/test generation event, which remains subject to explicit generation approval, and from full generation, which also requires explicit approval.

After Step 5, the customer proceeds to a dedicated Review & Generate page. It summarizes all five configuration components and presents the sample output. Customers can correct individual inputs through line-item editing or request broader changes through an AI chat area. AI-proposed changes remain subject to customer review; the customer remains authoritative. Run-specific settings are entered on this same review page, separately from reusable configuration preferences. The Generate Data action is the explicit approval for that generation request.

Generation then moves to a dedicated progress page within the same Workbench/site section. Its customer-facing behavior reuses the requirements already established by FS-004 and Sessions 010, 012, and 013: meaningful progress, honest status, dependency-aware waiting, safe continuation of independent work, early validation, and no false completion. Once Check-All accepts the completed candidate, the customer moves to a separate Completion & Results page. Completion is a meaningful milestone and is not declared merely because generation has stopped.

Generation History remains a persistent, unified chronological record across configurations. Each entry identifies the configuration/version and generation request, preserves the required reproducibility and validation context, and links to its retained deliverable. Customers can revisit and download a prior generated ZIP without regenerating it. Replication creates a new generation and history entry without modifying the original.

Two explicit feature specifications were captured: the Five-Step Configuration Workbench and the Configuration Review & Generation experience. They are design/product specifications, not implementation authorization.

## 2. Context and governing decisions

This session builds on the following established repository direction:

- **Session 002:** The Workbench owns configuration assembly and review; the Generation Program executes approved requests as part of the customer workflow. Explicit customer approval is required before generation.
- **Session 003:** Generation History retains request settings, seeds, engine version, validation/repair outcomes, and downloadable outputs. Customers should be able to download an existing result without regenerating it. Replication, rather than duplication, creates a new generation from an existing configuration or generation without mutating the original. Retention direction and storage economics remain subject to the previously documented constraints.
- **Session 007:** The product is customer-led guided self-service. Private customer workspaces and Site/copy/replicate rules remain authoritative; this session does not alter them.
- **Session 008:** The reusable configuration has five components; Draft → Ready → Archived lifecycle; approved versions are immutable; editing Ready creates a new Draft; configuration approval and generation-event approval are separate; Generation Preferences are reusable defaults while actual run settings belong to a Generation Request; the Workbench supports Test → Review → Refine → Retest → Approve.
- **Session 009:** The interactive preview direction is limited to configuration stages 4 and 5 and uses underlying generation logic at smaller scale. Session 015 defines how that preview is presented in the customer workflow without changing its previously established scope.
- **Session 010:** dave coordinates bounded intelligence, clarifies consequential ambiguity, and reassesses affected dependencies. During generation, consequential ambiguity is surfaced through the progress/waiting experience; affected tasks wait while safe independent work may continue. Customer authority and internal-only provenance principles remain in force.
- **Session 012:** The Generation Engine is modular and deterministic; Generation Program coordinates execution; Check-All remains outside the Generation Engine.
- **Session 013:** Check-All independently validates and accepts the candidate. Incremental checks may run during generation, but final whole-candidate acceptance remains mandatory. Safe repair and dependency-aware failure isolation apply.
- **Session 014:** Historical profiling is optional, subordinate to dataset quality, and should not create unnecessary customer-facing complexity. Historical-profile details remain in the configuration model, not a separate Workbench workflow stage.

Reverse-chronological topic precedence applies. Session 015 adds customer-facing workflow and presentation decisions; it does not supersede the underlying configuration, privacy, generation, validation, Library, dave, or Site decisions above.

## 3. Customer-facing Workbench architecture

### 3.1 Overall workflow

The agreed primary customer journey is:

1. **Configurations landing page** — opens when the customer enters the Workbench; lists saved configurations, their names, descriptions, and lifecycle statuses; offers creation of a new configuration.
2. **Five-step Configuration Workbench** — selecting or creating a configuration opens the five configuration components.
3. **Review & Generate** — after Step 5, the customer reviews the consolidated configuration and sample output, makes corrections if needed, sets run-specific parameters, and explicitly authorizes generation.
4. **Generation Progress** — a dedicated page within the same Workbench/site section displays the status of the active generation.
5. **Completion & Results** — a separate destination after Check-All accepts the candidate; provides the completed dataset, deliverables, and traceability.

**Generation History** is available as secondary navigation throughout the Workbench. It is not a sixth configuration step or a primary workflow stage.

These are customer-facing workflow areas/pages. They do not imply a one-to-one mapping to backend services, code modules, or separate applications.

### 3.2 Configurations landing page

**Approved behavior:**

- The Workbench opens to a Configurations page.
- The page lists the customer's saved configurations.
- Each listed configuration displays its name, description, and lifecycle status: Draft, Ready, or Archived.
- Customers can create a new configuration from this page.
- Selecting an existing configuration opens its five-step Configuration Workbench.
- The landing page is distinct from the active configuration editing experience.
- Generation History is available separately through secondary navigation.

The lifecycle statuses reuse Session 008. The page must not imply that Draft or Archived configurations are approved for generation. Ready status means the particular configuration version is approved; it does not authorize a future generation request.

### 3.3 Five-step Configuration Workbench

The configuration workspace contains five clearly numbered and connected steps:

1. **Structure** — professional database/table-oriented icon.
2. **Relationships** — connected-nodes/relationship icon.
3. **Data Rules** — checklist/rules icon.
4. **Distributions & Behavior** — chart/behavior icon.
5. **Generation Preferences** — sliders/settings icon.

The intended visual is a prominent horizontal stepper near the top of the workspace, with numbered steps, connecting lines, recognizable restrained professional icons, and visible labels. The active step is clear. The content area below changes to show the selected component.

**Flexible navigation is approved:**

- Customers may move freely among all five components.
- Customers can go forward, backward, or revisit an earlier component at any time.
- Incomplete sections do not prevent work in other sections.
- The Workbench surfaces missing requirements, dependencies, and issues.
- Blocking issues prevent configuration approval, not ordinary navigation.
- Changes to earlier components trigger reassessment of affected downstream elements.

The stepper is an orientation and navigation mechanism, not a mandatory linear wizard. Status indicators should communicate the state of each step, but their exact semantics remain open (see Section 8).

### 3.4 Preview behavior

The preview behavior agreed in this session is:

- Once the customer is confident in Step 4 (Distributions & Behavior), the preview becomes available.
- The preview remains visible through Steps 4 and 5.
- Relevant configuration changes automatically refresh the preview.
- Repeated approval is not required for automatic preview refreshes.
- The preview remains associated with the configuration version/settings that produced it; a change must not silently rewrite historical preview results.
- Preview is not authorization for final generation.

This does not change Session 009's preview scope (configuration stages 4 and 5) or convert preview into a separately approved sample-generation event. A sample/test generation remains a generation event, requires explicit generation approval, and is recorded in Generation History under Session 008.

No numeric confidence threshold or formal meaning of customer confidence was established.

### 3.5 Review & Generate page

After Step 5, a prominent **Continue to Review & Generate Data** action appears near the preview. Selecting it opens a dedicated review page.

The page presents:

- A consolidated summary of all five configuration components.
- Relevant tables, fields, relationships, rules, distributions/behavior, and generation preferences.
- The current sample output preview.
- Outstanding issues, warnings, and recommendations.
- A clear indication of configuration readiness.

Customers can make changes in two complementary ways:

1. **Line-item editing:** individual inputs in the review summary have Edit actions. An edit may take the customer to the relevant configuration step or support an appropriate inline edit. The exact interaction is not decided.
2. **AI chat for broader changes:** a chat area allows the customer to describe larger changes in natural language (for example, more repeat customers, a stronger seasonal sales pattern, or more variation in purchasing behavior). AI interprets the request and proposes corresponding configuration changes. The customer reviews the resulting changes and remains authoritative.

Run-specific generation options appear on this same review page, not a separate page or wizard. They remain distinct from reusable configuration preferences. Examples include requested record counts, selected tables, scenarios, time period, output format, and seed/seed override, subject to the existing Generation Request model.

The primary **Generate Data** action explicitly authorizes that particular generation request. A Ready configuration alone never authorizes a run. The request and resolved run parameters are retained in Generation History.

### 3.6 Generation Progress page

After the customer selects Generate Data, the experience moves to a new Generation Progress page within the same Workbench/site section. It is not a separate application.

This session reuses, rather than replaces, **FS-004 — Dynamic Generation Progress** from Session 003 and the later clarification in Session 010. Customer-facing progress should:

- Show meaningful generation status rather than an arbitrary loading delay.
- Identify the active table where relevant.
- Show completed, active, and pending tables where applicable.
- Display a percentage only when calculated from actual, meaningful progress.
- Show understandable stages across preparation, relationship setup, record generation, validation, repair/revalidation, packaging, and delivery.
- Use a concise status or restrained waiting animation when exact progress is unavailable.
- Never use artificial minimum loading durations, misleading progress values, or false completion states.

Consequential ambiguity discovered during execution is raised in the progress/waiting experience. The page must distinguish continuing work, waiting for customer input, and blocked work. Only affected work and its dependent tasks pause; independent tasks may continue when safe. The customer should understand what is uncertain, why it matters, and the possible effect on the dataset. The platform must not silently guess or alter customer-approved configuration.

Incremental validation and safe repair may occur during execution. They do not replace final whole-candidate Check-All acceptance. Internal defect logs and implementation-level diagnostics are not the customer-facing progress experience.

Detailed execution orchestration, progress event semantics, task dependencies, pause/resume, cancellation, recovery, and technical progress calculations are deferred to Session 016 and later planning.

### 3.7 Completion & Results page

After Check-All accepts the generated candidate, the customer moves to a separate **Completion & Results** page.

Approved experience:

- Completion is a dedicated destination, not merely a completed state on the progress page.
- The page remains within the Workbench.
- It uses a visual language consistent with the five-step Workbench: numbered steps and connecting lines.
- It communicates the progression from configuration through generation to completed results.
- It treats successful validation and dataset availability as a meaningful milestone.
- It provides access to the completed dataset and available deliverables.
- It preserves traceability to the approved configuration version and the generation request/run that produced the dataset.

Generation finishing is not equivalent to completion. Completion is reached only when Check-All has accepted the candidate under Session 013. The detailed page layout, exact numbered progression, and result metadata display remain design work.

### 3.8 Generation History navigation and organization

Generation History is an existing approved product capability from Session 003. Session 015 determines its placement and customer-facing organization; it does not create a competing history feature.

**Approved navigation:**

- History is accessible through a separate, easily accessible side button.
- It is not one of the four main Workbench navigation headers.
- Selecting the side button opens a dedicated Generation History page within the Workbench.
- It remains secondary navigation, not another primary workflow stage.

**Approved organization:**

- One unified Generation History for the customer.
- All generation events appear in chronological order, across configurations.
- Each entry identifies the configuration and version used.
- Each entry provides access to its generation details and retained deliverable.
- The history page is independent of individual configuration pages while preserving the relationship to each configuration.
- The history is accessible throughout the Workbench.

The underlying Session 003 requirements continue to apply. Each generation record preserves, as applicable, the approved configuration/version, request parameters and record counts, seed, generation-engine and relevant logic version identifiers, selected formats, validation/repair outcomes, and associated deliverable. The generated ZIP deliverable is retained so a customer can download a prior result without regenerating it, subject to the eventual storage policy.

Replication starts from an existing configuration or generation, makes changes, and creates a new generation/history entry. It must not modify or overwrite the source configuration, history entry, or deliverable.

## 4. Decisions

All decisions below are **approved** unless otherwise stated. Detailed rationale and constraints are recorded in the relevant sections above.

| Decision | Approved outcome | Rationale / boundary |
|---|---|---|
| 015-01 — Automatic Preview Authorization | Once the customer is confident in Step 4, preview becomes available and automatically refreshes after relevant changes without repeated approval. | Keep iteration fluid. Preview is distinct from approved sample/test generation and final generation. No confidence threshold was invented. |
| 015-02 — Flexible Configuration Navigation | Customers can freely navigate all five configuration components; incomplete sections do not lock navigation. | The stepper provides orientation without imposing a rigid wizard. Blocking issues affect approval, not ordinary navigation. |
| 015-03 — Generation Setup on Review Page | Run-specific generation options appear on the same Review page as the consolidated configuration summary and sample output. | Keeps the workflow simple while preserving the distinction between reusable preferences and per-run request parameters. |
| 015-04 — Dedicated Generation Progress Page | After Generate Data, customers move to a new progress page within the same Workbench/site section. | Gives execution a dedicated, traceable experience and reuses FS-004 rather than creating a competing progress specification. |
| 015-05 — Dedicated Completion & Results Page | After Check-All acceptance, customers move to a separate Completion & Results page. | Completion and accepted deliverables are a meaningful milestone, distinct from execution ending. |
| 015-06 — Generation History in Workbench | Existing Generation History remains available within the Workbench, with access to prior runs and retained results. | Preserves Session 003; does not duplicate or redefine the feature. |
| 015-07 — Secondary History Navigation | Generation History opens through a separate side button, not one of the four primary Workbench headers. | Keeps primary navigation focused on the main workflow while preserving easy access to history. |
| 015-08 — Unified Generation History | One combined chronological history contains runs across configurations; each entry identifies its configuration/version. | Makes all prior runs discoverable in one place without navigating configuration-by-configuration. |
| 015-09 — Configurations Landing Page | The Workbench opens to a Configurations page listing saved configurations and providing a create-new action; selecting one opens its five-step workspace. | Separates saved-configuration management from active configuration editing. |
| 015-10 — Configuration Status Visibility | Each configuration listing shows its name, description, and Draft, Ready, or Archived status. | Reuses Session 008 lifecycle states and makes the customer's configuration state visible at entry. |

## 5. New and changed requirements, principles, and constraints

The following are approved customer-facing requirements for later Product and Design work:

1. The Workbench has a Configurations landing page as its entry point.
2. The landing page lists saved configurations with name, description, and lifecycle status, and allows creation of a new configuration.
3. Selecting a configuration opens the five-step workspace.
4. The five configuration components remain exactly those in Session 008.
5. The five-step navigation is numbered, connected visually, labeled, and supported by restrained professional icons.
6. Customers may navigate freely among all five steps. Incomplete sections do not lock navigation.
7. The Workbench identifies incomplete requirements and dependencies; blocking issues prevent approval, not navigation.
8. Preview is available from Step 4 once the customer is confident, remains visible in Steps 4 and 5, and refreshes automatically after relevant changes without repeated approval.
9. After Step 5, a prominent Continue to Review & Generate Data action sits near the preview.
10. Review & Generate presents all five configuration components and sample output in one consolidated review.
11. Customers can correct individual values through line-item editing and request broader changes through an AI chat area.
12. AI-proposed configuration changes remain reviewable; the customer remains authoritative.
13. Run-specific generation settings appear on the Review page and remain separate from reusable configuration preferences.
14. Generate Data is the explicit approval for that individual run.
15. Generation Progress is a dedicated page within the Workbench and must reuse FS-004 and the established dependency-aware clarification and quality behaviors.
16. Completion & Results is a separate page reached only after Check-All acceptance.
17. Generation History is a unified chronological customer-level view, accessible through a secondary side button.
18. History entries remain linked to the exact configuration/version, request, validation context, and retained deliverable.
19. A prior retained output can be downloaded again without regenerating it.
20. Replication creates a new run and history record without changing the original.

**Principles reinforced:**

- Customer authority and explicit approvals remain central.
- Configuration approval does not imply generation approval.
- Reusable configuration and individual generation requests remain distinct.
- Customer-facing pages should be simple, professional, restrained, and traceable.
- The Workbench communicates useful status and decisions, not internal technical diagnostics.
- A progress indicator must never imply progress or completion that the system cannot substantiate.
- The preview is a lightweight iterative aid, not a substitute for final validation or an approval gate.

No backend architecture, database schema, page framework, visual design system, icon library, detailed API, or implementation behavior is authorized by this session.

## 6. Alternatives considered and rationale

- **Rigid five-step wizard vs. flexible stepper:** Flexible navigation was approved. Customers need to revisit components and work across incomplete sections without being artificially blocked.
- **Separate generation-settings wizard vs. same Review page:** Same page was approved to keep the experience simple. Run settings remain conceptually separate from reusable preferences even though they share a page.
- **Generation Progress as a modal/inline status vs. dedicated page:** Dedicated page was approved to provide meaningful visibility for the execution lifecycle while remaining inside the Workbench.
- **Completion as a state on Progress vs. dedicated Results page:** Dedicated page was approved because accepted output and traceability deserve a distinct destination.
- **History as a primary navigation header vs. secondary side button:** Side button was approved; the user explicitly did not want History as one of the four primary headers.
- **Separate histories per configuration vs. one unified history:** One chronological history was approved so customers can find all runs in one place.
- **Opening directly into an active configuration vs. configuration list:** Configurations landing page was approved so saved configurations are managed separately from active editing.

## 7. Dependencies and implications for other lifecycle stages

| Area / lifecycle | Implications |
|---|---|
| **Sessions 002, 007, 008** | Preserve customer-led self-service, private workspace/Site rules, five-part configuration, lifecycle, immutable approved versions, and separate configuration/run approvals. |
| **Session 003** | Reuse Generation History, retained ZIP deliverables, reproducibility context, and Replication semantics. Session 015 only defines navigation and organization. |
| **Session 009** | Preview remains scoped to configuration stages 4 and 5. Session 015 defines its visibility and refresh behavior without broadening preview into earlier steps. |
| **Session 010 / dave** | dave remains the intelligence coordinator, not the Workbench UI or deterministic generation engine. Broad chat edits must preserve customer authority, structured configuration context, and dependency-aware reassessment. Consequential generation ambiguity belongs in the progress/waiting experience. |
| **Session 012 / Generation Engine** | Generation Engine consumes the approved configuration and request context; customer-facing progress does not change engine component boundaries. |
| **Session 013 / Check-All** | Final accepted status is controlled by Check-All, not by the end of generation. Incremental checks and repairs do not remove final acceptance. |
| **Session 014 / historical profiles** | Historical profiling remains optional and integrated with Distributions & Behavior. No new customer-facing profiling stage is created. |
| **01 Product** | Convert approved workflow into product requirements, user stories, MVP scope, and acceptance criteria. Do not silently treat every detailed presentation idea as implementation-complete. |
| **02 Research** | Validate customer comprehension of configuration status, five-step navigation, review/edit/chat behavior, progress information, and history discoverability where research is warranted. |
| **03 Design** | Produce flows and wireframes for Configurations, five-step editing, preview, Review & Generate, Generation Progress, Completion & Results, and secondary History navigation. Resolve the open UX details in Section 8. |
| **04 Architecture / Development Planning** | Define page-state boundaries, configuration/version links, Generation Request handoff, history/event model, progress semantics, and deliverable references. Preserve existing Generation Engine / Check-All boundaries. |
| **05 Development** | Implement only after approved product/design/technical specifications. Session 015 is not implementation authorization. |
| **06 Quality** | Verify lifecycle-state presentation, approval separation, preview behavior, navigation accessibility, progress truthfulness, traceability, Check-All acceptance gating, history consistency, and immutable prior outputs. |
| **07 Delivery / 08 Growth** | Ensure delivery links to retained outputs and history records. Customer feedback can inform later usability improvements without weakening approval, privacy, or retention rules. |

## 8. Open questions, risks, assumptions, and incomplete work

### 8.1 Open design questions

1. **Preview placement:** Should the preview live inside the Step 4/5 content panel, in a persistent side panel, or in another dedicated preview region?
2. **Step status semantics:** Does a step become complete when it has been visited, when it contains sufficient information, or only when its contents pass relevant validation? These meanings should not be conflated.
3. **Step 4 confidence/readiness:** What customer action or product condition makes the customer “confident” enough for preview to become available? No numeric confidence threshold was established.
4. **Sticky navigation:** Should the five-step navigation remain visible while the customer scrolls through a long component?
5. **Line-item editing:** Should an edit open the relevant step, allow inline editing, or use both patterns depending on the input?
6. **History detail:** Which fields should appear in the chronological list versus the individual generation detail view?
7. **Progress and results presentation:** Exact visual layout and numbered connecting-step representation remain for Design. The progress behavior must remain consistent with FS-004.
8. **History and retention:** Session 003's retention direction remains subject to storage policy and product economics. Session 015 does not establish unlimited storage or a new retention promise.

### 8.2 Risks

- **Misleading completion:** A generated candidate must not appear complete before Check-All acceptance.
- **Approval confusion:** Preview refresh, sample generation, configuration approval, and per-run approval are different actions and must be clearly distinguished.
- **Navigation ambiguity:** Status indicators must distinguish navigation progress from actual completeness or validation.
- **AI change authority:** Chat-based edits must not silently apply consequential changes or override customer intent.
- **History/output drift:** Prior generation records and deliverables must remain immutable and traceable to the exact configuration version and request.
- **Progress false precision:** Percentages and stage statuses must reflect real execution state, not presentation-driven estimates.
- **Overloaded Review page:** Consolidated review, sample output, editing, chat, and run settings must remain understandable without overwhelming the customer.
- **Unresolved retention economics:** Retaining generated outputs has storage implications; the existing storage-policy open work remains unresolved.

### 8.3 Assumptions

- The four existing primary Workbench navigation headers remain as previously outlined; Session 015 does not rename or redefine them. Generation History is explicitly outside those four headers.
- The Workbench remains within the existing customer-facing website/workspace, not a separate application.
- The Configurations landing page is the entry point when opening the Workbench.
- Session 008 lifecycle states and approval rules remain unchanged.
- Session 003 Generation History and retention requirements remain authoritative; Session 015 adds placement and list organization only.
- The preview in Steps 4 and 5 is the previously established preview capability, not a new independent generation service.

### 8.4 Out of scope

- Detailed page wireframes, final colors, typography, icon selection, responsive breakpoints, or accessibility implementation.
- Technical design of the configuration model, generation request contract, event model, progress calculation, history storage, or result storage.
- AI chat orchestration, prompt design, or implementation of configuration edits.
- Generation algorithms, validation algorithms, repair algorithms, or execution scheduling.
- Account identity, authorization, Site membership, billing, storage pricing, and retention policy redesign.
- Changes to Library, dave, Generation Engine, or Check-All responsibilities.

## 9. Next steps and recommended next session

### Recommended next session: Session 016 — Generation Program & Execution Orchestration

Session 016 should define how the Generation Program coordinates an approved Generation Request through preflight, dependency resolution, Generation Engine execution, clarification/waiting, incremental validation, Check-All handoff, and accepted delivery readiness.

It should use these Session 015 requirements as customer-facing constraints:

- The customer explicitly approves each generation on Review & Generate.
- The customer then enters the dedicated Generation Progress page.
- Progress must reflect meaningful execution and dependency-aware waiting.
- Consequential ambiguity is surfaced without silently guessing or modifying approved configuration.
- Independent safe work may continue when affected work waits.
- Incremental validation/repair does not replace final Check-All acceptance.
- Completion & Results is reached only after Check-All accepts the candidate.
- The Generation History record links the generation request, exact configuration version, execution/validation outcomes, and deliverable.

Session 016 should not reopen the visual layout of the five-step configuration experience except where an execution requirement directly affects the handoff or progress behavior. Storage and retained-deliverable policy remain an explicit concern for the planned Storage, History & Delivery work (previously Session 017).

## 10. What future sessions need to know

- Session 015 is the current customer-facing Workbench workflow record.
- The Workbench opens to a Configurations landing page showing saved configurations, name, description, and Draft/Ready/Archived status. It offers creation of a new configuration.
- Selecting a configuration opens the five-step workspace: Structure, Relationships, Data Rules, Distributions & Behavior, Generation Preferences.
- The five-step navigation is numbered, connected, labeled, icon-supported, and freely navigable. It is not a rigid wizard.
- Incomplete sections do not lock navigation. Blocking issues prevent approval, not ordinary navigation.
- Preview is available once the customer is confident in Step 4, remains visible in Steps 4 and 5, and refreshes automatically after relevant changes without repeated approval. The exact confidence/readiness condition is unresolved.
- Preview is distinct from sample/test generation. A sample is a generation event and requires explicit approval under Session 008.
- After Step 5, the customer selects Continue to Review & Generate Data.
- Review & Generate contains the full five-part configuration summary and sample output. It supports line-item edits and an AI chat area for larger changes; customer authority is preserved.
- Run-specific options appear on the same Review page, separate from reusable Generation Preferences.
- Generate Data explicitly approves that run.
- Generation Progress is a dedicated page inside the same Workbench. Reuse FS-004 from Session 003 and the Session 010 clarification/waiting behavior.
- Completion & Results is a separate page reached only after Check-All accepts the candidate.
- Generation History is one unified chronological list across configurations, accessible through a secondary side button. It is not one of the four main navigation headers.
- Each history entry identifies its configuration/version and links to generation details and retained deliverables. Session 003's reproducibility, retained ZIP, and replication requirements remain active.
- Replication creates a new run/history entry and never mutates the source configuration, history entry, or deliverable.
- The four main Workbench navigation headers were not renamed or redefined in Session 015.
- No backend architecture, detailed visual design, code, or implementation was approved in this session.
- The next session is 016 — Generation Program & Execution Orchestration.

## 11. Relevant repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 007 — Gap Analysis](./007-gap-analysis.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md)
- [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md)
- [Session 012 — Generation Engine Architecture](./012-generation-engine-architecture.md)
- [Session 013 — Validation, Repair & Quality](./013-validation-repair-and-quality.md)
- [Session 014 — Historical Data & Privacy-Preserving Profiling](./014-historical-data-and-privacy-preserving-profiling.md)
- [Architecting Sessions README](./README.md)
- [Architecting Sessions Context](./CONTEXT.md)
- [Project Context / Project Brain](../CONTEXT.md)
- [Shared Decision Log](../_shared/decision-log.md)
- [Command Center repository map](../command_center/data/project.json)

---

## 12. Feature specifications

The following feature specifications were explicitly designated during Session 015. They preserve product/design intent for later Product and Design work. They are not complete technical designs and do not authorize implementation.

### FS-015-01 — Five-Step Configuration Workbench

**Status:** Approved feature specification; detailed design unresolved; not implemented.

**Purpose**

Provide one cohesive, understandable configuration workspace in which customers can configure a dataset through five related components while retaining freedom to navigate and refine any component.

**Expected behavior and visual direction**

- A prominent horizontal five-step navigation area near the top of the workspace.
- Five numbered steps with connecting lines.
- Each step has a recognizable, professional icon and a visible label:
  1. Structure — database-oriented icon.
  2. Relationships — connected-nodes icon.
  3. Data Rules — checklist icon.
  4. Distributions & Behavior — chart icon.
  5. Generation Preferences — sliders/settings icon.
- The active step is visually clear.
- Selecting a step changes the main workspace content to that component.
- The stepper communicates state using indicators for current, complete, needs attention, and not started. The precise completion semantics remain unresolved.
- Customers can move forward and backward freely, revisit prior steps, and work on incomplete sections without being locked out.
- Missing requirements and dependencies are visible. Blocking issues affect configuration approval, not navigation.
- Changes to earlier components trigger reassessment of affected downstream elements.
- Preview becomes available once the customer is confident in Step 4 and remains visible through Steps 4 and 5. Relevant changes automatically refresh it without repeated approval.
- The preview is not a generation approval and does not authorize final generation.

**Workflow**

1. Customer opens or creates a configuration.
2. Customer enters the five-step workspace.
3. Customer navigates among the five components in any order.
4. Workbench presents relevant status, missing requirements, dependencies, and issues.
5. From Step 4 onward, once the customer is confident in the configuration, preview is available and refreshes automatically after relevant changes.
6. Customer proceeds to Review & Generate after completing Step 5.

**Boundaries and architectural implications**

- Preserve Session 008's five-component configuration model and Draft/Ready/Archived lifecycle.
- Preserve customer authority, immutable approved versions, and separate configuration/run approvals.
- Preview behavior must align with Session 009 and must not be conflated with separately approved sample/test generation.
- This is one cohesive workspace, not five independent products or a rigid wizard.
- No framework, component library, backend model, detailed validation algorithm, or final visual design was selected.
- Desktop concept is a horizontal stepper; smaller screens should adapt while retaining all five steps and their status. Exact responsive behavior remains a Design decision.

**Unresolved design questions**

- Preview placement: within the active step, persistent side panel, or separate preview region?
- What exact condition or customer action establishes confidence in Step 4 and enables preview?
- Does a step indicator mean visited, sufficiently configured, or validated?
- Should the stepper remain visible while scrolling?
- What final iconography, visual states, responsive layout, and accessibility behavior should be used?

### FS-015-02 — Configuration Review & Generation Experience

**Status:** Approved feature specification; detailed design and technical behavior unresolved; not implemented.

**Purpose**

Provide a single review-and-approval experience where customers can inspect the full configuration and sample output, make focused or broad changes, set the parameters for one generation, and explicitly authorize that run.

**Expected behavior**

- After Step 5, display a prominent **Continue to Review & Generate Data** action near the preview.
- Open a dedicated Review page.
- Show a consolidated summary of all five configuration components.
- Show the current sample output preview.
- Surface outstanding issues, warnings, recommendations, and readiness.
- Provide line-item Edit actions for individual inputs. Editing may navigate to the relevant configuration step or support inline editing; exact behavior is open.
- Provide an AI chat area for broader natural-language changes.
- AI interprets broader requests and proposes configuration updates; the customer reviews the changes and remains authoritative.
- Place run-specific generation options on this same Review page. Examples include record counts, selected tables, scenarios, time period, output format, and seed/seed override.
- Keep these run-specific values distinct from reusable Generation Preferences.
- Provide a clear **Generate Data** action. Selecting it explicitly approves that individual Generation Request and begins the generation workflow.
- Do not treat configuration Ready status as authorization for a future run.

**Workflow**

1. Customer finishes or is ready to review the five configuration components.
2. Customer selects Continue to Review & Generate Data.
3. Workbench displays the full configuration summary and sample output.
4. Customer inspects readiness, warnings, and recommendations.
5. Customer makes targeted changes through line-item editing or broader changes through AI chat.
6. Customer reviews any AI-proposed configuration changes before accepting them.
7. Customer enters run-specific parameters on the same page.
8. Customer selects Generate Data, explicitly approving the run.
9. Workbench transitions to the dedicated Generation Progress page.

**Boundaries and architectural implications**

- Reusable configuration preferences remain separate from per-run Generation Request parameters (Session 008).
- Configuration approval and generation-event approval remain separate.
- AI assistance does not silently override customer intent or autonomously commit consequential changes without customer review.
- The Generation Program receives the approved configuration version and the individually approved Generation Request.
- Generation History records the request and resolved settings.
- The page is a customer-facing product feature; no chat orchestration, prompt design, API contract, generation algorithm, or backend implementation is specified here.

**Unresolved design questions**

- Should line-item editing open the relevant step, support inline edits, or use both?
- How should AI-proposed changes be previewed and accepted in the review experience?
- Which readiness issues block generation versus appear as warnings? Existing validation/readiness rules remain authoritative; this session does not redefine them.
- Which run-specific settings are required for the MVP, and which are optional?
- How should the review page remain comprehensive without becoming visually overwhelming?

---

**Session 015 is closed.** The recommended next session is **Session 016 — Generation Program & Execution Orchestration**.
