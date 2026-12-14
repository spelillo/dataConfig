# Session 010 — dave & Intelligence Architecture

**Date:** December 14, 2026  
**Lifecycle:** 00 — Architecting Sessions  
**Status:** Closed — conceptual decisions established; feature specifications documented; implementation and technical design remain open  
**Objective:** Establish dave's role as the intelligence coordinator across the complete configuration lifecycle; define how intelligence capabilities are orchestrated, how customer context is maintained and reassessed, how dave assists customers without taking authority away from them, and how provenance is handled without burdening the customer experience.

## Executive summary

Session 010 establishes dave as the central intelligence coordinator for configurations from the customer's first input through configuration refinement, generation preparation, and the generation workflow. dave is not merely a Library search utility or a conversational helper attached to individual fields. He coordinates the intelligence needed to understand customer intent, retrieve and apply relevant Library knowledge, interpret and refine configuration requirements, identify gaps and dependencies, and coordinate clarification when generation encounters consequential ambiguity.

The architectural principle is **one dave, multiple coordinated intelligence capabilities**. dave may dynamically select and coordinate AI models, specialized processes, Library retrieval operations, and deterministic capabilities as needed. That flexibility is bounded by defined responsibilities, permissions, customer authority, deterministic validation, and traceability. Exact models, agents, routing mechanisms, and service boundaries remain unresolved.

The customer's configuration must be represented as a continuously maintained structured state. Conversation history can support interpretation, but it is not the authoritative working representation. Every new or changed input triggers reassessment of dependent configuration logic. Reassessment is selective: only affected downstream fields, recommendations, rules, and previews are reconsidered; unaffected answers and accepted decisions remain intact. A change to an earlier answer must not blindly overwrite later customer answers.

Customer authority remains central. dave may populate an individual field when the customer invokes its generate control, using the existing inputs and relevant knowledge; the customer can edit the proposed value before accepting it. Broader recommendations that affect intended dataset output must be presented for review before implementation. If consequential ambiguity is discovered during the generation workflow, the affected work is clarified through the generation waiting/progress experience rather than silently guessed. The experience must be interruption-minimizing: independent work can continue while only affected work and its dependents wait.

The customer-facing experience should remain focused on the configuration and resulting dataset. Detailed provenance is maintained internally for traceability, debugging, and review, but should not be continuously displayed. dave explains relevant recommendations and questions in natural, useful language. Customers who want broader information about the product's methods can navigate to the website's About or Product pages.

The session also establishes a bounded follow-up-question approach across configuration stages 4 and 5: dave may identify gaps proactively and ask dynamic, context-specific questions, but should ask **one to four additional questions combined across both stages**, not one to four per stage. Unanswered items may be addressed using available context and Library evidence where reasonable, with their source and uncertainty retained; material unresolved uncertainty can prevent configuration readiness.

**Feature specifications documented:**  
1. **FS — Context-Aware Configuration Refinement & Intelligent Field Assistance** (a distinct specification explicitly requested during this session; documented here for future evaluation, not implemented).  
2. **FS-004 addendum — Generation-Period Clarification and Dependency-Aware Waiting** (an extension to the existing Dynamic Generation Progress feature specification; the session establishes the intended behavior, while UI and technical implementation remain open).

This session is conceptual product/architecture work. It does not select specific models, agent frameworks, orchestration technology, context-store schema, UI layout, or implementation algorithms.

## 1. Review basis and precedence

This session builds on the following repository records and applies the repository's reverse-chronological topic-precedence rule: the newest session that substantively addresses a topic establishes its current stance; earlier records remain historical context for portions not superseded.

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md): dave's foundational librarian/brain role; Library retrieval; customer-guided configuration; Workbench and Generation Program separation.
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md): Generation Program responsibilities, explicit generation approval, and FS-004 Dynamic Generation Progress.
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md): five-component configuration model, customer authority, input interpretation, validation, dependencies, recommendations, approvals, and provenance.
- [Session 009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md): Library independence, contextual retrieval, application levels, evidence governance, and customer control.
- [Decision Log](../_shared/decision-log.md): current concise approved decisions.
- [Project Brain](../CONTEXT.md): current product and architecture context.

