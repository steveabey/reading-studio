# Reading Works (v8.0) — setup guide

## What's new in v8.0 (brought across from Reading Studio)

- **📷 Scan a book page** (new home card).
  - Add up to eight photos or scans of pages. On a tablet or phone, the button opens the camera. You can reorder pages or turn them round.
  - Then read the text off them in one of three ways:
    - **✨ Read it here** uses Claude. It's the most accurate, but needs the `ANTHROPIC_API_KEY` secret.
    - **💻 Read it on this computer** is a built-in reader. Nothing leaves the computer and no key is needed.
    - **🤖 Use your own AI** copies an instruction to paste into ChatGPT, Copilot, Claude or Gemini along with your photos.
  - The text then appears in **Check the text** so you can fix any mistakes before using it.
- **Use your own text** now works out the paragraphs for you.
  - Paste from Word, a PDF or a website, and lines broken by the page are joined back together.
  - A preview shows exactly what paragraphs you'll get.
  - **Keep every line break** keeps poems and playscripts as they are.
  - **📂 Open a file** reads a Word (.docx) or text (.txt) file straight in.
- **The reading text is centred on the board** in a comfortable column with the title centred. Pupils' screens and the 📖 Text window match.
- Everything else stays split into Fluency, Extended and Close lessons as before.

**Upload note:** there's a new **`public`** folder (about 9 MB) holding the built-in page reader. Upload it along with `src`, `wrangler.toml`, `package.json` and `SETUP.md`. `wrangler.toml` now publishes it as static files, which don't count towards the Worker's size limit. If you leave it out, **Read it on this computer** shows as unavailable, and the other two ways still work.

## What's new in v7.8

- **Pupils see your annotations live.** On any text slide, pupils' screens copy what you do as you do it: highlights in every colour, 🔤 statutory spellings, the paragraphs chosen to practise, 🔎 Focus (fading the rest) and the 🔦 spotlight.
- **No Reader A/B on pupil screens while they're listening.** The buttons only appear when pupils are reading, which means the paired reading and performance slides.
- **Echo and choral reading.**
  - It picks up the paragraphs you chose during teacher modelling, and says so.
  - **✏️ Choose who reads what** now lists each sentence with clear buttons: **Echo it back**, **Everyone together**, **Teacher reads** or **Skip**.
  - There are also quick buttons to give every sentence to one reader, or to take turns between echo and everyone.
- **Paired reading (fluency and extended) is at pupils' own pace.** It shows the whole text with the practice paragraphs marked, and there's no line-by-line clicking. Use the highlighter to mark tricky bits, and they appear on pupils' screens. Pupils can use Reader A / Reader B.
- **Perform it** shows the practice paragraphs marked, with 🔎 Focus to fade the rest.
- **Reflection questions show one at a time.** **Next question** replaces the last one on the board. Pupils see the questions build up one by one as you move on.

## What's new in v7.7

**Live lessons (slideshow)**
- **Follow has gone.** When you lead, pupils always follow the slide.
- **❄️ Time to listen** sits bottom left. It freezes screens and shows "Time to listen", replacing the separate Freeze and Eyes-on-me buttons. The dashboard has the same single button.
- **The join code and number online** sit bottom right. Click it for the QR code.
- **Clearer buttons.** **🔒 Talk first** (shows "Typing locked" while on) and **📥 Pupils' answers**. The section tabs keep small labels next to their coloured dots.
- **Reading parts reach pupils.** In echo/choral and paired reading, pupils see the same script, with who reads each line and the current line lit up, as you move through it or change it.
- **Pupils' headings match your slide.** For example, they see "Listen to the text" during the teacher's read.
- **Multiple choice is teacher-led.**
  - The board shows one question, and tapping an option only marks it.
  - **✔ Show the answer** reveals it.
  - Pupils see the questions build up one at a time and get no feedback until you show the answer, so they can't copy.
  - The dashboard still marks every choice.
- **Inference ladders on pupil screens are one card per ladder**: the quote once, "This makes me think" with "Therefore I can infer" straight underneath, then one agreed/disagreed and send row.

**Slides**
- **Start slides fit on one row**: 5 steps for Fluency, 6 for Extended.
- **Echo and paired reading make the current line stand out more** and fade the others further.
- **Choosing readers is simpler.** Tap a sentence to cycle Partner A → Partner B → Both → nobody (or Echo → Everyone → Teacher → nobody). The extra buttons have gone, leaving *by sentence*, *by paragraph* and *Clear*.
- **Reflection questions sit beside the paragraphs that were practised** (or the whole text if none were chosen).
- **💾 Save** on the top bar saves where you're up to: the slide, chosen paragraphs, reading parts, highlights, quiz progress and text size. Next time the lesson opens, **↩ Carry on where you left off?** offers to restore it. This saves in that browser on that computer.

