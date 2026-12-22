# PostHog Self-driving setup report

## Summary

PostHog Self-driving is now configured for project 838036. Session Replay, Error Tracking and Support were switched on. Health, error-tracking and support signal sources were enabled, a three-scout troop was enabled, and two Replay Vision scanners were created. Findings will start appearing in your inbox at https://us.posthog.com/project/838036/inbox within about 30 minutes. This is a brand-new project with no events yet, so early findings may be sparse.

No project files were modified by this run. The only file created is this report, plus the installed skill folders under `.claude/skills/`.

## AI data processing

Approved at the organization level (confirmed before the run).

## GitHub

Connected. The PostHog GitHub App was already connected before this run.

## Products enabled

| Product | Result | Note |
|---|---|---|
| Session Replay | enabled, but inert | This is a React Native app. The server flag is on, but `src/lib/posthog.ts` doesn't enable session replay yet, so no recordings arrive until it does. |
| Error Tracking | enabled | The server flag is on. The app already calls `captureException` in `src/hooks/useAuthFlow.ts`. |
| Support (Conversations) | enabled | Tickets only arrive once you connect an inbound channel (email, inbox or Slack) in PostHog. |

## Signal sources

| Source | Action |
|---|---|
| `health_checks` / `health_issue` | enabled (new) |
| `error_tracking` / `issue_created` | enabled (new) |
| `error_tracking` / `issue_reopened` | enabled (new) |
| `error_tracking` / `issue_spiking` | enabled (new) |
| `conversations` / `ticket` | enabled (new) |
| `signals_scout` / `cross_source_issue` | on by default, no row needed |
| `logs`, `endpoints` | skipped, the project doesn't use them |
| `session_replay` / `replay_vision` | no source row. Replay Vision scanners cover this surface. |

## Connected tools

You dismissed the connected-tools question, so I treated it as "none". No issue trackers, support desks or other tools were connected, and no responder rows were created for them. To add one later, use https://us.posthog.com/project/838036/pipeline/new/source.

## Scout troop

The project's run budget is 100 scout runs a day, and 0 had been used. The enabled-scout cap is 250, so there is plenty of room.

| Scout | State | Why |
|---|---|---|
| General | enabled | Looks for cross-product correlations and surfaces no specialist covers. |
| Product analytics | enabled | The app captures product events (`user_signed_up`, `user_signed_in`, `language_selected`, `user_signed_out`). The scout watches saved funnels and retention. |
| Observability gaps | enabled | Flags high-volume events that have no insight, dashboard or alert watching them. This suits a new project with no dashboards yet. |
| Inbox validation | enabled (operational) | PostHog seeded this one. It runs follow-up checks on resolved reports and sits outside the troop ceiling. |
| Error tracking | disabled | Covered by the native error-tracking source. |
| Session replay | disabled | Covered by the Replay Vision scanners. |
| The other 29 scouts | disabled | This project has no usage yet for those surfaces (logs, experiments, feature flags, surveys, revenue, LLM, and so on). |

You can turn any disabled scout on later from the inbox. The scouts for logs, feature flags, surveys, experiments and revenue are the likely first ones to add once you use those products.

## Custom scouts

I proposed two custom scouts. Your answer selected "None" together with both options, so I treated that as a decline and created nothing.

| Proposal | Status | What it would have watched |
|---|---|---|
| `signals-scout-auth-methods` | proposed, declined | Per-login-method sign-in and sign-up health (email code, Google and other social sign-in). Social sign-in can fail without throwing an error when the redirect URL isn't allowlisted. |
| `signals-scout-onboarding-funnel` | proposed, declined | Whether new sign-ups go on to choose a language. That step gates the home screen. |

Surfaces I ruled out:
- **Lessons, XP and streaks:** `src/store/progressStore.ts` holds sample data, and the lesson and AI-teacher screens are placeholders, so there is nothing to watch yet.
- **Error bursts:** already covered by the native error-tracking source.

If a custom scout turns out to be noisy, set `emit: false` on its config in PostHog to switch it to dry-run. You can ask for these two scouts again by re-running this setup.

## Replay Vision scanners

A scanner is an LLM that watches individual session recordings on a schedule and pushes what it finds to your inbox. These two are the only part of this setup that spends Replay Vision quota. Their findings arrive at half weight, so they need corroboration before they're promoted into a report.

| Scanner | Status | Watches | Query | Sampling | Estimated spend |
|---|---|---|---|---|---|
| Duolingo clone sign-in and onboarding breakage (`01a29f3f-ea9e-74b9-be16-0cb0dfb33424`) | created | Visible breakage on sign-in, sign-up, onboarding and the language picker. This is the flow every new user must complete to reach the home screen. | `visited_page` regex on `/sign-in`, `/sign-up`, `/onboarding` and `/language` | 0.5 | 0 credits a month (no scannable sessions yet) |
| Duolingo clone rage clicks (`01a29f3f-fe2d-7e4f-a80b-ed416b825ed6`) | created | Users hammering or retrying controls. | Sessions with a `$rageclick` event | 1.0 | 0 credits a month (no scannable sessions yet) |

- **Volume tier:** The project has no recordings yet, so the volume is unknown. I set both scanners to "Free credits only". They pause when the organization's free credits run out (1001 credits a month are left), and you can turn that off on the scanner page.
- **Query check:** The queries couldn't be checked against real sessions. The scanners start working the day recordings begin. Re-run this setup after recordings arrive so the sizing and page paths are checked against real traffic.
- **Page paths:** They were written from the Expo Router routes. Native screens may be recorded under different paths than `/sign-in` and the others, so check this once recordings exist.

## Follow-ups

- [ ] **Enable session replay in the app.** Without this, the scanners have nothing to scan. `src/lib/posthog.ts` doesn't enable session replay, and `posthog-react-native` needs its session-replay option turned on (plus the session-replay plugin package). Ask for `hog skills read instrument-product-analytics` or re-run the PostHog wizard for this.
- [ ] **Confirm which PostHog project the repo sends to.** The token comes from `POSTHOG_PROJECT_TOKEN` in `.env`, which this run can't read. Check it matches `phc_BxtWSLytk6gLsf3sXNr3WjUZRSpGHgjcM6kSWSeNcmbY` for project 838036.
- [ ] **Connect a support channel** (email, inbox or Slack) in PostHog so Support tickets reach the inbox.
- [ ] **Connect issue trackers** (GitHub Issues, Linear, Jira, Sentry, Zendesk and others) at https://us.posthog.com/project/838036/pipeline/new/source if you want them feeding the inbox. You skipped this step.
- [ ] **Re-run this setup after your app has real traffic.** This is so the scanners are sized and scoped from real recordings, and so more specialist scouts can be turned on.
- [ ] **Surveys state wasn't probed** (no survey data found). Nothing needed.

## What happens next

The scout coordinator picks up the fresh scout configs within about 30 minutes. Each run draws from the project's daily budget (100 runs a day by default during early access). Findings cluster into reports in your inbox, and immediately actionable ones can start coding tasks. This work is billed to your PostHog organization, and the organization's Self-driving billing limit caps it. See https://us.posthog.com/organization/billing for your organization's terms.
