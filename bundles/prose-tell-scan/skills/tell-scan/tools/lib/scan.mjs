/**
 * Phase 1a — catalog scan. Deterministic, no model calls.
 *
 * Reports DENSITY (hits per 1000 words) rather than raw counts, because a raw
 * count is not comparable across lengths and every threshold in the profile
 * system is expressed as a density.
 *
 * Every hit carries a line number and the matched text. A finding a human
 * cannot locate is a finding they cannot act on or argue with, and arguing with
 * it is the point — this tool emits signals for a person to weigh, never a
 * verdict.
 */

import { lineIndex, perThousand, words } from "./text.mjs";

/**
 * Compile one catalog entry to a global regex.
 *
 * Lexical entries are word-bounded automatically so the catalog can hold plain
 * words. Structural entries carry their own anchoring, because the shapes they
 * match are rarely word-shaped.
 */
function compile(entry) {
  const src = entry.kind === "lexical" ? `\\b(?:${entry.pattern})\\b` : entry.pattern;
  try {
    return new RegExp(src, entry.flags || "gi");
  } catch (err) {
    throw new Error(`catalog entry "${entry.id}": bad pattern — ${err.message}`);
  }
}

/**
 * A window of surrounding prose, with the match marked.
 *
 * A bare matched word is not reviewable: "genuinely" tells you nothing about
 * whether this particular "genuinely" is doing work. The sentence around it
 * does, and the whole design premise here is that a human decides.
 */
function context(text, index, length, window = 34) {
  const from = Math.max(0, index - window);
  const to = Math.min(text.length, index + length + window);
  const before = text.slice(from, index).replace(/\s+/g, " ");
  const hit = text.slice(index, index + length).replace(/\s+/g, " ");
  const after = text.slice(index + length, to).replace(/\s+/g, " ");
  return `${from > 0 ? "…" : ""}${before}«${hit}»${after}${to < text.length ? "…" : ""}`;
}

/**
 * Is this hit allowlisted?
 *
 * Checked against the MATCHED TEXT and the entry id, never against the pattern
 * source. The prototype checked the pattern source, which meant an allowlist
 * entry only worked when it happened to be a literal prefix of the regex —
 * "underscore" suppressed "underscore[sd]?" but "underscores" suppressed
 * nothing.
 */
function allowed(entry, matchText, allow) {
  if (allow.has(entry.id.toLowerCase())) return true;
  const t = matchText.toLowerCase().trim();
  if (allow.has(t)) return true;
  // Allow a base form to cover its inflections: "foster" covers "fostering".
  for (const term of allow) {
    if (t === term || t.startsWith(term) && t.length - term.length <= 3) return true;
  }
  return false;
}

/**
 * Run the catalog over prepared (masked) text.
 *
 * @param {string} text    masked, apostrophe-folded document — offsets align with the original
 * @param {object} catalog merged catalog (base + profile overrides)
 * @param {Set<string>} allow  allowlisted terms for this register
 * @param {object} opts    { maxExamples, display }
 *   maxExamples — how many examples to retain per entry
 *   display     — text to QUOTE from, when it differs from the text MATCHED against.
 *                 Both are offset-identical (see normaliseApostrophes), so the
 *                 report can show "isn’t" as the author typed it while the regex
 *                 matched "isn't". Without this the tool would quietly rewrite
 *                 the user's punctuation back at them in its own findings.
 */
export function scanCatalog(text, catalog, allow, { maxExamples = 4, display } = {}) {
  const shown = display ?? text;
  const lineOf = lineIndex(text);
  const wordCount = words(text).length;
  const findings = [];
  const suppressed = [];

  for (const entry of catalog.entries) {
    const re = compile(entry);
    const hits = [];
    let skipped = 0;
    let m;

    while ((m = re.exec(text)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex += 1; // zero-width match guard: never loop forever
        continue;
      }
      if (allowed(entry, m[0], allow)) {
        skipped += 1;
        continue;
      }
      hits.push({
        line: lineOf(m.index),
        offset: m.index,
        text: shown.slice(m.index, m.index + m[0].length).replace(/\s+/g, " ").trim(),
        context: context(shown, m.index, m[0].length),
      });
    }

    if (skipped > 0) suppressed.push({ id: entry.id, label: entry.label, count: skipped });
    if (hits.length === 0) continue;

    findings.push({
      id: entry.id,
      label: entry.label,
      category: entry.category,
      kind: entry.kind,
      severity: entry.severity,
      confidence: entry.confidence,
      tier: entry.tier || null,
      always_flag: Boolean(entry.always_flag),
      era: entry.era || null,
      note: entry.note,
      source: entry.source,
      count: hits.length,
      per_1k: perThousand(hits.length, wordCount),
      lines: hits.slice(0, maxExamples).map((h) => h.line),
      examples: hits.slice(0, maxExamples).map((h) => h.text),
      contexts: hits.slice(0, maxExamples).map((h) => ({ line: h.line, text: h.context })),
    });
  }

  findings.sort(
    (a, b) => b.severity - a.severity || b.per_1k - a.per_1k || a.label.localeCompare(b.label),
  );
  return { findings, suppressed, wordCount };
}

