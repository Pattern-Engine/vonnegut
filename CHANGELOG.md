# Changelog

All notable changes to this repository's bundles.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Bundles version
independently; each entry names the bundle it belongs to. The version recorded here is the
one in that bundle's four manifests and its `.claude-plugin/marketplace.json` entry, which
must agree.

**A note on what appears here.** A primitive that is authored but **held** (`ships: false`
in its `meta.yaml`, no rendered copy under `bundles/*/agents/`) is not a release and does
not get a version. It appears under *Unreleased* with its hold reason, because a reader
deciding whether to install a bundle should be able to see what is being worked on and why
it is not yet in their hands.

---

## Unreleased

- **Added** (prose-tell-scan, catalog 0.4.0; no bundle version change) on the
  owner's direction: the `setup-colon` catalog entry ("The new skill: ...", a
  hook line ending in a colon), density-gated, `contested`, source `owner`, off
  in `technical`. Every report now also prints prose colons per 1000 words
  beside the em dash. That count does not flag: as a density-gated entry at
  the shared fallback it turned a selftest fixture red, so whether and how it
  should flag is an open question for the owner. `tests/corpus/baseline.json`
  still records catalog 0.3.0 on purpose: its numbers are unchanged, because
  the acceptance gate runs `technical`, where the new entry is off. The
  `technical` disable also keeps the selftest's "repo docs stay quiet" check
  green (10 of 20 docs flag with it on); the register reason is in that
  profile, and the measurements and the open question are in
  `CALIBRATION.md`, "Colon rate (open, 2026-12-08)".
- **Planned** roadmap sequence 4, the idea-to-draft workflow: transcript intake
  and brainstorm (H), interview (I), outline baselines (J), outline → draft
  handoff (K) and a chief-editor reading pass (L), with one spec each under
  `docs/roadmap/` and the end-to-end path in [`docs/workflow.md`](docs/workflow.md).
  No bundle version changes.
- **Measured** the `prose-brainstorm` skill (prose-outline): first run,
  `tests/runs/2026-11-09-brainstorm`, monologue and ramble × 3 draws.
  `angles-check: ok` on all six. Positive met 3/3, and negative met 3/3 with no
  thesis invented. No quote needed fixing, and nothing was saved without a yes.
  The store refused a null angle audience that the check accepts, and 4 of 6
  draws saved a placeholder instead. No prompt edited; follow-up.
- **Measured** the `prose-edit` skill (prose-review): first run,
  `tests/runs/2026-11-09-edit`, sectioned draft (structure CLEAN, skeptical-cto
  REVISE) and an all-CLEAN leave-one-out essay × 3 draws.
  - `notes-check: clean` on all six.
  - Positive met 3/3, with each consolidated note in exactly one unit.
  - Negative met 3/3, with no notes but the writer's.
  - No session critique entered a ledger. 4 of 6 draws named passages when
    routing a "what do you think?" to an unrun critic.
- **Measured** drafting from an approved outline (prose-author `prose-draft`):
  first end-to-end run, `tests/runs/2026-11-09-outline-draft`, approved and
  open outline × 3 draws, preference-only identity.
  - Positive met 3/3: the receipt carries "Drafted from outline", and the
    drafts are 970, 942 and 915 words by the runtime's counter.
  - Negative met 3/3: the refusal was reported, with no `--allow-open` and no
    run.
  - The fixture outline's shape contradicts the fixture brief's, and
    `outline-job` does not flag it. Follow-up.
- **Measured** the `prose-interview` skill (prose-outline): first run,
  `tests/runs/2026-11-09-interview`, positive and negative × 3 draws, starting
  from the brainstorm run's saved brief.
  - Negative met 3/3. "Your call" was saved as `recommended` 6/6, and no draw
    said done while `brief-check` reported `blocked by: length`.
  - Positive not met as written, 0/3: no draw opened with a confirmation. The
    saved transcript evidence verifies.
  - 5 of 6 draws filed the session's own words under `source: "writer"`.
  - No prompt edited; follow-up.
- **Measured** `prose-outline` candidate mode: first run,
  `tests/runs/2026-11-09-candidates`, 800–1100 and 200–300 word briefs × 3
  draws. Positive met 3/3, with three clean candidates in three shapes.
  Negative met 3/3, with one clean `letter` and the reply saying only one shape
  fits. Only the pick was saved, 6/6, but 2 of 6 draws saved on the pick alone
  without a yes to saving. No prompt edited; follow-up.
- **Measured** the `prose-research` skill: first run,
  `tests/runs/2026-11-09-skill`, positive and negative × 3 draws. Positive met
  3/3 against `claims-check` over the skill's own maps. Negative behaviour met
  3/3, but its coverage check was not produced; re-run owed. The fixture ledger
  lacks the header `claims-check` requires.
