# File tree

Update this file whenever files are added, moved or removed. Status: chunk A of Phase 2 built (16 Dec 2026).

```
genrole-plus/
├── .gitignore                 ignores node_modules, dist, docs/private/
├── .oxlintrc.json             lint settings (npm run lint)
├── README.md                  overview, build status, how to run
├── index.html                 page shell, title, description
├── package.json / package-lock.json
├── vite.config.js             Vite + React + Tailwind v4 plugin
├── vercel.json                sends every path to index.html (deep links on Vercel)
├── src/
│   ├── main.jsx               entry: styles, AppStateProvider, ToastProvider, App
│   ├── App.jsx                routes (createBrowserRouter); teacher screens inside TeacherLayout
│   ├── index.css              THEME block (all colours, edit here only), focus ring, reduced motion
│   ├── theme/
│   │   └── applyThemedFavicon.js builds the browser-tab icon from the theme colours
│   ├── data/
│   │   ├── comfortOptions.js  Comfort Profile options, calm preset, speech text sizes, summary chips
│   │   └── students.js        demo students (Ahmed = persona) and past role plays
│   ├── state/
│   │   ├── contexts.js        React context objects
│   │   ├── AppStateContext.jsx provider: reducer + localStorage saving + actions
│   │   ├── appReducer.js      all data changes (update comfort profile, add student, reset)
│   │   ├── storage.js         load / save / clear in localStorage
│   │   ├── useAppState.js     useAppState(), useStudent(id)
│   │   ├── ToastContext.jsx   provider for confirmation messages (aria-live)
│   │   └── useToast.js        useToast()
│   ├── components/
│   │   ├── common/            Button, Card, Chip, InitialsAvatar, LogoMark, ModalDialog, PageHeader,
│   │   │                      SearchInput, SegmentedControl (radio group), TextField, Toast
│   │   ├── layout/            TeacherLayout (skip link, nav, footer with reset), TopNavigation
│   │   └── teacher/           StudentCard, AddStudentDialog, StudentProfileSummary,
│   │                          ComfortProfileForm, ComfortPreview
│   └── pages/
│       ├── teacher/           StudentListPage (W01), StudentProfilePage (W02)
│       └── shared/            NotFoundPage, ComingSoonPage (placeholder for chunks B-D)
└── docs/                      project documentation (see docs/README.md)
    └── private/               separate private repo (GenRole_Docs), ignored here
```

Planned for later chunks: `src/pages/teacher/` wizard steps and reports, `src/pages/child/` session screens, `src/components/child/` (Comfort Bar, break overlay, scene art), `src/pages/compare/`.