Session 010 refines dave's role beyond the narrower wording in Session 002. Session 002's definition of dave as librarian/brain remains valid as a foundational responsibility, but Session 010 establishes that dave coordinates intelligence across the entire configuration lifecycle. Session 010 does not make dave the owner or authority of the Library, nor does it replace the deterministic Generation Program.

## 2. dave's role across the configuration lifecycle

### Decision D10-01 — dave is the end-to-end configuration intelligence coordinator (Approved)

dave coordinates intelligence for configurations from initial customer input through refinement, readiness, and the generation workflow.

His responsibilities include:
- Understanding customer requests and translating business language into configuration requirements.
- Coordinating contextual Library retrieval and interpreting relevant knowledge.
- Understanding the five configuration components and their dependencies.
- Identifying missing information, contradictions, gaps, and opportunities for improvement.
- Recommending configuration changes and helping the customer refine requirements.
- Providing field-level assistance when explicitly invoked by the customer.
- Maintaining and reassessing the structured configuration context as inputs change.
- Coordinating clarification when consequential ambiguity is discovered during generation.
- Preparing and coordinating the intelligence needed around generation while leaving deterministic execution and validation to the Generation Program.

**Rationale:** Configuration is an evolving, connected definition, not a one-time form submission. A single coordinating intelligence layer can preserve continuity across the experience and prevent customers from having to restart or restate context at each stage.

**Boundary:** dave does not own the Library's authority, silently override customer-defined requirements, or replace the Generation Program's deterministic execution and validation responsibilities.

### One dave, multiple coordinated capabilities

The conceptual model is one customer-facing dave coordinating multiple capabilities. Candidate capability areas include:

1. **Input interpretation** — translate customer language and responses into actionable configuration requirements.
2. **Knowledge coordination** — retrieve, filter, and apply relevant Library knowledge.
3. **Configuration intelligence** — understand the five configuration components and their dependencies.
4. **Recommendation intelligence** — identify gaps and opportunities, recommend improvements, and assist with field values.
5. **Validation intelligence** — detect ambiguity, contradictions, missing requirements, and readiness issues.
6. **Generation preparation and coordination** — ensure the approved configuration and required context are available and coordinate clarification during the generation lifecycle.

These are conceptual responsibilities, not a decision to create six independent agents, models, services, or processes.

## 3. Intelligence coordination and boundaries

### Decision D10-02 — Dynamic orchestration within defined boundaries (Approved direction)

dave dynamically selects and coordinates the AI models, specialized processes, Library retrieval operations, and deterministic capabilities needed for a particular task. The system should not assume that every interaction requires the same fixed set or sequence of capabilities.

Dynamic orchestration must operate within these boundaries:

- **Responsibilities:** each capability has a defined purpose and scope.
- **Authority:** specialized processes cannot independently override customer requirements or an approved configuration.
- **Permissions:** each process receives only the information and operations needed for its task.
- **Coordination:** dave manages sequencing, dependencies, and consolidation of results.
- **Validation:** deterministic logic remains responsible for enforcing technical rules and validating generated output.
- **Traceability:** meaningful actions and decisions remain attributable to the capability/process that produced them.

**Rationale:** The intelligence required varies with the customer's request, the state of the configuration, and the issues encountered. Dynamic selection supports flexibility without creating unbounded agent autonomy.

**Unresolved:** exact model selection, agent topology, process boundaries, routing policy, permission enforcement, orchestration technology, and failure/recovery behavior.

## 4. Customer authority, field assistance, and recommendations

### Decision D10-03 — dave assists but does not silently change intended output (Approved)

Three interaction types are distinguished.

#### 4.1 Customer-invoked field assistance

