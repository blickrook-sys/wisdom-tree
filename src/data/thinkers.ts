import type { Thinker } from '../types';

export const THINKERS: Thinker[] = [
  {
    id: 'stoicism',
    name: 'Stoicism (Epictetus, Marcus Aurelius, Seneca)',
    concept: "Stoicism teaches that suffering comes from our judgments about events, not the events themselves. The dichotomy of control separates what is up to us (our choices, values, actions) from what is not (everything else). The four cardinal virtues — wisdom, courage, justice, temperance — are the only true good; everything else is 'indifferent,' preferred or dispreferred but neither good nor bad in itself.",
    branch: 'meaning',
    type: 'philosophers',
    avatar: '🏛️',
    quote: 'You have power over your mind — not outside events. Realize this, and you will find strength.',
    coreIdea: 'Your mind is the only territory you fully govern. When you judge an external event as "bad," you suffer; when you suspend that judgment, you remain undisturbed. The goal is not to suppress emotion but to examine the judgments that create it, then act with virtue within your sphere of control. This is the "reserve clause": I will act, but the result is not mine.',
    opposes: 'Wasting energy worrying about outcomes you cannot control — other people\'s opinions, the past, the future, or external events. Treating externals as inherently good or bad.',
    practice: 'When something upsets you today, ask: "Is this up to me?" If not, breathe and let it go. If yes, take one small action. Add the reserve clause: "I will do my best, and the outcome is not mine."',
    plainTerms: [
      'Some things are up to you (your opinions, impulses, desires, aversions) and some are not (your body, property, reputation, office).',
      'External events are neither good nor bad — your judgment about them is what makes them seem so.',
      'The "reserve clause" means you act with full effort while accepting the result may not go your way.',
      'Virtue — wisdom, courage, justice, temperance — is the only true good; wealth, health, and reputation are "indifferents."',
      'When upset, pause and ask: "Is this my task or not?" Then act only on what is yours.'
    ],
    example: 'Your colleague takes credit for your idea in a meeting. You cannot undo their choice (not up to you). You can calmly restate your contribution afterward (up to you). You feel annoyed, but you examine the judgment "this is unfair" and choose whether to hold it or let it go. You use the free evening for rest or a walk — that part is yours.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Viktor Frankl', target: 'frankl' },
      { type: 'pairs', label: 'Pairs well with: Alfred Adler', target: 'adler' },
      { type: 'contrasts', label: 'Contrasts with: Schopenhauer', target: 'schopenhauer' }
    ],
    compare: {
      suffering: 'False judgments about externals; wanting reality to be different',
      desire: 'Prefer outcomes but don\'t attach; "reserve clause" — I will act, but the result is not mine',
      people: 'Others act from their own ignorance; respond with understanding, not anger. "They do wrong involuntarily."'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: 'Ancient Greece',
    shortLabel: 'Stoicism',
    glossaryTerms: ['dichotomy of control', 'indifferent', 'reserve clause'],
    commonMisconception: 'Stoicism means suppressing emotion; it teaches examining judgments and acting with virtue — feeling is allowed, you just aren\'t ruled by impulse.'
  },
  {
    id: 'camus',
    name: 'Albert Camus',
    concept: 'Absurdism names the clash between our hunger for meaning and the silent, meaningless universe. The response is not despair but revolt: live fully, freely, and passionately without hoping that meaning will be granted. Sisyphus, condemned to roll his rock forever, becomes happy because he owns his task.',
    branch: 'meaning',
    type: 'philosophers',
    avatar: '🏜️',
    quote: "The struggle itself toward the heights is enough to fill a man's heart. One must imagine Sisyphus happy.",
    coreIdea: 'Life has no inherent meaning, and the universe is indifferent. The absurd is the clash between our hunger for meaning and the silence of the world. The response: revolt, freedom, passion — live fully without hope or appeal. You do not escape the absurd by suicide (giving up), by philosophical suicide (false hope), or by blind acceptance — you live in lucid awareness of it.',
    opposes: 'Escaping into false hopes (religion, ideology, "someday it\'ll all make sense") or giving in to despair. Pretending the silence speaks.',
    practice: 'Do one ordinary thing today — make coffee, walk, text a friend — with full attention, not because it "matters" but because you\'re alive to do it. Choose your attention.',
    plainTerms: [
      'The universe doesn\'t care about you — and that\'s okay. You don\'t need cosmic permission to live.',
      'Don\'t wait for a "higher purpose" to appear. Create meaning through the act of living itself.',
      'Rebellion isn\'t destruction — it\'s saying "I exist, I feel, I choose" in the face of silence.',
      'Happiness isn\'t the goal; lucidity (clear seeing) and intensity of experience are.',
      'The absurd is not a problem to solve but a condition to live with — like Sisyphus, you own your rock.'
    ],
    example: 'You\'re stuck in a job that feels pointless. Instead of "what\'s the point?" you think: "This is absurd. I\'ll do it well anyway, because I choose my attitude. Tonight I\'ll cook a meal I love." The job doesn\'t save you; your attention to it does.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Nietzsche', target: 'nietzsche' },
      { type: 'pairs', label: 'Pairs well with: Viktor Frankl', target: 'frankl' },
      { type: 'contrasts', label: 'Contrasts with: Schopenhauer', target: 'schopenhauer' }
    ],
    compare: {
      suffering: 'The absurd gap between our meaning-seeking and a silent universe',
      desire: 'Desire is part of being alive; pursue what excites you without expecting it to "save" you',
      people: 'Solidarity in shared absurdity — we\'re all Sisyphus. Don\'t lie to each other; meet honestly.'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '20th Century',
    shortLabel: 'Camus',
    glossaryTerms: ['absurd', 'absurdism'],
    commonMisconception: 'Camus says life is meaningless so nothing matters; he argues we must revolt and live fully despite the absurd — meaning is created, not found.'
  },
  {
    id: 'nietzsche',
    name: 'Friedrich Nietzsche',
    concept: 'Will to power is not domination but self-overcoming — the drive to grow, create, and affirm life. Amor fati means loving your fate exactly as it is, including suffering. The Übermensch is someone who creates their own values instead of inheriting them. Slave morality prizes meekness out of weakness; ressentiment prizes weakness as virtue.',
    branch: 'meaning',
    type: 'philosophers',
    avatar: '⚡',
    quote: 'He who has a why to live can bear almost any how.',
    coreIdea: 'Life is will to power — not domination, but self-overcoming. Embrace your fate (amor fati), including suffering, as fuel for becoming stronger. Create your own values rather than inheriting them. Most people herd together from fear; the free spirit walks alone but creates space for others to rise.',
    opposes: 'Resentment (ressentiment), slave morality, denying life\'s hardness, waiting for a savior or afterlife. Herd conformity out of fear.',
    practice: 'Identify one thing you\'ve been avoiding because it\'s hard. Do it today as an act of self-overcoming, saying "yes" to the difficulty. Question one inherited value: is it yours, or did you absorb it to fit in?',
    plainTerms: [
      'Don\'t just endure suffering — use it as raw material to become who you\'re capable of being.',
      'Question inherited values. Are they yours, or did you absorb them to fit in?',
      'Amor fati = love your fate. Not "it\'s fine" but "this is mine, and I will make it mine."',
      'The Übermensch isn\'t a superhero — it\'s someone who creates meaning instead of waiting for it.',
      'Slave morality prizes weakness because it lacks strength; master morality affirms life. Choose which you serve.'
    ],
    example: 'A project fails. Instead of "I\'m not good enough," you think: "This failure reveals where I need to grow. I\'ll take what\'s useful and try again, stronger." The failure is not a verdict on you; it is material.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Camus', target: 'camus' },
      { type: 'pairs', label: 'Pairs well with: Adler', target: 'adler' },
      { type: 'contrasts', label: 'Contrasts with: Schopenhauer', target: 'schopenhauer' }
    ],
    compare: {
      suffering: 'Necessary friction for growth; waste it by resenting, use it by overcoming',
      desire: 'Desire drives creation; channel it into self-overcoming, not consumption',
      people: 'Most herd together from fear. The free spirit walks alone but creates space for others to rise.'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '19th Century',
    shortLabel: 'Nietzsche',
    glossaryTerms: ['will to power', 'amor fati', 'Übermensch', 'ressentiment', 'slave morality'],
    commonMisconception: 'Nietzsche is about power over others; will to power is self-overcoming and value creation, not domination. He is not a nationalist or a fascist — those readings distort his thought.'
  },
  {
    id: 'frankl',
    name: 'Viktor Frankl',
    concept: 'Logotherapy holds that humans are driven by a "will to meaning." Even in unavoidable suffering, we can find meaning through three paths: (1) creating work or doing a deed, (2) experiencing something or encountering someone, (3) the attitude we take toward unavoidable suffering. The existential vacuum is the emptiness that comes when life lacks meaning, often filled with distraction or conformity.',
    branch: 'meaning',
    type: 'psychologists',
    avatar: '🕊️',
    quote: 'Everything can be taken from a man but one thing: the last of the human freedoms—to choose one\'s attitude in any given set of circumstances.',
    coreIdea: 'Humans are driven by a "will to meaning." Even in suffering, we can find meaning through: (1) creating work or doing a deed, (2) experiencing something or encountering someone, (3) the attitude we take toward unavoidable suffering. Meaning is not something you ask life for — it is something you answer with your life. Happiness ensues as a byproduct of dedicating yourself to something beyond yourself.',
    opposes: 'The existential vacuum — feeling life is empty, filling it with distraction, pleasure, or conformity. Pursuing happiness directly.',
    practice: 'Before bed, name one moment today that felt meaningful — a conversation, a task completed, a sunset noticed. No grandeur needed. Ask: "What is life asking of me right now?"',
    plainTerms: [
      'Meaning isn\'t something you ask life for — it\'s something you answer with your life.',
      'Three paths: create something, love someone, or choose your attitude toward pain you can\'t change.',
      'Even in a concentration camp, Frankl found freedom: the last human freedom is choosing your attitude.',
      'Don\'t pursue happiness directly — it ensues as a byproduct of dedicating yourself to something beyond yourself.',
      'The existential vacuum is not a personal failure; it is the signal that meaning is missing.'
    ],
    example: 'You\'re caring for a difficult relative. It\'s exhausting. You reframe: "This is my task right now. I choose to meet it with patience. That choice gives this suffering meaning." The relative doesn\'t change; your relationship to the task does.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Stoicism', target: 'stoicism' },
      { type: 'pairs', label: 'Pairs well with: Camus', target: 'camus' },
      { type: 'pairs', label: 'Pairs well with: Rogers', target: 'rogers' }
    ],
    compare: {
      suffering: 'Unavoidable suffering becomes meaningful when we choose our attitude toward it',
      desire: 'Desire for meaning is primary; frustration of this desire causes neurosis',
      people: 'Love is the only way to grasp another human being in the innermost core of their personality.'
    },
    kind: 'thinker',
    tradition: 'Cross-Cultural',
    era: '20th Century',
    shortLabel: 'Frankl',
    glossaryTerms: ['will to meaning', 'existential vacuum'],
    commonMisconception: 'Logotherapy is just positive thinking; it finds meaning through action, love, or attitude in suffering — it does not deny the reality of pain.'
  },
  {
    id: 'schopenhauer',
    name: 'Arthur Schopenhauer',
    concept: 'The world is driven by a blind, insatiable Will. We are its manifestations, endlessly striving. Satisfaction is temporary; desire immediately spawns new desire. The pendulum swings between pain and boredom. Relief comes through aesthetic contemplation, compassion, or denial of the will. Compassion works because we recognize the same Will suffering in others.',
    branch: 'ego',
    type: 'philosophers',
    avatar: '🌊',
    quote: 'Life swings like a pendulum backward and forward between pain and boredom.',
    coreIdea: 'The world is driven by a blind, insatiable Will. We are its manifestations, endlessly striving. Satisfaction is temporary; desire immediately spawns new desire. Relief comes through aesthetic contemplation, compassion, or denial of the will. You are not the driver — you are a wave on an ocean of blind striving.',
    opposes: 'The illusion that the next achievement, possession, or person will finally bring lasting satisfaction. Believing that desire can be permanently satisfied.',
    practice: 'When a craving arises (scrolling, snack, purchase), pause 30 seconds. Watch it rise and fall without acting. Note: "This is the Will, not me." Observe desire without becoming it.',
    plainTerms: [
      'You\'re not the driver — you\'re a wave on an ocean of blind striving. The "self" is a fiction the Will creates.',
      'Happiness isn\'t getting what you want — it\'s the brief pause between wants.',
      'We suffer because we take the Will\'s striving personally — as if it were "my" desire, when it is simply the force moving through all things.',
      'Art, music, nature let us step out of the Will temporarily — that\'s why they feel like relief.',
      'Desire IS suffering; the only cure is temporary (art) or radical (denial/asceticism).'
    ],
    example: 'You buy the thing you wanted for months. Two weeks later, you\'re browsing for the next thing. Schopenhauer nods: "The Will has moved its target. You\'re not broken — this is the mechanism." The object never changes; only your desire does.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Taoism / Lao Tzu', target: 'taoism' },
      { type: 'pairs', label: 'Pairs well with: Spinoza', target: 'spinoza' },
      { type: 'contrasts', label: 'Contrasts with: Nietzsche', target: 'nietzsche' },
      { type: 'contrasts', label: 'Contrasts with: Camus', target: 'camus' },
      { type: 'contrasts', label: 'Contrasts with: Stoicism', target: 'stoicism' }
    ],
    compare: {
      suffering: 'Essential nature of existence — the Will\'s endless unsatisfied striving',
      desire: 'Desire IS suffering; the only cure is temporary (art) or radical (denial/asceticism)',
      people: 'We\'re all manifestations of the same blind Will. Compassion arises from recognizing shared suffering.'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '19th Century',
    shortLabel: 'Schopenhauer',
    glossaryTerms: ['the Will'],
    commonMisconception: 'Schopenhauer is purely pessimistic; he sees compassion and art as genuine relief from striving — pessimism is a considered view, not mere gloom.'
  },
  {
    id: 'taoism',
    name: 'Taoism / Lao Tzu',
    concept: 'The Tao (the Way) is the natural flow of reality. Suffering comes from forcing, striving, and rigid control. Wu wei means acting in alignment with how things naturally unfold — like water flowing around obstacles. It is not passivity but precise, timely action without wasted force. The soft overcomes the hard; yielding is strategy.',
    branch: 'ego',
    type: 'philosophers',
    avatar: '☯️',
    quote: 'Nature does not hurry, yet everything is accomplished.',
    coreIdea: 'The Tao (the Way) is the natural flow of reality. Suffering comes from forcing, striving, and rigid control. Wu wei means acting in alignment with how things naturally unfold — like water flowing around obstacles. Stop swimming upstream. The current knows where it\'s going.',
    opposes: 'Forcing outcomes, overthinking, rigid planning, the belief that "more effort = better results." Pushing against the grain of life.',
    practice: 'Today, notice one situation where you\'re pushing hard. Soften. Ask: "What would water do here?" Then try that. Let tension settle before responding.',
    plainTerms: [
      'Naturalness means acting without self-conscious effort — like a tree growing, not like a machine being built.',
      'Wu wei isn\'t laziness — it\'s precise, timely action without wasted force.',
      'Empty your cup to be filled. Rigidity breaks; flexibility endures.',
      'The soft overcomes the hard. Yielding is not defeat — it\'s strategy.',
      'Desire is natural; attachment to specific outcomes creates suffering. Want without clinging.'
    ],
    example: 'A friend is defensive. Instead of pushing your point (force), you listen and ask a gentle question (water). Their guard drops. The conversation moves. You did not win; you aligned.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Schopenhauer', target: 'schopenhauer' },
      { type: 'pairs', label: 'Pairs well with: Spinoza', target: 'spinoza' },
      { type: 'pairs', label: 'Pairs well with: Rogers', target: 'rogers' }
    ],
    compare: {
      suffering: 'Resistance to the natural flow; forcing what wants to unfold differently',
      desire: 'Desire is natural; attachment to specific outcomes creates suffering. Want without clinging.',
      people: 'Lead by following. The best ruler is barely known. In conflict, yield to understand, then respond.'
    },
    kind: 'thinker',
    tradition: 'Eastern',
    era: 'Classical China',
    shortLabel: 'Taoism',
    glossaryTerms: ['Tao', 'wu wei'],
    commonMisconception: 'Taoism means doing nothing; wu wei is responsive, unforced action, not passivity. It is strategic yielding, not laziness.'
  },
  {
    id: 'spinoza',
    name: 'Baruch Spinoza',
    concept: 'There is only one substance — God or Nature — and everything is a mode of it. We are not separate agents but expressions of Nature. "Freedom" is understanding necessity: seeing why things (including your emotions) must be as they are. Adequate ideas replace passive emotions with active understanding. Conatus is the innate drive of everything to persist and express itself.',
    branch: 'ego',
    type: 'philosophers',
    avatar: '🔗',
    quote: 'The highest activity a human can attain is learning for understanding, because to understand is to be free.',
    coreIdea: 'There is only one substance — God or Nature — and everything is a mode of it. We are not separate agents but expressions of Nature. "Freedom" is understanding necessity: seeing why things (including your emotions) must be as they are. Adequate ideas replace passive emotions with active understanding. You are not a ghost in a machine — you are nature expressing itself.',
    opposes: 'The illusion of free will as uncaused choice; blaming yourself or others for what follows necessarily from causes. Treating emotions as personal failures.',
    practice: 'When a strong emotion hits, trace it: "What caused this? What caused that cause?" Keep going. Understanding the chain dissolves the grip. Describe both the bodily and felt sides of the experience.',
    plainTerms: [
      'You\'re not a ghost in a machine — you ARE nature expressing itself in a particular way.',
      'Emotions aren\'t "yours" to control — they\'re events with causes. Understand the causes, the emotion loses its tyranny.',
      'Good/bad are human labels, not cosmic facts. What helps you preserve your being is "good."',
      'Love (intellectual love of God/Nature) = seeing everything as necessary expressions of the whole.',
      'Conatus is the drive of everything to persist and express itself — you are part of that drive.'
    ],
    example: 'You snap at someone. Guilt follows. Spinoza: "Trace the causes — poor sleep, their tone, your stress history. It had to happen this way. Now you understand. Next time, the chain may shift." You understand without excusing.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Schopenhauer', target: 'schopenhauer' },
      { type: 'pairs', label: 'Pairs well with: Taoism', target: 'taoism' },
      { type: 'pairs', label: 'Pairs well with: Stoicism', target: 'stoicism' }
    ],
    compare: {
      suffering: 'Inadequate ideas — confused, partial understanding of causes. Adequate ideas = freedom.',
      desire: 'Desire is the essence of a thing striving to persist (conatus). Align desires with true understanding.',
      people: 'Others act from necessity, not malice. "I have made a ceaseless effort not to mock, not to lament, not to execrate human actions, but to understand them."'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '17th Century',
    shortLabel: 'Spinoza',
    glossaryTerms: ['substance', 'conatus', 'adequate ideas'],
    commonMisconception: 'Spinoza is atheistic; he identifies God with Nature and sees freedom as understanding necessity — he does not deny the sacred, he redefines it.'
  },
  {
    id: 'adler',
    name: 'Alfred Adler',
    concept: 'All problems are interpersonal relationship problems. "Separation of tasks": distinguish your tasks from others\'. You can\'t control their tasks (their feelings, choices, opinions). Courage to be disliked = living your tasks without needing approval. Community feeling (Gemeinschaftsgefühl) = seeing others as comrades, not competitors. Horizontal relationships, not vertical.',
    branch: 'connection',
    type: 'psychologists',
    avatar: '🤝',
    quote: 'No experience is in itself a cause of our success or failure. We make ourselves by the meaning we give to experiences.',
    coreIdea: 'All problems are interpersonal relationship problems. "Separation of tasks": distinguish your tasks from others\'. You can\'t control their tasks (their feelings, choices, opinions). Courage to be disliked = living your tasks without needing approval. Community feeling (Gemeinschaftsgefühl) = seeing others as comrades, not competitors. Inferiority feelings are normal fuel for growth; inferiority complex is using them as an excuse.',
    opposes: 'Taking responsibility for others\' emotions; seeking recognition; vertical relationships (superior/inferior); trauma determinism — "the past doesn\'t determine the present, your meaning does."',
    practice: 'When upset with someone, ask: "Whose task is this?" If it\'s theirs, mentally hand it back. Do your task (your response) well. That\'s all. Encourage, don\'t praise.',
    plainTerms: [
      'Your tasks: your choices, your attitude, your work, your boundaries. Their tasks: their feelings, their opinions, their growth, their life.',
      'Don\'t intervene in their tasks, and don\'t let them intervene in yours. This is not cold — it\'s respect.',
      'Inferiority feelings are normal fuel for growth. Inferiority complex = using them as an excuse.',
      'Horizontal relationships: "I see you as a comrade." No praise (creates hierarchy), no punishment. Encouragement instead.',
      'Your happiness depends on contribution to others — not on being superior.'
    ],
    example: 'Your partner is in a bad mood. Old you: "What did I do? Let me fix it." Adler you: "Their mood is their task. My task is to stay kind and not absorb it. I\'ll make tea and let them be." You do not take their task; you do yours.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Stoicism', target: 'stoicism' },
      { type: 'pairs', label: 'Pairs well with: Nietzsche', target: 'nietzsche' },
      { type: 'pairs', label: 'Pairs well with: Rogers', target: 'rogers' }
    ],
    compare: {
      suffering: 'Interpersonal conflict from task confusion; suffering from seeking vertical (superior/inferior) dynamics',
      desire: 'Desire for significance is healthy; desire for superiority over others creates suffering',
      people: 'Separate tasks. Encourage, don\'t praise. See others as comrades. Your happiness depends on contribution to others.'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '20th Century',
    shortLabel: 'Adler',
    glossaryTerms: ['Separation of tasks', 'Gemeinschaftsgefühl', 'inferiority complex', 'horizontal relationships'],
    commonMisconception: 'Adler blames the individual for all problems; separation of tasks means respecting boundaries, not coldness. It is about responsibility, not abandonment.'
  },
  {
    id: 'jung',
    name: 'Carl Jung',
    concept: 'The psyche has conscious and unconscious parts. The Shadow holds rejected traits — not just "bad" ones but also unlived strengths. Projection: we see our Shadow in others. Individuation = integrating unconscious parts to become whole, not "good." Dreams and symbols are the language of the unconscious. Spiritual bypassing is pretending to be only "light."',
    branch: 'connection',
    type: 'psychologists',
    avatar: '🌑',
    quote: 'Until you make the unconscious conscious, it will direct your life and you will call it fate.',
    coreIdea: 'The psyche has conscious and unconscious parts. The Shadow holds rejected traits — not just "bad" ones but also unlived strengths. Projection: we see our Shadow in others. Individuation = integrating unconscious parts to become whole, not "good." Dreams and symbols are the language of the unconscious. What you reject in yourself does not disappear — it operates secretly and projects onto others.',
    opposes: 'Spiritual bypassing — pretending to be only "light." Repressing emotions creates a heavier Shadow that runs you. Rejecting the Shadow entirely.',
    practice: 'Notice someone who irritates you disproportionately. Ask: "What trait of mine am I seeing in them?" Name it without judgment. That\'s a Shadow fragment. Integrate, don\'t exorcise.',
    plainTerms: [
      'What you reject in yourself doesn\'t disappear — it operates secretly and projects onto others.',
      'The Shadow isn\'t evil — it\'s unlived life. A "nice person" may have a Shadow of repressed anger OR repressed assertiveness.',
      'Individuation isn\'t self-improvement — it\'s becoming who you already are, including the parts you hid.',
      'Dreams aren\'t random; they compensate for one-sided conscious attitudes.',
      'Projection is a mirror: "Everything that irritates us about others can lead us to an understanding of ourselves."'
    ],
    example: 'You judge a friend as "selfish." Later you realize you\'ve been suppressing your own needs for weeks. The judgment was your Shadow saying: "Let me have space too." You integrate the need, not the judgment.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Adler', target: 'adler' },
      { type: 'pairs', label: 'Pairs well with: Rogers', target: 'rogers' },
      { type: 'pairs', label: 'Pairs well with: Frankl', target: 'frankl' }
    ],
    compare: {
      suffering: 'Fragmentation — living a partial life while the rejected parts run you from the shadows',
      desire: 'Desire often carries messages from the unconscious. Follow the energy, not just the surface want.',
      people: 'Projections are mirrors. "Everything that irritates us about others can lead us to an understanding of ourselves."'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '20th Century',
    shortLabel: 'Jung',
    glossaryTerms: ['Shadow', 'individuation', 'projection'],
    commonMisconception: 'Jung is mystical superstition; individuation is a psychological method of integrating unconscious parts — it is grounded in clinical observation, not mysticism.'
  },
  {
    id: 'rogers',
    name: 'Carl Rogers',
    concept: 'Every organism has an actualizing tendency — an innate drive toward growth. Psychological health requires congruence (inner experience matches outer expression) and unconditional positive regard (being prized without conditions). Therapy works when the listener offers empathy, genuineness, and acceptance — creating safety for the other to access their own wisdom. Conditions of worth distort this natural tendency.',
    branch: 'connection',
    type: 'psychologists',
    avatar: '💚',
    quote: 'The curious paradox is that when I accept myself just as I am, then I can change.',
    coreIdea: 'Every organism has an actualizing tendency — an innate drive toward growth. Psychological health requires congruence (inner experience matches outer expression) and unconditional positive regard (being prized without conditions). Therapy (and friendship) works when the listener offers empathy, genuineness, and acceptance — creating safety for the other to access their own wisdom. People don\'t need fixing — they need conditions where their natural growth can unfold.',
    opposes: 'Conditions of worth — "I\'m only lovable if I achieve/behave/perform." Fixing, advising, or evaluating instead of witnessing. Conditional regard.',
    practice: 'In your next conversation, practice pure listening: no advice, no "me too," no fixing. Just reflect back: "It sounds like you\'re feeling..." Watch what opens. Be congruent: say what you feel.',
    plainTerms: [
      'Self-acceptance is the precondition for change — you cannot grow from a place of self-rejection.',
      'Unconditional positive regard ≠ agreement. It means: "Your worth isn\'t up for debate."',
      'Congruence = honesty with yourself. "I\'m angry" (congruent) vs "I\'m fine" while seething (incongruent).',
      'Empathy is entering their world without losing yours. "Am I understanding this right?"',
      'Conditions of worth distort growth; organismic valuing is your innate sense of what is good for you.'
    ],
    example: 'A friend shares a mistake. You feel the urge to advise. You pause and say: "That sounds really painful. What\'s that like for you?" They exhale, find their own answer. You didn\'t fix — you witnessed. The relationship heals.',
    connections: [
      { type: 'pairs', label: 'Pairs well with: Adler', target: 'adler' },
      { type: 'pairs', label: 'Pairs well with: Jung', target: 'jung' },
      { type: 'pairs', label: 'Pairs well with: Frankl', target: 'frankl' },
      { type: 'pairs', label: 'Pairs well with: Taoism', target: 'taoism' }
    ],
    compare: {
      suffering: 'Incongruence — living by others\' conditions of worth instead of your own organismic valuing',
      desire: 'Desire is the actualizing tendency expressing itself. Trust it when conditions of worth are removed.',
      people: 'Offer the conditions for growth: empathy, genuineness, acceptance. Don\'t pull the plant to make it grow faster.'
    },
    kind: 'thinker',
    tradition: 'Western',
    era: '20th Century',
    shortLabel: 'Rogers',
    glossaryTerms: ['actualizing tendency', 'congruence', 'unconditional positive regard', 'conditions of worth', 'organismic valuing'],
    commonMisconception: 'Rogers just tells people they\'re fine; unconditional positive regard means worth isn\'t up for debate, not that all behavior is acceptable. It is not permissiveness.'
  }
];

export const getThinkerById = (id: string): Thinker | undefined => {
  return THINKERS.find(t => t.id === id);
};

export const getThinkersByBranch = (branch: 'meaning' | 'ego' | 'connection'): Thinker[] => {
  return THINKERS.filter(t => t.branch === branch);
};

export const getThinkersByType = (type: 'philosophers' | 'psychologists'): Thinker[] => {
  return THINKERS.filter(t => t.type === type);
};