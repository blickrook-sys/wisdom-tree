import type { School } from '../types';

const SCHOOL_SEEDS: [
  string, string, string, string, string, string, string, string[], string, string, string[], string
][] = [
  ['stoicism-school','Stoicism','Western','Ancient Greece','meaning','How can we meet events we cannot control?','Train judgment and character; focus effort on choices, not outcomes.',['stoicism'],'Focus on what is yours to choose.','Stoicism means suppressing emotion; it teaches examining judgments and acting with virtue.',[
    'Peace comes from judging events wisely rather than trying to control them.',
    'Sort each situation into "up to me" (choices, attitudes, actions) and "not up to me" (others, outcomes, past).',
    'Feeling is allowed — the work is not being ruled by impulse.'
  ],'Your coworker takes credit for your idea in a meeting. You cannot undo their choice. You can choose how to respond: calmly restate your contribution afterward, then let the rest go.'],
  ['epicureanism','Epicureanism','Western','Hellenistic','ego','What makes a life pleasant and untroubled?','Steady pleasure comes from modest needs, friendship, and freedom from needless fear.',['schopenhauer'],'Choose simple pleasures that leave the mind at rest.','Epicureanism is extravagant indulgence; it favors simple, durable pleasures.',[
    'A good life is steady pleasure — modest needs, friendship, and freedom from needless fear.',
    'It chooses durable, simple pleasures over intense ones that bring later pain.',
    'Chasing luxury often creates more trouble than it is worth.'
  ],'After a long shift you could order expensive takeout and scroll for hours, or cook a simple meal with a friend and sleep well. Epicureanism picks the latter — real rest, not a costly high that leaves you groggy.'],
  ['cynicism','Cynicism','Western','Ancient Greece','ego','What do we need in order to live well?','Live simply and independently, questioning status and convention.',['stoicism'],'Need little; live honestly.','Cynicism is merely being negative; ancient Cynics challenged convention through self-sufficiency.',[
    'Living well needs little: simplicity, independence, and questioning convention.',
    'It lives by self-sufficiency and honesty rather than status, wealth, or others\' approval.',
    'It challenges convention through disciplined self-reliance, not mere negativity.'
  ],'Everyone is buying the new phone. You keep your old one because it still works, and use the saved time for a walk instead — live simply, on your own terms.'],
  ['skepticism','Skepticism (Pyrrhonian & Academic)','Western','Hellenistic','mind','How certain can our beliefs really be?','Test claims carefully and suspend judgment when evidence does not settle them.',['stoicism'],'Look closely; hold certainty lightly.','Skepticism means believing nothing; it asks for proportionate confidence.',[
    'It asks how certain our beliefs really can be, urging care before committing.',
    'It tests claims carefully and suspends judgment when evidence does not settle them.',
    'Confidence should match the evidence — believing nothing is not the point.'
  ],'A headline declares a new study "proves" a miracle food. Instead of sharing it, you check the sample size and who funded it, then wait for more evidence before changing your diet.'],
  ['platonism','Platonism','Western','Ancient Greece','meaning','Is there a deeper reality behind changing appearances?','Reason can seek stable truths beyond what the senses show.',['jung'],'Turn from appearances toward enduring truths.','Platonism rejects ordinary life; it asks how ideals can guide it.',[
    'Behind changing appearances there are stable truths or ideals.',
    'Reason can seek those enduring truths rather than trusting only what the senses show.',
    'It does not reject ordinary life; it asks how ideals can guide everyday choices.'
  ],'Your ideas of "fairness" keep shifting with your mood. Platonism invites you to ask what fairness really means, so your decisions rest on something steadier than today\'s feeling.'],
  ['aristotelianism','Aristotelianism (Peripatetic)','Western','Ancient Greece','connection','What habits help people and communities flourish?','A good life grows through practiced virtues, sound judgment, and friendship.',['stoicism'],'Practice the middle path in real choices.','Virtue is a fixed rulebook; Aristotle stresses context-sensitive judgment.',[
    'It builds character traits through repeated practice — not by following abstract rules.',
    'It builds character through repeated choices — you become generous by practicing generosity, not by following a formula.',
    'It requires practical wisdom — there is no universal answer for every situation.'
  ],'A friend asks for money again. Aristotelianism weighs generosity against enabling, their track record, and your own means — then acts with practical wisdom rather than a blanket rule.'],
  ['sophism','Sophism','Western','Ancient Greece','connection','How do language and persuasion shape public life?','Study how arguments persuade and how claims depend on human viewpoints.',['rogers'],'Ask what a persuasive claim leaves out.','Sophists were simply dishonest; they taught rhetoric amid contested civic values.',[
    'It studies how language and persuasion shape public life and contested values.',
    'It examines how arguments persuade and how claims depend on human viewpoints.',
    'Sophists taught rhetoric amid genuine civic disagreement — they were not simply dishonest.'
  ],'Two politicians describe the same bill as "freedom" and "danger." Sophism pauses to ask which words each side chose, what they leave out, and who benefits from each framing.'],
  ['presocratics','Pre-Socratic Natural Philosophy','Western','6th–5th Century BCE','mind','What basic processes explain the natural world?','Explain nature through patterns and causes rather than only inherited stories.',['spinoza'],'Look for a natural pattern before a supernatural answer.','Early natural philosophy was primitive science; it began systematic inquiry.',[
    'It explained nature through patterns and causes rather than only inherited stories.',
    'It began systematic inquiry — not primitive science in a dismissive sense.',
    'Natural patterns are observable before supernatural stories are assumed.'
  ],'Instead of attributing a storm to angry gods, you notice the pressure drop, the wind direction, and the clouds — looking for a natural pattern before a supernatural answer.'],
  ['taoism-school','Taoism (Daoism)','Eastern','Classical China','ego','How can action follow the grain of life?','Attend to the changing Way and act without needless force.',['taoism'],'Ease force; notice the natural opening.','Taoism means doing nothing; it favors responsive, unforced action.',[
    'Action can follow the grain of life — the changing Way.',
    'It attends to change and acts without needless force, like water finding its path.',
    'Wu wei is responsive, unforced action — not passivity or doing nothing.'
  ],'Your colleague is angry in a meeting. Instead of matching their force, you pause, let the tension settle, then speak calmly — responding to what is actually happening.'],
  ['confucianism','Confucianism','Eastern','Classical China','connection','How do relationships cultivate a humane society?','Practice care, respect, learning, and responsibility in everyday roles.',['adler','rogers'],'Begin with care in the nearest relationship.','Confucianism is blind obedience; it also demands ethical conduct from leaders.',[
    'It asks how relationships cultivate a humane society.',
    'It practices care, respect, learning, and responsibility in everyday roles.',
    'It also demands ethical conduct from leaders — not blind obedience.'
  ],'Your younger sibling keeps interrupting. Rather than demanding respect, you model patience and listen first — care begins in the nearest relationship, not with a lecture.'],
  ['buddhism','Buddhism (Core Philosophy)','Eastern','6th Century BCE','ego','Why does distress arise, and how can it ease?','Notice craving and confusion, then cultivate understanding, care, and attention.',['taoism'],'Notice grasping; meet this moment with care.','Buddhism says life is only suffering; it also offers a path of release.',[
    'Distress arises from craving and confusion.',
    'It cultivates understanding, care, and attention to ease distress.',
    'It offers a path of release — life is not only suffering.'
  ],'You are stuck in traffic, irritation rising. Buddhism notices the craving ("this should not be happening") and returns to the breath — the moment is still here, even if the traffic is not.'],
  ['zen','Zen (Chan)','Eastern','6th Century CE','mind','What can direct attention reveal before concepts take over?','Use meditation and ordinary activity to meet experience directly.',['taoism'],'Attend fully to one ordinary act.','Zen rejects all thought; it uses practice to loosen automatic thinking.',[
    'Direct attention can reveal what concepts cover over.',
    'It uses meditation and ordinary activity to meet experience directly.',
    'It uses practice to loosen automatic thinking — it does not reject all thought.'
  ],'Washing dinner plates, you notice the water, the soap, each plate — fully present for one ordinary act instead of rehearsing tomorrow\'s conversation.'],
  ['vedanta','Hindu Philosophy (Vedanta & Dharma)','Eastern','Ancient India','meaning','What is the self, and how should duty shape action?','Explore self, reality, and responsible action through varied Indian traditions.',['taoism'],'Do the next duty without clinging to reward.','Hindu thought is one uniform doctrine; its schools offer diverse answers.',[
    'It asks what the self is and how duty should shape action.',
    'It explores self, reality, and responsible action through varied Indian traditions.',
    'Its schools offer diverse answers — Hindu thought is not one uniform doctrine.'
  ],'You feel torn between helping a friend and finishing work. Vedanta pauses to ask what duty each role calls for, rather than treating one answer as right for everyone.'],
  ['jainism','Jainism','Eastern','6th Century BCE','connection','How can harm to living beings be reduced?','Practice non-harm, restraint, and humility about limited viewpoints.',['rogers'],'Choose the least harmful helpful action.','Non-harm means passivity; it calls for careful, disciplined conduct.',[
    'It asks how harm to living beings can be reduced.',
    'It practices non-harm, restraint, and humility about limited viewpoints.',
    'Non-harm calls for careful, disciplined conduct — not passivity.'
  ],'Before replying to a heated message, you pause and ask whether your words will add harm — then choose a response that is firm but not cruel.'],
  ['legalism','Legalism (Han Feizi)','Eastern','3rd Century BCE','connection','How can a state maintain order reliably?','Use clear laws and institutions rather than relying only on personal virtue.',['stoicism'],'Make expectations clear and consistent.','Legalism is just cruelty; its central concern is reliable public order.',[
    'It asks how a state can maintain order reliably.',
    'It uses clear laws and institutions rather than relying only on personal virtue.',
    'Its central concern is reliable public order — not just cruelty.'
  ],'A team keeps missing deadlines because expectations are unclear. Legalism writes the rules down, applies them evenly, and stops depending on everyone\'s good intentions.'],
  ['mohism','Mohism','Eastern','5th Century BCE','connection','How should public decisions benefit people?','Judge policies by broad care, practical benefit, and opposition to aggression.',['rogers'],'Ask who benefits and who bears the cost.','Equal care means ignoring relationships; Mohism argues against favoritism in public policy.',[
    'It asks how public decisions should benefit people.',
    'It judges policies by broad care, practical benefit, and opposition to aggression.',
    'It argues against favoritism in public policy — equal care does not mean ignoring relationships.'
  ],'Two neighbors need the same community grant. Mohism looks at who is most affected and which project helps more people, not who is better connected.'],
  ['shinto','Shinto','Eastern','Ancient Japan','connection','How can people live respectfully with place and community?','Ritual, gratitude, and care for place connect people with kami and community.',['taoism'],'Pause to thank the place sustaining you.','Shinto is a single systematic creed; it is diverse and practice-centered.',[
    'It practices ritual, gratitude, and care for place — connecting people with kami and community.',
    'It is diverse and practice-centered — Shinto is not a single systematic creed.',
    'Care for place shows up in everyday rituals and gratitude toward what sustains you.'
  ],'Before entering a friend\'s garden, you pause to notice the plants and thank them silently — care for place as part of respecting the people who tend it.'],
  ['scholasticism','Scholasticism','Western','Medieval','mind','Can careful argument clarify faith and reason?','Use structured debate and logic to examine difficult questions.',['spinoza'],'State the strongest version of the other view first.','Scholasticism was rote dogma; debate and reasoning were central methods.',[
    'It asks whether careful argument can clarify faith and reason.',
    'It uses structured debate and logic to examine difficult questions.',
    'Debate and reasoning were central methods — it was not rote dogma.'
  ],'Two friends disagree about a belief. Instead of repeating slogans, scholasticism states each side\'s strongest case first, then examines where they meet or part.'],
  ['rationalism','Rationalism','Western','17th Century','mind','What can reason establish beyond sensory experience?','Reason and coherent principles can provide important knowledge.',['spinoza'],'Check whether your assumptions fit together.','Rationalists ignore experience; they emphasize reason as a source of knowledge.',[
    'Reason can establish truths that go beyond what the senses show.',
    'It checks whether assumptions fit together — using reason as one source, not the only one.',
    'They emphasize reason as a source of knowledge — rationalists do not ignore experience.'
  ],'Before buying a gadget because everyone raves about it, you check whether the claims actually fit together logically — reason as one source, not the only one.'],
  ['empiricism','Empiricism','Western','17th–18th Century','mind','What does experience justify us in believing?','Build knowledge from observation and experience, while checking limits.',['rogers'],'Separate what you observed from what you inferred.','Empiricism says senses never mislead; it asks evidence to test claims.',[
    'It builds knowledge from observation and experience, while checking limits.',
    'It asks evidence to test claims — empiricism does not say senses never mislead.',
    'Observation is theory-laden — what you notice depends on what you are looking for.'
  ],'A supplement promises energy. Empiricism tries it for a week, tracks how you actually feel, and weighs that against the marketing — evidence over anecdote.'],
  ['idealism','Idealism','Western','18th–19th Century','mind','How does mind shape what we can know as real?','Mind, ideas, or experience play a fundamental role in understanding reality.',['jung'],'Notice how your standpoint shapes what seems obvious.','Idealism means wishful thinking; it is a philosophical view about mind and reality.',[
    'It asks how consciousness shapes what we can know as real — not wishful thinking.',
    'Two people can perceive the same situation completely differently — standpoint shapes what seems obvious.',
    'It is a philosophical view about mind and reality — not wishful thinking.'
  ],'Two people walk through the same park and describe different worlds — one notices threats, the other beauty. Idealism asks how your mind shapes what seems obvious.'],
  ['materialism','Materialism','Western','Ancient–Modern','mind','Can reality be explained through physical processes?','Treat physical reality as fundamental and seek natural explanations.',['spinoza'],'Look for the material conditions behind a belief.','Materialism means consumerism; philosophically it concerns what exists.',[
    'Physical reality is fundamental and natural explanations are sought.',
    'Philosophically it concerns what exists — materialism does not mean consumerism.',
    'It can reduce everything to the physical — meaning and consciousness may not be fully explained by matter alone.'
  ],'When you feel low, materialism looks at sleep, food, and sunlight — bodily conditions — before assuming the cause is purely spiritual or purely moral.'],
  ['dualism','Dualism','Western','17th Century','mind','Are mind and body fundamentally different kinds of thing?','Hold that mental experience and physical reality are distinct in some basic way.',['jung'],'Describe both the bodily and felt sides of an experience.','Dualism denies mind-body interaction; versions differ on their relation.',[
    'It asks whether mind and body are fundamentally different kinds of things — not just one system.',
    'Versions differ on how mind and body relate — dualism does not deny interaction.',
    'It struggles to explain how two fundamentally different things affect each other.'
  ],'After a restless night, your thoughts turn dark. Dualism notices both sides: the tired body and the anxious mind — connected but distinct.'],
  ['pantheism','Pantheism','Cross-Cultural','Early Modern','meaning','Is the sacred identical with nature or the whole?','See divinity and nature as one reality rather than separate realms.',['spinoza'],'Treat the living world as worthy of reverence.','Pantheism means many gods; it identifies the divine with the whole.',[
    'It sees divinity and nature as one reality rather than separate realms.',
    'It identifies the divine with the whole — pantheism does not mean many gods.',
    'If everything is divine, the concept of "divine" may lose its meaning.'
  ],'Standing among old trees, you feel reverence without needing a separate heaven — pantheism treats the living world itself as worthy of awe.'],
  ['deism','Deism','Western','17th–18th Century','meaning','Can reason support belief in a creator without revelation?','Use reason to infer a creator while limiting reliance on revealed doctrine.',['spinoza'],'Distinguish what reason supports from what tradition claims.','Deism is atheism; it generally affirms a creator known through reason.',[
    'It uses reason to infer a creator while limiting reliance on revealed doctrine.',
    'It generally affirms a creator known through reason — deism is not atheism.',
    'A creator known only through reason can feel distant — prayer loses its purpose if God does not intervene.'
  ],'Looking at the orderly cosmos, deism wonders whether a designer set things in motion — then leaves the day-to-day to natural laws rather than prayer or dogma.'],
  ['humanism','Humanism','Cross-Cultural','Renaissance–Modern','meaning','How can human dignity and capability guide life?','Center human learning, dignity, and responsibility in shaping a better life.',['rogers','adler'],'Use your abilities to make one helpful contribution.','Humanism means humans are perfect; it emphasizes dignity and responsibility.',[
    'It centers human learning, dignity, and responsibility in shaping a better life.',
    'It emphasizes dignity and responsibility — humanism does not claim humans are perfect.',
    'It can overestimate human goodness — people are capable of cruelty as well as kindness.'
  ],'A colleague makes an error. Humanism responds with patience and a focus on what they can learn, trusting human capacity to improve rather than judging their worth.'],
  ['romanticism','Romanticism','Western','Late 18th–19th Century','meaning','What can feeling, imagination, and nature reveal?','Value imagination, emotion, and nature alongside or against strict rationalism.',['nietzsche'],'Spend a minute noticing what moves you before analyzing it.','Romanticism rejects reason entirely; it resists reason as the only guide.',[
    'It values imagination, emotion, and nature alongside or against strict rationalism.',
    'It resists reason as the only guide — romanticism does not reject reason entirely.',
    'Unchecked emotion can lead to poor decisions and rejection of necessary constraints.'
  ],'Before analyzing a sunset for its physics, you simply stand and let it move you — romanticism gives feeling its own place before reason takes over.'],
  ['existentialism','Existentialism','Western','19th–20th Century','meaning','How do we live responsibly without a preset life script?','People shape meaning through choices made under real limits.',['camus','nietzsche','frankl'],'Choose one action that expresses a value today.','Existentialism is bleak; many versions emphasize freedom and responsibility.',[
    'Meaning is not discovered ready-made; it is built through the choices you actually make.',
    'You choose within real limits, not from a blank slate.',
    'Many versions emphasize freedom and responsibility — existentialism is not bleak by default.'
  ],'No career path feels pre-written. You make one choice today that expresses what matters to you, and meaning grows from acting instead of waiting to discover a script.'],
  ['nihilism','Nihilism','Western','19th Century','meaning','What if inherited meaning or values have no secure foundation?','Question whether objective meaning or values exist, without prescribing despair.',['nietzsche','camus'],'Name one value you choose rather than inherit.','Nihilism necessarily means apathy; it is a family of challenges to foundations.',[
    'It questions whether objective meaning or values exist, without prescribing despair.',
    'It is a family of challenges to foundations — nihilism does not necessarily mean apathy.',
    'If nothing has objective foundation, it is easy to conclude that nothing matters and stop acting.'
  ],'A tradition you were taught now feels empty. Nihilism names that honestly — then you decide which values you choose rather than inherit, one at a time.'],
  ['absurdism','Absurdism','Western','20th Century','meaning','How can we live when meaning-seeking meets silence?','Acknowledge the mismatch and keep living without pretending it is solved.',['camus'],'Do one ordinary task with full attention, without demanding a grand answer.','Absurdism says nothing matters; it can affirm lucid, vivid living.',[
    'It acknowledges the mismatch between meaning-seeking and silence.',
    'It keeps living without pretending the mismatch is solved.',
    'It can affirm lucid, vivid living — absurdism does not say nothing matters.'
  ],'You do the dishes with full attention, not because clean dishes will save the world, but because the task itself is worth doing — no grand answer required.'],
  ['phenomenology','Phenomenology','Western','20th Century','mind','How does experience appear from the first-person point of view?','Describe lived experience carefully before explaining it away.',['jung','rogers'],'Describe what you notice before naming its cause.','Phenomenology is mere introspection; it is a disciplined study of experience.',[
    'It describes lived experience carefully before explaining it away.',
    'It is a disciplined study of experience — not mere introspection.',
    'Pure description is impossible — you are always already interpreting.'
  ],'Before deciding why you feel anxious, you simply notice: a tight chest, racing thoughts, a memory surfacing. Phenomenology describes first, explains second.'],
  ['pragmatism','Pragmatism','Western','Late 19th–20th Century','mind','What difference does an idea make in practice?','Test ideas by their consequences and revise them when experience disagrees.',['rogers','adler'],'Try the smallest test of a belief and observe the result.','Pragmatism means short-term convenience; it asks what inquiry shows over time.',[
    'It tests ideas by their consequences and revises them when experience disagrees.',
    'It asks what inquiry shows over time — pragmatism does not mean short-term convenience.',
    'If "working" is all that matters, you can lose sight of whether something is actually true or just useful.'
  ],'You believe "planning prevents stress." Pragmatism tries a loose plan for one week, observes whether stress actually drops, and keeps or drops the habit based on what happens.'],
  ['utilitarianism','Utilitarianism','Western','18th–19th Century','connection','Which choice is likely to reduce harm and improve wellbeing?','Compare likely outcomes for everyone affected, including distant people.',['rogers'],'List who is affected before choosing.','Utilitarianism permits any cruelty; serious versions count everyone\'s welfare.',[
    'It compares likely outcomes for everyone affected, including distant people.',
    'Serious versions count everyone\'s welfare — utilitarianism does not permit any cruelty.',
    'Without strong rights or protections, the minority can be sacrificed for the greater good.'
  ],'Two projects need your time. Utilitarianism lists who is affected by each and picks the one likely to help more people, not just the loudest requester.'],
  ['deontology','Deontology (Kantian Ethics)','Western','18th Century','connection','What duties must we respect regardless of outcome?','Judge actions by duties and respect for people, not outcomes alone.',['stoicism'],'Ask whether your rule respects everyone as a person.','Deontology ignores consequences completely; it gives duties priority.',[
    'It judges actions by duties and respect for people, not outcomes alone.',
    'It gives duties priority — deontology does not ignore consequences completely.',
    'When two duties pull in different directions, deontology offers no clear way to resolve the conflict.'
  ],'A friend confides a secret. Deontology respects the duty of confidentiality even when sharing it might seem useful — the person\'s dignity comes first.'],
  ['virtue-ethics','Virtue Ethics','Western','Ancient Greece','connection','What kind of person should I become?','Build character traits that support wise, flourishing human lives.',['stoicism','aristotelianism'],'Practice one virtue in a small choice today.','Virtue ethics is vague; it develops judgment and habits, not only rules.',[
    'It builds character traits that support wise, flourishing human lives.',
    'It develops judgment and habits, not only rules — virtue ethics is not vague.',
    'It does not give clear answers for specific situations — you need practical wisdom here and now.'
  ],'Rather than asking "what does the rule say?" you ask "what would a kind, honest person do here?" — and practice that trait in small choices.'],
  ['transcendentalism','Transcendentalism','Western','19th Century','meaning','What can conscience and nature teach beyond convention?','Trust reflective conscience and nature while questioning conformity.',['nietzsche'],'Take a quiet minute outdoors without a device.','Transcendentalism is simple individualism; it also shaped social reform.',[
    'It trusts reflective conscience and nature while questioning conformity.',
    'It also shaped social reform — transcendentalism is not simple individualism.',
    'Trusting your own conscience can become an excuse to ignore social responsibility.'
  ],'You step outside for a quiet minute without a phone, letting your own conscience speak before you adopt the crowd\'s opinion.'],
  ['determinism','Determinism','Western','Ancient–Contemporary','mind','Are events fixed by prior causes and conditions?','Every event follows from prior conditions, though implications for choice are debated.',['spinoza'],'Trace the conditions that shaped one reaction.','Determinism says effort is pointless; understanding causes can guide change.',[
    'It holds that every event traces back to prior causes — though what that means for choice is still debated.',
    'If everything is caused, it is easy to conclude that your choices do not matter — even though they are part of the chain.',
    'Poor sleep, tone, stress history — trace the chain so you can shift it next time.'
  ],'You snap at someone. Determinism traces the causes — poor sleep, their tone, your stress history — so next time you can shift the chain rather than only blame yourself.'],
  ['fatalism','Fatalism','Cross-Cultural','Ancient–Contemporary','meaning','Are some outcomes unavoidable whatever we do?','Some outcomes may be fixed, a claim distinct from causal determinism.',['stoicism'],'Separate what you can influence from what you cannot.','Fatalism and determinism are identical; they make different claims about action and causation.',[
    'Some outcomes may be unavoidable whatever we do.',
    'It makes different claims about action and causation — fatalism is not identical to determinism.',
    'If some outcomes are fixed, it is easy to stop trying altogether — even where effort could help.'
  ],'A job rejection feels final. Fatalism separates what you can influence (your next application) from what you cannot (their decision) — and acts where you can.'],
  ['pessimism','Pessimism','Western','19th Century','ego','Should we expect suffering to outweigh satisfaction?','Give suffering and limits serious weight rather than assuming progress.',['schopenhauer'],'Name a difficulty clearly, then one available response.','Pessimism is just low mood; it can be a considered view of life.',[
    'It gives suffering and limits serious weight rather than assuming progress.',
    'It can be a considered view of life — pessimism is not just low mood.',
    'Expecting the worst can make you give up before trying, or miss opportunities for joy.'
  ],'Before a big event, pessimism names the likely difficulties so you can prepare — not to dread the day, but to meet it with clear eyes.'],
  ['positivism','Positivism','Western','19th Century','mind','What claims can observation and scientific method support?','Favor publicly testable evidence and scientific explanation.',['spinoza'],'Ask what observation could count against a claim.','Positivism proves only science matters; its scope and versions are debated.',[
    'It favors publicly testable evidence and scientific explanation.',
    'Its scope and versions are debated — positivism does not prove only science matters.',
    'Values, meaning, and beauty may be real without being scientifically measurable.'
  ],'A friend swears by a crystal for anxiety. Positivism asks what observation could count against the claim — and looks for evidence you could test, not just testimonials.'],
  ['structuralism','Structuralism','Western','20th Century','mind','What hidden systems shape meaning and behavior?','Study the relations and systems that make individual meanings possible.',['jung'],'Look for the pattern or rule behind repeated examples.','Structuralism denies individual agency entirely; it emphasizes shaping systems.',[
    'It studies the relations and systems that make individual meanings possible.',
    'It emphasizes shaping systems — structuralism does not deny individual agency entirely.',
    'Systems shape us, but they do not fully determine what we think or do.'
  ],'You keep repeating the same argument with your partner. Structuralism looks at the pattern behind the examples — the roles, triggers, and rules — not just who said what.'],
  ['postmodernism','Postmodernism','Western','Late 20th Century','mind','Who shapes the stories treated as universal truth?','Question universal claims and examine how language and power frame knowledge.',['nietzsche','jung'],'Ask whose viewpoint a supposedly neutral story centers.','Postmodernism says truth is impossible; it scrutinizes claims and their framing.',[
    'It questions universal claims and examines how language and power frame knowledge.',
    'It scrutinizes claims and their framing — postmodernism does not say truth is impossible.',
    'If every claim is framed by power, it is hard to know what to trust or act on at all.'
  ],'A "neutral" news headline centers one group\'s experience. Postmodernism asks whose viewpoint the story assumes and whose is missing.'],
  ['critical-theory','Critical Theory','Western','20th Century–Contemporary','connection','How do institutions reproduce domination, and how might they change?','Analyze power and institutions to support human emancipation.',['adler','rogers'],'Notice who has power to set a rule and who it burdens.','Critical theory is only criticism; it connects analysis with possible change.',[
    'It analyzes power and institutions to support human emancipation.',
    'It connects analysis with possible change — critical theory is not only criticism.',
    'Critique can become an end in itself — analyzing power is necessary, but so is building alternatives.'
  ],'A workplace policy seems fair on paper. Critical theory asks who has power to set the rule and who it quietly burdens — then imagines a change.'],
  ['philosophical-feminism','Feminism (Philosophical)','Cross-Cultural','19th Century–Contemporary','connection','How do gender and power shape knowledge and justice?','Examine gendered power and expand equal dignity, freedom, and voice.',['rogers','adler'],'Notice whose experience is missing from a decision.','Feminism claims women are always right; it critiques unequal structures and assumptions.',[
    'It examines gendered power and expands equal dignity, freedom, and voice.',
    'It critiques unequal structures and assumptions — it does not claim women are always right.',
    'Treating all women as having the same experience ignores differences of race, class, and culture.'
  ],'In a meeting, one person\'s idea is ignored until someone else repeats it. Feminism notices whose experience is missing and makes space for it.'],
  ['anarchism','Anarchism','Cross-Cultural','19th Century–Contemporary','connection','Can people coordinate without coercive hierarchy?','Question state and imposed authority while exploring voluntary cooperation.',['adler'],'Try one decision by consent rather than command.','Anarchism means chaos; many strands propose organized mutual aid.',[
    'It questions state and imposed authority while exploring voluntary cooperation.',
    'Many strands propose organized mutual aid — anarchism does not mean chaos.',
    'Consensus works well for small groups but scales poorly to large, complex decisions.'
  ],'Instead of issuing a command, you propose a decision by consent — everyone affected agrees before moving. One small act of coordination without coercion.'],
  ['communitarianism','Communitarianism','Cross-Cultural','20th Century','connection','How do communities shape duties and a good life?','Treat shared practices and relationships as important to identity and justice.',['adler','rogers'],'Ask which shared practice helps people belong.','Communitarianism erases individuals; the debate is about balancing person and community.',[
    'It treats shared practices and relationships as important to identity and justice.',
    'The debate is about balancing person and community — it does not erase individuals.',
    'Community can pressure conformity — belonging is valuable, but communities can also exclude or demand too much.'
  ],'You join a neighborhood clean-up not because you must, but because the shared practice helps people belong — community shapes your duties, not the other way around.']
];