When the customer clicks a field's generate icon/control, dave may populate that field using the existing configuration inputs and relevant Library knowledge. The populated value is a proposed field value that the customer can edit before accepting it.

This interaction is distinct from silently changing configuration values in the background. The customer explicitly invokes the assistance and retains control over the proposed value.

#### 4.2 Broader configuration recommendations

dave may identify missing details, inconsistencies, and improvements to the configuration. If a recommendation changes or could materially affect intended dataset output, dave presents it for customer review before implementing it.

Recommendations do not become accepted requirements merely because dave generated them. Existing Session 008 review states and customer authority continue to apply.

#### 4.3 Ambiguity discovered during generation

If consequential ambiguity or missing information is discovered while preparing or generating a dataset, dave raises the issue through the generation waiting/progress experience. dave explains what is uncertain, why it matters, and the potential effect on the output. The customer supplies clarification or reviews any proposed configuration change before the affected work proceeds.

The workflow must not silently guess a consequential requirement or change a customer-approved requirement.

## 5. Context management and dependency-aware reassessment

### Decision D10-04 — Structured, continuously maintained configuration context (Approved)

dave's authoritative working understanding is maintained as structured configuration state that updates continuously. Conversation history may support interpretation and provide interaction context, but it must not be the primary or authoritative representation of the configuration.

The evolving context should preserve, as applicable:
- Customer inputs and accepted changes.
- Current configuration values and their relationships.
- Relevant Library knowledge retrieved and how it applies.
- Dependencies between fields, rules, components, and downstream outputs.
- Recommendations and their review outcomes.
- Outstanding questions and unresolved issues.
- Assumptions, estimates, and their uncertainty.
- Relevant generation activity and decisions.

This is a conceptual requirement for structured state, not a finalized schema or storage design.

### Decision D10-05 — Reassess after every input, selectively by dependency (Approved)

Every new or changed customer input triggers reassessment of configuration logic using the accumulated structured context.

Reassessment is dependency-aware and selective:
- Identify which downstream fields, recommendations, rules, and previews depend on the changed input.
- Reassess only affected items.
- Preserve unaffected answers and accepted decisions.
- Do not automatically overwrite later customer answers simply because an earlier answer changed.
- If a later answer becomes inconsistent or invalid, explain the dependency and ask for clarification or review where needed.
- Refresh affected previews and downstream calculations.
- Preserve traceability of the input change and its effects.

**Example established in the session:** If the customer changes answer 5 while working on question 8, reassess questions 6, 7, and 8 if they depend on answer 5. Questions 1–4 remain unchanged if unaffected.

**Rationale:** Configuration answers build on prior information, but recalculating everything or discarding later answers would create unnecessary friction and undermine customer trust. Reassessment should follow actual dependencies.

## 6. Follow-up questions across configuration stages 4 and 5

### Decision D10-06 — Bounded proactive refinement (Approved)

dave should proactively identify gaps and ask relevant follow-up questions during:
- Stage 4: Distributions & Behavior.
- Stage 5: Generation Preferences.

The follow-up purposes are defined by the configuration model, but the actual questions may change dynamically based on the customer's industry, use case, existing answers, retrieved Library knowledge, and identified gaps. dave may ask context-specific questions beyond a rigid predefined list when they are useful.

The total additional follow-up question allowance is **one to four questions combined across stages 4 and 5**, not one to four questions in each stage.

The intent is to improve output quality without creating analysis paralysis or an unnecessarily long onboarding/configuration experience.

If a customer does not answer a follow-up:
- dave may use existing customer context and relevant Library evidence where reasonable.
- Estimates or inferred values must not be represented as customer-provided facts.
- Source and uncertainty remain available in the internal structured context.
- If the missing information creates material uncertainty affecting the intended output, the configuration may remain not Ready and require clarification.

The exact policy for prioritizing questions, deciding when the one-to-four allowance is exhausted, and distinguishing optional from blocking gaps remains to be specified in product/UX design.

