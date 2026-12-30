---
name: stickman-video-director
version: 1.0.0
description: "Stickman video director agent skill. Turn any script into animated stickman videos for faceless YouTube, Shorts, and TikTok. 20+ styles with voiceover, captions, and SFX. Model Engine uses video models (Google Flow, etc.); Code Engine animates locally with code and images. Free and open-source (MIT). Use when the user wants to make stickman videos, faceless YouTube content, Shorts, TikToks, or explainer animations."
---

# SOP: Stickman Video Director

## What this skill owns

Stickman Video Director by doorlessai (MIT). It turns a script, article, link, or idea into a finished animated stickman video — script, voiceover, captions, and sound — with no After Effects and no per-clip credits. Two engines:

- **Model Engine (A):** feeds prompts and storyboards into video generation models (Google Flow recommended, or any video model) to render fluid clips. Best for cinematic, visually striking short-form content; consumes video model credits.
- **Code Engine (B):** generates layered visual assets, then writes and executes code to animate, compose, and render locally. Best for character consistency, timeline control, and zero video-model credits; uses your existing agent quota plus image/TTS tools.

Output is 16:9 landscape or 9:16 portrait. Works with Claude Code and Codex.

## What it does

1. Reads your topic, text, link, or script.
2. Lets you pick a style (20+ battle-tested styles across A and B engines) and aspect ratio.
3. Produces a story outline, audio plan, and storyboard for your approval.
4. Generates scene prompts (Model Engine) or prepares assets + writes render code (Code Engine).
5. Stitches scenes, adds captions, voiceover, and sound effects; renders the final MP4.
6. Optionally creates a thumbnail, title, description, and pinned comment.

## Trigger phrases

- stickman video
- faceless YouTube
- Shorts
- TikTok
- explainer animation
- stickman-video-director
- text to video
- video from script

## What it will not do

- It does not post to YouTube, TikTok, or any platform.
- It does not buy video-model credits for you.
- Model Engine output quality depends on the video model you have access to.

## Data and privacy

Nothing is sent to doorlessai. Your prompts and scripts stay in your own agent account. Reference style images and samples are public. API partners (DeepTime, OpenSpeaker, Renoise MCP) are optional and only used if you connect them.

## Related skills

- hyperframes: HTML-to-MP4 video engine for AI agents
- opus-5-5-video-templates: motion-graphics video templates
- ai-motion-studio: broader motion graphics and 3D studio toolkit
