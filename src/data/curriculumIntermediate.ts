import { Concept } from '../types';

export const INTERMEDIATE_CONCEPTS: Concept[] = [
  {
    id: 'repeated-games',
    slug: 'repeated-games',
    title: 'Repeated Games',
    level: 'intermediate',
    tagline: 'How the "shadow of the future" transforms one-shot betrayal into lasting cooperation.',
    readingMinutes: 6,
    eli5:
      'If you buy a toy from a stranger you’ll never see again, they might sell you a broken one. But your neighborhood shopkeeper sees you every single week! Because they want you to come back tomorrow, they treat you honestly today.',
    simpleExplanation:
      'When players meet only once, cheating often pays. When they expect to interact again and again—with no known final date—everything changes. Today’s betrayal triggers tomorrow’s retaliation. If players value future interactions enough (a high "discount factor" δ), mutual cooperation becomes self-enforcing.',
    detailedExplanation:
      'Robert Aumann (Nobel Prize, 2005) formalized infinitely repeated games and the Folk Theorem: whenever the discount factor δ ∈ (0, 1) exceeds a critical threshold—for standard Prisoner’s Dilemma (5,3,1,0), δ ≥ (T−R)/(T−P) = (5−3)/(5−1) = 0.5—strategies like Grim Trigger or Tit-for-Tat sustain perpetual cooperation as a Subgame Perfect Equilibrium. Paradoxically, if the exact final round is known with certainty, backward induction unravels cooperation in pure theory—though uncertainty about when the relationship ends restores it.',
    mathFormula: 'Cooperation holds if  δ ≥ (T − R) / (T − P)',
    assumptions: [
      'Players observe past actions and interact repeatedly with an indefinite horizon.',
      'Future payoffs matter sufficiently (high discount factor δ).',
    ],
    limitations:
      'If monitoring is noisy (you can’t tell whether a partner cheated or had bad luck), rigid punishment strategies can trigger accidental endless feuds.',
    realWorldApps: [
      'Long-term B2B supplier partnerships and neighborhood retail trust',
      'OPEC oil quota discipline and airline fare stability',
      'WWI trench warfare "Live and Let Live" tacit truces',
    ],
    simulatorId: 'prisoners-dilemma',
    quiz: {
      question: 'What happens to cooperation in a repeated Prisoner’s Dilemma when players stop caring about future rounds (δ approaches 0)?',
      options: [
        'Cooperation becomes even stronger',
        'Cooperation collapses back to mutual defection because future retaliation no longer deters today’s cheating',
        'Players switch to mixed strategies',
      ],
      correctIndex: 1,
      explanation:
        'Without a strong "shadow of the future," short-term temptation outweighs long-term punishment, collapsing repeated play into a one-shot dilemma.',
    },
    relatedSlugs: ['tit-for-tat', 'prisoners-dilemma', 'reputation-and-trust'],
    referenceIds: ['nobel-2005', 'axelrod-1984', 'mit-14-126'],
  },
  {
    id: 'tit-for-tat',
    slug: 'tit-for-tat',
    title: 'Tit-for-Tat',
    level: 'intermediate',
    tagline: 'Four simple words that won history’s most famous strategy tournament: Nice, Provocable, Forgiving, Clear.',
    readingMinutes: 5,
    eli5:
      'Tit-for-Tat is the simplest friendship rule in the world: "I’ll be nice to you first. After that, I’ll do whatever you just did to me!" If you’re nice, we stay friends forever. If you’re mean, I’ll push back once—and if you say sorry and act nice again, I’ll immediately forgive you.',
    simpleExplanation:
      'In 1980, political scientist Robert Axelrod invited game theorists worldwide to submit computer programs to compete in a round-robin Iterated Prisoner’s Dilemma tournament. The shortest program of all—Anatol Rapoport’s 4-line "Tit-for-Tat" (cooperate on round 1, then mirror the opponent’s previous move)—defeated every complex, deceptive, and aggressive algorithm.',
    detailedExplanation:
      'Axelrod identified four properties behind Tit-for-Tat’s triumph: (1) Nice—never defects first, unlocking mutual cooperation with other nice strategies; (2) Retaliatory—immediately punishes defection so exploiters cannot take advantage; (3) Forgiving—returns to cooperation the instant the rival does, preventing permanent vendettas; and (4) Clear—easy for opponents to recognize and adapt to. In noisy environments where mistakes happen, "Generous Tit-for-Tat" (forgiving occasional defections) performs even better.',
    assumptions: [
      'Interactions are repeated and moves are visible to both players.',
    ],
    limitations:
      'Against a noisy or accidental mistake, strict Tit-for-Tat can get locked in an alternating C-D / D-C echo cycle unless occasional forgiveness is added.',
    realWorldApps: [
      'Reciprocal trade tariff policies and diplomatic deterrence',
      'Competitive pricing match guarantees between rival retailers',
      'Building trust in workplace collaborations and team norms',
    ],
    simulatorId: 'prisoners-dilemma',
    quiz: {
      question: 'Which four traits explained Tit-for-Tat’s victory in Robert Axelrod’s tournaments?',
      options: [
        'Aggressive, Secretive, Unforgiving, Complex',
        'Nice, Retaliatory, Forgiving, Clear',
        'Random, Passive, Silent, Risk-seeking',
      ],
      correctIndex: 1,
      explanation:
        'Being nice invites cooperation, retaliation deters exploitation, forgiveness restores peace, and clarity teaches rivals how to succeed with you.',
    },
    relatedSlugs: ['repeated-games', 'prisoners-dilemma', 'reputation-and-trust'],
    referenceIds: ['axelrod-1984', 'nobel-2005'],
  },
  {
    id: 'mixed-strategies',
    slug: 'mixed-strategies',
    title: 'Mixed Strategies',
    level: 'intermediate',
    tagline: 'Why calculated unpredictability is a mathematical weapon—and how indifference sets the exact odds.',
    readingMinutes: 6,
    eli5:
      'If a cricket bowler bowls a yorker every single ball, the batter will just step back and smack it for six! So the bowler mixes yorkers, slower balls, and bouncers like rolling a secret weighted die. Even the bowler doesn’t let a pattern form.',
    simpleExplanation:
      'A mixed strategy means intentionally randomizing among your options using specific probabilities. Here is the most surprising twist in Game Theory: your optimal mixing percentages aren’t chosen to make YOUR payoffs equal—they are chosen to make your OPPONENT indifferent between their choices, removing any incentive for them to exploit you.',
    detailedExplanation:
      'In a 2×2 game with no pure Nash equilibrium (or an interior equilibrium), Player A chooses probability p for Strategy 1 so that Player B’s expected payoff from Column 1 equals Column 2: p·b₁₁ + (1−p)·b₂₁ = p·b₁₂ + (1−p)·b₂₂. Consequently, if you improve your skill at one shot (say, your forehand in tennis), you may actually hit it LESS often in equilibrium—because the opponent shifts defense toward it to restore indifference!',
    mathFormula: 'p* = (b₂₂ − b₂₁) / (b₁₁ − b₂₁ − b₁₂ + b₂₂)',
    assumptions: [
      'Players can independently randomize without leaking tells before the opponent acts.',
    ],
    limitations:
      'Humans are notoriously poor random-number generators (we avoid streaks like three Heads in a row), which sharp opponents exploit.',
    realWorldApps: [
      'Football penalty kicks (Palacios-Huerta, 2003) and tennis first-serve placement',
      'Cricket death-overs bowling variations (yorker vs. slower ball vs. bouncer)',
      'Randomized tax audits, airport security screening, and poker bluffing frequencies',
    ],
    simulatorId: 'cricket-strategy',
    quiz: {
      question: 'In a Mixed Strategy Nash Equilibrium, what determines your optimal randomization probabilities?',
      options: [
        'Making your own payoffs identical across moves',
        'Choosing probabilities that make your opponent indifferent among their pure strategies',
        'Always mixing 50/50 regardless of payoffs',
      ],
      correctIndex: 1,
      explanation:
        'By keeping your opponent indifferent, you strip away any profitable counter-strategy they could use to exploit you.',
    },
    relatedSlugs: ['matching-pennies', 'nash-equilibrium', 'zero-sum-vs-non-zero-sum'],
    referenceIds: ['palacios-huerta-2003', 'nobel-1994', 'yale-econ-159'],
  },
  {
    id: 'sequential-games',
    slug: 'sequential-games',
    title: 'Sequential Games',
    level: 'intermediate',
    tagline: 'When timing is everything: first-mover advantages, second-mover advantages, and turn-by-turn strategy.',
    readingMinutes: 5,
    eli5:
      'In Rock-Paper-Scissors, you both show hands at the exact same time. Imagine how unfair it would be if you went first and your friend got to SEE your hand before choosing! In sequential games, the order of moves changes who holds the power.',
    simpleExplanation:
      'Many real-world interactions happen one step at a time: a startup enters a market, then the incumbent responds; an employer makes an offer, then you counter; a cricket captain sets a field, then the batter reacts. Sometimes moving first is a superpower (locking in prime real estate or setting a standard); other times moving second wins (observing a rival’s mistake before committing).',
    detailedExplanation:
      'Sequential games introduce dynamic timing and observability. Moving first creates commitment power (Stackelberg leadership in oligopolies, where the leader commits to high output and forces the follower to accommodate). Moving second creates informational advantage (observing market demand or a rival’s play before acting).',
    assumptions: [
      'Later movers can observe (fully or partially) the earlier moves taken.',
    ],
    limitations:
      'A "first-mover advantage" vanishes if your initial commitment can be easily reversed or if technology shifts rapidly in favor of fast followers.',
    realWorldApps: [
      'Stackelberg competition: first company to build a factory or ecosystem locks in market share',
      'Chess, negotiation offers (anchoring), and cricket toss decisions (batting first vs. chasing)',
    ],
    simulatorId: 'business-strategy',
    quiz: {
      question: 'When does moving FIRST give a strategic advantage?',
      options: [
        'Always, in every game',
        'When an observable, irreversible early move forces the second player to adapt to your chosen ground',
        'Only in Matching Pennies',
      ],
      correctIndex: 1,
      explanation:
        'In games like Stackelberg competition or Battle of the Sexes, a credible first move shapes the follower’s best response in your favor.',
    },
    relatedSlugs: ['backward-induction', 'extensive-form-games', 'commitment-and-credibility'],
    referenceIds: ['yale-econ-159', 'schelling-1960'],
  },
  {
    id: 'backward-induction',
    slug: 'backward-induction',
    title: 'Backward Induction',
    level: 'intermediate',
    tagline: 'Look forward, reason backward: solving multi-step games from the finish line back to move one.',
    readingMinutes: 5,
    eli5:
      'When solving a maze on paper, it’s often way easier to put your pencil on the FINISH star and trace backward to the start! Backward induction does the same thing for decisions: picture the last move first, figure out what will happen there, and walk backward to today.',
    simpleExplanation:
      'Backward induction is the master tool for sequential games. Start at the final decision in the timeline and ask what the last player will rationally do. Replace that final branch with their chosen outcome, then step one move earlier and repeat all the way back to your opening move today.',
    detailedExplanation:
      'Zermelo’s Theorem (1913) applied backward induction to finite games of perfect information like Chess, proving that either White has a winning strategy, Black has a winning strategy, or both can force a draw. In business and politics, backward induction exposes "empty threats"—threats that a player would never actually carry out once the final decision node arrives.',
    assumptions: [
      'Finite decision horizon with perfect information and common knowledge of rationality.',
    ],
    limitations:
      'In long chains (like the Centipede Game), pure backward induction predicts immediate defection on move 1, whereas real humans cooperate for several rounds to build mutual gains.',
    realWorldApps: [
      'Market entry decisions: checking whether an incumbent will truly fight a costly price war once you’ve already entered',
      'Chess endgame calculation and M&A multi-stage deal structuring',
    ],
    simulatorId: 'business-strategy',
    quiz: {
      question: 'What is the core rule of Backward Induction?',
      options: [
        'Make your first move based on instinct and improvise later',
        'Analyze the final decision nodes first, determine optimal choices there, and work backward to the initial move',
        'Ignore what happens in future stages',
      ],
      correctIndex: 1,
      explanation:
        'Looking forward to the terminal outcomes and reasoning backward ensures every move accounts for how future players will actually respond.',
    },
    relatedSlugs: ['sequential-games', 'extensive-form-games', 'subgame-perfect-equilibrium'],
    referenceIds: ['yale-econ-159', 'nobel-1994'],
  },
  {
    id: 'extensive-form-games',
    slug: 'extensive-form-games',
    title: 'Extensive Form Games',
    level: 'intermediate',
    tagline: 'Decision trees that capture timing, turns, hidden information, and chance events.',
    readingMinutes: 5,
    eli5:
      'If a payoff matrix is a flat map, an extensive-form game is a choose-your-own-adventure tree! Each branching point shows whose turn it is, each arrow is a choice, and the leaves at the end show everyone’s final score.',
    simpleExplanation:
      'While payoff matrices work best for simultaneous moves, Extensive Form games use visual trees to map out who moves first, who moves next, what each player knows when it’s their turn, and where luck ("Nature") enters the story.',
    detailedExplanation:
      'An extensive-form tree consists of a root node, decision nodes labeled by player, directed edges representing actions, "information sets" (dashed ovals connecting nodes a player cannot distinguish—modeling imperfect information), and terminal leaves with payoff vectors. Every extensive-form game can be converted to normal form, though doing so obscures the sequential subgame structure needed for Subgame Perfect Equilibrium.',
    assumptions: [
      'Tree structure has no cycles and every path reaches a terminal payoff (in finite games).',
    ],
    limitations:
      'Trees expand exponentially with the number of rounds, requiring pruning or recursive dynamic programming in deep games.',
    realWorldApps: [
      'Mapping litigation (Sue → Settle vs. Trial → Appeal)',
      'Modeling startup fundraising rounds, product launches, and multi-stage military crises',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'In an Extensive Form game tree, what does an "information set" represent?',
      options: [
        'The final payoffs of the game',
        'A group of decision nodes that a player cannot tell apart when making their choice',
        'The list of all players in the game',
      ],
      correctIndex: 1,
      explanation:
        'Information sets elegantly represent hidden information—such as not knowing which card your opponent was dealt or what move they made simultaneously.',
    },
    relatedSlugs: ['sequential-games', 'backward-induction', 'subgame-perfect-equilibrium'],
    referenceIds: ['yale-econ-159', 'sep-game-theory'],
  },
  {
    id: 'commitment-and-credibility',
    slug: 'commitment-and-credibility',
    title: 'Commitment & Credibility',
    level: 'intermediate',
    tagline: 'Why deliberately limiting your own options can make your promises and threats unstoppable.',
    readingMinutes: 6,
    eli5:
      'Imagine a pirate captain lands on an island and burns his own ships so his crew can’t run away. That sounds crazy—but now the defenders KNOW the pirates will fight with everything they’ve got, because retreat is impossible! Closing your own escape route makes your threat believable.',
    simpleExplanation:
      'In strategy, talk is cheap. A threat or promise only works if your counterpart believes you will actually carry it out when the moment arrives. Thomas Schelling showed one of Game Theory’s greatest paradoxes: sometimes having FEWER options makes you stronger, because binding yourself proves you won’t back down.',
    detailedExplanation:
      'A commitment device alters your future payoffs (e.g., signing a contract with automatic penalties, staking public reputation, delegating authority to a tough negotiator, or investing in sunk capacity). This transforms a non-credible threat into a Subgame Perfect Equilibrium best response. Conversely, "cheap talk" (costless promises with conflicting incentives) is rationally ignored.',
    assumptions: [
      'The commitment must be observable, irreversible (or costly to reverse), and understood by the rival.',
    ],
    limitations:
      'Over-committing removes flexibility if circumstances unexpectedly change—and if two rivals both lock into incompatible commitments, catastrophic deadlock ensues.',
    realWorldApps: [
      'Retail "We Will Beat Any Competitor’s Price" guarantees—actually designed to deter rivals from cutting prices in the first place',
      'Escrow accounts, smart contracts, and international mutual-defense treaties (NATO Article 5)',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'Why do big retailers advertise "We automatically match any competitor’s lower price"?',
      options: [
        'Because they love starting price wars',
        'As a credible commitment showing rivals that cutting prices won’t steal market share—deterring price cuts altogether',
        'Because regulators force them to',
      ],
      correctIndex: 1,
      explanation:
        'Price-match guarantees remove a rival’s incentive to undercut, often keeping industry prices higher rather than lower.',
    },
    relatedSlugs: ['chicken-game', 'subgame-perfect-equilibrium', 'reputation-and-trust'],
    referenceIds: ['schelling-1960', 'nobel-2005'],
  },
  {
    id: 'information-asymmetry',
    slug: 'information-asymmetry',
    title: 'Information Asymmetry',
    level: 'intermediate',
    tagline: 'How hidden knowledge breaks ordinary markets—and how smart institutions repair them.',
    readingMinutes: 5,
    eli5:
      'If you’re trading cricket cards and your friend knows one card is bent inside its sleeve while you don’t, that’s unfair knowledge—information asymmetry! Once you suspect they might be hiding bad cards, you’ll stop offering good trades.',
    simpleExplanation:
      'Classical economics assumed buyers and sellers knew everything about a product. In reality, one side almost always knows more: the used-car seller knows the engine’s history, the job applicant knows their own work ethic, and the insurance buyer knows their health habits. George Akerlof, Michael Spence, and Joseph Stiglitz won the 2001 Nobel Prize for showing how these information gaps reshape entire markets.',
    detailedExplanation:
      'Information asymmetry splits into two canonical problems: Hidden Information before a contract is signed (leading to Adverse Selection, solved by Signaling and Screening) and Hidden Action after a contract is signed (leading to Moral Hazard, solved by Monitoring and Incentive Contracts).',
    assumptions: [
      'Private information is costly or impossible for the uninformed party to verify directly.',
    ],
    limitations:
      'Digital review platforms, blockchain provenance, and third-party audits have reduced—though never eliminated—asymmetric information.',
    realWorldApps: [
      'Used car markets, health/auto insurance, startup venture capital, and online marketplaces',
      'Employer hiring processes and bank loan underwriting',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'Which trio of economists won the 2001 Nobel Prize for analyzing markets with asymmetric information?',
      options: [
        'Nash, Harsanyi, and Selten',
        'Akerlof, Spence, and Stiglitz',
        'Milgrom, Wilson, and Vickrey',
      ],
      correctIndex: 1,
      explanation:
        'George Akerlof (Market for Lemons), Michael Spence (Signaling), and Joseph Stiglitz (Screening) transformed economics by modeling uneven information.',
    },
    relatedSlugs: ['signaling-and-screening', 'adverse-selection', 'moral-hazard'],
    referenceIds: ['nobel-2001', 'yale-econ-159'],
  },
  {
    id: 'signaling-and-screening',
    slug: 'signaling-and-screening',
    title: 'Signaling & Screening',
    level: 'intermediate',
    tagline: 'Proving hidden quality through costly actions—and designing menus that make people reveal themselves.',
    readingMinutes: 6,
    eli5:
      'Anyone can SAY "I make the strongest bicycle!"—words are free. That’s why a great bike maker offers a 10-year free repair guarantee: a bad bike maker would go broke making that promise! That’s Signaling. Meanwhile, Screening is like an airline offering cheap cramped seats vs. pricey comfy seats so business travelers reveal themselves automatically.',
    simpleExplanation:
      'When you hold hidden quality, Signaling means taking a visible, costly action that low-quality imitators cannot afford to copy (like warranties, rigorous certifications, or flagship stores). When you are the uninformed side, Screening means offering a menu of contracts designed so different types of people self-select into different options.',
    detailedExplanation:
      'Michael Spence’s (1973) signaling model requires the "single-crossing condition": the marginal cost of sending the signal must be strictly lower for high-type agents than for low-type agents, creating a Separating Equilibrium. Joseph Stiglitz’s screening framework reverses the move order—the uninformed principal moves first with a tailored menu (e.g., high-deductible vs. low-deductible insurance policies).',
    assumptions: [
      'Signal costs differ systematically by hidden type (single-crossing property).',
    ],
    limitations:
      'Costly signaling can become socially wasteful (a "credential arms race") if people invest heavily just to prove ability rather than build new skills.',
    realWorldApps: [
      'Product warranties, money-back guarantees, and university degrees (Spence’s job-market signaling)',
      'Insurance deductibles, airline fare classes, and freemium software tiers (screening)',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'What makes a signal CREDIBLE in Michael Spence’s theory?',
      options: [
        'It is completely free for anyone to copy',
        'It is significantly cheaper or easier for high-quality players to send than for low-quality players to fake',
        'It is repeated loudly in advertisements',
      ],
      correctIndex: 1,
      explanation:
        'Differential cost (the single-crossing condition) is what separates genuine quality from cheap talk.',
    },
    relatedSlugs: ['information-asymmetry', 'adverse-selection', 'perfect-bayesian-equilibrium'],
    referenceIds: ['nobel-2001', 'mit-14-126'],
  },
  {
    id: 'ultimatum-game',
    slug: 'ultimatum-game',
    title: 'Ultimatum Game',
    level: 'intermediate',
    tagline: 'The classic experiment that proved humans will gladly burn money to punish unfairness.',
    readingMinutes: 5,
    eli5:
      'Suppose someone gives you ₹100 to share with a friend. If you keep ₹99 and offer ₹1, your friend can say "No way!" and then NEITHER of you gets anything! Even though ₹1 is better than ₹0, people hate unfairness so much they’ll reject it.',
    simpleExplanation:
      'In the Ultimatum Game (Güth, Schmittberger & Schwarze, 1982), Player 1 proposes how to divide a fixed sum. Player 2 can Accept (both get the proposed shares) or Reject (both get zero). Pure money-maximizing theory predicts Player 1 offers ₹1 and Player 2 accepts. Across cultures worldwide, however, proposers typically offer 40–50%, and offers below 25% are routinely rejected.',
    detailedExplanation:
      'The Ultimatum Game launched modern behavioral game theory. It demonstrates "inequity aversion" (Fehr & Schmidt, 1999) and "altruistic punishment": humans carry internalized fairness norms evolved for repeated social life, making them willing to pay a personal cost to punish greedy behavior. Consequently, the empirical profit-maximizing offer is typically around 40–45%, not 1%.',
    assumptions: [
      'One-shot anonymous interaction with take-it-or-leave-it bargaining.',
    ],
    limitations:
      'Rejection rates drop somewhat when stakes become very large (e.g., months of income) or when the proposer earned the money through effort rather than luck.',
    realWorldApps: [
      'Salary offers and M&A buyouts collapsing when one side feels disrespected by a lowball bid',
      'Pricing backlash when customers perceive sudden surge pricing as "unfair" exploitation',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'What did decades of cross-cultural Ultimatum Game experiments reveal about human behavior?',
      options: [
        'People always accept any offer above zero',
        'Responders frequently reject lowball offers (<25–30%) out of fairness, prompting proposers to offer near 40–50%',
        'Proposers usually give away 90% of the pot',
      ],
      correctIndex: 1,
      explanation:
        'Humans integrate fairness and dignity into their utility—meaning pure cash-only backward induction mispredicts real negotiations.',
    },
    relatedSlugs: ['dictator-game', 'bargaining-theory', 'rationality'],
    referenceIds: ['sep-game-theory', 'yale-econ-159'],
  },
  {
    id: 'dictator-game',
    slug: 'dictator-game',
    title: 'Dictator Game',
    level: 'intermediate',
    tagline: 'Stripping away retaliation to measure pure human generosity vs. strategic fairness.',
    readingMinutes: 4,
    eli5:
      'Imagine the Ultimatum Game, except now your friend CANNOT say no—whatever share you give them, they just have to take it. Surprisingly, most people still don’t keep everything! They still share some because they genuinely care about being kind.',
    simpleExplanation:
      'In the Dictator Game, Player 1 unilaterally divides a pot of money and Player 2 has zero veto power. Comparing the Dictator Game with the Ultimatum Game lets scientists separate strategic fear of rejection from genuine altruism: average giving drops from ~45% in the Ultimatum Game to ~20–30% in the Dictator Game—proving that both self-interest AND true generosity drive human choices.',
    detailedExplanation:
      'Introduced by Kahneman, Knetsch & Thaler (1986), the Dictator Game is technically a one-player decision problem used as a behavioral control benchmark. Further studies show giving is sensitive to social distance, anonymity ("double-blind" experiments lower giving), and whether the money was earned or windfall.',
    assumptions: [
      'Recipient has no strategic recourse or future retaliation opportunity.',
    ],
    limitations:
      'Laboratory participants may still behave generously due to experimenter observation ("Hawthorne effect").',
    realWorldApps: [
      'Tipping at restaurants you will never visit again',
      'Anonymous charitable donations and open-source volunteer contributions',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'Why do behavioral economists compare the Dictator Game directly against the Ultimatum Game?',
      options: [
        'Because both have identical strategic rules',
        'To isolate pure altruism (Dictator) from strategic fear of rejection (Ultimatum)',
        'To calculate mixed-strategy Nash equilibria',
      ],
      correctIndex: 1,
      explanation:
        'Removing the responder’s veto separates genuine kindness from self-interested fairness.',
    },
    relatedSlugs: ['ultimatum-game', 'rationality', 'public-goods-games'],
    referenceIds: ['sep-game-theory'],
  },
  {
    id: 'public-goods-games',
    slug: 'public-goods-games',
    title: 'Public Goods Games',
    level: 'intermediate',
    tagline: 'Why everyone wants clean air, great parks, and solid team projects—yet hopes someone else pays.',
    readingMinutes: 5,
    eli5:
      'Suppose 4 friends pool money to buy snacks that magically double in size and get shared equally. If everyone puts in ₹100, everyone gets ₹200 of snacks! But if YOU put in ₹0 while everyone else puts in ₹100, you still get ₹150 of snacks AND keep your ₹100! That temptation to let others pay is called free-riding.',
    simpleExplanation:
      'A Public Goods Game models a multi-player Prisoner’s Dilemma. Each person chooses how much to contribute to a shared pool. The pool is multiplied (creating collective value) and split equally among all members—whether they contributed or not. Contributing nothing is individually dominant, yet if everyone free-rides, nobody gets the multiplier bonus.',
    detailedExplanation:
      'With N players and multiplier m (where 1 < m < N), every ₹1 you contribute returns only m/N < 1 to you personally, making zero contribution the unique Nash Equilibrium even though full contribution maximizes social welfare. In repeated experiments (Fehr & Gächter, 2000), contributions start around 40–60% and decay toward zero—UNTIL players are given the option of "costly punishment" against free-riders, which dramatically sustains high cooperation.',
    mathFormula: 'u_i = (E − c_i) + (m / N) · Σ c_j   where  1 < m < N',
    assumptions: [
      'The public good is non-excludable (free-riders cannot be blocked from enjoying it).',
    ],
    limitations:
      'Visible social recognition, peer accountability, and clear team norms can sustain high voluntary contributions even without financial fines.',
    realWorldApps: [
      'Wikipedia, open-source software, and public radio/podcasts',
      'Workplace group projects, neighborhood cleanliness, and tax compliance',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'In a 4-player Public Goods Game where the shared pool is multiplied by 2 and split equally, how much do you personally get back for each ₹10 you contribute?',
      options: [
        '₹20 (so contributing dominates)',
        '₹5 (so keeping your ₹10 individually dominates, creating a free-rider dilemma)',
        '₹10 (breaking even)',
      ],
      correctIndex: 1,
      explanation:
        'Your ₹10 doubles to ₹20, split 4 ways = ₹5 back to you. Because ₹5 < ₹10, each person is tempted to free-ride even though the group gains ₹20 from ₹10.',
    },
    relatedSlugs: ['tragedy-of-the-commons', 'prisoners-dilemma', 'mechanism-design'],
    referenceIds: ['nobel-2009', 'ostrom-1990'],
  },
  {
    id: 'tragedy-of-the-commons',
    slug: 'tragedy-of-the-commons',
    title: 'Tragedy of the Commons',
    level: 'intermediate',
    tagline: 'Why shared finite resources get depleted—and Elinor Ostrom’s Nobel-winning blueprint to save them.',
    readingMinutes: 6,
    eli5:
      'Imagine a big bowl of candy in the classroom with no rules. Every kid thinks, "If I only take one, other kids will grab handfuls and it’ll be gone anyway—so I better grab a handful right now!" In two minutes, the bowl is empty.',
    simpleExplanation:
      'Popularized by Garrett Hardin (1968), the Tragedy of the Commons occurs when multiple users share a finite, rivalrous resource (fisheries, groundwater, clean atmosphere, road space). Each user captures 100% of the benefit of taking one more unit, while the depletion cost is spread across everyone—driving collective overuse. Crucially, Nobel Laureate Elinor Ostrom proved that communities CAN solve this without privatization or central state control through smart local governance.',
    detailedExplanation:
      'Common-pool resources are non-excludable (hard to fence off) yet rivalrous (my consumption reduces yours). Elinor Ostrom’s 1990 landmark study "Governing the Commons" documented centuries-old sustainable commons (Swiss alpine pastures, Japanese forests, Spanish irrigation systems) and extracted 8 design principles: clearly defined boundaries, local rule-making, participatory monitoring, graduated sanctions, and fast conflict resolution.',
    assumptions: [
      'Open access without enforceable extraction limits or community monitoring.',
    ],
    limitations:
      'Global-scale commons (like Earth’s atmosphere or orbital space debris) are far harder to govern than local villages because monitoring and graduated sanctions across sovereign nations are complex.',
    realWorldApps: [
      'Overfishing in international waters and groundwater depletion in agricultural belts',
      'Global carbon emissions, highway rush-hour congestion, and low-Earth-orbit satellite debris',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'What did Nobel Laureate Elinor Ostrom prove about the Tragedy of the Commons?',
      options: [
        'That shared resources always collapse unless completely privatized',
        'That local communities can sustainably self-govern shared resources using clear boundaries, monitoring, and graduated sanctions',
        'That the Tragedy of the Commons only happens in theory',
      ],
      correctIndex: 1,
      explanation:
        'Ostrom won the 2009 Nobel Prize by demonstrating empirically that community institutions often outperform both top-down state control and privatization.',
    },
    relatedSlugs: ['public-goods-games', 'prisoners-dilemma', 'mechanism-design'],
    referenceIds: ['nobel-2009', 'ostrom-1990'],
  },
  {
    id: 'bargaining-theory',
    slug: 'bargaining-theory',
    title: 'Bargaining Theory',
    level: 'intermediate',
    tagline: 'Who gets the bigger slice of the pie? Patience, outside options (BATNA), and strategic leverage.',
    readingMinutes: 5,
    eli5:
      'Suppose you and a friend are splitting a melting ice-cream cone. Whoever gets hungry faster will rush to say yes to a smaller scoop! In bargaining, being patient—and having another snack waiting in your backpack—gives you the bigger share.',
    simpleExplanation:
      'Bargaining Theory studies how two parties divide a mutually beneficial surplus—such as a salary negotiation, a home sale, or a corporate merger. Two forces dominate who captures more value: your BATNA (Best Alternative To a Negotiated Agreement—what you get if you walk away) and your relative patience (how much delay hurts you vs. the other side).',
    detailedExplanation:
      'John Nash’s Axiomatic Bargaining Solution (1950) maximizes the product of surplus gains above each party’s disagreement point: max (u_1 − d_1)(u_2 − d_2). Ariel Rubinstein’s (1982) Alternating-Offers Sequential Bargaining model showed that with discount factors δ₁ and δ₂, Player 1’s unique subgame perfect equilibrium share is (1 − δ₂) / (1 − δ₁δ₂)—proving mathematically that greater patience directly translates into a larger share of the pie.',
    mathFormula: 'Rubinstein Share (Player 1) = (1 − δ₂) / (1 − δ₁δ₂)',
    assumptions: [
      'Both parties know the size of the pie and each other’s discount factors (under complete information).',
    ],
    limitations:
      'In real life, private information about deadlines and alternatives causes strategic delays, bluffs, and occasional breakdowns (like prolonged strikes).',
    realWorldApps: [
      'Salary negotiations: having a competing job offer raises your disagreement point (d_i) and shifts the Nash Bargaining Solution in your favor',
      'Real estate deals, startup term sheets, and international trade negotiations',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'According to Rubinstein’s bargaining model, what happens to your share of a deal if you become more patient than your counterpart?',
      options: [
        'Your share shrinks',
        'Your equilibrium share increases because delay hurts your counterpart more than it hurts you',
        'Patience has no effect on bargaining power',
      ],
      correctIndex: 1,
      explanation:
        'Patience reduces your cost of waiting out an unfair offer, shifting equilibrium leverage steadily in your favor.',
    },
    relatedSlugs: ['ultimatum-game', 'backward-induction', 'commitment-and-credibility'],
    referenceIds: ['nobel-1994', 'mit-14-126'],
  },
  {
    id: 'reputation-and-trust',
    slug: 'reputation-and-trust',
    title: 'Reputation & Trust',
    level: 'intermediate',
    tagline: 'Why a good name is one of the most valuable economic assets in any repeated game.',
    readingMinutes: 5,
    eli5:
      'Why do you trust a restaurant with 4.9 stars and 2,000 reviews more than an empty shop with no sign? Because that restaurant worked for years to build its good name—and ruining it over one bad meal would cost them thousands of future customers!',
    simpleExplanation:
      'Trust is the invisible lubricant of civilization. In Game Theory, reputation converts anonymous one-shot games into linked repeated games. Even if a seller will never meet YOU again, online ratings, brand equity, and word-of-mouth mean cheating you today costs them future customers tomorrow—making honesty profitable.',
    detailedExplanation:
      'Kreps, Milgrom, Roberts & Wilson (1982) showed in their "Gang of Four" reputation models that even a tiny initial probability that a player is genuinely committed or cooperative can radically change equilibrium behavior—inducing purely self-interested players to mimic honesty or toughness for many periods to preserve their valuable reputation.',
    assumptions: [
      'Past behavior is recorded and observable by future counterparts.',
    ],
    limitations:
      'Reputation systems break down near the "endgame" (a business about to shut down has less incentive to maintain quality) or when fake reviews corrupt the signal.',
    realWorldApps: [
      'E-commerce seller ratings, Uber/Airbnb two-sided reviews, and credit scores',
      'Brand guarantees and long-term career credibility within tight-knit industries',
    ],
    simulatorId: 'prisoners-dilemma',
    quiz: {
      question: 'How do online rating systems (like Airbnb or e-commerce reviews) solve one-shot Prisoner’s Dilemmas between strangers?',
      options: [
        'They eliminate all prices',
        'They link today’s one-shot interaction to future partners’ expectations, creating a shadow of the future',
        'They force buyers to pay twice',
      ],
      correctIndex: 1,
      explanation:
        'Public reputation turns a string of one-shot encounters with strangers into an effective repeated game with the entire market.',
    },
    relatedSlugs: ['repeated-games', 'stag-hunt', 'signaling-and-screening'],
    referenceIds: ['mit-14-126', 'nobel-2005'],
  },
];