## 7. Generation-period clarification and user experience

The session confirms that consequential ambiguity discovered during generation should be handled in the generation waiting/progress experience associated with FS-004, rather than silently assumed or deferred to an unrelated interface.

### UX principle — Minimize interruption and preserve independent progress (Approved direction)

- Pause only the affected task and tasks that depend on its unresolved result.
- Allow independent generation tasks to continue where technically safe.
- Clearly distinguish work that is continuing, waiting for customer input, and blocked by a dependency.
- Explain the issue and its potential impact in concise, customer-understandable language.
- When the customer responds, dave reintegrates the clarification into the structured configuration context and coordinates the affected work.
- Preserve the clarification, response, any reviewed configuration change, and the affected generation activity.

The experience must not imply that all generation has stopped if independent tasks are still progressing. It must also not claim completion while affected required work remains unresolved.

Detailed UI behavior, event model, task dependency representation, pause/resume mechanics, and cancellation/recovery behavior remain unresolved.

## 8. Provenance and customer-facing explanation

### Decision D10-07 — Internal provenance; output-focused customer experience (Approved)

Meaningful provenance remains important internally. dave and the platform should preserve the origin of relevant configuration values, recommendations, assumptions, estimates, Library-derived information, and deterministic results so that decisions can be reviewed, debugged, and traced.

However, provenance should not be displayed continuously or prominently throughout the customer configuration experience.

Customer-facing principles:
- Keep the interface focused on the customer's configuration and desired dataset output.
- Explain a recommendation or question when the explanation helps the customer make a decision.
- Do not expose internal confidence scores, confidence labels, orchestration details, or unnecessary provenance metadata in the ordinary configuration flow.
- Customers who want broader information about how the product works can navigate to the website's About or Product pages.

This does not remove internal provenance requirements established in Sessions 008 and 009. It clarifies the presentation boundary: traceability is retained internally, while the ordinary customer experience remains focused on useful decisions and output.

## 9. Feature specifications

The following specifications preserve the user's explicit FEATURE SPEC designation and the feature behavior established during this session. They are documentation for future evaluation and design; they do not assert implementation.

### FEATURE SPEC — Context-Aware Configuration Refinement & Intelligent Field Assistance

**Status:** Documented feature specification; not implemented. Individual behavior described below reflects decisions established in Session 010. Technical design and implementation remain open.

#### Purpose

Provide a continuously context-aware dave experience that helps customers build and refine high-quality configurations without requiring them to understand every technical detail or repeatedly restate information. dave should use the customer's accumulated configuration context and relevant Library knowledge to assist with fields, identify gaps, ask targeted follow-up questions, and maintain consistency as the configuration evolves.

#### Expected behavior

1. **Continuous context interpretation**
   - Interpret each new customer input in the context of the current configuration, previous answers, and relevant Library knowledge.
   - Maintain structured configuration state as the authoritative working representation.
   - Update the state as inputs and accepted changes occur.

2. **Contextual Library retrieval**
   - Retrieve relevant Library knowledge when it can help interpret, recommend, validate, or refine a configuration.
   - Apply Library knowledge according to the established Session 009 application levels: Direct Application, Recommendation, or Reference Only.
   - Do not allow Library knowledge to silently override explicit customer requirements.

3. **Customer-invoked field assistance**
   - When the customer invokes a field's generate control, use existing inputs and relevant knowledge to propose/populate a field value.
   - Allow the customer to edit the proposed value before accepting it.
   - Do not treat an unaccepted proposal as a customer-approved requirement.

4. **Contextual configuration refinement**
   - Identify missing information, conflicts, dependencies, and meaningful opportunities to improve the configuration.
   - Present recommendations that affect intended output for customer review before implementation.
   - Explain relevant recommendations in clear language without exposing unnecessary internal process detail.