const schoolGlossaryTerms: Record<string, string[]> = {
  'stoicism-school': ['dichotomy of control', 'indifferent', 'logos'],
  epicureanism: [],
  cynicism: [],
  skepticism: ['epoché'],
  platonism: ['eudaimonia', 'logos'],
  aristotelianism: ['eudaimonia', 'virtue', 'dialectic'],
  sophism: ['rhetoric'],
  presocratics: ['logos'],
  'taoism-school': ['Tao', 'wu wei'],
  confucianism: ['dharma'],
  buddhism: ['anatta', 'karma', 'dharma'],
  zen: ['wu wei', 'Tao'],
  vedanta: ['dharma', 'karma'],
  jainism: ['anatta', 'karma', 'dharma'],
  legalism: [],
  mohism: [],
  shinto: [],
  scholasticism: ['dialectic', 'logos'],
  rationalism: ['epistemology', 'ontology'],
  empiricism: ['epistemology'],
  idealism: ['ontology', 'epistemology'],
  materialism: ['ontology'],
  dualism: ['ontology'],
  pantheism: ['substance'],
  deism: [],
  humanism: ['eudaimonia'],
  romanticism: [],
  existentialism: ['absurdism', 'nihilism'],
  nihilism: ['nihilism'],
  absurdism: ['absurdism', 'absurd'],
  phenomenology: ['phenomenology'],
  pragmatism: [],
  utilitarianism: ['utilitarianism'],
  deontology: ['deontology'],
  'virtue-ethics': ['eudaimonia', 'virtue'],
  transcendentalism: [],
  determinism: ['determinism'],
  fatalism: ['fatalism'],
  pessimism: [],
  positivism: ['positivism'],
  structuralism: ['structuralism'],
  postmodernism: ['postmodernism'],
  'critical-theory': [],
  'philosophical-feminism': [],
  anarchism: [],
  communitarianism: [],
};

