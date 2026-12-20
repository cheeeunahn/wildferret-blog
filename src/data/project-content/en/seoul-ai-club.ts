export const seoulAiClubContentEn = `
## Summary

- Seoul AI Club is a group of working PMs who study AI together and make all sorts of things. There are five of us, and I take part as one of the contributors.
- This page covers the two things I contributed the most to: the relay visual novel **The Samoyed in 202** (《202호의 사모예드》) and the Instagram webtoon **Tuesday, 9pm** (「화요일 밤 9시」).

---

## Visual novel | The Samoyed in 202 | A story the study members wrote as a relay · [seoulaiclub.com/relay-visual-novel](https://seoulaiclub.com/relay-visual-novel/)

[carousel]
![Title screen of The Samoyed in 202](/assets/images/seoul-ai-club-vn-title.webp "The title screen. The neighbour who just moved in next door… is a little special.")
![Episode 1, 김강아지 appears in the hallway with a fridge](/assets/images/seoul-ai-club-vn-ep01-1.webp "Episode 1, the first meeting. A fridge is standing in the hallway. Or rather, a neighbour holding it with one hand.")
![Episode 1, 김강아지 gives his name](/assets/images/seoul-ai-club-vn-ep01-2.webp "Asked his name, he answers: “Kim. Kangaji.” (Kangaji means puppy.)")
![Episode 1, 김강아지 hands over rice cakes](/assets/images/seoul-ai-club-vn-ep01-3.webp "He hands over moving-in rice cakes. Nari is the only one surprised.")
![Episode 1, the landlady arrives](/assets/images/seoul-ai-club-vn-ep01-4.webp "The landlady shows up, and 김강아지 turns well-behaved.")
![Episode 1, Nari's friend Sumin reacts](/assets/images/seoul-ai-club-vn-ep01-5.webp "Nari calls her friend Sumin over, who only says: “Calling a person a dog is rude.”")
![Episode 1, Nari alone in her room that night](/assets/images/seoul-ai-club-vn-ep01-6.webp "That night. “(…Five. And I'm the one who looks strange.)”")

### A story I wanted to draw in college

I wanted to draw this story as a webtoon when I was in college. 김강아지, a two-metre-tall Samoyed beast-man, moves into flat 202, next door to college student 서나리. Nobody except Nari finds him strange. The concept is almost the same as what I came up with then. Other members of the study group wrote the rest of the story.

### His identity is never explained

The story never explains why 김강아지 is a Samoyed. When asked, he only says, "Well. I'm not really sure myself." Leaving it unexplained is part of the humour. The story follows Nari's reactions. At first she denies it, then observes him, adapts and eventually accepts it.

### Characters and setting

I started by generating images with Gemini to work out the characters. The stylish landlady was part of the original concept.

![김강아지](/assets/images/seoul-ai-club-vn-kangaji.webp "김강아지. He can lift a fridge with one hand, and he is very gentle.")
![서나리](/assets/images/seoul-ai-club-vn-nari.webp "서나리. Plenty to say inside, but out loud only 'Ah… yes…'")
![The landlady](/assets/images/seoul-ai-club-vn-landlord.webp "The landlady. She lives in 101, and 김강아지 does whatever she says.")

Then I wrote the planning documents. Since several people take turns writing, the goal was that the next writer could read the documents and carry on in the same tone. They live in the repo's \`plan/\` folder.

- **\`concept.md\`**: where the plan starts. The title and genre, the basic setting, how 김강아지 talks, the landlady, how Nari changes, and the episode structure. The first direction I set was "never reveal what he is".
- **\`bible.md\`**: the setting bible every writer follows. It has the six world rules and how to keep each one. For example, when a line starts to explain who he is, something else must always cut it off. In episode 1, the landlady's entrance does that. It also holds the character sheets (Nari, 김강아지, the landlady and Nari's friend Sumin) and Nari's four stages: denial → watching → adjusting → accepting.
- **The running-gag ledger**: inside the bible, a list of gags that come back across episodes. The "that's a person" exchange with Sumin, the name 김강아지, what happens when you knock on the wall twice, what the rice cakes really are, and the window. A separate list says what never to write: a line explaining who he is, anyone but Nari reacting with "what is that?", serious conflict or action, choices, and second person such as "you".
- **\`ep01-moving-day.md\`**: the full script of episode 1. A scene table at the top gives each scene's background, purpose and gag. The target is 150–180 beats (10–12 minutes), and the climax is S5-2, the exchange with Sumin by the wall outside. A checklist at the end checks the script against the bible's rules.
- **\`assets-todo.md\`**: the list of pictures and sounds needed. Backgrounds, one fridge CG, 11 character sprites with the expressions the script calls for, 4 BGM tracks and sound effects, and the title illustration, ticked off as they came in. The assets went from 43MB down to 15MB.
- **\`README.md\`**: the first page of the folder. A one-page summary, the file list, and the rules for turning the script into engine data.

![How the visual novel is put together](/assets/images/seoul-ai-club-vn-structure-en.webp "Each relay writer adds what is on the left: a script, a beats file, and any new images and sounds. The rules and the engine are shared by every episode.")

### Written as a relay

We decided to create relay content to make studying AI together more fun. I made episode 1, the visual-novel engine (stage, dialogue box, backlog, audio) and the planning documents. Other members wrote episodes 2 to 5.

---

## Instagram webtoon | Tuesday, 9pm | A webtoon about what really happened in the study group · [@seoulaiclub](https://www.instagram.com/seoulaiclub/)

The study group meets every Tuesday at 9pm. I've long been interested in webtoons, so I drew stories about the group as an Instagram webtoon. Every episode is based on something that happened in the repo or the group chat.

### Drawn by hand, refined with AI

I drew the initial sketches and character concepts by hand, based on my impression of each member. I showed the drawings to Codex and asked it to refine the characters and make character sheets describing their features.

![A ballpoint hand sketch](/assets/images/seoul-ai-club-toon-hand-sketch.webp "A ballpoint hand sketch")
![The character lineup refined with Codex](/assets/images/seoul-ai-club-toon-lineup.webp "The character lineup refined with Codex")

When I showed the drawings to the members, everyone laughed and liked them.

### How a cut is made

The webtoon also started from documents. The plan, the characters, the shared prompt, the tools and the episodes all sit in one \`daily-toon/\` folder in the repo.

- **\`concept.md\`**: the webtoon's plan. The one-line concept is "every Tuesday at 9pm, five people meet to make useful and useless things with AI". The first format was four panels on one 4:5 Instagram image, black-and-white marker line art, posted the day after the Tuesday meeting. The episodes I actually posted became 1080×1080 carousels of eight and ten images. It also sets devices that repeat every episode: a clock at 21:00 in the corner of the first panel, a "commit of the day" line written like the repo's commit messages, and a speech habit for each character.
- **Where the characters come from**: I shaped them from three sources: the repo's commit history, posts on the blog and in the archive, and the study's group chat (7/29–10/11, 1,798 messages). Personal or sensitive topics were left out.
- **\`characters/\`**: one lineup, six character sheets, and for each character an angle sheet with front, side, back and from above and below. These sheets are attached as references when a panel is drawn.
- **\`shared/prompt.md\`**: the shared prompt added to every panel. It sets the style (thick marker line, chibi proportions with the head about a third of the height, human hands, no background), how each character looks, and anatomy rules such as where necks and arms attach and how many fingers. It says not to put any text in the image. After drawing, Codex puts the result beside the references and checks five things itself (hair and outfit, anatomy, hands, line weight, and any background or text nobody asked for). If any check fails, it draws again, up to three tries.
- **\`manga-style/README.md\`**: the rules for a second style that grew out of my ballpoint sketches (black pen lines and screentone), and what I learned making it. Edit the version you like instead of redrawing from scratch, say which shoulder each arm comes from, keep one prop per character.

An episode is made like this:

![How one webtoon panel is made](/assets/images/seoul-ai-club-toon-process-en.webp "The episode folder holds only that episode's script and files. The drawing tools and the shared prompt live in shared/ and every episode uses them. The numbers follow the steps below.")

1. **Write the script.** Each episode gets a folder, and its \`README.md\` holds the narration and lines for each panel. The next column records what actually happened in that panel (dates, commits), and anything changed for the story is listed below.
2. **Write a drawing prompt for each panel.** One file per panel, such as \`prompts/01.md\`. It describes only the scene, who stands where and their expressions, and leaves the style to the shared prompt.
3. **Draw with \`draw.sh\`.** It joins the panel prompt with the shared prompt and runs Codex with up to five reference images. The characters' angle sheets come first; if there is room, the lineup and the style reference panel follow. When the background is a real place, its photo is attached too. The result is saved, with no text, to \`raw/\`.
4. **Touch up where needed, before the text.** \`shade.sh\` adds grey shading while keeping the original lines, \`inset.py\` puts real screenshots on phone or laptop screens inside a panel, and \`halo.py\` draws halo light rays. All three change the drawing in \`raw/\` and overwrite it.
5. **Add the text with \`letter.py\`.** AI breaks Korean text, so the position and size of every speech bubble, narration box, name tag and commit strip go in \`layout.json\`, and the script sets the text in the Gaegu font and saves it to \`final/\`.

### Episodes posted

We posted character introductions, episodes 1 and 2, and a special episode about the group's winter exhibition on Instagram at [@seoulaiclub](https://www.instagram.com/seoulaiclub/).

![The first cut of episode 1](/assets/images/seoul-ai-club-toon-ep00.webp "Episode 1, «Tuesday, 9pm» (화요일 밤 9시)")
![The first cut of episode 2](/assets/images/seoul-ai-club-toon-ep01.webp "Episode 2, «The Clattering Button Workshop» (우당탕 버튼 공방)")

![The first cut of the special episode](/assets/images/seoul-ai-club-toon-sp01.webp "The special episode, «Come Visit Café Oiyo» (카페 오이오에 놀러 오세요), introducing the group's winter exhibition. There is also a coloured version.")
`
