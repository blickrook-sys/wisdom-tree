import type { Situation } from '../types';

export const SITUATIONS: Situation[] = [
  {
    id: 'stubborn',
    label: 'Someone is being stubborn or cold',
    hint: 'They won\'t budge, listen, or warm up',
    perspectives: [
      { thinker: 'adler', text: 'Their stubbornness is their task — their way of protecting significance. You can\'t force their task. Do yours: stay kind, state your boundary, release the outcome.' },
      { thinker: 'rogers', text: 'Defensiveness means they feel unsafe or judged. Drop the agenda. Reflect: "It seems like this really matters to you." Safety opens the door; pressure locks it.' },
      { thinker: 'stoicism', text: 'Their mind is theirs. Your reaction is yours. Practice the dichotomy: their rigidity is not up to you; your calm response is.' },
      { thinker: 'jung', text: 'What you experience as their stubbornness may be your own rejected rigidity projected outward. Ask: "Where am I being inflexible?"' }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: ['Push harder to convince them', 'Take it personally — "They don\'t respect me"', 'Escalate emotion to force a response', 'Ruminate on what you did wrong']
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: ['State your view once, calmly', 'Separate tasks: their mind is their task', 'Ask a genuine question: "What would help?"', 'Accept the outcome; you did your part']
      }
    ],
    script: '"I see this matters to you. I\'ve shared my perspective. I\'ll respect your process. Let me know if you want to talk more."'
  },
  {
    id: 'stuck',
    label: 'I feel stuck or procrastinating',
    hint: 'Can\'t start, can\'t decide, going in circles',
    perspectives: [
      { thinker: 'taoism', text: 'You\'re pushing upstream. Wu wei: stop forcing. The way forward reveals itself when you stop thrashing. Do the smallest natural next step.' },
      { thinker: 'nietzsche', text: 'Stuckness is the comfort of the known. Overcome: pick the hardest micro-action and do it. Say "yes" to the resistance — it\'s the weight that builds strength.' },
      { thinker: 'adler', text: 'You\'re avoiding a task because you fear the evaluation (yours or others\'). Separate tasks: the work is your task. The outcome is not. Move anyway.' },
      { thinker: 'camus', text: 'The absurdity: you want certainty before acting. There is none. Act anyway. The meaning is in the acting, not the result.' }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: ['Wait for motivation or clarity', 'Research more, plan perfectly', 'Self-criticize: "Why am I so lazy?"', 'Distract with low-effort tasks']
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: ['Set a 2-minute timer; do the tiniest step', 'Accept discomfort as the price of progress', 'Name the fear: "I\'m afraid of..."', 'Commit to a bad first draft']
      }
    ],
    script: '"I\'m feeling stuck. I\'ll do one small thing for two minutes. That\'s enough for now."'
  },
  {
    id: 'pride',
    label: 'My pride / ego got triggered',
    hint: 'Criticism stung, I need to be right, feeling superior or inferior',
    perspectives: [
      { thinker: 'stoicism', text: 'The insult exists only in your judgment. Epictetus: "It\'s not what happens, but how you receive it." The event is neutral; your ego painted it.' },
      { thinker: 'adler', text: 'Vertical relationships (superior/inferior) are the trap. Move to horizontal: "We\'re different, not ranked." Courage to be disliked = freedom from the scoreboard.' },
      { thinker: 'jung', text: 'The trigger is a Shadow door. What you defend so fiercely is what you doubt. The criticism touched an unlived part — meet it with curiosity, not armor.' },
      { thinker: 'spinoza', text: 'Trace the chain: their words → your interpretation → your affect. Each link has a cause. Understanding the chain dissolves the grip.' }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: ['Defend immediately: "Actually..."', 'Counter-attack their flaw', 'Replay the scene, crafting comebacks', 'Withdraw coldly to punish them']
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: ['Pause. Breathe. "That\'s interesting."', 'Ask: "What part of this is true for me?"', 'Separate: their view ≠ your worth', 'Thank them (internally) for the mirror']
      }
    ],
    script: '"Thank you for sharing that. I\'ll reflect on it." (Then privately: "What did that touch in me?")'
  },
  {
    id: 'checkin',
    label: 'Daily check-in / reset',
    hint: 'End of day, transition, need grounding',
    perspectives: [
      { thinker: 'frankl', text: 'Before sleep, name one moment that held meaning. Not achievement — meaning. A glance, a phrase, a breath you noticed. That\'s the day\'s true measure.' },
      { thinker: 'rogers', text: 'Check congruence: did your outside match your inside? Where did you perform? Where were you real? No judgment — just noticing is the practice.' },
      { thinker: 'taoism', text: 'Return to the uncarved block. The day\'s doing is done. Now: undo. Let the sediment settle. Tomorrow\'s water will find its own path.' },
      { thinker: 'spinoza', text: 'Review the chain of affects. Which had adequate causes? Which were confused? Understanding yesterday\'s causes is today\'s freedom.' }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: ['Scroll until sleep', 'Replay mistakes, plan defenses', 'Judge the day: "Good/Bad"', 'Numb with food/alcohol/content']
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: ['Name one real moment (Frankl)', 'Notice incongruence without shame (Rogers)', 'Exhale the day; don\'t carry it (Taoism)', 'Trace one reaction to its cause (Spinoza)']
      }
    ],
    script: '"Today I noticed... Tomorrow I\'ll try..."'
  },
  {
    id: 'overthinking',
    label: 'Overthinking / spiraling',
    hint: 'Looping scenarios, catastrophizing, analysis paralysis',
    perspectives: [
      { thinker: 'stoicism', text: 'You\'re suffering in imagination. The future event hasn\'t happened. Your judgment creates the suffering now. Return to the present: what is actually up to you?' },
      { thinker: 'spinoza', text: 'The loop is a confused idea — partial, emotional, cut off from causes. Trace one fear to its root. Adequate understanding breaks the circuit.' },
      { thinker: 'taoism', text: 'The mind is muddy water. Stop stirring. Let it settle. Clarity comes from stillness, not more thinking. "Muddy water, let stand, becomes clear."' },
      { thinker: 'camus', text: 'You\'re demanding the script before the scene. There is no script. The only certainty: you\'re alive, breathing, able to act. Do one thing.' }
    ],
    reflexVsGrounded: [
      {
        side: 'reflex',
        label: 'REFLEX',
        items: ['Build more scenarios, "what if" chains', 'Seek reassurance from others', 'Try to "solve" the feeling by thinking harder', 'Avoid the trigger situation entirely']
      },
      {
        side: 'grounded',
        label: 'GROUNDED',
        items: ['Write the loop down — externalize it', '5-4-3-2-1 sensory grounding', 'Ask: "What\'s the next right action?"', 'Set a worry window: 10 min, then move']
      }
    ],
    script: '"I\'m spiraling. I\'ll write it out, breathe, and do one small thing."'
  }
];

export const getSituationById = (id: string): Situation | undefined => {
  return SITUATIONS.find(s => s.id === id);
};
