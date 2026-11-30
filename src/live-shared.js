/* ==================================================================
   Live lessons — which activities pupils get, and the pupil-safe copy
   of a lesson pack (model answers removed until the teacher reveals).
   ================================================================== */

const LABELS = {
  text: "Read the text", glossary: "Key vocabulary",
  performance_card: "Performance practice", paired_reading: "Paired reading record", fluency_reflection: "Reflection questions",
  vocab_cards: "Vocabulary cards", margin_questions: "Margin questions", text_marking: "Text marking",
  slow_read_questions: "Slow-read questions", sentence_effect: "Writer's craft",
  vocab_pretach: "Pre-teach vocabulary", discussion_questions: "Discussion questions", inference_ladder: "Inference ladder",
  sequencing_task: "Sequencing", reading_journal: "Reading journal",
  cloze: "Cloze", unpunctuated: "Punctuate the text", synonyms: "Synonyms", mcq: "Multiple choice",
  word_matrix: "Word matrix", sentence_improver: "Sentence improver", comprehension: "Comprehension questions"
};
const KIND = {
  text: "read", glossary: "cards", vocab_cards: "cards", vocab_pretach: "cards",
  performance_card: "perform", paired_reading: "rating", fluency_reflection: "questions",
  margin_questions: "questions", text_marking: "marking", slow_read_questions: "questions", sentence_effect: "questions",
  discussion_questions: "questions", inference_ladder: "questions", sequencing_task: "sequence", reading_journal: "questions",
  cloze: "cloze", unpunctuated: "edit", synonyms: "questions", mcq: "mcq", word_matrix: "questions",
  sentence_improver: "questions", comprehension: "questions"
};
/* Same running order as the teacher's slideshow */
const GROUP_ORDER = {
  fluency: ["text", "paired_reading", "performance_card", "fluency_reflection"],
  extended: ["vocab_pretach", "text", "discussion_questions", "inference_ladder", "sequencing_task", "reading_journal"],
  close: ["text", "vocab_cards", "margin_questions", "slow_read_questions", "text_marking", "sentence_effect"]
};
const LESSON_ORDER = ["fluency", "extended", "close"];
const EXTRAS = ["cloze", "unpunctuated", "synonyms", "mcq", "word_matrix", "sentence_improver"];
const SECTION = { fluency: "Fluency Read", close: "Close Read", extended: "Extended Read", extra: "Activities", comp: "Comprehension" };

export function buildActivities(pack) {
  const R = (pack && pack.resources) || {};
  const has = id => Object.prototype.hasOwnProperty.call(R, id) && R[id];
  const out = [{ id: "title", label: "Welcome", kind: "title", group: "intro" }];
  const gl = pack && pack.text && pack.text.glossary;
  if (gl && gl.length && !(pack.lessonTypes || []).some(g => g === "extended" || g === "close")) out.push({ id: "glossary", label: LABELS.glossary, kind: "cards", group: "intro" });
  let textAdded = false;
  const addText = g => { if (!textAdded) { out.push({ id: "text", label: LABELS.text, kind: "read", group: g }); textAdded = true; } };
  const LT = LESSON_ORDER.filter(g => (pack.lessonTypes || []).includes(g));
  LT.forEach((g, k) => {
    out.push({ id: "div:" + g, label: SECTION[g], kind: "title", group: g });
    (GROUP_ORDER[g] || []).forEach(id => {
      if (id === "text") addText(g);
      else if (has(id)) out.push({ id, label: LABELS[id], kind: KIND[id], group: g });
    });
  });
  const ex = EXTRAS.filter(has);
  if (ex.length || has("comprehension")) addText("intro");
  if (ex.length) { out.push({ id: "div:extra", label: SECTION.extra, kind: "title", group: "extra" }); ex.forEach(id => out.push({ id, label: LABELS[id], kind: KIND[id], group: "extra" })); }
  if (has("comprehension")) {
    out.push({ id: "div:comp", label: SECTION.comp, kind: "title", group: "comp" });
    out.push({ id: "comprehension", label: LABELS.comprehension, kind: "questions", group: "comp" });
  }
  addText("intro");
  return out;
}

/* Remove teacher-only information */
export function pupilPack(pack) {
  const R = pack.resources || {};
  const t = pack.text || {};
  const strip = (arr, keys) => (arr || []).map(o => {
    if (!o || typeof o !== "object") return o;
    const c = { ...o }; keys.forEach(k => delete c[k]); return c;
  });
  const P = {};
  for (const [id, d] of Object.entries(R)) {
    if (!d || id === "questioning_prompts") continue;
    switch (id) {
      case "comprehension": case "slow_read_questions":
        P[id] = { questions: strip(d.questions, ["answer"]) }; break;
      case "margin_questions": P[id] = { items: strip(d.items, ["answer"]) }; break;
      case "sentence_effect": P[id] = { items: strip(d.items, ["notes"]) }; break;
      case "inference_ladder": P[id] = { example: d.example, ladders: strip(d.ladders, ["think", "infer"]) }; break;
      case "sentence_improver": P[id] = { sentences: strip(d.sentences, ["model"]) }; break;
      case "text_marking": P[id] = { tasks: strip(d.tasks, ["examples"]) }; break;
      case "word_matrix": P[id] = { roots: strip(d.roots, ["words"]) }; break;
      case "mcq": P[id] = { questions: strip(d.questions, ["answer"]) }; break;
      default: P[id] = d;
    }
  }
  return {
    meta: pack.meta || {}, lessonTypes: pack.lessonTypes || [], objectives: pack.objectives || {},
    text: { title: t.title, paragraphs: t.paragraphs || [], glossary: t.glossary || [], spellingsUsed: t.spellingsUsed || [] },
    resources: P
  };
}

/* The full (teacher) data for one activity, used when answers are revealed */
export function revealData(pack, act) {
  return (pack.resources || {})[act] || null;
}
