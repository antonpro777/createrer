# CINEMORA Studio

CINEMORA is a desktop-first video-editing application. The repository remains **createrer**; the product brand is **CINEMORA Studio**.

## Current editor foundation

- React + Vite editing workspace and Tauri 2 desktop shell.
- Project creation screen and dark studio interface.
- Import video, audio, and image files; drag media from the library to tracks.
- Multiple video, audio, and title tracks.
- Timeline zoom, draggable playhead scrubbing, clip selection, moving, edge trimming with source in/out offsets, split-at-playhead, undo/redo snapshots, and optional ripple delete.
- Timeline playback clock and preview playback for the active video clip.
- Basic clip transform, opacity, playback speed, audio volume, and per-clip audio fade-in/fade-out controls.
- Title clips with 20 font-family choices, size, color, and simple entrance animations.
- Keyframe storage and linear interpolation for transform/opacity preview.
- Basic CSS preview filters and functional preview-grade exposure, contrast, saturation, and temperature controls in the inspector.
- Keyboard shortcuts: Space to play/pause, Delete to remove selected clip, Ctrl/Cmd+Z to undo, and S to split.
- Local project library backed by IndexedDB, including imported media blobs so source files remain available after reopening the project.
- Audio waveform previews generated from decoded source audio.
- Browser-based WebM export that composites active video/image/title layers, applies preview-grade filters and mixes clip audio in real time. This is an initial renderer, not an FFmpeg mastering pipeline.
- Audio waveform display, source-aware left/right trimming, ripple delete, and editable keyframe navigation with per-keyframe easing (linear, ease-in, ease-out, ease-in-out). Keyframes cover transform, opacity, speed, and preview color parameters.

## Run in a browser

```bash
npm install
npm run dev
```

## Run the desktop shell

Install the Rust toolchain and platform prerequisites, then:

```bash
npm install
npm run desktop:dev
```

Build Windows installer packages (generates the CINEMORA icon set, then creates NSIS and MSI packages):

```bash
npm run desktop:build
```

The GitHub Actions workflow is configured to build the web editor and package Windows installers. Check the Actions tab for run status and downloadable artifacts.

## Professional processing roadmap

These features are not yet production implementations; they require dedicated media-processing pipelines and UI integration:

- FFmpeg-based export, additional codecs, render queue, presets, and hardware encoding (the current WebM renderer is a browser-based first pass).
- Optical-flow frame interpolation and speed ramps.
- Perspective-aware stabilization with crop/warp controls.
- Full keyframe graph editor with Bézier/easing curves.
- AI-assisted rotoscoping, masks, and frame-by-frame refinement.
- Motion tracking and planar tracking.
- Chroma key with spill suppression and edge refinement.
- Sub-frame audio editing, waveform display, compressor, EQ, limiter, denoise, de-esser, and automatic ducking.
- Color wheels, curves, HSL qualifiers, scopes (waveform, RGB parade, vectorscope), LUTs, Log/HDR color management, ACES, and DaVinci Wide Gamut workflows.
- Nested sequences, compound clips, ripple/roll/slip/slide trimming, proxy workflows, and multicam editing.
- Durable project packages with relinkable media, autosave, recovery, and media cache.

The current browser preview is a foundation, not a finished professional NLE. Advanced processing must be implemented and validated before being advertised as available.

## Windows installer behavior

- The NSIS setup wizard allows the user to choose the destination folder and whether to install for the current user or all users.
- A CINEMORA desktop shortcut is created after installation and removed during uninstall.
- The setup and installed application use the generated CINEMORA icon.
- Installer language resources include English and Russian.

The current CI job uploads installer artifacts when the Windows build succeeds. The app is not yet code-signed, so Windows may show the normal publisher warning for unsigned builds.
