import type { SavedItem, ReflectionEntry, CustomLesson } from '../types';

export const PRELOADED_NOTEBOOK: SavedItem[] = [
  {
    id: 'nb-1',
    thinkerId: 'stoicism',
    thinkerName: 'Stoicism (Epictetus, Marcus Aurelius, Seneca)',
    concept: "Focus on what you control; accept what you don't",
    quote: 'You have power over your mind — not outside events. Realize this, and you will find strength.',
    anchor: 'Control Your Mind',
    coreIdea: "Suffering comes from judging externals as good or bad. Peace comes from directing your energy only toward your own choices, values, and actions.",
    opposes: "Wasting energy worrying about outcomes you cannot control — other people's opinions, the past, the future, or external events.",
    practice: 'When something upsets you today, ask: "Is this up to me?" If not, breathe and let it go. If yes, take one small action.',
    fieldExample: 'Your friend cancels plans last minute. Instead of spiraling into "they don\'t value me," you note: their choice is not yours. You choose to use the free evening for rest or a walk — that part is yours.',
    savedAt: Date.now() - 86400000 * 3,
    branch: 'meaning',
    type: 'thinker'
  },
  {
    id: 'nb-2',
    thinkerId: 'camus',
    thinkerName: 'Albert Camus',
    concept: 'Absurdism — embrace the meaningless, live anyway',
    quote: "The struggle itself toward the heights is enough to fill a man's heart. One must imagine Sisyphus happy.",
    anchor: 'Imagine Sisyphus Happy',
    coreIdea: "Life has no inherent meaning, and the universe is indifferent. The absurd is the clash between our hunger for meaning and the silence of the world. The response: revolt, freedom, passion — live fully without hope or appeal.",
    opposes: 'Escaping into false hopes (religion, ideology, "someday it\'ll all make sense") or giving in to despair.',
    practice: 'Do one ordinary thing today — make coffee, walk, text a friend — with full attention, not because it "matters" but because you\'re alive to do it.',
    fieldExample: 'You\'re stuck in a job that feels pointless. Instead of "what\'s the point?" you think: "This is absurd. I\'ll do it well anyway, because I choose my attitude. Tonight I\'ll cook a meal I love."',
    savedAt: Date.now() - 86400000 * 7,
    branch: 'meaning',
    type: 'thinker'
  },
  {
    id: 'nb-3',
    thinkerId: 'adler',
    thinkerName: 'Alfred Adler',
    concept: 'Separation of tasks; courage to be disliked; community feeling',
    quote: 'No experience is in itself a cause of our success or failure. We make ourselves by the meaning we give to experiences.',
    anchor: 'Separate The Tasks',
    coreIdea: 'All problems are interpersonal relationship problems. "Separation of tasks": distinguish your tasks from others\'. You can\'t control their tasks (their feelings, choices, opinions). Courage to be disliked = living your tasks without needing approval. Community feeling (Gemeinschaftsgefühl) = seeing others as comrades, not competitors.',
    opposes: 'Taking responsibility for others\' emotions; seeking recognition; vertical relationships (superior/inferior); trauma determinism — "the past doesn\'t determine the present, your meaning does."',
    practice: 'When upset with someone, ask: "Whose task is this?" If it\'s theirs, mentally hand it back. Do your task (your response) well. That\'s all.',
    fieldExample: 'Your partner is in a bad mood. Old you: "What did I do? Let me fix it." Adler you: "Their mood is their task. My task is to stay kind and not absorb it. I\'ll make tea and let them be."',
    savedAt: Date.now() - 86400000 * 12,
    branch: 'connection',
    type: 'thinker'
  }
];

export const PRELOADED_REFLECTIONS: ReflectionEntry[] = [
  {
    id: 'ref-1',
    text: 'Had a difficult conversation with my sister. Used Adler\'s separation of tasks — her reaction is her task. I stayed calm and kind. Felt peaceful afterward.',
    date: Date.now() - 86400000 * 2
  },
  {
    id: 'ref-2',
    text: 'Caught myself overthinking a work decision. Applied Stoic dichotomy: the outcome isn\'t mine. Made the best choice with current info and let go.',
    date: Date.now() - 86400000 * 5
  },
  {
    id: 'ref-3',
    text: 'Walked by the river today without phone. Just watched water. Taoism — wu wei in practice. The mental noise settled naturally.',
    date: Date.now() - 86400000 * 9
  }
];

export const PRELOADED_CUSTOM_LESSONS: CustomLesson[] = [
  {
    id: 'custom-1',
    title: 'The Pause Practice',
    quote: 'Between stimulus and response there is a space. In that space is our power to choose our response. In our response lies our growth and our freedom.',
    opposes: 'Reacting automatically from old patterns without awareness',
    practice: 'When triggered, take one conscious breath before any response. Name the feeling. Then choose.',
    createdAt: Date.now() - 86400000 * 15
  },
  {
    id: 'custom-2',
    title: 'Good Enough Parenting',
    quote: 'The good enough parent fails their child in tolerable ways, again and again, so the child learns the world is not perfect but survivable.',
    opposes: 'Perfectionism in relationships — the belief that love means never disappointing',
    practice: 'When you disappoint someone, say: "I\'m human. I\'m sorry. I\'ll try differently next time." No shame spiral.',
    createdAt: Date.now() - 86400000 * 30
  }
];