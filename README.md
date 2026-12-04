# Cultre Boat website

A fast, hand-built website for Cultre Boat, a creative studio in Delhi.
Plain HTML, CSS and JavaScript (no framework, no build step), plus one small
serverless function that powers **Ride**, the AI chat assistant.

## Project structure

```
cultre-boat/
├─ public/                    everything the browser loads (this is what gets published)
│  ├─ index.html              home page
│  ├─ about.html              about page: story, founder, crew
│  ├─ css/
│  │  ├─ base.css             colours, fonts, buttons, small shared pieces
│  │  ├─ layout.css           header, hero, sections, footer
│  │  ├─ work-feed.css        the Instagram-style Our Work viewer
│  │  ├─ recent-clients.css   Recent Work & Paps strip, client logos
│  │  ├─ contact.css          contact form
│  │  ├─ moodboard.css        saved-pieces drawer
│  │  ├─ lightbox.css         full-size image viewer
│  │  ├─ ride-chat.css        chat widget
│  │  ├─ about.css            about page only
│  │  └─ responsive.css       tablet / phone / reduced motion / print
│  ├─ js/
│  │  ├─ main.js              home page entry: starts each feature
│  │  ├─ about.js             about page entry
│  │  ├─ config.js            the few settings you may change
│  │  ├─ store.js             the combined list of work items
│  │  ├─ data/                content you edit: work.js, recent.js, reels.js, team.js
│  │  ├─ features/            one file per feature (work, lightbox, moodboard, ride ...)
│  │  └─ lib/dom.js           tiny helpers
│  └─ assets/                 images (optimised WebP), logos, team photos
├─ netlify/
│  ├─ functions/ride.js       the serverless endpoint  (/api/ride)
│  └─ lib/                    Ride's prompt and the Claude API call (+ a test)
├─ docs/SETUP.md             step-by-step: API key, GitHub, Netlify
├─ netlify.toml               Netlify settings
├─ .env.example               template for your API key (copy to .env)
└─ package.json
```

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install -g netlify-cli      # once
copy .env.example .env          # Windows  (Mac/Linux: cp .env.example .env)
# open .env and paste your key after openrouter_API_KEY=
netlify dev                     # opens http://localhost:8888 with Ride working
```

The JavaScript uses ES modules, so open the site through a server (like the command above),
not by double-clicking `index.html`.

## Everyday edits

| I want to...                         | Edit                                             |
| ------------------------------------ | ------------------------------------------------ |
| Add / rename work pieces             | `public/js/data/work.js`                         |
| Add an Instagram reel                | `public/js/data/reels.js` (paste the reel code)  |
| Add a collab to Recent Work & Paps   | `public/js/data/recent.js`                       |
| Change team members, roles, photos   | `public/js/data/team.js`                         |
| Add Sanya's own quote                | `founder.quote` in `public/js/data/team.js`      |
| Change what Ride knows               | `FACTS` in `netlify/lib/ride-prompt.js`          |
| Make the contact form send emails    | `formEndpoint` in `public/js/config.js`          |
| Change colours / fonts               | the `:root` block in `public/css/base.css`       |

Full deployment guide: [docs/SETUP.md](docs/SETUP.md).

## Notes

- Photos belong to Cultre Boat and its clients; make sure you have permission to publish them.
- Instagram reels play through Instagram's own embed, so they need an internet connection.
- Run `npm test` to check the Ride server code (uses a fake API, costs nothing).
