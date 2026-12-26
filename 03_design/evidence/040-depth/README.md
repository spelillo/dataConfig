# Session 040 Part A · Rendered evidence

[Purposeful depth findings](../../040-partA-depth.md) · [Coverage inventory](../../040-partA-browser-coverage-inventory.md)

Chrome 159.0.8154.113, headless Playwright, 1440 × 900 CSS pixels, full-page PNG. V8 files match baseline `259335d`. Open the indicated HTML file locally at `#states`, follow the exact registered link below and wait for fonts. IDs use zero-based link order within each prototype. All 242 requested query strings and fragments matched after navigation and all produced an H1. A full-page image includes content below the initial fold. Focus outlines can vary with navigation.

These are entry captures. Loading, delayed, permission-dependent and simulated transitions require separate checks. The 246 files contain **210 distinct PNGs by SHA-256**. Identical captures are listed below for follow-up before inferring differences between scenarios. The subsequent [individual](../../040-partA-I.md) and [organization](../../040-partA-O.md) reviews cover all entries. [Independent QA](../../040-partA-independent-QA.md) examined the 19 identical-entry groups.

## Additional interactions

| Entry | Action | Result |
|---|---|---|
| I14 | Open Alex M. | [Personal menu](I14-menu.png) |
| O0 | Open Alex M. | [Organization menu](O0-menu.png) |
| O2 | Choose Cancel generation, stop before confirmation | [Dialog](O2-modal.png) |
| O74 | Check Enable illustrative preview | [Examples visible](O74-preview.png) |

## P-I.8.html