/**
 * A colon in running prose: after a word or a closing mark, before a space or
 * the line end. Not counted: a colon with no space after it (9:30, 3:1, verse
 * references, emoji shortcodes), a colon on a list-item, heading, table, or
 * blockquote line (structure, not prose), and a letter salutation. Code, URLs,
 * and frontmatter are already masked before this runs.
 *
 * COUNTED ON EVERY RUN, NOT FLAGGED. Added 2026-12-08 on the owner's direction:
 * he reads heavy colon use as a tell in model drafts written for him and asked
 * for a counter that flags. Whether and how this rate should flag is an OPEN
 * QUESTION FOR THE OWNER, not a settled rejection. As a density-gated catalog
 * entry at the shared severity-1 fallback (1.0 per 1000, three hits) it turned
 * an existing selftest red (pattern fixture p-watch-dogs-no-detail, a human
 * text at 2.4 per 1000, stopped scanning quiet), and the rule was to stop and
 * report rather than edit that test.
 *
 * THE ONE PLACE THESE MEASUREMENTS LIVE. Measured once, with this regex and the
 * `setup-colon` pattern, on this repo's own test sets under tests/corpus. They
 * describe those files, not any population of writers or models, and they are
 * not calibrated bands. Raw pooled rate per 1000 words, prose colons / setup
 * colons: corpus/ai (33 Wikipedia-judged AI documents) 6.25 / 2.06;
 * corpus/human (12 pre-2022 encyclopedic documents) 2.33 / 0.53;
 * human-professional 3.40 / 1.48; human-essays/gutenberg 2.20 / 0.73;
 * human-essays/pluralistic (one writer) 18.04 / 6.15. At the 1.0 fallback the
 * prose-colon rate would have flagged 10 of the 12 corpus/human files. One
 * human writer runs at about three times the corpus/ai rate, so a high rate is
 * a habit to look at, never a verdict about who wrote a text.
 *
 * KEEP IN STEP: the line guard below (list, heading, table, blockquote,
 * salutation) is copied into the `setup-colon` pattern in _base/catalog.json,
 * because catalog patterns are data-only strings. A selftest asserts the copy
 * is identical, so the count and the flag cannot silently disagree.
 */
export const PROSE_LINE_GUARD =
  String.raw`(?<=^(?![ \t]*(?:[-*+]|\d+[.)]|#{1,6}|\||>)[ \t])(?![ \t]*(?:Dear|Hi|Hello|Hey)\b)[^\n]*)`;

const PROSE_COLON = new RegExp(
  String.raw`(?=:)(?<=[\p{L}\p{N})\]"'”’*_])(?<!(?:^|[ \t]):[\w+-]+)` +
    PROSE_LINE_GUARD +
    String.raw`:(?=(?:\*\*?|__?)?(?:[ \t]|$))`,
  "gmu",
);

/**
 * Punctuation and formatting measures that are counted rather than matched.
 *
 * Em-dash density is the one people ask about. It is reported, but it is a weak
 * signal on its own: plenty of good writers lean on the em dash, and treating it
 * as strong evidence is how a scanner starts flagging its own repo's docs.
 */
export function scanFormatting(text, paras, wordCount) {
  const count = (re) => (text.match(re) || []).length;

  const emDash = count(/[—–]/g) + count(/(?<=\S) -{2} (?=\S)/g);
  const colons = count(PROSE_COLON);
  const bold = count(/\*\*[^*\n]+\*\*/g);
  const headings = count(/^\s{0,3}#{1,6}\s+\S/gm);
  const curly = count(/[“”‘’]/g);
  const straight = count(/["']/g);

  return {
    em_dash: { count: emDash, per_1k: perThousand(emDash, wordCount),
               per_para: paras.length ? Math.round((emDash / paras.length) * 100) / 100 : 0 },
    colons: { count: colons, per_1k: perThousand(colons, wordCount) },
    bold: { count: bold, per_1k: perThousand(bold, wordCount) },
    headings: { count: headings, per_1k: perThousand(headings, wordCount) },
    // Mixed quote styles inside one document suggest paste-assembly rather than
    // authorship. Only meaningful when both appear in quantity.
    quotes: { curly, straight, mixed: curly > 2 && straight > 2 },
  };
}
