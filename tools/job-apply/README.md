# job-apply

Finds the day's new Easy Apply postings on LinkedIn overnight, answers the
screener questions from your saved profile, and leaves each application **saved
as a draft**. In the morning the drafts are waiting under
**LinkedIn → My Jobs → In Progress**: open one, read what it filled in, click
Submit.

Nothing is ever submitted by this tool. That is enforced in code
(`FORBIDDEN_BUTTON` in `src/browser.mjs`) and covered by a test.

## Read this before the first run

- **This runs on your own machine, not in the cloud.** It needs your real
  logged-in LinkedIn session, so it cannot run on a server or in CI.
- **Automated interaction with LinkedIn is against their terms of service.**
  Filling forms unattended at night is the pattern their bot detection looks
  for. The risk is your account being restricted. It is lower than
  auto-submitting, but it is not zero, and it is your account on the line.
  The pacing settings in `config.json` exist to keep the behaviour human-paced;
  do not lower them.
- **`profile.json` is the whole tool.** Every answer in it gets written into
  real applications sent to real employers. Read it once, slowly, before the
  first run — especially `salaryExpectation`, `workAuthorized`,
  `requiresSponsorship` and `noticePeriodDays`. A wrong value there is repeated
  across every job.
- Anything the tool cannot answer confidently is **left blank and flagged**,
  never guessed. Demographic questions (gender, race, veteran and disability
  status) are never guessed at all unless you set them explicitly.

## Setup

Install dependencies and the browser:

```bash
cd tools/job-apply
npm install
npx playwright install chromium
```

Create your profile and fill in every `[bracketed]` value:

```bash
cp profile.json.example profile.json
```

Set your search filters in `config.json` — `keywords`, `location`, and the
`titleMustMatch` / `titleMustNotMatch` patterns that keep senior and engineering
roles out of the results.

Log in to LinkedIn once, by hand, in the window this opens:

```bash
npm run login
```

## Daily use

Run it once with `"headless": false` in `config.json` and watch it work on the
first two or three jobs, so you can see what it fills in:

```bash
npm run run
```

Then schedule it. On macOS or Linux, `crontab -e` and add a line that runs at a
slightly odd hour rather than exactly on the hour:

```cron
37 3 * * 1-5 cd /full/path/to/tools/job-apply && /usr/local/bin/node src/run.mjs >> logs/cron.log 2>&1
```

On Windows, create a Task Scheduler task that runs
`node src\run.mjs` daily with **Start in** set to this folder.

The machine has to be awake at that time. A laptop asleep at 3am runs nothing.

## Teaching it new questions

After each run, `unanswered.json` lists every question it could not answer, plus
a `paste_into_answers_json` block of empty values. Fill those in and move the
pairs into `answers.json`. From then on those questions are answered
automatically. The same screeners repeat heavily across postings, so this list
gets short after a week or two.

Answer precedence, highest first: `answers.json` → the `rules` array in
`profile.json` → the built-in patterns in `src/answers.mjs`.

## Files

| Path | What it is |
|---|---|
| `config.json` | Search filters and pacing. No personal data; safe to commit. |
| `profile.json` | Your answers. **Gitignored.** |
| `answers.json` | Question → answer bank you build up. **Gitignored.** |
| `unanswered.json` | Last run's unmatched questions. **Gitignored.** |
| `state/` | Saved browser session and the list of jobs already seen. **Gitignored.** |
| `logs/` | One JSON report per run. **Gitignored.** |
| `src/answers.mjs` | Question → answer resolution. |
| `src/run.mjs` | The nightly run. |
| `src/browser.mjs` | Session handling and the submit guard. |

`profile.json`, `answers.json`, `state/` and `logs/` hold personal data and a
live login session. They are in `.gitignore`. **This portfolio repository is
public** — keep them out of any commit.

## Tests

```bash
npm test
```

Covers answer resolution (sponsorship vs. authorization, year lookups,
precedence, blank-rather-than-guess) and the submit guard.

## Known limits

- LinkedIn changes the Easy Apply form markup every few months. Controls are
  found by role and label rather than class name to survive that, but a
  redesign will still need a fix. If a run reports mostly `stuck`, that is why.
- Resume selection is left alone: LinkedIn preselects your last-used resume and
  this tool does not touch file inputs.
- Indeed is not covered. Its apply flow does not keep drafts the same way.