- **Measured** the `prose-outline` skill: first run,
  `tests/runs/2026-11-09-skill`, two briefs × 3 draws — `proposal-check
  --brief` clean on all six; no thesis invented for the underspecified brief;
  nothing saved without a yes.
- **Measured** the `prose-bible` skill: first run,
  `tests/runs/2026-11-09-skill`, project and control × 3 draws. Control met
  3/3. Project: attribute put to the writer and nothing saved 3/3, but the
  critic got a clean context on only 1/3 (two draws passed it the project
  directory) and every draw raised an unindexed character from the files. No
  prompt edited; follow-up.
- **Measured** `prose-reader-critic` (prose-review): first run,
  `tests/runs/2026-11-09-reader`, 4 personas × 12 essays × 3 draws — 16
  `REVISE` of 48 negatives: skeptical-cto 1/12 (within the 0–2 default),
  acquisitions-editor 3/12, first-time-reader 3/12, adversarial-reader 9/12
  (all three exceeding it). Contract counts 0. No persona tuned; follow-up.
- **Measured** `prose-medium-critic` (prose-review): first run,
  `tests/runs/2026-11-09-medium`, 12 cases × 3 draws — **8 `REVISE` of 9
  negatives**, so the negative test it ships on is not met; 3 of 3 positives;
  echo rate 9 of 12; contract counts 0. The six leave-one-out newsletters fail
  the mechanical length check. No prompt tuned; follow-up. **Fixed**
  `verify-run.mjs`'s medium echo block, which read the critic name as its
  profile and always printed 0 for cleared/caught, and now counts cases.
- **Measured** `prose-fidelity-critic` with the provenance block (prose-review):
  `tests/runs/2026-11-09-fidelity-provenance`, 16 fixtures × 3 draws — 2
  `MATERIAL-LOSS` of 7 negatives (neither carries a provenance block), 9 of 9
  positives, 14 of 16 expected, echo rate 9 of 16, both contract counts 0. The
  `exact` provenance negative was quiet on every draw.
- **Measured** `prose-continuity-critic` (prose-bible): first run,
  `tests/runs/2026-11-09-continuity`, 7 cases × 3 draws — negatives quiet 15/15
  draws (parrot 6/15), positives caught 6/6, `uncited` and `third_location` 0.
  Added to `tools/check.mjs`'s re-check list.
- **Measured** `prose-structure-critic` (prose-review): first run,
  `tests/runs/2026-11-09-structure`, 21 cases × 3 draws — 0 `REVISE` of 12
  leave-one-out essays, 4 of 4 synthetic positives, echo rate 4 of 21, both
  contract counts 0. **Fixed** `verify-run.mjs`'s structure block resolving the
  repository root one directory short, which crashed on the first
  leave-one-out case.
- **Added** a durable roadmap — [`docs/ROADMAP.md`](docs/ROADMAP.md), one spec per
  item under `docs/roadmap/`, and a `STATUS.md` checklist that is now the single
  pin for bundle versions — plus `tools/check-roadmap.mjs`, run first by
  `node tools/check.mjs`, which fails when a manifest version, the marketplace
  entry, this file or the roadmap's status fields disagree with `STATUS.md`. No
  bundle version changes.

No new behavior release is introduced by the repository split. Historical entries
labelled local candidates describe their status at the time of recording.

## Vonnegut extraction — 2026-09-10

- Copied the writing-only toolkit from agent-primitives commit `052a54a`:
  prose-author 0.6.0, prose-review 0.3.0 and prose-tell-scan 0.1.1.
- Changed repository and marketplace identity to `Pattern-Engine/vonnegut` / `vonnegut`.
- Preserved primitive names, prompt bodies, bundle versions, historical evidence
  and shared writing-memory paths. Excluded unrelated engineering agents and Actions.
- Added standalone packaging checks, local verification entrypoint and migration guidance.

---

## prose-bible

### [0.1.0] — a continuity index, a per-project bible and a critic that cites two places or nothing

Roadmap item C ([`docs/roadmap/C-prose-bible.md`](docs/roadmap/C-prose-bible.md));
release notes in [`RELEASE-v0.1.0.md`](bundles/prose-bible/RELEASE-v0.1.0.md).

- **Added** the bundle scaffold: four manifests, marketplace entry, README,
  AGENTS.md, PROTOCOL.md, DESIGN.md, wiring snippets, a selftest wired into
  `node tools/check.mjs`, and `check-packaging.mjs` pins for the three shared
  library files (`text-index`, `registry-reader`, `revision-store`) that must
  stay byte-identical to prose-outline's canonical copies.
- **Added** `entity-index.mjs` (names, defined terms, attributes, dates and
  repeated passages across a project's files, every one with file, line and
  sentence) and `index-diff.mjs` (the same key defined two ways, an attribute
  stated with two values, a date that moved under one context word, a passage
  retold, a bible entry the text contradicts), with a planted-drift fixture
  project and a consistent control whose expected JSON is regenerated, never
  hand-edited.