5. **Proactive follow-up questions**
   - Ask dynamic, context-specific questions during stages 4 and 5.
   - Limit additional follow-ups to one to four questions combined across both stages.
   - Avoid repetitive questions and analysis paralysis.
   - Use existing context and Library evidence when a customer leaves a question unanswered, where reasonable.
   - Preserve the distinction between customer-provided facts and inferred or estimated values.
   - Do not mark a configuration Ready when material unresolved uncertainty remains.

6. **Dependency-aware reassessment**
   - Reassess configuration logic after every new or changed input.
   - Identify and reassess only affected downstream fields, recommendations, rules, calculations, and previews.
   - Preserve unaffected answers and accepted decisions.
   - Never automatically overwrite a later customer answer solely because an earlier answer changed.
   - Explain when a prior answer has become inconsistent and request clarification where needed.

7. **Preview coordination**
   - Reflect affected configuration changes in the progressive preview described by Session 009 / FS-007.
   - Refresh affected dependencies without unnecessarily rebuilding unaffected preview content.
   - Preserve the distinction between a configuration preview and approval of a final generation event.

8. **Generation-period clarification**
   - If consequential ambiguity is discovered during generation, raise it through the FS-004 progress/waiting experience.
   - Pause affected work and dependent work while allowing independent tasks to continue when safe.
   - Explain why clarification is needed and the possible output impact.
   - Incorporate the customer's response and resume/recoordinate affected work without silently guessing.

9. **Internal provenance and customer experience**
   - Retain internal source and decision traceability for inputs, recommendations, assumptions, estimates, retrieved knowledge, and resulting changes.
   - Keep the ordinary customer interface focused on the configuration and output.
   - Do not display confidence labels or detailed internal provenance by default.

#### Workflow

1. Customer provides an answer, changes an existing answer, or invokes field assistance.
2. dave interprets the input against the structured configuration state.
3. dave retrieves relevant Library knowledge where useful.
4. dave updates the structured state and reassesses affected dependencies.
5. dave proposes a field value, recommendation, or clarification as appropriate.
6. Customer edits/accepts a field proposal or reviews consequential configuration recommendations.
7. Affected previews and configuration-readiness findings update.
8. During generation, consequential unresolved ambiguity is routed through the progress/waiting experience; affected tasks wait for clarification while independent work may continue.
9. dave incorporates the customer's response and coordinates the affected workflow.

#### Permissions and authority boundaries

- The customer remains authoritative over customer-defined configuration requirements.
- A customer-invoked field proposal remains editable and requires customer acceptance.
- Recommendations that materially affect intended output require customer review before implementation.
- Specialized processes coordinated by dave cannot independently override approved configuration.
- Library knowledge informs the experience but does not silently supersede customer intent.
- Deterministic generation and validation remain the Generation Program's responsibility.
- Internal provenance is retained without requiring routine customer-facing display.

#### Architectural implications

- A structured, continuously updated configuration context is required.
- Dependency relationships must support selective reassessment and preview refresh.
- dave needs a coordination boundary for dynamic selection of AI, retrieval, specialized, and deterministic capabilities.
- The system must distinguish customer input, generated proposals, accepted changes, inferences, and unresolved issues.
- Generation progress must be able to represent task-level waiting and continuing work, not only a single global loading state.
- Provenance and change history must remain internally traceable.

#### Dependencies

- Session 002: dave, Library, Workbench, and Generation Program responsibilities.
- Session 008: five-component configuration model, customer authority, recommendation states, validation, dependencies, and configuration versioning.
- Session 009: Library retrieval/application levels, evidence governance, and progressive preview / FS-007.
- Session 003 / FS-004: Dynamic Generation Progress, extended below.

#### Unresolved questions

- What structured context representation and persistence model should be used?
- How are dependencies represented and evaluated?
- How are models and specialized capabilities selected, permissioned, monitored, and recovered?
- How are follow-up questions prioritized within the one-to-four combined limit?
- What precisely distinguishes a non-blocking estimate from material uncertainty that blocks Ready?
- What is the detailed UX for field generation, recommendation review, and generation-period clarification?
- What is the task/event model for pausing and resuming only affected generation work?
- What internal provenance granularity and retention policy are required?

