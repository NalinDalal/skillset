---
name: 2-5d-skill
description: Make 2.5D cartoons. Turn a true, absurd story into a finished vertical animated Short (1080x1920) with flat 2D cartoon characters in painted 3D sets, made entirely in code with Blender and Python on the user's own computer, no AI video generator. Covers finding and fact-checking the story, timing every joke to the voiceover, stills, a cheap draft, a resumable final render, sound and quality checks, plus transparent character PNGs. Use whenever someone wants an animated Short, Reel or TikTok from a script or voiceover, a cartoon history story, 2D characters in a 3D world, stickman-style explainers, a character sheet from such a video, or asks how to make animated videos with Claude, even if they never mention Blender.
---

# 2.5D Shorts from true stories

You make the video in stages and show the user each one, because a full render takes hours and a mistake is cheap to fix in a still and expensive to fix in a final.

The drawing engine is **historias em codigo by paullabs** (github.com/paullabs/historias-em-codigo). This skill downloads it, pinned to a known version, and adds an English workflow, a Windows/Linux fix, a two-lane resumable renderer and checks. The engine is free to use, including in monetized videos. It may not be sold, and its license and credit stay with every copy. Tell the user this once.

`S` below is `python "<this skill's folder>/scripts/short.py"`. Run it with no arguments for the command list. After `setup --install`, use the Python it prints for every later command.

## 1. Computer

Run `S check`. It lists what is missing: Python 3.10+, Blender 5+, FFmpeg, the engine, Python packages. Everything is free. Name each missing thing with its size and source, and ask before installing. Then `S setup --install` downloads the engine (about 18 MB from GitHub) and builds its own Python environment.

On Windows keep the project in a short path such as `C:\shorts\name`. Long paths make files fail to save, sometimes without an error.

## 2. Story, then stop

If the user has no story, offer about 10 true ones that sound made up, one line and one source each. Write the chosen one in 90 words or fewer.

Check every name, date, number and quote against a source **before** the voiceover exists, since a wrong number afterwards means recording again. Save the sources in `SOURCES.md`. Say what the script leaves out if a viewer would object to it. Show the script and wait.

Already have a voiceover? Check its facts anyway and report problems before animating.

## 3. Project and voice

- `S new PROJECT` starts from the short commented example. `--from emus` or `--from otis` copies a complete story to study. Use those to learn a technique, then write your own scenes and jokes.
- Put one sentence per line in `roteiro.tsv`, exactly as spoken.
- `S voice PROJECT recording.mp3 --lang en` finds the frame where each word starts and prints them (`outran@815`). It also prints `NQ`, the film length in frames. Put that in `plano.py`. The first run downloads a speech model of about 500 MB, so ask first.

The user records their own voice or uses a service they have the rights to use commercially.

## 4. Shot plan, then stop

Read `references/directing.md`. Make a table: scene, frames, words, picture, the joke and its frame. One idea per scene, 2 to 5 seconds. Every action lands on its word's frame. Show the plan and wait.

## 5. Scenes and stills, then stop

Read `references/engine.md`, then the engine's own `referencias/PADRAO.md` and `PECAS.md` (Portuguese; `S check` prints the path). Write in this order: `plano.py` camera, `mundo.py` sets, `cena2d.py` characters, `som/cena.py` sound.

`S proof PROJECT A:20,60 B:150` renders chosen frames to `prova.jpg`. Open the image and look. Pick the frame where each joke lands, not the middle of the scene. Go through the checklist in `directing.md`, fix, repeat, then show the user.

## 6. Draft, then stop

`S sound PROJECT`, then `S draft PROJECT`. The draft renders every 3rd frame, small. Then `S sheet PROJECT --from draft` and look at the scene changes and at the last second of every scene. Stills miss things that drift into view later: a prop crossing a face, a crowd leaving before the sentence ends, an overtake that lands late.

List what you found, fix it, show the user the draft, and wait for a go.

## 7. Final

Time the first few frames and give the user an honest estimate. Before starting, ask them to plug in the computer, leave the lid open and turn off sleep. `S check` reports battery state.

Run `S final PROJECT` in the background. It keeps every finished frame, so running the same command again continues after a crash, a restart or sleep. After changing one scene, use `S final PROJECT --redo B`.

A line saying a scene is being redone is the engine rechecking frames with pure black patches. Often it is a broken texture; sometimes it is only a shadow, which is accepted on the second pass.

## 8. Check and deliver

`S qa PROJECT` checks size, length, black or frozen frames, one-frame flashes and loudness. Then look at `S sheet PROJECT` yourself. Report what you checked and what you did not: you have not watched it in motion or judged the music by ear, so ask the user to watch it once with sound.

## Characters as images

`S character PROJECT NAME --face susto --turn 45 --out major.png` saves one character as a large transparent PNG. Look at it before sending, because small drawing flaws show at this size.

## Ground rules

- Tell only true stories as true.
- Use other channels for pacing or style ideas only. Do not copy their scripts, characters, frames or audio.
- No real person's likeness, no real brands.
- Never promise views or income.
