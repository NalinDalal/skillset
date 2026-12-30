---
name: bloodshot
version: 1.0.0
description: "Bloodshot code-first film studio. Write a film in code (.blood), compile to a native binary, render deterministic frames with path tracing, simulation, and 3D, then mux to MP4 via built-in FFmpeg. Use when the user wants to make cinematic 3D films, VFX, simulations, or procedural animation without clicking through multiple apps. Not HTML-based."
---

# SOP: Bloodshot

## What this skill owns

Bloodshot by anomalyco (MIT) — a code-first film studio written in Blood. You write a film as a `.blood` source file, compile it to a ~5 MB native binary, render each frame deterministically (path tracing via MetalRT/WGSL, 3D, simulation, compositing, 2D motion graphics, sound mixing), and deliver H.264/HEVC/ProRes/EXR output.

Target: Blood `0.0.23`. Early (`0.1.0`), no backward compatibility before `1.0`.

## What it does

- **3D modeling & textures:** lathes, sweeps, lofts, splines, subdivision, sparse SDF sculpting and booleans (up to `1024³`), procedural 16-bit PBR textures, HDR environments, glTF/GLB import/export.
- **Path tracing & shading:** hardware-accelerated MetalRT on Apple Silicon (headless Linux CPU/WGSL too), OpenPBR materials, dispersion, subsurface scattering, wetness, hair fibers, physical cameras (depth of field, shutter motion blur), AgX/OCIO film-stock grading, optional Open Image Denoise.
- **Simulation & FX:** fluids, splashes, shallow water and wet films, fire and smoke plumes, cloth, soft/rigid bodies, fracture, hair grooming and dynamics, procedural trees/foliage, particles, electrical arcs, character rigging with lip-sync visemes.
- **2D motion & compositing:** kinetic typography, isolated layers, masks, mattes, planar/point tracking, custom GPU shaders, linear EXR plates.
- **Editing & delivery:** multi-track timeline, `project` CLI with cuts, speed ramps, LUTs, H.264/HEVC/ProRes/EXR export.
- **Sound & mastering:** beat-grid picture/sound sync, foley/music synthesis, sample kits, music ducking under dialogue, BS.1770-4 loudness mastering.
- **Agent-friendly:** preview any frame on CPU in milliseconds, `--pick` pixel inspection, `catalog` API search, `measure`/`qa` render metrics, `--set` typed parameters without recompiling.

## Trigger phrases

- bloodshot
- blood film
- code-first film
- .blood file
- procedural 3D film
- path-traced animation
- deterministic render
- film studio in code

## Install

Standalone CLI builds for macOS arm64 and Linux x86_64:

```
curl -fsSL https://anoma.ly/release/bloodshot/cli/stable/install | sh
```

Or Homebrew:

```
brew install anomalyco/tap/bloodshot
```

Build from source:

```
./scripts/bloodshot setup
./scripts/bloodshot build celadon
./target/celadon --still target/cup.png --at f57
```

## Make your first film

1. Write a `.blood` file (see `src/examples/flagship/celadon.blood` for a 193-line 3D path-traced study, or `copper_relay.blood` for a minimal 2.5-second 2D-and-audio starter).
2. Compile: `./scripts/bloodshot build <name>`.
3. Render a still to verify: `./target/<name> --still target/frame.png --at f57 --set <param>=<value>`.
4. Render the full film: `./scripts/bloodshot render <name>`.
5. Edit/deliver: `project` CLI for cuts, speed ramps, LUTs, export.

## Verification

Every frame renders independently and deterministically — you can split frames across machines in any order and get identical pixels and audio. Use `--pick` to inspect pixels, `catalog` to search the API, `measure`/`qa` to validate renders before committing to a full render.

## Related skills

- stickman-video-director: stickman animation for Shorts/TikTok (Model Engine or Code Engine)
- hyperframes: HTML/CSS/GSAP to MP4 render engine
- ai-video-library: HTML/CSS/GSAP captions, animations, themes, SFX, music building blocks
- ai-motion-studio: broader motion graphics and 3D studio toolkit (Blender MCP, Three.js, Remotion, Manim, FFmpeg, TTS)