### FEATURE SPEC — FS-004 Addendum: Generation-Period Clarification & Dependency-Aware Waiting

**Parent specification:** FS-004 — Dynamic Generation Progress, in [Session 003](./003-generation-validation-privacy-and-platform-direction.md).  
**Status:** Approved behavioral direction for documentation; detailed design and implementation remain open.

#### Purpose

Extend the existing generation progress experience so dave can request customer clarification when consequential ambiguity is discovered during generation preparation or execution, while minimizing disruption to independent work and preserving accurate progress visibility.

#### Expected behavior

- dave monitors the generation lifecycle for consequential ambiguity or missing information that could materially affect structure, relationships, data rules, distributions, behavior, or intended output.
- When clarification is required, identify the affected task and dependent tasks.
- Pause affected work that cannot safely proceed without the answer.
- Continue independent generation tasks where safe and technically possible.
- Present the clarification in the existing generation progress/waiting experience.
- Explain what is uncertain, why it matters, and the possible effect on the dataset.
- Allow the customer to clarify the requirement and review any proposed configuration change before it is applied.
- Incorporate the response into structured configuration context and reassess affected dependencies.
- Resume or re-coordinate affected work using the clarified direction.
- Preserve the question, customer response, accepted configuration change (if any), and associated generation activity in traceable history.

#### UX requirements

- Clearly distinguish tasks that are continuing, waiting for customer input, or blocked by a dependency.
- Do not make the entire generation experience appear stopped when independent work continues.
- Do not report misleading progress or completion.
- Keep the question concise and actionable; do not expose internal confidence scores or orchestration details.
- Avoid interrupting the customer for minor uncertainty that does not materially affect output.

#### Authority and safety boundaries

- Do not silently guess consequential requirements.
- Do not silently modify customer-approved configuration.
- The customer retains authority over clarification and consequential configuration changes.
- Unresolved material ambiguity blocks the affected work; it does not authorize an invented assumption.
- Independent work may continue only when dependency and technical constraints make that safe.

#### Dependencies and implications

- Extends existing FS-004 stage visibility and truthful progress reporting.
- Depends on dave's structured context and dependency-aware reassessment defined in Session 010.
- Requires generation tasks/dependencies to be represented at a granularity sufficient to pause affected work independently.
- Requires the progress experience to support customer input during an active generation workflow.

#### Unresolved questions

- Exact task dependency and safe-continuation rules.
- Event reporting and progress calculation while tasks are waiting.
- Pause/resume, timeout, cancellation, and recovery behavior.
- How changes that invalidate already completed work are detected and rerun.
- Detailed interaction design and technical architecture.

## 10. Decisions and status summary

| ID | Decision | Status |
|---|---|---|
| D10-01 | dave coordinates configuration intelligence from first input through the generation workflow. | Approved |
| D10-02 | dave dynamically orchestrates AI models, specialized processes, Library retrieval, and deterministic capabilities within defined boundaries. | Approved direction; implementation open |
| D10-03 | Field assistance is customer-invoked and editable; consequential configuration recommendations require customer review; generation ambiguity is clarified rather than silently guessed. | Approved |
| D10-04 | Structured, continuously updated configuration context is authoritative; conversation history is supporting context. | Approved |
| D10-05 | Every input triggers dependency-aware reassessment; only affected downstream items change, and later customer answers are not automatically overwritten. | Approved |
| D10-06 | Proactive follow-up questions are dynamic and limited to one to four additional questions combined across stages 4 and 5. | Approved |
| D10-07 | Provenance remains internally traceable; ordinary customer experience stays output-focused and does not expose detailed provenance/confidence by default. | Approved |
| FS-010-A | Context-Aware Configuration Refinement & Intelligent Field Assistance. | Feature specification documented; not implemented |
| FS-004 addendum | Generation-period clarification with affected-task waiting and independent progress. | Behavioral direction approved; technical design open |

