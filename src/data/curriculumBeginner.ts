import { Concept } from '../types';

export const BEGINNER_CONCEPTS: Concept[] = [
  {
    id: 'intro-game-theory',
    slug: 'introduction-to-game-theory',
    title: 'Introduction to Game Theory',
    level: 'beginner',
    tagline: 'Why your best decision depends on what everyone else is deciding too.',
    readingMinutes: 4,
    eli5:
      'Imagine you and your friend are choosing which ice-cream flavor to share, or deciding whether to pass or shoot in football. If you were alone, you’d just pick your favorite. But because your friend’s choice changes what happens to you, you have to guess what they’ll do—and they’re guessing what you’ll do! Game Theory is the art of thinking one step ahead in those situations.',
    simpleExplanation:
      'Most decisions in life aren’t made in a vacuum. When you negotiate a salary, merge onto a busy highway, or price a product, the outcome depends not only on what you choose, but on how other people respond. Game Theory is the formal science of strategic interaction—studying how independent decision-makers behave when their choices affect one another.',
    detailedExplanation:
      'Founded mathematically by John von Neumann and Oskar Morgenstern (1944) and revolutionized for non-cooperative settings by John Nash (1950), Game Theory models any interactive situation ("game") by specifying its players, available actions (strategies), information structure, and resulting preferences (payoffs). Unlike classical decision theory—where you optimize against a passive environment like the weather—game theory analyzes active, intelligent counterparts who are simultaneously trying to anticipate and outmaneuver you.',
    mathFormula: 'G = ⟨N, (S_i)_{i∈N}, (u_i)_{i∈N}⟩',
    assumptions: [
      'Outcomes depend jointly on the choices of two or more interdependent decision-makers.',
      'Each player has well-defined preferences over outcomes, represented by numerical payoffs (utilities).',
      'Rules of interaction (who moves when, and what they know) can be explicitly structured.',
    ],
    limitations:
      'Real human decisions involve emotions, culture, framing effects, and cognitive limits that simple mathematical payoffs only approximate.',
    realWorldApps: [
      'Pricing wars between competing airlines, ride-hailing apps, and telecom providers',
      'Cricket captaincy matchups between bowler, field placement, and batter',
      'International trade treaties, climate negotiations, and nuclear deterrence',
      'Everyday choices: splitting household chores, negotiating rent, or choosing when to leave for work',
    ],
    simulatorId: 'prisoners-dilemma',
    quiz: {
      question: 'Which of the following is a true strategic (game-theoretic) situation rather than a solo decision problem?',
      options: [
        'Deciding whether to carry an umbrella based on a 40% rain forecast',
        'Deciding whether to cut your café’s coffee price when a rival café across the street might retaliate',
        'Choosing which textbook chapter to read first on a Sunday afternoon',
      ],
      correctIndex: 1,
      explanation:
        'Weather does not react strategically to your umbrella choice. A rival café, however, actively observes and responds to your pricing—making it a true strategic game.',
    },
    relatedSlugs: ['players-strategies-payoffs', 'strategic-thinking', 'prisoners-dilemma'],
    referenceIds: ['vnm-1944', 'yale-econ-159', 'sep-game-theory'],
  },
  {
    id: 'players-strategies-payoffs',
    slug: 'players-strategies-payoffs',
    title: 'Players, Strategies & Payoffs',
    level: 'beginner',
    tagline: 'The three building blocks of every strategic interaction.',
    readingMinutes: 4,
    eli5:
      'Every game has three simple parts: Who is playing (Players), what moves they can make (Strategies), and how happy each ending makes them (Payoffs). In Rock-Paper-Scissors, the players are you and your friend, the strategies are Rock, Paper, or Scissors, and the payoff is +1 for winning, 0 for a tie, and -1 for losing.',
    simpleExplanation:
      'To analyze any conflict or negotiation, game theorists strip away the noise and map three essentials: Players (the decision-makers, from individuals to nations), Strategies (complete action plans covering every choice a player could make), and Payoffs (the net value—money, time, reputation, happiness, or survival—each player receives from every combination of choices).',
    detailedExplanation:
      'Formally, a strategy s_i ∈ S_i is not merely a single action; in multi-stage games, it is a complete contingency plan specifying what action player i will take at every information set they might reach. Payoffs u_i(s_1, ..., s_n) represent von Neumann–Morgenstern expected utilities—capturing not just monetary gain, but also risk preferences, fairness, and reputation. Critically, two people facing identical monetary outcomes can play completely different games if their personal payoffs differ.',
    mathFormula: 'u_i : S_1 × S_2 × ... × S_n → ℝ',
    assumptions: [
      'All relevant stakeholders with agency are modeled as players.',
      'Payoffs accurately reflect what players actually care about (not just cash).',
    ],
    limitations:
      'Misidentifying a hidden player (like a regulator or a third competitor) or misreading a player’s true payoff (like pride or political survival) leads to wrong predictions.',
    realWorldApps: [
      'Salary negotiation: Employer and Candidate are players; offer/counteroffer are strategies; compensation + retention + dignity are payoffs',
      'Cricket: Bowler and Batter are players; delivery types and shot selections are strategies; expected runs and wicket probability are payoffs',
    ],
    simulatorId: 'build-your-own',
    quiz: {
      question: 'In Game Theory, what does a "payoff" represent?',
      options: [
        'Strictly the amount of cash a player wins',
        'A player’s overall valuation of an outcome—including money, time, risk, and reputation',
        'Only the winner’s prize in a zero-sum contest',
      ],
      correctIndex: 1,
      explanation:
        'Payoffs measure total utility—whatever the player genuinely values—which often includes trust, fairness, time, and reputation alongside money.',
    },
    relatedSlugs: ['introduction-to-game-theory', 'payoff-matrices', 'rationality'],
    referenceIds: ['yale-econ-159', 'sep-game-theory'],
  },
  {
    id: 'strategic-thinking',
    slug: 'strategic-thinking',
    title: 'Strategic Thinking',
    level: 'beginner',
    tagline: 'Putting yourself in the other player’s shoes—and looking forward to reason backward.',
    readingMinutes: 5,
    eli5:
      'If you’re playing hide-and-seek and you always hide behind the sofa, your friend will check behind the sofa first! Strategic thinking means asking: "What does my friend think I’m going to do?" before you make your move.',
    simpleExplanation:
      'Strategic thinking is the discipline of stepping outside your own perspective and viewing the game through your counterpart’s incentives. Instead of asking "What do I wish they would do?", you ask "Given THEIR goals and constraints, what is actually in THEIR best interest to do?"',
    detailedExplanation:
      'Professor Ben Polak (Yale ECON 159) highlights five foundational lessons of strategic thinking: (1) never play a strictly dominated strategy, (2) put yourself in others’ shoes to predict their choices, (3) look forward and reason backward in sequential interactions, (4) understand that rationality is not the same as morality, and (5) change the game itself when the equilibrium is unfavorable.',
    assumptions: [
      'Other players respond to their own incentives rather than acting arbitrarily.',
      'You can reasonably model your counterpart’s options and goals.',
    ],
    limitations:
      'Overthinking ("level-k" spirals) can backfire if you assume an opponent is thinking five steps ahead when they are actually following a simple rule of thumb.',
    realWorldApps: [
      'Negotiating a car purchase by understanding the salesperson’s end-of-month quota incentives',
      'Designing workplace policies by predicting how employees will actually optimize around a metric',
    ],
    simulatorId: 'predict-outcome',
    quiz: {
      question: 'What is the most reliable way to predict a competitor’s next move?',
      options: [
        'Assume they will do whatever seems fairest to you',
        'Map their available options and see which move maximizes their own payoffs',
        'Assume they will always copy your last move',
      ],
      correctIndex: 1,
      explanation:
        'Putting yourself in the competitor’s shoes—analyzing their actual incentives rather than wishful thinking—is the cornerstone of strategic reasoning.',
    },
    relatedSlugs: ['rationality', 'best-responses', 'backward-induction'],
    referenceIds: ['yale-econ-159', 'schelling-1960'],
  },
  {
    id: 'rationality',
    slug: 'rationality',
    title: 'Rationality & Bounded Rationality',
    level: 'beginner',
    tagline: 'What "rational" really means in Game Theory—and why smart people still make surprising choices.',
    readingMinutes: 5,
    eli5:
      'Being "rational" in Game Theory doesn’t mean being a selfish robot. If you love sharing cookies with your sister because seeing her smile makes you happy, sharing IS the rational choice for you! It just means picking the move that gets you the most of whatever you care about.',
    simpleExplanation:
      'In everyday speech, "rational" sounds cold and selfish. In Game Theory, rationality simply means consistency: choosing the best available action to achieve your own goals, given your beliefs. Behavioral economics extends this with "bounded rationality"—recognizing that real humans have limited time, attention, and willpower, so we use mental shortcuts.',
    detailedExplanation:
      'Classical game theory often invokes "Common Knowledge of Rationality" (CKR): I am rational, you are rational, I know you are rational, you know I know you are rational, ad infinitum. While powerful for deriving benchmarks like Iterated Elimination of Strictly Dominated Strategies (IESDS), laboratory experiments (such as the p-Beauty Contest / "Guess 2/3 of the Average" game) reveal that most humans reason only 1 to 3 levels deep—motivating cognitive hierarchy and behavioral game theory.',
    assumptions: [
      'Preferences are complete and transitive (if A > B and B > C, then A > C).',
      'Players choose actions that maximize expected utility given their beliefs.',
    ],
    limitations:
      'In real markets and negotiations, assuming infinite-level rationality can fail catastrophically when opponents are emotional, fatigued, or only reasoning 1–2 steps ahead.',
    realWorldApps: [
      'Stock market bubbles: even rational investors buy overvalued assets if they expect others to keep buying',
      'Ultimatum negotiations: rejecting an "insulting" offer is rational if dignity and fairness are part of your utility function',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'In a class game where everyone picks a number from 0–100 and the winner is closest to 2/3 of the class average, why does picking 0 rarely win in practice?',
      options: [
        'Because 0 is not a Nash equilibrium',
        'Because 0 assumes everyone else also applies infinite steps of logic—real people average around 20–35',
        'Because 2/3 of 0 is undefined',
      ],
      correctIndex: 1,
      explanation:
        '0 is the unique Nash equilibrium under infinite common knowledge of rationality, but real humans typically stop at 1–2 reasoning steps (guessing 33 or 22).',
    },
    relatedSlugs: ['strategic-thinking', 'ultimatum-game', 'dominant-strategies'],
    referenceIds: ['sep-game-theory', 'yale-econ-159'],
  },
  {
    id: 'zero-sum-vs-non-zero-sum',
    slug: 'zero-sum-vs-non-zero-sum',
    title: 'Zero-Sum vs. Non-Zero-Sum Games',
    level: 'beginner',
    tagline: 'Distinguishing pure win-lose battles from situations where everyone can win—or lose—together.',
    readingMinutes: 5,
    eli5:
      'If there is one pizza slice left and you eat it, your brother gets zero—that’s a zero-sum game (+1 for you, -1 for him). But if you team up to bake a whole pizza together, you both get four slices! That’s a non-zero-sum game where cooperation grows the pie.',
    simpleExplanation:
      'In a zero-sum game, the pie is fixed: every point you gain comes straight out of your opponent’s pocket (like chess, poker, or a penalty shootout). Most of real life—trade, teamwork, marriage, climate policy, and business ecosystems—is non-zero-sum: smart cooperation can create massive mutual value, while shortsighted conflict can destroy value for everyone.',
    detailedExplanation:
      'Mathematically, a two-player game is zero-sum if u_1(s) + u_2(s) = 0 (or constant) for all strategy profiles s. John von Neumann’s Minimax Theorem (1928) proved every finite zero-sum game has a well-defined value achievable through optimal mixed strategies. Non-zero-sum games (like the Prisoner’s Dilemma, Stag Hunt, and trade) have variable total payoffs, making communication, trust, contracts, and institutions crucial—because pure aggression can shrink the total pie.',
    mathFormula: 'Zero-Sum: u_1(s) + u_2(s) = 0  ∀ s ∈ S',
    assumptions: [
      'Zero-sum models assume strictly opposed interests with zero possibility of mutually beneficial trade.',
    ],
    limitations:
      'One of the biggest real-world strategic mistakes is treating a non-zero-sum relationship (like salary negotiation or international trade) as if it were purely zero-sum.',
    realWorldApps: [
      'Zero-Sum: Football penalty kicks, tennis serves, chess, and final-ball cricket run-chases',
      'Non-Zero-Sum: International trade, co-founder equity splits, open-source software ecosystems, and workplace collaboration',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Kicker',
      playerB: 'Goalkeeper',
      strategiesA: ['Kick Left', 'Kick Right'],
      strategiesB: ['Dive Left', 'Dive Right'],
      payoffs: [
        [
          [-1, 1],
          [1, -1],
        ],
        [
          [1, -1],
          [-1, 1],
        ],
      ],
      caption: 'Classic Zero-Sum structure: every cell sums to 0.',
    },
    quiz: {
      question: 'Which real-world scenario is BEST classified as a non-zero-sum game?',
      options: [
        'A single-elimination tennis match where only one player advances',
        'Two neighboring countries negotiating a trade and water-sharing treaty',
        'Flipping a coin for ₹100',
      ],
      correctIndex: 1,
      explanation:
        'Trade and water-sharing treaties can make both nations substantially better off (positive-sum) or leave both devastated by conflict (negative-sum).',
    },
    relatedSlugs: ['matching-pennies', 'cooperation-vs-competition', 'prisoners-dilemma'],
    referenceIds: ['vnm-1944', 'palacios-huerta-2003'],
  },
  {
    id: 'cooperation-vs-competition',
    slug: 'cooperation-vs-competition',
    title: 'Cooperation vs. Competition',
    level: 'beginner',
    tagline: 'Why teamwork thrives in some arenas and collapses into cutthroat rivalry in others.',
    readingMinutes: 5,
    eli5:
      'When two kids build a sandcastle together, they make something huge. But if only one kid gets a gold star for the tallest tower, they might start knocking each other’s towers down! The rules of the game decide whether people cooperate or fight.',
    simpleExplanation:
      'Game Theory reveals a startling truth: whether people cooperate or compete rarely depends only on whether they are "good" or "bad" people. It depends heavily on the incentive structure—whether helping the group also helps the individual, whether interactions repeat, and whether cheating can be spotted and punished.',
    detailedExplanation:
      'Modern strategy recognizes "co-opetition" (Brandenburger & Nalebuff): players often cooperate to create a bigger pie (e.g., setting universal USB-C or Wi-Fi standards) while fiercely competing to divide that pie. Game theory distinguishes cooperative games (where binding, enforceable contracts exist) from non-cooperative games (where cooperation must be self-enforcing through equilibrium incentives).',
    assumptions: [
      'In non-cooperative settings, agreements only hold if each player benefits from honoring them.',
    ],
    limitations:
      'Purely material models underestimate how strongly shared identity, leadership, and social norms can foster voluntary cooperation.',
    realWorldApps: [
      'Apple and Samsung: fierce smartphone competitors who simultaneously cooperate as display/chip supplier and customer',
      'Open-source Linux kernel: competing tech giants co-developing shared infrastructure',
    ],
    simulatorId: 'prisoners-dilemma',
    quiz: {
      question: 'What is "co-opetition" in business strategy?',
      options: [
        'Illegal price-fixing between competitors',
        'Simultaneously cooperating to grow a market or standard while competing for customers',
        'Allowing competitors to take over your business',
      ],
      correctIndex: 1,
      explanation:
        'Rivals frequently cooperate on industry standards, supply chains, or ecosystem growth while competing intensely on final products.',
    },
    relatedSlugs: ['prisoners-dilemma', 'stag-hunt', 'repeated-games'],
    referenceIds: ['axelrod-1984', 'nobel-2005'],
  },
  {
    id: 'dominant-strategies',
    slug: 'dominant-strategies',
    title: 'Dominant Strategies',
    level: 'beginner',
    tagline: 'The rare, golden move that beats every alternative no matter what your opponent does.',
    readingMinutes: 5,
    eli5:
      'Suppose you’re choosing between two umbrellas: Umbrella A is sturdy and free, and Umbrella B has giant holes and costs ₹500. Whether it rains or shines, Umbrella A is always better! That’s a dominant strategy—you don’t even need to guess what happens next.',
    simpleExplanation:
      'A strategy is strictly dominant if it gives you a higher payoff than every other option, regardless of what the other player chooses. Conversely, a strictly dominated strategy is always worse than another choice and should never be played by a rational strategist.',
    detailedExplanation:
      'Strategy s_i* strictly dominates s_i if u_i(s_i*, s_{-i}) > u_i(s_i, s_{-i}) for all opponent profiles s_{-i}. Weak dominance allows ties (≥ everywhere and > somewhere). When every player has a strictly dominant strategy, the resulting profile is a Dominant Strategy Equilibrium—the strongest possible prediction in game theory, because it requires no assumptions about what others will do. Yet as the Prisoner’s Dilemma proves, dominant strategies can lead to collectively terrible outcomes.',
    mathFormula: 'u_i(s_i*, s_{-i}) > u_i(s_i, s_{-i})  ∀ s_{-i} ∈ S_{-i}',
    assumptions: [
      'Players never choose strictly dominated strategies.',
    ],
    limitations:
      'Most rich real-world games (like Chicken, Stag Hunt, or Cricket) do NOT have a dominant strategy—your best move depends critically on what the opponent does.',
    realWorldApps: [
      'Bidding your exact valuation in a Vickrey (second-price) sealed-bid auction is a weakly dominant strategy',
      'One-shot Prisoner’s Dilemma: defecting strictly dominates cooperating',
    ],
    simulatorId: 'build-your-own',
    quiz: {
      question: 'If Strategy X is your strictly dominant strategy, what should you do?',
      options: [
        'Wait to see what your opponent does before deciding',
        'Always play Strategy X—it beats every alternative no matter what the opponent chooses',
        'Randomize 50/50 between Strategy X and Strategy Y',
      ],
      correctIndex: 1,
      explanation:
        'By definition, a strictly dominant strategy produces a strictly higher payoff against EVERY possible move the opponent could make.',
    },
    relatedSlugs: ['prisoners-dilemma', 'best-responses', 'nash-equilibrium'],
    referenceIds: ['yale-econ-159', 'sep-game-theory'],
  },
  {
    id: 'prisoners-dilemma',
    slug: 'prisoners-dilemma',
    title: 'Prisoner’s Dilemma',
    level: 'beginner',
    tagline: 'How two perfectly rational individuals can end up making a choice that hurts them both.',
    readingMinutes: 6,
    eli5:
      'Two friends are caught sneaking cookies. The teacher separates them and says: "If you both stay quiet, you lose 1 minute of recess. If you blame your friend and they stay quiet, you lose 0 minutes and they lose 5! If you both blame each other, you both lose 3 minutes." Each kid thinks, "Blaming is safer for me!"—so both blame each other and lose 3 minutes instead of 1.',
    simpleExplanation:
      'The Prisoner’s Dilemma is the most famous puzzle in social science. Two partners must independently choose to Cooperate or Defect. Mutual cooperation gives both a solid reward (3, 3). Betraying a cooperator yields the highest personal temptation (5, 0). Mutual betrayal leaves both worse off (1, 1). Because betrayal pays better no matter what the other person does, rational self-interest traps both players in the inferior (1, 1) outcome.',
    detailedExplanation:
      'Framed by Merrill Flood and Melvin Dresher at RAND (1950) and named by Albert Tucker, the Prisoner’s Dilemma holds whenever T > R > P > S (Temptation > Reward > Punishment > Sucker’s payoff). Defection is a strictly dominant strategy for both players, making (Defect, Defect) the unique Nash Equilibrium—even though (Cooperate, Cooperate) strictly Pareto-dominates it. Escaping the dilemma requires changing the game: repeating interactions (shadow of the future), binding contracts, reputation systems, or social norms.',
    mathFormula: 'T > R > P > S  (e.g., 5 > 3 > 1 > 0)  and  2R > T + S',
    assumptions: [
      'One-shot simultaneous play with no binding agreements or external enforcement.',
      'Players care only about their own listed payoffs.',
    ],
    limitations:
      'In real life, most interactions repeat, reputations travel, and humans care about fairness—so cooperation rates in practice are far higher than the one-shot prediction.',
    realWorldApps: [
      'Coca-Cola vs. Pepsi spending billions on offsetting advertisements',
      'Arms races between rival nations and doping in professional sports',
      'OPEC oil producers secretly exceeding agreed production quotas',
    ],
    simulatorId: 'prisoners-dilemma',
    miniMatrix: {
      playerA: 'Player A',
      playerB: 'Player B',
      strategiesA: ['Cooperate', 'Defect'],
      strategiesB: ['Cooperate', 'Defect'],
      payoffs: [
        [
          [3, 3],
          [0, 5],
        ],
        [
          [5, 0],
          [1, 1],
        ],
      ],
      caption: 'Unique Nash Equilibrium at (Defect, Defect) = (1, 1), despite (3, 3) being better for both.',
    },
    quiz: {
      question: 'Why is (Cooperate, Cooperate) NOT a Nash Equilibrium in a one-shot Prisoner’s Dilemma?',
      options: [
        'Because (3, 3) is lower than (1, 1)',
        'Because either player can unilaterally switch to Defect and raise their payoff from 3 to 5',
        'Because cooperation is mathematically impossible',
      ],
      correctIndex: 1,
      explanation:
        'A Nash Equilibrium requires that neither player can gain by switching alone. From (3, 3), switching to Defect jumps your payoff to 5—destabilizing cooperation.',
    },
    relatedSlugs: ['dominant-strategies', 'nash-equilibrium', 'repeated-games', 'tit-for-tat'],
    referenceIds: ['axelrod-1984', 'nobel-1994', 'yale-econ-159'],
  },
  {
    id: 'nash-equilibrium',
    slug: 'nash-equilibrium',
    title: 'Nash Equilibrium',
    level: 'beginner',
    tagline: 'The gravitational resting point of strategic systems—where nobody regrets their move.',
    readingMinutes: 6,
    eli5:
      'In India, everyone drives on the left side of the road. Once everyone is on the left, would you suddenly switch to the right all by yourself? Of course not! A Nash Equilibrium is any situation where, seeing what everyone else is doing, nobody wants to switch their own choice.',
    simpleExplanation:
      'Named after Nobel Laureate John Forbes Nash Jr., a Nash Equilibrium is a set of strategies—one for each player—where no player can improve their outcome by changing only their own move. It is a point of "no unilateral regret." Crucially, a Nash Equilibrium is NOT necessarily the best or fairest outcome; it is simply a stable one.',
    detailedExplanation:
      'In his 27-page 1950 Princeton PhD dissertation, John Nash proved using Kakutani’s fixed-point theorem that every finite game has at least one Nash Equilibrium (possibly in mixed strategies). Formally, s* is a Nash Equilibrium iff s_i* ∈ BR_i(s_{-i}*) for every player i. A game may have zero pure equilibria (Matching Pennies), one unique equilibrium (Prisoner’s Dilemma), or multiple equilibria (Coordination, Stag Hunt, Chicken).',
    mathFormula: '∀ i ∈ N, ∀ s_i ∈ S_i :  u_i(s_i*, s_{-i}*) ≥ u_i(s_i, s_{-i}*)',
    assumptions: [
      'Players hold mutually consistent beliefs about each other’s strategies.',
      'Only unilateral (single-player) deviations are checked, not coordinated group shifts.',
    ],
    limitations:
      'When a game has multiple Nash Equilibria, the concept alone doesn’t tell us which one players will actually pick—requiring focal points, learning, or refinements.',
    realWorldApps: [
      'Driving on the left (India/UK) vs. right (USA/Europe): both are stable Nash Equilibria',
      'Competing petrol stations or cafés clustering right next to each other (Hotelling’s Law)',
      'Traffic routing patterns (including Braess’s Paradox)',
    ],
    simulatorId: 'build-your-own',
    quiz: {
      question: 'Is a Nash Equilibrium always the best possible collective outcome for all players?',
      options: [
        'Yes—equilibrium always maximizes total group welfare',
        'No—as in the Prisoner’s Dilemma or traffic jams, an equilibrium can be stable yet collectively harmful',
        'Only in zero-sum games',
      ],
      correctIndex: 1,
      explanation:
        'Stability does not imply optimality. A Nash Equilibrium simply means no single player can unilaterally improve their own lot.',
    },
    relatedSlugs: ['best-responses', 'prisoners-dilemma', 'coordination-games', 'mixed-strategies'],
    referenceIds: ['nobel-1994', 'sep-game-theory', 'yale-econ-159'],
  },
  {
    id: 'payoff-matrices',
    slug: 'payoff-matrices',
    title: 'Payoff Matrices',
    level: 'beginner',
    tagline: 'How to read and construct the visual map of any simultaneous strategic decision.',
    readingMinutes: 4,
    eli5:
      'A payoff matrix is like a tic-tac-toe board for decisions. Your choices are the rows, your friend’s choices are the columns, and inside each box are two numbers: your score first, and your friend’s score second!',
    simpleExplanation:
      'A payoff matrix (or Normal Form representation) lays out a two-player simultaneous game in a clean grid. The Row Player chooses a horizontal row; the Column Player chooses a vertical column. Where their choices intersect, the cell displays a pair of numbers: (Row Player’s Payoff, Column Player’s Payoff).',
    detailedExplanation:
      'Normal-form matrices compress complex strategic interactions into an analyzable structure. To solve any matrix: (1) hold Column Player’s move fixed and circle Row Player’s highest first number in each column; (2) hold Row Player’s move fixed and circle Column Player’s highest second number in each row. Any cell where BOTH numbers are circled is a Pure Strategy Nash Equilibrium!',
    assumptions: [
      'Players move simultaneously (or without observing the other’s choice).',
      'All payoffs are ordinal or cardinal utilities known to both players.',
    ],
    limitations:
      'Matrices grow unwieldy with many players or sequential turns—for turn-by-turn timing, Extensive Form decision trees are preferred.',
    realWorldApps: [
      'Comparing two competing firms’ pricing, product-launch, or advertising options',
      'Mapping bowler-vs-batter expected runs across delivery and shot types',
    ],
    simulatorId: 'build-your-own',
    quiz: {
      question: 'In a standard payoff matrix cell showing (4, 7), which number belongs to the Row Player?',
      options: [
        '4 (the first number)',
        '7 (the second number)',
        '11 (the sum of both)',
      ],
      correctIndex: 0,
      explanation:
        'By universal Game Theory convention, the first payoff in every cell belongs to the Row Player and the second belongs to the Column Player.',
    },
    relatedSlugs: ['players-strategies-payoffs', 'best-responses', 'nash-equilibrium'],
    referenceIds: ['yale-econ-159', 'sep-game-theory'],
  },
  {
    id: 'best-responses',
    slug: 'best-responses',
    title: 'Best Responses',
    level: 'beginner',
    tagline: 'Finding your optimal counter-move to every possible plan your rival could play.',
    readingMinutes: 4,
    eli5:
      'If your friend always throws Rock, your best response is Paper. If they switch to Scissors, your best response changes to Rock. A best response is simply the smartest counter-move to whatever you expect the other person to do.',
    simpleExplanation:
      'When you don’t have a dominant strategy, your best move depends on your belief about the other player. A Best Response is the strategy that gives you the highest payoff given a specific move by your opponent. When your best response to their move and their best response to your move point straight at each other, you have found a Nash Equilibrium.',
    detailedExplanation:
      'Formally, player i’s best-response correspondence is BR_i(s_{-i}) = argmax_{s_i ∈ S_i} u_i(s_i, s_{-i}). It is a "correspondence" rather than always a single function because ties are possible. Plotting best-response curves in continuous games (like Cournot quantity competition or Bertrand pricing) finds equilibrium at the exact geometric intersection of the curves.',
    mathFormula: 'BR_i(s_{-i}) = argmax_{s_i ∈ S_i} u_i(s_i, s_{-i})',
    assumptions: [
      'Players accurately compute which action maximizes their payoff for each opponent contingency.',
    ],
    limitations:
      'Best-response thinking requires an accurate belief about the opponent—being right about the math won’t save you if you misread what they will play.',
    realWorldApps: [
      'Setting an attacking vs. defensive cricket field in response to a batter’s scoring areas',
      'Matching or differentiating a rival startup’s feature launch',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'How do Best Responses define a Nash Equilibrium?',
      options: [
        'Only Player A is playing a best response',
        'Every player is simultaneously playing a best response to the other players’ chosen strategies',
        'Every player plays their worst-case strategy',
      ],
      correctIndex: 1,
      explanation:
        'Mutual best response is the exact operational definition of a Nash Equilibrium.',
    },
    relatedSlugs: ['payoff-matrices', 'nash-equilibrium', 'dominant-strategies'],
    referenceIds: ['yale-econ-159', 'nobel-1994'],
  },
  {
    id: 'coordination-games',
    slug: 'coordination-games',
    title: 'Coordination Games',
    level: 'beginner',
    tagline: 'When everyone wants to align—and how focal points, norms, and standards make it happen.',
    readingMinutes: 5,
    eli5:
      'Imagine you and your friend want to play the same video game tonight, and you don’t care which one as long as you’re in the same lobby! There’s no conflict at all—you just need to end up on the same page.',
    simpleExplanation:
      'In a Coordination Game, players earn high payoffs when they match choices and low payoffs when they mismatch. There are multiple Nash Equilibria, so the core challenge isn’t greed or betrayal—it’s aligning expectations. Language, traffic laws, time zones, USB-C chargers, and Thomas Schelling’s "focal points" exist largely to solve coordination games.',
    detailedExplanation:
      'Pure coordination games have symmetric diagonal payoffs (e.g., (2,2) and (2,2) vs (0,0) off-diagonal). Thomas Schelling (Nobel Prize, 2005) famously asked New Yorkers where and when to meet a stranger without communication; an overwhelming majority chose Grand Central Station at 12:00 noon. Such culturally salient "Schelling points" resolve equilibrium selection where pure mathematics stays silent.',
    assumptions: [
      'Players share an interest in matching actions.',
    ],
    limitations:
      'Once a society locks into a suboptimal coordination equilibrium (like the QWERTY keyboard layout), switching is notoriously hard because nobody wants to switch alone.',
    realWorldApps: [
      'Driving conventions (left vs. right) and universal charging standards (USB-C)',
      'Social media networks and messaging apps (everyone joins WhatsApp because everyone else is on WhatsApp)',
      'Stock market "round number" psychological support levels',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Driver A',
      playerB: 'Driver B',
      strategiesA: ['Drive Left', 'Drive Right'],
      strategiesB: ['Drive Left', 'Drive Right'],
      payoffs: [
        [
          [5, 5],
          [-10, -10],
        ],
        [
          [-10, -10],
          [5, 5],
        ],
      ],
      caption: 'Two pure Nash Equilibria: (Left, Left) and (Right, Right).',
    },
    quiz: {
      question: 'What is a "Schelling Point" (Focal Point)?',
      options: [
        'A point where both players lose',
        'A natural, conspicuous choice people converge on without communicating',
        'A strictly dominated strategy',
      ],
      correctIndex: 1,
      explanation:
        'Thomas Schelling showed that obvious landmarks, round numbers, and shared cultural conventions act as magnetic coordination anchors.',
    },
    relatedSlugs: ['battle-of-the-sexes', 'stag-hunt', 'nash-equilibrium'],
    referenceIds: ['nobel-2005', 'schelling-1960'],
  },
  {
    id: 'chicken-game',
    slug: 'chicken-game',
    title: 'Chicken Game (Hawk-Dove)',
    level: 'beginner',
    tagline: 'Brinkmanship, standoffs, and why looking slightly reckless can sometimes force a rival to blink.',
    readingMinutes: 5,
    eli5:
      'Two kids walk toward each other on a narrow balance beam. If one steps aside, the other walks proudly across. If BOTH refuse to move, they crash into the mud! The worst outcome is when neither backs down.',
    simpleExplanation:
      'In the Chicken Game (called Hawk-Dove in evolutionary biology), two rivals rush toward a collision. Swerving while the other stays straight feels humiliating (-1 vs +1), staying straight while the other swerves wins (+1 vs -1), but if BOTH stay straight, catastrophe hits (-10, -10). Unlike the Prisoner’s Dilemma, you want to do the OPPOSITE of your opponent.',
    detailedExplanation:
      'Chicken is an anti-coordination game with two asymmetric pure Nash Equilibria—(Straight, Swerve) and (Swerve, Straight)—plus a symmetric mixed-strategy equilibrium where both risk collision with positive probability. Thomas Schelling showed that in Chicken, paradoxically, visibly throwing your steering wheel out the window (a credible commitment) removes your ability to swerve and forces a rational opponent to swerve instead.',
    assumptions: [
      'Mutual escalation is strictly worse for both players than unilateral concession.',
    ],
    limitations:
      'If BOTH players simultaneously throw away their steering wheels (or misjudge each other’s commitment), catastrophic collision becomes unavoidable.',
    realWorldApps: [
      'The 1962 Cuban Missile Crisis and Cold War nuclear brinkmanship',
      'Merging lanes in heavy traffic and labor union vs. management strikes',
      'Political debt-ceiling standoffs and corporate price-war bluffs',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Driver A',
      playerB: 'Driver B',
      strategiesA: ['Swerve', 'Stay Straight'],
      strategiesB: ['Swerve', 'Stay Straight'],
      payoffs: [
        [
          [0, 0],
          [-1, 1],
        ],
        [
          [1, -1],
          [-10, -10],
        ],
      ],
      caption: 'Anti-coordination: best response to Straight is Swerve; best response to Swerve is Straight.',
    },
    quiz: {
      question: 'How does the Chicken Game fundamentally differ from the Prisoner’s Dilemma?',
      options: [
        'In Chicken, you have a dominant strategy to always stay straight',
        'In Chicken, if your rival escalates (Straight), your best response is to back down (Swerve) to avoid catastrophe',
        'Chicken has no pure Nash equilibria',
      ],
      correctIndex: 1,
      explanation:
        'In Prisoner’s Dilemma, you want to defect even if your rival defects. In Chicken, mutual escalation is so catastrophic (-10, -10) that conceding beats crashing.',
    },
    relatedSlugs: ['commitment-and-credibility', 'evolutionary-game-theory', 'prisoners-dilemma'],
    referenceIds: ['schelling-1960', 'nobel-2005', 'sep-evolutionary'],
  },
  {
    id: 'stag-hunt',
    slug: 'stag-hunt',
    title: 'Stag Hunt',
    level: 'beginner',
    tagline: 'The game of trust: why mutual greatness fails not from greed, but from fear.',
    readingMinutes: 5,
    eli5:
      'Two hunters can team up to catch a giant deer (Stag) for a huge feast—but only if BOTH stay focused. If either hunter gets distracted chasing a small rabbit (Hare), they get a tiny snack alone while the other gets nothing. You only hunt the deer if you trust your partner won’t run off after a rabbit!',
    simpleExplanation:
      'Inspired by philosopher Jean-Jacques Rousseau, the Stag Hunt captures the tension between ambitious cooperation and safe self-reliance. Unlike the Prisoner’s Dilemma, there is NO temptation to betray a cooperating partner—(Stag, Stag) pays the most (4, 4). Yet (Hare, Hare) at (2, 2) is ALSO a Nash Equilibrium! If you doubt whether your partner will commit, playing it safe protects you from getting 0.',
    detailedExplanation:
      'Stag Hunt showcases the classic clash between two equilibrium selection criteria (Harsanyi & Selten, 1988): Payoff Dominance favors (Stag, Stag) = (4, 4), while Risk Dominance favors (Hare, Hare) = (2, 2) because Hare guarantees 2 regardless of uncertainty. Moving a team or society from Hare to Stag doesn’t require harsh punishment—it requires building mutual confidence, transparent communication, and visible shared commitment.',
    assumptions: [
      'Mutual cooperation yields the highest individual payoff, requiring simultaneous participation.',
    ],
    limitations:
      'Even slight doubt about a partner’s reliability or competence can collapse high-trust collaboration into safe mediocrity.',
    realWorldApps: [
      'Co-founders deciding whether to quit their day jobs full-time to build a startup together',
      'Bank runs: if everyone keeps deposits in the bank, all prosper (Stag); if you fear others will withdraw, withdrawing first is safer (Hare)',
      'International climate or AI-safety treaties where participation only pays off if major powers join',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Hunter A',
      playerB: 'Hunter B',
      strategiesA: ['Hunt Stag', 'Hunt Hare'],
      strategiesB: ['Hunt Stag', 'Hunt Hare'],
      payoffs: [
        [
          [4, 4],
          [0, 2],
        ],
        [
          [2, 0],
          [2, 2],
        ],
      ],
      caption: 'Two Pure Nash Equilibria: Payoff-Dominant (4, 4) vs. Risk-Dominant (2, 2).',
    },
    quiz: {
      question: 'In a Stag Hunt, why might two rational players end up at (Hare, Hare) even though both prefer (Stag, Stag)?',
      options: [
        'Because Hare gives a higher maximum payoff than Stag',
        'Because of strategic fear—if you worry your partner might choose Hare, choosing Hare protects you from getting 0',
        'Because Stag is a strictly dominated strategy',
      ],
      correctIndex: 1,
      explanation:
        'Stag Hunt is a game of trust, not greed. Risk aversion and uncertainty about your partner’s commitment trap players in the safer (2, 2) equilibrium.',
    },
    relatedSlugs: ['prisoners-dilemma', 'coordination-games', 'reputation-and-trust'],
    referenceIds: ['sep-game-theory', 'nobel-2005'],
  },
  {
    id: 'battle-of-the-sexes',
    slug: 'battle-of-the-sexes',
    title: 'Battle of the Sexes',
    level: 'beginner',
    tagline: 'Cooperating when you both want to be together—but disagree on where to go.',
    readingMinutes: 4,
    eli5:
      'You want to watch a cricket match and your friend wants to watch a movie, but neither of you wants to go alone! You both want to hang out together—you just disagree on which activity is better.',
    simpleExplanation:
      'Battle of the Sexes models "coordination with conflict." Both players strongly prefer doing the same thing together over splitting up, yet Player A prefers Option 1 (3, 2) while Player B prefers Option 2 (2, 3). Both (Option 1, Option 1) and (Option 2, Option 2) are Nash Equilibria, creating a subtle tug-of-war over whose preferred equilibrium gets chosen.',
    detailedExplanation:
      'This game illustrates why first-mover commitment and social conventions matter. If Player A credibly buys non-refundable tickets to Option 1 before Player B chooses, Player B’s best response is to join them (getting 2 instead of 0). In repeated play, couples and business partners often adopt a "correlated equilibrium"—taking turns (Option 1 today, Option 2 next week) to achieve fair average payoffs of (2.5, 2.5).',
    assumptions: [
      'Coordination benefit outweighs preference differences.',
    ],
    limitations:
      'Without communication or turn-taking, simultaneous mixing leads to frequent frustrating mismatches (0, 0).',
    realWorldApps: [
      'Tech format wars (Blu-ray vs. HD-DVD, VHS vs. Betamax): consumers and studios want one shared standard, but each camp prefers its own',
      'Everyday relationship and team scheduling decisions',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Alex',
      playerB: 'Sam',
      strategiesA: ['Cricket Match', 'Concert'],
      strategiesB: ['Cricket Match', 'Concert'],
      payoffs: [
        [
          [3, 2],
          [0, 0],
        ],
        [
          [0, 0],
          [2, 3],
        ],
      ],
      caption: 'Two pure Nash equilibria plus a mixed equilibrium where Alex plays Match 60% and Sam plays Match 40%.',
    },
    quiz: {
      question: 'In Battle of the Sexes, how can a couple achieve higher average payoffs than the simultaneous mixed-strategy equilibrium?',
      options: [
        'By never communicating',
        'By taking turns or flipping a public coin together (a correlated equilibrium)',
        'By always going to separate venues',
      ],
      correctIndex: 1,
      explanation:
        'A shared coin flip or turn-taking eliminates the (0, 0) mismatch risk and gives both players an expected payoff of 2.5 instead of 1.2.',
    },
    relatedSlugs: ['coordination-games', 'mixed-strategies', 'commitment-and-credibility'],
    referenceIds: ['nobel-2005', 'yale-econ-159'],
  },
  {
    id: 'matching-pennies',
    slug: 'matching-pennies',
    title: 'Matching Pennies',
    level: 'beginner',
    tagline: 'Pure unpredictability: the simplest game where any predictable pattern guarantees defeat.',
    readingMinutes: 4,
    eli5:
      'You and a friend secretly pick Heads or Tails. You win if both coins match; your friend wins if they’re different. If you always pick Heads, your friend will just pick Tails and beat you every time! Your only defense is to be totally unpredictable.',
    simpleExplanation:
      'Matching Pennies is the purest zero-sum game of hide-and-seek. One player wants to match; the other wants to mismatch. There is ZERO pure-strategy Nash Equilibrium—every single outcome leaves one player wishing they had switched. The only stable solution is to randomize 50/50 so your opponent cannot exploit any pattern.',
    detailedExplanation:
      'Matching Pennies captures the mathematical core of every adversarial cat-and-mouse interaction: penalty kicks, tennis serves, tax audits vs. evasion, and cybersecurity defense. Formally, Player A mixes with probability p = 0.5 and Player B with q = 0.5, yielding expected payoff 0 for both—directly illustrating von Neumann’s Minimax Theorem and Nash’s Existence Theorem.',
    mathFormula: 'σ_A* = (0.5, 0.5),  σ_B* = (0.5, 0.5),  E[u_A] = E[u_B] = 0',
    assumptions: [
      'Purely opposing (zero-sum) interests and simultaneous choices.',
    ],
    limitations:
      'Real-world zero-sum duels (like penalty kicks or cricket) have asymmetric payoffs—meaning optimal mixing probabilities are rarely exactly 50/50, but tilted to keep the opponent indifferent.',
    realWorldApps: [
      'Football penalty kicks (kicker vs. goalkeeper)',
      'Cricket bowler-batter death-overs deception (yorker vs. slower ball)',
      'Customs inspections and randomized cybersecurity patrols',
    ],
    simulatorId: 'strategy-lab',
    miniMatrix: {
      playerA: 'Matcher',
      playerB: 'Mismatcher',
      strategiesA: ['Heads', 'Tails'],
      strategiesB: ['Heads', 'Tails'],
      payoffs: [
        [
          [1, -1],
          [-1, 1],
        ],
        [
          [-1, 1],
          [1, -1],
        ],
      ],
      caption: 'Zero pure Nash equilibria—unique Mixed Strategy Nash Equilibrium at (50%, 50%).',
    },
    quiz: {
      question: 'Why does Matching Pennies have no Pure Strategy Nash Equilibrium?',
      options: [
        'Because the payoffs are negative',
        'Because in every single cell, whoever is losing (-1) can immediately switch and win (+1)',
        'Because players cannot see coins',
      ],
      correctIndex: 1,
      explanation:
        'At any pure outcome, the losing player wants to deviate—creating an endless cycle that only randomization stabilizes.',
    },
    relatedSlugs: ['zero-sum-vs-non-zero-sum', 'mixed-strategies', 'nash-equilibrium'],
    referenceIds: ['vnm-1944', 'palacios-huerta-2003'],
  },
];
