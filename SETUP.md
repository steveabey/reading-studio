# Reading Studio (v1.5) — setup guide

**One text, every resource.** Write a reading text for your class — any year group, any
type of writing, linked to anything you are teaching — then build whatever you want from
it. Teach it on the whiteboard or with pupils on devices, and print anything you need for
books.

There is no fixed lesson structure. You tick what you want to make, and the slideshow,
the pupil screens and the printable sheets are built around your choices.

---

## What it makes

### The text
You choose the year group, the type of writing (over 50 options from adventure stories to
balanced discussions), the length, the reading level, a cross-curricular link, and the
National Curriculum grammar, punctuation, prefix and suffix objectives you want woven in.
For EYFS and Year 1 there is a phonics panel so the text is decodable using only the
graphemes your class has been taught. Statutory spellings can be worked in too.

The app also writes the text to suit what you are going to do with it. Ticking the
reading-aloud resources makes it richer in dialogue and punctuation; ticking the
interrogation resources makes it leave more implied.

### 29 resources, in five groups

**🔊 Reading it aloud** — fluency
| Resource | What it is |
|---|---|
| Reading Aloud Sequence | Adds the rehearsal stages to the slideshow: echo and choral reading, paired repeated reading, then a performance read. No AI needed. |
| Prosody Annotation Guide | Your text marked up for stress, pauses and intonation, as an overlay on the board. |
| Paired Reading Record Sheet | Three re-reads, self-assessed on accuracy, expression and confidence. No AI needed. |
| Performance Prompt Card | Key lines with a tip for how to say each one. |
| Fluency Progress Check | A four-point scale for *this* text, what to listen for, pupil targets, and the words worth rehearsing first. |
| Class Reflection Questions | Short discussion prompts for after the rehearsal. |

**💬 Vocabulary**
| Resource | What it is |
|---|---|
| Vocabulary Cards | Tier 2 words with a child-friendly definition, a fresh example and a synonym. |
| Pre-teaching Vocabulary Cards | The same words set up to teach *before* reading, with word families and a talk prompt. |
| Synonym Suggestions | Five words with five synonyms each, for shades of meaning. |
| Word Matrix | Roots from the text with the prefixes and suffixes that change them. |

**🔎 Interrogating the text** — comprehension
| Resource | What it is |
|---|---|
| Stop and Think Points | Where to pause as you read aloud, the question to ask there, and what a strong answer includes. |
| Annotated Margin Questions | Analytical questions printed beside the paragraph they belong to. |
| Slow-Read Question Sequence | Questions moving through the text in order, labelled Literal, Inferential, Authorial Intent or Structural. |
| Question Ladders | Two ladders climbing from retrieval to evaluation on one moment in the text. |
| Guided Discussion Questions | Open oracy questions by section, each with sentence stems. |
| Inference Ladder | Text says → this makes me think → therefore I can infer. |
| Text Marking Task | One annotation instruction at a time, each with a "what do you notice?" prompt. |
| Writer's Craft Focus | Three crafted sentences, with a technique question and an effect question. |
| How the Text is Built | The job each paragraph does, the words that join them, and why the writer chose that order. |
| Teacher Questioning Prompts | Six deep questions specific to your text, with what to look for. |

**✨ Activities**
| Resource | What it is |
|---|---|
| Cloze Procedure | Gaps and a word bank, drag and drop on the whiteboard. |
| Unpunctuated Version | The text with the punctuation stripped out. No AI needed. |
| Sentence Improver | Plain sentences from the text to up-level, with a hint and a model. |
| Sequencing / Summary Task | Key events to put back in order, then summarise. |
| Reading Journal Prompts | Prediction, character, connection and a big question. |
| Cross-Curricular Links | The objectives in other subjects this text supports, how it supports them, a follow-on activity for each, shared vocabulary and an enquiry question. |

**❓ Comprehension**
| Resource | What it is |
|---|---|
| Comprehension Questions + Mark Scheme | Retrieval, inference, vocabulary, opinion, "what if" and deep thinking. You choose how many of each. |
| Multiple Choice Questions | Ten questions, self-marking when pupils are on devices. |
| Which Summary is Best? | Three summaries — one good, two flawed in different ways — for pupils to judge and justify. |

### Scanning a book page