| Image | Registered state | Query and route | Rendered heading |
|---|---|---|---|
| [I0](I0.png) | Usage | `?scenario=base&view=0-0#usage` | Usage |
| [I1](I1.png) | Billing | `?scenario=base&view=0-1#billing` | Billing |
| [I2](I2.png) | Loading | `?scenario=usage-loading&view=0-2#usage` | Usage |
| [I3](I3.png) | Unavailable and retry | `?scenario=usage-error&view=0-3#usage` | Usage |
| [I4](I4.png) | 20% remaining | `?scenario=credits-low&view=0-4#usage` | Usage |
| [I5](I5.png) | Below 1% | `?scenario=credits-last&view=0-5#usage` | Usage |
| [I6](I6.png) | No credits left | `?scenario=credits-empty&view=0-6#usage` | Usage |
| [I7](I7.png) | Request exceeds credits | `?scenario=shortfall&view=0-7#usage` | Usage |
| [I8](I8.png) | Free allowance | `?scenario=free&view=0-8#usage` | Usage |
| [I9](I9.png) | 80% used | `?scenario=storage-80&view=1-0#usage` | Usage |
| [I10](I10.png) | 90% used | `?scenario=storage-90&view=1-1#usage` | Usage |
| [I11](I11.png) | Full storage | `?scenario=storage-100&view=1-2#usage` | Usage |
| [I12](I12.png) | Generation exceeds space | `?scenario=storage-generate&view=1-3#usage` | Usage |
| [I13](I13.png) | Upload exceeds space | `?scenario=storage-upload&view=1-4#usage` | Usage |
| [I14](I14.png) | Dashboard | `?scenario=base&view=2-0#dashboard` | Welcome back, Alex |
| [I15](I15.png) | First visit | `?scenario=first&view=2-1#dashboard` | Welcome, Alex |
| [I16](I16.png) | First autosave | `?scenario=first-save&view=2-2#dashboard` | Welcome back, Alex |
| [I17](I17.png) | Save failed | `?scenario=save-failed&view=2-3#dashboard` | Welcome, Alex |
| [I18](I18.png) | Recent work and versions | `?scenario=recent&view=2-4#dashboard` | Welcome back, Alex |
| [I19](I19.png) | Run needs clarification | `?scenario=clarify&view=2-5#dashboard` | Welcome back, Alex |
| [I20](I20.png) | Stopped generation | `?scenario=stopped&view=2-6#dashboard` | Welcome back, Alex |
| [I21](I21.png) | Empty after deletion | `?scenario=empty-after&view=2-7#dashboard` | Your workspace is empty |
| [I22](I22.png) | Loading inventory | `?scenario=inventory-loading&view=2-8#dashboard` | Personal dashboard |
| [I23](I23.png) | Inventory unavailable | `?scenario=inventory-error&view=2-9#dashboard` | Personal dashboard |
| [I24](I24.png) | Session expired | `?scenario=base&view=3-0#expired` | Sign in again |
| [I25](I25.png) | Help during generation | `?scenario=base&view=3-1#active-run` | Generation in progress |
| [I26](I26.png) | Welcome | `?scenario=base&view=4-0#welcome` | Build realistic synthetic datasets for your work. |
| [I27](I27.png) | Choose account type | `?scenario=base&view=4-1#account-type` | Choose your account type |
| [I28](I28.png) | Email registration | `?scenario=base&view=4-2#register` | Create your individual account |
| [I29](I29.png) | Provider missing identity fields | `?scenario=provider-missing&view=4-3#register` | Create your individual account |
| [I30](I30.png) | Registration recovery | `?scenario=register-error&view=4-4#register` | Create your individual account |
| [I31](I31.png) | Email verification | `?scenario=base&view=4-5#verify` | Verify your email |
| [I32](I32.png) | Expired verification link | `?scenario=verify-expired&view=4-6#verify` | Verify your email |
| [I33](I33.png) | Sign in | `?scenario=base&view=4-7#login` | Sign in to dataConfig |
| [I34](I34.png) | Sign-in failure | `?scenario=login-error&view=4-8#login` | Sign in to dataConfig |
| [I35](I35.png) | Password recovery | `?scenario=base&view=4-9#reset` | Reset your password |
| [I36](I36.png) | Reset link | `?scenario=base&view=4-10#reset-verify` | Check your inbox |
| [I37](I37.png) | Expired reset link | `?scenario=reset-expired&view=4-11#reset-verify` | Check your inbox |
| [I38](I38.png) | Choose a new password | `?scenario=base&view=4-12#reset-password` | Choose a new password |
| [I39](I39.png) | Optional industry context | `?scenario=base&view=5-0#onboarding` | Welcome, Alex |
| [I40](I40.png) | Custom and multiple industries | `?scenario=onboarding-custom&view=5-1#onboarding` | Welcome, Alex |
| [I41](I41.png) | Account | `?scenario=base&view=6-0#account` | Account |
| [I42](I42.png) | Profile editing | `?scenario=base&view=6-1#profile` | Profile and settings |
| [I43](I43.png) | Profile save error | `?scenario=profile-error&view=6-2#profile` | Profile and settings |
| [I44](I44.png) | Profile access loss | `?scenario=profile-denied&view=6-3#profile` | Profile and settings |
| [I45](I45.png) | Notification preferences | `?scenario=base&view=6-4#notification-preferences` | Notification preferences |
| [I46](I46.png) | Preferences retry | `?scenario=preferences-error&view=6-5#notification-preferences` | Notification preferences |
| [I47](I47.png) | Notifications · placement open | `?scenario=base&view=6-6#notifications` | Notifications |
| [I48](I48.png) | Notifications empty | `?scenario=notifications-empty&view=6-7#notifications` | Notifications |
| [I49](I49.png) | Notifications loading | `?scenario=notifications-loading&view=6-8#notifications` | Notifications |
| [I50](I50.png) | Notifications error | `?scenario=notifications-error&view=6-9#notifications` | Notifications |
| [I51](I51.png) | Revoked notification | `?scenario=notifications-revoked&view=6-10#notifications` | Notifications |
| [I52](I52.png) | Active run destination held | `?scenario=notifications-active&view=6-11#notifications` | Notifications |
| [I53](I53.png) | Sign out | `?scenario=base&view=6-12#logout` | Sign out |
| [I54](I54.png) | Sign out during generation | `?scenario=logout-active&view=6-13#logout` | Sign out |
| [I55](I55.png) | Verify identity | `?scenario=base&view=7-0#closure` | Close account |
| [I56](I56.png) | Identity verification failure | `?scenario=closure-identity-error&view=7-1#closure` | Close account |
| [I57](I57.png) | Active generation before closure | `?scenario=closure-active&view=7-2#closure-active` | Stop or finish generation |
| [I58](I58.png) | Review closure | `?scenario=closure-review&view=7-3#closure-review` | Review account closure |
| [I59](I59.png) | Empty account closure | `?scenario=closure-empty&view=7-4#closure-review` | Review account closure |
| [I60](I60.png) | Unknown closure outcome | `?scenario=closure-unknown&view=7-5#closure-review` | Review account closure |
| [I61](I61.png) | Confirmed closure | `?scenario=base&view=7-6#closed` | Account closure confirmed |
| [I62](I62.png) | Day 60 warning email | `?scenario=base&view=7-7#retention-warning` | Thirty-day retention warning |
| [I63](I63.png) | Day 83 reminder email | `?scenario=base&view=7-8#retention-reminder` | Seven-day retention reminder |
| [I64](I64.png) | Day 90 retention outcome | `?scenario=base&view=7-9#retention-closed` | Free account access ended |
| [I65](I65.png) | Help | `?scenario=base&view=8-0#help` | Help |
| [I66](I66.png) | Search results | `?scenario=base&view=8-1#help-search` | Help |
| [I67](I67.png) | No results | `?scenario=search-empty&view=8-2#help-search` | Help |
| [I68](I68.png) | Search unavailable | `?scenario=search-error&view=8-3#help-search` | Help |
| [I69](I69.png) | Help topic | `?scenario=base&view=8-4#help-topic` | Datasets |
| [I70](I70.png) | Signed-out Help | `?scenario=guest-help&view=8-5#help` | Help |
| [I71](I71.png) | Account access | `?scenario=guest-recovery&view=8-6#help-recovery` | Account access help |
| [I72](I72.png) | Verify reply address | `?scenario=guest-verify&view=8-7#help-recovery-verify` | Check your email |
| [I73](I73.png) | Expired verification | `?scenario=guest-verify-expired&view=8-8#help-recovery-verify` | Check your email |
| [I74](I74.png) | Describe issue | `?scenario=base&view=8-9#help-support` | 1 of 2 · Describe the issue |
| [I75](I75.png) | Review request | `?scenario=review-example&view=8-10#help-review` | 2 of 2 · Review and send |
| [I76](I76.png) | Request received | `?scenario=received&view=8-11#help-receipt` | Support request received |
| [I77](I77.png) | Unknown submission status | `?scenario=send-unknown&view=8-12#help-receipt` | We couldn’t confirm receipt |
| [I78](I78.png) | Request rejected | `?scenario=send-failed&view=8-13#help-review` | 2 of 2 · Review and send |
| [I79](I79.png) | Related item removed | `?scenario=reference-revoked&view=8-14#help-review` | 2 of 2 · Review and send |
| [I80](I80.png) | Request unavailable | `?scenario=thread-denied&view=8-15#help-detail` | Request unavailable |
| [I81](I81.png) | Reply failed | `?scenario=reply-failed&view=8-16#help-reply-review` | Review reply |
| [I82](I82.png) | Update during review | `?scenario=reply-update&view=8-17#help-reply-review` | Review reply |
| [I83](I83.png) | Check reply status | `?scenario=reply-unknown&view=8-18#help-reply-review` | Review reply |
| [I84](I84.png) | My support requests | `?scenario=base&view=8-19#help-requests` | My support requests |
| [I85](I85.png) | Find your request | `?scenario=guest-find&view=8-20#help-find` | Find your request |
| [I86](I86.png) | Request details | `?scenario=base&view=8-21#help-detail` | Support request SR-K7M4Q |
| [I87](I87.png) | Resolved request | `?scenario=resolved&view=8-22#help-detail` | Support request SR-K7M4Q |
| [I88](I88.png) | Closed request | `?scenario=closed&view=8-23#help-detail` | Support request SR-K7M4Q |
| [I89](I89.png) | Reply | `?scenario=base&view=8-24#help-reply` | Reply to SR-K7M4Q |
| [I90](I90.png) | Review reply | `?scenario=reply-example&view=8-25#help-reply-review` | Review reply |
| [I91](I91.png) | Feedback | `?scenario=base&view=8-26#help-feedback` | Give feedback |
| [I92](I92.png) | Security or privacy report | `?scenario=base&view=8-27#help-report` | Report a security or privacy issue |
| [I93](I93.png) | Signed-out security report | `?scenario=guest-report&view=8-28#help-report` | Report a security or privacy issue |

