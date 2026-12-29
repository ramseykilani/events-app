# Features

A running list of planned and in-progress features. Each section contains a full spec so that agents and collaborators have enough context to implement without needing additional briefing.

## Status

The core loop is shipped. Nothing in Planned is required to use the app or to test that loop. Listing an idea here is not a commitment to build it: Planned means "intended, when someone picks it up," and Considering means "recorded so the idea isn't lost — we may never do it." In progress means an agent or collaborator is actively building it — set by whoever dispatches the work so parallel agents never pick up the same feature; don't start a feature marked In progress without coordinating first.

| Feature | Status | What it is |
|---------|--------|------------|
| [Bronze Doorway](#bronze-doorway) | Implemented | One Events logo across the app, public pages and link previews. |
| [Notifications](#notifications) | Implemented | Tapping a push is supposed to open the event; a killed-app tap currently lands on the calendar ([KI-018](manual-tests/known_issues.md)). |
| [SMS Invitations](#sms-invitations) | Implemented | |
| [Hide](#hide) | Implemented | |
| [Forwarding Shares](#forwarding-shares) | Implemented | |
| [Sign Out](#sign-out) | Implemented | |
| [Sign Out Pop-up](#sign-out-pop-up) | Planned | Sign-out confirm is lacking, especially on native. |
| [Web Support](#web-support) | Implemented | Dev/staging/CI surface only |
| [Display Names](#display-names) | Implemented | |
| [Contacts Permission Explainer](#contacts-permission-explainer) | Implemented | First Share already adds people |
| [Themeable Icons (Emoji Audit)](#themeable-icons-emoji-audit) | Implemented | |
| [Delete Account](#delete-account) | Implemented | |
| [Inline Add-by-Phone in Share Sheet](#inline-add-by-phone-in-share-sheet) | Planned | Convenience. A new user can already share. |
| [Add Sharer to Your People](#add-sharer-to-your-people) | Planned | Convenience. Recipients who know the number can add them today. |
| [Location](#location) | Implemented | Free-text venue field; tappable Maps link on the detail screen. Ships before Richer Link Autofill. Spec owner-approved 2026-09-01. |
| [Richer Link Autofill](#richer-link-autofill) | Planned | JSON-LD + Ticketmaster/RA lookups fill title/date/time/location/image. Provider evidence: [docs/link-autofill-provider-matrix.md](docs/link-autofill-provider-matrix.md). Spec owner-approved 2026-09-01. |
| [Location from Event Websites (incl. Wygo)](#location-from-event-websites-incl-wygo) | Planned | Owner 2026-09-11: we had never classified wygo.world. It is a Luma-like hoster with Layer-1 JSON-LD (date/time/location). Location fill itself is [Richer Link Autofill](#richer-link-autofill) — include Wygo when that ships. |
| [People List Scrolling](#people-list-scrolling) | Planned | Polish. The People screen works; the list feel does not. Related: [KI-011](manual-tests/known_issues.md) (person rows too tall). |
| [Branded OTP SMS](#branded-otp-sms) | Implemented | The verification text didn't say it's from Events. Config, not code. |
| [Share SMS Content & Formatting](#share-sms-content--formatting) | Implemented | Nicer share text with the event description. Server-side only. |
| [Screen Transition Polish (Android)](#screen-transition-polish-android) | Implemented | White bar flashes on the right edge during screen swipes. |
| [New Architecture Migration (React Native)](#new-architecture-migration-react-native) | In progress | Landed + Android-verified 2026-09-01; iOS TestFlight smoke still open. Mooted the transition flash. |
| [Manual Add Discoverability on Native](#manual-add-discoverability-on-native) | Planned | "Not now" on the contacts explainer is a dead end; manual add hides behind Deny. |
| [Notification Permission Explainer](#notification-permission-explainer) | Implemented | |
| [Permission Explainer Clarity](#permission-explainer-clarity) | Implemented | Pre-ask buttons now name the action (was: opaque Continue). Android sheet look split into [Android Sheet Presentation](#android-sheet-presentation). |
| [Android Sheet Presentation](#android-sheet-presentation) | Planned | Every Modal is a full-screen takeover on Android (`pageSheet` is iOS-only); sheets should read as sheets. Not designed. |
| [Circles UX](#circles-ux) | Planned | Current circles are hard to use, poorly explained, and not intuitive. Not designed — do not implement from this section. |
| [Notification On/Off](#notification-onoff) | Implemented | Separate push and SMS toggles. Follow-ups: [KI-008](manual-tests/known_issues.md), [KI-009](manual-tests/known_issues.md), [KI-010](manual-tests/known_issues.md). Broader Android Back: [KI-012](manual-tests/known_issues.md). |
| [Explain Before Share (No Unshare)](#explain-before-share-no-unshare) | Implemented | The share screen says you can't take it back before the first send. |
| [Button Size & Clickability](#button-size--clickability) | Superseded | Absorbed into [Design System Consolidation](#design-system-consolidation) (owner call 2026-09-01). |
| [Share Delivery Status](#share-delivery-status) | Implemented | One-word per-person status on the share sheet — "✓ Shared" for everyone; only failures differ (✕). |
| [US Phone Numbers](#us-phone-numbers) | Implemented | A2P campaign **VERIFIED** 2026-09-17 — the US `30034` carrier block is lifted; a real US sign-in OTP delivered 2026-09-15 — `docs/a2p-registration.md`. |
| [Add to Other Calendars](#add-to-other-calendars) | Implemented | One-shot export: Google template link + .ics (Apple/Outlook/Other), in-app and on the receipt page. Native sheets land with the next EAS build. |
| [Share Sent Confirmation](#share-sent-confirmation) | Implemented | Persistent "✓ Sent to N people" on the sheet after a send; selection is circles now, ✓ means done. |
| [Touch Targets & Footer Safe Area (People Screen)](#touch-targets--footer-safe-area-people-screen) | Implemented | Pre-tester polish. Text buttons tap only on the glyphs; footer can sit under 3-button nav. |
| [Per-User Events (Copy + Follow)](#per-user-events-copy--follow) | Implemented | Storage rewrite + silent edit propagation. Spec: [docs/per-user-events-copy-follow-spec.md](docs/per-user-events-copy-follow-spec.md). Shipped 2026-08-24. |
| [Creator-Linked Events (Edits Propagate)](#creator-linked-events-edits-propagate) | Superseded | Copy + Follow shipped the wanted half without the hosted-event model |
| [SMS Links at Launch](#sms-links-at-launch) | Planned | Launch-time pair: store link for non-users, event deep link for app users. Ship together. |
| [Share Subscription](#share-subscription) | Planned | Annual sub to share; receive stays free. The fallback, deferred until the affiliate experiment concludes; **do not implement**. Spec: [docs/events-monetization.md](docs/events-monetization.md). |
| [Affiliate Link Tagging](#affiliate-link-tagging) | Implemented | Passive same-provider affiliate tags on outbound listing taps (app + receipt page); SMS never tagged. Shipped dark 2026-09-02 — activation is one SQL update per program. Setup: [docs/affiliate-programs.md](docs/affiliate-programs.md). |
| [Who's Coming](#whos-coming) | Implemented | Response (yes/no) on every send; asker sees the going-list. Not an RSVP, not a chat. Shipped 2026-08-28. Owner 2026-09-12: tapping the asker push lands on the calendar — [KI-018](manual-tests/known_issues.md). |
| [Coming Link in Every Share SMS](#coming-link-in-every-share-sms) | Implemented | Same Who's Coming receipt link on app-user share texts, not only the non-app variant. Answering must not require opening the app. |
| [Yes-Only Who's Coming](#yes-only-whos-coming) | Planned | Revision decided 2026-09-18: the response becomes a one-time yes; the no dies. Not yet implemented. |
| [SMS-Side Hide](#sms-side-hide) | Planned | Decided 2026-09-18: non-app recipients hide a sharer from the receipt page; today their only SMS-level out is STOP. |
| [Adjacent-Month Event Dots](#adjacent-month-event-dots) | Implemented | Greyed overflow days in the month grid never showed event dots. |
| [AT Protocol Backend](#at-protocol-backend) | Considering | Maybe never — idea stage only, nothing designed. Recorded so the idea isn't lost. |
| [Recurring Events](#recurring-events) | Considering | Maybe never — idea stage only, nothing designed. Recorded so the idea isn't lost. |
| [Provider Matrix Drift Check](#provider-matrix-drift-check) | Considering | Scheduled CI re-check of the autofill provider matrix. Owner deferred 2026-09-01 — manual agent sweeps suffice. |
| [Archive Received Events](#archive-received-events) | Implemented | Reversible removal for received events; Delete stays for self-created. Shipped 2026-09-01. |
| [Hide Confirmation & People Settings Sheet](#hide-confirmation--people-settings-sheet) | Implemented | Hide gains a confirm dialog; the People footer consolidates into a gear-opened Settings sheet with a permanent home for Hidden people. Spec owner-approved 2026-09-01. Owner 2026-09-02: gear/Add crowding is [KI-017](manual-tests/known_issues.md). |
| [Design System Consolidation](#design-system-consolidation) | Implemented | One AppHeader grammar, a three-tier button set, and lint rules against re-drift. Shipped 2026-09-01/02; form-grammar gate for Richer Link Autofill satisfied. Audit: [manual-tests/ux_pattern_audit_2026-09-01.md](manual-tests/ux_pattern_audit_2026-09-01.md). Anomaly: [KI-016](manual-tests/known_issues.md). |
| [Beta Signup Pipeline](#beta-signup-pipeline) | Implemented | Self-serve beta signup form → automated TestFlight (ASC API) + agent-assisted Play fulfillment. Live: https://events-landing.pages.dev/signup |
| [Beta Signup Heard-From](#beta-signup-heard-from) | Implemented | Free-text "how did you hear about Events?" on the beta form; included in the owner SMS. |
| [Beta Landing Page](#beta-landing-page) | Implemented | Static "Events" page on its own Pages project; prefilled mailto is the whole CTA. Seed of the launch page. Live: https://events-landing.pages.dev |
| [Receipt Page Polish (App Mirror)](#receipt-page-polish-app-mirror) | Planned | The receipt page mirrors the detail screen's content but not its look — e.g. the Add-to-calendar row is text links vs the app's labeled icon buttons. Owner wants a polish pass toward app parity (2026-09-03). |
| [Landing Page Redesign (Three-One-Four)](#landing-page-redesign-three-one-four) | Implemented | New-design candidate from a random-seed creative direction, on its own Pages project; `landing/` untouched. Live: https://events-landing-v2.pages.dev |
| [Landing Page Polish (Three-One-Four Pull-Ins)](#landing-page-polish-three-one-four-pull-ins) | Implemented | Pulled the candidate's two-column hero + How-it-works section into the production landing page; seed artifacts stay behind. Shipped 2026-09-03. Live: https://events-landing.pages.dev |
| [Landing Page Copy Refresh (Sender-First + FAQ)](#landing-page-copy-refresh-sender-first--faq) | Implemented | Sender-first hero copy, How it works as real steps, a sender-side mock, a separate FAQ page, and link-preview tags. Owner-approved and live 2026-09-24: https://events-landing.pages.dev |
| [Landing Page Video + UX Pass](#landing-page-video--ux-pass) | Implemented | Hero CTA, click-to-load explainer video beside How it works, beta block closes the page. Owner confirmed the preview and approved production 2026-09-24. Live: https://events-landing.pages.dev |
| [Already-Added Contacts in Add People](#already-added-contacts-in-add-people) | Planned | Add People hides contacts already on My People. Show the full list; already-added should be marked (grayed out or similar). Not designed. |
| [Circle Membership on My People](#circle-membership-on-my-people) | Planned | See how many / which circles someone is in from the people list; maybe add them to circles while scrolling. Not designed. |
| [Link Autofill Polish](#link-autofill-polish) | Planned | Polish. Owner pasted a Luma link: title + description filled (description ended with …); date, time, and location did not; blur / keyboard-checkmark trigger feels untrustworthy. Not designed. |
| [Selected Date on Add Event](#selected-date-on-add-event) | Planned | Polish. Tapping + after selecting a day on the calendar should pre-fill that date, not today. Not designed. |
| [Back After Create](#back-after-create) | Planned | Polish. Save creates the event and opens share; Back feels like the event was discarded. Not designed. |
| [Empty Image on Event Detail](#empty-image-on-event-detail) | Planned | Polish. An event with no image still leaves a giant empty box at the top of the detail screen, so you scroll to reach the buttons. Not designed. |

## Using and testing

No product feature is blocking the core loop. A new user can sign in, land on the calendar, create an event, add people, share, and receive shares (push + SMS). Hide, forward, edit (fork), remove (own copy only), sign out, and delete account are all shipped.

How people get onto a first share today:

- **Native:** an empty people list on first Share auto-starts the [contacts explainer](#contacts-permission-explainer) → OS prompt → picker. Deny → recovery with Settings and an “Add a number instead” hatch. Then select and send.
- **Web:** no contacts API, so the empty state goes to People for the manual name+phone form. Web is not a user surface (`docs/distribution-strategy.md`).

**Web testing is unblocked** — local `npx expo start --web`, the staging preview, and the full automated suite (Jest, SQL, Playwright). That is how agents and CI test; it is not how users get the app.

**Native distribution is the remaining gate for real use**, not a missing feature. Owner device smoke of preview `eab4bcd7` (promoted `8f3b660`, 2026-08-15) passed; the earlier N-005 push/tap path is green. KI-003 (additive share re-notify) and KI-004 (edit URL read-only) are fixed on staging as of the 2026-08-16 release review — they still exist on the 2026-08-15 native binaries until the post-promotion rebuild. N-007 recipient-side still needs a second account. Next: production AAB → Play internal track, then ~3 friends (see `STATUS.md`). Native-only paths (contacts picker, datetimepicker, push, notification tap) still have no automated coverage — run `manual-tests/native_device_smoke.md` on each new binary.

---

## Bronze Doorway

Use the approved illustration of two goldfinches at open satin bronze doors with Art Deco gold inlays and long brass pulls, without a floral border. Keep the same artwork in both moods. The launcher, splash, sign-in screen, site headers, browser icons and link preview should agree. Android's tint-only surfaces need a recognizable single-color cut.

## Notifications

**Status:** Implemented. Owner 2026-09-12: tapping a push from a killed app lands on the calendar, not the event — [KI-018](manual-tests/known_issues.md).

### Problem

When someone adds you to an event, there's no way to know unless you open the app. A push notification makes the experience feel immediate and connected without requiring active polling.

### Proposed Solution

When a user shares an event with someone, the recipient receives a push notification showing the event title and date/time. Tapping the notification navigates directly to the event detail screen.

### Technical Notes

- Install `expo-notifications`
- On authenticated app launch: request notification permissions, get the Expo push token, and upsert it to `users.expo_push_token`
- New DB migration: `ALTER TABLE users ADD COLUMN IF NOT EXISTS expo_push_token text`
- New edge function `supabase/functions/send-notification/index.ts`:
  - Input: `{ userEventId: string }` (called after shares are created in `share.tsx`)
  - Queries all `event_shares` for the `userEventId`
  - For each recipient: looks up their push token, checks `hidden_people` (skips if sharer is hidden), sends via Expo Push API
  - Notification body: `{ title: "[Name] added you to [Event Title]", body: "[date] · [time]", data: { eventId } }`
- In `app/_layout.tsx`: set notification tap handler to navigate to `/(app)/event/[eventId]`
- In `app/(app)/share.tsx`: call edge function fire-and-forget after share creation
- Handle `DeviceNotRegistered` errors from Expo Push API by clearing the stale token
- Additive shares pass the newly shared person ids into `send-notification`,
  which scopes its `event_shares` query to those ids (KI-003, verified
  2026-08-16 release review).

### Acceptance Criteria

- [x] Recipient receives a push notification when added to an event on a physical device
- [x] Notification shows event title and date (and time if present)
- [x] Tapping the notification opens the event detail screen — **owner 2026-09-12: a tap from a killed app lands on the calendar instead** ([KI-018](manual-tests/known_issues.md)). Same handler serves Who's Coming asker pushes.
- [x] No notification is sent if the sharer is hidden by the recipient
- [x] No notification is sent if the recipient has no push token
- [x] Only newly shared recipients are notified on an additive share (KI-003)

### Open Questions

- None

---

## SMS Invitations

**Status:** Implemented

### Problem

Push notifications only reach users who have installed the app. Non-app users (contacts in `my_people` who haven't signed up) previously received no notification at all when an event was shared with them — they had no way to know they'd been included. This limits the app's usefulness to groups where everyone has already downloaded it.

### Solution

When an event is shared, the `send-notification` Edge Function also sends an SMS via Twilio to every recipient:

- **Non-app users:** SMS with event details (title, date, time), the event URL when one exists, and the sharer's phone number as display identity. No app or web links — the SMS is the whole message. During internal testing it also carries a signup invite (`Want to invite your friends to things too? Get the beta: https://events-landing.pages.dev/signup` — the self-serve form, [Beta Signup Pipeline](#beta-signup-pipeline); owner approved the link 2026-09-03, replacing the 2026-08-17 email-the-owner line) so an interested recipient can join the beta.
- **App users:** the same link-free SMS in addition to their push notification (push is the tappable path into the event). A missing push token does not suppress the SMS.

This means the only person who needs the app is the one sending events. Friends are informed by text; the only acquisition element in the message is the internal-testing signup invite (the one owner-approved link). (Revised 2026-08-09: SMS previously carried web/store/deep links; removed deliberately — see `docs/distribution-strategy.md`. Revised 2026-08-17: non-app SMS gained the signup-invite line for the internal-testing phase. Revised 2026-09-03: the invite points at the beta signup form. At launch the two URLs return together as [SMS Links at Launch](#sms-links-at-launch): store link for non-users, event deep link for app users.)

### Technical Notes

- No SDK dependency: Twilio REST API called directly via `fetch` with Basic auth in `supabase/functions/send-notification/index.ts`
- New Supabase secrets: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, plus a sender — `TWILIO_MESSAGING_SERVICE_SID` (preferred; built-in STOP opt-out handling) or `TWILIO_PHONE_NUMBER`. No other secrets gate SMS (`IOS_APP_STORE_URL` placeholder was removed 2026-08-09; `WEB_APP_URL` is no longer read by this function). Launch restores store-URL secrets and the event-link base together — [SMS Links at Launch](#sms-links-at-launch)
- Graceful degradation: if any Twilio secret is missing, SMS is silently skipped — push notifications are unaffected
- SMS failures use `.catch(console.error)` and never propagate to the caller
- SMS sends are collected as `Promise<void>[]` and flushed with `Promise.all` after the Expo push batch — concurrent, non-blocking
- Hidden-person check applies to SMS as well: if the sharer is hidden by the recipient, neither push nor SMS is sent
- STOP opt-out language appended to non-app-user SMS per CASL requirements
- `phone_number` for recipients comes from `my_people.phone_number` (E.164); sharer's display identifier comes from `users.phone_number`
- Returns `{ sent: number, sms: number }` (push messages queued, SMS sends dispatched)

### Acceptance Criteria

- [x] Non-app users receive an SMS with event title, date/time, sharer phone, and the event URL when one exists — no app/web links; during internal testing the message includes the signup-invite line
- [x] App users receive both a push notification and a plain-text SMS when shared an event
- [x] SMS is skipped silently when Twilio secrets are not configured
- [x] SMS is skipped when the recipient has no phone number in `my_people`
- [x] SMS is not sent to app users when the sharer is hidden by the recipient
- [x] SMS failures never cause the Edge Function to return an error response

### Open Questions

- Launch SMS URLs (store + event deep link) live in [SMS Links at Launch](#sms-links-at-launch) — one change, both variants.

---

## Hide

**Status:** Implemented

### Problem

Sharing is asymmetric. A user might want to share events *to* someone while not wanting to see what *they* share. Without a hide feature, the only option is to remove them from My People entirely — but that also removes your ability to share events *to* them.

### Philosophy

The word "hide" is intentional. It is literal and emotionally neutral: hiding someone simply means their events don't appear on your calendar and you don't receive notifications from them. It carries no social or moral implication beyond that. There is no reciprocity — the hidden person is unaware and entirely unaffected. It is purely a calendar filter.

Hiding is only possible from within an event that person shared with you. This keeps the action contextual and grounded: you're responding to something that actually happened, not pre-emptively managing people. The Hidden section in the People screen is for undoing a hide only — you cannot hide someone from there.

### Proposed Solution

- From a shared event detail, a "Hide [name]" / "Unhide [name]" button appears at the bottom of the actions
- Tapping Hide immediately hides the person and navigates back (their events disappear from the calendar)
- Tapping Unhide un-hides them in place (no navigation)
- The People screen shows a "Hidden" section at the bottom of the people list; each entry has an "Unhide" button
- Hidden people's events are filtered out server-side by the `get_calendar_events` RPC

### Technical Notes

- New table: `hidden_people(id, owner_id → users, person_id → my_people, hidden_at)` with RLS owner-only
- `get_calendar_events` RPC updated: LEFT JOINs `hidden_people`, filters `WHERE hp.id IS NULL`, and now also returns `sharer_person_id` (the sharer's `my_people.id` in the recipient's contact list)
- `CalendarEvent` type gains `sharer_person_id: string | null`
- `components/Calendar.tsx` passes `sharedByPersonId` param when navigating to a shared event
- `app/(app)/event/[id].tsx` accepts optional `sharedByPersonId` param; shows hide/unhide button whenever present (recipients own their copy under forwarding semantics — see [Forwarding Shares](#forwarding-shares))
- `app/(app)/people.tsx` loads `hidden_people` joined with `my_people` and renders them as a `ListFooterComponent` of the People FlatList

### Acceptance Criteria

- [x] "Hide [name]" button appears on shared event detail screens
- [x] Tapping Hide hides the person and navigates back; their events no longer appear on the calendar
- [x] "Unhide [name]" button appears on the same event if the person is already hidden
- [x] Tapping Unhide un-hides the person; their events reappear on the calendar
- [x] People screen shows a "Hidden" section when there are hidden people
- [x] "Unhide" in the People screen removes the person from the hidden list
- [x] Hidden people's events are excluded server-side, not just client-side

### Open Questions

- None

---

## Forwarding Shares

### Problem

Sharing used to work by reference: recipients saw a shared event through the sharer's `user_events` row, linked by `event_shares`. That made deletion semantics incoherent — if A shared with B and B re-shared with C, A removing the event yanked it from B's calendar but not C's; whether an event survived on your calendar depended on what other people did, not on any rule a user could predict. It also motivated an "unshare" feature that tried to claw back something recipients may already have passed along.

### Philosophy

This app shares public event listings, not private hosted events — closer to forwarding a link by text than to Partiful-style invitations. A share is a completed action, not a revocable grant: once you send someone something, it's theirs. There is no unsend. Removal is purely personal: taking an event off your calendar never changes anyone else's.

### Solution

- **Share delivers a copy.** The `share_event` RPC (SECURITY DEFINER, verifies caller owns the user_event) records `event_shares` rows AND inserts each recipient's own `user_events` row for the same immutable snapshot. Contacts without an account receive their copies on sign-up via the `deliver_pending_shares` trigger (fires when `my_people.user_id` is resolved).
- **Your calendar is yours.** `get_calendar_events` returns only the caller's own `user_events`; `event_shares` is consulted only for "Shared by X" attribution and the hide filter.
- **No unshare.** The share sheet is additive-only: people the event was already shared with render as a completed action ("✓ Shared") and can't be deselected. The header action is "Share", not "Done".
- **Remove is personal.** "Remove Event" deletes only the caller's `user_events` row; recipients keep their copies. The `cleanup_old_events` cron only deletes `events` snapshots with zero remaining owners — it never touches `user_events` or `event_shares`.
- **Hide still works** as the recipient-side control for people whose events you don't want to see.

### Technical Notes

- New migrations: `20260807000005_share_event_rpc.sql` (RPC + backfill of existing shares into recipient copies + `events_select_owner` RLS so recipients can always read events they own), `20260807000006_signup_deliver_pending_shares.sql` (AFTER UPDATE OF user_id trigger on my_people), `20260807000007_calendar_rpc_forwarding.sql` (owned-copies calendar + attribution + hide), `20260807000008_cleanup_orphan_events_only.sql` (orphan-only cleanup)
- `app/(app)/share.tsx` calls the RPC instead of raw `event_shares` inserts; no delete path exists
- `components/ShareSheet.tsx` gains a `sharedPersonIds` prop rendering completed, non-interactive rows and circle chips
- `app/(app)/event/[id].tsx` shows the hide button whenever `sharedByPersonId` is present (recipients now own a copy), and the remove confirmation states it only affects your calendar

### Acceptance Criteria

- [x] Sharing with an app user puts the event on their calendar immediately as their own copy
- [x] Sharing with a non-app user delivers their copy on sign-up
- [x] The sharer removing the event changes nobody else's calendar
- [x] A re-sharer removing the event changes nobody else's calendar
- [x] The share sheet shows existing shares as completed and non-interactive; only never-shared people can be selected
- [x] No code path deletes `event_shares` to revoke access
- [x] Event cleanup deletes only orphaned snapshots

### Open Questions

- None

---

## Sign Out

**Status:** Implemented

### Problem

There is no way to sign out. The session persists in AsyncStorage indefinitely, so anyone with the device (or browser profile) stays signed in forever, and there is no way to switch accounts.

### Proposed Solution

A deliberately low-prominence sign-out action — this should not be easy to tap by accident. Put it at the bottom of the People screen (or behind a small menu on the calendar header), labeled "Sign out", and gate it behind a `showConfirm` dialog ("Sign out of [phone number]?").

### Technical Notes

- Call `supabase.auth.signOut()`; `SessionContext` already reacts to the auth state change and routes back to `/(auth)/sign-in` — no extra navigation code needed
- Works on web too (AsyncStorage is backed by localStorage there); today testers work around the missing button with `localStorage.clear()` in the console
- Manual regression: signing out and back in must not duplicate data (sessions are stateless server-side)

### Acceptance Criteria

- [x] Sign-out control exists but is not prominent (bottom of People screen or behind a menu)
- [x] Tapping it requires confirming a dialog
- [x] After sign-out the app lands on the sign-in screen and protected screens are unreachable
- [ ] Signing back in restores the calendar exactly as before (covered by the native device smoke pass, `manual-tests/native_device_smoke.md`)

### Open Questions

- Exact placement (People screen footer vs. a calendar header menu that could later hold more settings)
- Follow-up: the confirm itself is lacking — [Sign Out Pop-up](#sign-out-pop-up).

---

## Display Names

**Status:** Implemented (2026-08-12)

### Problem

Notification SMS identifies the sharer by raw phone number ("+1 416 555 1234 added you to…"). This is worse than it sounds: the SMS arrives from a Twilio Messaging Service pool number, so the recipient's phone can never match it to a saved contact — the body text is the *only* identity signal. A nameless share is effectively an anonymous text, and the SMS is the entire product surface for non-app recipients.

### Solution (as shipped)

Capture a display name with a **hard gate at first share — never at sign-up**. The name is only ever consumed at share time (`send-notification` and calendar attribution are its only readers), so the ask lives in the share screen where it is self-justifying: an inline field with one line of context ("Your friends get a text when you share — this is the name they'll see") appears while `display_name` is null, and Share stays disabled until it's saved. Users who never share are never asked; the no-forced-onboarding rule stays absolute. The gate binds the Share *action*, not the share screen, which is also the mandatory step after event creation.

This supersedes the originally spec'd capture UX ("one skippable field after OTP verification"). A skippable sign-up prompt had the worst of both worlds: friction for recipients who may never share, and a permanent nameless state for skippers (a skip was forever — there was no edit path). The share-time gate guarantees no nameless share can ever go out and asks at the moment the user is most motivated to be recognizable. First share already continues into the [contacts explainer](#contacts-permission-explainer) (or People, on web). [Inline add-by-phone](#inline-add-by-phone-in-share-sheet) would fold typing a number into that same screen; it is not required for the gate to work.

### Decisions (2026-08-12)

- **No backfill.** Accounts that predate the feature stay NULL until their next share, when the gate asks. Recorded so nobody "fixes" it later.
- **Editable, never removable.** A "Your name" row at the People screen footer opens an edit modal; empty saves are rejected (client and CHECK constraint). There is no delete-name path.
- **No verification / impersonation accepted.** A user can call themselves anything. Acceptable because shares only reach the sharer's own chosen contacts — the same trust model as contact names.
- **Still no name lookup.** Typing a phone number never reveals whether that number is a user or what they call themselves. `users` rows are select/update own-only via RLS; the only cross-user reads are `send-notification` (service role) and the calendar RPC's share attribution — both limited to people the user actually shared with.
- **"From X" coalesces.** Calendar attribution is the recipient's own `contact_name` for the sharer when present, else the sharer's `display_name`, else no attribution line.

### Technical Notes

- Migration `20260812000001`: `users.display_name text` nullable, plus CHECK constraint `users_display_name_valid` (non-empty after trim, ≤50 chars, no newlines). The CHECK is the real validation boundary: `users_update_own` RLS lets any authenticated user write their own row via raw REST, and the value is interpolated unescaped at the start of an SMS body. The cap also bounds push titles and the "From X" line.
- Migration `20260812000002`: `get_calendar_events` attribution becomes `COALESCE(mp_owner.contact_name, u_sharer.display_name)` (joins `users` for the sharer). Return shape unchanged — no calendar client changes.
- `send-notification`: selects `display_name` alongside `phone_number`. App users (push title + SMS): `contact_name` → `display_name` → phone. Non-app users: `display_name` → phone. The phone fallback is pre-feature legacy state given the share gate.
- Share screen ([app/(app)/share.tsx](app/(app)/share.tsx)): fetches the caller's `display_name` on focus; the gate renders only when the value is positively known null — a failed fetch never blocks sharing. Name save is its own step (so a failed write can't swallow a share); inputs strip newlines client-side too.
- Edit path ([app/(app)/people.tsx](app/(app)/people.tsx)): footer row + pageSheet modal cloned from the manual-add pattern; `users_update_own` RLS already permits the update. Name changes propagate for free — attribution is read fresh at share/query time (pull, not push).
- SQL coverage: [supabase/tests/display_name_test.sql](supabase/tests/display_name_test.sql) (CHECK constraint cases + attribution coalesce). E2e: [e2e/display-name.spec.ts](e2e/display-name.spec.ts); `createEventAndShareToB` fills the gate when it appears.

### Acceptance Criteria

- [x] A user cannot send a share without a display name; users who never share are never asked
- [x] SMS to non-app recipients shows the sharer's display name when set (phone number as fallback)
- [x] Push notification titles use the display name when the recipient has no contact name for the sharer
- [x] No code path reveals a user's name in response to a phone-number lookup
- [x] The name is editable from the People screen footer and cannot be removed

### Open Questions

- None

---

## Inline Add-by-Phone in Share Sheet

**Status:** Planned — convenience, not a blocker. A new user can already share.

### What this is not

This is not a missing first-share path. After creating an event, Share is a required step (Cancel is available), and adding people already works:

- **Native:** an empty list auto-starts the [contacts explainer](#contacts-permission-explainer) → OS prompt → picker. Deny → recovery with “Add a number instead.” The empty-state “Add People” button restarts that flow (`onAddPeople`); it does not strand the user on People.
- **Web:** the empty state goes to People for the manual name+phone form. That is the only add path in the browser because there is no contacts API — and web is not a user surface.

The “dead end” wording that used to live here was true before the explainer shipped (2026-08-12). It is not true now.

### Problem

Adding someone who isn’t in the contacts picker — or finding someone in a long people list — still takes a detour (picker, manual-add modal, or a trip to People). The share sheet itself has no search field and no inline add.

### Proposed Solution

A "name or phone number" input at the top of the share sheet ([components/ShareSheet.tsx](components/ShareSheet.tsx)). Typing filters existing people; digits that match nobody offer an inline "Add +1 416 555 1234" row. Tapping it normalizes to E.164, inserts the `my_people` row (same path as the manual form), and selects the new person for sharing — one step, no navigation.

### Technical Notes

- Reuse `normalizeToE164` ([lib/contacts.ts](lib/contacts.ts)) and the upsert from [app/(app)/people.tsx](app/(app)/people.tsx) (`onConflict: 'owner_id,phone_number'`) — extract a shared helper rather than duplicating
- Must work identically on web and native; no contacts permission involved
- Respect the 50-person cap (disable the add row with a message when full)
- Keep the existing add paths: native empty-state “Add People” still restarts the contacts flow; “Manage” / People stays for editing the list. Inline add is an extra on-sheet path, not a replacement.
- e2e gotcha applies: row-selection taps can be eaten by re-renders — see `e2e/helpers.ts` selection retry helpers

### Acceptance Criteria

- [ ] A user with zero people can create an event and share it to a typed phone number without leaving the share screen
- [ ] Invalid numbers surface the same alert as manual add; nothing is inserted
- [ ] Adding a number that already exists in `my_people` selects the existing person (no duplicate row)
- [ ] Works on web and native, with Jest + e2e coverage

### Open Questions

- Whether the input also searches existing people by name (recommended: yes, it's the same field)

---

## Add Sharer to Your People

**Status:** Planned — convenience, not a blocker. Recipients who already know the number can add them via People (or the share-time manual hatch) and share back today.

### What this is not

This is not required for a new user to send or receive events, and it is not required to test the share loop with people who already have each other in My People (the usual tester setup).

### Problem

If your first experience is *receiving* an event, you see "From Alice" but the app does not give you Alice's phone: `my_people` is owner-scoped by RLS, and the notification SMS arrived from Twilio, not from her. Sharing back means typing a number you already know. One-tap add would close that loop when you don't have it handy, so the invite channel compounds without a re-entry.

### Proposed Solution

On the event detail screen ([app/(app)/event/[id].tsx](app/(app)/event/[id].tsx)) for an event with "From X" attribution, offer a one-tap "Add X to your people". This creates a `my_people` row for the sharer and makes sharing back to them zero-friction. Once added (or if already present), the action doesn't appear.

### Technical Notes

- The event detail screen already loads attribution (`sharedByPersonId`, `sharerName`) and hidden state. `sharer_person_id` is the recipient's own `my_people` row for the sharer — it is null when they aren't in the list yet, which is exactly when this action should show.
- The sharer's phone is not currently exposed to recipients. Expose it via a narrow `SECURITY DEFINER` function (or extend `get_calendar_events`) that returns the phone only for events actually shared with the caller. The SMS names the person (display name) and arrives from Twilio, not from their number — this is a new read and should stay that narrow.
- Don't show the action for hidden sharers (unhide stays a separate deliberate act)
- Pairs naturally with [Display Names](#display-names): pre-fill the person name from attribution when available

### Acceptance Criteria

- [ ] Received events show an add-sharer action when the sharer isn't already in your people
- [ ] After adding, sharing back to them works without re-entering their number
- [ ] The action never appears for self-created events, already-added sharers, or hidden sharers

### Open Questions

- None

---

## Location

**Status:** Implemented 2026-09-01 — ships before [Richer Link Autofill](#richer-link-autofill), which fills this field from link markup. Spec owner-approved 2026-09-01: free text, no Places autocomplete, tappable Maps link on the detail screen. The pre-Location 7-arg `save_event` survives as a delegating wrapper (passes the row's current location through on edit) so installed builds keep working until their next update.

### Problem

Events have no "where." Venue/address lives in the description at best, so nothing can link out to maps and calendar exports carry no location.

### Proposed Solution

One free-text `location` column on events. No Google Places API, no autocomplete, no keys — the field is text everywhere ("Sarah's place", "Signal, 175 Morgan Ave"). It renders as:

- A plain input on the Add/Edit forms (placeholder "Venue or address"), same as Title/Description.
- A tappable row on the event detail screen (pin icon, accent color per the design language) opening `https://www.google.com/maps/search/?api=1&query=<url-encoded text>` via `Linking` — Google's official keyless Maps URL: opens the Maps app when installed, the browser otherwise, and resolves venue names biased to the viewer's location. Never editable-and-tappable in the same place — forms edit, detail links.

### Technical Notes

- Migration: `ALTER TABLE events ADD COLUMN location text`, then thread through the whole Copy + Follow pipeline: `save_event` (new param, no-op comparison, cascade UPDATE), `share_event` and `deliver_pending_shares` (INSERT column lists), `get_calendar_events` (RETURNS TABLE + SELECT). `image_url` is the precedent — same files, same tests.
- Client: `lib/types.ts` (`Event`, `CalendarEvent`), `add-event.tsx`, `edit-event.tsx`, `event/[id].tsx` (tappable row). EventCard unchanged — no location on cards.
- Calendar export: `&location=` on the Google template URL and `LOCATION:` in the .ics — `lib/calendarLinks.ts` plus the mirrored port in `receipt/index.html` (`e2e/receipt.spec.ts` pins the port against the Jest-pinned builders). The receipt page also renders the location line.
- SMS: venue line in `_shared/smsBody.ts` when present, truncated like title/description (GSM-7 segment budget).
- The Maps URL needs no API key (Maps URLs, `api=1&query=`). Places autocomplete is a possible later upgrade that changes only the input, not the data model — don't build it now.
- Tests: SQL semantics (save/share/cascade/pending-delivery carry location), Jest (`calendarLinks` location param + ics line), Playwright (add/edit fill; detail row href), visual baselines for the two forms and the detail screen.

### Acceptance Criteria

- [x] Location round-trips: create → edit → share → follower cascade → pending-share delivery
- [x] Detail screen row opens the Maps search URL; forms never render it as a link
- [x] Google link and .ics carry location; the receipt page port matches and renders it
- [x] Share SMS includes the venue line when present
- [x] Empty location renders nothing anywhere (no empty row, no stray export param)

---

## Richer Link Autofill

**Status:** Planned — upgrade, not a blocker. Depends on [Location](#location). Provider evidence and re-verify runbook: [docs/link-autofill-provider-matrix.md](docs/link-autofill-provider-matrix.md) (83 providers; 82 verified 2026-09-01, Wygo added 2026-09-11). Paste-a-link already works: the URL is stored, Open Graph title/description/image fill when the page allows it, and the user can always type a title and pick a date. Owner 2026-09-11 asked whether we had looked at [wygo.world](#location-from-event-websites-incl-wygo) and whether location can come from listing pages — yes, via this upgrade; Wygo is Layer 1.

Owner 2026-09-05: a live Luma paste filled title and a truncated description only — date, time, and location stayed empty. That is today's OG-only path (Luma is already Layer 1 in the matrix; this upgrade is what would fill the rest). The "…" description and the blur / checkmark trigger are recorded separately under [Link Autofill Polish](#link-autofill-polish) and are not part of this spec.

### What this is not

This is not a new add-event path. [Add Event](app/(app)/add-event.tsx) already pastes a URL, calls `og-metadata` on blur, and saves `url` / `title` / `description` / `image_url`. Failures are best-effort and must stay that way — a dead preview must never block Save.

This is also not a license to scrape Ticketmaster (or anyone else) with a headless browser. Walled gardens go through their official APIs or they stay "URL stored, type the rest." The single exception is Resident Advisor (owner-approved 2026-09-01): RA's own no-auth GraphQL backend is reachable even though its HTML is walled — see layer 3.

### Problem

Onboarding says "Paste an event link and the details fill in automatically." That is only true for pages that serve `og:title` / `og:description` / `og:image` to a plain GET from a datacenter IP (blogs, many Eventbrite/Luma/Partiful pages, `example.com`). The links people actually paste — Ticketmaster, AXS, and similar — usually return a 403 or a challenge page. Even a successful OG fetch never sets date or time; those stay "today" / empty unless the user edits them.

So a Ticketmaster paste often lands as **Untitled event** on today, with the listing URL attached. The URL is worth keeping (Open link, SMS). The walkthrough oversells the rest.

### Proposed Solution

Keep the current paste → blur → preview → confirm → Save flow. Make the preview actually fill a calendar row for real event listings. Three layers, cheapest first:

1. **JSON-LD Event parse (open web).** In `og-metadata`, also read `application/ld+json` Event-family blocks and return date/time/location alongside the OG fields. Verified working on 27 providers (26 from the 2026-09-01 snapshot, plus Wygo on 2026-09-11), including Eventbrite, Meetup, Luma, Partiful, Wygo, Dice, Ticketweb, The Ticket Fairy, ShowClix, Prekindle, TickPick, Gametime, AllEvents, TicketLeap, Discotech, Tixel, TodayTix, and Live Nation — the full list with per-provider evidence is in the [matrix](docs/link-autofill-provider-matrix.md). Same edge function, no new vendors.

2. **Ticketmaster Discovery (official API).** TM blocks the HTML fetch (403), so parse `/event/{id}` from the URL and call Discovery → name, `localDate`, `localTime`, venue, image. Also covers livenation.com and admission.com (same inventory and ids). API key as a function secret.

3. **Resident Advisor GraphQL (owner-approved exception).** RA's HTML 403s, but `ra.co/graphql` — the no-auth, introspectable backend their own site and app use — answers from a datacenter IP (verified 2026-09-01). Parse the id from `ra.co/events/{id}`, single-event query, browser-like UA + `Origin`/`Referer`. Isolated provider module, fail-open: if RA ever locks it down, RA degrades to URL-stored and nothing else is affected. Not an official API — re-verified on the matrix cadence.

Everything else stays "URL stored, type the rest" (AXS, StubHub, Vivid, Posh, Tixr, Shotgun, Songkick, Fever dates, and the rest of the URL-only list in the matrix). SeatGeek is the next official-API candidate (Platform API, portal approval) if resale links ever matter. Artist/tour and multi-date pages must not silently pick a date — fall back to "URL stored, you pick the night."

Until a host is covered, the onboarding line stays softened to match reality: paste a link, confirm the title and date.

### Technical Notes

- `og-metadata` (`supabase/functions/og-metadata/index.ts`) stays JWT-gated, 5s / 1MB capped, fail-open. Extend the JSON body to `{ title, description, image_url, event_date, event_time, location }` — all nullable. JSON-LD lives in `<head>`, so the 1MB cap is safe even on multi-MB pages; fixtures prove it per provider.
- Parser rules, each pinned by a recorded HTML fixture per provider (the matrix's "What the parser must handle" is the authoritative list):
  - Match any Event-family `@type` (Event, MusicEvent, SportsEvent, BusinessEvent, TheaterEvent, Festival…), including arrays and `@graph`.
  - startDate flavors: offset with colon, offset without colon (`-0400` — ShowClix, TicketLeap), offset with fractional seconds (`2026-09-24T18:00:00.229-04:00` — Wygo), floating local (Ticketweb, TickPick — take the wall clock as-is), UTC `Z`/`+00:00` (convert via the device timezone — same-city assumption), UTC with the IANA tz in a separate field (Partiful `__NEXT_DATA__`), date-only (Prekindle — fill the date, leave time). Same "land on the day the user meant" rule as the web date inputs.
  - Per-provider quirk table, isolated per provider (e.g. Gametime's `startDate` is unmarked UTC; its `og:title` carries the local time).
  - Multi-date rule: `startDate` in the past or a long span (TodayTix's opening date, Airbnb slots, artist/tour pages, Wygo organizer/collection pages) → skip date/time.
  - Sanitize every extracted string (Events.com emitted the literal `"streetAddress": "undefined"`; Wygo hidden venues emit `"Register to See Address"` as Place name and street — drop that placeholder, keep city/region if present).
- Client: `fetchOgMetadata` in [app/(app)/add-event.tsx](app/(app)/add-event.tsx) fills empty fields only — never overwrites anything the user typed or changed. Edit Event refetches on a URL change with the same rules (decided 2026-09-01; the URL field became editable with KI-004).
- Location autofill requires [Location](#location) shipped first — the field must exist to be filled.
- Ticketmaster: API key as a function secret; parse `/event/{id}` only for the automatic path. No scraping/bypass dependency. RA: isolated module, no secret needed (no-auth endpoint), browser-like headers.
- Dedup is unchanged: the per-user pasted-URL check in Add Event. Better autofill makes collisions more likely and more correct.
- Tests: Jest the parser with one recorded fixture per Layer-1 matrix row (plus TM- and RA-shaped responses). Playwright: paste a fixture URL (mock `og-metadata`) and assert title + date + location fill; a failed preview still saves. Manual E-102 stays best-effort against live hosts.

### Acceptance Criteria

- [ ] JSON-LD providers fill title + date/time + location + image — fixtures green for every Layer-1 row in the matrix (including a Wygo `wygo.world/{slug}` event page)
- [ ] A Wygo hidden-address event does not write the literal "Register to See Address" into `location`
- [ ] A Ticketmaster `/event/{id}` link fills title, date/time, venue, and image via Discovery (also livenation.com and admission.com)
- [ ] An `ra.co/events/{id}` link fills via the GraphQL module; module failure degrades to URL-stored
- [ ] A blocked/failed preview still saves the URL; Save never waits on the fetch
- [ ] Multi-date pages (tour, opening-date, bookable-slot) never invent a single night
- [ ] Fields the user edited are never overwritten
- [ ] Onboarding copy matches what we actually do
- [ ] Autofill is covered by Jest (per-provider parser fixtures) and Playwright (form wiring), not only E-102

### Open Questions

- None. (2026-09-01 research resolved the prior three: Eventbrite needs no API — its pages carry JSON-LD; Edit Event does refetch on URL change; location ships as its own feature first.)

---

## People List Scrolling

**Status:** Planned — polish, not a blocker. Adding people, circles, hide/unhide, and the account footer all work today. Related: [Circles UX](#circles-ux) (the circles product/UX pass — not this scroll rewrite).

### What this is not

This is not a missing People-screen capability and not a tester blocker. Do not treat it as a rewrite of My People, circles, or hide. The owner asked to record that the list *feel* is off so a later pass can fix the scroll, not invent new people features. A later pass on circles themselves lives under [Circles UX](#circles-ux).

### Problem

The People screen ([app/(app)/people.tsx](app/(app)/people.tsx)) does not scroll as one page. Circles live in a pinned block above a nested `FlatList` that only scrolls the people rows (Hidden is that list's footer). Header, count, circles, and the account footer stay put; only the middle pane moves.

That split is what feels wrong: the people list is a cramped inner scroller, not a document. A few circles shrink the people viewport; a long list means scrolling a hole in the middle of the screen while circles sit frozen above it. On web (`react-native-web`) a nested `FlatList` also picks up odd overscroll.

### Proposed Solution

Treat Circles, People, and Hidden as one scrollable document between the pinned chrome (Back / My People / Add, plus the count) and the pinned account footer (Your name / Sign out / Delete account). Pick the list primitive on the implementation pass — a page-level `ScrollView`, a `SectionList`, or a `FlatList` with Circles as the header are all fine if the result is one motion.

Do not change add/remove/hide semantics, the 50-person cap, or the empty state (already a non-scrolling centered block).

### Technical Notes

- Today's tree: pinned header + count → `circlesSection` `View` (maps circles + the new-circle input) → `peopleSection` (`flex: 1`) wrapping a `FlatList` of people, with Hidden as `ListFooterComponent` → pinned footer.
- Keep the header and account footer reachable without scrolling. Those are chrome, not list content.
- The new-circle name field currently sits in the pinned circles block. If the whole middle scrolls, decide whether that input travels with the Circles section or stays pinned — see Open Questions.
- `e2e/people.spec.ts`, `e2e/hide.spec.ts` (Hidden / Unhide scoping), and People visual snapshots will need a look if the layout changes. Selection-retry helpers in `e2e/helpers.ts` still apply.
- Native is the product; judge the feel on a phone-sized viewport, not desktop Chrome alone.

### Acceptance Criteria

- [ ] Circles, people, and hidden scroll together as one list — no inner pane that moves while circles stay frozen
- [ ] Header (Back / title / Add) and account footer stay on screen
- [ ] Existing people, circle, and hide/unhide actions still work; no data-model change
- [ ] Jest + e2e stay green; People visual snapshots updated only if the layout actually moves pixels

### Open Questions

- Should the "New circle name" input scroll away with Circles, or stay pinned under the header?
- Is the odd feel only the split scroll, or also row spacing / section weight? Owner flagged scrolling and "how the people list feels" — start with one document scroll; don't restyle rows unless that pass still feels off. Owner 2026-08-18 separately confirmed person rows are too tall ([KI-011](manual-tests/known_issues.md)); that is a density regression to fix on its own, not as part of the scroll rewrite.

---

## Contacts Permission Explainer

**Status:** Implemented (2026-08-12)

### Problem

On native, the contacts ask was a `showConfirm` dialog, and denying it skipped recovery (it opened the manual-add form). Neither explained the product reason, and first share didn't ask at all — empty Share bounced to People, which then required a second Add tap before the OS prompt.

### Solution (as shipped)

A real explainer screen, then the system prompt. New users see this on **first Share** (or opening People with an empty list) — not at sign-up, not in the walkthrough.

1. **Explainer:** “Events uses your contacts so you can pick who to text when you share.” Allow contacts access fires the OS prompt. Not now dismisses without calling the OS (so iOS hasn't used up its one ask).
2. **OS prompt:** Allow → contact picker. Don’t Allow → recovery.
3. **Recovery:** “Contacts are off,” same why, **Open Settings** as the primary action, “Add a number instead” as a quiet hatch. Returning from Settings with permission granted opens the picker. Manual add is an escape hatch, not a path we sell.

Already granted → picker, no explainer. Already denied and the OS will not ask again → recovery. Android `canAskAgain` after a deny still shows the explainer so Allow contacts access can fire the OS prompt one more time.

Web is unchanged (no contacts API → manual form). [Inline add-by-phone](#inline-add-by-phone-in-share-sheet) on the share sheet is a separate planned convenience — first share already works without it.

### Technical Notes

- [`lib/contacts.ts`](lib/contacts.ts): `getContactsPermission()` returns `{ status, canAskAgain }`. `getContactsWithPhones` never calls `requestPermissionsAsync` — the explainer's Allow contacts access is the only request site.
- Flow owner: [`components/ContactsPermissionFlow.tsx`](components/ContactsPermissionFlow.tsx), used by Share and People. AppState `active` while recovery is showing re-checks permission.
- [`app.config.js`](app.config.js) `NSContactsUsageDescription` matches the explainer why (ships in the next native binary).
- Jest: [`__tests__/components/ContactsPermissionFlow.test.tsx`](__tests__/components/ContactsPermissionFlow.test.tsx). Playwright is web-only; native acceptance is N-002.

### Acceptance Criteria

- [x] First Share (empty people) or People (empty list) shows the explainer before the OS prompt, never the OS prompt cold
- [x] Denying lands on the recovery screen with Settings first and a quiet add-a-number hatch
- [x] Granting later via Settings makes the picker work on return
- [x] Web behavior unchanged
- [x] Not now does not burn the iOS one-shot
- [x] Fetching contacts never requests permission on its own

### Open Questions

- None on the original spec. Follow-up shipped 2026-09-01: the opaque Continue became Allow contacts access ([Permission Explainer Clarity](#permission-explainer-clarity)); the Android sheet look is [Android Sheet Presentation](#android-sheet-presentation).

---

## Themeable Icons (Emoji Audit)

**Status:** Implemented

### Problem

The People screen's empty state shows a raw `👥` emoji ([app/(app)/people.tsx](app/(app)/people.tsx), `emptyIcon`). Emoji render in the OS emoji font — blue on iOS and most web browsers — and cannot be tinted, so the glyph sits entirely outside the role-token palettes (`constants/Colors.ts`). The design language spends color deliberately; an unthemeable blue blob in the middle of Paper/Evening breaks it.

### Proposed Solution

Replace emoji glyphs with vector icons tinted by theme role tokens (e.g. `textTertiary` for empty-state art). `@expo/vector-icons` already ships with the `expo` package — no new dependency. Grep for remaining emoji in `app/` and `components/` at implementation time; the People empty state is the only known instance.

**As shipped (2026-08-10):** the empty state renders Ionicons `people-outline` at 52px in `textTertiary`, wrapped in a decorative View hidden from accessibility. The audit confirmed 👥 was the only emoji in the UI source (the `✓` checkmarks are U+2713 text dingbats, already tinted via role tokens — not emoji). `@expo/vector-icons` is now a declared dependency (`^15.0.3`), and `scripts/check-conventions.mjs` rule 4 bans Unicode Extended_Pictographic characters in `app/`/`components/`/`hooks/`/`lib/` so the audit can't regress.

### Acceptance Criteria

- [x] No UI element renders color outside the role-token system in either theme
- [x] Empty-state icon reads correctly in both Paper and Evening
- [x] Pixel-diff baselines regenerated — vacuous: no baseline contained the emoji, so nothing drifted (verified by running `e2e/visual.spec.ts`). A People empty-state baseline was considered and skipped: the shared e2e accounts always have people (share/hide specs upsert "E2E Account B" and never remove it), so the empty state isn't deterministically reachable. The conventions rule above is the permanent guard instead.

### Open Questions

- None

---

## Delete Account

**Status:** Implemented (2026-08-09). Was **launch-blocking**: Apple App Review Guideline 5.1.1(v) requires in-app account deletion for any app with account creation, and Play requires a deletion path plus a matching data-deletion declaration. TestFlight internal won't check it; everything past internal testing will. The Play data-deletion declaration still needs to be made to match at listing time.

### Problem

There is no way to delete an account. Phone-number identity makes the data unambiguously personal, and both stores require a self-serve deletion path anyway. Deletion should be easy and trivial: one button, one honest confirm, done.

### Proposed Solution

"Delete account" at the bottom of the People screen, below Sign out, in destructive red (per the design language). A single `showConfirm` with honest copy ("This deletes your calendar, your people, and your sign-in. Events you already shared stay on the calendars of the people you sent them to."). On confirm, call a new `delete_my_account()` RPC; `SessionContext` routes to the sign-in screen on the auth state change, as with sign-out.

### Technical Notes

- **One schema fix is required first.** `events.created_by_user_id` is currently `NOT NULL REFERENCES users(id) ON DELETE CASCADE` ([supabase/migrations/20240216000001_schema.sql](supabase/migrations/20240216000001_schema.sql)). A naive account deletion would cascade into `events` and delete snapshots the user created — which cascades further into *other people's* `user_events` copies, stripping events off their calendars and breaking the forwarding model ("removing your copy never affects anyone else's calendar"). Fix: make the column nullable and re-add the FK `ON DELETE SET NULL`. The architecture doc already calls this column informational-only, and `cleanup-events` reclaims snapshots with zero owners, so nothing leaks. Update `lib/types.ts` (`created_by_user_id: string | null`).
- New `delete_my_account()` `SECURITY DEFINER` function: `DELETE FROM auth.users WHERE id = auth.uid()`; revoke from `anon`, grant to `authenticated`. Client-side deletion of auth users isn't possible with the anon key — the RPC is the whole reason this function exists.
- After the auth row goes, existing cascades do the right thing: `public.users`, `my_people` (owned), `circles`, `hidden_people`, `user_events` copies, `event_shares` records, and the push token all die. Other users' `my_people` rows pointing at the deleted account get `user_id` SET NULL — the person reverts to a pending phone-number contact, which is coherent: the number is a non-user again, future shares to it get the non-app SMS, and re-signup triggers pending-share delivery.
- Add SQL tests in `supabase/tests/`: A shares to B, A deletes account → B keeps their copy and calendar attribution disappears cleanly; A's own data is gone; a snapshot with remaining owners survives with `created_by_user_id` NULL.
- The privacy policy currently routes deletion requests to the store-listing contact — update `public/privacy.html` to describe in-app deletion when this ships, and make the Play data-deletion declaration match.

### Acceptance Criteria

- [x] "Delete account" exists at the People screen footer, destructive-styled, behind one confirm dialog
- [x] Deleting removes the account's own data (calendar, people, circles, sign-in) and lands on the sign-in screen
- [x] Events the deleted user shared remain on recipients' calendars
- [x] Re-signing up with the same phone number starts a clean account and receives any pending shares — **owner 2026-08-18: this last clause is the surprise.** Friends' previously shared events come back ([KI-007](manual-tests/known_issues.md)); self-created copies do not. Not a tester blocker.
- [x] SQL tests cover the forwarding-preservation case

### Open Questions

- Immediate deletion, no grace period — the confirm dialog is the grace period.
- Should a returning phone get pending-share delivery (today) or a truly empty calendar (owner expectation on 2026-08-18 smoke)? See [KI-007](manual-tests/known_issues.md).

---

## Web Support

**Status:** Implemented — **demoted 2026-08-09.** The web build is now a dev/staging/testing surface only, not somewhere we direct users (see `docs/distribution-strategy.md`). Notification SMS no longer links it; the native app is the product. Everything below is the historical record of the web rollout.

### Problem

The app already runs in the browser (`npx expo start --web`) — the entire manual regression suite runs against the web build — but it used to be only a local dev server, and two gaps blocked real web usage: there is no contacts API on the web (so My People can't be populated), and the date/time pickers don't open (`@react-native-community/datetimepicker` is native-only).

### Solution (shipped 2026-08-08)

Live at **https://shared-events.pages.dev**. Web and native share the same Expo codebase; web users get SMS (never browser push). Items 1–6 from the rollout below are all done.

- **Manual add person** (`app/(app)/people.tsx`): an "Add manually" form (name + phone) — on web it's the primary add path (no contacts API in the browser); on native it's offered alongside contacts. Numbers are normalized to E.164 with `libphonenumber-js` and upserted into `my_people` via the same path contacts import uses, so `user_id` resolution and pending-share delivery work unchanged.
- **Web date/time** (`components/WebDateTimeInputs.tsx`, used by `add-event.tsx` / `edit-event.tsx`): HTML `date`/`time` inputs render when `Platform.OS === 'web'`. Dates are built as local dates (no UTC day-shift); clearing the time input unsets the time.
- **Browser chrome follows the theme** (`lib/applyWebBrowserChrome.ts`, `app/+html.tsx`): react-native-web's `StatusBar` is a no-op, so iOS Safari's status bar / Dynamic Island tint used to stay white in Evening. On theme change we sync `theme-color`, `color-scheme`, and `html`/`body` background to the active palette.
- **`WEB_APP_URL`** (`supabase/functions/send-notification/index.ts`): function secret. Non-app-user SMS links the website ("See it on the web", preferred over store links); app-user SMS uses a single universal `https` event link (`WEB_APP_URL/event/[id]`) instead of the `events-app://` custom scheme. Falls back to store links / the deep link when unset. Currently set to `https://shared-events.pages.dev`.
- **Hosting: Cloudflare Pages** via Wrangler direct-upload — `wrangler.toml` (project name `shared-events`), `npm run deploy:web`, `public/_redirects` SPA fallback. See AGENTS.md → Deploying the web app.
- **Why `shared-events`, not `events-app`:** Cloudflare Pages `*.pages.dev` subdomains are **globally unique**. The bare name `events-app` was already taken by another Cloudflare account, so the first deploy landed on a suffixed hostname (`events-app-lzv.pages.dev`). The project was then renamed to `shared-events`, which claimed the clean `https://shared-events.pages.dev` URL. Do **not** try to recreate or rename back to `events-app` — that name is unavailable. Keep `wrangler.toml` `name = "shared-events"` and `WEB_APP_URL` in sync with whatever hostname is live.

### Philosophy

A web-first beta is attractive: nobody has to install anything, and notifications arrive by SMS — which the backend already does. Web users never register an Expo push token, and `send-notification` sends app users an SMS regardless of whether they have a push token, so "website + SMS" is the de facto behavior once Twilio function secrets are configured. The web app never requests browser notification permission.

### Proposed Solution

1. **Manual add person.** An "Add manually" form (name + phone number) alongside "Add from Contacts" on the People screen. Normalize to E.164 with `libphonenumber-js` and upsert into `my_people` — the same code path contacts import already uses, so `user_id` resolution and pending-share delivery work unchanged.
2. **Web date/time input.** Fall back to HTML `date`/`time` inputs (or a simple custom picker) when `Platform.OS === 'web'`.
3. **Deploy the web build.** `npx expo export --platform web` produces a static bundle suitable for any static host (Vercel/Netlify/Cloudflare Pages). The bundle uses the public anon key — safe to ship because all data access goes through RLS. Auth (SMS OTP) already works on web.
4. **SMS links for a web beta.** Non-app-user SMS is currently gated on App Store / Play Store URLs; for a web beta the message should link the website instead (small `send-notification` change: accept a `WEB_APP_URL` secret and prefer it over store links).
5. **Universal https links in SMS.** App-user SMS currently appends a custom-scheme deep link (`events-app://event/[eventId]`), which SMS clients never linkify — it arrives as plain, untappable text — and which does nothing when the native app isn't installed. Once the web build lives at a stable URL, replace the deep link with a single https event link (`WEB_APP_URL/event/[eventId]`) that opens the event on web for anyone; hosting Apple's AASA and Android's assetlinks files on that domain upgrades the same link to open the native app directly when installed (universal links / App Links). Until then the custom scheme stays — it works on native installs, where the tappable notification path is push anyway.
6. **Turn on SMS sending.** `send-notification` needs its own Twilio function secrets (separate from the Supabase Auth SMS config): `TWILIO_ACCOUNT_SID` + `TWILIO_AUTH_TOKEN` + a sender. A Messaging Service sender is supported (`TWILIO_MESSAGING_SERVICE_SID`, preferred — built-in STOP opt-out handling) with `TWILIO_PHONE_NUMBER` as fallback.

### Rollout order (web beta)

1. Manual add person + web date/time input (items 1–2)
2. Set the Twilio function secrets (item 6), then verify one real SMS end-to-end against a real phone number (share an event to it from a test account; test OTP numbers never trigger real sends)
3. Deploy the static web build at a stable URL (item 3), set `WEB_APP_URL` (item 4), and switch app-user SMS to universal https links (item 5)
4. [Sign Out](#sign-out) and general polish

### Technical Notes

- Web gaps found during 2026-08-07 live regression: contacts permission flow is a dead end on web (explainer dialog only); date picker silently doesn't open; fixed already: Alert dialogs and edge-function CORS headers
- `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY` are bundled into the static build at export time
- The forwarded-copy model means a recipient who later installs the native app sees the same calendar — web and native are interchangeable frontends over the same account
- Status as of 2026-08-07: all three Twilio function secrets are set (`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_MESSAGING_SERVICE_SID`) and a real SMS was verified end-to-end (E-107: `send-notification` returned `{"sent":0,"sms":1}`; Twilio's message log confirms delivery from the Messaging Service pool number). Non-app-user SMS remains gated on a store URL until item 4 lands — a temporary `IOS_APP_STORE_URL=https://example.com/events` placeholder secret is set; remove it when `WEB_APP_URL` exists
- Test accounts use reserved 555 numbers: A is `+15555550100`, B is `+15555550103` (moved off the real-format `+16462655565`). Sharing to test accounts never sends real SMS (`send-notification` skips NANP area-code 555). Auth OTP on a number in `sms_test_otp` returns `message_id: test-otp` and does not call Twilio.

### Acceptance Criteria

- [x] A person can be added on web with name + phone number (E.164), and sharing to them works end-to-end
- [x] Event date/time can be chosen on web
- [x] A production web build is deployed at a stable URL and sign-in via SMS OTP works there (`https://shared-events.pages.dev`)
- [x] `TWILIO_AUTH_TOKEN` function secret is set and a real SMS is received end-to-end (event title, date/time, event URL, STOP footer) — verified 2026-08-07 (E-107)
- [x] Sharing to a non-user sends an SMS containing the website URL (`WEB_APP_URL=https://shared-events.pages.dev`)

### Open Questions / follow-ups

- ~~Hosting provider~~ → Cloudflare Pages at **https://shared-events.pages.dev** (see "Why `shared-events`" above — `events-app.pages.dev` was globally taken)
- Custom domain when purchased: add in Pages dashboard, then update `WEB_APP_URL`
- ~~Remove the placeholder `IOS_APP_STORE_URL` secret~~ — done 2026-08-09 (the whole store-URL concept left with the SMS links)
- **Considered and rejected (2026-08-09), recorded so they aren't resurrected blindly:**
  - *Contact Picker API* (browser contact picking on Chrome/Android): web-only, and the web build is no longer a user surface
  - *Universal links / App Links + AASA/assetlinks hosting as a web-beta SMS path*: rejected as an acquisition channel into the web build (2026-08-09). The launch-time version is [SMS Links at Launch](#sms-links-at-launch) — event deep link for app users only, store link for non-users, never the web app. A2P campaign description must mention both link types **before** that ships — registered content must match what we actually send, and our own domain in cold texts is the top carrier spam-filter trigger, now risking campaign suspension rather than per-message blocks (noted 2026-08-19, after the 10DLC registration)
  - *PWA install prompts*: installing the PWA unlocks no contacts capability on any platform, so it can't honestly be pitched as fixing the add-people problem
  - *Shareable event invite links*: duplicates the group-chat behavior the app replaces with extra steps; not a contacts bootstrap worth building
  - *Bulk paste of contact lists*: target users don't maintain such lists
- [Sign Out](#sign-out) — implemented separately

---

## Creator-Linked Events (Edits Propagate)

**Status:** Considering (2026-08-13) — we don't know if we want this. The current forwarding model is intentional and accepted; this entry exists only so the idea isn't lost. It is not roadmap and not a commitment.

### What this would be

Today, sharing is forwarding (see [Forwarding Shares](#forwarding-shares)): every recipient gets their own independent copy, and nobody's edit ever reaches anyone else's calendar. The idea: an event stays tied to its creator, so when the creator edits the time, title, or any other detail, the update propagates to everyone who received a copy.

### Why it might be wanted

- Fixing a detail after sharing leaves every recipient with the stale version. Today the only repair paths are re-sharing (which delivers a second, divergent copy) or telling people out of band.
- It matches the hosted-event mental model (Partiful, Facebook events) some users will bring: "it's Sarah's event, and Sarah updated it."

### Why it's questionable

- It cuts against the model's load-bearing properties: "a share is a completed action" and "your data is your data — nobody else can change it." Forwarding is precisely what makes edit-cascades impossible (one person's edit can never rewrite a hundred calendars) and removal purely personal.
- It introduces the first cross-user write path: someone else's edit would re-point or rewrite your `user_events` row. Today that is impossible by construction (RLS + immutable snapshots + fork-on-edit).
- The conflict question has no good answer: a recipient can edit their own copy — when the creator's edit then propagates, whose version wins? Overwriting the recipient's edit violates "your calendar is yours"; skipping their copy makes propagation patchy and unpredictable.
- Notification questions: a creator edit is person-triggered, so notifying recipients would fit the notification rule — but every edit becoming a message to every recipient is a volume problem the forwarding model never has.

### Decision

Superseded 2026-08-24 — [Per-User Events (Copy + Follow)](#per-user-events-copy--follow) shipped and delivers the wanted half (a time fix reaches the people you told) without the hosted-event model: everyone has their own row, copies follow the sender until someone edits locally, remove stays personal, and "whose version wins" is the person who hit Save. Hosted events stay unbuilt; this entry stays as the thing we are *not* building unless we change our minds about hosting.

---

## Per-User Events (Copy + Follow)

**Status:** Implemented 2026-08-24 per [docs/per-user-events-copy-follow-spec.md](docs/per-user-events-copy-follow-spec.md) (owner-approved 2026-08-21). What follows is the original direction from the design conversation, preserved for context — the spec and `docs/events-technical-architecture.md` are the source of truth for the shipped behavior, and `docs/archive/forwarding-model.md` describes the model it replaced (rollback reference).

### Confirm the WHY with the owner first (gate, 2026-08-13)

The question "does this rewrite actually make sense?" is deliberately left **unanswered** — the owner wants to be asked before anyone builds this. Before any design pass, spec, or migration, the agent picking this up must put that question to the owner and walk the trade-off:

- **For:** deletes the B-1 bug class (multi-call client-side saves), [KI-002](manual-tests/known_issues.md), the disappearing "From X" attribution, and the re-share double-copy. Storage finally matches the product story ("your calendar is yours; a share is a send"). Edit becomes a one-row UPDATE of your own row.
- **Against:** the largest change in the project — schema replacement, backfill from a lossy fork graph, cutover, test rewrites. And it ships a product change (edits propagate to followers) inside what looks like a storage refactor. The interim B-1 fixes (below) may also make day-to-day pain low enough that the rewrite can wait — or be descoped entirely.

Work starts only after the owner confirms why we are doing this. An agent that skips that conversation is doing it wrong, however good the write-up below looks.

**Answered (2026-08-21):** the owner confirmed both halves of the why — the storage rewrite (engineering) and edits-propagate-to-followers (product) are both wanted, and wanted now. The design pass is unblocked; implementation still waits on that pass producing a real spec (schema, backfill SQL, cutover order, tests). The owner also required that the current behavior be documented well enough to re-implement if the rewrite goes wrong — see the "Extensive rollback plan" cutover bullet below.

### Owner decisions (2026-08-21)

- **No edit-triggered notifications in v1.** Edits cascade silently — no push, no SMS, at no depth of the follow tree. Rationale: the person editing doesn't realize hitting Save would notify anyone; the app is mostly a one-time send (usually with a link attached) after which people reach out to confirm details person-to-person; date/time aren't essential enough to interrupt anyone over. Adding date/time pings later is deliberately left open as a separate future decision — not designed here.
- **Following ends on any save.** The simple rule: edit anything — even a typo fix — and your copy stops following. No field-level following.
- **Two senders = two entries.** Receiving the same listing from two different people puts two rows on your calendar, each following its own sender. No cross-sender dedup on receive.
- **Extensive rollback plan is part of the implementation.** Not a follow-up: the spec must include the archive + restore point + data rollback path required below, and implementation does not start without it.

### Why this is on the roadmap — the B-1 postmortem (2026-08-13)

This entry stopped being theoretical on 2026-08-13, when the release review ([manual-tests/manual_test_report_2026-08-13-release.md](manual-tests/manual_test_report_2026-08-13-release.md)) returned DON'T SHIP on B-1: edit Save was aborted client-side at the 2s *read* budget, the user got an `AbortError` stack dump, and the old title persisted even though the server may have committed.

The five-call save (`find_or_create_event` → re-point `user_events` → on unique conflict, merge shares → delete the old row) exists only because events are global immutable blobs and calendars are pointers. It dates to the initial commit (2026-02-16 — the `2024…` migration timestamps are a scaffolding year-typo, not inherited legacy) and was **not a mistake when written**: under the original share-by-reference model, many calendars pointed at ONE row, and immutability was the only thing stopping a sharer's edit from rewriting strangers' calendars. The forwarding rewrite (2026-08-07) gave every recipient their own copy and removed that justification — but nobody revisited the foundation. Share got a server-side transaction RPC (`share_event`) on 2026-08-07; edit never did. That asymmetry is B-1's real parent, and it is why the durable fix belongs at the data-model level, not in another timeout tweak.

### Interim B-1 fix (ships first, on the current model)

Decided 2026-08-13: B-1 is a release blocker and cannot wait for this rewrite, so the current model gets the cheap, model-independent fixes: split `lib/timeoutSignal.ts` into `withFetchTimeout` / `withWriteTimeout` (no defaults, so the wrong budget cannot be typed), friendly write failures (`showAlert` + reconcile-read, never a stack dump), reads that fail fast without blanking the screen, a latency e2e spec (a delayed `find_or_create_event` must still save), and conventions rules so the patterns cannot regress. Every one of those layers survives this rewrite unchanged — none of it is throwaway.

**Considered and rejected:** an interim `edit_event` SECURITY DEFINER RPC wrapping the five-call fork sequence in one server transaction. It would be throwaway work the day this rewrite lands. Do not build it while this feature is live on the roadmap; if this feature is descoped, build that RPC instead — the B-1 class is not acceptable as a permanent resident.

### What this is not

- A tester blocker. The core loop is shipped. Invite testers on the current model.
- A new Share button. Re-share is the Share control that already sits on an event you received.
- Partiful-style hosted events. That idea lives under [Creator-Linked Events](#creator-linked-events-edits-propagate) and is Considering / maybe never.
- A license to start coding or run a migration from this write-up.

### Problem

The product is a heads-up: you tell people about a listing (or a park hang), they keep it on their calendar, taking it off yours never takes it off theirs. That is already how we talk about [Forwarding Shares](#forwarding-shares).

The storage does not match. Events are three tables doing git for a calendar:

| Table | What it actually is |
|-------|---------------------|
| `events` | A global, frozen blob. Same title+date+time+url = one row for the whole world. Never updated. |
| `user_events` | Your pointer at that blob. Your calendar is a list of pointers. |
| `event_shares` | A log of who you told — except the calendar also uses it to reconstruct “From X” and hide, because the copy never recorded who sent it. |

Those three fight, so we piled on compensations: fork-on-edit (new blob, move *your* pointer, everyone else stays on the old one), a client-side merge when pointers collide, orphan-snapshot GC (`cleanup-events`), `find_or_create_event`, and `SECURITY DEFINER` RPCs that rebuild “your calendar” by joining other people’s rows. Symptoms already in the wild: [KI-002](manual-tests/known_issues.md) (dedup drops description/image), “From X” can vanish after the sender edits, re-sharing after an edit can plant a second copy.

We do not want event history. The blob+pointer split is not buying us a feature; it is there because the blob is global.

### Why change (later)

Same screens. Storage matches the story we already tell: your calendar is yours; a share is a send; if you got the time wrong, the people you told — and people still following them — see the right time. Simpler backend, a few behavior fixes, one small product change (follow until local edit). Testers on today’s build will barely notice the difference after a future ship.

### Proposed direction (draft)

Keep `users`, `my_people`, circles, `hidden_people`. Replace the three event tables with two:

- **`events`**: a row on **your** calendar. The listing fields, plus `from_event_id` (the sender’s row this was copied from; `NULL` if you created it), `from_person_id` (so the UI can say “From Bob”), and `frozen` (you edited this yourself; stop following `from_event_id`).
- **`sends`**: who you told. Share-sheet ✓ Shared, the “Shared with” list, and the pending queue for people with no account yet.

Incoming and outgoing are opposite arrows. `from_event_id` is where it came from. `sends` is who you sent it to. Putting both on the event row is what makes this feel like mush.

**Create:** insert your row; `from_event_id` empty.

**Share (including today’s re-share):** copy **your** current row onto their calendar with `from_event_id = your row`, and write a send-log line. Sarah sends to Bob; Bob has his own row, From Sarah. Bob taps Share, picks Carol; Carol gets a copy of **Bob’s** row, From Bob. If they don’t have an account, only the send-log line exists until they sign up — then we copy from your row as it is *now*.

**Follow until local edit:** Save updates your row and sets `frozen` — any save ends following, even a typo fix (owner decision, 2026-08-21). Then update every row that still points at you and isn’t frozen. Those updates walk the same way to *their* followers. Sarah hits Save → Bob still following Sarah → Bob’s row updates → Carol still following Bob → Carol’s row updates. Bob hits Save → he stops following Sarah, and Carol (still following him) gets *his* version. Carol hits Save → she stops following Bob.

That cascade is the rule applied twice, not a hosted object. Sarah never “messages” Carol. Carol is still looking at the concert Bob sent her. The time field changing is the listing getting corrected.

**Remove / delete account:** delete your row. Followers already have the fields on their own rows, so they keep the event; `from_event_id` goes dangling and they no longer receive updates. Same personal-remove rule as today. This is why share must **copy** at send time, not grant access to your row — access is the old pointer model forwarding was written to kill.

**Notifications (owner decision, 2026-08-21):** edits propagate **silently** — no push, no SMS, at no depth of the follow tree. The person editing may not realize a save would notify anyone, and the app is a one-time send after which people confirm details person-to-person. Followers simply see the corrected listing the next time they open the app. Adding date/time pings later stays open as a separate future decision.

**Dedup:** drop the global unique index on `(url, title, date, time)`. Two people adding “Lunch” at the same slot are two heads-ups, not one shared blob (KI-002 goes away). Receiving the same listing from two different people creates **two rows**, each following its own sender (owner decision, 2026-08-21) — no cross-sender dedup on receive. Whether a per-user “already have this listing” check still applies on the *create* path is a design-pass detail.

### Follow propagation is ONE server call, not a client loop

Design answer to "how does the follow cascade avoid N database calls" (2026-08-13): the client makes a single call — a SECURITY DEFINER RPC (e.g. `save_event`). Inside **one transaction** the function:

1. UPDATEs the caller's own row with the new field values and marks it `frozen` (an edit ends following);
2. propagates with a set-based recursive UPDATE (`WITH RECURSIVE` over `from_event_id`, restricted to non-`frozen` rows, carrying a visited-id set — which also answers the cycles open question by construction: a row is never updated twice, so A↔B loops terminate);
3. commits — the whole follow tree updates or nothing does. There is no partial-propagation state.

It must be SECURITY DEFINER because the cascade writes *other people's* rows — impossible under RLS from the client. The function verifies `auth.uid()` owns the source row, then runs the tree update with definer rights. No notifications fire on edit at all (owner decision, 2026-08-21): data walks the tree, and every follower is pull-only — there is no ping path to scope.

The client write is a set-to-value update of one row, so it is naturally idempotent — silent retry + reconcile-read on timeout are safe with no idempotency key. That is what removes the B-1 failure mode by construction rather than by budget tuning.

### User-visible vs not

Calendar, share sheet, hide, remove, SMS, display names stay. No new onboarding.

| Situation | Today | After a future ship of this |
|-----------|--------|------------------------------|
| You fix the time after sending | They keep 7pm (you forked) | People still following you get 8pm; that walks the follow tree |
| You edit after sending | No ping | Still no ping — followers silently see the new version next time they open the app |
| You edit, then they open the event | “From you” can vanish | Attribution stays |
| Re-share after you edited | Can plant a second copy | Same event; ✓ Shared for people you already sent it to |
| Two people add “Lunch” at the same slot | One can steal the other’s description | Two independent rows |

### Making it work — the cutover is part of the feature

This is not “build the new tables and start fresh.” Existing calendars (staging, tester data, later production) must survive. The feature is the target shape **plus** backfill **plus** cutover **plus** verification. None of that is designed yet; it still has to be in scope so nobody ships an empty new schema.

A later design pass, then a later implementation, has to cover:

- **Backfill.** Every `user_events` + snapshot join becomes a real per-user `events` row (copy title, url, date, time, description, image onto that owner). No empty new table.
- **Sends + follow pointers.** Each `event_shares` row becomes a `sends` line on the *sender’s* new row, and (when the recipient already has a copy) `from_event_id` / `from_person_id` on the recipient’s row. Pending contacts (no account) stay send-log-only until signup.
- **Forks already in the wild.** If the sender already forked, recipients still pointing at the old blob are *not* following the sender’s current row. The migration must decide frozen vs dangling `from_event_id` vs “best-effort relink.” Today’s graph is already lossy after edits; the backfill will be too. That’s a design problem, not a surprise at ship time.
- **Cutover.** One migration when this ships: rewrite `share_event`, `get_calendar_events`, pending delivery, RLS; delete `find_or_create_event`, the global unique index, the client-side edit merge, and orphan-snapshot GC. Client and backend move together. No long dual-write. Architecture docs / agent context update in the same change — they stay the source of truth for **shipped** behavior until then.
- **Extensive rollback plan (owner requirement, 2026-08-21 — part of the implementation, not a follow-up).** The current behavior works and must stay re-implementable if the rewrite goes wrong. The spec's rollback section must include, at minimum: (1) a named restore point — tag the last forwarding-model commit (`forwarding-model-final`) before the cutover lands, so the old behavior (`docs/events-technical-architecture.md`, agent context, migrations, `supabase/tests/forwarding_semantics.sql`, client) is one findable point; (2) an archived plain-language description of the old model's rules (share = copy at send time, edits never propagate, remove is personal, global dedup, attribution reconstructed from the share log) *including the bugs it carried* (B-1 class, KI-002), so a future revert knows both the behavior and its price; (3) old tables renamed, not dropped, for a defined soak window after cutover; (4) a database snapshot immediately before the migration runs; (5) the backfill rehearsed against a copy of real data before the real run; (6) a written revert procedure (code revert + how data flows back) executed at least once on staging before any production cutover; (7) post-cutover verification queries (row counts, spot-check shared events on both calendars) with explicit go/no-go criteria for keeping the new model. Code rollback is a git revert; data rollback is the one-way door — this plan is what keeps the door open.
- **Verify.** Rewrite [`supabase/tests/forwarding_semantics.sql`](supabase/tests/forwarding_semantics.sql) and the Jest/e2e paths that assume snapshot ids / `userEventId`. Manual pass: existing shared events still on both calendars, ✓ Shared intact, hide/remove/delete-account still personal. Old events keep their details; they do not get a silent rewrite of history beyond stamping follow/send as best we can.

### Acceptance Criteria

- [ ] Do not implement from this section. A dedicated design pass must close the open questions and produce a real spec (schema, backfill SQL, cutover order, tests) before any migration is written.
- [ ] The spec includes the extensive rollback plan above; implementation does not start without it.
- [ ] When that spec exists, the implementation includes data migration as above — not a follow-up someone will remember later.
- [ ] v1 ships no edit-triggered notifications (push or SMS) — edits propagate silently.

### Open Questions

Answered by the owner (2026-08-21), no longer open: whether the rewrite makes sense (yes — see the gate above); what ends following (any save); two senders delivering the same listing (two rows, each following its own sender); edit-triggered notifications (none in v1 — silent cascade; future pings are a separate decision); rollback scope (extensive plan required as part of implementation — see the cutover bullets).

Remaining design work. An agent that starts coding from this list is doing it wrong.

- Exact new schema and RLS.
- Exact backfill SQL: how to pick `from_event_id` when several people shared the same snapshot; what to do when the sender’s pointer already moved (fork).
- Cycles (A and B share the same listing to each other) — termination is answered by construction (visited set, above); the design pass confirms the user-visible result reads sensibly.
- Hide + a correction walking in through someone else (proposed default: hide filters shares *from* a person, not corrections arriving via someone you follow).
- Pending SMS users: answered in draft (their copy is stamped from the sender’s row as it is at sign-up, so pre-sign-up edits are simply included) — design pass confirms.
- The rollback plan's specifics: soak-window length, snapshot + revert procedure, go/no-go checks.
- What, if anything, remains of [Creator-Linked Events](#creator-linked-events-edits-propagate) after this.

---

## Branded OTP SMS

**Status:** Implemented (2026-08-17) — config, not code. Found in the 2026-08-15 owner device smoke (`manual-tests/manual_test_report_2026-08-15-device.md`). Shipped via Management API auth-config PATCH. Current template (updated 2026-09-05 for A2P sample-1 sync): `sms_template = "Shared Events: {{ .Code }} is your sign-in code. Reply STOP to opt out."` (~69 chars with a 6-digit code, single GSM-7 segment, names the registered brand, STOP on the OTP). No app code changes; no EAS rebuild.

### Problem

The sign-in verification SMS does not identify the app. A bare "123456 is your code"-style message reads like a wrong number on a phone full of texts, and first-time testers will not connect it to the app they just installed.

### Proposed Solution

Edit the phone-auth SMS template in the Supabase dashboard (Authentication → Sign In / Up → SMS template) or via the Management API auth-config PATCH so the message names the app, e.g. "Your Events code: 123456". No app code changes; no EAS rebuild. Keep it to one SMS segment and keep the code prominent — carrier filters and Twilio toll-free verification both care.

### Acceptance Criteria

- [x] A real sign-in SMS names Events and contains the code — owner confirmed on a real sign-in 2026-08-17
- [x] Test-OTP accounts (`+15555550100` / `+15555550103`) still verify — confirmed programmatically after the PATCH (they bypass the template)

---

## Share SMS Content & Formatting

**Status:** Implemented (2026-08-17) — server-side only (edge function; no app rebuild). Found in the 2026-08-15 owner device smoke.

### Problem

The share notification SMS read plainly and omitted the event description. Template at the time (`supabase/functions/send-notification/index.ts`): `{name} added you to {title} on {date}{time}` + the event URL when present, plus "Reply STOP to unsubscribe" on the non-app-user variant only.

### Solution (as shipped 2026-08-17)

Both variants (app user and non-app user) are now one identical message:

```
[Name] wants to go to "[Title]" with you
[Date], [Time]
[Description excerpt]
[Event URL]

Reply STOP to unsubscribe.
```

- **Framing:** "wants to go with you" replaces "added you to" (owner decision 2026-08-16: a share means "I want to go with you," not "this exists" — it echoes the walkthrough's "Found something you want to go to?"). No-title events fall back to `wants to go to an event with you`. Push titles take the same verb; push bodies use the comma separator.
- **STOP footer on every message** (previously non-app only): A2P best practice is opt-out instructions on every message, and Twilio intercepts STOP account-wide either way.
- **Description excerpt** when present: word-boundary truncated at 90 chars; titles at 80.
- **GSM-7 normalization** on title/description (curly quotes → straight, em/en dashes → `-`, `…` → `...`, `·` → `,`, newlines collapsed) so one non-GSM-7 character can't force UCS-2 encoding (70-char segments) and multiply per-message cost.
- Verified by a real share to the owner's number 2026-08-17 (`send-notification` returned `{"sent":1,"sms":1}`); owner approved the exact wording on the received text.

Standing constraints from `docs/distribution-strategy.md` (2026-08-09) held: the SMS carries the event's own URL but **no app/web links** — it is a pure notification, not an acquisition channel — and it must not read like spam to carrier filters. That no-app-link rule stands through internal testing; the launch pair is [SMS Links at Launch](#sms-links-at-launch).

### Acceptance Criteria

- [x] New template includes a short description excerpt when the event has one
- [x] Owner approves the exact wording on a real text before it ships — approved 2026-08-17
- [x] Any `send-notification` tests/SQL covering message shape are updated in the same change — vacuous: no automated test asserts on message shape; the docs (`events-technical-architecture.md`, `distribution-strategy.md`) and manual-test expectations (E-107, N-006) were updated in the same commit instead

---

## Screen Transition Polish (Android)

**Status:** Implemented 2026-09-01 — owner-verified on device and locked in: flash gone in both themes (Evening verified on build `14edebaf`), motion approved (build `73ffc739`: platform slide + `freezeOnBlur`). Root cause: React Navigation's default card/container background is white, and the moving card's edge exposes it during the slide (invisible against Paper's near-white, glaring against Evening) — the new-arch build (`78e23b64`) had already cleared Paper's artifact layer. Fix: navigator chrome derived from the palette (`lib/navigationTheme.ts` — `ThemeProvider` + themed `contentStyle` on all three Stack layouts, regression-tested per theme). A `fade_from_bottom` motion swap was owner-rejected on device ("feels worse"); the platform slide stays, and `freezeOnBlur` (covered screens stop re-rendering mid-transition) carries the frame-budget fix. If judder ever resurfaces, the next lever is screen-mount cost (the calendar is the prime suspect), not motion type. Found in the 2026-08-15 owner device smoke.

### Problem

On Android, swiping between screens shows a brief white bar on the right edge of the display and the motion reads as janky. Distinct from [KI-012](manual-tests/known_issues.md) (system Back / gesture-nav back sometimes does not navigate) — this item is the flash during a swipe that *does* change screens.

### Proposed Solution

Investigate on a development build before changing anything. Likely suspects: the stack card background not matching the theme background during the slide, or an old-architecture `react-native-screens` artifact (the app runs `newArchEnabled: false`; the new-arch migration may make this moot — see SETUP.md → Required for native builds). Reproduce in both Paper and Evening; a hard-coded light background would be invisible in Paper and glaring in Evening, which is itself diagnostic.

### Acceptance Criteria

- [x] No white flash at the screen edge during push/pop transitions on Android, in either theme — owner-verified 2026-09-01 (Paper on `78e23b64`, Evening on `14edebaf`, motion approved on `73ffc739`)

---

## New Architecture Migration (React Native)

**Status:** In progress — landed on `staging` and Android-verified 2026-09-01 (owner device smoke on preview build `78e23b64`: launches clean, pull-to-refresh fine, and the transition flash is gone). Remaining: iOS smoke on the next TestFlight build. Unblocked 2026-09-01: the `react-native-screens` crash that forced `newArchEnabled: false` (`ScreenStack.getChildDrawingOrder()` off-by-one, upstream #3096) was fixed in ≥4.17.1. Supersedes the re-enable note in SETUP.md → Required for native builds. Cleared the Paper half of [Screen Transition Polish (Android)](#screen-transition-polish-android); the Evening half was the unthemed navigator card, fixed there.

### Problem

The app runs React Native's frozen old renderer (`newArchEnabled: false` in `app.config.js`) because `react-native-screens ~4.16.0` (the SDK 54 default pin from `bundledNativeModules.json`) crashed instantly on Android new-arch builds — the calendar's pull-to-refresh plus view transitions triggers it. Old arch is deprecated upstream; fixes land only on the new one.

### Proposed Solution

Bump `react-native-screens` to `~4.23.0` — the highest release that still compiles on SDK 54 (4.24 renames an internal class expo-router imports; 4.25+ requires RN 0.82; per upstream #4099, which also credits 4.23.0 with fixing an iOS 26 touch-dispatch freeze) — with an `expo.install.exclude` entry in `package.json` so `expo install --check` keeps the override. Set `newArchEnabled: true`. The automated suite is blind to this flag (Jest is JS-only, Playwright is web-only — the original crash shipped from a full-suite-green commit, `d7f9433`): the gate is an EAS preview build → owner device smoke, with a development build as the crash-log fallback (SETUP.md → Getting crash logs without ADB). Builds are metered; batch verification. Re-check modal/back behavior against KI-009/KI-012 (Fabric replaces Paper's `RCTModalHostView`) and re-verify the white flash in both themes.

### Acceptance Criteria

- [x] Android new-arch preview build launches and passes an owner device smoke, including calendar pull-to-refresh (the original crash trigger) — owner-verified 2026-09-01 (EAS build `78e23b64`)
- [ ] iOS build smokes clean via TestFlight — open; gates on the next iOS build (builds are metered, none cut speculatively)
- [x] Screen Transition Polish re-verified on the new-arch build — 2026-09-01: flash gone in Paper, still present in Evening; traced to the unthemed navigator card and fixed under Screen Transition Polish (themed navigator)
- [x] SETUP.md "Required for native builds" table updated to reflect the re-enablement

---

## Manual Add Discoverability on Native

**Status:** Planned — acceptable for early testers as-is (owner ruling 2026-08-15: most users will use the contacts flow). Found in the 2026-08-15 owner device smoke; the owner could not find manual add at all until told the path.

### Problem

On native, the only route to the manual name+phone form is: contacts explainer → Allow contacts access → **Deny** the OS prompt → recovery screen → "Add a number instead" (`components/ContactsPermissionFlow.tsx`). Choosing "Not now" on the explainer dismisses the flow with no manual-add offer, and once contacts permission is granted the People screen's Add goes straight to the contacts picker — there is no way to add someone whose number you know but who isn't in your contacts.

### Proposed Solution

Offer the manual form from more than the denial recovery: a quiet entry on the native People screen and/or from the picker's empty/search-miss state, and reconsider what "Not now" should offer. Overlaps [Inline Add-by-Phone in Share Sheet](#inline-add-by-phone-in-share-sheet) — pick them up together so the entry points stay consistent. The web People screen already has the manual form; this is about native parity of *access*, not new capability.

### Acceptance Criteria

- [ ] A user who never grants contacts permission can still add a person without hunting through a denial flow
- [ ] Entry points match wherever the app offers contact import (People, share sheet)

---

## Touch Targets & Footer Safe Area (People Screen)

**Status:** Implemented (2026-08-15). Was the owner's main pre-tester item; the footer overlap was explicitly *not* a tester blocker (testers are expected to use gesture nav) but shipped in the same one-screen pass.

**As shipped:** the People screen gets real `minHeight: 44` targets on every bare-text action (header Back/Add, circle Edit/Delete, person Remove, hidden Unhide, modal Cancel/Save, retry banner) via a shared `textAction` style — rows were already ≥44 tall, so only the screen header grew — and the account footer now pads `4 + insets.bottom`. Owner 2026-08-18: person rows now feel too tall ([KI-011](manual-tests/known_issues.md)); a later agent should check whether this pass (or a later list `minHeight`) inflated them. Do not chase in an unrelated task. The broader 3-button nav overlap beyond this footer ([KI-005](manual-tests/known_issues.md) — People Delete account originally; Events calendar event list as of 2026-08-17) stayed open through a 2026-09-01 padding pass: every bottom edge that can reach the window bottom gained `insets.bottom` handling and `test:conventions` started requiring it wherever `insets.top` is spent, but owner smoke 2026-09-02 still sees people's names under the 3-button bar on My People (content-padding vs viewport-padding — see the KI). The audit pass over the same bare-text pattern elsewhere used zero-pixel-shift fixes so no `visual.spec.ts` baseline moved: calendar People button grew to 44 inside the 48px header row, event-detail Back/Retry and the add/edit-event Cancel/Save pairs got `hitSlop`, share-screen header actions got real `minHeight: 44` (unbaselined), and share-sheet chips grew to 44 with `Manage` on hitSlop. Caveat for the next agent: react-native-web only honors `hitSlop` for move/up boundary checks — the *initial* tap on web is still DOM-hit-tested, so hitSlop'd targets stay glyph-sized in the browser (a dev surface); on native they get the full expanded target. Verified by DOM measurement at 390×844 (every People/share action ≥44px, footer fully on screen) plus a full green e2e run with unchanged baselines.

### Problem

Two tap/edge hygiene defects on the People screen (`app/(app)/people.tsx`), both found in the 2026-08-15 owner device smoke:

- Text-only actions (person-row Remove, circle Edit/Delete, Hidden Unhide, header Back/Add) are tappable only on the glyph bounds — roughly 20px tall, under the 44pt convention in `.cursor/rules/project.mdc`. The owner found them hard to tap on a real phone.
- The fixed account footer has no bottom safe-area inset, so on devices with 3-button navigation (and on iOS with the home indicator) the system bar covers the Delete account button.

### Proposed Solution

One pass over the screen: real padding/min-height (≥44pt) on row and header text buttons (or `hitSlop` where layout must not shift), and `paddingBottom` from `useSafeAreaInsets()` on the footer. Then audit the same bare-text-button pattern on the other screens (share sheet, event detail, calendar header) — carefully: `e2e/visual.spec.ts` baselines cover some of those screens, so intentional pixel movement needs regenerated snapshots (`npx playwright test e2e/visual.spec.ts --update-snapshots`) reviewed like any other change.

### Acceptance Criteria

- [x] Every People-screen action has a ≥44pt effective touch target
- [ ] The footer actions clear the 3-button nav bar and the iOS home indicator — still open as [KI-005](manual-tests/known_issues.md) (People and Events; likely other screens)
- [x] Visual-diff baselines regenerated and reviewed if any snapshotted screen shifted — vacuous: no snapshotted screen shifted (the suite passed without regenerating)

---

## Notification Permission Explainer

**Status:** Implemented (2026-08-17) — upgrade, was never a blocker. Push registration, delivery, and tap-to-event already worked (N-005). Same “explain, then ask” idea as [Contacts Permission Explainer](#contacts-permission-explainer). Jest/e2e-covered; native device acceptance is N-010 on the next binary.

### Problem

On native, the first authenticated launch fired the OS notification prompt with no in-app reason (`registerForPushNotifications` in `app/_layout.tsx`). Contacts used to do the same; we replaced that with an explainer because the OS dialog does not carry our why. Notifications are worse: iOS has no usage-description equivalent, so the system copy is only “Allow Notifications.” A cold ask also burns iOS’s one-shot if the user taps Don’t Allow before they know what the ping is for.

### Solution (as shipped)

A real explainer, then the system prompt — shown once, on the first authenticated launch, after the calendar settles.

1. **Explainer:** “Events notifies you when someone shares an event with you.” Turn on notifications fires the OS prompt. Not now dismisses without calling the OS (so iOS hasn’t used up its one ask) and is persisted (`notification_explainer_answered` in AsyncStorage) — the ask never reappears.
2. **OS prompt:** Allow → the Expo push token registers as before. Don’t Allow → nothing; no recovery screen — SMS still reaches them.
3. **Sequencing:** the explainer never stacks on the empty-calendar walkthrough. The calendar triggers the check only when the walkthrough isn’t taking over, so a brand-new user sees the walkthrough first and the explainer back on the calendar.

Already granted → the token registers on launch with no extra UI. Denied with no OS re-ask → nothing. Web unchanged (no browser prompt, no explainer).

Copy decision (2026-08-17): the spec’s draft ended “— never anything else”; the owner cut the tail as defensive and future-falsifiable. The statement names the only trigger without promising it forever.

### Technical Notes

- [`lib/pushNotifications.ts`](lib/pushNotifications.ts): `getNotificationPermission()` (`{ status, canAskAgain }`), `requestNotificationPermission()` (the explainer’s Turn on notifications is the only caller), `getExpoPushToken()` (never requests; web → null).
- Flow owner: [`components/NotificationPermissionGate.tsx`](components/NotificationPermissionGate.tsx), rendered by the calendar screen with a `checkKey` bumped after fetches that don’t yield to the walkthrough. UI: [`components/NotificationExplainer.tsx`](components/NotificationExplainer.tsx), cloned from the contacts explainer.
- [`app/_layout.tsx`](app/_layout.tsx) no longer calls `requestPermissionsAsync` — the launch effect only picks up the token when permission is already granted.
- Jest: [`__tests__/components/NotificationPermissionGate.test.tsx`](__tests__/components/NotificationPermissionGate.test.tsx) + sequencing assertions in [`__tests__/app/app/index.test.tsx`](__tests__/app/app/index.test.tsx). Web no-op pin: [`e2e/notification-explainer.spec.ts`](e2e/notification-explainer.spec.ts). Native acceptance: N-010.

### Acceptance Criteria

- [x] Native first ask shows an in-app explanation before the OS prompt, never the OS prompt cold (device confirmation: N-010)
- [x] Not now does not burn the iOS one-shot and does not reappear on every launch — persisted forever, no re-ask
- [x] Already granted still registers the push token with no extra UI
- [x] Web behavior unchanged (no browser permission prompt)
- [x] Copy states the only trigger: someone shared an event with you

### Open Questions

- None on the original spec (decided 2026-08-17: Not now persists forever with no later re-ask; no post-deny recovery screen — SMS covers it). Follow-up shipped 2026-09-01: the opaque Continue became Turn on notifications ([Permission Explainer Clarity](#permission-explainer-clarity)); the Android sheet look is [Android Sheet Presentation](#android-sheet-presentation).

---

## Explain Before Share (No Unshare)

**Status:** Implemented (2026-08-17) — copy / first-share education. Recorded 2026-08-16 from internal testing. No-unshare is already how sharing works ([Forwarding Shares](#forwarding-shares)).

### Problem

Sharing is like sending a text: once you’ve shared it, they know about the event, and you can’t take it back. The product enforces that (`✓ Shared`, additive-only, no unshare) but did not say so **before** the first send — the one-liner appeared only after someone was already marked ✓ Shared, and used the storage model (“their own copy”) instead of the metaphor.

### Solution (as shipped 2026-08-17)

One sentence on the share screen (`app/(app)/share.tsx`):

> Sharing is like sending a text — once you send it, you can't take it back.

The line renders whenever people are listed — before the first send, not only after a share exists. (With an empty people list the screen is the add-people path; the line appears as soon as people exist, which is always before the first possible send.)

Decisions on the original open questions: **always-visible line** (a first-send confirm would stack a third interruption on the display-name gate + contacts explainer; first-share-only would need “has ever shared” state for a purely educational line) and **share screen only** (the walkthrough is skippable and auto-shows at most once, so it can’t guarantee “before the first send”; the share screen is the mandatory step after every event creation). The remove-event confirm (“This only affects you…”) covers the other direction and is unchanged.

**Event-detail note considered and removed (owner decision, 2026-08-17).** The “Shared with” section on the event detail briefly carried the same sentence. The moment someone thinks about *un*sharing lives on the share screen — the only share action on the detail screen routes there, where ✓ Shared rows are non-interactive and the line is always shown — and the remove-event confirm covers the adjacent take-it-back path. The detail screen’s “Shared with” list is a plain record with no controls; a note there answered an unasked question. Do not re-add it without revisiting this paragraph.

### Acceptance Criteria

- [x] Before the first Share send, the user is told they can’t take it back
- [x] The explanation uses the text metaphor, not implementation language
- [x] Later opens of an already-shared event still make the completed, non-unsendable state obvious — via the share sheet (✓ Shared rows + the line) and the remove-event confirm; the event-detail note was deliberately dropped (see above)

### Open Questions

- None

---

## Share Delivery Status

**Status:** Implemented (2026-08-28). Related: [Share Sent Confirmation](#share-sent-confirmation) (that you sent it — shipped 2026-08-29).

### Problem

After you share, those people show as ✓ Shared. That only means the share was recorded. The sender cannot tell who actually got the message.

`send-notification` is fire-and-forget after `share_event`. SMS failures — including Twilio STOP / unsubscribed — are swallowed. The sender is sent back as if it went through.

### Solution (as shipped 2026-08-28; vocabulary simplified 2026-08-31)

Per-person delivery status on the share sheet. Three one-word states — success is assumed and only failures surface (the Partiful model: "Invited" / "Error" / "Unsubscribed"):

- **"✓ Shared"** — everyone, the moment the share completes. App users and SMS-only contacts are indistinguishable on success: for app users the calendar copy *is* the delivery (push and their SMS are only pings, so even a failed ping keeps "✓ Shared"); for SMS contacts the text is assumed through unless the carrier reports otherwise. There is no sent/delivered ladder — carrier receipts lag or never arrive even when the text did, so an in-transit window is noise, and a handset-delivery checkmark is close to a read receipt.
- **"✕ Unsubscribed"** in destructive red — the carrier rejected the text with `21610` (Twilio STOP), the failure mode this feature exists to surface. The cause is the label.
- **"✕ Undelivered"** in destructive red — any other terminal failure. States the fact without claiming a cause (a phone that's off looks the same as a dead number) and without implying the sender can fix it.

Labels come from a pure mapper (`lib/deliveryStatus.ts`); the share screen reads the status columns with the existing sends fetch, so failures surface on the next open of the sheet (pull model). The event detail "Shared with" list stays a plain record.

**Vocabulary history (owner decision, 2026-08-31).** The shipped labels distinguished mechanism: app users read "✓ On their calendar", SMS contacts climbed "✓ Sent" → "✓ Delivered", and failures read "Not delivered" with a "They unsubscribed from texts" sub-line. Owner feedback: wordy and explanatory where Partiful transmits one word; the bare "Not delivered" carried no mark while every other state had ✓ (inconsistent), and it raised a "why?" it didn't answer. The collapse: one success word for everyone, failures named by cause where known. ✕ joins the glyph vocabulary (✓ = it went out, ✕ = it didn't) — see `docs/events-design-language.md` §6.

### Technical Notes

- Migration `20260828000001`: `sends` gains `sms_sid` (unique where present — the webhook's lookup key), `sms_status` (`queued`/`sent`/`delivered`/`undelivered`/`failed`, CHECK), `sms_error_code`, `sms_status_at`. No new RLS — `sends_select_owner` already scopes reads to the sender; writes are service-role only.
- `send-notification`: `sendSms()` parses the Messages API response (layer 1 — rejections logged with `error_code`/`error_message`, ending the log-blindness from the 2026-08-17 diagnosis), sets a per-message `StatusCallback` (which overrides the Messaging Service's callback URL — no Twilio console config), and writes the synchronous outcome onto each sends row: accepted → SID + `queued`; 21xxx rejection → `failed` + code.
- `supabase/functions/twilio-status` (new, deployed `--no-verify-jwt`): Twilio's StatusCallback webhook. Auth is the Twilio request signature (`X-Twilio-Signature`, HMAC-SHA1 with the auth token — fail-closed when unset). Records `sent` + terminal states by message SID; a late non-terminal callback never downgrades a terminal one; an unknown SID answers 500 so Twilio retries (the first callback can beat the send-time SID write).
- Tests: `supabase/tests/send_delivery_status_test.sql` (schema, CHECK, SID uniqueness, RLS read), Jest `__tests__/lib/deliveryStatus.test.ts` + ShareSheet status rendering, live verification 2026-08-28 (synchronous 21211 → failure shown in the UI; signed webhook POSTs advanced a row through sent → delivered, kept terminal under a late `sent`, and recorded `failed`/`21610` → unsubscribed shown). Manual: E-114.

### Acceptance Criteria

- [x] After sharing, the sender can see per person that the message went out — one success word ("✓ Shared") for app users and SMS contacts alike
- [x] A recipient whose text failed is surfaced: "✕ Unsubscribed" (STOP) or "✕ Undelivered" (any other carrier-reported failure)
- [x] ✓ Shared is no longer the only signal — failures carry their own mark (✕) and word

### Open Questions

- None. (Resolved: app-user "received" = calendar copy; STOP is named ("✕ Unsubscribed"), other failures are undifferentiated ("✕ Undelivered"); layer 1 shipped as its own commit ahead of the feature. Push delivery receipts remain untracked — the calendar copy covers app users. Delivery confirmations were dropped 2026-08-31: success is assumed, only failures surface.)

---

## US Phone Numbers

**Status:** Implemented 2026-09-17 — the fix was A2P registration, not app logic. Campaign `QE2c6890da8086d771620e9b13fadeba0b` is **VERIFIED** (owner report, API-confirmed; approved after resubmission #5 with the hosted `/opt-in` evidence page — the four rejections are the dated log in Open Questions). The US `30034` block is lifted: the last `30034`s are 2026-09-11 (pre-approval) and a real US sign-in OTP delivered 2026-09-15. State + playbook: `docs/a2p-registration.md` and `STATUS.md` → A2P 10DLC registration. Recorded 2026-08-16 from internal testing.

### Problem

US phone numbers are not working for testers. The client already parses with a US default (`lib/contacts.ts` `normalizeToE164(..., 'US')`, sign-in `parsePhoneNumber(input, 'US')`) and stores E.164. Manual-add placeholder is `+1 416 555 1234`. The failure is suspected to be on the Twilio path (or something in that path), not a missing US default in the parser.

### Proposed Solution

Support US phone numbers end-to-end (add person, sign-in, share SMS). Look into Twilio as part of this upgrade. Do not assume the client parser is the bug until that’s checked.

### Acceptance Criteria

- [x] A real US number can be added and shared to (shares to a real US number were created 2026-09-11 — the mechanic never depended on registration; only the SMS leg was blocked)
- [ ] Share SMS to that number is delivered (or a visible failure — see [Share Delivery Status](#share-delivery-status)) — no US-bound share text has gone out since approval; the first one confirms (the block was account-wide, and the OTP leg already delivers to a US handset)
- [x] Sign-in with a US number works when the number is a real user, not only a 555 test OTP (real US OTP delivered 2026-09-15, observed in the Twilio delivery scan)

### Open Questions

- What exactly fails today (Twilio geo permissions, A2P/toll-free, sender pool, Auth SMS vs `send-notification` SMS, number format at send time). Not diagnosed yet — that’s the work.
- 2026-08-17 diagnosis (Twilio API pull) answers a big chunk of that: the sender `+15709385240` is an unregistered 10DLC long code — no A2P brand, no campaign on the “Events” Messaging Service — and US carriers hard-block its traffic with `30034`. The country split is total: **0 of 5 US-bound real SMS delivered (all `30034`) vs 39 of 39 Canadian-bound delivered** — Canadian carriers don’t run A2P filtering, US carriers do. Both legs (Auth OTP and `send-notification`) share the one sender, so both fail for US recipients. Completing A2P registration (the starter Trust Hub profile has been stuck `in-review` since 2026-02-16; owner is re-registering via the A2P Brands wizard, which creates a fresh sole-proprietor profile) is the fix. Not a geo-permissions issue (zero `21408`s) and not a client parser issue. Same pull found the account’s “fair” messaging health was ~95% self-inflicted: e2e/manual test sign-ins firing SMS at the fictional 555 test numbers (`21211`). Once-per-run e2e sign-in (`e2e/auth.setup.ts`, 2026-08-17) cut the volume; 2026-08-28 closed the remaining paths: password grant (no Auth SMS), `sms_test_otp` registered *before* Auth Admin create (so OTP never calls Twilio), and `send-notification` skipping NANP area-code 555. Unregistered 555s still 21211. See AGENTS.md → Signing in (test accounts).
- 2026-08-19: sole-proprietor brand approved + verified (2026-08-17); campaign `QE2c6890da8086d771620e9b13fadeba0b` submitted and **rejected same day** — TCR error 30909, `MESSAGE_FLOW`: the opt-in CTA (the app sign-in screen) couldn't be verified because it never explicitly says the user is agreeing to receive texts.
- 2026-09-04: consent line live on production; owner resubmitted the same campaign SID (message_flow quotes the on-screen line; sample 2 refreshed). Status went **IN_PROGRESS**, then **FAILED** 2026-09-05 (`30908` + `30893`). Full state and playbook: `docs/a2p-registration.md`; live table: `STATUS.md` → A2P 10DLC registration.
- 2026-09-05: privacy page now carries the TCR non-sharing clause and names Shared Events / Ramsey Kilani; sample 1 + Auth `sms_template` are `Shared Events: [code] is your sign-in code. Reply STOP to opt out.` Same SID resubmitted; live status **IN_PROGRESS**.
- 2026-09-05 (later): **FAILED** a third time — same `30908` + `30893`. API inspection found the real causes: the registered brand name is `Ramsey Kilani` (sole-prop EndUser `brand_name`), which sample 1 never contained, and the campaign had no dedicated `PrivacyPolicyUrl`/`TermsAndConditionsUrl` (required since 2026-06-30; inline `message_flow` links don't count). Resubmission #4 by API: Auth template + sample 1 now `Shared Events by Ramsey Kilani: …`, both policy URLs sent, same SID, status **IN_PROGRESS** (`PENDING_DCA1_REVIEW`). Sign-in legal links switched to extensionless URLs (staging).
- 2026-09-10: **FAILED** a fourth time — `30909` returned (CTA evidence); `30908`/`30893` stayed cleared. The sign-in screen is a client-rendered JS app, so a non-browser review tool sees an empty shell. Fix: server-rendered evidence page `public/opt-in.html` (+ hosted sign-in screenshot) deployed to production (`/opt-in`), `message_flow` points reviewers at it; same SID resubmitted by API, status **IN_PROGRESS**. Playbook: `docs/a2p-registration.md`.
- 2026-09-17: campaign **VERIFIED** — registration complete (owner report, API-confirmed: `campaign_status: VERIFIED`, errors empty). Delivery scan: the last `30034`s are 2026-09-11 (pre-approval); a real US sign-in OTP delivered 2026-09-15. US block lifted for both SMS legs.

---

## Add to Other Calendars

**Status:** Implemented (2026-09-01) — upgrade, not a blocker. Recorded 2026-08-16 from internal testing. Scoped with the owner 2026-09-01 — every decision below is owner-approved. Related: [Who's Coming](#whos-coming) (the receipt page is the second surface).

### Problem

Events live only on the in-app calendar. Event detail can open the listing URL; there is no way to add the event to Google Calendar, Apple Calendar, or other calendar apps.

### Proposed Solution (scoped 2026-09-01)

One-shot **export**, never subscribe/sync. The owner explicitly rejected subscribe-to-calendar feeds: they would need a hosted per-calendar `.ics` endpoint with token URLs and calendar-app-controlled refresh lag, and they would fight Copy + Follow (the app already has its own silent edit cascade). The export is a **snapshot**: once the event lands in someone's Google/Apple calendar, later in-app edits do not reach it. That is the accepted price of no-subscribe — the same trade every "Add to Calendar" button on the internet makes — and it is part of this feature's description, not a bug to be fixed later.

Two mechanisms cover every calendar app; there is no per-brand list:

1. **Google Calendar template link** — `https://calendar.google.com/calendar/render?action=TEMPLATE&text=…&dates=…&details=…`, opened via `Linking.openURL`. No auth, no SDK.
2. **An `.ics` file** (iCalendar) generated in JS — covers Apple Calendar, Outlook desktop/mobile, Yahoo, and the long tail. Labeled "Apple / Outlook / Other". More brands (Outlook.com / Yahoo template URLs are ~5 lines each) only on actual user complaints.

Field mapping (the `events` row has no location, end time, or timezone — `lib/types.ts`):

- Timed event → **1-hour block** (both formats need an end; 1h is the convention).
- No `event_time` → **all-day event** (`.ics` `DTSTART;VALUE=DATE`; Google `dates=YYYYMMDD/YYYYMMDD+1`).
- **Floating local time**: no `Z`, no `TZID`, no `ctz` — the recipient's calendar interprets it in their own zone, matching the app's local-date semantics (`lib/format.ts`).
- **Full `description` + the listing `url`** go into the event body. Untitled events use the existing "Untitled event" fallback.
- The `.ics` gets a **stable UID** derived from the event row id (`<event-id>@shared-events`) so apps that dedupe by UID update rather than duplicate on re-add. Google's template ignores UIDs — re-adding there always creates a new event; acceptable, standard.

**UI (event detail, `app/(app)/event/[id].tsx`):** a small **"Add to calendar"** row label (same treatment as the "Shared with" section title) with two icon buttons — no words on the buttons, no chooser modal (the design-language lesson from the theme swatch: don't build a chooser for a third option that may never exist; if complaints ever add a third calendar, revisit). Glyphs come from `@expo/vector-icons` (already a dependency), tinted by role tokens — never brand colors, hard-coded hex is banned: `google` for the link; **paired `apple` + `microsoft-outlook`** for the `.ics` (fallback: the generic `calendar-plus` if the pair renders cramped inside a 44pt target). Icon-only buttons carry `accessibilityLabel` ("Add to Google Calendar" / "Add to Apple, Outlook, or another calendar") — which also gives web its `aria-label`. Secondary treatment (`surfaceSecondary`), never accent.

**Platforms:**

- **Web (dev/CI surface):** the Google link opens in a new tab; the `.ics` downloads via Blob + `URL.createObjectURL`. Fully e2e-coverable.
- **Native (the product):** platform-native pre-filled compose UIs, both **permission-free** — iOS `expo-calendar` `createEventInCalendarAsync` (Apple's own New Event sheet; EventKit UI is user-in-the-loop, so no prompt), Android `expo-intent-launcher` `ACTION_INSERT` (Google Calendar's new-event screen). Two new native modules ⇒ the next EAS build carries them (builds are metered — no speculative builds). The rejected alternative (uniform link + `.ics` via `expo-file-system`/`expo-sharing`) also costs two modules and a rebuild but hands off through the share sheet — strictly worse UX at equal cost. The URL/`.ics` builders stay shared pure functions; only the ~20-line hand-off differs per platform. Native paths can't be exercised by web e2e — verify on device.

**Receipt page (`receipt/index.html`) — same two links** for recipients without the app, arguably the audience that needs them most. Pure client JS on the static page (Google `<a href>` + in-page `.ics` Blob download); stays within the inert-GET rule (calendar links never POST). Requires extending the `send-response` GET select with `description, url` — one line, read-only, and no privacy expansion: the share SMS already discloses a 90-char description excerpt and the full listing URL to that same recipient (`_shared/smsBody.ts`). Return the **full** description, not the SMS excerpt. Both docstrings currently say the page shows "who asked, the event, and Yes / No — nothing else" (`send-response/index.ts`, `receipt/index.html`) — update them: calendar links are event content, not promo.

### Technical Notes

- New pure module `lib/calendarLinks.ts`: `buildGoogleUrl(event)` + `buildIcs(event)`. The only real care points are RFC 5545 text escaping (newlines, commas, semicolons; 75-octet line folding) and the all-day/timed branches. Jest-covered directly.
- Verify bar: Jest for the builders + a new Playwright spec for the web actions (assert the Google href and the downloaded `.ics` content), desktop Chrome locally per AGENTS.md.
- No migrations, no RLS, no new RPCs. The only backend change is the `send-response` GET select extension above.
- **As shipped (2026-09-01):** the hand-off lives in `lib/addToCalendar.ts` (web: `Linking.openURL` + Blob `.ics` download) with `.ios.ts` (`expo-calendar` `createEventInCalendarAsync`) and `.android.ts` (`expo-intent-launcher` `ACTION_INSERT`) variants Metro resolves per platform; `buildNativeDetails` in `lib/calendarLinks.ts` is the shared pre-fill mapping. The Google button opens the template link on every platform. Two new native modules ⇒ the next EAS build carries them; older binaries simply lack the row's native hand-off (web/staging builds have it today). The receipt page's `.ics` UID derives from the send's `response_token` (`<token>@shared-events`) rather than the event id — the `send-response` GET deliberately exposes no internal ids (`scripts/verify-receipt-api.mjs` pins that), and the token gives the same update-not-duplicate property for re-downloads from the same link. Tests: `__tests__/lib/calendarLinks.test.ts`, the event-detail screen test (hand-off mocked), `e2e/add-to-calendar.spec.ts` (popup URL + downloaded `.ics` content, timed and all-day), `e2e/receipt.spec.ts` (route-mocked API; pins the page's inline port of the builders + the inert-GET rule). Manual: E-118, E-116 extended.

### Acceptance Criteria

- [x] Event detail shows an "Add to calendar" row with two icon buttons (Google; paired Apple/Outlook) — secondary styling, accessibilityLabels, 44pt targets
- [x] The Google button opens the template link pre-filled: title, timed (1h) or all-day dates, full description + listing URL in details
- [x] The `.ics` button delivers a valid iCalendar file with the same fields, a stable `<event-id>@shared-events` UID, floating local time
- [ ] iOS presents the pre-filled native New Event sheet and Android the calendar insert screen — no permission prompt on either — *code shipped (`lib/addToCalendar.ios.ts` / `.android.ts`); device verification lands with the next EAS build (builds are metered — none cut speculatively)*
- [x] The receipt page renders the same two links; `send-response` GET returns full `description` + `url` and remains inert (no writes)
- [x] Jest coverage for the builders (escaping, all-day, no-time, no-description, untitled) and a Playwright spec for both web actions
- [x] Snapshot semantics (later edits don't propagate) stated in this section — accepted behavior, not a bug

### Open Questions

- None. (Resolved at implementation: the row label is "Add to calendar"; the paired `apple` + `microsoft-outlook` glyphs render cleanly inside the 44pt target — screenshot-verified on web — so the `calendar-plus` fallback was not needed.)

---

## Notification On/Off

**Status:** Implemented (2026-08-17). Related: [Notifications](#notifications), [SMS Invitations](#sms-invitations). Distinct from [Notification Permission Explainer](#notification-permission-explainer) (that's the OS ask).

### Problem

There is no way to turn off share notifications. App users always get both a push and an SMS for every share. Hide mutes one person (and their events). Denying the OS prompt only stops push. Twilio STOP only stops SMS. None of those is "push but not text" or "don't ping me."

### Solution (as shipped 2026-08-17)

Two independent per-account preferences on the `users` row — `notify_push` and `notify_sms`, both `NOT NULL DEFAULT true` (existing accounts keep today's behavior). The control lives in the People footer: a **Notifications** row opens a modal (same pattern as "Your name") with a switch per channel and the line "Events still land on your calendar either way." Flips are optimistic, persist via `users_update_own` RLS, and revert with a short alert on failure.

Enforcement is server-side in `send-notification`: the recipient's prefs are read at send time — push is queued only when `notify_push` is on, the app-user SMS only when `notify_sms` is on. The hidden-sharer check still skips both ahead of the pref checks. Non-app recipients have no `users` row and are unaffected (Twilio STOP remains their opt-out). Token registration and the notification explainer are untouched — the Expo token stays registered so re-enabling push is instant. Owner smoke 2026-08-18: the switches are too small ([KI-008](manual-tests/known_issues.md)), Android Back does not dismiss the modal ([KI-009](manual-tests/known_issues.md)), and Push can be on without OS permission ([KI-010](manual-tests/known_issues.md) — intended follow-up: no permission → Push off; turning it on re-runs the explainer then the OS ask). Owner 2026-08-20: system Back on the Samsung 3-button navbar sometimes does not go back at all — [KI-012](manual-tests/known_issues.md) (KI-009 is one sheet in that class; iOS sheet swipe-down is the same Modal gap, stack edge-swipe is not; not designed this pass).

Two layout notes from the ship: the switches live in a modal rather than inline in the footer because the People screen's chrome is all pinned — three extra footer rows collapsed the list viewport to zero on short viewports (the documented pre-existing crunch from [People List Scrolling](#people-list-scrolling)). The same pass capped the circles block (~3 rows, internal scroll) and gave the people list a `minHeight` so the screen can't collapse regardless of circle count.

### Technical Notes

- Migration `20260817000001`: `users.notify_push` / `users.notify_sms` booleans, default true. No new RLS (`users_update_own` already covers the write); NOT NULL so prefs are never ambiguous.
- `send-notification`: recipient fetch now selects `expo_push_token, notify_push, notify_sms`; each channel is gated on its pref (`!== false`, so a missing row keeps today's behavior).
- `app/(app)/people.tsx`: footer **Notifications** row → pageSheet modal with two `ThemedSwitch` rows; loads prefs with the footer read (last-good on failure), writes with `withWriteTimeout`, switches disabled mid-flight.
- `components/ThemedSwitch.tsx` (new, conventions-enforced): react-native-web's on-state thumb ignores `thumbColor` and falls back to a Material teal default outside the palettes — the wrapper wires track/thumb (and web's `activeThumbColor`) from role tokens.
- Tests: `supabase/tests/notification_prefs_test.sql` (defaults, independent flips, NOT NULL); Jest in `__tests__/app/app/people.test.tsx` (render, write, revert-on-failure, read-failure keeps defaults); e2e in `e2e/people.spec.ts` (flips persist across reload on all three form factors). Live-verified against the deployed function 2026-08-17: B with SMS off → `{"sent":0,"sms":0}`; back on → `{"sent":0,"sms":1}`. Manual: E-111.

### Acceptance Criteria

- [x] Push can be turned off without affecting SMS, and vice versa
- [x] Both off means neither is sent; both on is today's behavior
- [x] The event still appears on their calendar in every combination

### Open Questions

- Placement resolved: People footer → Notifications modal.
- Permission-gated Push (KI-010): if the OS has not granted notifications, should the switch be forced off and an on-flip reopen the explainer? Owner 2026-08-18: yes. SMS stays independent.

---

## Button Size & Clickability

**Status:** Superseded 2026-09-01 — absorbed into [Design System Consolidation](#design-system-consolidation) (owner call: "make the entire app coherent"). The native feel pass it asked for rides that feature's phases; KI-008's switch sizing lands in its Phase 3. Recorded 2026-08-18 from owner device smoke of preview `a7ce79c8`. Related: [Touch Targets & Footer Safe Area (People Screen)](#touch-targets--footer-safe-area-people-screen) (the 2026-08-15 44pt pass), [KI-008](manual-tests/known_issues.md) (Notifications switches).

### Problem

Something about the buttons does not feel good on a real phone. The 2026-08-15 pass made People/share/calendar text actions ≥44pt, but controls still feel small or fussy to hit — the Notifications switches are the concrete example (KI-008). This is a feel pass over size and clickability, not a one-control patch.

### Proposed Solution

Revisit button size and clickability across the app on a native device: switches, text actions, primary Save/Share, and modal chrome. Aim for controls that are easy to hit without looking like a tablet layout.

### Acceptance Criteria

- [ ] Native smoke no longer calls out controls as annoying to tap
- [ ] Notifications switches specifically meet the 44pt target (KI-008)

### Open Questions

- Whether this stays a dedicated pass or lands with KI-008 / KI-009 as a Notifications-modal-only fix.

---

## Share Sent Confirmation

**Status:** Implemented (2026-08-29). Recorded 2026-08-16 from internal testing. Related: [Share Delivery Status](#share-delivery-status) (whether each person received it — the lasting record this confirmation sits next to).

### Problem

After Share succeeded, the screen just went back (`router.back()` in `app/(app)/share.tsx`). There was no confirmation that it was sent — and in the create flow the landing spot (the calendar) showed no evidence of the share at all.

### Solution (as shipped 2026-08-29)

The screen stays open after a successful send. A persistent line under the header — **"✓ Sent to N people"** (accent, one calm ~250ms fade-in per send) — echoes the send that just completed, and the picked rows flip to their delivery-status state in place. The line never auto-dismisses (persistence is a house rule: feedback appears on server confirmation and stays until you leave the screen); the header's Cancel becomes **Done**, and leaving is the sender's choice. A count, not names — a send to 50 people stays one quiet line.

This resolves the open question: the line is the one-shot confirmation; the per-person status rows are the lasting record. Different jobs, no conflict.

The send also settled the checkmark collision on the sheet (shared vocabulary with Who's Coming, recorded in `docs/events-design-language.md`): **circle = selectable, ✓ = confirmed/done**. The bare ✓ selection mark on person rows became a circle indicator (outline → accent fill); circle chips show all-selected as accent fill without the ✓ prefix, while all-shared keeps `✓ name`.

### Technical Notes

- `app/(app)/share.tsx`: on `share_event` success the newly shared ids merge into the sheet's shared state (null SMS status → everyone reads "✓ Shared" immediately; the label only ever advances to a ✕ failure state), the selection clears, and `sentCount` drives the line. The `send-notification` invoke stays fire-and-forget and does not gate the line. Refresh commits now union (never replace) the shared ids/statuses, so a focus refresh that started before a send can't un-flip just-sent rows.
- Failure path unchanged: stay + `showAlert('Could not share', …)`, no line, Cancel stays Cancel.
- Tests: Jest (confirmation line, count/pluralization, additive re-send, Cancel→Done, no-navigation, failure path; ShareSheet circle indicator + chip glyphs) and Playwright (`share.spec.ts` sent-confirmation test; `createEventAndShareToB` keys selection off the circle's testID).

### Acceptance Criteria

- [x] After a successful share, the sender sees a confirmation that it was sent

### Open Questions

- None

---

## Permission Explainer Clarity

**Status:** Implemented (2026-09-01) — copy pass. Recorded 2026-08-20 from owner feedback (notifications); expanded 2026-08-31 with the same Continue problem on contacts and the Android sheet presentation. The button-opacity problem shipped as a rename; the Android presentation split out into [Android Sheet Presentation](#android-sheet-presentation). Related: [Notification Permission Explainer](#notification-permission-explainer), [Contacts Permission Explainer](#contacts-permission-explainer) (the shipped pre-asks; the notification screen was cloned from the contacts one).

Previously titled "Notification Explainer Clarity."

### Problem

Both permission explainers fire as an in-app sheet *before* the OS prompt, and neither read as "we are about to ask the system for permission."

**Notifications (first authenticated native launch, after the calendar settles).** You open the app, a sheet appears, and the only primary action is Continue. You don't know what Continue is going to do. The body is one sentence — “Events notifies you when someone shares an event with you.” — which states a product fact but never says *why this sheet is here* or that tapping Continue will bring up a system permission dialog. Continue then does fire the OS prompt, and that prompt works — but you don't really know what's going on.

**Contacts (first Share, or People with an empty list).** Same pattern, same Continue: “Events uses your contacts so you can pick who to text when you share.” Continue fires the OS contacts prompt. Same opacity about what the button means.

### Solution (as shipped, 2026-09-01)

The standard pre-ask pattern: the benefit sentence stays, and the primary button names the action instead of the generic Continue — **Turn on notifications** on the notification explainer, **Allow contacts access** on the contacts explainer. The OS dialog then reads as the phone confirming that choice, not a second unexplained question. Owner rejected two drafts of an added "what happens next" sentence and a subject icon as unnecessary once the button carries the action. Body copy and Not now unchanged; the contacts body still matches `NSContactsUsageDescription` in `app.config.js`.

### Acceptance Criteria

- [x] On the notification permission explainer, it is clear what the primary button does ("Turn on notifications")
- [x] On the contacts permission explainer, it is clear what the primary button does ("Allow contacts access")
- [ ] On Android, the explainer reads as a pop-up / sheet, not a near-full-screen takeover under the notification bar — moved to [Android Sheet Presentation](#android-sheet-presentation)

### Open Questions

- None for the copy. The Android surface is the feature below.

---

## Android Sheet Presentation

**Status:** Planned — recorded 2026-09-01, split out of [Permission Explainer Clarity](#permission-explainer-clarity) (the copy pass shipped; this is the surface pass). **Not designed; do not implement from this section.** Related: [Screen Transition Polish (Android)](#screen-transition-polish-android), [KI-012](manual-tests/known_issues.md) (Android system Back).

### Problem

On Android, every in-app sheet renders as a near-full-screen takeover under the status bar, not a pop-up — it feels like the app replaced itself with a full screen. All eight Modals in the app use `Modal` with `presentationStyle="pageSheet"`, an iOS card that peeks the previous screen; Android ignores it, so the `flex: 1` body fills the window. The eight: the two permission explainers (`components/NotificationExplainer.tsx`, `components/ContactsExplainer.tsx`), the contacts picker (`components/PeoplePicker.tsx`), the contacts denial recovery (`components/ContactsDeniedRecovery.tsx`), the manual add form (`components/ManualAddPersonModal.tsx`), and the three People-screen sheets (Notifications, Your name, circle editor in `app/(app)/people.tsx`).

The contacts flow makes it sharpest: explainer → OS prompt → contacts picker arrive back-to-back, so whatever treatment the explainers get, the picker needs to match or one flow mixes two surfaces.

### Proposed Solution

Not designed. The need: on Android, a summoned sheet should read as a sheet/pop-up, not the app replacing itself. Direction discussed with the owner 2026-09-01: a bottom sheet — dimmed scrim, rounded top corners, content pinned to the bottom, the underlying screen peeking above (the Android analogue of what `pageSheet` does on iOS). Any treatment must keep `onRequestClose` on every Modal and safe-area bottom padding, and the design language favors surfaces that rest over floating cards with heavy elevation (`docs/events-design-language.md`). Whether this becomes one shared sheet component or per-screen treatments is open.

### Acceptance Criteria

- [ ] On Android, the permission explainers read as a pop-up / sheet, not a near-full-screen takeover under the notification bar
- [ ] The contacts picker and the explainer it follows present consistently (same flow, back-to-back)
- [ ] iOS presentation unchanged (`pageSheet` stays)

### Open Questions

- One shared sheet component vs. per-screen treatment; scrim/height/corner details; whether all eight Modals convert at once or the explainers + picker go first.

---

## Circles UX

**Status:** Planned — recorded 2026-08-20 from owner feedback. **Not designed; do not implement from this section.** Circles already ship as an optional share shortcut; this is a later pass on that implementation. Related: [People List Scrolling](#people-list-scrolling) (list feel on My People — not a circles rewrite), [Circle Membership on My People](#circle-membership-on-my-people) (seeing / adding membership from the people list — a later jot, not this rewrite). The circle-editor sheet is one of the Modals that swallow Android system Back ([KI-012](manual-tests/known_issues.md)); that is a platform Back gap, not a circles-UX spec.

### Problem

The current circles implementation is lacking. Circles are hard to use, not explained well, and not intuitive.

They exist today as saved selections: create/edit/delete on My People, chip shortcuts on the share sheet that resolve to individual people. Sharing stays person-to-person; circles are a UI convenience, not a visibility model (`docs/events-product.md`).

### Proposed Solution

Not designed. Do not invent a new circles model, copy, or layout from this section.

### Acceptance Criteria

- [ ] Do not implement from this section. A later pass, with the owner, decides what better looks like.

### Open Questions

- How circles should work, how they should be explained, and how they should feel — none of that is decided.

---

## Sign Out Pop-up

**Status:** Planned — polish, not a tester blocker. Recorded 2026-08-20 from owner feedback. **Not designed; do not implement from this section.** Related: [Sign Out](#sign-out) (the shipped action).

### Problem

The sign-out pop-up is lacking, especially on native.

Today, Sign out on the People footer calls `showConfirm` (`lib/dialogs.ts`): title “Sign out”, message “Sign out of [formatted phone]?”, Cancel / Sign Out. On native that is `Alert.alert`; on web it is `window.confirm`. The original Sign Out spec required a confirm, and that gate exists — the pop-up itself is the thin part, and it reads worse on the device than in the browser.

### Proposed Solution

Not designed. The need is: the sign-out pop-up should not feel lacking, especially on native. Copy, layout, buttons, and the surface itself are all open.

### Acceptance Criteria

- [ ] The sign-out pop-up does not feel lacking, especially on native

### Open Questions

- Copy, button labels, and the surface itself — none of that is decided.

---

## Share Subscription

**Status:** Planned — model decided 2026-09-02; **do not implement.** This is the *fallback* funding layer, deferred until the affiliate experiment ([Affiliate Link Tagging](#affiliate-link-tagging)) concludes; it ships only if that doesn't cover the SMS bill, priced to fill the measured gap. Not during internal testing either way — testers should meet the product, not a paywall, and if it ever ships, internal testers are grandfathered free (owner call 2026-09-02). Source of truth: [docs/events-monetization.md](docs/events-monetization.md). This section is a pointer so the idea isn’t rebuilt from memory; it is not a build spec.

### What was decided

- Cash-cow / owner-distribution, not a startup. Surplus is taken out, not spent growing this app.
- **Annual subscription to share.** No subscription → cannot share; can still use the app (calendar, receive, Who's Coming).
- Flat rate, SMS included. No per-send / per-SMS meter. Light users subsidizing heavy users is fine; the 50-person cap bounds it.
- Annual, not month-to-month (monthly, if it ever exists, is a worse-value option).
- Receive, answering, and the SMS receipt page stay free.

Rejected (do not “just try” these): postage billing, ads, paying to raise the 50-cap, paywalling receive, a ticket take-rate, a venue product inside this app. SMS cost-cutting (skip SMS when push landed, shorter bodies, cheaper CPaaS) is later maintenance, not this feature.

### Decision

Do not build. Revisit only when the affiliate experiment concludes short and the owner names a when. Price, IAP, and gate UX are undesigned. One hedge, recorded so it's cheap later: IAP + store review has its own lead time, so if the verdict is "needed," the build should start from this spec immediately rather than after external testing has opened the cost tap.

---

## Affiliate Link Tagging

**Status:** Implemented — model decided and build approved 2026-09-02 (second monetization discussion). Shipped dark: the registry is empty and the global switch is off, so every URL passes through untouched until a program is approved and activated by SQL (no deploy). The first funding layer: [docs/events-monetization.md](docs/events-monetization.md) → The funding order. Provider programs, setup status, the activation runbook: [docs/affiliate-programs.md](docs/affiliate-programs.md).

### Problem

Every share fires A2P SMS (~$0.03 each, often 2–4 segments) — that is the entire P&L, and the owner's subsidy budget is bounded (~$1,000 total). Ticket platforms already fund referral traffic through open affiliate programs, and this app's outbound listing taps are exactly that traffic. Leaving them untagged leaves the cheapest available funding uncollected.

### Solution

When a user taps an event's listing link — on the event detail screen, or on the Who's Coming receipt page — rewrite the URL to the provider's affiliate/deep-link form for providers with a **live** program (enabled in the `affiliate_programs` registry table; the status table in `docs/affiliate-programs.md` is the human record). Same provider, same destination page; the tag only adds attribution. Providers without a live program pass through byte-identical. The share SMS is never touched. No surface changes, no ranking, nothing promoted.

### Technical Notes

- The on/off registry lives in Supabase (migration `20260902000001`): `affiliate_programs` (one row per program — registered `domains`, `url_template` with a `{url}` placeholder, per-program `enabled`) plus a single-row `affiliate_config` global switch. World-readable SELECT, no client write policies — activation is one service-role SQL update, never a deploy or an app release (runbook: `docs/affiliate-programs.md` → The switch). Shipped dark: global off, no program rows.
- One pure builder, `supabase/functions/_shared/affiliateTag.ts` (the `smsBody.ts` pattern — Jest-pinned, no Deno/globals), re-exported for the app as `lib/affiliateLinks.ts` so both taggable surfaces tag byte-identically. Matching is host-equals-or-subdomain against the configured registered domains (regional TLDs listed explicitly — no public-suffix machinery); the tag is the template with `{url}` replaced by the percent-encoded original URL. Global off / program disabled / unknown host / unparseable → byte-identical passthrough. Aggregators are simply never registered, and an already-wrapped hop's host is the network's domain, so double-wrapping can't happen. Provider coverage derives from the hostnames in `docs/link-autofill-provider-matrix.md`; one program can cover several (Ticketmaster's covers `livenation.com` + `admission.com`).
- App: `lib/affiliateRegistry.ts` fetches the registry on the event-detail focus load (module cache, 5-minute staleness, fail-open to untagged — never the tap path, never a screen error). The tag applies at the "Open link" tap and to the Add-to-calendar export bodies (the caller substitutes the tagged URL; `lib/calendarLinks.ts` is unchanged).
- Receipt page: the `send-response` GET tags server-side (service-role read, fail-open) and returns `image_url`; the page is a full mirror of the event detail screen (image, description, listing link) and carries no tagging logic of its own.
- Owner decisions 2026-09-02: the tagged URL rides every outbound use of the listing URL, including the calendar-export bodies (link-rot risk in old exports accepted — programs likely keep redirects resolving, and the revenue outweighs the edge case); no per-surface sub-ids (not built, not documented); the privacy disclosure shipped with the feature while zero programs are live, so activation later is a pure config flip.
- Boundaries (permanent, also in the monetization doc): same-provider only — never substitute a higher-paying provider; never in SMS; never double-wrap an aggregator's existing affiliate hop.
- No client-side analytics. Measurement is network dashboards (clicks, revenue, EPC) against Twilio spend; `sends` rows already count SMS volume server-side.
- Tag formats are per-program, captured in `docs/affiliate-programs.md` at approval time. Owner-only prerequisite: the Impact account + program applications (tax/payout details) — an agent can prep, never submit.

### Acceptance Criteria

- [x] Tapping the listing link on an event whose host has a live program opens that provider's page with our affiliate tag applied
- [x] Providers without a live program open the original URL byte-identical
- [x] The receipt page's listing link behaves the same
- [x] Share SMS bodies are unchanged (the `smsBody` tests stay green)
- [x] `public/privacy.html` discloses that outbound ticket links may earn a commission
- [x] `docs/affiliate-programs.md` status table reflects what's live (all `not applied` — the registry ships empty)

---

## SMS Links at Launch

**Status:** Planned — launch-time. Store links were already the launch CTA in `docs/distribution-strategy.md` (2026-08-09). The app-user event deep link was recorded as Considering on 2026-08-18. Owner confirmed 2026-08-20 that the two are one change: store link for non-users, event deep link for app users. Testers asked for the deep link. **Do not implement before the app is listed. Ship both in the same `send-notification` change — never one variant without the other.** Related: [SMS Invitations](#sms-invitations), [Notifications](#notifications), [Share SMS Content & Formatting](#share-sms-content--formatting). The Who's Coming receipt line (`Coming? <link>`) is a different URL and a different job — [Coming Link in Every Share SMS](#coming-link-in-every-share-sms); do not fold it into this pair or strip it from app-user texts when the launch links land.

Previously titled "Open Event from SMS Link."

### Problem

Share SMS is link-free today (2026-08-09): event details, the event's own listing URL when one exists, STOP, and — for people without an account — a signup invite (the beta form link since 2026-09-03, the email CTA before that). That is correct for internal testing.

Two gaps show up the moment the app is listed:

1. **Non-app recipients** have no store path. The signup invite is a beta hatch, not how people get the app.
2. **App users** whose push is missed, muted, or never granted have only a plain-text SMS. Testers asked for a tap that opens that event — the same destination as the push.

These are not two features. Both are the first app/store URLs in a cold share text since the links were stripped. They share A2P-campaign and carrier-filter risk, and the deep link's "app isn't on this phone" fallback *is* a store CTA — so shipping one without the other leaves a hole.

### The split (load-bearing)

Who gets which extra URL:

| Recipient | Extra SMS line | Must not be |
|-----------|----------------|-------------|
| Non-app (`my_people.user_id IS NULL`) | Store link(s) — App Store / Play — replacing the signup invite | An event deep link, or any URL into the web build |
| App user (`my_people.user_id IS NOT NULL`) | One https event deep link that opens the native app on that event (same as tapping the push) | A store link, a custom-scheme `events-app://` URL, or a web-app session |

The event's own original listing URL stays in both variants when present — that is event content, not app promo. The Who's Coming `Coming?` receipt line is also not this pair (live on both variants since 2026-08-31).

Do not send the event deep link to non-app users (it would open the web product, which is the 2026-08-09 rejection). Do not send store links to people who already have the app.

### Why they ship together

- **Same function, same day.** Both are lines in `buildSmsBody` in `send-notification`. A store-only or deep-link-only ship is an incomplete launch SMS.
- **A2P first.** Registered campaign content must match what we send. Our own domain (or store URLs) in cold texts is the top carrier spam-filter trigger and now risks campaign suspension, not just per-message blocks (noted 2026-08-19 after 10DLC). Update the A2P campaign description to mention **both** the store CTA and the app event link before the first live send.
- **Deep-link fallback is a store problem.** An "app user" on a new phone, or who deleted the app, will not open the native app. A universal https link that falls through to `shared-events.pages.dev` dumps them on the demoted web surface. The non-app store CTA is the honest fallback — which is why the two URLs are one design, even though any given message carries only one of them.
- **Infrastructure.** Universal links / App Links (AASA + assetlinks on the link domain) are what make the app-user URL open the app. Until listings exist there is nowhere honest for the non-app CTA to go, and nothing for AASA to upgrade.

### History (do not repeat)

SMS used to append a custom-scheme deep link (`events-app://event/[id]`), then a `WEB_APP_URL/event/[id]` https link aimed at everyone, including people without the app. Stripped 2026-08-09: the SMS is a notification, not an acquisition channel, and links from unfamiliar senders read as spam. The custom scheme also never linkifies in SMS clients. This pair keeps the no-web-acquisition rule (non-users get stores, not the web app) and puts the event link only on people who already have an account.

### Proposed Solution

At launch, in the same `send-notification` change:

1. Non-app variant: replace `SIGNUP_INVITE_LINE` with store-link copy. Restore `IOS_APP_STORE_URL` / `ANDROID_PLAY_STORE_URL` (or equivalent) as function secrets. Do not use `WEB_APP_URL` as the non-app CTA.
2. App-user variant: append one https event link (`WEB_APP_URL/event/[id]` or a dedicated link domain) once Apple AASA and Android assetlinks are hosted on that domain and the native app has associated domains / intent filters. Push remains the primary tap; this is the SMS backup.
3. Hosting AASA/assetlinks is in scope for this change. The link must open `/(app)/event/[eventId]` when the app is installed. If it is not, do not strand the person on the full web app — prefer store buttons or OS store handling.
4. Copy, exact URL layout (both store URLs vs one chooser), and the no-app fallback page are decided at implementation with the owner — not invented from this section.

### Acceptance Criteria

- [ ] Non-app share SMS replaces the signup invite with store link(s); still has event details, listing URL when present, and STOP
- [ ] App-user share SMS includes a tappable https link that opens the native app on that event when the app is installed
- [ ] Non-app SMS never contains the event deep link; app-user SMS never contains the store CTA
- [ ] Custom-scheme `events-app://` URLs are not used
- [ ] A2P campaign description mentions both link types before the first live send
- [ ] Both variants ship in the same release; neither ships during internal testing
- [ ] Owner approves the exact wording on a real text before it ships (same bar as [Share SMS Content & Formatting](#share-sms-content--formatting))

### Open Questions

- Store CTA copy, and whether the SMS carries both store URLs, one smart URL, or a tiny store-chooser page (we cannot know the recipient's OS from a phone number).
- Link domain: `shared-events.pages.dev` vs a custom domain (AASA on `pages.dev` is often painful).
- What a universal-link miss shows instead of the full web app.
- Whether `WEB_APP_URL` stays the event-link base or a dedicated link domain is introduced.

---

## Who's Coming

**Status:** Implemented 2026-08-28. Outline recorded 2026-08-27 from the product conversation; the "What we decided" section is that outline, preserved as the decision record. Implementation notes (schema, RPCs, URL layout) are in Technical Notes below — they were designed at build time, not in the outline. Related: [Notifications](#notifications), [SMS Invitations](#sms-invitations), [SMS Links at Launch](#sms-links-at-launch), [Forwarding Shares](#forwarding-shares) / [Per-User Events (Copy + Follow)](#per-user-events-copy--follow). Distinct from hosted-event RSVP (see [Creator-Linked Events](#creator-linked-events-edits-propagate) — the thing we are not building). Follow-up (shipped 2026-08-31): [Coming Link in Every Share SMS](#coming-link-in-every-share-sms) puts the receipt link on app-user texts too — the original ship aimed the SMS line at non-app recipients only. Owner 2026-09-12: tapping the asker push ("X said yes") opens the calendar, not the event — [KI-018](manual-tests/known_issues.md). Revised 2026-09-18: [Yes-Only Who's Coming](#yes-only-whos-coming) — the response becomes a one-time yes; the no and last-write-wins are reversed. This section remains the record of what shipped 2026-08-28.

### User stories

The asker's story is the epic. The calendar share stays; it is the question a response answers. The group chat is the handoff, not a feature.

- **Asker:** As someone who shared a concert, I want to see who said yes and who said no, so I can make one group chat of the people who are in.
- **Recipient with the app:** As someone who has that event on my calendar, I want to tap yes or no once, so the person who sent it to me knows whether to include me.
- **Recipient with only the text:** As someone who got the SMS and does not have the app, I want to answer on that text, so I can say yes or no without installing anything.

### Problem

A share puts the event on someone's calendar and records who you told (`sends` / "Shared with"). It does not record who's coming. The SMS already asks ("Alice wants to go to X with you") but the answer still lives in DMs, mixed with people who aren't going. The annoying piece is collecting that list. The piece Events should never automate is the group chat of the people who are in — that chat is made on an existing messaging app anyway.

### What we decided

This is a **response**, not an RSVP. It hangs off the send: this person answered the person who asked them. It is not a guest list on "the event," not hosted, not visible to anyone but the asker.

- **Yes / no only.** No maybe. Yes means add me to the group chat. No means don't. Empty means they haven't said. The asker makes the chat from the yeses. *(Superseded 2026-09-18: yes-only — see [Yes-Only Who's Coming](#yes-only-whos-coming).)*
- **Every send has a response slot.** No separate "ask who's going." The share already is the ask.
- **Only the asker sees the answers.** Alice sees her people's yes/no. If Bob forwards to Carol, Carol answers Bob — not Alice. Same person-to-person rule as sharing.
- **Last write wins.** You can change your answer anytime (in the app or via the SMS page). *(Superseded 2026-09-18: the yes is one-time — see [Yes-Only Who's Coming](#yes-only-whos-coming).)*
- **Events does not create the chat** and does not export one. The artifact is the list.

**On the event in the app**

- If someone sent it to you: Yes / No on that event is your reply to that person.
- If you sent it to people: "Shared with" shows empty / yes / no next to each name. Only you see that.
- Same screen can be both (you answered the sender and you forwarded). Two widgets, not one status on the event.
- You don't answer a row you created. There's nobody to reply to.

**Push to the asker**

- When an answer **changes**, the person who shared gets a push ("Bob said yes to Friday" / "Bob said no"). First answer notifies; a flip notifies (yes → no matters for the chat). Opening the page and leaving it does not.
- Person-triggered, same family as the share notification, opposite direction. No badge counts, no "3 haven't responded," no nags.
- Push only — not an SMS to the organizer per answer. Honor the existing notify-push pref.
- The list still updates on pull (open the event). The push is "go look."

**SMS: one link, tiny confirm page**

Inbound "reply Y/N" is out: one Twilio thread, two events, and a `Y` doesn't know which send it belongs to. STOP already lives on that number.

One capability URL per send, in the share SMS:

- The link is not an invite, not the event, not the app, not the listing. It is "respond to this send."
- The page shows who asked, title, date, and Yes / No. If you already answered, it shows that and lets you flip. Same link still works after a later invite's text arrives.
- Tapping the link must not record the answer by itself (SMS/iMessage prefetch would submit for you). The page is inert until they choose Yes or No.
- No other people, no comments, no install CTA on that page. The write already happened; the receipt stops there.
- Aimed at recipients **without** the app (as shipped 2026-08-28). App users answered on the event. Don't pile this URL onto the launch store / deep-link pair ([SMS Links at Launch](#sms-links-at-launch)); different job. Reversed for app-user SMS by [Coming Link in Every Share SMS](#coming-link-in-every-share-sms) — same page, same token, both variants.

Own-domain links in cold texts are the top carrier-filter risk. A short host is part of making the text readable, not polish. The host is a receipt page, not the web app (`docs/distribution-strategy.md`).

### What this is not

- Not likes, comments, read receipts, or a public guest list (the RSVP the product doc rejected).
- Not a hosted event, not Partiful, not "the event" as a shared object.
- Not inferred from calendar presence (keeping the row is not a yes; removing it is not a no).
- Not a second share verb, not unshare, not automating iMessage/WhatsApp.
- Not shareable invite links (rejected 2026-08-09 as duplicating the group chat). This URL is already in the text they received; it only records a yes or no.

### Sequencing

The in-app path (Yes / No on the event, list on Shared with, push to the asker) can ship without new SMS URLs. Until the link exists, the going-list is only true for people on the app; SMS-only recipients still answer out of band. That's honest.

The SMS link is easy to add and easy to strip if A2P or filters hate it, without taking down the in-app path. If it becomes a problem as we get on the store, add it later or remove it temporarily. Do not couple it to [SMS Links at Launch](#sms-links-at-launch) as one change.

The story that waits without the link is the SMS-only recipient. The asker's story is only fully true once that line exists.

### Technical Notes (implemented 2026-08-28)

- Migration `20260828000002_whos_coming.sql`: `sends` gains `response text CHECK (response IN ('yes','no'))` (NULL = unanswered), `responded_at timestamptz`, and `response_token uuid NOT NULL DEFAULT gen_random_uuid()` (unique) — the receipt-link capability, stable across re-shares because `share_event` is `ON CONFLICT DO NOTHING`. Reads ride the existing `sends_select_owner` policy; no new RLS.
- Recipient write path: `respond_to_send(p_event_id, p_response)` (SECURITY DEFINER) — `p_event_id` is the caller's **own** row; the send resolves through `from_event_id` + the sender's `my_people` row with `user_id = auth.uid()`. Writes only on change (`IS DISTINCT FROM`) and returns whether it changed — the client invokes `send-response-notification` only then, so page-opens never ping and flips always do. Self-created rows and non-recipients are rejected. `get_my_send_response(p_event_id)` returns the caller's answer + sharer attribution (contact_name → display_name → NULL), one row when answerable, zero rows otherwise.
- App UI: the event detail screen shows a Yes/No reply block on received events (keyed off the row's own `from_event_id`, so it works on push deep links) and per-person answers on "Shared with". The selected answer gets the accent fill (`calendarSelected`, the selected-day treatment — `selectedBg` proved indistinguishable from `surfaceSecondary`; owner call 2026-08-28); no red (design-language §3). Save feedback (owner calls 2026-08-29, design-language §6 → Confirmation feedback): no status prose — the fill is the state; a "✓ Saved." line appears on every server-confirmed write and stays until you leave the screen (nothing auto-dismisses); the tapped button spins while the write is in flight; re-tapping the selected answer round-trips (`changed=false`, no re-ping) and re-asserts "Saved." — the reassurance probe. No ✓ inside the button. Adjacent strings confirmed as-is: "Alice asked — are you in?", "Coming? \<link\>", "Bob said yes/no".
- Asker push: `send-response-notification` edge function (user JWT; verifies the caller is the send's recipient, requires `responded_at` within 2 minutes so replayed invokes can't re-ping, honors the asker's `notify_push`, skips when the asker hid the responder). Title "Bob said yes" / "Bob said no"; payload carries the **asker's** row id. Push only, never an SMS per answer. The Expo batch sender is shared in `supabase/functions/_shared/expoPush.ts`; the asker-notify logic is shared in `_shared/responseNotify.ts`. The tap that should open that event currently lands on the calendar ([KI-018](manual-tests/known_issues.md)).
- SMS receipt page: the non-app share SMS gains one line — `Coming? <link>` — **only when the `RESPONSE_LINK_BASE_URL` function secret is set** (the strip switch: unset it and the line disappears with no redeploy; the in-app path is unaffected). The link is `https://events-reply.pages.dev/?t=<response_token>` — a dedicated one-page Cloudflare Pages project (`receipt/` + `npm run deploy:receipt`, Wrangler project `events-reply`), deliberately not the web app. Its API is the `send-response` edge function (deployed `--no-verify-jwt`; the token is the credential): GET returns who asked / title / date / current answer and never writes (prefetch-safe); POST writes on explicit tap and pushes the asker on change. Page feedback (owner calls 2026-08-29): the hint is only "You can change your answer anytime with this link."; a successful tap prefixes "Saved." until reload; the tapped button spins in flight; re-tapping the selected button re-confirms against the server and re-asserts "Saved.".
- E2e: `e2e/whos-coming.spec.ts` (A↔B answer + flip + asker list, and notify-on-change-only via request counting). SQL: `supabase/tests/whos_coming_test.sql`.
- Copy rule (owner, 2026-08-28): no group-chat framing in user-facing copy, anywhere — the asker-makes-a-chat model in "What we decided" is the decision record, never UI text. The app and the receipt page do not discuss group chats with users.

### Acceptance Criteria

- [x] Every send has an empty / yes / no slot; there is no maybe and no separate "ask who's going"
- [x] The recipient can set and change yes/no from the event in the app
- [x] The asker sees those answers on "Shared with"; nobody else does (a forward is a new ask, answered to the person who forwarded)
- [x] A self-created event has no yes/no for the owner
- [x] The asker gets a push when an answer changes, not when the page is only opened; no per-answer SMS to the asker
- [x] Share SMS for non-app recipients includes one response link; the page confirms yes/no without opening the event or the app; prefetch does not record an answer; the same link can change the answer later
- [x] Events never creates or opens a group chat
- [x] The SMS response line can be omitted or removed without breaking in-app yes/no (the `RESPONSE_LINK_BASE_URL` secret is the switch)

### Open Questions

- Exact SMS wording for the response link (shipped placeholder: `Coming? <link>`), and the receipt-page copy — owner approves on a real text; strip path is unsetting `RESPONSE_LINK_BASE_URL` (same bar as [Share SMS Content & Formatting](#share-sms-content--formatting)).
- A2P campaign description must mention this link type before the first live send (owner action in the Twilio console).
- ~~Link host / short URL~~ — decided 2026-08-28: dedicated `events-reply.pages.dev` Pages project, not the web app.
- ~~Whether the in-app slice ships before the SMS line~~ — decided 2026-08-28: shipped together; the SMS line is config-gated.
- ~~Whether app users get the SMS line~~ — decided 2026-08-31: yes; see [Coming Link in Every Share SMS](#coming-link-in-every-share-sms).

---

## Coming Link in Every Share SMS

**Status:** Implemented 2026-08-31 (recorded 2026-08-31). Follow-up to [Who's Coming](#whos-coming). Related: [SMS Invitations](#sms-invitations), [Notification On/Off](#notification-onoff), [SMS Links at Launch](#sms-links-at-launch).

### Problem

Who's Coming put a yes/no on every send and a `Coming? <link>` line on the share SMS — but only for people without an account. App users were expected to answer on the event in the app, usually after the share push.

That split assumes they will see a push and will open the app. We don't know that. Push is explainer-gated and independently muteable (`users.notify_push`); Not now, a denied OS prompt, or the Notifications toggle all leave the share SMS as the ping they actually get (unless they also muted SMS). Some people would rather answer from the text they already have. Withholding the receipt link from them forces the app for a yes/no the share already asked.

The page does not need an account — the per-send `response_token` is the credential. Keeping the link off app-user texts is an audience choice, not a technical limit. That choice is wrong: answering should not require opening the app.

### Solution

When `RESPONSE_LINK_BASE_URL` is set, both share-SMS variants carry the same Who's Coming receipt line:

```
Coming? https://events-reply.pages.dev/?t=<response_token>
```

- **Non-app:** unchanged (link + internal-testing signup invite + STOP).
- **App user:** the same `Coming? <link>` line on the text they already get. Push and the in-app Yes/No stay. The SMS is another way to answer, not a replacement, and not a lure into the app.

Last write still wins across the two surfaces (receipt page and in-app widget write the same `sends.response`). The host stays the dedicated receipt page, never the web app. Unsetting the secret still strips the line from **both** variants with no redeploy; in-app yes/no is untouched.

This is not [SMS Links at Launch](#sms-links-at-launch). That pair is store CTA + event deep link, one change, not before listings. This link is already live for non-app recipients; this feature only stops withholding it from app users.

### What this is not

- Not turning Who's Coming into a hosted RSVP or a public guest list.
- Not removing the in-app Yes/No block.
- Not an install CTA, store link, or event deep link.
- Not sending anyone to `shared-events.pages.dev`.
- Not bypassing `notify_sms`: muted texts mean no SMS and therefore no link; they can still answer in the app.

### Technical Notes

- Scope is `supabase/functions/send-notification/index.ts`. The app-user branch currently calls `buildSmsBody(displayName, false, null)`. Pass the same `responseLink` the non-app branch already builds from `RESPONSE_LINK_BASE_URL` + `send.response_token`. Hoist that URL construction so the two variants cannot drift.
- No schema, no RLS, no receipt-page, no `send-response` changes. Every send already has a token; the page already accepts it from whoever has the link.
- Hide, reserved-555 skip, and `notify_sms` still run before the SMS is queued. A muted-SMS app user is not a reason to invent a second channel.
- Deploy is function-only: `npx supabase functions deploy send-notification --project-ref ijmwtjyuvdnvhblwwtpt`. No `db push`.
- Same change updates the comments and docs that still say "non-app variant only" (`send-notification`, `docs/events-technical-architecture.md`, `AGENTS.md`, `.cursor/rules/project.mdc`, E-116 in `manual-tests/cloud_manual_regression.md`). There is no automated assertion on SMS body shape today ([Share SMS Content & Formatting](#share-sms-content--formatting)); do not invent a weaker e2e. If the implementer adds a function-level test of `buildSmsBody`, both variants include the line when the base URL is set and omit it when unset.
- Copy: reuse the shipped `Coming? <link>`. Do not write a different line for people who also have the app.

### Acceptance Criteria

- [x] App-user share SMS includes `Coming? <receipt url>` when `RESPONSE_LINK_BASE_URL` is set
- [x] Non-app share SMS still includes that line
- [x] Same URL layout and receipt page as today; answering there writes the same send slot as the in-app Yes/No; last write wins
- [x] Unsetting the secret strips the line from both variants; in-app yes/no still works
- [x] Recipients who muted SMS still receive no text (and therefore no link)
- [x] The receipt page still has no install CTA and does not open the web app
- [x] Owner approves the wording on a real text to an app-user number before it ships (same bar as [Share SMS Content & Formatting](#share-sms-content--formatting)) — approved 2026-08-31 on a real text to the owner's app-user number

### Open Questions

- None on audience — owner decided 2026-08-31: both variants get the link; do not force the app to answer.
- ~~Exact wording stays the shipped `Coming? <link>` unless the owner wants a different line now that app users see it too (approve on a real text).~~ — approved 2026-08-31 on a real text to the owner's app-user number; wording unchanged.
- A2P: the campaign already has to mention this link type ([Who's Coming](#whos-coming) open question). This change puts that same link on more messages (app-user texts), not a new link type.

---

## Yes-Only Who's Coming

**Status:** Planned — decided 2026-09-18 in the product conversation that also produced [SMS-Side Hide](#sms-side-hide) and the attending frame (`docs/events-product.md` → Attending, Not Organizing). Revises [Who's Coming](#whos-coming) (shipped 2026-08-28); that section stays as the record of what shipped. Not yet implemented — read both sections before picking this up.

### Problem

Who's Coming shipped with yes/no on every send. The no has no function in the app's frame. The app is for events that survive the recipients' absence — "I'm going to this; let me know if you'd like to join." A no only matters when an event is contingent on the recipients (lunch, hosting): it tells the organizer to replan. Carrying a no slot on every send quietly asserts that contingent frame, and it is what makes a share feel like a DM demanding an answer — the recipient owes a decline, the asker collects rejections, and "unanswered" sits in the Shared with list as a visible snub. The original user story only ever consumed the yeses ("so I can make one group chat of the people who are in").

The no was added at a user request rooted in the contingent frame ("know who's not coming"). The same requester later reported that sharing to acquaintances felt presumptuous — one out-of-frame import producing both the feature and the barrier.

### What we decided (2026-09-18)

- **Yes only.** The response slot becomes yes or empty. No no, no maybe (the maybe line stands). The list is the yeses; at decision time, everyone not-yes is effectively no.
- **The yes is one-time.** Tap → terminal "You're in" state. No flip, no un-yes — the yes inherits the share's own permanence ("sharing is like sending a text — once you send it, you can't take it back"). The asker may already hold the "said yes" push; an un-yes button would pretend retraction works. Changing your mind is a conversation, not a button: text the sharer. This reverses Who's Coming's "Last write wins — you can change your answer anytime" (marked superseded there).
- **Both surfaces, same semantics.** The in-app reply block and the receipt page behave identically: one write ever; a re-tap is the existing reassurance probe (`changed=false`, no re-ping).
- **Asker side.** "Shared with" shows empty / yes. The answer push is only ever "Bob said yes" — the app never delivers a rejection. Freshness gating, `notify_push`, and the hidden-responder skip are unchanged.
- **The stale yes is accepted.** The asker makes the going-chat from the yeses; the chat becomes the source of truth. A yes that quietly rots before the chat exists costs at most a "thought you were in?" — normal human friction, not a data problem.
- **The receipt page survives.** It simplifies on the response axis (one button, no "change your answer anytime") and grows [SMS-Side Hide](#sms-side-hide) on the control axis. It remains the non-app recipient's event surface (details, add-to-calendar, response).
- **One tap, never zero.** The yes stays behind an explicit tap on the page; GET stays inert (SMS/iMessage prefetch and carrier link scanners must never record a yes). Under yes-only a false yes is the most corrupting data the app can hold — the yes-list is the artifact the asker acts on.
- **Contact assumption.** Copy in the family of "Text Ramsey to coordinate" needs no contact info from the page: sharing assumes the recipient can already reach the sharer out of band (`docs/events-product.md` — "you already have their number — text them"). The page never exposes the sharer's number.

### Copy paper trail (for the implementation pass)

The attending frame arbitrates these strings. Review; don't necessarily change:

- Share SMS "Alice wants to go to X with you" — contingent framing.
- In-app "Alice asked — are you in?" — "asked" is the request frame.
- "Sharing is like sending a text — once you send it, you can't take it back" — DM framing (it exists for permanence; the register is a side effect).
- Receipt page "You can change your answer anytime with this link." — dies with the flip.
- `Coming? <link>` SMS line — still the right ask shape; final wording approved by the owner on a real text (same bar as [Share SMS Content & Formatting](#share-sms-content--formatting)).
- The no-group-chat-framing copy rule (owner, 2026-08-28) still binds.

### Open questions for implementation

- Existing `no` values in `sends.response`: migrate to NULL, or keep historical and relax the CHECK? Decide in the migration pass.
- Schema shape: tighten the `sends.response` CHECK to yes-only, or keep the column's domain and stop offering no in the UI/RPC — implementation choice, deliberately open.
- `respond_to_send` rejects non-yes writes; `send-response-notification` loses the "said no" title.
- The in-app reply block's terminal state ("You're in" + coordinate line) mirrors the page.
- `e2e/whos_coming.spec.ts` and `supabase/tests/whos_coming_test.sql` are rewritten for one-time yes. Specs describe intended behavior; the intent changed here by owner decision, so the rewrite is legitimate — record the change in the spec comments.

### What this is not

- Not a maybe, not an RSVP with states, not a guest list.
- Not removing the response slot — the share is still the ask; the answer is just only ever yes.
- Not an un-yes with a notification — retraction is a conversation.

---

## SMS-Side Hide

**Status:** Planned — decided 2026-09-18 in the same conversation as [Yes-Only Who's Coming](#yes-only-whos-coming). Extends [Hide](#hide) to recipients without accounts. Related: [Who's Coming](#whos-coming) (the receipt page), [Notification On/Off](#notification-onoff) (account-level channel toggles), [Share Delivery Status](#share-delivery-status) (the ✕ Unsubscribed surface this avoids).

### Problem

A recipient without the app has exactly one SMS-level out: reply STOP. STOP is Twilio-level and kills everything — every future share text from anyone, including the first-impression text a community migration depends on (`docs/events-product.md` → Community Migration). A person who finds one sharer noisy nukes the whole channel. In-app [Hide](#hide) solves this for account holders; most recipients during internal testing have no account.

### What we decided (2026-09-18)

- **The receipt page carries it.** The per-send `response_token` link already identifies the exact (sender, recipient-phone) pair, so the action is unambiguous with no account and no new SMS copy. The page becomes the non-app recipient's control surface, not just a response form.
- **Present, quiet, bottom.** A line in the family of "Hide events from Ramsey" at the foot of the page — there if you want it, never advertised. Mirrors the in-app posture: contextual, not promoted.
- **One confirm step.** In-app hide confirms first; the page mirrors that. Hide is at least as intentional as the yes on the same page.
- **Reversible from the same place.** The link is stable per send; revisiting after hiding shows the hidden state and offers undo. No account, no new surface.
- **One word: hide.** Same action as in-app hide, second entry point. Not "mute."
- **Silent to the sender.** Hide philosophy, not the STOP precedent: no notification, no status change on the sends row (STOP's "✕ Unsubscribed" stays STOP-only).
- **Hiding changes nothing else.** The send's response slot, delivered copies, and pending shares are untouched; hide only suppresses future notifications from that sender to that phone.

### Storage and the sign-up conversion

In-app hide is keyed on the recipient's account (`hidden_people`: the owner's users row → their `my_people` row for the sender). A non-app recipient has neither, so the SMS-side state is phone-scoped: it hangs off the sender-side relationship (the sender's `my_people` row for that phone) and is checked by `send-notification` alongside the existing `hidden_people` and `notify_sms` checks. The unification point is that one check, not the table.

Owner call 2026-09-18: on sign-up, a phone-scoped hide converts to a full account-scoped hide — the new user's calendar filters the hidden sender's events too, not just the texts. The conversion rides the existing sign-up trigger path (the `deliver_pending_shares` moment). One behavior, one word, two entry points — and for anyone who joins, literally the same row.

### Rejected alternatives (do not re-litigate)

- **Reply-based commands ("MUTE", "Mute Ramsey").** Senders are stable across events, so a sender-scoped reply is unambiguous in a way reply-YES never could be — but: non-users have no contact names, so "Ramsey" can only match senders' `display_name`s (collisions, typos, and renames all fail); recency-scoping ("MUTE" = whoever texted last) has the wrong-sender failure; and any reply path needs new inbound-webhook infrastructure, confirmation texts, and A2P keyword registration. Worst: a mistaken mute silently drops future shares — the sender sees nothing and the recipient assumes the community went quiet.
- **Two links (yes-link + hide-link).** Two capability URLs in one text: longer message, more carrier-filter exposure (own-domain links in cold texts are the top filter risk), and the hide link still needs an inert GET plus a tap — no benefit over one link.
- **One-click yes (GET writes).** SMS/iMessage preview fetches and carrier link scanners would record yeses the recipient never chose. GET stays inert; the yes is open + one intentional tap. (Recorded here because the same prefetch rule is why a hide link can't write on open either.)

### Technical notes for implementation

- `send-response` (`--no-verify-jwt`; the token is the credential) gains the hide write. GET stays inert — hide writes only on explicit tap + confirm (POST).
- `send-notification` checks the phone-scoped hide before queueing SMS — same place as the reserved-555 skip, `notify_sms`, and `hidden_people` checks.
- The sign-up trigger converts phone-scoped hides to `hidden_people` rows.
- Receipt page copy follows the page's conventions: quiet, no group-chat framing (owner copy rule 2026-08-28), hide is neutral, not destructive red.
- SMS bodies are unchanged, so the A2P campaign description is likely unaffected (no new link type, no keywords) — verify at implementation.
- Deploy shape: migration + `send-response` + `send-notification` + receipt page — client and backend move together per the runbook in AGENTS.md.

### Acceptance criteria (draft)

- [ ] The receipt page shows a quiet hide line naming the sender; hiding takes an explicit tap plus a confirm
- [ ] After hiding, `send-notification` sends no further SMS from that sender to that phone; other senders are unaffected
- [ ] The same link shows the hidden state and offers undo; undo restores delivery
- [ ] The sender is never notified and sees no status change on the send
- [ ] On sign-up, the hide materializes as an account-scoped `hidden_people` row (calendar filter included)
- [ ] GET on the receipt URL remains inert — prefetch never writes
- [ ] In-app hide behavior is unchanged

---

## AT Protocol Backend

**Status:** Considering (2026-08-24) — idea stage only, recorded at the owner's request so the idea isn't lost. **Nothing has been designed**: no spec, no schema, no lexicon draft, no migration plan, no prototype. This is not roadmap and not a commitment. Do not implement from this section — if it is ever picked up, step one is a design conversation with the owner, not code.

### What this would be

Move the backend off Supabase onto the [AT Protocol](https://atproto.com/) (the open protocol under Bluesky). The social graph stops being a private database we operate and becomes the open protocol's graph; Events becomes one app among potentially many reading and writing event records on that network. The owner's framing: an open-protocol answer to the Meta model, with Events as one of the first apps on it.

### Why it might be wanted

- The data model is already close to the protocol's shape: every piece of data is subjective, per-user copies, no central source of truth. The protocol's per-user repos ("your data lives in your repo, signed by your key") are the same idea with credible exit built in.
- The events niche on the protocol is vacant: Smoke Signal, the events app that defined the `community.lexicon.calendar.event` lexicon, sunset in July 2026.
- An open graph means other apps could interoperate with event records (and Events with theirs) without anyone operating a Meta-style closed graph.

### Why it's questionable (investigation notes, 2026-08-24)

Facts, not design conclusions:

- **The app's core is private person-to-person sharing, and the protocol is public-by-default.** The non-public extension ("Atproto Spaces") entered open alpha on 2026-08-20 — explicitly not production-ready (breaking changes and data loss expected; stable launch targeted later in 2026). Any port is blocked on this maturing.
- **Phone-number identity, contact matching, pending shares to non-users, and SMS have no protocol equivalent.** They would remain centralized services we operate regardless, so the backend never fully moves.
- **Operational step-up.** Today: one Supabase project plus edge functions. A protocol backend means running an AppView (indexer + API), a push gateway, and the sidecar services above — while still pre-launch.
- **Philosophy tension.** `docs/events-philosophy.md` says "a tool, not a platform." Being a founding app of a network is a platform ambition; adopting this direction would be a deliberate change of identity, not a drift.
- Checked against [Per-User Events (Copy + Follow)](#per-user-events-copy--follow): that migration is neutral-to-positive for this direction (per-user owned rows are closer to the protocol's per-user-repo shape than the shared snapshot table), so this idea is not a reason to block or alter it.

### Decision

Undecided — maybe never. Natural revisit trigger: Atproto Spaces reaching a stable release. Until then, Supabase remains the backend and nothing in this section is actionable.

---

## Recurring Events

**Status:** Considering (2026-08-24) — idea stage only, recorded at the owner's request so the idea isn't lost. **Nothing has been designed.** This is not roadmap and not a commitment. Do not implement from this section — if it is ever picked up, step one is a design conversation with the owner, not code.

### What this would be

Events that repeat (weekly, monthly, and so on) instead of existing only as a single date.

### Why it might be wanted

Some things people share aren't one-offs — a weekly dinner, a monthly meetup. Today each occurrence is a separate event created by hand.

### Decision

Undecided — maybe never. Nothing in this section is actionable.

---

## Provider Matrix Drift Check

**Status:** Considering (2026-09-01) — deferred by the owner; manual agent sweeps of [the provider matrix](docs/link-autofill-provider-matrix.md) (~6-month cadence, runbook embedded in the doc) suffice for now. Recorded so the idea isn't lost — do not build.

### What this would be

A scheduled CI job that re-fetches one canonical event URL per matrix provider, re-runs the mechanical classification (HTTP status + Event JSON-LD present + startDate flavor), and flags rows whose bucket changed. CI runners are datacenter IPs, so results are representative of `og-metadata`.

### Design constraints (if ever built)

- Flag drift, never fail a build — provider changes are external reality, not code regressions.
- Never auto-edit the matrix; a human or agent updates it and bumps the changelog.
- Needs the retry-once rule from the runbook or flaky providers (Ticketweb) will cry wolf.

---

## Adjacent-Month Event Dots

**Status:** Implemented (2026-08-31).

### Problem

The month grid shows greyed overflow days from the adjacent months, but never marks them. The calendar fetches only the visible month's 1st–last day, so an event on a visible overflow day carries no dot until you navigate to that month. "Something's coming next Monday" is invisible without changing months.

### Solution

Fetch the visible grid's full date range (Sunday on/before the 1st through Saturday on/after the last day) instead of the calendar month, so overflow days carry the same accent dot as in-month days.

### Technical Notes

- Client-only: `get_calendar_events` already takes an arbitrary date range — no migration, no RPC change.
- `components/Calendar.tsx`: `getMonthRange` becomes `getGridRange` (week starts Sunday; the app never sets `firstDay`). The fetch effect keys on the month and the grid range is a pure function of it, so fetch caching, pull-to-refresh, and focus refetch are unchanged. At most ~14 extra days of rows per fetch.
- react-native-calendars renders dots on disabled (overflow) days when marked, but colors them from `disabledDotColor`, which the app theme never set — the library default is an off-token grey (design doc §9: a visual decision without a token is a defect). Set `disabledDotColor: theme.accent` so overflow dots match in-month dots; accent also sidesteps the `disabledDot`-overrides-`todayDot` ordering quirk for a marked overflow today.
- `RNCalendar` gets `testID="calendar"` so e2e can address day cells (`calendar.day_YYYY-MM-DD`) and arrows (`calendar.leftArrow` / `calendar.rightArrow`).
- Side benefit: tapping an overflow day already flips the month; its events are now in memory, so the day list no longer flashes "Nothing on this day." while the refetch lands.

### Acceptance Criteria

- [x] An event on a visible overflow day (previous or next month) shows the accent dot, identical to in-month dots
- [x] Overflow days without events stay unmarked; in-month marking unchanged
- [x] Tapping an overflow day with an event flips the month and lists the event (existing behavior preserved)
- [x] Month navigation fetches the grid range (April 2026 → 2026-03-29..2026-05-02)
- [x] Pixel baselines unaffected (the grid is masked in `e2e/visual.spec.ts`)

---

## Archive Received Events

**Status:** Implemented 2026-09-01 — spec owner-approved in discussion 2026-09-01. Supersedes the reverted Remove Event Confirm & Restore (`f6d83fa`, reverted `3d77c2f`, 2026-08-31): instead of confirming an irreversible delete and unlocking re-share, removal of a received event becomes reversible.

### Problem

Removing is the only visibility control a recipient has, and it is irreversible. A mis-tap (even through the existing confirm dialog, shipped 2026-08-07 in `e33213b`) destroys the recipient's copy with no self-recovery: the share sheet locks already-shared people and the sender cannot see the recipient's calendar (RLS), so "can you send it again?" is a dead end. The confirm guards irreversibility; it does not fix it.

### Solution

Make removal of a received event reversible — **Archive** — and keep true **Delete** for events you created:

- **Received events** (`from_user_id IS NOT NULL`): the detail screen shows Archive instead of Remove Event. Neutral styling (not destructive — the act is reversible, design doc §3) and no confirm dialog (nothing irreversible to confirm). The event leaves the calendar; the row is kept. There is no delete path for received events.
- **Self-created events** (`from_user_id IS NULL`): Delete stays exactly as today — red, confirmed, permanent — and they never enter the archive (archiving your own creation is meaningless: who is it from that you're archiving?).
- **Archived screen** (the drawer): one screen listing archived received events — upcoming first (nearest date at top), then past (most recent first). Restore is the only action; there is no remove-forever anywhere for received events.
- **Entry point:** a plain-words "Archived" link at the foot of the calendar screen, below the selected day's list, present only when the archive is non-empty. No badge, no count (design doc §9). The link's appearance after an archive is the confirmation feedback (§6 — structural, never auto-dismisses).
- **Conditional say-No prompt:** archiving an *upcoming* received event whose Who's Coming answer is NULL or Yes offers to tell the asker (below). Past events and already-No answers archive silently.

### Technical Notes

- **Schema:** `ALTER TABLE public.events ADD COLUMN archived_at timestamptz` (nullable); `get_calendar_events` gains `AND e.archived_at IS NULL`. One migration + SQL tests.
- **Write path:** a new `set_event_archived(p_event_id uuid, p_archived boolean)` RPC (SECURITY DEFINER, owner-only, idempotent). It must NOT go through `save_event`: a field-changing save sets `frozen` and cascades, and archiving is neither an edit nor the end of following — an archived row keeps following its sender (edits still land; unarchive later and you see current values).
- **Classification boundary:** `from_user_id` survives the sender deleting their event row (only `from_event_id` is SET NULL), so a sender-removed received event still shows Archive — deliberate: sender removal is invisible to the recipient, and a button that silently changed consequence would be spooky. When the sender deletes their whole account, `from_user_id` is also scrubbed (attribution disappears by design), so the orphan shows Delete — accepted corner (owner call 2026-09-01): rare and harmless (the sends and the answer slot are already gone, the event is static, and you can re-add it yourself if wanted). No provenance flag.
- **Say-No prompt:** after the archive write lands, when `event_date >= today` and the answer is NULL or Yes — a dialog via `lib/dialogs.ts` (renders on web): NULL → "Taken off your calendar. Let X know you're not in?"; Yes → "X still has you down as coming — change it to No?"; buttons "Tell X no" / "Not now". The affirmative is the widget's own write — `respond_to_send(p_event_id, 'no')`, with the changed-flag driving the fire-and-forget `send-response-notification` — so the asker push follows the existing freshness rules. The archive stands even if the No write fails (standard `showAlert`, no rollback). Rationale (owner, 2026-09-01): "get this off my calendar" users never return to the event screen, so the answer rides the archive moment or it never happens.
- **Detail screen:** archived rows still load by id (push deep links keep working); the action slot shows Restore instead of Archive. The calendar's day list and dots never show archived rows.
- **Drawer query:** own rows with `archived_at IS NOT NULL`, ordered `event_date >= today` ascending first (nearest at top), then `event_date < today` descending; attribution via the same live `from_user_id` → `my_people`/`users` join as the calendar. Hide filters the calendar, not the drawer (you chose to archive; the drawer is yours).
- **Who's Coming is otherwise untouched:** answering No in the widget never archives (owner call — let the user pick), and the asker's "Shared with" list and answers are unaffected by archive/restore. No notifications on either action.
- **Re-share-after-delete is absorbed:** recipients can no longer hard-delete received events, so the sender-side dead end that motivated `get_completed_sends` mostly evaporates; the reverted design stays in git history if permanent-delete re-share ever earns it.
- **Parked as a separate feature:** telling recipients when a sender removes an event (would make sender removal visible for the first time — its own product decision).
- **Non-goals:** no auto-purge, no search/filter in the drawer (month groupings only if volume ever earns them), no per-day archive scoping (recovery must not require remembering the date), no changes to sends/notifications.

### Acceptance Criteria

- [x] Received event detail shows Archive (neutral styling); tapping removes the event from the calendar with no confirm dialog
- [x] Self-created event detail keeps Delete (red, confirmed, permanent); self-created events never appear in the archive (enforced server-side: `set_event_archived` rejects `from_user_id IS NULL` rows)
- [x] A received event whose sender deleted their row still shows Archive; an account-deletion orphan shows Delete
- [x] "Archived" link shows at the foot of the calendar only when the archive is non-empty, and opens the Archived screen
- [x] Archived screen orders upcoming nearest-first, then past most-recent-first; Restore returns the event to its date and removes it from the drawer
- [x] Archiving an upcoming received event with answer NULL/Yes shows the say-No prompt; "Tell X no" records No (asker notified per Who's Coming rules) and completes the archive; "Not now" archives silently
- [x] No prompt for past events or an existing No answer; widget No never archives
- [x] Archived rows keep following (sender edits still land); no notifications on archive/restore; the asker sees no change
- [x] Push/deep link to an archived event opens its detail screen with Restore
- [x] Works on web (dialogs via `lib/dialogs.ts`) and native; fast checks + a Playwright spec per the verify bar

Implementation notes (2026-09-01): the say-No prompt resolves the answer slot fresh at archive time (gated on `from_user_id`, which calendar previews carry), so a fast tap off the calendar can never skip it. The no-delete path for received events is delivered by the UI per the Technical Notes; the RLS delete-policy hardening was tried, restored on live, and deliberately dropped (see Coordination Notes — `20260901000003` reverts it in the migration chain so scratch DBs match the shipped reality).

### Coordination Notes

- **2026-09-01 (delete-policy hardening went live early; restored).** The branch's migrations `20260901000001_archive_received_events` and `20260901000002_archive_delete_hardening` were applied to the live project before the client shipped. The hardening (`events_delete_own` gaining `AND from_user_id IS NULL`) immediately bound every client — including the production app, where received events still show **Remove Event** — so recipients' removes silently no-opped (204, zero rows) and `e2e/share.spec.ts` went red. The live policy was restored to the repo state (`USING (owner_id = auth.uid())`); the `archived_at` column and `set_event_archived` RPC remain live (additive, harmless to the shipped client). Backend and client must move together (AGENTS.md runbook): when this feature merges, if the RLS hardening is still wanted as defense-in-depth alongside the UI change, re-apply it as a **new** migration — the already-recorded `20260901000002` will not re-apply. The approved Technical Notes deliver "no delete path for received events" via the UI (Archive replaces Remove Event); the policy hardening is optional belt-and-braces, not load-bearing.
- **2026-09-01 (hardening deliberately dropped at merge).** With the production-breakage window demonstrated above and the ship-it protocol carrying no migration-timing step, the RLS hardening is not worth its coordination cost: the UI never renders Remove Event on a received row (pinned by Jest, e2e, and preview provenance), and `set_event_archived` itself rejects self-created rows server-side. `20260901000003_archive_delete_policy_restore` re-creates `events_delete_own` as owner-only in the migration chain, so local scratch DBs and any future fresh project match the live policy instead of silently drifting (the local-vs-live gap called out above).

---

## Hide Confirmation & People Settings Sheet

**Status:** Implemented (2026-09-01) — spec owner-approved in discussion 2026-09-01. Amends [Hide](#hide) (the action gains a confirm) and the People screen chrome (the footer becomes a gear-opened sheet). Related: [Display Names](#display-names) and [Notification On/Off](#notification-onoff) (their footer entry points move into the sheet), [Touch Targets & Footer Safe Area (People Screen)](#touch-targets--footer-safe-area-people-screen) (the footer this removes).

### Problem

Two owner-reported friction points from the same moment (2026-09-01):

1. **Hide fires instantly.** Tapping "Hide {name}" on a shared event hides the person with no confirmation and navigates away — the only consequential action in the app without a confirm. Remove person, Delete circle, Sign out, and Delete account all confirm; Hide is the outlier.
2. **Hidden people are undiscoverable.** The "Hidden" section renders only once a hidden person exists, and then as the footer of the people list — below the fold under a full list. The owner hid someone and could not find where to undo it, despite having built the screen.

### Solution

**1. Confirm the hide.** Tapping "Hide {name}" on the event detail screen opens a confirm dialog before anything writes:

> **Hide {name}?**
> You won't see events they send you, and their shares won't notify you. They aren't told — you can unhide them anytime from My People.

Buttons: Cancel / Hide. The Hide button is **not** destructive-red: red is reserved for remove/delete with real consequence (design doc §3), and hide is reversible with zero data loss. Unhide stays confirm-free — it is restorative. Post-hide behavior is unchanged (navigate back off the now-filtered event).

**2. Give Hidden a permanent, labeled home — and consolidate the footer.** The People screen footer (Notifications / Your name / Sign out / Delete account — four stacked text rows of permanent chrome for set-once and rare actions) collapses into a single gear button in the People header, opening a **Settings** sheet. The sheet holds, in order:

- **Your name** — a row showing the current name; opens the existing name-edit modal (closing the sheet first — no stacked modals).
- **Notifications** — the existing push/SMS switches, inline in the sheet.
- **Hidden people** — an always-visible section (this is the discoverability fix): header "Hidden" with a count when non-empty ("Hidden (2)"), the list with Unhide, or a quiet "No hidden people" line when empty.
- **Sign out** and **Delete account** (red, last) — unchanged behavior, one tap deeper.

The "Hidden" section leaves the people list's `ListFooterComponent`; the footer itself disappears, giving the list the space back.

Rationale for the gear living on the People screen and not the calendar header: everything in the sheet is account/people-domain, and the calendar header is protected chrome (theme swatch + `?` only). The design doc's own precedent applies — the theme-swatch drift note (§7): permanent rows spend chrome that set-once actions haven't earned.

### Technical Notes

- Dialog via `showConfirm` in `lib/dialogs.ts` (native `Alert.alert`; `window.confirm` on web) — the same helper as the other confirms, so e2e can drive it.
- Gear: Ionicons `settings-outline` in the People header (top-right, left of Add), tinted by a role token (conventions: vector icons, never emoji; `accessibilityLabel` since the icon has no visible text; 44pt target).
- Sheet: the existing `pageSheet` Modal pattern already used for Notifications/name-edit on the People screen, with `onRequestClose` wired to Close (conventions — KI-009/KI-012).
- What hide does, for the copy's honesty (all shipped behavior, unchanged here): their events are filtered from the calendar server-side (the `get_calendar_events` hide join), not deleted; `send-notification` skips both push and SMS to the hider; the hidden person is never told and can still share; unhide restores everything. `hidden_people.person_id` cascades on `my_people` delete, so Removing a person also unhides them — hidden ⊆ people today, but the sheet makes the home structural rather than list-length-dependent.
- Vocabulary stays "hide", never "block" — [Hide](#hide) §Philosophy records the word as intentional (one-directional, silent, no social signal). True block semantics would be a different feature.
- Test moves: `__tests__/app/app/people.test.tsx` and the e2e specs that drive the footer buttons (`people`, `display-name`, `smoke`, `whos-coming`, `edit-propagation`) open the sheet first; `e2e/hide.spec.ts` gains the confirm step; new spec coverage for the sheet's open/close and the Hidden section's empty and populated states.
- Verify bar: fast checks + a new or updated Playwright spec on desktop Chrome per AGENTS.md.

### Acceptance Criteria

- [x] Tapping "Hide {name}" shows the confirm dialog before any write; Cancel changes nothing and stays on the event
- [x] Confirm copy names the consequence (no events from them, no share notifications), the silence (they aren't told), and the undo path (unhide from My People)
- [x] The confirm button is not destructive-red; Unhide has no dialog
- [x] Confirming hides exactly as today: their events leave the calendar, their shares don't notify, and the app navigates back
- [x] People header shows a gear; the footer (Notifications / Your name / Sign out / Delete account) is gone. Owner 2026-09-02: the gear sits too close to Add — [KI-017](manual-tests/known_issues.md), not a blocker.
- [x] The gear opens a Settings sheet holding Your name, Notifications (push/SMS switches), Hidden people, Sign out, Delete account — each behaving exactly as its footer predecessor
- [x] The Hidden section is visible in the sheet whether or not anyone is hidden (quiet empty state when none); Unhide works from there
- [x] The people list no longer renders the Hidden section at its foot
- [x] Works on web (dialogs via `lib/dialogs.ts`) and native; fast checks + Playwright per the verify bar

### Open Questions

- None

---

## Design System Consolidation

**Status:** Implemented 2026-09-02 (picked up 2026-09-01). All four phases landed: Phase 1 (event detail + the two grammar-D modal headers) and the conventions/holistic-review rules shipped 2026-09-01; Phases 2–3 (add/edit + auth form grammar, share/people/archived, verify's wrong-number exit, onboarding, one retry color) plus the baseline regeneration landed 2026-09-02; Phase 4 was verification-only — the calendar header already met the grammar (real 44pt targets throughout, §7-designed swatch/help/FAB shapes), so no pixels moved. One anomaly recorded as [KI-016](manual-tests/known_issues.md) (CI-only "Hide this person" in the event-detail render; predates this feature, never reproduced locally). Richer Link Autofill's form-grammar gate is now satisfied. Recorded 2026-09-01 from the app-wide UX pattern audit — [manual-tests/ux_pattern_audit_2026-09-01.md](manual-tests/ux_pattern_audit_2026-09-01.md) (per-screen inventories, severity-ranked findings UX-01…UX-27, each marked DERIVED/JUDGMENT with its basis cite). Owner rulings 2026-09-01: **scope approved — "make the entire app coherent"**; this entry **absorbs** [Button Size & Clickability](#button-size--clickability) (now Superseded; its native feel pass rides these phases, KI-008 in Phase 3); the event-detail measure collapses to the app-wide full-width grammar (the centered ceremonial title stays — owner-reserved); the Paper contrast cluster (UX-14/15/16) is **resolved** — token values moved to satisfy §3's ≥4.5:1 sentence (see Technical Notes); UX-20 was split out as [KI-015](manual-tests/known_issues.md) for a separate fixer agent; UX-13 (location-row color) resolved — `linkText` shares the accent's value in both themes and the location row wears it. Related: [Touch Targets & Footer Safe Area (People Screen)](#touch-targets--footer-safe-area-people-screen) (the 2026-08-15 44pt pass, which covered one screen). **Sequencing: the form-grammar work (Phase 2) must land before [Richer Link Autofill](#richer-link-autofill) starts** — that feature rebuilds the add/edit forms, and building it on today's drifted form grammar would bake the drift in.

### Problem

The design language defines color roles, a type scale, and a radius spectrum, but nothing enforces them at the component level, so every screen invented its own grammar. The audit (at `91ff1e2`) found:

- **Four header/back grammars** across the seven visible `router.back()` call sites — floating hitSlop-only "Back" text (event detail, archived), bordered bars with real 44pt text actions (share, people), bordered bars with hitSlop-only actions (add/edit), and bordered bars with no target expansion at all (PeoplePicker, ManualAddPersonModal — ~22px targets, and the manual-add modal is the web path). Auth screens have no header grammar; verify has no exit at all (UX-04).
- **Five button-text sizes (15/16/18/20) and button radii from 8 to 16**, both off the §4/§5 scales — the event detail screen stacks four same-geometry jumbo buttons (20px/600, r16) differentiated only by fill, so the primary action competes with three equals (Gestalt similarity; HIG's one-high-emphasis-action rule). §4 defines no button-label rung, which is how the drift was invited.
- **Sub-44pt visible targets on the most-tapped navigation chrome** — hitSlop expands the touchable area but the visible target stays a 16px word; "Open link" has no expansion at all (~18px, under even WCAG 2.5.8's 24px floor).
- **Color-role drift** — the location row spends `accent` on a functional link (2.83:1 in Paper, failing §3's own contrast sentence; the Location spec and §3 currently disagree), the people retry line spends `destructiveLink` on information, and selection glyphs split between the §6 circle and ✓.
- **One screen over the choice-count line** — event detail presents up to 12 simultaneous touch targets (Hick).

Each screen passes review alone; the system drifts because `check-conventions.mjs` watches colors, dialogs, timeouts, and modal chrome — nothing visual-structural.

### Proposed Solution

Three pieces, adopted worst-first:

**1. `components/AppHeader.tsx` — one header grammar.** A real 44pt bar (the bar and each action carry `minHeight: 44` — visible targets, never hitSlop-only): chevron-back icon + destination label on the left, centered 18px/600 title, right slot for the primary text action. Fixed left-control vocabulary: chevron + label for navigation, **Cancel** for abandoning edits, **Close** for dismissing sheets, **Done** after a completed send. Replaces grammars A–D on every pushed screen and sheet.

**2. A button-tier component set** — exactly three tiers, none accepting fontSize/borderRadius overrides:

- `PrimaryButton` — `primaryButtonBg` fill, 16px/600 label (assigned to §4's Body rung), radius 12, minHeight 48. One per view.
- `SecondaryButton` — `surfaceSecondary` fill, same geometry.
- `QuietDestructiveLink` — `destructiveLink` text action with a real 44pt target, for Remove/Delete row actions and footer entries (the pattern people's `textAction` already pioneered).

Named `IconButton` (44×44, r10) and `Chip`/`Pill` (fully rounded) components cover the remaining legit shapes. The event-detail action stack becomes: primary Share, secondary Edit, quiet Archive/Restore, Hide demoted out of the jumbo row — one high-emphasis action per view.

**3. Phased adoption, worst-first.**

- **Phase 1 — event detail** (`app/(app)/event/[id].tsx`): AppHeader, tiered action stack, one content measure. (The location-row restyle to `linkText` already landed with the UX-13 ruling — a visual no-op under the merged values.) Plus the two grammar-D modal headers (PeoplePicker, ManualAddPersonModal) — the worst targets in the app.
- **Phase 2 — add/edit forms**: AppHeader + one input grammar (16px text, r12 everywhere). Lands before Richer Link Autofill starts. (The edit screen's Remove-on-received-events bug is NOT part of this phase — it's [KI-015](manual-tests/known_issues.md), a standalone fixer task; if it ships first, this phase inherits the gate.)
- **Phase 3 — people, share, archived, verify**: AppHeader everywhere, retry/error grammar unified (one layout, one color — audit UX-17/UX-23), verify gains a wrong-number exit (UX-04), ThemedSwitch sizing (KI-008).
- **Phase 4 — calendar header**: protected chrome (swatch / `?` / People / `+`) stays; target and grammar normalization only.

Every phase that touches a pixel-baselined screen (sign-in, onboarding, calendar, add-event, event detail, edit-event) regenerates baselines via the **Regenerate visual baselines** workflow — never a locally regenerated mobile-safari baseline.

### Technical Notes

- **New `check-conventions.mjs` rules** (each with the `conventions-ok` escape hatch, matching the existing nine):
  - **fontSize cap** — flag `fontSize` outside the §4 scale: allow 12–18 and 28–32; flag 19–27 and anything over 32. Kills the 20px/24px drift class without needing to know context.
  - **borderRadius spectrum** — flag numeric `borderRadius` outside 4–12 unless the same style object sets a matching `width`/`height` of `2 × radius` (the pill heuristic: chips, FAB, help button, swatch) or carries `conventions-ok`. Kills r16 buttons and r8 inputs.
  - **No bare Back text buttons** — flag a `TouchableOpacity`/`Pressable` whose text child is `Back` outside `components/AppHeader.tsx` (post-action programmatic `router.back()` calls are unaffected). Lands with Phase 1, enforcement flipping on as screens adopt AppHeader.
  - **Selection glyph** (code-review rule first, lint if a clean heuristic emerges): ✓ means confirmed/done (§6); selection is the circle. PeoplePicker and the circle editor are the known violators (UX-09).
- **The standing convention** — proposed text for AGENTS.md / the project rules, a per-task holistic definition of done:

  > **Holistic screen review (per task).** Before pushing, re-open every screen your change touched and check it against the UX checklist dimensions: header/back grammar, button tiers, ≥44pt visible targets, one content measure, §3 color roles, consequential-action confirms, target count. Fix holistic regressions your change introduced, in scope. If the screen already violates a dimension beyond your scope, flag it in FEATURES.md — never ship the local win at the screen's expense. `npm run test:conventions` is the floor, not the ceiling.

- **Palette-level findings are resolved, not in this feature's scope.** The Paper contrast cluster (accent-as-text 2.83:1, selected-day text 3.03:1, destructive-on-destructiveBg 3.99:1 — audit UX-14/15/16) was fixed 2026-09-01 per the owner ruling "use whatever the design language says": §3's ≥4.5:1 sentence is the law, so the Paper values moved (`accent`/`calendarSelected`/`calendarTodayText` `#c8871e → #96680a`, `destructiveText`/`destructiveLink` `#c2482f → #b4402a`; Evening untouched — it already passed) and the §3 table was re-synced (closing UX-19 as well). The component set must still not hard-code around color.
- **Remaining audit minors fold in per the whole-app coherence ruling (2026-09-01):** the privacy-link token question (UX-18) and the destructive-verb vocabulary (UX-22) land with Phase 3's cleanup; the receipt-page dialect (UX-25) stays a separate follow-up sweep — `receipt/` is its own Pages deploy, not app code.
- **Tests:** Jest coverage for the new components; the existing e2e suite drives the same flows through the new chrome (selectors may need updating — strengthening assertions is fine, weakening is not); visual baselines regenerated per phase via CI.
- **Verify bar:** fast checks + a new or updated Playwright spec per phase, desktop Chrome locally, per AGENTS.md.

### Acceptance Criteria

- [x] `components/AppHeader.tsx` exists; every pushed screen and sheet uses it; no bare "Back" text buttons remain (lint-enforced); verify has a wrong-number exit
- [x] The three-tier button set exists; event detail's action stack is primary Share + secondary Edit + quiet Archive/Remove; no 20px button text or r16 buttons remain (lint-enforced)
- [x] Every header/modal action has a real 44pt visible target without hitSlop (PeoplePicker and ManualAddPersonModal included)
- [x] Add/edit forms consolidated to one input grammar before Richer Link Autofill starts; edit-event no longer offers Remove Event on received rows (KI-015, shipped 2026-09-01)
- [x] `check-conventions.mjs` gains the fontSize cap, borderRadius spectrum, and bare-Back rules; fast checks green
- [x] Location-row color resolved per the owner's UX-13 ruling
- [x] Visual baselines regenerated per touched screen (CI-rendered actuals from run 33575687270 via the documented `visual.spec.ts` fallback — the workflow-dispatch path's equivalent); full suite green on every phase
- [x] The holistic-screen-review convention text lands in AGENTS.md / project rules with Phase 1

### Open Questions

- ~~Does this absorb Button Size & Clickability~~ — resolved 2026-09-01: yes, absorbed (owner: "make the entire app coherent").
- ~~The event-detail content measure~~ — resolved 2026-09-01: the 600/400/centered mix collapses to the app-wide full-width grammar; the centered ceremonial title stays (owner-reserved).
- ~~UX-13 location-row color~~ — resolved 2026-09-01 (owner): the accent/linkText relationship must be identical across themes, so `linkText` shares the accent's value in both themes and the location row wears `linkText` (a visual no-op under the merged values). §3 records the ruling.
- ~~Exact pill heuristic for the radius lint~~ — resolved 2026-09-01: the style-local `2 × radius` match shipped in the conventions rule (chips, FAB, help button, swatch pass; everything else must sit in 4–12).
- ~~Whether the selection-glyph rule graduates from code review to lint~~ — resolved 2026-09-02: stays a code-review rule; no clean lint heuristic emerged, and the two known violators (PeoplePicker, circle editor) now use the §6 circle.

---

## Beta Signup Pipeline

**Status:** Implemented (2026-09-03; spec owner-approved same day). Live: the form is https://events-landing.pages.dev/signup.

As-built amendments to the approved spec (all owner-decided or smoke-driven, 2026-09-03):

- **Status copy is "closed beta" (2026-09-05).** The signup eyebrow reads "Events closed beta". CTAs stay "Get the beta" / "Join the beta"; the share-SMS invite line is unchanged. One privacy-policy link, next to the form disclosure — the footer duplicate is gone.
- **Heard-from field (2026-09-05).** The form asks "How did you hear about Events?" (required free text, 200-char cap). The value lands on `beta_signups.heard_from` and on a second line of the owner SMS. See [Beta Signup Heard-From](#beta-signup-heard-from).

- **The form lives in the landing project**, not a separate `beta/` site: `landing/signup.html`, served at `events-landing.pages.dev/signup` (Pages clean URL), deployed by the existing `npm run deploy:landing`. Owner call when planning surfaced the drift risk of two "get the beta" destinations. The landing page's mailto CTA was replaced by a link to the form only after the live form was verified end-to-end (owner constraint: the mailto stays up until the form is ready); the owner email stays as a quiet fallback line.
- **The Bot learns by push trigger, with a polling backstop** (amended 2026-09-04 — owner call after the polling model shipped): on any Android-carrying signup, `beta-signup` POSTs a fire-and-forget wake event (no PII — just the row id) to `BETA_BOT_TRIGGER_URL` (optional bearer `BETA_BOT_TRIGGER_KEY`), bounded at 5s so a hung trigger never fails a signup; unset secret = polling-only mode. The Bot's scheduled routine drops to an hourly backstop that self-heals a missed trigger. The Bot's two shared-secret routes are unchanged: `GET /functions/v1/beta-signup/pending-android` lists pending Android Gmail adds; `POST /fulfill-android` records fulfillment and sends the completion SMS. Both fail closed when `BETA_BOT_SECRET` is unset.
- **Phone is not collected from iOS-only signups** (the spec's lean).
- iOS poller details the smoke run pinned down: the acceptance watch is `GET /v1/users?filter[username]=…` (there is no `filter[email]` on `/v1/users` — a 400 in the first smoke run); the beta-group add goes through the `betaTesters` resource (create-with-group-relationship for new testers, relationship POST for existing ones — `users` ids are not `betaTesters` ids) and marks `added` only after a membership read-back (`/v1/betaTesters?filter[email]=…&filter[betaGroups]=…`), because Apple's 409/422 on those endpoints is ambiguous; the invite pins `allAppsVisible: false` + `provisioningAllowed: false` alongside `visibleApps`.
- The poller is `--no-verify-jwt` gated by its own `BETA_CRON_SECRET` (the de-facto cron posture on this project — cleanup-people's job also sends only the shared secret), scheduled as pg_cron job `beta-ios-fulfill` (`* * * * *`). Deploy smoke also found `pg_net` was not installed — every cron job had been failing; created the extension.
- Dedup is backed by unique indexes on `apple_email` / `play_email` / `phone` (a 23505 maps to the idempotent `existing` response); a fully-failed row is revived in place on resubmit instead of locking the person out.

### Problem

Beta access is owner-gated by hand. The share SMS tells interested people to email the owner, who then works two consoles manually per person: App Store Connect (invite as Marketing scoped to Shared Events → wait for them to accept → add to the Team (Expo) internal group → Apple emails the TestFlight invite) and Play Console (add their Play Store Gmail to the internal track's email list, then relay the opt-in link and the paste-in-Chrome instructions — Google emails testers nothing). Every step waits on the owner's availability, so testers sit idle between emails. At ~3 friends this is tolerable; toward the 100-seat internal caps it is a bottleneck, and the same pipeline is needed again for external testers later (see the last Technical Notes bullet).

### Proposed Solution

A self-serve signup form, linked from the share SMS's signup line, feeding an automated fulfillment pipeline. The tester never talks to an agent; the confirmation screen and the stores' own emails carry the instructions.

- **iOS — fully automatic, no browser agent.** The App Store Connect API does the whole flow: `POST /v1/userInvitations` (role MARKETING, `visibleApps` = Shared Events only) fires within a minute of submit → Apple emails the tester the account invite → once the tester accepts (the one human-paced step), a poller notices and adds them to Team (Expo) → Apple emails the TestFlight invite. The owner's delay is removed from the loop entirely. Uses the existing ASC Admin Team Key already in secrets (`EXPO_ASC_*`, mirrored to function secrets `ASC_*`).
- **Android — agent-assisted, because Google left an API gap.** The Play Developer API's `edits.testers` resource manages Google Groups only — the Console UI's email lists have no API at any scale. A Grok Bot (xAI's persistent-cloud-computer agent, available via the owner's Cursor subscription) is taught the task once — "add this Gmail to the internal testing tester list in Play Console" — and runs it per signup, signed into a **dedicated least-privilege Google account** invited to Play Console with only tester-management permissions (never the owner's primary Google; Grok Bot's shared-computer model makes every login visible to every Bot). When the Bot records fulfillment through a shared-secret webhook, the pipeline sends the tester **one SMS from the app's Twilio number** carrying the `internaltest` opt-in link and the paste-in-Chrome instructions (owner approved a link in this SMS 2026-09-03 — a requested onboarding message, not a share notification; the no-links rule is untouched for shares).
- **No completion message for iOS** — Apple's two emails do the work; the form's confirmation screen sets expectations per platform (iOS: two Apple emails are coming, accept the first; Android: a text with your link is coming).
- **Abuse posture (owner call 2026-09-03):** no approval gate. Rate limiting on the submit endpoint + an SMS to the owner per signup. The audience is friends-of-friends arriving via the share SMS, the tracks cap at 100, and the web app is already reachable.

### Technical Notes

- **Form:** `landing/signup.html` in the `events-landing` Pages project (as-built amendment above) — never the web app. Fields: first name, last name (ASC invites require both), platform (iPhone / Android / Both), Apple ID email (iOS), Play Store Gmail + phone (Android — the completion SMS needs a number), and how they heard about Events (required free text — [Beta Signup Heard-From](#beta-signup-heard-from)). Platform-conditional fields, inline validation errors, platform-specific confirmation copy rendered client-side. Design language ported 1:1 from `constants/Colors.ts` with the theme swatch and no-flash bootstrap, same as the landing index.
- **Table:** `beta_signups` (migration `20260903000001`, heard-from `20260905000001`) — service-role only (RLS enabled, zero client policies), per-platform status state machines (`ios_status`: pending → invited → accepted → added; `android_status`: pending → added; both can land on `failed` + error text for diagnosis), platform/field coherence CHECKs, unique indexes on the three identity fields. `heard_from` is nullable for pre-column rows. SQL tests: `supabase/tests/beta_signups_test.sql`.
- **Edge function `beta-signup`** (`--no-verify-jwt`, the `send-response` pattern): validates + normalizes input (E.164 phone via a US-default port of `lib/contacts.ts` behavior in `_shared/betaSignup.ts` — Jest-pinned, isPossible-lenient so reserved 555 numbers normalize; email syntax; required `heardFrom`), rate-limits (3 per identity per 24h, 50 global per 24h), dedups, inserts or revives the row, SMSes the owner per signup via Twilio (`BETA_OWNER_PHONE`) with a `Heard from:` line, and exposes the Bot's two shared-secret routes. The Android completion SMS body is also built in `_shared/betaSignup.ts` (Jest-pinned, GSM-7-safe, STOP footer). CORS headers per the edge-function gotcha in AGENTS.md, plus `x-beta-bot-secret`.
- **iOS fulfillment:** `beta-ios-fulfill` (pg_cron every minute, `x-cron-secret` = `BETA_CRON_SECRET`, fails closed) advances the iOS state machine through the ASC API — details in the as-built amendments above. The ES256 JWT is minted per run from the `.p8` in function secrets (`ASC_KEY_ID` / `ASC_ISSUER_ID` / `ASC_PRIVATE_KEY_P8` — the same Admin Team Key as EAS submit; Admin role required for `userInvitations`), 19-minute expiry. `sendSms`/`isReservedTestPhone` are extracted to `_shared/twilioSms.ts` (behavior-identical; send-notification imports it).
- **SMS invite line:** `SIGNUP_INVITE_LINE` in `supabase/functions/_shared/smsBody.ts` points at the form URL (`Want to invite your friends to things too? Get the beta: https://events-landing.pages.dev/signup`); the Jest body-shape assertions updated with it. [SMS Links at Launch](#sms-links-at-launch) is untouched — this replaced only the internal-testing email CTA. Strip switch if carriers hate the link: revert the constant and redeploy send-notification.
- **Deploys (as run 2026-09-03):** migration via `npx supabase db push` (needed the DB-password rotation from the AGENTS.md runbook for the cli_login_postgres bug); functions via `npx supabase functions deploy beta-signup --no-verify-jwt` and `… deploy beta-ios-fulfill send-notification --no-verify-jwt`-style per-function flags; secrets via `npx supabase secrets set`; the cron job via the Management API query endpoint; the form via `npm run deploy:landing`.
- **Why not a browser agent for iOS too:** the ASC API is official, deterministic, and uses credentials already in the secret store; browser automation of App Store Connect would be flakier and would put an Apple ID session on the Bot's shared computer for zero benefit. The Bot exists solely for the Play email-list gap.
- **External-tester future (>100, both stores hard-cap internal at 100):** the same form/table/pipeline carries over — iOS fulfillment becomes a gated TestFlight public link (external testing, Beta App Review per version), Android stays the Bot (closed tracks still use email lists / Google Groups; lists have no API, and consumer Groups have no add-member API without Workspace). Bonus: Play closed-track testing counts toward the personal-account 12-testers-for-14-days production-access rule; internal-track time explicitly does not.

### Acceptance Criteria

- [x] Form live on its Pages URL (`/signup` on events-landing); invalid submissions get inline errors; confirmation shows platform-specific next steps (iOS: two Apple emails; Android: text incoming + Chrome instructions) — e2e/beta.spec.ts, run against the live deployment too
- [x] iOS: ASC invite fires within one poll cycle of submit (verified live with a smoke row — the invitation was created, then cancelled in cleanup); the accept→add path is wired and verified as far as a non-accepting email allows (honest 409 detail); first real iOS signup completes the proof
- [x] Android: the webhook flips `android_status` and the completion SMS path fires (verified live: 555-number SMS skipped by design; idempotent retry sends nothing). The Grok Bot skill itself is owner-wired (see STATUS.md → Testers)
- [x] Owner receives an SMS per signup (verified live during the smoke); rate limiting blocks scripted abuse (3/identity/24h, 50 global/24h); no approval gate
- [x] Share SMS invite line carries the form URL, not the owner's email; Jest body-shape tests updated
- [x] `beta_signups` RLS covered by SQL tests (22 assertions); fast checks green; STATUS.md tester section updated

### Open Questions

- ~~Pages project name / form URL~~ — resolved: `events-landing.pages.dev/signup` (form lives in the landing project).
- ~~How the Grok Bot learns about new Android signups~~ — resolved: the Bot polls `pending-android` (fully hands-off).
- ~~Whether phone is collected from iOS-only signups~~ — resolved: no.

---

## Beta Signup Heard-From

**Status:** Implemented (2026-09-05).

A one-field amendment to [Beta Signup Pipeline](#beta-signup-pipeline). The original landing mailto already asked "who told you about Events"; the self-serve form dropped that prompt. The owner wants it back — on the form, and in the per-signup SMS.

### Problem

Every signup texts the owner (the no-gate tripwire), but the text only carries name, platform, and email. There is no record of how the person found the app — friend-of-a-friend vs a share SMS vs something else — so the owner cannot tell which channel is actually feeding the beta.

### Solution

One required free-text field on `landing/signup.html`: "How did you hear about Events?" Stored on `beta_signups.heard_from` (nullable for rows that predate the column). The owner SMS appends a second line, `Heard from: …`. No dropdown, no analytics — the same provenance prompt the mailto already asked for.

### Technical Notes

- Column: `heard_from` (migration `20260905000001`) — `text`, nullable (existing rows stay valid), CHECK rejects blank and >200 chars. The form and `validateBetaSubmission` require it on new submits; revive writes the new value.
- SMS: `buildOwnerAlertBody` adds the line. User text is flattened to one line (newlines → spaces) so the alert stays two lines. The template stays GSM-7; the person's own words may not, and a long answer can price at two segments — accepted for an owner-only alert.
- Payload field: `heardFrom` (camelCase, same as `firstName`). E2e: `e2e/beta.spec.ts`. Jest: `__tests__/edge-functions/betaSignup.test.ts`. SQL: `supabase/tests/beta_signups_test.sql`.
- Deploys must move together: migration, then `beta-signup` (`--no-verify-jwt`), then `npm run deploy:landing`. The live form talks to the live function; requiring the field in the function before the form is out 400s existing submits.

### Acceptance Criteria

- [x] Form shows the field; empty submit gets an inline error and never reaches the API
- [x] Valid submit POSTs `heardFrom`; confirmation is unchanged
- [x] Owner SMS includes a `Heard from:` line with the submitted text
- [x] Existing `beta_signups` rows stay valid (column nullable); blank / over-long values rejected
- [x] Fast checks green; `e2e/beta.spec.ts` updated

### Open Questions

- None — owner asked for the field and the SMS line.

---

## Beta Landing Page

**Status:** Implemented (2026-09-02) — live at https://events-landing.pages.dev (Pages project `events-landing`, production branch `main`). Spec owner-approved 2026-09-02; final copy owner-approved same day. The seed of the future launch page: built as its own Pages project now so launch is a domain attachment, not a migration. **Amended 2026-09-03 by [Beta Signup Pipeline](#beta-signup-pipeline):** the mailto CTA was replaced by a link to the self-serve signup form (`/signup`, same project) once the form was verified live; the owner email stays as a quiet fallback line. Tester fulfillment is automated by that pipeline. **Amended 2026-09-05:** the beta block's status copy is "In closed beta" / "Events is in closed beta…"; the CTA stays "Get the beta". **Amended 2026-09-07:** the mock calendar's example rows are concert names (Taylor Swift / Beyoncé), not hangout names. The hero sub adds the no-app case: "If they don't have the app, they get a text." `landing-v2` is untouched (design artifact).

### Problem

There is no public explanation of the app and no structured way for an interested person to ask for beta access short of knowing the owner. The share SMS carries an email invite line, but someone who hears about the app secondhand has nowhere to go — and when they do email, collecting the right details (which platform, which email, first/last name for the App Store Connect invite) takes a reply chain per person.

### Solution

One static page — "Events" — in the app's design language, on its own Cloudflare Pages project (receipt/ precedent). Copy adapted from `docs/events-product.md`: what it is (a calendar of events your people share with you), what it isn't (no feed, no likes, nothing to scroll), and how to get in during beta. The page carries the app's theme swatch (owner addition 2026-09-02): the same two-tone disc as the calendar header, previewing the other mood, cycling Paper and Evening — Paper by default, persisted across visits, OS color scheme never read. The only CTA is a `mailto:` to the owner with a prefilled template containing everything fulfillment needs:

- Subject: `Events beta — add me`
- Body prompts: first and last name (ASC invites require both) · who told you about Events (provenance — friend-of-a-friend vs random) · iPhone or Android · if iPhone, the email their Apple ID is under · if Android, the Gmail their Play Store uses.

The address and template also render as copyable text — `mailto:` is inert in a browser with no mail handler. No form, no backend, no data collection, no phone-number field (owner call 2026-09-02). No links into the web app — the distribution strategy holds; this page is a destination the owner hands people, not a user flow. `noindex` while in beta (receipt precedent); removed at launch.

A quiet "Already testing?" footer serves the returning visitor (owner addition 2026-09-02). Android gets a Play link with works-once-you're-added copy (the internal-track listing is visible only to joined testers); iOS gets an instruction line, no link — open TestFlight once the invite is accepted, then the home-screen icon. At launch this footer is replaced by the real store badges and deep links (SMS Links at Launch).

Shipped shape (2026-09-02, after two owner copy reviews): headline + one affirmative sub line, then a static mock of the app's own calendar screen as the product shot (current month rendered client-side, today in the accent, two dotted event days, From X rows), then the beta block and footer. Owner copy rulings, binding on the launch page too: lead with what it is, never what it isn't (the "no feed / no likes" opener was rejected); every sentence answers the question the reader has at that point and means one thing with zero shared context ("on iPhone and Android while the group is small" was rejected for yoking unrelated facts); no UI narration ("the button below starts an email"); no prose walls.

### Technical Notes

- New top-level `landing/` directory: static HTML/CSS like `receipt/index.html`, plus its own Wrangler project and `npm run deploy:landing` (same Cloudflare secrets as `deploy:receipt`). Pages project names are globally unique (`events-app` was taken) — pick an available name at build time.
- Both palettes (Paper and Evening) ported from current `constants/Colors.ts` values as CSS variables — not from `receipt/index.html`, whose accent predates the 2026-09-01 contrast fixes. Typeface voice follows the mood per design doc §4 (serif titles in Paper, clean sans in Evening). The Bronze Doorway logo from `assets/` heads the page and serves as favicon.
- The theme swatch behaves exactly as in the app (design doc §7): a small circular two-tone disc in the *other* mood's colors, the destination named in the accessibility label ("Switch to Evening theme"), never a sun/moon icon. Browser chrome follows the mood — `theme-color`, `color-scheme`, page background (the static-page equivalent of `applyWebBrowserChrome`). A tiny inline `<head>` script applies the saved mood before first paint, so a returning Evening visitor never sees a Paper flash.
- The page should read as the same object as the app, not a marketing cousin (owner clarification 2026-09-02): same token values, same type voices and scale (§4), same radius/depth spectrum (§5), same nothing-moves motion rule (§6), same accent discipline (§3 — on the page the accent is spent on the swatch, links, and little else; the mailto CTA wears the primary-button roles). It is a hand-port to static HTML/CSS — the receipt page's drift (stale accent, out-of-spectrum radii, sans-only type; UX-25) is the cautionary example, not the template.
- mailto href with URL-encoded subject/body; guidance copy ("Apple sends two emails; accept the first…") lives on the page above the button so the body stays skeletal.
- `<meta name="robots" content="noindex">`; no analytics, no tracking. Link the existing `/privacy.html`.
- Tester fulfillment stays manual: Android via Play Console email-list paste (no tester-list API exists — Play's `edits.testers` manages Google Groups only); iOS via ASC invite (Marketing role, scoped to Shared Events) plus the group add after they accept. If iOS volume ever justifies scripting, the move to external TestFlight changes the process anyway — revisit then, not now.
- The "Already testing?" Android link targets the standing Play internal-track opt-in URL (the same link the `STATUS.md` tester flow uses — it joins new testers and lands joined testers on the listing with Open/Install); exact target and copy decided at build with the owner. iOS has no per-app URL to offer: internal TestFlight invites are per-person emails, public links are external-testing only, and universal links don't exist until SMS Links at Launch. No custom-scheme (`events-app://`) links anywhere — they don't linkify reliably and error for anyone without the app.
- **Verify bar (owner question 2026-09-02):** the repo fast checks gate the staging push as always, and the page gets its own Playwright spec in the e2e suite — `e2e/receipt.spec.ts` is the pattern (static dir served locally, the live deployment never touched): swatch toggle + persistence + no first-paint flash, mailto href and copyable fallback, both moods at desktop and ~390px, `noindex` meta, no web-app or custom-scheme links. App-only layers don't apply (no Jest/RNTL, SQL, or RN conventions lint on static HTML — the port-from-`Colors.ts` discipline is the token rule's equivalent). The app's ship-it protocol does NOT govern this page: it deploys on its own lever to its own Pages project and never touches the app (receipt precedent). First-deploy gate instead: owner approves final copy, spec green, one agent click-through of the live preview (both moods, desktop + mobile) before the URL goes out. The launch-page transition (indexed, store badges, deep links) gets a real review pass as part of the launch checklist.
- **Deploy protocol (owner question 2026-09-02):** agent-run, no CI automation — `npm run deploy:landing` = `wrangler pages deploy landing --project-name=<chosen> --branch=main` (the first deploy creates the project; same `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` secrets as `deploy:receipt`). Deploy only when the staging push is green. A `--branch=preview` deploy gives a preview URL for review without touching the production URL. The app's staging→production promotions and CI web deploys never touch this project, and app deploys never redeploy the page.

### Acceptance Criteria

- [x] Page serves at its Pages URL and renders correctly at desktop and ~390px mobile widths in both moods, with tokens matching current `constants/Colors.ts`
- [x] Theme swatch toggles Paper/Evening, defaults to Paper, persists across reloads, and syncs browser chrome — no first-paint flash of the wrong mood
- [x] CTA opens a prefilled email with the subject and five-line template; address and template also shown as copyable text
- [x] Copy covers what it is, what it isn't, and how to get in during beta — owner approves final wording (same bar as SMS copy)
- [x] `noindex` present; no analytics or tracking; no links into the web app
- [x] "Already testing?" footer present: Android carries the Play link with works-once-you're-added copy; iOS is instruction-only (TestFlight / home-screen icon); no custom-scheme URLs
- [x] Deploys via its own `npm run deploy:landing`, independent of the web build

### Open Questions

- Pages project/hostname name — chosen at build time (global uniqueness).
- Launch evolution (custom domain, store badges, indexing) is out of scope here; noted so the page is built to grow into it.

---

## Receipt Page Polish (App Mirror)

**Status:** Planned — owner request 2026-09-03. Not scheduled; pick up when the owner names a when.

### Problem

The Who's Coming receipt page (`receipt/index.html` → events-reply.pages.dev) became a *content* mirror of the event detail screen with Affiliate Link Tagging (image, description, listing link), but not a *visual* one: its Add-to-calendar row is two underlined text links while the app uses the labeled icon-button row (Google glyph, Apple/Outlook pair), and small grammar differences like that accumulate into "the receipt looks different from the app." Recipients open this page straight from a text — for many it's their first impression of the product.

### Solution

A polish pass on the receipt page that brings its look closer to the event detail screen: the "Add to calendar" label + icon-button grammar for the calendar actions, and generally — wherever the receipt diverges from the detail screen's grammar without a reason, prefer the app's. The Yes/No block stays the one high-emphasis element (the app's button tiers apply in spirit).

### Technical Notes

- Scope is `receipt/index.html` plus `e2e/receipt.spec.ts` assertions. No edge-function changes — the `send-response` GET already returns everything the mirror needs (image, description, pre-tagged url).
- The page stays dependency-free static HTML: inline the Google/Apple/Outlook glyphs as SVG (no icon font, no framework), keep the Paper palette tokens, keep `noindex`.
- Named example from the owner discussion (2026-09-03): the Add-to-calendar row — text links vs the app's label + icon buttons.
- Verify bar: updated `e2e/receipt.spec.ts` green on desktop Chrome, plus a mobile-viewport (~390px) screenshot review — recipients open the page on phones.

### Acceptance Criteria

- [ ] The Add-to-calendar row mirrors the app's label + icon-button grammar
- [ ] Any other unmotivated divergence from the detail screen's grammar found during the pass is aligned (or recorded here with the reason it stays)
- [ ] The page stays dependency-free (no icon font, no framework) and keeps its inert-GET / Yes-No-first behavior
- [ ] `e2e/receipt.spec.ts` updated and green on desktop Chrome; mobile-viewport screenshots reviewed

---

## Landing Page Redesign (Three-One-Four)

**Status:** Implemented (2026-09-03) — live at https://events-landing-v2.pages.dev (Pages project `events-landing-v2`, production branch `main`). A new-design candidate next to the beta landing page; `landing/` and `events-landing` are untouched. Owner task 2026-09-03: "build a new landing page with a new design — don't overwrite the old one yet," with the creative direction derived from a random string.

### Problem

The beta landing page is deliberately in the app's own design language. The owner wanted to see a completely new design direction for the page before deciding what the launch page becomes — built as a separate artifact so the two can be compared side by side.

### Solution

The design was seeded by one 72-character random string drawn from `/dev/urandom` (`bash`-piped, alphanumeric, never re-rolled):

`yTfu92WMVLT2NcAmAuRlMN4a2ed6ql7vSw9jNw1I99QT1t9ZyPiAJ8AOIKp2Sfk8fj9uwz14`

The direction — **Three-One-Four** — comes from what the string turned out to contain:

- It spells `Pi` at character 50 and ends `…14`, while never producing a `3` (nor `0`, nor `5`): π, declined. The accent is **hue 314** (raspberry `#8f2476` on warm blush paper `#f7efe7`, wine ink `#251b21`), and the How-it-works principles are numbered **01, 02, 04** with a footnote explaining the missing 03.
- **72 = 12 × 6** — the hero renders the seed itself as a year-grid, twelve across like months. The **six 9s** (the only digit that repeats) are marked with the app's own calendar grammar (ink digit + accent dot); the string's lone adjacent pair `99` lands side-by-side in the grid and reads as one two-day event.
- `AmAuRl` (perfect alternating case, one keystroke from *amour*) and `QT` (quiet) are annotated in the colophon band, which shows the raw seed and its legend.

Content strategy is inherited unchanged from the owner-approved beta page: the approved headline and sub line, the prefilled mailto as the whole CTA with the copyable fallback, the "Already testing?" footer (Play opt-in link; iPhone instruction-only), `noindex`, no analytics, no links into the web app, no custom schemes. Unlike the beta page it ships **no JavaScript at all** — the grid is static HTML and the load-in stagger is pure CSS (`prefers-reduced-motion` honored).

### Technical Notes

- New top-level `landing-v2/` directory: one self-contained `index.html` plus the favicon (same Pages-project shape as `receipt/` and `landing/`). Deploy: `npm run deploy:landing-v2` → project `events-landing-v2` (created 2026-09-03 via `wrangler pages project create` — wrangler 4.120 does not auto-create).
- No theme swatch and no app tokens: the new design is the point of the exercise (the beta page's "same object as the app" rule was that page's brief). If the owner picks this direction for launch, the token question gets decided then.
- E2e: `e2e/landing-v2.spec.ts` (landing.spec.ts pattern — own `serve` port 8084 in `playwright.config.ts`, `E2E_LANDING_V2_URL` override) pins the seed design (72 cells / six nines / the pair / 01-02-04 / colophon string), the mailto CTA + fallback, the footer, noindex, zero scripts, and the link audit.

### Acceptance Criteria

- [x] Page serves at its Pages URL and renders correctly at desktop and ~390px mobile widths
- [x] Hero year-grid renders the seed: 72 cells, twelve across, six marked days, the `99` pair filled
- [x] Principles numbered 01 / 02 / 04 with the missing-03 footnote; colophon shows the annotated seed
- [x] CTA is the prefilled beta mailto; address and five-line template also render as copyable text
- [x] "Already testing?" footer: Android Play opt-in link, iPhone instruction-only
- [x] `noindex`; no JavaScript, analytics, or tracking; no web-app or custom-scheme links
- [x] `landing/` (the beta page) untouched; deploys via its own `npm run deploy:landing-v2`

### Open Questions

- Which direction becomes the launch page (this, the beta page, or a merge) is the owner's call after comparing the two live. Partially answered 2026-09-03: the hero layout and the How-it-works section pull into the production page — see [Landing Page Polish (Three-One-Four Pull-Ins)](#landing-page-polish-three-one-four-pull-ins). `landing-v2` itself stays live permanently as a design artifact (owner call 2026-09-03 — "it's fun and cool").

---

## Landing Page Polish (Three-One-Four Pull-Ins)

**Status:** Implemented (2026-09-03) — direction owner-approved 2026-09-03 ("I really like the header area… I also like the how it works section… I want to include it in the production version"). The candidate page (`landing-v2/`, live at https://events-landing-v2.pages.dev) stays live permanently as a design artifact (owner call 2026-09-03 — "it's fun and cool") and is the copy source for this work.

### Problem

The production landing page (`landing/` → https://events-landing.pages.dev) is a single centered column: headline, sub, mock calendar, beta block. The Three-One-Four exercise produced a stronger hero arrangement and a principles section that says what the product is better than the current page does. Those pieces should move to the production page; the seed-specific artifacts should not.

### Pull in (owner-approved 2026-09-03)

1. **The two-column hero.** Eyebrow + headline + sub on the left, the product visual on the right (desktop; stacked on mobile, visual after the text). Reference implementation: the `.hero` block in `landing-v2/index.html`. The headline text is unchanged — it is the owner-approved line ("A calendar of events your people share with you.").
2. **The eyebrow and the italic accent phrase.** A small eyebrow above the H1 with an accent dot, and the H1's key phrase ("your people") set italic in the accent — both elements owner-approved 2026-09-03 (second review). The eyebrow's words are the candidate's, "Person-to-person events" — owner copy bar passed 2026-09-03. This is the one new place the accent is spent; everywhere else stays as-is.
3. **The "How it works" section.** Three hairline-separated rows — mono numeral, serif title, one-or-two-sentence body — placed after the beta block (the CTA stays high). The exact body copy below is what the owner saw and liked on 2026-09-03:
   - **01 Person to person** — "Everything on it comes from someone you know — added by you, or shared straight to your calendar. Nothing is posted, and nothing is public."
   - **02 The share is the ask** — "Sharing an event asks who's coming. A yes or a no finds its way back to the asker — from the app, or straight from the text."
   - **03 Quiet by design** — "You hear from Events when a person does something, and never otherwise."
   **Renumber 01/02/03.** The candidate's 01/02/04 gap is a seed gag (the string produced no 3) and does not ship; the missing-03 footnote drops with it. **No header nav** (owner question 2026-09-03 — "do we need it if all we have is invite and how it works?": no — two anchors don't earn the chrome on a page this short, and an Invite nav item just duplicates the CTA; revisit only if the page grows more sections).

### Recommended by the build agent (owner to rule)

4. **Hero visual: the mock calendar — resolved 2026-09-03 (owner).** The owner explicitly rejected the seed grid as the production visual. The seed year-grid only reads as a calendar after the colophon explains it; to a first-time visitor it reads as a word-search. The mock is the app itself — show-don't-tell is the current page's strength. Two-column hero with the existing mock on the right.
5. **A second register — resolved 2026-09-03 (owner): no.** How it works stays on the page ground; the theme swatch already gives the page two moods, and a fixed dark band either vanishes in Evening or has to invert — it fights the swatch.
6. **Pill CTA (recommend against).** The candidate's fully-rounded invite button is friendlier, but the page should read as the same object as the app (owner ruling 2026-09-02) — keep the §5 12px radius.

### Deliberately left behind (seed artifacts)

- The 01/02/04 numbering and missing-03 footnote (renumber to 01/02/03).
- The "The seed" colophon band and the raw seed string — the exercise's story, not product communication.
- The raspberry hue-314 palette and blush ground — production stays on the role tokens ported from `constants/Colors.ts` ("same object as the app"). A landing page in its own register is a separate owner decision.
- Zero-JavaScript — a nice property of the candidate, but the theme swatch (owner feature) needs JS; not a goal.

### Technical Notes

- Target: `landing/index.html`. Reference + copy source: `landing-v2/index.html`. `landing-v2/` and its Pages project stay live permanently (owner call 2026-09-03) — a design artifact, not a staging area.
- Carry over untouched: the beta block (mailto CTA, guidance, copyable fallback), the Already-testing footer, `noindex`, the no-web-app-links / no-custom-scheme rules, and the theme swatch with its no-flash bootstrap.
- Copy bar: every new visible string (eyebrow, nav labels, any caption) needs owner approval, same as SMS copy. The three principle bodies above are pre-approved (owner, 2026-09-03).
- Verify bar: update `e2e/landing.spec.ts` — it pins the current single-column page; the hero/mock/CTA/fallback/footer/noindex/link-audit assertions stay, add the principles (01/02/03) and the two-column layout (no nav assertions — the nav was ruled out 2026-09-03). Green on desktop Chrome plus one mobile project; attach desktop + ~390px screenshots to the run summary.
- Deploy protocol per AGENTS.md → beta landing page: fast checks + spec green locally, push to `staging`, `npm run deploy:landing` with `--branch=preview` for owner review, production deploy only on owner approval and a green staging push. First-deploy gate applies: owner approves final copy, spec green, agent click-through of the live preview (both themes, desktop + mobile) before production.
- Desktop polish (owner-approved 2026-09-03, after the production deploy of the pull-ins): the mock grows to 480px so the product shot carries the hero's right column, every section spans the hero's 1080px measure (owner: the narrower below-hero sections read ragged against the wide hero; prose inside keeps a 65ch reading measure), and the hero takes the candidate's 56/72px vertical rhythm. Mobile is untouched — phone viewports never reach these caps.

### Open Questions

- ~~Does How it works wear a dark second register or stay on the page ground?~~ Resolved 2026-09-03 (owner): page ground — a fixed dark band fights the theme swatch.
- ~~Eyebrow copy ("Person-to-person events" or something else — owner words).~~ Resolved 2026-09-03 (owner): "Person-to-person events".

---

## Landing Page Copy Refresh (Sender-First + FAQ)

**Status:** Implemented (2026-09-24). Direction owner-approved 2026-09-24 ("stick with A… this is the launch"). The owner reviewed the preview that includes this copy plus the [Landing Page Video + UX Pass](#landing-page-video--ux-pass) ("it looks great") and approved the production deploy the same day. Live: https://events-landing.pages.dev

### Problem

The landing page's copy was accurate but pitched at the wrong reader. The headline ("A calendar of events your people share with you") casts the visitor as a receiver, while the product's pain is the sender's — texting fifteen people one by one about a show you're going to anyway — and the share SMS's invite line ("Want to invite your friends to things too?") sends people to the page with a sender promise. "Invites go out personally" went stale when the Beta Signup Pipeline automated fulfillment. "How it works" held values, not steps. The hero sub and principle 01 repeated each other verbatim, and install instructions sat above the fold before anyone had decided to sign up. Pasted links showed a bare "Events" with no preview card.

### Solution (owner rulings 2026-09-24)

- **Direction A, sender-first, generic enough to post publicly.** The page is for people arriving from the share text, friends the owner hands the link to, and possibly public posts — it is the launch page.
- **Hero:** eyebrow, H1 with the italic accent phrase, and a sub that carries the no-app case. The agent writes final copy (owner: "I trust your judgment"). Eyebrow revised after preview review (owner 2026-09-24: "For things you're going to anyway" felt too prominent, in your face): it is a quiet label — "Shows · games · openings" — and the sub drops its own copy of that list. Owner 2026-09-25: the italic accent in the H1 is "once", not "Tell your people".
- **How it works becomes the loop:** 01 find something, 02 pick your people, 03 hear who's in — plus one closing line carrying the old principles (nothing public, quiet by design).
- **Beta block:** the stale "personally" line is replaced; the CTA stays "Get the beta" (2026-09-05 ruling); install guidance leaves the landing page (the signup confirmation already carries it).
- **Mock:** may change — it now shows the sender side too (a shared event with who's coming), so the page tells both halves of the loop.
- **FAQ on its own page** (`landing/faq.html` → `/faq`), linked quietly from the page, not in people's faces. Questions phrased the way a friend would ask them; answers two sentences at most.
- **No price talk anywhere** (owner: "when you tell people it's free, they start asking why… it's just noise").
- **"Who it's for" stays minimal** — at most a positively framed FAQ answer; the owner may reword it.
- **Link previews:** Open Graph + Twitter card tags and a 1200×630 preview image on both pages.
- **Stays noindex** until the store listings are public. **No Terms page** for now.

### Technical Notes

- Scope: `landing/index.html`, new `landing/faq.html`, new `landing/og-image.png`, `e2e/landing.spec.ts`. `landing/signup.html` and `landing-v2/` untouched.
- The FAQ page reuses the landing page's tokens, swatch, and no-flash bootstrap (hand-port — if `constants/Colors.ts` moves, move these too). Questions are native `<details>`/`<summary>` — keyboard-accessible, no JS needed to open them.
- `og:image` must be an absolute URL, so it points at the production host (`https://events-landing.pages.dev/og-image.png`); on a preview deploy the card image resolves only once production carries the file.
- Copy must stay true to the shipped product: link autofill fills title/description/image only (dates are typed until [Richer Link Autofill](#richer-link-autofill)), so step 01 promises the name and picture, not the date; the planned [Yes-Only Who's Coming](#yes-only-whos-coming) revision would change the answer model, so answer copy says "tell you if they're coming" rather than promising a no.
- Deploy: `wrangler pages deploy landing --project-name=events-landing --branch=preview` for review; `npm run deploy:landing` only on owner approval and a green staging push.

### Acceptance Criteria

- [x] New hero, How-it-works steps, closing line, and beta copy on the landing page; no stale "personally"; no price mentions on any landing page
- [x] Mock shows the receive side (From X) and the send side (who's coming)
- [x] `/faq` page in the same design language (both moods, swatch persists), linked from the landing page
- [x] OG/Twitter tags + 1200×630 preview image on the landing and FAQ pages; noindex stays (image regenerates via `node scripts/generate-landing-og-image.mjs` after hero copy changes)
- [x] `e2e/landing.spec.ts` updated and green on desktop Chrome, Mobile Safari, and Mobile Chrome
- [x] Preview deploy reviewed by the owner before production (owner 2026-09-24: "it looks great"; production deploy the same day)

---

## Landing Page Video + UX Pass

**Status:** Implemented (2026-09-24). Owner confirmed the preview looks good and approved production the same day. Live: https://events-landing.pages.dev. Follows [Landing Page Copy Refresh](#landing-page-copy-refresh-sender-first--faq); owner asked for a full copy + UX pass and the new explainer video (`https://youtu.be/sCRhrfuBjQo`) on the page ("change what you think could be improved").

### Problem

On a phone the only CTA sat below the hero's full-height mock, so a visitor scrolled past the whole product shot before meeting the ask. The beta block said the same thing twice ("In closed beta" / "Events is in closed beta…") without saying what happens after signing up, and the email fallback was a bordered box competing with the button. The hero sub was one long run-on sentence. There was no video, and How it works was text-only.

### Solution

- **CTA in the hero:** "Get the beta" under the sub, with one quiet status line ("Closed beta · iPhone and Android"). Full-width on phones, label-hugging on desktop. The hero is now text → CTA → mock on phones.
- **How it works = video + steps:** right under the hero; desktop pairs the video (left) with the 01/02/03 steps (right), mirroring the hero's text-left / mock-right; phones stack video first. The closing "nothing is public" line and FAQ link stay under it.
- **Video is click-to-load:** a poster drawn in the page's own tokens (play disc, "Watch it in action", "Plays from YouTube") — no YouTube thumbnail, iframe, or script loads until the visitor presses play, keeping the no-analytics / no-third-party-on-open rule. Play swaps in the privacy-enhanced `youtube-nocookie.com` embed in place (autoplay, `rel=0`, `playsinline`, `strict-origin-when-cross-origin` referrer — YouTube refuses embeds without one). Without JS, or on a modified click, the poster is a plain link to the video. Frame is 16:9.
- **Beta block closes the page:** same heading and CTA; body now says what happens next ("Tell us which phone you're on, and your invite comes to you automatically."); the email fallback is one quiet line.
- **Sub tightened** to three short sentences; meta/OG descriptions unchanged; OG card regenerated (the generator hides the hero CTA).

### Acceptance Criteria

- [x] Hero CTA + status line; mobile order sub → CTA → mock
- [x] Video beside the steps (stacked on phones), 16:9, click-to-load, zero third-party requests on page open
- [x] Beta block after How it works with the next-step line and a one-line email fallback
- [x] `e2e/landing.spec.ts` updated (new click-to-load test) and green on desktop + mobile Chrome locally; CI runs all three browsers
- [x] Preview deploy reviewed by the owner before production (owner 2026-09-24: "the landing video and UX pass looks good"; production deploy the same day)

### Open Questions

- If the video is vertical (a Short), the 16:9 frame letterboxes it — switch the frame to 9:16 beside the steps.

---

## Already-Added Contacts in Add People

**Status:** Planned — recorded 2026-09-05 from owner feedback. **Not designed; do not implement from this section.** Related: [Manual Add Discoverability on Native](#manual-add-discoverability-on-native) (a different Add People gap — finding the manual path, not who appears in the picker).

### Problem

On the Add People screen, when it opens your contacts, anyone already in My People no longer shows up. The picker is not your full contact list.

### Proposed Solution

Not designed. The need is: the contacts list should include people already on My People, and those already-added people should be marked somehow — grayed out or similar. How that looks, and any other details, are for later.

### Acceptance Criteria

- [ ] Do not implement from this section. A later pass, with the owner, decides what the already-added state looks like.

### Open Questions

- None recorded. Details are for later, if they need deciding at all.

---

## Circle Membership on My People

**Status:** Planned — recorded 2026-09-05 from owner feedback. **Not designed; do not implement from this section.** Related: [Circles UX](#circles-ux) (the broader circles pass — not this), [People List Scrolling](#people-list-scrolling) (list feel — not membership).

### Problem

On the My People screen, you can't tell how many circles someone is in, or which ones. Adding a person to a circle while scrolling the list is also harder than it should be.

### Proposed Solution

Not designed. The need is: while looking at the people list, you should be able to see how many circles or which circles each person is in, and perhaps add them to circles more easily from that list. Count vs names, and how adding works, are for later.

### Acceptance Criteria

- [ ] Do not implement from this section. A later pass, with the owner, decides what this looks like.

### Open Questions

- None recorded. Details are for later, if they need deciding at all.

---

## Link Autofill Polish

**Status:** Planned — polish, not a blocker. Recorded 2026-09-05 from owner feedback after pasting a Luma link. **Not designed; do not implement from this section.** Related: [Richer Link Autofill](#richer-link-autofill) (the planned date/time/location upgrade — Luma is already Layer 1 in the provider matrix; today's shipped path is Open Graph title/description/image only); [Location from Event Websites (incl. Wygo)](#location-from-event-websites-incl-wygo) (same location-fill gap, plus the Wygo host we had never classified).

### Owner comments (2026-09-05)

Pasted a Luma link on add-event. What happened:

- It did not pull the location or the time. Unsure whether that was supposed to happen.
- It did not pull the date either.
- It only pulled the title and description, which is pretty good, but some stuff was missing.
- The description came in with a "..." at the end, which is weird.
- The way it fires is not very good: after you put in the link, you either need to tap the checkmark on the keyboard (unclear that people would) or click out of the field, and then it autofills. If there's a delay, the whole thing feels weird — you don't realize it's going to autofill, then you don't trust it. There's probably a Nielsen heuristic about that.

Do not scope this. A later pass, with the owner, decides what to change.

---

## Selected Date on Add Event

**Status:** Planned — polish, not a blocker. Recorded 2026-09-11 from owner feedback. **Not designed; do not implement from this section.**

### Problem

When you're on the calendar, you've clicked a date, and then you tap + to add a new event, the date field is today's date instead of the day you had selected.

### Proposed Solution

Not designed. The need is: add-event should pre-fill the date you had selected on the calendar, rather than always defaulting to today.

### Acceptance Criteria

- [ ] Do not implement from this section. A later pass, with the owner, decides the details.

### Open Questions

- None recorded. Details are for later, if they need deciding at all.

---

## Back After Create

**Status:** Planned — polish, not a blocker. Recorded 2026-09-11 from owner feedback after creating an event. **Not designed; do not implement from this section.**

### Owner comments (2026-09-11)

When you create an event and then you click save and it takes you to the share people screen, if you click back right now, it's a little bit confusing because I assume that the event got deleted because I didn't finish creating it. But actually it seems what happened is that the event is created, it's just now we're sharing it. So either it should somehow confirm for me that the event has been created and now I'm on the share screen, or it should take me to the events page that has now been created when I click it.

Because when I was doing it in my mind, it felt like, oh, the event's not done until I click share. But actually, it is done. I don't know. We'll have to figure this out later.

Do not scope this. A later pass, with the owner, decides what to change.

---

## Empty Image on Event Detail

**Status:** Planned — polish, not a blocker. Recorded 2026-09-11 from owner feedback looking at an event with no image. **Not designed; do not implement from this section.**

### Owner comments (2026-09-11)

If you have an event with no image, there's a giant empty box at the top of the screen where the image would be. And then, at least on my screen, if you want to see the bottom buttons, you have to scroll down, which just feels kind of shitty and sad.

Obviously, as you share it with more people, you're gonna have to scroll down anyway, but when I'm looking at this one event, like, there's almost no need to scroll. And given the fact that there's a giant empty box at the top where the image would be, but there's no image, it just feels like a ton of wasted space.

I think if there's no image, then we shouldn't have a giant empty box at the top of the screen.

Do not scope this. A later pass, with the owner, decides what to change.

---

## Location from Event Websites (incl. Wygo)

**Status:** Planned — recorded 2026-09-11 from an owner question. **Not a new add-event path and not a Wygo integration.** Location-from-listing-pages is already specified under [Richer Link Autofill](#richer-link-autofill); this section is the research record for `wygo.world` (absent from the 2026-09-01 sweep) plus the reminder that a paste should fill the venue, not only the title. **Do not implement a second scraper from this section** — when someone picks up Richer Link Autofill, include Wygo.

### Owner comments (2026-09-11)

Have we looked into wygo.world as an event hoster, and how that works? Can we pull location from the event websites? Write that down as a planned thing.

### What we already had

We had **not** looked at Wygo. Zero mentions in the repo. The 2026-09-01 provider sweep covered 82 hosts (Luma, Partiful, Eventbrite, Dice, …) and missed it.

Pulling location from a pasted listing URL is already the planned upgrade: today's `og-metadata` path fills Open Graph title / description / image only. [Location](#location) shipped the free-text field. [Richer Link Autofill](#richer-link-autofill) is what reads JSON-LD (and Ticketmaster / RA APIs) and writes `event_date` / `event_time` / `location`. A Luma paste on 2026-09-05 confirmed the gap — title filled, date/time/location stayed empty — and is also noted under [Link Autofill Polish](#link-autofill-polish).

### How Wygo works (verified 2026-09-11)

Toronto / Waterloo community ticketing hoster (Luma-shaped: hosts create pages, sell tickets, collect RSVPs). Next.js site at `wygo.world`. Fetched from a datacenter IP with the same request shape `og-metadata` uses.

- **Event URL:** `https://wygo.world/{slug}` — examples: `wygo.world/vs4l3` (The Viaduct), `wygo.world/startupsandbeerseptember2026`.
- **Organizer hub:** `https://wygo.world/o/{org}` (e.g. `/o/waterlootechweek`) — a list of events, not one night.
- **Collection:** `https://wygo.world/event-collections/{slug}` — same, many nights.
- **Event pages are Layer 1.** A plain GET returns `application/ld+json` `@type: Event` with `startDate` / `endDate` (offset, often with leftover milliseconds: `2026-09-24T18:00:00.229-04:00`), `location` as Place + PostalAddress, OG title / description / image, and an organizer. Today's paste would already fill title + image; date/time/location wait on Richer Link Autofill.
- **Hidden venue quirk.** Some hosts gate the street address. Markup still emits a Place, but name and `streetAddress` are the literal `"Register to See Address"` (city/region remain real — e.g. Kitchener, ON). Sanitize: never write that placeholder into `location`; city is fine if that's all we have.
- **Not every slug is a night out.** Wygo also hosts interest forms and job posts on the same event template (`/host-with-wygo`, `/designer`). Multi-date / past-`startDate` rules still apply; a form that spans weeks should not invent a single calendar night.
- **No partnership, no scrape, no affiliate.** Same-provider tagging has nothing to attach (community hoster, same bucket as Luma / Partiful). We store the URL the user pasted; we do not embed Wygo, sell their tickets, or hit a private API.

Evidence and the parser notes live in [docs/link-autofill-provider-matrix.md](docs/link-autofill-provider-matrix.md) (Wygo row + changelog).

### Proposed Solution

Nothing new to design. When [Richer Link Autofill](#richer-link-autofill) is built:

1. A `wygo.world/{slug}` paste fills title, date, time, location, and image from the Event JSON-LD — same as Luma / Eventbrite.
2. Strip fractional seconds from `startDate`; keep the offset.
3. Drop `"Register to See Address"`; keep a real city if that's all that's left.
4. Organizer hubs and collection pages stay "URL stored, you pick the night."
5. Fail-open stays the rule — a dead or challenged Wygo page never blocks Save.

Until that ships, a Wygo paste behaves like every other OG page: URL stored, title / description / image when the tags exist, venue typed by hand.

### Acceptance Criteria

- [x] Wygo is classified in the provider matrix (Layer 1, 2026-09-11)
- [ ] Richer Link Autofill fixtures include a Wygo event page and a hidden-address page
- [ ] Do not implement a separate Wygo or location scraper from this section

### Open Questions

- None that block recording. A Wygo-specific API is unnecessary — the HTML already carries Event JSON-LD. Re-check a live slug if a user reports autofill missing; event URLs rot after the night.