## What's new in v7.6

- **Choosing practice paragraphs works reliably.** Each tap adds or removes just that paragraph.
- **Clear all**, **Use the suggestion** and **Done** sit in a small bar that appears while you choose.
- **A tidier toolbar.** Every text tool now sits in one slim bar above the text:
  - 🎵 Prosody, 🔤 Spellings and 🔦 Spotlight
  - the four highlight colours, 🧽 and ✕
  - 🎯 Practise… and 🔎 Focus
  
  Hover over a button to see what it does. The echo and paired reading slides use the same slim bar.

## What's new in v7.5 (lesson slides)

- **Highlighter colours.** Red, blue, green and yellow buttons sit in the text toolbar. Choose a colour, then tap words. Tap a highlighted word again to remove it. **🧽** rubs out one highlight and **Clear all** removes every highlight.
- **The teacher chooses the paragraphs to practise.** After modelling the read, press **🎯 Choose paragraphs to practise** and tap the paragraphs.
  - The echo/choral and paired reading then use those paragraphs.
  - The AI's choice is offered as a suggestion.
  - **Practise the whole text** clears the choice.
- **No lesson numbers.** The title page, tabs and section names just say Fluency Read, Extended Read and so on.
- **✏️ Write is on the top bar.** When it's on, the pen colours, a rubber, **Clear** and **Done** appear in the bar.

## What's new in v7.4 (lesson slides)

- **Child-friendly lesson start slides.** Each one says what a Fluency, Extended or Close Read is and what the class will do, using picture cards. The numbered stages and the timings have gone.
- **No timings anywhere in the lessons**, because a lesson may run over more than one session.
- **The whole text is always shown.** On fluency and close read text slides, the chosen passage is marked rather than the rest being hidden. **🔎 Focus on paragraphs…** fades the rest.
- **🖍 Highlight.** Tap words to highlight them. Tapping again changes the colour (yellow, then green, then pink) and once more removes it. Highlights stay on every text slide. **🧽 Clear highlights** removes them.
- **Echo/choral and paired reading look different from the teacher's read.** They show the text as a script with a reader for every line (Echo it back, Everyone together or Teacher reads; Partner A, Partner B or Both). **Next line** moves the class through it. Use **✏️ Choose who reads what** to tap sentences and give them to a reader, or to take turns by sentence or by paragraph. The Extended Read's second read works the same way.
- **Inference ladders read downwards**: The text says → This makes me think → Therefore I can infer. This applies on the board and on the printed sheet.
- **Text size buttons (A− / A+)** are always at the right-hand edge of the screen. They also work in the 📖 Text window.
- **Reflection questions appear one at a time.** Use **Next question**.
- **Lessons downloaded before v7.4 keep the old slides.** Open them from the library, or import the file, and download again to get the new ones.

## What's new in v7.3

- **Every lesson goes into the school library automatically.**
  - A lesson is saved once its text is approved (or once it has resources).
  - The library copy then updates by itself as you work.
  - The top bar shows **✅ In the library** when it's up to date.
- **💾 Save** is still there for a downloaded copy (**Also download a file**), a new copy in the library, or a change of name.
- **Recently saved** has gone from the bottom of the home screen. Use **📚 School library** to find saved lessons.

## What's new in v7.2

- The first home card's title now reads **New Plan**.

## What's new in v7.1

- **Reading CPD is part of the app.** It opens in a panel over whatever you're doing, from:
  - **🎓 Reading CPD** in the top bar
  - the home card
  - **ℹ️ About this lesson** on each lesson tile
  - the live lesson dashboard
  
  Close it to carry on where you were.
- **Texts can be any length.** The length list goes up to 1500 words, and **Another length…** takes any word count. The AI keeps to the length you choose.
- **Shorter passages are only suggested for long texts.** For a long text, the AI may suggest a shorter fluency passage or close read extract. Otherwise each lesson uses the whole text. Under **Lesson plan**, clear the box to teach the whole text.


## What's new in v7