Teachers don't have to generate the text. **Scan a book page** on the home
screen takes photographs or scans of pages from a book, reads the text off
them, and then everything else works exactly as normal — all 29 resources, the
slideshow and the worksheets.

Add up to eight pages (on a tablet or phone the button opens the camera),
reorder or turn them, then pick how the text is read:

| | What it does | When it works |
|---|---|---|
| **✨ Read it here** | Claude reads the pages in one click. The most accurate. | Hosted version with `ANTHROPIC_API_KEY` set |
| **💻 Read it on this computer** | Built-in reader. Nothing leaves the computer, no internet needed. | Whenever the app is at a web address — see the note below |
| **🤖 Use your own AI** | Gives you a transcription instruction to paste into ChatGPT, Copilot, Claude or Gemini along with your photos. Paste the text back. | Always |

The text then appears in a **Check the text** box before it goes any further.
Reading from a photo is never perfect, so this step matters — names, numbers
and punctuation are where mistakes show up.

**The on-device reader and `file://`.** It runs in a browser worker, and
browsers will not start one for a page opened straight off disk by
double-clicking. So in the offline edition it works when the folder is at a web
address (GitHub Pages, school web space, any local server) and is switched off,
with a reason shown, when the file is double-clicked. The other two ways work
either way.

A flat scan reads very accurately. A phone photo of a curved page under a lamp
reads well but will need a few corrections.

### Ready-made sets
If a blank list of 29 is daunting, one click fills in a sensible selection:
**Fluency session · Comprehension lesson · Close reading · Vocabulary focus · Quick check · Everything.**
You can change anything afterwards.

### 💡 Teaching ideas
A reference page of practical strategies, reachable from the home screen, the top bar, or
`…workers.dev/ideas`:

- **Build fluency** — twelve rehearsal strategies with how to run each one and when it
  works best, a ten-minute routine, and what to avoid.
- **Interrogate the text** — twelve questioning strategies for building comprehension.
- **Vocabulary** — which words are worth teaching, and a routine that works.
- **Question stems** — a bank by question type, plus follow-up moves and stems for
  children's answers.
- **Choosing a text**, **noticing progress**, and a map of which resource sets up which idea.

It works with any text, not just one made here, and it prints.

---

## Teaching it

### On the whiteboard
Teacher-led, no pupil devices. Section tabs across the top (Start · Read · Vocabulary ·
Interrogate · Activities · Comprehension · 🖨 In books), **Back / Next**, and **Answers**.

- **📖 Text** puts the whole text on the board from any slide.
- **🖍 Highlighters** in four colours. Tap words to mark them; they stay on every text slide.
- **🎯 Practise…** lets you tap the paragraphs the class will rehearse. These carry into the
  echo and paired reading. Whatever the AI suggested is offered as a starting point.
- **🔎 Focus** fades the paragraphs you are not working on.
- **🔦 Spotlight**, **✏️ Write on the board**, a timer, text size and full screen under **⋯**.
- **🖨 In books** shows every worksheet on the board, and prints them 1, 2 or 4 to a page.
  Anything with answers gets a separate teacher copy.

### Pupils on devices
Pairs join on laptops or iPads with a six-digit code. They work through the same sections,
and their answers appear on your slides as they type.

- **❄️ Time to listen** freezes every screen.
- **🔒 Talk first** locks typing so they discuss before writing.
- **📥 Pupils' answers** and a printable answers report, one pair per page.
- Model answers stay hidden until you reveal them.
- **📄 My work** lets pupils save everything they did as a PDF, with a teacher comment box.

### Saving and sharing
- Every lesson goes into the **school library** automatically once its text is approved,
  and updates itself as you work. Any member of staff can open it.
- **💾 Save** also downloads a single HTML file that works offline on any classroom
  computer, with the slides and every worksheet inside it.
- **📂 Import a file** opens a downloaded lesson or text.
- **💾 Save text for later** keeps just the text, to make something different from it another day.

### Using another AI
The built-in Cloudflare AI is free within its allowance. If you would rather use ChatGPT,
Copilot, Claude or Gemini:

1. On the text step, choose **📋 Use a different AI**.
2. Press **📋 Copy the prompt** — it is built from all your settings and every resource you ticked.
3. Paste it into the AI of your choice.
4. Paste the reply back and press **🧱 Build the lesson**.

