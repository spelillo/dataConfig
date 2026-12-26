# Session 040 Part B · Independent access and notification review

**Withhold acceptance.** Of 129 assertions, 128 passed. The remaining assertion reproduced **QA-02, severity 3**. There were no unexpected failures, uncaught page errors or console errors. V9-10 and V9-11 met the [CEO’s decisions P-289 and P-290](../_shared/decision-log.md#session-040--part-b-decisions). Notification behavior was verified independently of U3, the open decision on placement.

## QA-02 · Conflicting identity on the invitation screen

On [O31](evidence/040-partB/O31-invite-signin.png), open P-O.8 at `?scenario=invite-signin#site-invite`. The main area asks the visitor to sign in. The rail simultaneously displays the current organization and Owner role. Choosing Organization opens [Members](evidence/040-qa/O31-members.png) at `WF-039.html?role=owner#members`. The guest control at `?scenario=guest#site-invite` shows the same sign-in heading without the Owner navigation. The cause is visible in [session initialization](prototypes/P-O.8.html#L453) and [invitation routing](prototypes/P-O.8.html#L1552).

For Part C, align the shell, role and destinations with the active identity. A signed-out visitor should see no Owner controls. If the scenario requires an authenticated Owner to verify again, explain that requirement and expose only authorized destinations. Retest O31 against the guest control and all eight unavailable invitation scenarios. This is a local fixture contradiction. The test makes no claim of unauthorized access to a live service.

## V9-24 · Role and access matrix

The 72 matrix entry checks exercise nine destinations per scenario, plus separate Return and approval actions. Tests use the Retail QA Site. A Read fixture here has no dataset retrieval entitlement.

| Organization and Site | Site actions | Billing | Notifications |
|---|---|---|---|
| Owner, Site Owner | Create, invite, manage members and settings, open delete confirmation, approve generation, preview and retrieve | Available | Account and scoped |
| Member, explicit Edit | Create, invite, view directory, approve generation, preview and retrieve. No member removal, settings or Site deletion | Denied | Account and scoped |
| Administrator, automatic Read | View overview. Directory and settings denied. Approval, dataset download, preview and deletion disabled | Denied | Account and scoped |
| Owner, automatic Read | Same Site limits as Administrator | Available | Account and scoped |
| Member without Sites, member with lost access, restricted account | Scoped routes return Site unavailable without dataset detail | Denied | Account only |
| Guest | Protected routes return Signed out | Signed out | Signed out |

Additional checks confirmed that downgrading Edit to Read removes dataset actions. Simulated loss during preview removes the preview, prevents return to the dataset and hides the Site message. Revoked billing shows no billing details. Wrong account, missing membership, expired, revoked, used, deauthorized inviter, changed access and deleted Site show generic denial without revealing the Site name or offering acceptance. After explicit sign-out on both prototypes, private account destinations require sign-in and protected support routes require request verification.

## V9-25 · Notification behavior

- **P-I.8** uses [account-level fixture messages](prototypes/P-I.8-account.js#L171). In three fresh I51 visits, opening each message individually removed that selected update, recalculated unread totals, stayed on Notifications and displayed the unavailability notice. The removed item stayed absent after leaving and returning in the same session. I49 completed loading and I50 recovered through Retry.
- **P-O.8** applies [Site scope before display](prototypes/P-O.8.html#L2294). O103 excluded Generation completed, retained the security and support messages, displayed two unread and explained the removal. Independent access loss via dataset preview also removed the scoped item when returning to Notifications.
- **Both** retained unread status and displayed a run notice when attempting to open a held generation destination. Unread filtering, Mark all read, return to All and generation opt-out produced the expected visible sets. The checks cover these simulated transitions. They do not establish synchronization across concurrent sessions.

## Decision checks and independent review

- **V9-10** retained the reviewer index and supported the safe settings denial. Return opened `#site/ST-004821/overview` for the same Site. No automatic redirect is required.
- **V9-11** required identity verification on both bare review URLs. P-I.8 changed to `#closure`. P-O.8 retained `#closure-review` and [rendered verification inline](prototypes/P-O.8.html#L2524). Neither showed review or a destructive action. The original test incorrectly required identical hashes. CoS corrected that assertion and reran the suite. CISO independently verified both browser outcomes and the revised condition. Qualified review fixtures remain test-only.
- The revised [workflow tests](validation/040-partB-workflows.cjs) and [traces](evidence/040-partB/workflows.json) now cover destination headings, Back on all three button flows, and Escape and × on the individual profile. These address the earlier evidence gaps. The [21 passing recovery traces](evidence/040-partB/recovery.json) cover selected cancellation, clarification, support, retry and delivery paths. I checked the assertions and recorded outcomes. These tests leave QA-01 and QA-03 open alongside QA-02. The [Part C handoff](040-partC-handoff.md) correctly preserves immutable V8, the two decisions and the three outstanding QA issues. V9-15 and V9-26 still require post-correction verification before acceptance.

## Reproduction and scope

Run `node 03_design/validation/040-partB-access.cjs` from the repository root with Playwright available to Node and the Chrome channel installed. The [script](validation/040-partB-access.cjs) opens local V8 files at 1440 × 900, resets the document before each independent case and writes [access.json](evidence/040-partB/access.json). Each row records its starting URL, expectation and observed state. Exit 1 deliberately surfaces the known failure. An execution exception returns 2. Review the summary before interpreting the exit code.

CISO performed the independent review using one inherited OpenAI GPT-6 session, no workers or paid capacity. Exact runtime variant, effort, subscription utilization and token counts were unavailable. No prototype was modified.
