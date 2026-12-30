import type { Situation } from '../types';

export const SITUATIONS: Situation[] = [
  {
    id: 'stubborn',
    label: 'Someone is being stubborn or cold',
    hint: "They won't budge, listen, or warm up",
    perspectives: [
      {
        thinker: 'adler',
        text: "Adler's Separation of Tasks: their stubbornness is their task — their way of protecting significance and autonomy. You can't force another person's task. Yours is to stay kind, state your boundary, and release the outcome. Ask: 'What is mine to do here, and what is theirs?'"
      },
      {
        thinker: 'rogers',
        text: 'Rogers: defensiveness is a signal that someone feels judged or unsafe. Drop the agenda to fix or win. Reflect back what you hear — "It seems like this really matters to you" — without adding your rebuttal. Safety opens the door; pressure locks it.'
      },
      {
        thinker: 'stoicism',
        text: 'Stoic dichotomy of control: their mind and rigidity are not up to you. Your calm response, your tone, your next words — those are. Do not try to move their will; move your own reaction. Their coldness is an external; your composure is your virtue.'
      },
      {
        thinker: 'jung',
        text: "Jung: what you experience as their stubbornness may be your own rejected rigidity projected outward. The irritation carries information about you. Ask: 'Where am I being inflexible? Where am I refusing to bend?' Meet your own shadow before correcting theirs."
      },
      {
        thinker: 'spinoza',
        text: 'Spinoza: understand rather than condemn. Their resistance has adequate causes — fear, hurt, a need to be seen. Trace the chain from their history to this moment. Understanding the cause does not excuse the behavior, but it dissolves the grip of your own anger.'
      },
      {
        thinker: 'frankl',
        text: "Frankl: between their stimulus and your response is a space — that space is your freedom. You cannot choose their behavior, but you can choose your attitude toward it. Meaning is found in how you respond to the unchangeable, not in forcing it to change."
      }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: [
          'Push harder to convince them',
          'Take it personally — "They don\'t respect me"',
          'Escalate emotion to force a response',
          'Ruminate on what you did wrong',
          'Withhold warmth as punishment'
        ]
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: [
          'State your view once, calmly',
          'Separate tasks: their mind is their task',
          'Ask a genuine question: "What would help?"',
          'Accept the outcome; you did your part',
          'Keep your boundary without withdrawing warmth'
        ]
      }
    ],
    script: '"I see this matters to you. I\'ve shared my perspective. I\'ll respect your process. Let me know if you want to talk more."'
  },
  {
    id: 'stuck',
    label: 'I feel stuck or procrastinating',
    hint: "Can't start, can't decide, going in circles",
    perspectives: [
      {
        thinker: 'taoism',
        text: "Taoism: you're pushing upstream. Wu wei — stop forcing. The way forward reveals itself when you stop thrashing. Do the smallest natural next step, like water finding its path around a stone. Not nothing; the right something."
      },
      {
        thinker: 'nietzsche',
        text: "Nietzsche: stuckness is the comfort of the known. Overcome it by picking the hardest micro-action and doing it. Say 'yes' to the resistance — it is the weight that builds strength. Growth requires friction, not the absence of it."
      },
      {
        thinker: 'adler',
        text: "Adler: you're avoiding a task because you fear evaluation — yours or others'. Separate tasks: the work is your task; the outcome is not. Move anyway, imperfectly. Courage is not the absence of fear; it is action in spite of it."
      },
      {
        thinker: 'camus',
        text: 'Camus: the absurd is wanting certainty before acting, in a universe that offers none. Act anyway. The meaning is not in the result; it is in the acting. Sisyphus is happy because he owns the push, not because the rock stays at the top.'
      },
      {
        thinker: 'stoicism',
        text: 'Stoicism: you are disturbed not by events but by your view of them. The story "I can\'t start" is a judgment, not a fact. Separate the task from the narrative about it, and begin with a two-minute slice.'
      },
      {
        thinker: 'frankl',
        text: 'Frankl: when you cannot change a situation, you are challenged to change yourself. Stuckness often means meaning is missing from the doing. Ask: "What small purpose can I serve by starting?" Meaning pulls where willpower pushes.'
      }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: [
          'Wait for motivation or clarity',
          'Research more, plan perfectly',
          'Self-criticize: "Why am I so lazy?"',
          'Distract with low-effort tasks',
          'Tell yourself you\'ll start "tomorrow"'
        ]
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: [
          'Set a 2-minute timer; do the tiniest step',
          'Accept discomfort as the price of progress',
          'Name the fear: "I\'m afraid of..."',
          'Commit to a bad first draft',
          'Start before you feel ready'
        ]
      }
    ],
    script: '"I\'m feeling stuck. I\'ll do one small thing for two minutes. That\'s enough for now."'
  },
  {
    id: 'pride',
    label: 'My pride / ego got triggered',
    hint: 'Criticism stung, I need to be right, feeling superior or inferior',
    perspectives: [
      {
        thinker: 'stoicism',
        text: 'Epictetus: "It\'s not what happens, but how you receive it." The insult exists only in your judgment. The event is neutral; your ego painted it as an attack. You can refuse the judgment, and the sting loses its power.'
      },
      {
        thinker: 'adler',
        text: "Adler: vertical relationships — superior/inferior — are the trap. Move to horizontal: 'We\'re different, not ranked.' The courage to be disliked is freedom from the scoreboard. You do not need to win to be worthy."
      },
      {
        thinker: 'jung',
        text: "Jung: the trigger is a Shadow door. What you defend so fiercely is what you doubt in yourself. The criticism touched an unlived part. Meet it with curiosity, not armor: 'What part of this is true for me?' Integration begins there."
      },
      {
        thinker: 'spinoza',
        text: 'Spinoza: trace the chain — their words → your interpretation → your affect. Each link has a cause. Understanding the chain dissolves the grip of the emotion. You are not a passive ball; you are the chain becoming conscious of itself.'
      },
      {
        thinker: 'frankl',
        text: 'Frankl: your response to criticism is where your freedom lives. You can let a word define your worth, or you can choose meaning in the moment after it. The space between stimulus and response is yours to occupy.'
      },
      {
        thinker: 'rogers',
        text: 'Rogers: the need to be right often hides a need to be seen. Offer yourself unconditional positive regard first. You are worth hearing even when you are wrong, even when you are criticized. Congruence means being real, not being victorious.'
      }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: [
          'Defend immediately: "Actually..."',
          'Counter-attack their flaw',
          'Replay the scene, crafting comebacks',
          'Withdraw coldly to punish them',
          'Rehearse how they were wrong'
        ]
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: [
          'Pause. Breathe. "That\'s interesting."',
          'Ask: "What part of this is true for me?"',
          'Separate: their view ≠ your worth',
          'Thank them internally for the mirror',
          'Respond later, from calm, not from heat'
        ]
      }
    ],
    script: '"Thank you for sharing that. I\'ll reflect on it." (Then privately: "What did that touch in me?")'
  },
  {
    id: 'checkin',
    label: 'Daily check-in / reset',
    hint: 'End of day, transition, need grounding',
    perspectives: [
      {
        thinker: 'frankl',
        text: "Frankl: before sleep, name one moment that held meaning — not achievement, meaning. A glance, a phrase, a breath you noticed. That is the day\'s true measure. Meaning is found in what you give attention to, not what you check off."
      },
      {
        thinker: 'rogers',
        text: 'Rogers: check congruence — did your outside match your inside? Where did you perform? Where were you real? No judgment — just noticing. Congruence is the practice of being the same person within and without.'
      },
      {
        thinker: 'taoism',
        text: "Taoism: return to the uncarved block. The day\'s doing is done. Now: undo. Let the sediment settle. Tomorrow\'s water will find its own path. Rest is not laziness; it is the renewal of natural flow."
      },
      {
        thinker: 'spinoza',
        text: 'Spinoza: review the chain of affects. Which had adequate causes? Which were confused? Understanding yesterday\'s causes is today\'s freedom. You become active when you see why you felt what you felt.'
      },
      {
        thinker: 'stoicism',
        text: 'Stoicism: review the day without judgment. What did you do well? What could you do better? What was left undone? Then release it. The night is not a tribunal; it is a quiet return to yourself.'
      },
      {
        thinker: 'epicureanism',
        text: 'Epicureanism: end the day with modest, simple pleasures and friendship. Not indulgence — the steady pleasure of a life that needs little. Let go of the anxiety that you should have done more. Enough is enough.'
      }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: [
          'Scroll until sleep',
          'Replay mistakes, plan defenses',
          'Judge the day: "Good/Bad"',
          'Numb with food/alcohol/content',
          'Carry tomorrow\'s worries to bed'
        ]
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: [
          'Name one real moment (Frankl)',
          'Notice incongruence without shame (Rogers)',
          'Exhale the day; don\'t carry it (Taoism)',
          'Trace one reaction to its cause (Spinoza)',
          'Release it — the night is not a tribunal'
        ]
      }
    ],
    script: '"Today I noticed... Tomorrow I\'ll try..."'
  },
  {
    id: 'overthinking',
    label: 'Overthinking / spiraling',
    hint: 'Looping scenarios, catastrophizing, analysis paralysis',
    perspectives: [
      {
        thinker: 'stoicism',
        text: 'Stoicism: you\'re suffering in imagination. The future event hasn\'t happened; your judgment creates the suffering now. Return to the present: what is actually up to you? Premeditatio malorum prepares — rumination tortures.'
      },
      {
        thinker: 'spinoza',
        text: 'Spinoza: the loop is a confused idea — partial, emotional, cut off from causes. Trace one fear to its root. Adequate understanding breaks the circuit. You become active when you see the chain, not when you spin inside it.'
      },
      {
        thinker: 'taoism',
        text: "Taoism: the mind is muddy water. Stop stirring. Let it settle. Clarity comes from stillness, not more thinking. 'Muddy water, let stand, becomes clear.' Do nothing for five minutes; the mud settles on its own."
      },
      {
        thinker: 'camus',
        text: 'Camus: you\'re demanding the script before the scene. There is no script. The only certainty is that you are alive, breathing, able to act. Do one thing. The absurd is lived, not solved by thinking.'
      },
      {
        thinker: 'adler',
        text: "Adler: overthinking is often a task you've made too large. Separate tasks: the decision is yours, but so is the permission to act imperfectly. Movement creates information that thinking cannot. Do the next smallest thing."
      },
      {
        thinker: 'frankl',
        text: 'Frankl: meaning is not found by analyzing your life from a distance. It is found by responding to what life asks of you, right now. Stop asking what your life means; start answering it with one concrete action.'
      }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: [
          'Build more scenarios, "what if" chains',
          'Seek reassurance from others',
          'Try to "solve" the feeling by thinking harder',
          'Avoid the trigger situation entirely',
          'Research endlessly without deciding'
        ]
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: [
          'Write the loop down — externalize it',
          '5-4-3-2-1 sensory grounding',
          'Ask: "What\'s the next right action?"',
          'Set a worry window: 10 min, then move',
          'Do one physical task with full attention'
        ]
      }
    ],
    script: '"I\'m spiraling. I\'ll write it out, breathe, and do one small thing."'
  }
];

export const getSituationById = (id: string): Situation | undefined => {
  return SITUATIONS.find(s => s.id === id);
};