- **Lessons follow the school's Christopher Such documents.** The prompts now give the AI the purpose, stages, timing and text demands of each structure (Step 1 Fluency Read, Step 2 Extended Read, Step 3 Close Read), for Cloudflare AI and for the copy-and-paste prompt.
- **Two or three lessons from one text stay separate.** They share one slideshow, but each lesson has its own start slide (Lesson 1 of 2, timing, objective, stages) and its own tab (**1 · Fluency**, **2 · Close**). Every slide shows its stage, for example *Stage 2 of 5 · Echo / choral reading*.
  - **Fluency Read:** teacher modelling → echo and choral reading → paired repeated reading → performance read → reflection, using a 100–200 word passage.
  - **Extended Read:** activate prior knowledge → vocabulary pre-teaching → first read (teacher) → second read (pupils) → comprehension and discussion → short follow-up, using the whole text.
  - **Close Read:** first read for gist → vocabulary and concepts → rereading with purpose → text annotation → discussion / written response, using a 100–300 word extract.
- **Lesson plan on the text step.** The AI chooses the fluency passage and the close read extract (different paragraphs where possible), prior-knowledge questions, a gist question and a final response question. Teachers can change any of them under **Lesson plan**.
- The lesson order is now Fluency, Extended, Close, to match the documents.
- **Reading CPD.** A new home card (and `…workers.dev/cpd`) is a staff refresher on the three lesson structures: fluency basics, each lesson's stages, a side-by-side comparison, choosing texts, monitoring, and how the app builds each lesson.
- The home screen card is now called **Plan**, and **School library** sits between **Use your own text** and **Run a live lesson**.

## What's new in v6.2

- The version number is shown at the bottom of the home screen, with the credit "Based on Christopher Such's approach to the teaching of reading".

## What's new in v6.1

- **Simpler home screen.** The three coloured buttons have gone because the cards below do the same jobs. **Start a new lesson** is now **Plan a new Reading lesson**, and the separate *Use another AI* card has gone.
- **Choose the AI at the end of planning.** On the text step you pick **☁️ Use Cloudflare AI** or **📋 Use a different AI**. Picking a different AI shows the prompt, a **Copy the prompt** button and the box to paste the reply, all on the same page.
- **Nothing is pre-ticked.** Choosing Fluency, Close or Extended no longer ticks every resource. Tick the ones you want, or use **Tick all** on that section.
- **Plain-text replies.** The prompt now asks the other AI to reply in ordinary text with headings (TITLE, TEXT, GLOSSARY, then a section per resource), not code. Teachers can read and check it before pasting it back. Old-style replies still import.
- The **AI:** switch at the top only appears if more than one AI is set up.


## What's new in v6

- **New look.** It now matches Grammar Works and ITP Studio, with the same fonts, colours and buttons:
  - the dark teal launcher on the home screen
  - a warm paper background
  - one dark bar of teacher controls when teaching
- **Teach on the whiteboard or with pupils on devices.**
  - Step 5 and every downloaded lesson file ask how you're teaching. **🖥 On the whiteboard** is teacher-led with no pupil computers. **💻 Pupils on devices** runs the live lesson.
  - The whiteboard player works like Grammar Works:
    - section tabs (Start, Fluency, Close, Extended, Activities, Comprehension)
    - **Back / Next** and **Answers**
    - **📖 Text** for the whole text
    - **⋯** for the timer, writing on the board with the pen, *Show it big*, text size and full screen
  - The **🖨 In books** tab shows every worksheet on the board. You can print one sheet at **1, 2 or 4 to a page**, or tick several to print together.
- **Use another AI.** Teachers can still use the built-in Cloudflare AI, or:
  - On step 4, press **📋 Get the prompt**. This builds one prompt from all your settings and resources.
  - Paste it into ChatGPT, Copilot, Claude or Gemini.
  - Paste the reply back with **📥 Paste a reply** and press **Build the lesson**. The app makes the text, every resource, the slides, the pupil activities and the worksheets from it.
  - Long replies sent in two parts (the AI writes CONTINUE) can be pasted together.
  - On step 5, **📋 Use another AI** makes a prompt for just the resources that aren't made yet.
  - The home screen also has **Paste an AI reply**, for a reply you already have.

## What's new in v5.5

- **Pupils can save their own work as a PDF.**
  - **📄 My work** is in the top bar on every pupil screen.
  - In *own pace* lessons, **✅ Finished? Save my work** appears at the end of the activity list.
  - When the teacher ends the lesson, the finish screen also offers **Save my work as a PDF**.
- **What the document contains:** their names, the lesson and date, a "What we were learning" list with tick boxes, and every activity they did with their answers and scores. There's a **Teacher comment** box at the bottom for evidence.
- **Saving it:** press **🖨 Print / Save as PDF**. On an iPad, choose Print, then use the share button to save it to Files.
- **Model answers** are off by default in the pupil copy. They can be switched on with the tick box.

## What's new in v5.4

