# Sokoban Godown

A small storeroom, heavy sacks, and a boss who says “just push it”.

**Play it: https://shineyrbl-byte.github.io/sokoban-godown/**

![Sokoban Godown](screenshot.png)

## How to play

Push the sacks to the yellow places. You cannot pull. Some rooms have a block of ice, which slides until something stops it. Fourteen rooms, with the shortest possible number of steps for each. Arrow keys, swipes or buttons.

## How it works

The rooms were made at random by a program, and a solver kept the interesting ones. The tests solve every room again and check that the promised number of steps is right.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