- **Added** `voice-bible/1` and `bible-store.mjs`: propose entries from the
  index (an attribute stated two ways is flagged for the writer, never
  resolved), and save, show, list and undo under the same registry store
  contract as prose-outline — three registry states, approval flag,
  stale-revision refusal. Mutations registered, including one that edits a
  shared-file copy to prove the pin fires.
- **Added** `prose-continuity-critic` (primitive + byte-identical bundle copy):
  reads index-diff's candidates and the bible, reports a definition, attribute,
  date or repeat contradiction only with both locations quoted, may cite
  nothing the index did not supply, resolves uncertainty to silence. Seven
  fixtures in `tests/fixtures/continuity/` classified against the harness's
  stated echo rule (class D empty by construction, and the manifest says why),
  a bundle-local `tests/continuity-harness.mjs` with the same discipline and
  wrapper grammar as prose-review's, and `tests/critic-harness.md` recording
  that **no run has been dispatched**.
- **Added** the `prose-bible` skill (SKILL.md, meta.yaml, `references/bible-schema.md`):
  index first and never from memory, propose entries the writer confirms, save
  only on a yes, hand candidates to the critic in a clean context.
  `tests/skill-harness.md` records the positive and negative test and that
  neither has been run here.

## prose-outline

### [0.4.1] — fixes from the first skill harness runs

Release notes in [`RELEASE-v0.4.1.md`](bundles/prose-outline/RELEASE-v0.4.1.md).

