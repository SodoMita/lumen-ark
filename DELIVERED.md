# Lumen Ark: The Second Harvest

Status: buildable Pixi'VN project completed.

## What is included
- Long cyberworld VN with romance, harem dynamics, conflict, arguments, conspiracy, secrets, detective mystery, esoteric lore, and multiple endings.
- Custom generated cast sprites on removed single-color backgrounds.
- Turnaround/side/back assets for key heroines.
- Custom aesthetic holographic UI styling for menu, dialogue, and choices.
- Multiple custom backgrounds, with generated PNG scenes plus SVG atmospheric locations.

## Main files
- Story: `src/content/labels/start.label.ts`
- Story helpers: `src/content/story-helpers.ts`
- Characters: `src/content/characters.ts`
- Art registry: `src/content/story-data.ts`
- UI: `src/components/menus/main-menu.tsx`
- UI: `src/components/screens/narration/index.tsx`
- UI: `src/components/screens/narration/narration-cards.tsx`

## Run
```bash
npm install
npm start
```

## Verified
- `npm run build:fast` ✅
- `npm run build` ✅
- local static HTTP smoke test on `dist/` ✅

## Browser-layout note
I also attempted automated browser screenshot testing in the sandbox, but the headless browser could not launch because a system shared library (`libnspr4.so`) is missing in the environment.