## 11. Changes to requirements, principles, and constraints

This session establishes or clarifies the following requirements:

1. dave is the end-to-end intelligence coordinator for configuration workflows, not only a Library librarian or conversational interface.
2. Intelligence capabilities may be selected dynamically, but must have defined responsibility, authority, permission, coordination, validation, and traceability boundaries.
3. The structured configuration context is the authoritative working state; conversational history is not sufficient as the source of truth.
4. Every new or changed input triggers dependency-aware reassessment.
5. Reassessment must be selective and must preserve unaffected customer answers and accepted decisions.
6. A generated field suggestion is customer-invoked, editable, and not accepted until the customer accepts it.
7. Consequential configuration recommendations require customer review before implementation.
8. Consequential ambiguity discovered during generation must be raised through the progress/waiting experience.
9. Generation clarification should pause only affected work and dependencies when safe; independent work should continue.
10. Follow-up questions across stages 4 and 5 are limited to one to four combined.
11. Provenance remains internally available, while detailed provenance and confidence indicators are not routinely displayed to customers.
12. Customer authority and the Generation Program's deterministic execution/validation role remain unchanged.

## 12. Open questions, risks, and assumptions

### Open technical/design questions

- Structured context schema, storage, lifecycle, and synchronization.
- Dependency graph/model for configuration values, questions, recommendations, rules, and previews.
- Dynamic capability/model routing, permission model, and orchestration failure handling.
- Task-level generation dependency representation and safe pause/resume behavior.
- Detailed UI patterns for field assistance, recommendations, and in-generation clarification.
- Follow-up prioritization and exact policy for unanswered questions.
- Provenance data model, granularity, and retention.
- How dave's context is reconciled with configuration versions, approvals, and generation events.

### Risks

- Unbounded orchestration could create unpredictable behavior unless responsibility and permission boundaries are enforced.
- Treating conversation history as authoritative could lose or distort accepted configuration state.
- Broad reassessment could overwrite valid customer answers or create unnecessary friction.
- Excessive follow-up questions could create analysis paralysis; the combined one-to-four limit is intended to constrain this.
- Pausing all generation for a local ambiguity would create unnecessary delays; task-level dependency handling is required.
- Hiding provenance from the routine interface must not lead to losing internal auditability.
- dave's coordination role must not blur the boundary between AI assistance and deterministic generation/validation.

### Assumptions

- The existing five-component configuration model remains authoritative.
- The Library remains independent of dave and any particular model/provider.
- The Generation Program remains the deterministic execution and validation authority.
- Existing configuration approval and explicit per-generation approval requirements remain in force.
- Session 009's progressive preview direction remains applicable.

## 13. Dependencies and implications for other lifecycle stages

**Product**
- Define dave as a continuous configuration intelligence capability in the product experience.
- Keep the customer journey focused on useful decisions and dataset outcomes.
- Preserve customer control over generated field values and consequential recommendations.
- Design generation clarification as part of the existing progress/waiting experience rather than a separate unrelated workflow.

**Research**
- Validate whether the one-to-four follow-up approach is sufficient and understandable across different industries and use cases.
- Evaluate customer expectations around AI-generated field values, recommendation review, and clarification during long-running generation.
- Research suitable orchestration, context-state, and task-dependency approaches when technical exploration is appropriate.

**Design**
- Design field-level generate controls and editable proposed values.
- Design clear recommendation review and acceptance interactions.
- Design task-level progress states for continuing, waiting, and dependency-blocked work.
- Avoid routinely exposing internal provenance and confidence labels; provide concise explanations when they help customers decide.
- Preserve accessibility and avoid unnecessary interruption.

