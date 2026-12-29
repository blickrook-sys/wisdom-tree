<<<<<<< HEAD
# Wisdom Tree — Field Atlas

A calm, editorial React + TypeScript + Tailwind web app for daily philosophical reflection. Built with a Kyoto Field Atlas / museum folio aesthetic.

## Features

- **Today View**: Daily wisdom card with thinker quote, field notes, 1-minute practice, and streak tracking
- **Branches View**: Searchable, filterable collection of 10 thinkers and 46 philosophical schools with interactive connection map
- **Situations View**: Real-life interpersonal scenarios with perspectives from different thinkers, reflex vs. grounded shifts, and copyable scripts
- **Notebook View**: Saved quotes, daily reflections, custom lessons with JSON backup/export

## Tech Stack

- React 18 + TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Google Fonts: Fraunces, Plus Jakarta Sans, JetBrains Mono

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Data Persistence

All data is stored in `localStorage` under the key `wisdom-tree-v1`:

- Practice streak and last practiced date
- Saved notebook items
- Reflection entries
- Custom lessons
- Today's card index

## Project Structure

```
src/
├── components/
│   ├── ThemeToggle.tsx    # Dark/light theme switcher
│   ├── Navigation.tsx     # Sidebar (desktop) + bottom nav (mobile)
│   ├── Modal.tsx          # Thinker/school detail modal with compare feature
│   └── Toast.tsx          # Notification system
├── views/
│   ├── TodayView.tsx      # Daily wisdom card
│   ├── BranchesView.tsx   # Thinkers & schools browser
│   ├── SituationsView.tsx # Interpersonal scenarios
│   └── NotebookView.tsx   # Personal collection
├── hooks/
│   ├── useLocalStorage.ts # localStorage persistence
│   ├── useTheme.ts        # Theme management
│   └── useTodayCard.ts    # Daily card selection logic
├── data/
│   ├── thinkers.ts        # 10 thinkers with full data
│   ├── schools.ts         # 46 philosophical schools
│   ├── situations.ts      # 5 interpersonal situations
│   └── notebook.ts        # Preloaded notebook content
├── utils/
│   ├── dateUtils.ts       # Date formatting helpers
│   ├── exportUtils.ts     # JSON export/import + quote card PNG
│   └── quoteCardUtils.ts  # Quote card generation
└── types/
    └── index.ts           # TypeScript interfaces
```

## Visual Identity

- **Light theme**: Warm paper (`#F3EFE6`), dark ink (`#1D211E`), sage accent (`#3A5A4A`), amber accent (`#B36B2B`)
- **Dark theme**: Deep charcoal (`#0F1211`), warm white (`#EAE6DC`), muted sage (`#7FA892`), warm amber (`#DF9D5A`)
- **Typography**: Fraunces (display/quotes), Plus Jakarta Sans (UI/body), JetBrains Mono (catalogue numbers)
- **Max width**: 820px reading measure
- **Borders**: Hairline 1px, no heavy shadows

## Keyboard Navigation

- Tab navigation with Arrow keys (Left/Right/Home/End)
- Escape to close modals
- Skip link for accessibility

## Browser Support

Modern browsers with ES2020 support. Uses CSS custom properties for theming.

## License

MIT