export const SCHOOLS: School[] = SCHOOL_SEEDS.map(([id, name, tradition, era, branch, coreQuestion, concept, keyThinkers, quote, commonMisconception, plainTerms, example]) => ({
  id,
  kind: 'school',
  name,
  glossaryTerms: schoolGlossaryTerms[id],
  shortLabel: name.replace(/\s*\(.*/, '').split(' ').slice(0, 2).join(' '),
  tradition,
  era,
  branch: branch as 'meaning' | 'ego' | 'connection' | 'mind',
  coreQuestion,
  concept,
  keyThinkers,
  quote,
  commonMisconception,
  opposes: 'A one-size-fits-all answer that ignores the conditions and people involved.',
  practice: 'For one minute, apply this maxim to a real choice: "' + quote + '" Name one small next step.',
  anchor: (() => {
      const first = concept.split('. ')[0].split('.')[0].trim();
      return first.length > 60 ? first.slice(0, 60).replace(/\s+\S*$/, '').trim() : first;
    })(),
  connections: [
    ...keyThinkers.map(target => ({ type: 'pairs' as const, target, label: 'Related thinker: ' + (target) })),
    { type: 'contrasts' as const, target: 'stoicism', label: 'Compare with Stoicism' }
  ],
  compare: {
    suffering: concept,
    desire: branch === 'ego' ? 'Check whether wanting more adds distress; practise enoughness.' : branch === 'meaning' ? 'Choose a direction without demanding a guaranteed outcome.' : branch === 'connection' ? 'Balance your aim with its effects on other people.' : 'Test the belief driving the desire against reasons and experience.',
    people: branch === 'ego' ? 'Meet others without trying to control every response; keep a clear boundary.' : branch === 'meaning' ? 'Respond with honesty while accepting uncertainty and limits.' : branch === 'connection' ? 'Use care, fairness, and context to decide how to respond.' : 'Ask what assumptions, evidence, and causes shape each side.'
  },
  type: 'philosophers',
  plainTerms,
  example
}));

export const getSchoolById = (id: string): School | undefined => {
  return SCHOOLS.find(s => s.id === id);
};

export const getSchoolsByBranch = (branch: 'meaning' | 'ego' | 'connection' | 'mind'): School[] => {
  return SCHOOLS.filter(s => s.branch === branch);
};

export const getSchoolsByTradition = (tradition: string): School[] => {
  return SCHOOLS.filter(s => s.tradition === tradition);
};

export const getAllEntries = () => {
  return SCHOOLS;
};