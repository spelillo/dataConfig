# Session 030 Part C · Dataset Management and User Flow Planning

Stage 03 · User flows · December 19–21, 2026 · **Closed under [03-R2](../../_shared/codex-session-prompts.md#03-r2-design-session-ender-prompt)**

[Closeout and execution evidence](#session-030-part-c-closeout) · [Next Session Handoff](#next-session-handoff)

## 3.9.4 · Dataset Deletion Workflow

**CEO approved A–C as proposed, including individual deletion of imported Site datasets.** A tester has two Retail Orders v2 runs and needs to remove the older result while keeping the configuration for another test. [Research 027](../../02_research/customer-discovery/027-followup.md) supports investigating repeat work. This scenario and the wording below still need usability testing.

The [Part B handoff](030-personal-dashboard.md#next-session-handoff) preserves P-184–231. [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) decisions 017-02, 03 and 07 establish deletion scope, timing and confirmation. [FS-017-01](../../00_architecting_sessions/017-storage-history-and-delivery.md#fs-017-01--deletion-warnings--confirmation-ux) supplies the warning requirements. See [UF-25, 30, 34–36 and 38](inventory.md).

### P-232 · A · Identify one result

From a [Datasets row](030-personal-dashboard.md#391--datasets-list-and-available-actions) or [Dataset Details](030-personal-dashboard.md#392--dataset-details-page), open the actions menu and select **Delete dataset**. Both paths open the same review. Keep deletion separate from Download ZIP. A name and version can match several runs, so identify the workspace and exact dataset ID throughout.

| Workspace | Who can proceed | Scope |
|---|---|---|
| Personal | Owner of the personal result | Only that result, including one from an archived configuration |
| Site | Current Edit or Owner under P-210 | That Site’s result for everyone with access. Read alone, including automatic organization Read, cannot delete. |

Verify the target and current delete permission on opening and again at submission. Neither visibility nor a download link authorizes deletion. For identically named Sites, include Site ID and ownership context. Never reveal private source links.

**Imported results · CEO approved.** Apply the same deletion right to one imported Site result. Keep the copied configuration read-only and preserve independent originals and other copies. [D7-11](../../00_architecting_sessions/007-gap-analysis.md#211-copy-versus-replicate) and [P-220–222](030-personal-dashboard.md#387--copy-to-site-and-replicate) establish independence and immutability. Treating removal as a lifecycle action lets an editor remove one file without deleting the entire snapshot.

### P-233 · B · Explain the consequences and confirm

Example for a Site-generated result with retained history, using illustrative values.

> **Delete dataset DS-1042?**
>
> Retail QA · Site ST-004821 · Owner Sarah Mitchell<br>
> Retail Orders v2 · Generated Dec 18, 2026 at 2:14 PM EST<br>
> 30,000 rows · CSV and JSON · 8 MB ZIP
>
> Everyone in Retail QA will immediately lose access to this dataset, all its tables and formats, and its ZIP. Existing download links will stop working. You can’t undo this.
>
> The configuration, other runs and independent copies will remain. Generation History will keep the run details and mark it **Dataset Deleted**.
>
> We’ll permanently purge the dataset and ZIP, including applicable backups and replicas, within 30 calendar days. Files already saved outside dataConfig are unaffected.
>
> **Cancel**　 **Delete dataset**

Localize the timestamp, label imports and show only verified values. In Personal, use “You’ll immediately lose access” and omit Site details. Add “Your lifetime activity totals will stay the same.” Omit the history sentence when no authorized entry remains. Never recreate erased history. Deleting history alone keeps the dataset and configuration. Deleting a configuration affects all associated results and has a separate typed confirmation.

Use a labelled modal with a readable warning, visible focus and keyboard navigation contained while open. Focus **Cancel** first. Cancel or Escape before submission changes nothing and returns focus to the invoking control. Keep both actions reachable at 320 px with 44 px touch targets. Only an explicit **Delete dataset** submits. No typed phrase for one dataset. Announce “Deleting dataset…” and prevent repeat submissions. Dismissal after submission cannot recall the request.

### P-234 · C · Verify the outcome and return

| Situation | Response |
|---|---|
| Deletion accepted | Immediately revoke access and old links. Clear previews, stale Details and pending row responses across affected views. Keep any existing history marked **Dataset Deleted** without preview, download or restore. Announce “Dataset DS-1042 deleted. Retail Orders v2 is still available” only when the configuration remains accessible. Otherwise announce only the verified deletion. |
| Return from either entry | Restore the authorized list, search, filters, sort and position. Focus the next row, previous row or list heading. Direct visits return to that workspace’s list. Distinguish no matches (Clear filters) from an empty inventory (Workbench). Back and old links must recheck access. |
| Target or scope changed | Stop. Never substitute another run. Refresh the authorized view and require a fresh review for a changed selection. If another user already removed it, announce unavailability without claiming credit or decrementing twice. |
| Permission changed | Dismiss the confirmation and remove restricted actions. Clear any revoked preview immediately. If workspace access is lost, clear its data and follow [P-209](030-personal-dashboard.md#phase-38--sites-and-shared-workspace-navigation). Do not infer deletion from denied access. |
| Confirmed failure | Announce “Dataset wasn’t deleted.” Keep authorized content available. Offer Retry through fresh review, or support if the problem persists. |
| Interrupted or unknown | Announce “We couldn’t confirm deletion.” Offer **Check status**. Verify the original result before another attempt. While uncertain, withhold success, storage credit and repeat submission. If retained and authorized, reopen review on request. If unavailable, clear stale content. |

Update Recent Datasets and current personal counts under P-201 and P-204, or the affected Site’s inventory and Overview under P-213. Refresh storage using verified usage. ZIP size cannot predict recovered space. At the storage limit, allow deletion and retry eligible work once capacity is confirmed. Preserve P-208 aggregate lifetime activity without reconstructing deleted details.

### Walkthroughs for validation

1. Start with two personal runs totaling 50,000 rows. Delete the 30,000-row run from the filtered list. Expect one dataset and 20,000 rows, even with two export formats. Lifetime counts stay unchanged. Verify the surviving run opens and the old ZIP link fails.
2. Erase only the second run’s history. Preview still works. From Details, cancel by keyboard and verify focus and preview. Then confirm deletion. Expect zero datasets, no recreated history and no Recent Datasets section.
3. Repeat in a Site with an imported result. Check the personal original and a second Site copy independently. Downgrade Edit to Read during confirmation, then revoke access during preview. Verify no late rows appear.
4. Interrupt submission at the storage limit. Recheck before retry. Verify a single count change, a single announced outcome and no promise of immediate free space. Repeat with a second editor deleting first.

## Phase 3.10 · Support

### 3.10.1 · Help access and routing

**CEO approved 3.10.1 A–C as proposed.** A tester sees “We couldn’t verify this ZIP.” They need to know whether to retry, ask for access or report a problem. Keep the remedy beside the failure and make further help available without losing work.

**P-235 · A · Find help.** Put **Help** above Beta credits in the signed-in sidebar and in the mobile drawer. Give the collapsed icon an accessible name and a visible label on focus. Offer **Help with this step** during onboarding and **Get help** beside actionable errors. Signed-out and restricted users can reach general guidance, account recovery instructions and security reporting without revealing whether an account exists.

Open a linkable Help page for general browsing. From onboarding, a draft, an active run or an error, open the relevant topic in a panel alongside the task. During generation, even the sidebar entry uses the panel. Keep progress and cancellation available. Opening Help never closes the running view, submits changes or starts a new run. Existing [interruption rules](../../01_product/requirements.md#4-workbench-and-interruption) still apply.

**P-236 · B · Choose the next step.** Lead with a labelled **Search help** field and browse links for Getting started, Workbench, Datasets, Sites and Usage. Use approved documentation. Keep contact options visible without requiring a search. Follow P-199 for beta credit examples. A separate chatbot remains undecided under P-156. Keep dave focused on configuration and generation.

| Customer need | What Help offers |
|---|---|
| “My ZIP won’t download.” | For failed verification, keep the download blocked. Offer Retry verification and Get support. For lost Site access, clear private details and explain how to contact the Site Owner. |
| “Did my deletion go through?” | Return to Check status under P-234. Never suggest another deletion or a restore while the outcome is unknown. |
| “I need someone to investigate.” | **Get support** leads to Customer Success. Technical and delivery failures go to the CTO team when investigation is needed. |
| “I can see someone else’s data.” | **Report a security or privacy issue** leads to restricted CISO intake. Ask the customer to avoid copying or attaching exposed records. |
| “I have an idea.” | **Give feedback** opens the separate Feedback page. Preserve the P-159 route through COO, CoS and CEO. |

**P-237 · C · Keep context private and return safely.** Use only a generic topic or safe error category to select guidance. Opening Help sends no support request. Never automatically attach a URL, workspace identifier, credentials, customer data, logs or dave conversation. Show any optional authorized reference before explicit submission. Support gains no additional workspace access. Clear stale context on workspace change or revocation.

Announce loading, result counts and failures. For no matches, offer a shorter search, topics and Get support. If guidance fails, keep Retry and contact options available. Give the panel a heading, visible Close and keyboard access. Escape restores focus to the trigger if authorized. Otherwise announce the change and focus the heading of the accessible fallback view. Back returns to the previous authorized view with filters and draft state intact. Use 44 px touch targets and test at 320 px. During an active run, keep all onward destinations from replacing the running view.

**Walkthroughs.** Open Help with the keyboard during generation, follow a topic and return to the same run. Try an unmatched search on mobile. Revoke Site access during download troubleshooting and check that no private context survives. From a locked-out session, distinguish account recovery from incident reporting. Verify that feedback reaches its own page without opening a support request.

**Evidence and scope.** [UF-41](inventory.md), [Session 022](../../01_product/sessions/022-agentic-orchestration.md), [Customer Success](../../01_product/roles/COO/roles/Customer_Success/README.md) and [Research 029](../../02_research/sessions/029-organization-purchasing.md) inform the proposal. Support workload estimates do not establish service commitments. See the [3.10.2 proposal](#3102--support-request-intake-and-confirmation) for ordinary support requests.

### 3.10.2 · Support Request Intake and Confirmation

**CEO approved 3.10.2 A–C as proposed, including signed-out account access.** A tester retries ZIP verification and still cannot download a result. They need to tell Customer Success what happened without sending the file, then know whether the request arrived.

#### P-238 · A · Describe the issue

**Get support** opens **1 of 2 · Describe the issue** in the current Help page or task panel. Keep the same panel through review and receipt during generation. Progress and cancellation stay available. Sending a request never retries a download, changes a configuration or restarts a run.

| Field | Example | Behavior |
|---|---|---|
| Reply email | alex@example.com | Show the signed-in customer’s verified address, read-only. If unavailable, offer address verification. |
| Category (required) | Datasets and downloads | Suggest an editable topic from Help. Other options are Account access, Workbench, Generation, Sites and permissions, Usage and Other. |
| Subject (required) | ZIP verification failed twice | Brief summary in the customer’s words |
| Description (required) | I expected the ZIP to download. Retry verification showed the same error. | Ask what happened, what was expected and what they tried. |
| Related item (optional) | Dataset DS-1042 | Start empty. Allow explicit selection and removal of one currently authorized run or dataset reference. Show the type and ID only. |

Before text entry, say “Leave out passwords, access codes, private links, customer records and file contents.” No uploads or automatic diagnostics, URLs, screenshots, transcripts or workspace details. A reference grants no access to the underlying item.

**Locked out or restricted.** Offer Account access without signing in. Ask for a reachable reply email and use **Send verification link** with a single-use, expiring link. Give the same guidance for every valid address, whether registered or unknown. Offer Resend or Change address if expired. Verify contactability only, with no account lookup, sign-in, ownership change or resource picker. Sending a link creates no request. Ordinary signed-out intake is limited to this category.

Keep **Report a security or privacy issue** available before verification and throughout entry. Open restricted CISO intake without copying form contents or requiring a verified address to report. Direct suggestions to **Give feedback**. Ask before discarding entered text when switching routes or cancelling.

#### P-239 · B · Review and send

**Review request** opens **2 of 2 · Review and send**. Show Customer Success as recipient, the reply address, category, subject, full description and any selected reference. Offer **Edit**, **Cancel** and **Send request**. Back edits without losing input. Cancel returns to the authorized starting point without submitting. Only Send request submits the reviewed content.

Use visible labels and required indicators. Reject blank required values, preserve legitimate punctuation and Unicode under P-188, show inline corrections and announce the error summary. Focus the first invalid field. Keep controls reachable at 320 px with keyboard navigation and 44 px touch targets.

Recheck the sender, verified reply address, workspace and selected reference before accepting. If access changes, clear the stale reference, explain what changed and require another review. Never transfer a draft to a different account. Announce “Sending request…” and prevent repeated sends. Leaving the panel after sending cannot withdraw the request.

#### P-240 · C · Confirm receipt or recover

Example after confirmed acceptance, with illustrative local time and request reference.

> **Support request received**<br>
> Request SR-K7M4Q · Datasets and downloads<br>
> Dec 19, 2026 at 7:24 PM EST<br>
> Customer Success has received your request. Keep this reference for follow-up.<br>
> **Copy reference**　 **Return to task**　 **Back to Help**

Announce receipt and focus its heading. Confirm copying with an accessible message. Return to the authorized task or a safe destination if access changed. Receipt confirms submission only. Technical investigations follow the CTO route. The reference alone never unlocks a request or workspace.

| Outcome | Customer experience |
|---|---|
| Confirmed rejection | “Request wasn’t sent.” Retain permissible input in the current session. Show the correction or Retry and allow review before sending again. |
| Timeout, interruption or uncertain delivery | “We couldn’t confirm receipt.” Offer **Check status** for this attempt. Check again after return or refresh with requester verification. For signed-out checks, require renewed reply-address verification tied to this exact submission. Neither an address nor a reference alone is sufficient. Keep another send unavailable while uncertain. Show the existing receipt if accepted. Allow retry only after confirmed non-acceptance, without creating duplicates. |
| Session or identity lost | Hide private text and receipt details. Require renewed authorization before status checks. Never show the previous requester’s information to another user. |

**Walkthroughs.** Submit the example from a failed download. Verify the reference is absent until selected. Revoke access before Send and review again. Double-tap Send, interrupt the response and check for one receipt. Cancel from review during generation and verify the same run stays visible. Compare registered and unknown email paths, expired verification and a security report before verification. Test keyboard focus, screen-reader announcements and the mobile layout.

**Scope.** [UF-41](inventory.md), [Product §§4, 9–10](../../01_product/requirements.md), [Customer Success](../../01_product/roles/COO/roles/Customer_Success/README.md) and [Research 029](../../02_research/sessions/029-organization-purchasing.md) guide the flow. No automatic receipt email, response deadline, case history or service entitlement is assumed. Follow-up channels, retention, secure evidence transfer and detailed incident intake remain open. Stage 04 must validate abuse prevention, verification, delivery reliability and recovery after interruption.

### 3.10.3 · Support Request Tracking and Follow-Up

**CEO approved 3.10.3 A–C, including all five statuses and customer-controlled closure.** The tester who reported a failed ZIP needs to see what Customer Success asked, reply once and return to the correct run. [P-238–240](#3102--support-request-intake-and-confirmation) govern the original receipt. **Check status** reconciles an uncertain submission. **View request** opens an accepted case.

#### P-241 · A · Find a request

Add **View request** to an accepted receipt and **My support requests** to Help. Show signed-in customers only the ordinary requests they filed while signed in, newest update first. Show reference, safe subject, category, text status, localized last update and an explicit Unread label for unseen updates. Offer a status filter. Distinguish no requests (Get support), no matches (Clear filter) and lookup failure (Retry). Restore filters and focus on Back.

For signed-out Account access cases, use **Help → Find your request**. Ask for the reference and original reply email. Show the same response for matches and mismatches, “If these details match, check your email for a verification link.” Require a fresh single-use, expiring link bound to this request and verification session. Offer Resend on expiry. Open only that thread, without signing the customer in or displaying a list. Restricted customers retain this route. Never merge requests based on matching email.

Recheck authorization on every visit, refresh and reply. A reference, Site role or organization role grants no access to anyone else’s requests. Keep Feedback and restricted security reports out of this list.

#### P-242 · B · Read and reply

Show the current status, last update and chronological customer-visible messages with sender and local time. Exclude internal notes. Customer Success manages the conversation even when a technical team investigates. Use the following states to tell the requester what to do.

| Status | Meaning and next action |
|---|---|
| Received | Submission recorded. Add details if needed. |
| In progress | Support is investigating. Replies stay in this thread. |
| Awaiting your reply | Highlight the outstanding question and offer Reply. A confirmed answer returns the request to In progress. |
| Resolved | Show the proposed solution. Choose **Still need help** to reply and reopen after acceptance, or **Confirm resolution** to close. |
| Closed | Read-only while retained. Offer **Start a new request** without copying previous contents. |

Example for SR-K7M4Q — “Did verification fail again after you selected Retry verification?” The tester replies “Yes, twice.” Review the text and recipient before **Send reply**. Allow Edit or Cancel. Preserve the original request reference. Use the intake warning and text-only replies without uploads or automatic diagnostics. Never ask for the ZIP. Only the customer confirms closure. No automatic closure deadline applies.

#### P-243 · C · Follow updates and recover

Use the Help list and thread for updates. Keep email alerts and notification preferences for the notifications phase. Signed-out verification messages serve only to establish access. No response deadline is implied.

- Announce sending, disable duplicate sends and show a reply only after acceptance. If rejected, preserve permitted text for correction. If uncertain, check the original attempt before retrying. If another update arrives during review, show it and allow a fresh review. Never send into a closed case.
- On loss of related Site access, remove identifiers, links and protected details, including stale previews or quoted context. Show only safe updates when still authorized. If identity changes, clear the draft and thread. Use a generic unavailable message for unauthorized links.
- Preserve progress and cancellation controls throughout active generation. Announce status in text, maintain visible keyboard focus and return to the invoking control or authorized fallback. If refresh fails, identify the last known update and offer Retry.

**Walkthroughs.** Verify two members of one Site cannot read each other’s cases. Try an expired signed-out link and a different reference. Interrupt the reply to SR-K7M4Q and verify one accepted message. Reopen a resolved request and then confirm a resolution. Check that an old reply draft cannot be submitted after closure. Repeat with keyboard navigation at 320 px during generation.

**Scope.** [UF-41](inventory.md), [Customer Success](../../01_product/roles/COO/roles/Customer_Success/README.md) and [Product §10](../../01_product/requirements.md#10-help-and-support) guide the proposal. Retention, account closure handling, restricted incident follow-up and notification delivery remain open. Stage 04 must verify authorization, redaction, delivery and recovery.

### 3.10.4 · Feedback and security or privacy reporting

**Items 1–2 · CEO approved 3.10.4 A–C as proposed.** A tester wants a format filter in Recent Datasets. Another tester sees a file belonging to someone else. Both start in Help. The choice of destination determines who receives the message and what information is safe to include.

| Customer intent | Action | Destination |
|---|---|---|
| Suggest a change or describe friction | Give feedback | Feedback page → COO → CoS → CEO |
| Report possible exposure, unauthorized access or a privacy concern | Report a security or privacy issue | Restricted CISO intake |
| Get help with a failed download or another ordinary issue | Get support | [Customer Success](#3102--support-request-intake-and-confirmation) |

#### P-244 · A · Give feedback

Require sign-in for ordinary feedback. Open the dedicated Feedback page or show its form in the active task panel. Ask for a category (Idea, Usability or Other) and a required message. A subject is optional. For example, “Let me filter Recent Datasets by format so I can find my CSV downloads.”

Offer an unchecked **Customer Success may contact me about this feedback** option. Show the verified reply address for review only when selected. Without consent, send the feedback without a reply address. Explain that the product team reviews suggestions and that submission carries no promise of a reply or roadmap change. Follow [P-159](../../01_product/sessions/022-agentic-orchestration.md#51-feedback-and-escalation-boundary).

#### P-245 · B · Report a security or privacy issue

Keep the restricted form available to signed-in, restricted and signed-out visitors before any verification step. Start with “Describe what you noticed without copying anyone’s records, passwords, links or file contents.” For example, “A dataset I don’t recognize appeared in my personal list.”

- Require an issue type (Unexpected access or exposure, Possible vulnerability, Privacy concern or Other) and a short description. Offer optional feature name and approximate occurrence time.
- Offer a blank optional reply email for CISO follow-up. No address or verification is required to report. If an entered address is invalid, offer correction or removal. Verify contact separately before sharing protected information. Never reveal whether an account exists or promise anonymity.
- Send only to restricted CISO intake. If staff recognize an incident in feedback or ordinary support, restrict further distribution and refer the minimum necessary information to CISO. Exclude incident content from ordinary feedback summaries and threads.

#### P-246 · C · Review, send and recover

1. Show the three destinations before entry. Never copy a draft between them. If someone switches or cancels after typing, offer **Keep editing** or **Discard draft**. Open the new form blank. No uploads, automatic diagnostics, URLs, workspace details or dave transcripts.
2. Show the recipient, complete message, optional details and contact choice. Provide **Edit**, **Cancel** and the appropriate **Send feedback** or **Send report** action. Label required fields and announce errors near each field. Show confirmation only after verified acceptance.
3. Disable repeated sends while pending. On acceptance, focus **Feedback received** or **Security or privacy report received**. Show a copyable reference and local time without echoing sensitive content. Explain who reviews it. Offer **Return to task** or **Back to Help**. Neither submission appears in My support requests. A reference grants no access.
4. On definite failure, retain input only in the current authorized session for correction and retry. For uncertain delivery, offer **Check receipt** for that attempt only. Return receipt status without report contents. Allow a resend only after confirming the original attempt was not accepted. For a visitor without contact details, explain before sending that the check is limited to this session. If that session expires, say “We can’t confirm whether your report arrived.” Never automatically resend or imply success. Clear sensitive drafts when identity changes.

**Walkthroughs.** Switch from Feedback to reporting with text entered and check both discard choices. Send without a contact address while signed out. Interrupt delivery, then verify one receipt and no support-list entry. Test an expired session and a misdirected report. At 320 px and by keyboard, check visible focus, 44 px targets, announced results and safe return. Throughout an active run, keep progress and cancellation available in the original view.

**Scope.** [UF-41](inventory.md), [Product §10](../../01_product/requirements.md#10-help-and-support), [Customer Success](../../01_product/roles/COO/roles/Customer_Success/README.md) and [CISO responsibilities](../../01_product/roles/CISO/overview.txt) govern routing. Retention, secure evidence exchange, incident follow-up and abuse controls remain open. No public tracker, promised response time or implementation release.

## 3.11 · Profile and account controls

**Item 3 · CoS decision under CEO delegation · UF-06.** Use the labelled Account button in the header on desktop and mobile. Show account type and current authorized context, then Profile and settings, Notification preferences and Sign out. An unaffiliated organization account retains essential identity, Help and session controls only.

- **Profile and settings.** Allow edits to first and last name. Show login email, verification state, sign-in method and account type read-only. Individual users can update their equal-weight industries and optional project description using the onboarding controls. Allow clearing optional context. These edits never rewrite a saved configuration, historical author or Site permission.
- **Save changes** validates required names, preserves punctuation and checks identity again. Announce success only after acceptance. Keep input on recoverable failure, focus the first error and prevent duplicate saves. Cancel restores saved values. Ask before discarding unsaved changes. Clear private state when identity changes.
- **Account security.** Indicate who manages credentials. Google and Microsoft passwords stay with the provider. No inline login change, account conversion, linking or deletion. Credential recovery and closure require their own verified flows.
- **Sign out.** Preserve saved Draft progress. During generation, open settings alongside the run. Confirm sign-out with “Signing out stops this run. You can reopen the saved configuration, but this run can’t resume.” Focus Cancel. Cancel returns to the same run. Confirmation stops the run and signs out under [Product §4](../../01_product/requirements.md#4-workbench-and-interruption). Clear protected views and recheck authorization on Back.

**Rationale and checks.** An explicit save keeps profile edits independent of identity and permissions. Walk through provider sign-in, clearing optional context, a rejected save, a different account opening the browser, and cancelling sign-out during a run.

## 3.12 · Notifications and preferences

**Item 4 · CoS decision under CEO delegation.** A labelled header bell opens a private panel with an unread count, newest authorized updates first, localized times, text labels and All or Unread filters. Show loading, Retry on failure, “No notifications yet” or “You’re all caught up” as appropriate. Offer Mark read, Mark unread and Mark all read for the displayed scope. Keep unread state until the update is opened or marked read. Reading an alert never accepts an invitation, replies to support or approves a run.

| Event | Default and control |
|---|---|
| Support replies and status changes | In-app alerts on for signed-in requests. Allow muting the bell category. My support requests retains its own unread state. No incident, feedback or signed-out case details. |
| Generation outcomes and authorized Site changes | In-app alerts on, independently mutable. Include completion, failure and confirmed access changes only when visible to this recipient. Do not duplicate progress ticks. Keep required questions, errors and storage blocks visible at the task. |
| Verification, security and retention | Existing required messages are independent of preferences. Under P-269 send free-account warnings on days 60 and 83 before permanent account deletion on day 90. No optional email subscriptions enabled or introduced here. |
| Exclusions | Preserve manual Site invitation links, quiet beta credit indicators and no routine Library contribution updates. Never display beta dollar values. |

**Notification preferences** uses labelled switches and explicit Save or Cancel. On failure, retain changes for retry and keep the last verified settings active. Use neutral summaries such as “Support replied.” Recheck access before opening a destination. Remove revoked details and stale links, announce unavailability and return to an authorized view. Keep account updates separate from the active workspace. Never interrupt generation to open a destination. Leave cross-workspace destinations until the run ends.

**Rationale and checks.** Separate optional alerts from essential messages so muting the bell cannot hide a required action. Test a revoked link, muted support alerts with unread replies, an empty filter and a failed settings save. For both items, verify keyboard operation, Escape and focus return, screen-reader announcements and 44 px targets at 320 px. See P-061, P-198–199, P-206, P-214, P-243 and [Product §6](../../01_product/requirements.md#6-free-tier-retention).

## 3.13 · Organization registration and membership

**P-247 · CEO clarification · Organization scope and responsibility.** An organization can represent a team, project or other group. Several independent groups can use the same company name as part of their display names. The creator is responsible for naming the group clearly and overseeing invitations and admitted members. dataConfig does not verify employment, corporate authority or company affiliation for creators, invitees or applicants. Email verification establishes control of the address only. The creator’s oversight responsibilities remain in force.

**P-248 · CEO approved · Immediate creation.** An unaffiliated organization account can create an organization immediately through self-service. This supersedes the application and CISO preapproval in P-183 and the review reference in P-247. CISO handles suspicious activity and reported abuse as needed. No routine application queue or waiting period.

**Item 5 · Switching, departure, transfer and billing visibility approved. Registration, discovery and creation details approved in Phase 3.19 A–B.** [Session 029](../../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) and [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) already establish account separation, restricted access, ownership and succession. The choices below concern how customers enter and leave organizations. No release date, price or spending entitlement is implied.

### A · Register and find an organization

**Established.** Get Started → Organization precedes registration fields. Individual accounts cannot join. Organization accounts are never billed individually. After registration or loss of the final membership, restrict product actions to finding an organization, requesting membership or creating one. Preserve Help and session access. No personal dashboard, Workbench, Sites, generation or billing access in this state.

**P-271 · CEO approved · Registration and discovery.** Reuse first name, last name and email with Google, Microsoft or email/password. Require verified email before discovery. Reuse the 24-hour email link with resend and original-tab recognition for email registration. Never merge identities by email or infer membership from a domain. Show **Find your organization** with a secondary **Create an organization** action. Permit name search only for organizations whose Owner opted in. Otherwise require an exact organization code shared by the organization. Show only its creator-chosen display name and distinguishing short ID before review. A code locates an organization and grants no access. On no match, offer to check the spelling or ask the organization for its code.

### B · Create an organization or join a team

**P-250 · CEO approved · Request to join.** The review shows the target name and ID, applicant name and verified email, plus an optional short reason. Explain who will see it. Send once per pending applicant and organization. Owner or Administrator may approve or decline after a fresh authority check. Show Pending with Withdraw, then Approved, Declined or Withdrawn. Allow a fresh request after a concluded one. Approval grants standard Member access only. No automatic Site membership, elevated role or spending authority. A Site invitation still requires current organization membership under P-215.

**Create an organization.** Choose a recognizable group name, for example Deloitte — XYZ Team. Show the creator’s responsibility for naming and membership oversight. Select **Create organization** and open the new workspace on confirmed success. Recheck eligibility if a concurrent join succeeds. Prevent duplicate submissions and check uncertain outcomes before retry. No company proof, purchase, automatic invitation or spending grant.

**P-272 · CEO approved · Creation form.** Require a nonblank name, allow an optional description and automatically assign a distinct organization ID. Offer Create Organization and Cancel. Make the creator initial Owner. Billing visibility follows the current Owner under P-255.

**P-249 · CEO approved with optional email delivery.** In Organization → Members → Invite member, enter one recipient email. Offer **Send invitation email** for dataConfig delivery and **Copy link** for personal sharing. Allow both for the same invitation. Copying alone sends nothing. The invitation is revocable, valid for 21 days from creation and usable once. Site invitations remain copy-only under P-214–215.

**Delivery and recovery.** Before sending, show the exact organization, recipient, Member role and expiry. Confirm dispatch separately from delivery. Keep Site content and billing details out of the email. Both actions reuse the same active invitation. Copying or emailing it never extends expiry. Show email submission, link copying and membership acceptance separately. On a confirmed email failure, keep Copy link available and let the sender retry delivery. If delivery is uncertain, check the original attempt first. Offer a selectable link if copying fails. Disable duplicate sends, announce outcomes and avoid revealing whether an address is registered. Expiry, revocation or acceptance invalidates both copies.

**Join organization.** Opening the link never consumes it. Require an eligible organization account with the matching verified address and explicit acceptance. Recheck recipient, organization, inviter authority, expiry and membership. Block stale links. Successful acceptance admits a standard Member immediately without a second vote. Resolve any pending request once. Never elevate existing members or automatically grant Site access, billing authority or spending rights.

**Example.** Deloitte — XYZ Team and Deloitte — Audit Tools are independent organizations. A contractor using an external email can request access to XYZ Team. A colleague using a Deloitte email gets no automatic access to either organization. Confirm the team name and ID before requesting access. After admission, the contractor can create a Site. Opening an existing QA Site still requires separate access.

### C · Membership, switching and departure

**P-251 · CEO approved · Organization membership authority.** The Owner and Administrators can invite, revoke pending invitations, approve or decline join requests and remove standard Members. Only the Owner can promote a Member to Administrator or remove an Administrator. Standard Members have none of these management rights. In Members, show the Owner pending invitations, join requests, active members and who authorized each invitation or admission. Keep this separate from Site access and permissions.

**P-252 · CEO approved · Switching.** Show each current membership by organization name, ID and role. Mark the active organization. Recheck the destination on selection, Back and deep links. In My organizations, switch explicitly among verified memberships or find another organization to join. Clear the prior workspace’s filters, alerts, previews and protected data from the active view. Preserve authorized account notifications and read state. Finish or explicitly cancel active generation before switching or voluntarily leaving. Keep Return to run available and wait for a confirmed stop before switching. Never move a run or draft across organizations.

**P-253 · CEO approved · Departure.** Leave organization applies to the current user. Remove member follows P-251. Show the organization name and ID, affected person, role, lost access and authorized Site handoff details. Focus Cancel first. Recheck roles before confirmation. Keep remaining memberships intact.

**P-254 · CEO approved · Organization Owner transfer.** Before leaving, the Owner selects a current Member or Administrator. The recipient reviews the responsibility and accepts or declines. Until accepted, the current Owner retains responsibility and may cancel the offer. Recheck both parties before completing the handoff. On acceptance, the successor becomes sole Owner and assumes membership oversight. The former Owner becomes a standard Member and can leave separately. If nobody is eligible, invite a successor first. Preserve creator attribution. Transfer confers no new spending authority.

**P-255 · CEO approved · Billing visibility.** Only the current Organization Owner sees billing. On confirmed transfer, the successor gains visibility and the former Owner loses it immediately, even if they created the organization or remain a member. Recheck open billing views and old links. A pending or declined handoff leaves access unchanged. This supersedes only the creator-based clause in P-179. No separate Billing Admin or new spending right.

**Established.** Revoke access immediately on removal, including old links and pending Site eligibility. Never defer forced revocation for an active run. Preserve the organization’s resources and attribution. Transfer each affected Site to its longest-tenured remaining explicit member, or the Organization Owner if none remain. Automatic administrative Read does not count. Later account deletion cannot repeat the handoff. Return to the remaining organization chooser or restricted home. Owner and Administrator automatic Read, member Site creation and current Owner billing visibility remain as approved.

**Checks and unresolved policy.** Recheck authority on submission, prevent duplicates, verify ambiguous outcomes before retry, announce verified status changes and restore authorized focus. Test a withdrawal racing approval, a revoked reviewer, a second membership, two Sites with different successors and last membership loss. Separate decisions remain for tied or interrupted Site tenure, unavailable Owners, in-flight run disposition after removal and attribution after account closure. Do not silently assign privileges in unresolved cases.

## Review sequence and closeout

The [Part C review order](../roadmap.md#part-c-review-order) is complete. The CEO approved the reconciled baseline under P-273. P-274–275 record the CoS decisions in §§3.11–3.12 under the original delegation. Recording them at closeout preserves their earlier authority and rationale.

## Session controls

Items 3–5 used the same executive configuration and no workers. CTO reviewed identity and interruption constraints. CISO independently reviewed scoped access, privacy and accessibility. COO reviewed the consolidated designs. CoS clarified notification scope on switching. Usage at continuation was 42% five-hour and 7% weekly. Preserved upstream skills-list additions at 865c79a. No runtime tests.

For 3.10.4 the same executive team reviewed the grouped topic without workers. CTO checked separate delivery and recovery. CISO independently reviewed privacy, accessibility and misdirected reports. COO reviewed the combined proposal and CoS clarified retry eligibility. Account usage at continuation was 34% five-hour and 5% weekly. No runtime testing.

For 3.10.3 the same executive team reviewed the flow without workers. CTO reviewed status and reply reliability. CISO independently reviewed privacy and accessibility. COO reviewed the consolidated proposal and the CoS estimate of [remaining flow coverage](../roadmap.md#historical-estimate-after-p-240). Usage at continuation was 26% five-hour and 4% weekly. The clean local branch was advanced to upstream 6f6426a, preserving the separate design-system document.

For 3.10.2 the same executive team reviewed intake. CTO checked receipt and recovery. CISO independently reviewed privacy and accessibility. CoS proposed limiting signed-out requests to account access while keeping incident reporting available. COO reviewed the consolidated proposal. CoS clarified contact verification at submission and signed-out status checks. Usage at continuation was 20% five-hour and 3% weekly. No workers or runtime tests.

For 3.10.1 the same executive team reviewed UF-41. CTO checked active-run continuity. CISO independently reviewed privacy and accessibility. COO reviewed the combined flow and CoS added fallback focus after revocation. Account usage at continuation was 12% five-hour and 2% weekly. No workers or runtime tests.

COO owns the flow. CTO reviewed feasibility and CISO independently reviewed privacy, usability and accessibility. CoS integrates. CoS requested OpenAI GPT-6.2 Sol, Advanced medium for each executive. Actual runtime versions and effort were not independently verified. Each chose zero workers for bounded document review. COO reviewed the consolidated proposal. CoS incorporated the lifetime totals warning and clarified model reporting. CoS used the active desktop model. Four available slots including CoS, no nested launch needed. Initial main matched local upstream and GitHub at cf382b3 with a clean tree. Account usage opened at 3% five-hour and 0% weekly. Assignment usage unavailable. No new spending.

[Prompt Log](../../02_research/prompt-log.md) checked. R02-001–004 v1 remain Completed for desk scope. Live design only. No new executable prompt, readiness change, implementation or runtime testing. Stage 04 still needs to verify concurrent deletion and copying, in-flight transfers, cache clearance, purge evidence and storage timing. P-232–234 record CEO approval of 3.9.4. P-235–237 record CEO approval of 3.10.1. P-238–240 record CEO approval of 3.10.2. P-241–243 record CEO approval of 3.10.3. P-244–246 record CEO approval of 3.10.4. P-247 clarifies creator responsibility. P-248 approves immediate creation. COO, CTO and CISO reviewed the change and invitation proposal without workers. P-249–251 approve organization invitations, admission and membership authority. P-252–255 approve switching, departure, ownership transfer and billing visibility. COO, CTO and CISO reviewed invitation delivery and departure as design only. No workers or runtime tests. Account usage at continuation was 63% five-hour and 10% weekly.

## Session 030 Part C closeout

**Stage 03 · User flows · 03-R2 · December 21, 2026 · CEO decision P-273.** The objective was to finish the customer journeys from dataset deletion through organization registration and reconcile them with Parts A and B. The CEO accepted all 41 main paths for continued Design. [P-232–275](../../_shared/decision-log.md#session-030-part-c--dataset-management-and-support) include operating decision P-264 and the delegated profile and notification decisions P-274–275. No new explicit FEATURE SPEC was issued. No Stage 04 or implementation release.

### Design decisions and evidence

The [Product requirements](../../01_product/requirements.md) govern behavior. [Research 027](../../02_research/customer-discovery/027-followup.md) suggests repeat work but does not measure dataConfig demand. [Research 029](../../02_research/sessions/029-organization-purchasing.md) informs the separation of membership, authority and billing. The [discount example](first-delivery.md) is a proposed usability exercise. Its customer and amounts are illustrative.

| Reviewed artifact at 8421aef | Choice and rationale | Evidence still needed |
|---|---|---|
| This record §§3.9.4–3.13 · P-232–255, P-271–272 and delegated §§3.11–3.12 | A tester can delete one result without losing their configuration. Separate support, feedback and restricted reports to limit disclosure. Owner opt-in discovery and exact codes let teams find the right group without inferring privileges from an employer. Self-service creation replaces routine application review. | Exercise stale links, failed receipts, identity changes, duplicate names, membership races and unavailable successors. |
| [Workbench](030-workbench.md) and [generation](030-generation.md) · P-256–263 | A new Draft preserves the earlier Ready version. Separate configuration approval from run authorization so review and repeat download cannot trigger new work. Independent Check-All acceptance precedes delivery. | Test concurrent saves, interruption, cancellation and rejected or incomplete packages. Validate accessible progress and focus return. |
| [Lifecycle](030-lifecycle.md) · P-265–270 | Keep three resource deletions distinct. Show only losses at closure. The CEO chose full free-account deletion over a retained login, with a day-83 reminder and no recovery after day 90. One contribution toggle keeps sample approval and privacy review explicit. | Resolve exceptional succession, legal and incident retention and backup timing. Test day-89 return, storage boundaries, failed privacy checks and revoked access. |
| [Inventory](inventory.md) and [COO reconciliation](030-reconciliation.md) · P-273 | Each journey maps to an intended screen or response, reusable pattern and test. Earlier Part B references to applications and unresolved switching yield to P-248 and P-252. | Validate the paths with users, keyboard navigation, announcements, focus recovery, mobile layouts and current authorization. No prototype or runtime evidence yet. |

The closeout updates the [roadmap](../roadmap.md), [wireframe entry](../wireframes/CONTEXT.md), root and Design contexts, requirements, decision log, [Prompt Log](../../02_research/prompt-log.md) and [Command Center](../../command_center/data/project.json). The existing [alpha design reference](../design-systems/design_system.md) is an input for evaluation only.

### Assignment and resource evidence

| Role and assignment | Requested provider, model, tier, effort | Observed model and effort | Launch, workers and rationale | Deliverable and evidence | Review and disposition |
|---|---|---|---|---|---|
| CoS · integration, delegated items 3–4 and closeout | Active OpenAI desktop session, no override | Unknown | Existing session, no worker needed | §§3.11–3.12, session controls and repository checks | CoS logged delegated decisions separately. CEO accepted baseline. |
| COO · experience lead | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, zero departmental workers. Two specialist executives for final reconciliation | [41-row report](030-reconciliation.md), Workbench and lifecycle records | COO integrated reviews, CoS verified, CEO approved. Exceptions carried forward. |
| CTO · feasibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, zero workers for bounded review | Session controls, generation record and reconciliation | COO reviewed. Disconnect reliability, save races, capacity and purge feasibility remain untested. |
| CISO · independent privacy, access and accessibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, zero workers for independent desk review | Session controls and reconciliation | COO reviewed. No blocking main-path conflict. Identity, policy and hands-on accessibility checks remain. |

Three executive roles, zero departmental workers. All final assignments returned. No active or orphaned assignments, model substitution or launch fallback reported. The initial lifecycle proposal had no separate specialist test. Later CTO and CISO reviews covered the reconciled design. No Engineering or Data & Generation implementation assignment or independent runtime QA occurred.

Part C opened at 3% five-hour and 0% weekly. The Workbench record documents a warning at 78% five-hour. The last recorded generation review showed 89% five-hour and 14% weekly. Resumed-session and closing readings were unavailable. These account readings do not measure assignment usage. Estimates and actual assignment usage are unknown. No additional spending or provider change reported.

## Next Session Handoff

**Recommended Session 031 · Stage 03 · 03-R1 · Wireframes for first delivery and repeat.** Remain in Design. Start with the [approved baseline](030-reconciliation.md), [inventory](inventory.md), [roadmap](../roadmap.md) and [wireframe context](../wireframes/CONTEXT.md). Refresh live branch, capacity and account limits. Reuse the documented findings without assuming live agents persist.

1. **COO** owns a proposed annotated page map and low-fidelity desktop and mobile screens for UF-01–02, UF-05, UF-07–26 and UF-33 as applicable. Follow one tester through first delivery, repeat download and the changed discount rule. Identify the workspace, version, request, event and result. Show Back, loading, blocked, failed, interrupted and recovery paths. Record unused branches for later coverage.
2. **CTO** checks save conflicts, interruption, verified outcomes, capacity and delivery. **CISO** independently reviews permissions, privacy, keyboard and mobile recovery. Include a role matrix and state transitions for affected screens. Test denied access, 320 px layout, focus return and no disclosure from late responses. These are proposed checks, not passed tests.
3. **CoS** routes unresolved authority, retention, succession and commercial choices to the CEO before dependent work. Preserve P-269 and P-273. No approval is pending for the 41 main paths. The next exercise and sequence remain recommendations.
4. **Development Planning** may use the crosswalk for traceability only. Keep Stage 04 pending reviewed wireframes, design-system states, prototype findings, feasibility checks and resolution of relevant exceptions. No technology choice or production change authorized.
5. **Prompt Log** R02-001–004 v1 remain Completed for desk scope. No new executable prompt, eligible batch, readiness change or queued execution. No automatic restart.