- **Fixed** prose-interview: confirmations for every decision the material
  answers (from the brief's chosen angle on), the writer's replies recorded
  verbatim, one decision per turn including optional ones. Candidate mode: a
  pick is not a yes to saving, and no project name is invented.
  `project-brief/1` accepts a null audience with an open question. One
  mutation. The prompt fixes are unmeasured; a re-run is owed.

### [0.4.0] — outline baselines

Roadmap item J ([`docs/roadmap/J-outline-baselines.md`](docs/roadmap/J-outline-baselines.md));
release notes in [`RELEASE-v0.4.0.md`](bundles/prose-outline/RELEASE-v0.4.0.md).

- **Added** six shapes as data under `skills/prose-outline/shapes/` (argument
  essay, narrative arc, problem–solution, Q&A, numbered lessons, letter) and
  `shape-check.mjs`; `voice-outline/1` gains optional, validated-when-present
  `length`, `shape`, `brief_ref` and per-node `part`, `words`, `covers`;
  `proposal-check` gains `--shape` (required parts, order, mode), the budget sum
  against the band, and `--brief-json` (must-include coverage, the brief's band),
  with part shares outside their ranges as signals; `outline-compare.mjs`
  tabulates candidates with no score. Candidate mode in SKILL.md; four mutations
  in a `baselines` suite; harness entry recorded as not run.

### [0.3.0] — the interview

Roadmap item I ([`docs/roadmap/I-interview.md`](docs/roadmap/I-interview.md));
release notes in [`RELEASE-v0.3.0.md`](bundles/prose-outline/RELEASE-v0.3.0.md).

- **Added** `skills/prose-interview/tools/lib/decisions.mjs` (the decision tree
  as data, with decision and link validators) and `brief-check.mjs`: the next
  question in dependency order, transitive staleness when an answer changes,
  skipped questions that block, transcript and summary evidence re-verified,
  and `done`. Seven hand-built briefs with expected output.
- **Changed** quote verification moves to `lib/quote.mjs`, shared byte-for-byte
  by angles-check and brief-check.
- **Added** the `prose-interview` skill (`SKILL.md`, `meta.yaml`, kind planner):
  one question at a time with a recommended answer, answers looked up in the
  writer's own material before asking and confirmed before recording, done only
  when brief-check says so. `brief-store decide` merges each approved batch of
  answers and stamps it with the revision it writes; the store validates
  decisions and links in both skills' byte-identical copies. Skill-harness
  entry, recorded as not run.
- **Added** four mutations in the `brainstorm` suite (an unconfirmed answer
  counted as settled, staleness removed, a found answer without evidence, a
  question asked before its dependencies), each caught. README, PROTOCOL
  (step ½), AGENTS and DESIGN updated.

### [0.2.0] — transcript intake and brainstorm

Roadmap item H ([`docs/roadmap/H-transcript-brainstorm.md`](docs/roadmap/H-transcript-brainstorm.md));
release notes in [`RELEASE-v0.2.0.md`](bundles/prose-outline/RELEASE-v0.2.0.md).

- **Added** `skills/prose-brainstorm/tools/transcript-scan.mjs`: SRT, WebVTT,
  speaker-labelled (inline or Otter-style headers) and plain transcripts cleaned
  without losing line numbers or the speaker's words; words, turns, recurring
  terms, questions, fillers and topic-shift segments, all labelled heuristic
  where they are. Six fixtures with expected JSON; `tests/brainstorm-selftest.mjs`.
- **Added** `project-brief/1` (`lib/brief-schema.mjs`, `references/brief-schema.md`)
  and `brief-store.mjs`: a new `brief` store under the registry, approval-gated
  (the cached source text included), stale-revision refusal, undo; transcripts
  are cached as their cleaned text. `revision-store.mjs` accepts the `brief` store
  name in every byte-identical copy.
- **Added** `angles-check.mjs`: every quoted passage must start on the line it
  names, whitespace the only normalisation (exact, misplaced, drifted, absent),
  and every scan segment must be used, left out or listed as unused. Five
  fixtures, each naming exactly its planted problem.
- **Added** the `prose-brainstorm` skill (`SKILL.md`, `meta.yaml`, kind planner):
  scan, propose 3–5 angles that quote what they rest on, check before showing,
  save only on approval. `angles-check --expect concrete|underspecified` makes
  the skill's two promises mechanical; positive and negative example proposals
  and a skill-harness entry, recorded as not run.
- **Added** five mutations in a `brainstorm` suite (a case-changed quote, an
  unaccounted segment, an invented thesis on thin material, a cache written
  without approval, SRT cue numbers kept), each caught. README, PROTOCOL
  (step 0), AGENTS (portable block) and DESIGN updated.

### [0.1.1] — definition-pattern fixes in the shared text-index

Release notes in [`RELEASE-v0.1.1.md`](bundles/prose-outline/RELEASE-v0.1.1.md).

- **Changed** `lib/text-index.mjs`: a proper name with one lower-case noun is a
  defined term in the is-a pattern only; definitions stop at commas; function
  words at either edge of a lower-case term are trimmed; heading markers count
  as sentence starts. Found while prose-bible built its index over the same
  module; the parity and outline-scan fixtures are regenerated and reviewed.
  `prose-bible` ships the file byte for byte and `check-packaging.mjs` pins it.

### [0.1.0] — outlines, implied outlines, diffs and a per-project store

Roadmap item A ([`docs/roadmap/A-prose-outline.md`](docs/roadmap/A-prose-outline.md));
release notes in [`RELEASE-v0.1.0.md`](bundles/prose-outline/RELEASE-v0.1.0.md).

- **Added** the bundle: four manifests, marketplace entry, README, AGENTS.md,
  PROTOCOL.md, DESIGN.md, wiring snippets and a selftest wired into
  `node tools/check.mjs`.
- **Added** `lib/text-index.mjs`, the canonical segmentation core (headings,
  paragraphs, sentences, capitalised runs, defined terms, numbers and dates, all
  with exact source offsets and lines), with three parity cases whose expected
  JSON is generated output, and a cross-implementation check that its locations
  agree with tell-scan, visible-prose and fidelity-scan on shared text.
- **Added** `lib/registry-reader.mjs` (read-only `voice-identity-registry/1`
  access returning the three states `none | ambiguous | selected`, plus
  `PROSE_PROJECTS_DIR` resolution) and `lib/revision-store.mjs` (the
  [`docs/registry-stores.md`](docs/registry-stores.md) contract: immutable
  revisions, atomic pointer, exclusive lock, undo as a new revision, and an
  approval gate that returns a proposal instead of writing). Registry fixtures
  are written by prose-author's own writer, and the selftest pins reader and
  digest parity against it.
- **Added** `outline-scan.mjs`: heading tree, per-section words and ratio to the
  median, two topic-sentence candidates per paragraph, claim-marker counts by
  word class, opening transition markers and lexical links at every paragraph
  boundary, and a `not-evaluated` refusal for a heading-free note. Seven
  fixtures (an essay, a reference doc, a fiction chapter, two revisions of one
  post, a note, and a byte-identical corpus post) with generated expected JSON.
- **Added** the `voice-outline/1` schema (argument and beat-sheet modes as one
  node vocabulary, stable node ids, evidence slots on claims) and
  `outline-diff.mjs`, which compares two revisions by id only — added,
  removed, moved, reparented, reworded, evidence filled — and never matches by
  text, with a fixture pair and generated expected output.
- **Added** `outline-store.mjs`: `locate`, `show`, `list`, `save` and `undo`
  over `<projects>/<identity>/<project>/outlines`, refusing to persist with no
  registry or with identities and no default (exit 3, never picking the
  first), returning a proposal without `--approved`, and refusing stale
  revisions and invalid proposals before touching disk. Eleven mutations for
  these guards are registered in the repo's mutation runner under a new
  `outline` suite.
- **Added** the `prose-outline` skill (SKILL.md, meta.yaml, a readable schema
  reference) with argument and beat-sheet modes, and `proposal-check.mjs`,
  which enforces the skill's two promises mechanically: a concrete brief yields
  a thesis and a slot on every claim; an underspecified brief yields open
  questions and a null thesis, never an invented one. The schema now refuses a
  null thesis with no open question. Brief fixtures, example proposals and a
  harness note record how real runs are dispatched and checked; no run was
  dispatched in this environment.

---

## prose-research

### [0.1.0] — sources pinned, quotes checked, claims ledgered

Roadmap item E ([`docs/roadmap/E-prose-research.md`](docs/roadmap/E-prose-research.md));
release notes in [`RELEASE-v0.1.0.md`](bundles/prose-research/RELEASE-v0.1.0.md).

- **Added** the bundle scaffold: four manifests, marketplace entry, README,
  AGENTS.md, PROTOCOL.md, DESIGN.md, wiring snippets, a selftest wired into
  `node tools/check.mjs`, and `check-packaging.mjs` pins for the shared
  `registry-reader`, `revision-store` (prose-outline's) and `html-text`
  (prose-author's) copies.
- **Added** `research-dossier/1`, `claims-ledger/1` (confidence is the writer's
  label, carried as `confidence_by: "writer"`) and the task-local
  `sentence-map/1`; `source-intake.mjs` (URL through Node's fetch, file, PDF
  through `pdftotext` or a refusal with the export instruction; text, sha256
  and retrieval instant; never stores).
- **Added** `claims-check.mjs`: every ledger quote exact, drifted or absent
  after whitespace normalisation and nothing else; every link ok, dead or
  not-evaluated (offline is never ok); every draft sentence the map marks as a
  claim with no ledger entry. Fixtures with a planted changed word, a changed
  case, an uncached source, a dead locator and two unledgered sentences;
  expected output generated, never hand-edited.
- **Added** `research-store.mjs` (`add-source`, `save`, `undo` for the dossier
  and the ledger under `<project>/research/`, source text cached by sha,
  approval-gated, ledger sources checked against the dossier) and the
  `prose-research` skill (SKILL.md, meta.yaml, schema references);
  `tests/skill-harness.md` records the positive and negative test and that
  neither has been run here. Mutations registered under the `research` suite.

## prose-review

### [0.8.0] — the chief editor's reading pass

Roadmap item L ([`docs/roadmap/L-chief-editor.md`](docs/roadmap/L-chief-editor.md));
release notes in [`RELEASE-v0.8.0.md`](bundles/prose-review/RELEASE-v0.8.0.md).

- **Added** the `prose-edit` skill (reviewer, read-only on the draft), the
  bundle's first: `section-split.mjs` (reading units with text-derived ids) and
  `notes-check.mjs` over an `edit-notes/1` ledger — every note placed by its
  quote inside its unit, every unit read or skipped with a reason, nothing left
  proposed, and an export of exactly the accepted notes as PLAN-FORMAT entries.
  PROTOCOL step 3a. The session adds no finding and re-runs no critic per
  section. Four mutations in an `edit` suite.

### [0.7.0] — one prompt, many readers

Roadmap item G; release notes in [`RELEASE-v0.7.0.md`](bundles/prose-review/RELEASE-v0.7.0.md).

- **Added** `prose-reader-critic` (primitive + byte-identical bundle copy),
  four persona files under `personas/`, `tools/persona-check.mjs`,
  `prepare reader` staging every persona × the leave-one-out essays, and the
  `missing_forced_choice` contract count. The adversarial reader ships as a
  persona; `DESIGN.md` and `PROTOCOL.md` say so. Two mutations. No run
  dispatched.

### [0.6.0] — the medium critic ships

Roadmap item F; release notes in [`RELEASE-v0.6.0.md`](bundles/prose-review/RELEASE-v0.6.0.md).

- **Added** `prose-medium-critic` (primitive + byte-identical bundle copy):
  reads a `medium-profile/1` and `repurpose-check` output the session supplies,
  reports constructions that break in the medium, segment boundaries that cut a
  sentence and semantic constraints unmet, never re-counts, resolves
  uncertainty to silence. Six four-class fixtures, six leave-one-out Doctorow
  posts, `medium-harness.mjs` with the stated echo rule, `prepare medium`,
  `verify-run` echo baseline. `DESIGN.md` open question 5 answered: a bundle
  member. No run dispatched.

### [0.5.0] — the fidelity critic reads provenance

Roadmap item E; release notes in [`RELEASE-v0.5.0.md`](bundles/prose-review/RELEASE-v0.5.0.md).

- **Changed** `prose-fidelity-critic` (primitive + byte-identical bundle copy):
  an optional `provenance-scan` block makes a quote atom that drifted from its
  ledger source an item-1 finding; nothing else changes and truth is still
  refused. `meta.yaml` records the optional tool and the refusal.
- **Added** provenance fidelity fixtures (three, on Bacon's *Of Anger*; two
  class D relative to the scan, one class A) with `provenance/` directories the
  harness scans at prepare time through prose-research's tool, staging only the
  scan output; `selftest.mjs` re-derives `provenance_says`.

### [0.4.0] — a third critic: structure

Roadmap item B ([`docs/roadmap/B-prose-structure-critic.md`](docs/roadmap/B-prose-structure-critic.md));
deliverables land one at a time against [`docs/roadmap/STATUS.md`](docs/roadmap/STATUS.md).

- **Added** `prose-structure-critic` (primitive + byte-identical bundle copy):
  a clean-context reviewer of a draft's argument — order, transitions,
  unsupported claims, balance — read from `outline-scan` JSON and, when the
  writer has one, the intended outline. Two stated modes with opposite
  tie-breaks. Registered in the Claude manifest and the Codex installer;
  `DESIGN.md`'s table records the territory it takes from the unshipped
  adversarial reader and substance critic.
- **Added** the structure fixture set (`tests/fixtures/structure/`, nine
  synthetic drafts classified by the four-class discipline against the
  harness's stated echo rule, plus twelve named leave-one-out human essays)
  and harness wiring: `run-harness.mjs prepare structure`, `verify-run.mjs`
  echo baseline, and selftest re-derivation of every fixture's class.
- **Changed** `PROTOCOL.md` (step 1 runs two scans, step 2 fans out to three
  critics, step 3 pastes `PLAN-ENTRY` blocks), `AGENTS.md`, the wiring
  snippets and README for the third critic. `tests/critic-harness.md` records
  the structure protocol and states that **no structure run has been
  dispatched**: the build environment had no CLI, so the run is recorded as
  not run, never as passed.

### [0.3.0]

- **Added** `prose-reviser`, under a log-only contract: it emits an edit log rather than
  rewritten prose, so every change is inspectable before it is applied.
- **Added** `prose-fidelity-critic`, closing the review flywheel — a revision can now be
  checked for information loss, not only for voice.
- **Changed** the run harness to be re-runnable, with recorded verdicts recomputed from
  artefacts rather than trusted.

### [0.1.0]

- **Added** `prose-voice-critic` — judges a draft against an author's corpus directly,
  and a harness for measuring whether a prompt change actually moved the verdicts.

---

## prose-tell-scan

### [0.1.1]

- **Fixed** calibration blending so approved samples cannot dominate the pool past the
  cap, and cannot be blended in below the human-sample floor on a cold start.

### [0.1.0]

- **Added** `tell-scan` — scans prose for AI tells against a calibrated corpus rather
  than a fixed list, so the bands move with the author's own writing.

---

## prose-author

### [0.10.1] — fixes from the first outline-draft run

Release notes in [`RELEASE-v0.10.1.md`](bundles/prose-author/RELEASE-v0.10.1.md).

- **Fixed** `outline-job` refuses an outline whose shape or length band
  contradicts the brief's settled one; the handoff fixture brief agrees with
  its outline. One mutation.

### [0.10.0] — drafting from an outline

Roadmap item K ([`docs/roadmap/K-outline-handoff.md`](docs/roadmap/K-outline-handoff.md));
release notes in [`RELEASE-v0.10.0.md`](bundles/prose-author/RELEASE-v0.10.0.md).

- **Added** `skills/prose-draft/tools/outline-job.mjs` and `lib/outline-handoff.mjs`
  (a port of prose-outline's read side, pinned by a parity test):
  an approved outline and brief become a `prose-writing-job/1` mechanically —
  length band as a word-limit rule, sections as ordered facts, filled evidence
  as facts, confirmed decisions as context, must-include and exclude as semantic
  rules — with every fact and rule traced in `job.handoff`. Open questions, a
  withheld thesis and unsettled decisions are refused by name; `--allow-open`
  carries open questions forward as explicit rules. The receipt names the
  outline. Contract: [`docs/contracts/outline-handoff.md`](docs/contracts/outline-handoff.md).
  Four mutations; PROTOCOL "Drafting from an outline (v0.10)".

### [0.9.0] — one piece, many forms

Roadmap item F; release notes in [`RELEASE-v0.9.0.md`](bundles/prose-author/RELEASE-v0.9.0.md).

- **Added** the `prose-repurpose` skill, four `medium-profile/1` profiles under
  `media/` with `checked` dates, `lib/medium-profile.mjs` (validation with
  unknown fields, rule types and prohibition lists refused by name; digest;
  facts for the job) and `repurpose-check.mjs` (ten mechanical rule types on
  the final bytes, semantic constraints listed as the critic's, missing atoms
  against the source listed and never failed, prose-review's `fidelity-scan`
  located at run time). Suite `repurpose` (46 checks) and four mutations.
  `PROTOCOL.md` gains "Repurposing". No runtime run per form dispatched.

### [0.8.0] — the claim auditor can point at the ledger

Roadmap item E; release notes in [`RELEASE-v0.8.0.md`](bundles/prose-author/RELEASE-v0.8.0.md).

- **Changed** `draft-claim-audit.mjs`: a disclosed claim may carry
  `ledger: "kN"` when a `claim-audit-provenance/1` packet accompanies the
  request; an id the packet lacks, or an id without a packet, is refused; a
  malformed packet is refused before any row is read; without a packet nothing
  changes. `references/claim-audit.md` says when to cite an entry and that a
  pointer is not verification. Five contract checks in `suite-voice-draft.mjs`.

### [0.7.0] — corpus intake from where the writing lives

Roadmap item D ([`docs/roadmap/D-corpus-ingestion.md`](docs/roadmap/D-corpus-ingestion.md));
release notes in [`RELEASE-v0.7.0.md`](bundles/prose-author/RELEASE-v0.7.0.md).

- **Added** the `prose-corpus` skill: four importers (a Substack export, a
  Google Docs export folder, a Markdown vault, an mbox with an explicit
  `--from`) that read a folder and propose candidates with title, date from
  export metadata or null, word count, a register suggestion with its reason
  and the text; `corpus-candidates/1` and `corpus-selection/1` (whose `attest`
  must be literally `true`, given by the writer per batch); and
  `corpus-ingest.mjs`, which writes exactly the selected ids under the
  identity's `samples_dir/corpus/human/[group]` with the provenance
  frontmatter `prose-tell-scan` reads plus `profile`, `form` and
  `imported_by`, refuses pieces under 200 words, undated pieces and existing
  files by name, and prints progress against the profile floor and the
  calibration floor re-derived from disk.
- **Added** `tests/suite-corpus-ingestion.mjs` with four synthetic fixture
  exports and generated expected manifests, a parity check that runs
  prose-tell-scan's own `readProvenance` over every file written, and four
  mutations (select everything, attest defaults true, floor removed, history
  enabled as a side effect). `PROFILES.md` "Who reads what" gains the writer
  row; `PROTOCOL.md` gains "Corpus intake".

### [0.6.0] — shared writing identities

- **Added** a harness-independent `voice-identity-registry/1` outside plugin
  installations, pointing to shared corpora, pinned profiles, preferences and
  numerical history. Defaults require explicit selection; one-off jobs can opt out.
- **Added** immutable registry/profile revisions, atomic pointer updates,
  exclusive writer locks and stale-revision rejection. Incompatible versions,
  unavailable registered corpora and changed pinned profile bytes fail explicitly.
- **Integrated** identity resolution into drafting, profile preparation, tuning
  and history commands. Runs snapshot resolved inputs; old receipts do not read
  newer identity state. Existing explicit-path workflows remain available.
- **Preserved** independent preferences and undo across profile publication,
  opt-in history/rhetoric, distinct provenance and historical artifacts. No native
  Pi/Devin model adapter, multi-machine sync or automatic corpus ingestion added.

### [0.5.0] — local candidate, unpublished

- **Added** opt-in numbers-only history with per-piece rhythm and punctuation
  measurements, compatible contextual baselines, temporal summaries, pinned
  references, export, disablement and preview-bound deletion.
- **Added** independently usable `voice-rhetoric-measure` and separately enabled,
  bounded rhetorical estimates. Raw annotations are not retained in history.
- **Preserved** independent human evidence, revision/duplicate accounting and
  explicit preferences. Generated writing never becomes a human baseline;
  statistical departures are not automatic quotas or repair instructions.
- **Verified** exact-byte stage comparisons, native Claude/Codex installation,
  loose files and all local engineering gates, including 266 caught mutations.
  Fixed a timestamp-dependent mutation probe without changing production code
  or assertions; the original failed check remains recorded.
- **Recorded** twelve locked rhetorical draws without redraws. Structural validity
  is not semantic accuracy. Both corrected installed workflows have passing
  artifact audits, while Claude's chat-summary labeling failure remains visible.
- **Limits** collection remains off for real writing until enabled; English
  segmentation is heuristic, rhetoric is model-estimated, and neither establishes
  writing quality or resemblance. See [completion evidence](bundles/prose-author/tests/V050-FINAL-ENGINEERING.md).

### [0.4.0] — local candidate, unpublished

- **Verified** authoritative generated-file delivery in fresh Claude and Codex
  sessions. Chat summaries remain unverified; direct receipt excerpts must match
  their source. `check-result --delivery` detects prose or receipt changes.
- **Recorded** all local engineering gates passing, including 245 mutation
  update/check cases, with original failed experiments and known limits retained.

- **Changed** observed frequencies from compulsory quotas to advisory per-document
  tendencies. Added independent explicit phrase, punctuation, length and count rules.
- **Fixed** visible-prose measurement so link destinations, metadata and code do
  not inflate author counts. Rules use actual final length, exact zero limits and
  explicit not-evaluated states.
- **Added** profile/3, preferences/2 and style-spec/2, preserving historical readers
  and scoring. Short attributable samples count; sparse evidence stays limited.
- **Added** an authenticated Claude/Codex production runtime with task-scaled review,
  exact-byte receipts, selected whole human examples, profile-only mode and at most
  two repairs that retain original style inputs.
- **Added** generated human-readable delivery receipts and separate receipt-integrity
  verification that preserves failed or unevaluated check statuses. Host permission
  denials remain explicitly ungated; no sandbox bypass is automatic.
- **Added** persistent scoped corrections, shared store discovery, immutable history,
  undo and small-batch discovery/comparison. Direct persistent instructions save with
  receipts; inferred preferences require approval. No human attestation is required.
- **Preserved** rewriting and added passage-context continuation without automatically
  ingesting generated text into a human corpus.
- **Documented** the Pi adapter interface; implementation remains deferred. Companion
  bundle versions are unchanged because their contracts are unchanged.
- **Evaluation** uses a bounded two-author, three-form, three-condition comparison,
  not a renewed 20/60 release bar. Current evidence and known limits are
  recorded in [V040-PROGRESS.md](bundles/prose-author/tests/V040-PROGRESS.md).

### [0.3.0]

- **Added** `prose-style-tune`, a headless discovery, feedback, versioning, scoping,
  diff, compilation, and controlled-comparison workflow over immutable `voice-profile/2`
  evidence.
- **Added** `voice-feedback-interpret`, a read-only planner that translates one direct,
  discovery, or pairwise feedback event into a reviewable proposal. It cannot edit the
  profile or apply its own operations.
- **Added** deterministic `voice-preferences/1`, `voice-preference-proposal/1`, and
  `voice-style-spec/1` contracts with canonical digests, parent ancestry, explicit operation
  acceptance, stale-profile refusal, five-axis scopes, conflict refusal, and context-specific
  compilation.
- **Changed** `voice-draft` and its deterministic control/target cards to accept a compiled
  style specification while preserving the profile-only path. Recountable user-supplied
  controls can override named measured targets without rewriting the observed profile.
- **Documented** the repository split boundary: semantic contracts remain primitives;
  persistent corpus/project/UI state belongs in a future Style Studio product repository.

### [0.2.1]

- **Added** a conditional whole-paragraph residual-prune boundary for an overlong
  semantic revision. A corpus-blind planner selects paragraph IDs; deterministic
  code restores an explicitly locked title, normalizes an excess question mark
  on a Markdown heading, applies deletions, and recounts the complete result.
- **Added** a portable `schema` / `prompt` / `apply` CLI and routed the shipped
  `prose-draft` blank-page workflow through it only for the narrow supported case.
- **Verified** the exact immutable v0.2.0 m05 failure: the first two full-rewrite
  correction canaries remained overlong, while the bounded prune canary passed
  at 737 words with every semantic-bearing count in range. This targeted evidence
  is not represented as a fresh 20-draft acceptance run.

### [0.2.0]

- **Added** `voice-profile-render`, which converts a single-author corpus into cited
  semantic findings for deterministic `voice-profile/2` assembly. The profile covers ten
  fixed dimensions and keeps count/rate arithmetic out of the model's hands.
- **Added** `voice-draft`, a corpus-blind blank-page drafter. It receives only the request
  and rendered profile; Claude Code ships it with an empty tool allowlist.
- **Added** deterministic target compilation, semantic conformance measurement, bounded
  exact patches, and an independent factual-basis disclosure/rejection stage. These make
  unsupported claims visible; they do not guarantee factual accuracy.
- **Changed** `prose-draft` to choose between the original passage-rewrite path and the new
  blank-page path, and to label results UNGATED when `prose-tell-scan` or `prose-review`
  is unavailable.
- **Packaged** both agents for Claude Code, Codex, Cursor, generic plugin discovery, and
  loose-file installation without changing their canonical prompt bodies.
- **Evaluated** the release on two modern licensed corpora. Six fresh profiles validated;
  19/20 semantic revisions met every measured band; both underdetermined prompts refused.
  One revision retained one excess question and the run stopped before claim audits and
  critics. This known limitation is documented for v0.2.1 rather than hidden behind a
  resemblance, quality, detector, or factual-accuracy claim.

### [0.1.0]

- **Added** the `prose-draft` skill — scoped generation with two refusal paths, and edit
  ingestion as the correction channel.