- **Pupils start on the title screen.** It shows the lesson title and objectives, not the text.
- **Pupils see the section title screens.** When the slideshow reaches a section (Fluency Read, Close Read, Extended Read, Activities, Comprehension), pupil screens show it too.
- **The text beside the questions.**
  - On laptops and landscape iPads, the text sits on the left and the questions on the right.
  - On smaller screens, a **📖 Text** button slides it up from the bottom.
  - Tapping **📄 Paragraph 3 — show me** on a question highlights that paragraph.
- **📖 Text in the slideshow.** Press it (or **R**) to put the whole text on the board from any slide. The 📄 P3 tags on question slides open it at that paragraph.
- **Word matrix** no longer shows the words on the board. Press **Show the words** once the children have had a go.
- **Clearer running order.** Every lesson type now follows its stages, and each reading slide has a one-line prompt for the teacher.
  - **Fluency:** listen to the teacher, then read together → how to read it → paired re-reads → performance → reflection.
  - **Close:** vocabulary → first read → margin questions → text marking → slow-read questions → writer's craft.
  - **Extended:** pre-teach vocabulary → read → discuss → infer → sequence → journal → teacher questions.

## What's new in v5.3

- **📄 Answers report** on the live lesson dashboard. It shows every pair's answers laid out as a readable document instead of a spreadsheet:
  - a class summary page first
  - then one page per pair, with each activity's questions and their answers
  - agreed/disagreed shown
  - scores, cloze words marked right or wrong, and the multiple-choice options they picked
  - model answers, which you can switch off
- Print it or save it as a PDF, one pair per page, or save a copy to keep.
- Each pair's card also has a **📄 Report** button for just that pair.
- When you end a lesson, it offers to open the report.

## What's new in v5.2

- **Home screen.** **🏠 Home** (top left) always takes you back. From the home screen you can:
  - start a new lesson
  - open the school library
  - import a file
  - use your own text
  - run a live lesson
  - carry on with the lesson you're working on
- **💾 Save** (top right) saves your work at any point. There are two ways:
  - **Save to the school library.** It's shared by all staff, so colleagues can open it from the home screen or straight into a live lesson.
  - **Download a file.** You can email it or put it on the shared drive, and anyone can open it with **Import a file**.
- The library keeps both full lessons and texts on their own. Opening a lesson gives three choices:
  - open it to change it or make more resources
  - make a different lesson from the same text
  - run it live straight away

The library uses the same Cloudflare feature as live lessons, so there's nothing extra to set up.

## What's new in v5

- **Save a text and reuse it.** On step 4, *💾 Save text for later* downloads the text. Next time, choose *Use a saved text* on step 1. This lets you make a fluency lesson now and an extended read later from the same text, without the AI writing it again. You can also open an old lesson file and choose *Make a new lesson from this text*.
- **Paste your own text.** Step 1 has *Paste your own text*, so you can make resources from a text you already have.
- **Live lessons on devices.** Pairs join on laptops or iPads with a 6-digit code or a QR code, then type their names. The teacher has a dashboard to:
  - send pupils to an activity, or let pairs work at their own pace
  - freeze screens, flash *Time to listen* and lock typing with *Talk first*
  - run a timer that freezes screens when it ends
  - see answers come in, with auto-marking for cloze, multiple choice and sequencing
  - put a pair's work on the board with 🔦
  - open the **Slideshow**: as you move through the slides, pupils follow, and their answers pop up on the slide when they press *Send to the board*
  - show the answers to pupils
  - download the results
- **Paper stays.** The lesson file still has all the printable worksheets. On step 5, choose **📄 Paper**, **💻 On devices** or **📄+💻 Both**.
- **Staff code.** Instead of email sign-in, staff type a school staff code. Pupils never need it. They only use the lesson code, which only works while the teacher has a lesson running.

---

## Why v5 is deployed from GitHub

Live lessons use a Cloudflare feature called **Durable Objects**. It can't be set up by pasting code into the dashboard. Cloudflare has to read the settings file (`wrangler.toml`) from a GitHub repository, which is how your Games Room is set up.

You'll connect your existing `reading-resources` Worker to a GitHub repository. Your address stays the same.

## Step 1 — Put the files on GitHub

1. Go to **github.com** and press **New repository**.
2. Name it `reading-resources`, set it to **Private** and press **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Unzip the v5 folder. Drag in **everything inside it** (the `src` folder, `wrangler.toml`, `package.json` and `SETUP.md`), then press **Commit changes**.
   - Check that the `src` folder uploaded with its `vendor` subfolder.

## Step 2 — Connect the Worker to GitHub

