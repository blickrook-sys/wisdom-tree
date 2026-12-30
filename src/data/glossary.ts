/**
 * Glossary — plain-language definitions for concept terms used across
 * thinkers, schools, and situations.
 *
 * Stored cleanly in data so the UI can render a subtle "tap to define" pill
 * next to any highlighted term without cluttering the main copy.
 *
 * Each definition is one sentence, written for someone without a philosophy
 * background. Intellectual honesty is kept: definitions name the tradition
 * and avoid overstating certainty where thinkers disagree.
 */

export type GlossaryTerm = keyof typeof GLOSSARY;

export const GLOSSARY: Record<string, string> = {
  // Core concepts named in the brief
  'wu wei': 'Effortless action — acting in alignment with the natural flow of things, without force or strain.',
  'amor fati': 'Love of fate — embracing your life exactly as it is, including suffering, and making it your own.',
  Übermensch: 'Overman — someone who creates their own values and meaning instead of inheriting them.',
  'will to power': 'Self-overcoming — the drive to grow, create, and affirm life, not domination over others.',
  ressentiment: 'Resentment — prizing meekness or weakness as a virtue because you lack the strength to assert yourself.',
  'slave morality': 'A morality born of resentment that prizes humility, meekness, and denial over strength and affirmation.',
  nihilism: 'The view that life has no objective meaning or value to discover.',
  absurdism: "Camus' response to the absurd: keep living lucidly and vividly without pretending the silence is solved.",
  determinism: 'The view that every event follows from prior causes and conditions.',
  fatalism: 'The view that some outcomes are unavoidable no matter what you do.',
  utilitarianism: 'Choose the action most likely to improve wellbeing and reduce harm for everyone affected.',
  deontology: 'Judge actions by duty and respect for people, not by outcomes alone.',
  phenomenology: 'The careful study of lived experience exactly as it appears, from the first-person point of view.',
  epistemology: 'The study of knowledge — how we know what we know, and what counts as evidence.',
  ontology: 'The study of what exists and the fundamental nature of being.',
  structuralism: 'Meaning is shaped by hidden systems and relations, not just by individual intentions.',
  postmodernism: 'Skepticism toward universal truths; language and power shape what counts as knowledge.',
  positivism: 'Only publicly testable, scientific evidence counts as genuine knowledge.',
  dialectic: 'Finding truth through the clash and resolution of opposing ideas.',
  'reserve clause': "The Stoic practice of acting with full effort while accepting the result may not go your way — 'I will do my best, and the outcome is not mine.'",
  'premeditatio malorum': "Stoic premeditation of adversity — thinking through what could go wrong so you're not shaken when it does.",
  'vertical relationships': "Adler's term for relating by rank — superior/inferior — which fuels pride and comparison; the alternative is horizontal relating as equals.",

  // Thinker-specific terms used in the data
  'will to meaning': "Frankl's idea that humans are primarily driven to find meaning, not pleasure or power.",
  'existential vacuum': 'The emptiness that comes when life lacks meaning, often filled with distraction or conformity.',
  'dichotomy of control': "The Stoic practice of separating what is up to you (your choices) from what is not (everything else).",
  indifferent: "In Stoicism, externals like wealth or reputation that are neither good nor bad in themselves.",
  'the Will': "Schopenhauer's blind, insatiable force that drives all striving, desire, and suffering.",
  Tao: 'The Way — the natural flow of reality that everything follows.',
  conatus: "Spinoza's term for the innate drive of everything to persist and express itself.",
  'adequate ideas': "Spinoza's clear, true understanding that turns passive emotions into active freedom.",
  substance: "Spinoza's single reality — God or Nature — of which every particular thing is a part.",
  'Separation of tasks': "Adler's practice of distinguishing your responsibilities from other people's.",
  'Gemeinschaftsgefühl': "Community feeling — seeing others as comrades rather than competitors.",
  'inferiority complex': 'Using normal feelings of inferiority as an excuse rather than as fuel for growth.',
  'horizontal relationships': 'Relating to others as equals, without ranking anyone as superior or inferior.',
  Shadow: "Jung's term for the rejected or unlived parts of yourself that you tend to project onto others.",
  individuation: 'Becoming whole by integrating the unconscious parts of yourself, including the Shadow.',
  projection: 'Seeing your own unacknowledged traits in other people instead of in yourself.',
  'actualizing tendency': "Rogers' innate drive in every person toward growth, health, and fulfillment.",
  congruence: 'When your inner experience matches your outer expression — being real instead of performing.',
  'unconditional positive regard': 'Prizing a person\u2019s worth without conditions, regardless of what they do or achieve.',
  'conditions of worth': 'The belief that you are only lovable if you achieve, behave, or perform a certain way.',
  'organismic valuing': 'Your innate sense of what is good for you, when not distorted by conditions of worth.',
  absurd: "Camus' term for the clash between our hunger for meaning and the silent, meaningless universe.",
  eudaimonia: "Aristotle's flourishing — living well by fulfilling your distinctively human nature.",
  dharma: 'Duty and the right order of things in Indian philosophical traditions.',
  karma: 'Action and its consequences in Indian philosophical traditions.',
  anatta: "The Buddhist teaching that there is no fixed, separate self to cling to.",
  logos: 'Reason or the rational order underlying the world, in Greek thought.',
  'epoché': 'Suspension of judgment — withholding belief until evidence settles the matter.',
  virtue: 'Excellence of character — a stable disposition to act well, developed through practice.',
  rhetoric: 'The art of persuasive speaking and writing.'
};

export const GLOSSARY_TERMS: string[] = Object.keys(GLOSSARY);