**Architecture**
- Define structured configuration context and its relationship to versioned configuration state.
- Define capability boundaries, permissions, and orchestration contracts.
- Define dependency-aware reassessment and task-level generation coordination.
- Preserve deterministic generation/validation separation and internal provenance.

**Development Planning**
- Convert the feature specifications into scoped requirements and technical designs only after product/design/architecture decisions are sufficiently mature.
- Do not infer specific agents, model vendors, service topology, or storage technology from this conceptual session.

**Quality**
- Verify that changed inputs reassess only affected dependencies.
- Verify unaffected accepted answers remain intact.
- Verify dave cannot silently apply consequential recommendations.
- Verify generation progress accurately distinguishes continuing and waiting tasks.
- Verify unresolved material ambiguity blocks affected work without fabricating a value.
- Verify internal provenance survives while routine UI remains output-focused.

## 14. Next steps and recommended next session

Recommended next session: **Session 011 — dave Context, State & Orchestration Architecture**.

The next session should translate the conceptual decisions into a more precise architecture without jumping directly into implementation. Recommended focus:
1. Define the relationship between structured working context, versioned configuration, conversation history, and generation events.
2. Define the conceptual dependency model used for selective reassessment.
3. Define capability contracts and permission/authority boundaries for dynamic orchestration.
4. Define how dave coordinates with the Library, Workbench, and Generation Program.
5. Define task-level clarification and safe continuation requirements for FS-004.
6. Identify which decisions belong in product requirements, UX specifications, or technical architecture.

Before that session, review the files listed below and reconstruct each topic using reverse-chronological precedence.

## 15. What future sessions need to know

- dave is the central intelligence coordinator for configurations from first customer input through the generation workflow.
- The architectural principle is **one dave, multiple coordinated intelligence capabilities**. Capabilities may be dynamically selected, but only within explicit boundaries for responsibility, authority, permissions, coordination, validation, and traceability.
- dave is not the Library's owner or authority. The Library remains independent of dave and model providers.
- The customer remains authoritative. A customer-invoked field generate control may populate an editable proposal; broader recommendations that affect intended output require customer review before implementation.
- dave's authoritative working context is structured and continuously updated. Conversation history is supporting context, not the source of truth.
- Every input triggers selective dependency-aware reassessment. Reassess affected downstream items only; preserve unaffected answers and never automatically overwrite later customer answers.
- Across stages 4 and 5, ask one to four additional follow-up questions combined, dynamically selected to improve quality without analysis paralysis.
- If consequential ambiguity is discovered during generation, raise it in the generation progress/waiting UX. Pause affected work and dependents; continue independent tasks where safe. Never silently guess.
- Provenance remains internally traceable. The customer-facing experience should remain output-focused and should not routinely display detailed provenance or confidence indicators.
- FS — Context-Aware Configuration Refinement & Intelligent Field Assistance is documented here as a feature specification, not implemented.
- FS-004's generation clarification addendum is an approved behavioral direction, but its detailed UX and technical design remain open.
- Session 009's progressive preview (FS-007) remains limited to stages 4 and 5 and is distinct from final generation approval.
- Do not choose specific models, agent frameworks, orchestration technology, schemas, or UI details without further work.
- Apply reverse-chronological precedence topic by topic. Session 010 supersedes earlier wording only where it substantively addresses the same topic.

## 16. Relevant repository references

- [Project Brain](../CONTEXT.md)
- [Session archive index](./README.md)
- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction / FS-004](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 009 — Library Architecture & Knowledge Acquisition / FS-007](./009-library-architecture-and-knowledge-acquisition.md)
- [Decision Log](../_shared/decision-log.md)
- [Command Center repository map](../command_center/data/project.json)

---

**Session 010 closeout:** dave's role, intelligence coordination principles, context-management direction, dependency-aware reassessment, customer-facing authority boundaries, follow-up-question limits, and provenance presentation principles are documented. Feature specifications are preserved for future product/design/architecture work. No product code or implementation was created by this session.