1. In Cloudflare, open **Workers & Pages** and then your `reading-resources` Worker.
2. Go to **Settings** and find **Build** (it may be called **Git repository**). Press **Connect** and choose your GitHub account and the `reading-resources` repository.
   - Leave the **build command** empty.
   - Leave the **deploy command** as `npx wrangler deploy`.
3. Save. Cloudflare builds and deploys it, which takes about a minute. You can watch progress under **Deployments**.

**Two checks:**

- The name at the top of `wrangler.toml` must match your Worker's name exactly. It's set to `reading-resources`. If your Worker has a different name, for example `reading-resouces`, edit that line on GitHub to match.
- The Workers AI binding you added before is now set in `wrangler.toml`, so you don't need to add it again.

**If you'd rather not connect the existing Worker:** choose **Create → Import a repository**, pick the repo and name the Worker `reading-resources-v5`. You'll get a new address. Then add the staff code (Step 3) to that Worker instead.

## Step 3 — Set the staff code

1. In the Worker, go to **Settings → Variables and Secrets → Add**.
2. Choose type **Secret**, name it `STAFF_CODE` and choose a code for staff, for example a short phrase.
   - The code isn't case-sensitive.
3. Press **Deploy** (or **Save**).

Staff are asked for it when they open the generator, once per visit. It isn't saved on the device. Give it to staff, not pupils.

If you set up Claude, the `ANTHROPIC_API_KEY` secret carries on working.

**Important:** don't turn on Cloudflare Access for the whole Worker. It would block pupils from joining live lessons. The staff code does that job instead.

## Step 4 — Test it

1. Open `https://reading-resources.lionelwaldenps.workers.dev`. You should be asked for the staff code.
2. Open any lesson (or make one). On step 5, choose **Both**, then press **📡 Start live lesson**. A new tab opens with the code and lesson ready. Choose *I'll lead* or *Own pace* and press **Start**.
3. On another device, go to `…workers.dev/join` (or scan the QR code), type the code and then the pupils' names.
4. On the teacher screen, press **🖥 Slideshow**. Move to the comprehension slide: the pupil device follows. Type an answer on the pupil device and press **📤 Send to the board**. It pops up on the slide.

---

## Running a live lesson

| Teacher control | What it does |
|---|---|
| Activity list (left) | **With me:** click an activity to move every pair there. **Own pace:** pairs choose, and the list shows how many pairs are on each activity. |
| ❄️ Time to listen | Freezes every pupil screen and shows "Time to listen". Press again to unfreeze. |
| 🔒 Talk first | Locks typing so pairs talk before writing. Press again to unlock. |
| ⏱ Timer | Shows a countdown on every screen. It can freeze screens when it ends. |
| 👫 Pairs / 💬 Answers | Who's online and how far they've got, or every pair's answers to the current activity. |
| 🔦 Show | Puts one pair's work large on the board. |
| Show answers to pupils | Reveals the model answers on pupil screens for the current activity. |
| 🖥 Slideshow | Opens the whiteboard slides connected to the lesson. Pupils follow the slide you're on, including who reads which line and the current quiz question. Answers pop up in a panel as pairs press *Send to the board*. Click one to show it big; 🙈 hides names. Freeze, Time to listen, Talk first and the timer work from the slideshow too. Press L to show or hide the answers. |
| ⬇️ Results | Downloads a spreadsheet (CSV) of every pair's answers and scores. |
| ⏹ End | Ends the lesson for everyone. Results stay downloadable for 2 hours. |

**For pupils:**

- They join with the code and type their names, for example "Amy & Ben". First names are enough.
- If a device refreshes or drops off the Wi-Fi, it rejoins as the same pair with its answers kept.
- Pupils can make the text bigger (A+) and switch to an easier-to-read font and background (Aa).
- In the fluency text they can show **Reader A / Reader B** to share the reading.

**Pupil data:** answers are kept only for the live lesson, and everything is deleted automatically 12 hours after it starts (or 2 hours after you press End). The only copy kept is the results file, if you download it.

**A lesson file can go live too:** if it was made with *On devices* or *Both*, it has a **📡 Go live** button. It needs the internet, and staff need the staff code to start it.

## Costs

- **Live lessons don't use the AI allowance at all.** The AI is only used when making the text and resources.
- **Durable Objects are free at school scale.** A class of 15 pairs uses a tiny fraction of the free daily limit.
- **If Cloudflare asks you to move to the Workers Paid plan** ($5 a month) to use Durable Objects, that plan also gives a much bigger AI allowance.
- **AI generation:** as before, roughly 3 full packs or 8–10 smaller packs a day on the free allowance. Reusing a saved text saves part of that.

## Updating later

Upload the new files to the GitHub repository, replacing the old ones. Cloudflare redeploys automatically.