## P-O.8.html

| Image | Registered state | Query and route | Rendered heading |
|---|---|---|---|
| [O0](O0.png) | Organization home | `?scenario=base#home` | Northstar Outfitters |
| [O1](O1.png) | My organizations | `?scenario=base#organizations` | My organizations |
| [O2](O2.png) | Active run switch guard | `?scenario=active-run#switch-run` | Generation in progress |
| [O3](O3.png) | Lost Site access | `?scenario=lost#access-lost` | Site unavailable |
| [O4](O4.png) | Restricted workspace access (no active organization) | `?scenario=restricted#sites` | Find or create an organization |
| [O5](O5.png) | Sites · Owner | `?scenario=base#sites` | Sites |
| [O6](O6.png) | Administrator automatic Read | `?scenario=read&role=admin#sites` | Sites |
| [O7](O7.png) | Member · no Sites | `?scenario=member-empty&role=member#sites` | Sites |
| [O8](O8.png) | Duplicate names | `?scenario=same-name#sites` | Sites |
| [O9](O9.png) | Loading Sites | `?scenario=sites-loading#sites` | Sites |
| [O10](O10.png) | List error and retry | `?scenario=sites-error#sites` | Sites |
| [O11](O11.png) | Create a Site | `?scenario=base#site-create` | Sites |
| [O12](O12.png) | Site creation error | `?scenario=site-create-error#site-create` | Sites |
| [O13](O13.png) | Uncertain creation | `?scenario=site-create-unknown#site-create` | Sites |
| [O14](O14.png) | Membership changed before submission | `?scenario=site-create-access#site-create` | Sites |
| [O15](O15.png) | Download denied (Read-only entitlement) | `?scenario=download-denied#sites` | Sites |
| [O16](O16.png) | Retail QA · Owner | `?scenario=base#overview` | Retail QA |
| [O17](O17.png) | Explicit Editor · Retail QA | `?scenario=edit&role=member#overview` | Retail QA |
| [O18](O18.png) | Administrator automatic Read | `?scenario=read&role=admin#overview` | Retail QA |
| [O19](O19.png) | Owner automatic Read | `?scenario=automatic-read&role=owner#overview` | Retail QA |
| [O20](O20.png) | Empty Site | `?scenario=site-empty#overview` | Retail QA |
| [O21](O21.png) | Loading overview | `?scenario=overview-loading#overview` | Retail QA |
| [O22](O22.png) | Overview error and retry | `?scenario=overview-error#overview` | Retail QA |
| [O23](O23.png) | Site member directory and management | `?scenario=site-pending#site-members` | Members |
| [O24](O24.png) | Editor directory | `?scenario=edit&role=member#site-members` | Members |
| [O25](O25.png) | Automatic Read directory restricted | `?scenario=read&role=admin#site-members` | Site members |
| [O26](O26.png) | Invite members · Owner | `?scenario=base#invite` | Invite members |
| [O27](O27.png) | Invite members · Editor | `?scenario=edit&role=member#invite` | Invite members |
| [O28](O28.png) | Copy link fallback | `?scenario=invite-copy-failed#invite` | Invite members |
| [O29](O29.png) | Review & join as current organization member | `?scenario=invite-valid&role=member#site-invite` | Join Site |
| [O30](O30.png) | Existing Site member | `?scenario=invite-existing#site-invite` | You already have access |
| [O31](O31.png) | Sign in / verification required | `?scenario=invite-signin#site-invite` | Continue to your Site invitation |
| [O32](O32.png) | Wrong account | `?scenario=invite-wrong#site-invite` | Site invitation unavailable |
| [O33](O33.png) | Missing organization membership | `?scenario=invite-not-member#site-invite` | Site invitation unavailable |
| [O34](O34.png) | Expired link | `?scenario=invite-expired#site-invite` | Site invitation unavailable |
| [O35](O35.png) | Revoked link | `?scenario=invite-revoked#site-invite` | Site invitation unavailable |
| [O36](O36.png) | Used link | `?scenario=invite-used#site-invite` | Site invitation unavailable |
| [O37](O37.png) | Inviter no longer authorized | `?scenario=invite-inviter-revoked#site-invite` | Site invitation unavailable |
| [O38](O38.png) | Changed access | `?scenario=invite-changed#site-invite` | Site invitation unavailable |
| [O39](O39.png) | Deleted Site | `?scenario=invite-deleted#site-invite` | Site invitation unavailable |
| [O40](O40.png) | Site settings | `?scenario=base#site-settings` | Site settings |
| [O41](O41.png) | Settings error | `?scenario=site-settings-error#site-settings` | Site settings |
| [O42](O42.png) | Review Site deletion | `?scenario=site-delete#site-delete` | Site settings |
| [O43](O43.png) | Active generation blocks deletion | `?scenario=site-delete-active#site-delete` | Site settings |
| [O44](O44.png) | Deletion failed | `?scenario=site-delete-error#site-delete` | Site settings |
| [O45](O45.png) | Uncertain deletion | `?scenario=site-delete-unknown#site-delete` | Site settings |
| [O46](O46.png) | Administrator settings denied | `?scenario=read&role=admin#site-settings` | Site settings |
| [O47](O47.png) | Choose saved version and eligible destination | `?scenario=base#copy` | Copy to Site |
| [O48](O48.png) | No eligible destination | `?scenario=no-destination#copy` | Copy to Site |
| [O49](O49.png) | Capacity exceeded | `?scenario=copy-capacity#copy` | Copy to Site |
| [O50](O50.png) | Included file missing | `?scenario=copy-missing#copy` | Copy to Site |
| [O51](O51.png) | Changed selection | `?scenario=copy-changed#copy` | Copy to Site |
| [O52](O52.png) | Uncertain copy | `?scenario=copy-unknown#copy` | Copy to Site |
| [O53](O53.png) | Permission changed | `?scenario=copy-denied#copy` | Copy to Site |
| [O54](O54.png) | Independent imported snapshot | `?scenario=snapshot-direct#snapshot` | Retail Orders · imported snapshot |
| [O55](O55.png) | Replicate Draft | `?scenario=replicate-direct#replicate` | Replicate configuration |
| [O56](O56.png) | Replication failed | `?scenario=replicate-failed#replicate` | Replicate configuration |
| [O57](O57.png) | Replication access changed | `?scenario=replicate-denied#replicate` | Replicate configuration |
| [O58](O58.png) | Configurations | `?scenario=base#configs` | Configurations |
| [O59](O59.png) | Versions and lineage | `?scenario=base#versions` | Retail Orders |
| [O60](O60.png) | Configuration details | `?scenario=base#configuration` | Retail Orders |
| [O61](O61.png) | Read-only configuration | `?scenario=automatic-read#configuration` | Retail Orders |
| [O62](O62.png) | Choose configuration start | `?scenario=base#create-config` | New configuration |
| [O63](O63.png) | Start from template | `?scenario=base#template` | Choose a template |
| [O64](O64.png) | Import schema | `?scenario=base#schema-import` | Import schema |
| [O65](O65.png) | Start from scratch | `?scenario=base#scratch` | Start from scratch |
| [O66](O66.png) | Synthetic Replacement | `?scenario=base#calibration` | Historical calibration |
| [O67](O67.png) | Transformed sample approval | `?scenario=base#sample-review` | Review transformed sample |
| [O68](O68.png) | Privacy gate failed | `?scenario=gate-fail#sample-review` | Review transformed sample |
| [O69](O69.png) | Flagged privacy pass | `?scenario=gate-flag#sample-review` | Review transformed sample |
| [O70](O70.png) | Calibration profile | `?scenario=base#profile` | Calibration profile |
| [O71](O71.png) | Structure | `?scenario=draft-editor#editor-1` | Retail Orders · v2 Draft |
| [O72](O72.png) | Relationships | `?scenario=draft-editor#editor-2` | Retail Orders · v2 Draft |
| [O73](O73.png) | Data Rules | `?scenario=draft-editor#editor-3` | Retail Orders · v2 Draft |
| [O74](O74.png) | Distributions & Behavior | `?scenario=draft-editor#editor-4` | Retail Orders · v2 Draft |
| [O75](O75.png) | Generation Preferences | `?scenario=draft-editor#editor-5` | Retail Orders · v2 Draft |
| [O76](O76.png) | Stale save | `?scenario=stale-save#editor-3` | Retail Orders · v2 Draft |
| [O77](O77.png) | Review configuration | `?scenario=draft-review#review` | Review configuration |
| [O78](O78.png) | Stale approval | `?scenario=stale-approval#review` | Review configuration |
| [O79](O79.png) | Independent replica Draft | `?scenario=base#replica-draft` | Retail Orders — QA · v1 Draft |
| [O80](O80.png) | Resolved run preflight | `?scenario=base#run-review` | Review generation request |
| [O81](O81.png) | Preflight blocked | `?scenario=preflight-blocked#run-review` | Review generation request |
| [O82](O82.png) | Generation entitlement blocked | `?scenario=no-entitlement#run-review` | Review generation request |
| [O83](O83.png) | Storage blocked | `?scenario=storage-blocked#run-review` | Review generation request |
| [O84](O84.png) | Credits blocked | `?scenario=credits-blocked#run-review` | Review generation request |
| [O85](O85.png) | Progress | `?scenario=base#run-progress` | Generation progress |
| [O86](O86.png) | Clarification | `?scenario=run-clarify#run-progress` | Generation progress |
| [O87](O87.png) | Unknown status | `?scenario=run-unknown#run-progress` | Generation progress |
| [O88](O88.png) | Check-All failed | `?scenario=run-check-failed#run-progress` | Generation progress |
| [O89](O89.png) | Package failure | `?scenario=run-packaging-failed#run-progress` | Generation progress |
| [O90](O90.png) | Cancelled run | `?scenario=run-cancelled#run-progress` | Generation progress |
| [O91](O91.png) | Accepted results | `?scenario=accepted-result#results` | Generation results |
| [O92](O92.png) | Datasets | `?scenario=base#datasets` | Datasets |
| [O93](O93.png) | Dataset details | `?scenario=base#dataset-details` | Dataset details |
| [O94](O94.png) | Preview empty | `?scenario=preview-empty#dataset-details` | Dataset details |
| [O95](O95.png) | Preview eight rows | `?scenario=preview-eight#dataset-details` | Dataset details |
| [O96](O96.png) | Unsupported preview | `?scenario=preview-unsupported#dataset-details` | Dataset details |
| [O97](O97.png) | Integrity failure | `?scenario=integrity-failed#dataset-details` | Dataset details |
| [O98](O98.png) | History | `?scenario=base#history` | Generation history |
| [O99](O99.png) | Account | `?scenario=base#account` | Account |
| [O100](O100.png) | Edit profile | `?scenario=base#account-profile` | Edit profile |
| [O101](O101.png) | Notification preferences | `?scenario=base#notifications-preferences` | Notification preferences |
| [O102](O102.png) | Notifications | `?scenario=base#notifications` | Notifications |
| [O103](O103.png) | Access loss on notification | `?scenario=notifications-revoked#notifications` | Notifications |
| [O104](O104.png) | Sign out | `?scenario=base#account-logout` | Sign out |
| [O105](O105.png) | Active run sign-out | `?scenario=logout-active#account-logout` | Sign out |
| [O106](O106.png) | Signed out | `?scenario=guest#signed-out` | Signed out |
| [O107](O107.png) | Usage | `?scenario=base#usage` | Usage |
| [O108](O108.png) | Storage at 80% | `?scenario=storage-80#usage` | Usage |
| [O109](O109.png) | Storage at 90% | `?scenario=storage-90#usage` | Usage |
| [O110](O110.png) | Full storage | `?scenario=storage-100#usage` | Usage |
| [O111](O111.png) | Organization billing | `?scenario=base#billing` | Billing |
| [O112](O112.png) | Revoked billing link | `?scenario=revoked-billing#billing` | Billing unavailable |
| [O113](O113.png) | Verify identity | `?scenario=base#closure` | Close account |
| [O114](O114.png) | Active generation before closure | `?scenario=closure-run&role=member#closure-review` | Active generation |
| [O115](O115.png) | Transfer prerequisite | `?scenario=closure-owner#closure-review` | Ownership transfer required |
| [O116](O116.png) | Closure review | `?scenario=closure-ready&role=member#closure-review` | Review account closure |
| [O117](O117.png) | Uncertain closure | `?scenario=closure-unknown&role=member#closure-review` | Review account closure |
| [O118](O118.png) | Retention eligibility | `?scenario=base#account-retention` | Account inactivity and retention |
| [O119](O119.png) | Help | `?scenario=base#help` | Help |
| [O120](O120.png) | Search results | `?scenario=base#help-search` | Help |
| [O121](O121.png) | No results | `?scenario=search-empty#help-search` | Help |
| [O122](O122.png) | Search unavailable | `?scenario=search-error#help-search` | Help |
| [O123](O123.png) | Help topic | `?scenario=base#help-topic` | Datasets |
| [O124](O124.png) | Signed-out Help | `?scenario=guest-help#help` | Help |
| [O125](O125.png) | Account access | `?scenario=guest-recovery#help-recovery` | Account access help |
| [O126](O126.png) | Verify reply address | `?scenario=guest-verify#help-recovery-verify` | Check your email |
| [O127](O127.png) | Expired verification | `?scenario=guest-verify-expired#help-recovery-verify` | Check your email |
| [O128](O128.png) | Describe issue | `?scenario=base#help-support` | 1 of 2 · Describe the issue |
| [O129](O129.png) | Review request | `?scenario=review-example#help-review` | 2 of 2 · Review and send |
| [O130](O130.png) | Request received | `?scenario=received#help-receipt` | Support request received |
| [O131](O131.png) | Unknown submission status | `?scenario=send-unknown#help-receipt` | We couldn’t confirm receipt |
| [O132](O132.png) | Request rejected | `?scenario=send-failed#help-review` | 2 of 2 · Review and send |
| [O133](O133.png) | Related item removed | `?scenario=reference-revoked#help-review` | 2 of 2 · Review and send |
| [O134](O134.png) | Request unavailable | `?scenario=thread-denied#help-detail` | Request unavailable |
| [O135](O135.png) | Reply failed | `?scenario=reply-failed#help-reply-review` | Review reply |
| [O136](O136.png) | Update during review | `?scenario=reply-update#help-reply-review` | Review reply |
| [O137](O137.png) | Check reply status | `?scenario=reply-unknown#help-reply-review` | Review reply |
| [O138](O138.png) | My support requests | `?scenario=base#help-requests` | My support requests |
| [O139](O139.png) | Find your request | `?scenario=guest-find#help-find` | Find your request |
| [O140](O140.png) | Request details | `?scenario=base#help-detail` | Support request SR-K7M4Q |
| [O141](O141.png) | Resolved request | `?scenario=resolved#help-detail` | Support request SR-K7M4Q |
| [O142](O142.png) | Closed request | `?scenario=closed#help-detail` | Support request SR-K7M4Q |
| [O143](O143.png) | Reply | `?scenario=base#help-reply` | Reply to SR-K7M4Q |
| [O144](O144.png) | Review reply | `?scenario=reply-example#help-reply-review` | Review reply |
| [O145](O145.png) | Feedback | `?scenario=base#help-feedback` | Give feedback |
| [O146](O146.png) | Security or privacy report | `?scenario=base#help-report` | Report a security or privacy issue |
| [O147](O147.png) | Signed-out security report | `?scenario=guest-report#help-report` | Report a security or privacy issue |

## Byte-identical groups

- I28, I30
- I42, I43, I44
- I45, I46
- I47, I51, I52
- I55, I56
- I58, I60
- I75, I78
- I81, I82
- I83, I90
- O11, O12, O13, O14
- O116, O117
- O129, O132
- O135, O136, O137, O144
- O26, O28
- O33, O34, O35, O36, O37, O38, O39
- O40, O41
- O47, O50, O51, O52, O53
- O55, O56, O57
- O93, O94, O95, O96
