# Lagniappe Casino Lab

**Learn the game. Trust your decisions.**

Lagniappe Casino Lab is an educational casino-game coaching platform. Each game progresses through three stages:

1. **Learn** — understand why a decision is correct.
2. **Practice** — build accuracy through focused drills.
3. **Play** — apply the skill in a realistic simulator.

## Current build

The first vertical slice is complete:

- Mobile-first Expo + React Native + TypeScript project
- Level 1: Thinking Like the Dealer
- Ten guided questions
- Scout explanations and principles
- Score and streak tracking
- Three-level product structure

## Run it

Install Node.js, then from this folder:

```bash
npm install
npx expo start
```

Install **Expo Go** on an iPhone or Android phone and scan the QR code shown by Expo.

For a browser version:

```bash
npx expo start --web
```

## Project structure

- `App.tsx` — app flow and lesson state
- `src/data/lessons.ts` — lesson content
- `src/screens/` — home, lesson, and results screens
- `src/components/` — reusable interface components
- `src/theme/` — brand colors
- `src/types/` — shared TypeScript models

## Product principles

- Education, not promises of winning
- Decision quality over short-term results
- Explanation before memorization
- Mastery-based progression
- No real-money gambling or wagering

## Next build

Level 2 Practice Mode:

- Randomized hard-hand drills
- Accuracy by hand category
- Mistake review
- Mastery threshold to unlock Level 3
