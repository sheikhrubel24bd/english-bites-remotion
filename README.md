# English Bites — Remotion starter

A 9:16 vertical Remotion video project for English-learning lessons.

## Project settings
- 1080 × 1920 (vertical)
- 30 fps
- 60 seconds
- Brand palette: green #006A4E, pale green #E8F5EE, white, red #E53935

## Run
Requires Node.js and a compatible environment.

```bash
npm install
npm run start
```

Render an MP4:

```bash
npm run build
```

## Edit lesson text
Update the English and Bengali lines in `src/lesson.ts`.

## Voice-over
Place a licensed voice-over audio file in the public assets folder and add it to the composition using Remotion's Audio component. The starter intentionally does not include generated audio, so no voice credits are consumed.

## Android note
This repository is source code, not an Android video editor. Remotion rendering in a mobile browser is not guaranteed; a compatible cloud or desktop rendering environment may be needed. No successful render is claimed by this initial commit.