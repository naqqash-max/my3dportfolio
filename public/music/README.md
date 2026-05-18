# Background Music Setup

## Required
Place your royalty-free cyberpunk background music file here as `cyberpunk-bg.mp3`.

## Recommended Free Sources

### 1. **Pixabay Music** (https://pixabay.com/music/)
- No attribution required
- High-quality cyberpunk/electronic tracks
- Recommended searches:
  - "Cyberpunk"
  - "Electronic music"
  - "Sci-fi background"
  - "Synthwave"

### 2. **Freepd** (https://freepd.com/)
- MIT License (free to use)
- Great sci-fi and electronic music
- Search: "cyberpunk", "synthwave", "electronic"

### 3. **Incompetech** (https://incompetech.com/)
- Free for commercial use
- Search their "Electronic" section
- Great ambient electronic tracks

### 4. **YouTube Audio Library** (https://www.youtube.com/audio-library)
- Free music available for download
- Sign in with YouTube account
- Filter by "Electronic" and "Sci-Fi"

## File Requirements
- **Format:** MP3
- **Bitrate:** 128 kbps or higher (for quality)
- **Length:** Preferably 3-5 minutes (will loop)
- **Volume:** Keep normalized to -3dB to -6dB

## Installation Steps
1. Download or record your cyberpunk/electronic music
2. Convert to MP3 format if needed (use Audacity, FFmpeg, or online converters)
3. Save as `cyberpunk-bg.mp3` in this folder
4. The music will automatically play when users interact with the site

## Volume Control
- Background music volume is set to 15% (controlled in `src/utils/audio.ts`)
- Users can toggle all audio on/off with the button in bottom-right corner
- Adjust `this.backgroundGain.gain.value = 0.15;` to change volume (0.1 = 10%, 0.3 = 30%, etc.)

## Example Free Downloads
- Pixabay: "Cyberpunk City" by Kevin MacLeod
- Freepd: "Neon Dreams" by various artists
- Incompetech: "Electronic" collection has great options
