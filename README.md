# BiteBridge 🍽️

English menus for restaurants around NCCU (National Chengchi University), built for international students.
MIS course project — Group 6. This is a clickable prototype that runs entirely in the browser (no server, no build step).

## Features

1. **Preferences** – protein, cuisine and spice level; diet/religion (Muslim, Pescetarian, Vegan, Ovo-Lacto) and allergens (Shellfish, Beef, Milk, Nuts); free-text notes.
2. **Shortlist** – map plus restaurant cards that match your preferences (tap the sign photo to open Google Maps).
3. **English menu** – dish photos, English name, Chinese + pinyin, price, English ingredients and allergen icons.
   Tabs: All menu / Muslim / Pescetarian / Vegan / Ovo-Lacto. In "All", dishes that don't fit you are dimmed with the reason.
4. **Audio help** – common Mandarin ordering phrases with text-to-speech and a full-screen card to show staff.
5. **Profile + "Pick for me"** – save your diet profile and get today's lunch picks from it.
6. **Smart notes** – understands ingredients to avoid (`no cilantro`), budget (`under NT$100`) and distance (`within 5 min`), filters results and builds a Mandarin "please don't add…" phrase.

## Run it

- **Locally:** download the repo and double-click `index.html`.
- **Online (GitHub Pages):** repo → *Settings* → *Pages* → *Source: Deploy from a branch* → `main` / `root` → *Save*.
  The site appears at `[https://<your-username>.github.io/<repo-name>/](https://lmh642.github.io/bitebridge/)` after about a minute.

## Project structure

```
index.html          page skeleton (phone frame, bottom navigation)
css/style.css       all styling
data/menu-data.js   ← edit this to add restaurants, dishes, phrases
js/app.js           filtering rules, notes parsing, screens and events
```

## Adding a dish

Add an object to a category in `data/menu-data.js`:

```js
{en:"Shrimp Potsticker", zh:"鮮蝦鍋貼", py:"xiānxiā guōtiē", pr:"$9/pc", e:"🍤", bg:"#F8DBCB", u:"一顆",
 ing:["shrimp","cabbage","egg","wheat wrapper"]}
```

Diet tabs and allergen icons are worked out automatically from `ing`.
If you use a new ingredient word that matters for diets or allergens, tag it once in `ING`
(for example `"oyster sauce":["shellfish"]`).

## Notes

- Restaurant names come from the team's Figma; **prices and most ingredients are demo data** — replace them with surveyed data before real use.
- Voice playback uses the browser's built-in Mandarin speech synthesis (quality varies by device).
- The profile is saved only in the user's own browser (localStorage).
