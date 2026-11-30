/* ==================================================================
   Live lessons — which activities pupils get, and the pupil-safe copy
   of a lesson pack (model answers removed until the teacher reveals).
   ================================================================== */

const LABELS = {
  text: "Read the text", glossary: "Key vocabulary",
  performance_card: "Performance practice", paired_reading: "Paired reading record",
  fluency_rubric: "Fluency progress check", fluency_reflection: "Reflection questions",
  vocab_cards: "Vocabulary cards", vocab_pretach: "Pre-teach vocabulary",
  synonyms: "Synonyms", word_matrix: "Word matrix",
  stop_and_think: "Stop and think", margin_questions: "Margin questions",
  slow_read_questions: "Slow-read questions", question_ladder: "Question ladders",
  discussion_questions: "Discussion questions", inference_ladder: "Inference ladder",
  text_marking: "Text marking", sentence_effect: "Writer's craft", text_structure: "How the text is built",
  cloze: "Cloze", unpunctuated: "Punctuate the text", sentence_improver: "Sentence improver",
  sequencing_task: "Sequencing", reading_journal: "Reading journal", cross_curricular: "Cross-curricular links",
  comprehension: "Comprehension questions", mcq: "Multiple choice", best_summary: "Which summary is best?"
};
/* Which pupil screen each resource uses */
const KIND = {
  text: "read", glossary: "cards", vocab_cards: "cards", vocab_pretach: "cards",
  performance_card: "perform", paired_reading: "rating", fluency_reflection: "questions",
  stop_and_think: "questions", margin_questions: "questions", slow_read_questions: "questions",
  question_ladder: "questions", discussion_questions: "questions", inference_ladder: "questions",
  sentence_effect: "questions", text_marking: "marking", text_structure: "questions",
  sequencing_task: "sequence", reading_journal: "questions", cloze: "cloze", unpunctuated: "edit",
  synonyms: "questions", word_matrix: "questions", sentence_improver: "questions",
  comprehension: "questions", mcq: "mcq", best_summary: "questions"
};
/* Same running order as the teacher's slideshow (see DECK_ORDER in the lesson player).
   Resources with no pupil screen of their own are simply left out. */
const SECTION_ORDER = ["read", "vocab", "explore", "activities", "comp"];
const GROUP_ORDER = {
  read:       ["text", "paired_reading", "performance_card", "fluency_reflection"],
  vocab:      ["vocab_pretach", "vocab_cards", "synonyms", "word_matrix"],
  explore:    ["stop_and_think", "margin_questions", "slow_read_questions", "question_ladder",
               "discussion_questions", "inference_ladder", "text_marking", "sentence_effect", "text_structure"],
  activities: ["cloze", "unpunctuated", "sentence_improver", "sequencing_task", "reading_journal"],
  comp:       ["best_summary", "comprehension", "mcq"]
};
const SECTION = { read: "Read the text", vocab: "Vocabulary", explore: "Interrogating the text", activities: "Activities", comp: "Comprehension" };

/* Resources that are for the teacher only — they never reach pupil screens */
const TEACHER_ONLY = ["questioning_prompts", "prosody_guide", "fluency_rubric", "cross_curricular", "read_aloud_cycle"];

export function buildActivities(pack) {
  const R = (pack && pack.resources) || {};
  const has = id => Object.prototype.hasOwnProperty.call(R, id) && R[id];
  const out = [{ id: "title", label: "Welcome", kind: "title", group: "intro" }];
  const gl = pack && pack.text && pack.text.glossary;
  const hasVocabRes = ["vocab_pretach", "vocab_cards"].some(has);
  if (gl && gl.length && !hasVocabRes) out.push({ id: "glossary", label: LABELS.glossary, kind: "cards", group: "intro" });

  let textAdded = false;
  const addText = g => { if (!textAdded) { out.push({ id: "text", label: LABELS.text, kind: "read", group: g }); textAdded = true; } };

  SECTION_ORDER.forEach(g => {
    const ids = (GROUP_ORDER[g] || []).filter(id => id === "text" || has(id));
    // the text itself is always available to pupils
    if (g === "read") {
      out.push({ id: "div:read", label: SECTION.read, kind: "title", group: "read" });
      addText("read");
      ids.filter(id => id !== "text").forEach(id => out.push({ id, label: LABELS[id], kind: KIND[id], group: g }));
      return;
    }
    if (!ids.length) return;
    out.push({ id: "div:" + g, label: SECTION[g], kind: "title", group: g });
    ids.forEach(id => out.push({ id, label: LABELS[id], kind: KIND[id], group: g }));
  });
  addText("read");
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
    if (!d || TEACHER_ONLY.includes(id)) continue;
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
      case "stop_and_think": P[id] = { stops: strip(d.stops, ["listenFor"]) }; break;
      case "question_ladder":
        P[id] = { ladders: (d.ladders || []).map(l => ({ ...l, rungs: strip(l.rungs, ["answer"]) })) }; break;
      case "text_structure":
        P[id] = { overview: "", question: d.question, links: strip(d.links, ["type", "effect"]), parts: strip(d.parts, ["job"]) }; break;
      case "best_summary":
        P[id] = { question: d.question, summaries: strip(d.summaries, ["verdict", "why"]) }; break;
      default: P[id] = d;
    }
  }
  return {
    meta: pack.meta || {}, groups: pack.groups || [], objectives: pack.objectives || {},
    text: { title: t.title, paragraphs: t.paragraphs || [], glossary: t.glossary || [], spellingsUsed: t.spellingsUsed || [] },
    resources: P
  };
}

/* The full (teacher) data for one activity, used when answers are revealed */
export function revealData(pack, act) {
  return (pack.resources || {})[act] || null;
}
