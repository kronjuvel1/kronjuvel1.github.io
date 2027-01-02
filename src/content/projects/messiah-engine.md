---
category: "Game direction · AI-built"
order: 4
kind: "Independent game · closed beta soon"
short: "A pixel-art action roguelite for browsers and Android, directed by me and coded by AI to my direction."
detail: /projects/messiah-engine/
title: Messiah Engine
date: 2026-12-23
summary: A single-player action roguelite in pixel art, for browsers and Android. See how you die, wake up, and try another road.
tagline: You are Aurel, the last of a house that gave its water away. Six enemies destroyed it in one night. Every run is a future you might live through, and every death is one you now know to avoid.
headline: I directed it. Claude wrote the code.
highlights:
  - "4 weapons, 74 powers called oaths, and 5 elements that combine into 10 reactions"
  - "7 countries with 34 kinds of enemies, and 6 leaders who change form as you beat them"
  - "A story in 5 acts, with choices the game remembers and 3 endings"
video: /media/messiah-engine/trailer.mp4
poster: /media/messiah-engine/title-1280.webp
image: /media/messiah-engine/title.jpg
imageAlt: The Messiah Engine title in gold pixel lettering in front of Aurel, a dark-haired young man in a red cloak, in a bright desert, with the words "A game by Roberto Santos" and "Closed beta soon".
gallery:
  - src: /media/messiah-engine/combat.jpg
    alt: Aurel stands in the middle of a spinning ring of knives on violet ground, while an enemy beside him bursts into light.
    caption: The knives, one of four weapons
  - src: /media/messiah-engine/ice-beast.jpg
    alt: Aurel, holding a spear, fights a large crystal beast that fires a beam of light across blue glass.
    caption: Captain Vitrus, in a country of glass
  - src: /media/messiah-engine/sand-queen.jpg
    alt: The Queen of the Sand, a huge armoured serpent with an open jaw, coils across the desert floor.
    caption: The Queen of the Sand
  - src: /media/messiah-engine/camp.jpg
    alt: Aurel in his red cloak sits with five people and a dog around a campfire at night.
    caption: The camp, between runs
stack:
  - Godot 4.7
  - GDScript
  - Godot shaders
  - Python (art and sound tools)
  - Node.js (web build)
  - GitHub Actions
  - Vercel
  - Android export
  - Claude Code
decisions:
  - title: The rules know nothing about the screen
    body: The fight runs on its own at 60 steps a second, apart from the drawing. The same seed and the same inputs always give the same fight.
  - title: Simulated players check the balance
    body: Bots play whole runs at different skill levels, which shows which weapons and bosses are too strong before a person meets them.
  - title: The art is drawn by programs
    body: Characters and motion come from Python tools in the repository, so a change of style can be applied to everyone at once. The walks follow recordings of real people. Four story paintings came from an image generator.
  - title: Every change is tested
    body: GitHub Actions builds the game and plays through its rules, controls, and endings on every pull request.
---

My part was the direction: the world and story, how fights should feel, the art style, the balance, and what to change after playing each version. The code was written by Claude, Anthropic's AI model, to that direction. The first versions were a TypeScript web game, and it was then rebuilt in Godot. A closed beta is next.
