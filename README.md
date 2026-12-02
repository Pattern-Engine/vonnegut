# Vonnegut

Personal-style writing tools for coding agents. Draft, rewrite and continue prose
using your examples and preferences; keep corrections, profiles and optional
writing metrics in one shared place across compatible installations.

You ask your coding agent to write. The skills handle preparation, model calls,
checks and bounded repairs. There is no separate writing application to operate.

## What you can do

- Draft a reply, turn an outline into a post, rewrite a passage or continue it.
- Learn advisory patterns from attributable human writing and select whole examples.
- Save explicit style preferences with scope, version history and undo.
- Check supported mechanical rules against the delivered text; review voice and fidelity.
- Opt into numerical history to compare patterns over time without retaining the
  source prose in the metrics store.

Observed frequencies are tendencies, not compulsory quotas. Missing checks stay
visible. These tools do not guarantee resemblance, quality, factual accuracy or
detector outcomes. Example facts are not automatically facts about you.

## Six independently installable bundles

| Bundle | Version | Purpose |
|---|---|---|
| [prose-author](bundles/prose-author/) | 0.10.1 | Drafting (from a brief or an approved outline), profiles, persistent preferences, opt-in history, corpus intake, repurposing |
| [prose-review](bundles/prose-review/) | 0.8.0 | Voice, fidelity (provenance-aware), structure, medium and reader-persona critics, a chief editor's reading pass, plus a plan-based reviser |
| [prose-tell-scan](bundles/prose-tell-scan/) | 0.1.1 | Deterministic prose measurements and report-only signals |
| [prose-outline](bundles/prose-outline/) | 0.4.1 | Brainstormed angles from a voice-memo transcript, an interview that settles the brief, outlines from a brief or candidate outlines in different shapes, a draft's implied outline, diffs, per-project persistence |
| [prose-bible](bundles/prose-bible/) | 0.1.0 | Cross-file continuity index, per-project bible, and a critic that cites two places or nothing |
| [prose-research](bundles/prose-research/) | 0.1.0 | Sources pinned by sha, a dossier and claims ledger, quote / link / coverage checks, provenance for the fidelity critic |

Install all six for the complete writing workflow. Eleven agents and eleven
skills ship; the experimental `prose-pattern-critic` source remains held.

## Install

Use Node.js 22+ and an authenticated Claude Code or Codex CLI for the full runtime.
Model calls use the configured CLI sessions; no separate API key is required.

### Codex

```bash
git clone https://github.com/Pattern-Engine/vonnegut.git
cd vonnegut
node install-prose-codex.mjs
node install-prose-codex.mjs --check
```

This installs the local checkout's six plugins and eleven custom agents. Keep
the checkout at that path. Start a new session, then ask for `$prose-draft`,
`$prose-style-tune`, `$prose-corpus`, `$prose-repurpose`, `$tell-scan`, `$prose-brainstorm`, `$prose-interview`, `$prose-outline`, `$prose-bible`, `$prose-research` or `$prose-edit`.

### Claude Code

```text
/plugin marketplace add Pattern-Engine/vonnegut
/plugin install prose-author@vonnegut
/plugin install prose-review@vonnegut
/plugin install prose-tell-scan@vonnegut
/plugin install prose-outline@vonnegut
/plugin install prose-bible@vonnegut
/plugin install prose-research@vonnegut
```

Restart the session and ask for `prose-draft`, `prose-style-tune`, `prose-brainstorm`, `prose-interview`, `prose-outline`, `prose-bible`, `prose-research` or `prose-edit`.
For loose files, clone the repo and run `./install.sh` (Windows: `./install.ps1`).
Use `--project` (`-Project` on Windows) to install into the current project.

The [installation guide](bundles/prose-author/INSTALL.md) covers updates, local
candidates, dependency discovery and other harnesses. If you already use the
agent-primitives versions, read [migration](docs/MIGRATION.md) before enabling duplicates.

### Shared writing memory

Ask: “Set up one shared personal writing identity for my writing tools.”
The registry defaults to `~/.config/prose-author/identities`, outside plugin
installations. The repo rename does not move your corpus, profiles, preferences
or history. Installation does not enable collection. See [shared identities](bundles/prose-author/skills/prose-draft/references/identities.md).

Codex and Claude extensions inside Devin use their respective native installations.
Other hosts need skill discovery and a supported CLI backend. Pi's adapter
interface is documented, but there is no native Pi generation adapter.

## Development and evidence

Canonical agent prompts live in `primitives/agents/`; deployable bundles live in
`bundles/`. Their prompt bodies must match exactly. The runtime is dependency-free
Node.js; skills carry their tooling through relative paths.

Run the engineering checks locally:

```bash
node tools/check.mjs
node tools/check.mjs --mutations
```

The second command adds the full mutation sweep. Neither command generates new
model drafts. There are no GitHub Actions workflows. See [contributing](CONTRIBUTING.md),
[portability](docs/portability.md), [wiring](docs/wiring.md) and [extraction verification](docs/EXTRACTION-VERIFICATION.md).
Planned work lives in the [roadmap](docs/ROADMAP.md); its [status checklist](docs/roadmap/STATUS.md)
also pins every bundle version, and the checks fail when the two drift. The path from a spoken idea to a
reviewed draft is described end to end in [`docs/workflow.md`](docs/workflow.md).

With both CLIs installed, `node tools/check-installation.mjs` tests plugin and
loose-file installation in temporary configuration directories, without changing
your active installations or making model calls.

This toolkit was developed in [agent-primitives](https://github.com/ConnorBritain/agent-primitives)
and extracted at commit `052a54a`. Historical tests and licensed evaluation corpora
remain available; old acceptance thresholds are historical evidence, not current
runtime promises. [Provenance](docs/PROVENANCE.md) records what moved and what did not.

## License

Code and original prompts: [MIT](LICENSE). Vendored writing samples retain their
individual public-domain or Creative Commons terms and attribution files; the MIT
license does not replace those terms. This project is not affiliated with or
endorsed by Kurt Vonnegut or his estate.
