# CINEMORA Studio

CINEMORA is a desktop-first video-editing application. The repository remains **createrer**; the product brand is **CINEMORA Studio**.

## Current editor foundation

- React + Vite editing workspace and Tauri 2 desktop shell.
- Project creation screen and dark studio interface.
- Import video, audio, and image files; drag media from the library to tracks.
- Multiple video, audio, and title tracks.
- Timeline zoom, draggable playhead scrubbing, clip selection, magnetic snapping of clip moves and trims to nearby edit points/playhead, edge trimming with source in/out offsets, split-at-playhead, undo/redo snapshots, and optional ripple delete.
- Timeline playback clock and synchronized preview playback for multiple overlapping video/image layers, simultaneous audio clips with per-clip volume/fades/speed, and multiple title layers.
- Basic clip transform, opacity, playback speed, audio volume, and per-clip audio fade-in/fade-out controls.
- Title clips with 20 font-family choices, size, color, and simple entrance animations.
- Keyframe storage and linear interpolation for transform/opacity preview, with add/update, previous/next navigation, per-keyframe easing, and deletion.
- Basic CSS preview filters and functional preview-grade exposure, contrast, saturation, and temperature controls in the inspector.
- Keyboard shortcuts: Space to play/pause, Delete to remove selected clip, Ctrl/Cmd+C and Ctrl/Cmd+V to copy/paste clips, Ctrl/Cmd+D to duplicate, Ctrl/Cmd+Z to undo, and S to split.
- Local project library backed by IndexedDB, including imported media blobs so source files remain available after reopening the project; editor changes are automatically saved locally after a short idle period.
- Audio waveform previews generated from decoded source audio.
- Browser-based WebM export that composites active video/image/title layers, applies preview-grade filters and color wheels, and mixes clip audio with EQ, compression and limiting. Selectable video bitrate presets (4–32 Mbps) control output quality; output remains 1080p30 WebM, not an FFmpeg mastering pipeline.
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

- Native FFmpeg rendering, additional codecs, render queue, presets, and hardware encoding (the current WebM renderer is a browser-based first pass).
- Optical-flow frame interpolation (not implemented; frame blending is not a substitute) and speed ramps.
- Transform smoothing primitive is present; visual feature tracking, perspective-aware stabilization, and crop/warp controls remain planned.
- Full keyframe graph editor with Bézier/easing curves.
- Mask feathering and transform-smoothing primitives are present in the processing module; interactive mask drawing, feather controls, AI rotoscoping, object segmentation, and frame-by-frame refinement remain planned.
- Motion tracking and planar tracking.
- Centered hard-edged rectangle and ellipse masks in preview and export; feathered/animated masks remain planned. Configurable RGB chroma key in the clip inspector (key color, tolerance, edge softness, spill suppression) applied in the first-pass WebM export; advanced matte cleanup remains planned.
- Export audio chain with a dynamics compressor and 3-band low/mid/high EQ; denoise, de-esser, automatic ducking, and real-time monitoring remain planned. The export limiter ceiling is adjustable in the master audio panel.
- Live luma waveform, RGB parade histogram, and vectorscope are sampled from the current preview source frame. Lift/Gamma/Gain color wheels apply per-channel shadow, midtone, and highlight grading during WebM export; live preview grading is still being integrated. Curves, HSL qualifiers, LUTs, Log/HDR color management, ACES, and DaVinci Wide Gamut workflows remain planned.
- Proxy profile metadata and multicam angle-selection helper are present; proxy transcoding, multicam synchronization/switching UI, nested sequences, compound clips, and roll/slip/slide trimming remain planned.
- Portable project packages with relinkable media and managed media cache.

The current browser preview is a foundation, not a finished professional NLE. Advanced processing must be implemented and validated before being advertised as available.

## Windows installer behavior

- The NSIS setup wizard allows the user to choose the destination folder and whether to install for the current user or all users.
- A CINEMORA desktop shortcut is created after installation and removed during uninstall.
- The setup and installed application use the generated CINEMORA icon.
- Installer language resources include English and Russian.

The current CI job uploads installer artifacts when the Windows build succeeds. The app is not yet code-signed, so Windows may show the normal publisher warning for unsigned builds.
