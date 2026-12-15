# File tree

Planned structure. Update this file whenever files are added, moved or removed.

```
genrole-plus/
├── .gitignore                 ignores node_modules, dist, docs/private/
├── README.md                  project overview, how to run, live link
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js         design tokens (colours, sizes)
├── public/
│   └── images/                photos for the "Real photo" visual style
├── src/
│   ├── main.jsx               app entry
│   ├── App.jsx                routes
│   ├── data/                  mock students, skills, scenes, scripts
│   ├── state/                 app context + localStorage persistence
│   ├── components/
│   │   ├── common/            buttons, cards, toggles, step bar, page layout
│   │   ├── teacher/           student card, comfort profile form, skill card, scene card, report timeline
│   │   └── child/             comfort bar, break overlay, turn cue, hint cards, feeling faces, scene art
│   └── pages/
│       ├── teacher/           student list, student profile, wizard steps, reports
│       ├── child/             mode picker, role play, check-in, reward
│       └── compare/           before vs after page
└── docs/
    ├── README.md and public docs
    ├── figures/
    │   ├── README.md          index of figures + Figma import steps
    │   ├── wireframes/        W01-W15 (.svg for Figma, .png for the report)
    │   ├── diagrams/          D01 navigation map, D02-D04 task flows
    │   └── _source/           Python scripts that generate the SVGs
    └── private/               separate private repo (GenRole_Docs), ignored here
```

The app has not been scaffolded yet (Phase 2).