The reply comes back as plain text with headings, so you can read and check it before
pasting. Long replies sent in two parts work too.

---

## Two builds, one codebase

Reading Studio ships in two forms, both generated from the same `src/` folder.
Adapt `src/` once and rebuild both.

| | **Hosted** (Cloudflare) | **Offline** (zero backend) |
|---|---|---|
| Text generation | Built-in AI, or bring your own | Bring your own (prompt → paste reply) |
| All 29 resources | Yes | Yes |
| Whiteboard slideshow | Yes | Yes |
| Printable worksheets | Yes | Yes |
| Teaching ideas page | Yes | Yes |
| Scan a book page | Yes | Yes |
| &nbsp;&nbsp;· read by Claude | With an API key | No |
| &nbsp;&nbsp;· read on the computer | Yes | Only when the folder is at a web address |
| &nbsp;&nbsp;· read by your own AI | Yes | Yes |
| Pupils on devices (live) | Yes | No — needs a server |
| Shared staff library | Yes | This browser only |
| To set up | A GitHub repo, a Cloudflare Worker, a staff code | Nothing. Open `index.html` |
| Cost | Free tier | Free, always |

### Rebuilding the offline version

```
node build-static.mjs
```

It writes `dist-static/` containing `index.html`, `ideas.html`, `fonts.css` and a
README. Those four files are the whole app: put them on a USB stick, a shared
drive, GitHub Pages or any web space, and open `index.html`.

The offline build works by inlining the lesson template, the fonts and the
resource catalogue into the page, then intercepting the four requests the app
would otherwise make to a server. The prompt for another AI is built in the
browser. Nothing else in `src/` is duplicated, so there is no second copy of the
app to keep in step.

If a browser gives a page opened straight off disk nowhere to store data, the
"Saved on this computer" library switches itself off and **Download lesson file**
is offered instead. A downloaded lesson file is self-contained — slides, every
worksheet and the fonts — and works offline anywhere.

---

## Installing the hosted version

### 1. Create the Worker
1. Put the contents of `DRAG-EVERYTHING-IN-HERE-TO-GITHUB` into a GitHub repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**.
3. Point it at your repository. `wrangler.toml` sets everything else up.

The repository also contains **`public/ocr/`** (about 9 MB): the on-device page
reader. `wrangler.toml` publishes it as static assets, which are served from
Cloudflare's edge and do **not** count towards the Worker's size limit. Delete
the folder if you don't want on-device reading — the app checks for it and
falls back gracefully.

### 2. Set the staff code
**Settings → Variables and Secrets** on your Worker:

| Name | Required | What it does |
|---|---|---|
| `STAFF_CODE` | Yes | The code staff type once to use the app. |
| `ANTHROPIC_API_KEY` | No | Adds Claude as a second AI option, and lets Claude read scanned book pages in one click. |
| `ANTHROPIC_MODEL` | No | Overrides the Claude model. |
| `WORKERS_AI_MODEL` | No | Overrides the Cloudflare model. |

### 3. Check it works
Open your `…workers.dev` address. You should see the Reading Studio home screen. Live
lessons and the school library need the Durable Object binding in `wrangler.toml`, which
is already there — no extra setup.

### Addresses
| Path | What it is |
|---|---|
| `/` | The app |
| `/ideas` | Teaching ideas |
| `/live` | The live lesson dashboard |
| `/join` | Where pupils join |

---

## Notes

- **British English throughout**, in the app and in everything the AI writes.
- **Nothing is compulsory.** A text on its own is a perfectly good output.
- **Each tick is one AI request**, so a big selection takes a little longer. The progress bar
  shows where it is up to, and any single resource can be remade on its own with **↻**.
- **Texts can be any length**, from a sixty-word phonics text to a long chapter.
- **The whole text is always shown.** Choosing a passage to rehearse marks it rather than
  hiding the rest.
- **No timings in the slides**, so a lesson can run over more than one session.

---

## Credits

Built as a general-purpose version of a school reading app. The approach reflects
mainstream evidence on the teaching of reading: fluency taught explicitly through
modelling and repeated reading, vocabulary taught directly and in context, and
comprehension built by interrogating texts with questions planned for depth and grounded
in evidence.
