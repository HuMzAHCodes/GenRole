# File tree

Update this file whenever files are added, moved or removed. Status: Phase 2 built, chunks A-D (16 Dec 2026).

```
genrole-plus/
├── .gitignore                 ignores node_modules, dist, docs/private/
├── .oxlintrc.json             lint settings (npm run lint)
├── README.md                  overview, build status, how to run
├── index.html                 page shell, title, description
├── package.json / package-lock.json
├── vite.config.js             Vite + React + Tailwind v4 plugin
├── vercel.json                sends every path to index.html (deep links on Vercel)
├── public/images/             five AI-generated scene photos for the "Real photo" style (docs/PHOTO_CREDITS.md)
├── public/compare/before/     unedited screenshots from the GenRole paper (CC BY-NC-ND 4.0)
├── public/compare/after/      GenRole+ screenshots for the Before vs After page
├── src/
│   ├── main.jsx               entry: styles, AppStateProvider, ToastProvider, App
│   ├── App.jsx                routes (createBrowserRouter); teacher screens inside TeacherLayout
│   ├── index.css              THEME block (all colours, edit here only), focus ring, reduced motion
│   ├── theme/
│   │   └── applyThemedFavicon.js builds the browser-tab icon from the theme colours
│   ├── data/
│   │   ├── comfortOptions.js  Comfort Profile options, calm preset, speech text sizes, summary chips
│   │   ├── students.js        demo students (Ahmed = persona) and past role plays
│   │   ├── skills.js          30 skills in GenRole's six groups (Li et al., 2026, Sec. 3.2)
│   │   ├── settings.js        scene settings (canteen, classroom, playground, library, room), place matching, example places
│   │   ├── scriptTemplates.js prepared scripts with alternative wordings (stand-in for GPT-4)
│   │   ├── mockGenerator.js   generateRolePlay, generation steps, regenerate / edit / undo a line
│   │   ├── wizard.js          wizard step names and the empty draft
│   │   ├── sessionModes.js    four modes (easy to hard), recommended mode, Exploration hints
│   │   ├── checkInOptions.js  Happy / Okay / Worried / Upset
│   │   ├── sessionEvents.js   event types, report text, summary numbers, Comfort Profile suggestion
│   │   ├── demoSessions.js    four fictional past sessions for Reports
│   │   ├── demoRolePlays.js   ready-made approved canteen role play for Ahmed (demo-ahmed-canteen)
│   │   └── comparisons.js     Before vs After content: U1-U10 and Gaps 1-2, markers, fixes, requirements, citation
│   ├── state/
│   │   ├── contexts.js        React context objects
│   │   ├── AppStateContext.jsx provider: reducer + localStorage saving + actions
│   │   ├── appReducer.js      all data changes (comfort profile, add student, save role play, save session, reset) + upgrade of older saved data
│   │   ├── storage.js         load / save / clear in localStorage
│   │   ├── useAppState.js     useAppState(), useStudent, useRolePlay, useSession, useStudentSessions
│   │   ├── ToastContext.jsx   provider for confirmation messages (aria-live)
│   │   ├── useToast.js        useToast()
│   │   ├── CreateWizardProvider.jsx draft role play across wizard steps (sessionStorage)
│   │   ├── useCreateWizard.js useCreateWizard()
│   │   ├── sessionRunReducer.js live child session: mode, scene, line, sound, motion, breaks, likes, check-in, events
│   │   ├── SessionRunProvider.jsx runs one session (sessionStorage), saves it to Reports
│   │   └── useSessionRun.js   useSessionRun()
│   ├── audio/ambientSound.js  soft background hum and reward chime (Web Audio, no files)
│   ├── hooks/useAmbientSound.js plays the hum only while sound is on and nothing is paused
│   ├── components/
│   │   ├── common/            Button, Card, Chip, InitialsAvatar, LogoMark, ModalDialog, PageHeader,
│   │   │                      SearchInput, SegmentedControl (radio group), SelectMenu (themed drop-down),
│   │   │                      TextField, Toast
│   │   ├── layout/            TeacherLayout (skip link, nav, demo reset with toast), SideNavigation (laptops),
│   │   │                      TopNavigation (phones and tablets), navigationSections (shared section list)
│   │   ├── teacher/           StudentCard, AddStudentDialog, StudentProfileSummary,
│   │   │                      ComfortProfileForm, ComfortPreview
│   │   ├── wizard/            StepBar, WizardFooter, ChildSelect, FilterChips (report list), SkillGroupTabs, SkillCard, AddOwnSkillDialog,
│   │   │                      NumberStepper, ComfortSummaryPanel, GenerationProgress, SceneCard,
│   │   │                      ScriptLine, ChildViewPreview
│   │   ├── session/           SessionHeader, SceneCounter, ModeCard, ComfortBar, SpeechBubble, TurnCue,
│   │   │                      SceneReactionButtons, HintPanel, RestOverlay, ExitSessionDialog, FeelingFace, RewardSticker
│   │   ├── report/            SessionLink, SummaryTile, SceneEventList, ComfortSuggestionPanel
│   │   ├── compare/           ComparisonTabs (ARIA tabs), MarkedImage (markers over unedited image), BeforePanel, AfterPanel
│   │   └── art/               SceneArt (style + motion + photo with characters on top), SceneBackground (5 places),
│   │                          CharacterFigure, sceneArtStyles (paint per visual style, theme colours only)
│   └── pages/
│       ├── teacher/           StudentListPage (W01), StudentProfilePage (W02)
│       │   └── create/        CreateLayout, CreateStartRedirect, SkillStepPage (W03), ScenesStepPage (W04),
│       │                      GeneratingStepPage (W05), ScriptStepPage (W06), ApprovedPage (W07)
│       │   └── reports/       ReportListPage, SessionReportPage (W14)
│       ├── child/             SessionLayout, ModePickerPage (W08), RolePlayPage (W09/W10/W11), CheckInPage (W12), RewardPage (W13)
│       ├── compare/           BeforeAfterPage (W15)
│       └── shared/            NotFoundPage
└── docs/                      project documentation (see docs/README.md)
    └── private/               separate private repo (GenRole_Docs), ignored here
```


