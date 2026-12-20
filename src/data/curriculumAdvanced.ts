import { Concept } from '../types';

export const ADVANCED_CONCEPTS: Concept[] = [
  {
    id: 'bayesian-game-theory',
    slug: 'bayesian-game-theory',
    title: 'Bayesian Game Theory',
    level: 'advanced',
    tagline: 'Playing strategically in the fog—when you don’t even know your opponent’s exact payoffs.',
    readingMinutes: 6,
    eli5:
      'In poker, you don’t know whether your opponent holds a pair of Aces or a terrible hand—you only know the odds! Bayesian Game Theory teaches you how to make the smartest bet using probabilities, and how to update your guess every time they raise or check.',
    simpleExplanation:
      'Real life rarely hands you a neat payoff matrix with full information. You don’t know a bidder’s true budget, a rival firm’s exact production cost, or a country’s secret military resolve. John Harsanyi (1994 Nobel Prize) solved this by treating Nature as dealing each player a private "type," allowing strategists to optimize expected payoffs across possible opponent types.',
    detailedExplanation:
      'In a Bayesian Game, each player i knows their own type θ_i ∈ Θ_i and holds a prior probability distribution p(θ_{-i} | θ_i) over rivals’ types. A Bayesian Nash Equilibrium (BNE) is a set of type-contingent strategies s_i*(θ_i) such that every type of every player maximizes their conditional expected payoff given rivals’ strategies. It is the bedrock of modern auction theory, mechanism design, and competitive bidding.',
    mathFormula: 's_i*(θ_i) ∈ argmax_{a_i}  E_{θ_{-i}}[ u_i(a_i, s_{-i}*(θ_{-i}); θ_i, θ_{-i}) | θ_i ]',
    assumptions: [
      'Common prior probability distribution over player types (Harsanyi doctrine).',
      'Players maximize expected utility using Bayes’ Rule.',
    ],
    limitations:
      'In genuinely novel crises (black swan events), players may not even agree on a shared prior probability distribution.',
    realWorldApps: [
      'Sealed-bid procurement and spectrum auctions where rivals’ valuations are private',
      'Competitive market entry when an incumbent’s cost efficiency (low-cost vs. high-cost) is unknown',
    ],
    simulatorId: 'business-strategy',
    quiz: {
      question: 'What was John Harsanyi’s Nobel-winning breakthrough for games of incomplete information?',
      options: [
        'Assuming all hidden information disappears',
        'Modeling private uncertainty as "Nature" assigning hidden player types with probability beliefs (Bayesian Nash Equilibrium)',
        'Eliminating payoffs from games',
      ],
      correctIndex: 1,
      explanation:
        'Harsanyi’s type-space transformation turned messy incomplete-information problems into solvable imperfect-information games.',
    },
    relatedSlugs: ['perfect-bayesian-equilibrium', 'auction-theory', 'information-asymmetry'],
    referenceIds: ['nobel-1994', 'mit-14-126'],
  },
  {
    id: 'evolutionary-game-theory',
    slug: 'evolutionary-game-theory',
    title: 'Evolutionary Game Theory',
    level: 'advanced',
    tagline: 'How winning strategies emerge across populations—without any player needing to be a math genius.',
    readingMinutes: 6,
    eli5:
      'Birds and bacteria don’t sit around solving math equations! Yet in nature, birds that fight too recklessly get injured and have fewer babies, while birds that balance boldness and caution thrive. Over generations, evolution itself finds the winning strategy.',
    simpleExplanation:
      'Developed by biologists John Maynard Smith and George Price (1973), Evolutionary Game Theory replaces hyper-rational thinkers with populations of simple strategies competing over time. Successful strategies reproduce (or get copied by other humans/firms), while unsuccessful ones die out—naturally converging toward an Evolutionarily Stable Strategy (ESS).',
    detailedExplanation:
      'A strategy σ* is an ESS if, once adopted by a population, no small group of mutant strategies σ can achieve higher fitness: either u(σ*, σ*) > u(σ, σ*), or u(σ*, σ*) = u(σ, σ*) and u(σ*, σ) > u(σ, σ). Every ESS is a symmetric Nash Equilibrium (though not vice versa). Replicator Dynamics (dx_i/dt = x_i [f_i(x) − f̄(x)]) model how strategy shares evolve continuously across biology, cultural norms, and business ecosystems.',
    mathFormula: 'dx_i / dt = x_i · ( f_i(x) − f̄(x) )',
    assumptions: [
      'Payoffs translate into reproductive fitness or cultural imitation rates.',
    ],
    limitations:
      'Evolutionary equilibria can get trapped in locally stable habits even when a completely different collective mutation would benefit everyone.',
    realWorldApps: [
      'Animal territorial contests (Hawk-Dove balance) and biological symbiosis',
      'Viral spread of business models, social norms, and algorithmic trading strategies',
    ],
    simulatorId: 'strategy-lab',
    quiz: {
      question: 'What defines an Evolutionarily Stable Strategy (ESS)?',
      options: [
        'The strategy that requires the highest IQ to compute',
        'A population strategy that cannot be invaded and outperformed by any rare mutant strategy',
        'Any strategy that wins a single round',
      ],
      correctIndex: 1,
      explanation:
        'An ESS is evolutionarily self-defending: any small invading minority earns lower fitness than the incumbent population.',
    },
    relatedSlugs: ['chicken-game', 'nash-equilibrium', 'multi-agent-strategic-interactions'],
    referenceIds: ['sep-evolutionary', 'yale-econ-159'],
  },
  {
    id: 'mechanism-design',
    slug: 'mechanism-design',
    title: 'Mechanism Design',
    level: 'advanced',
    tagline: 'Reverse Game Theory: engineering the rules of the game so self-interest serves the common good.',
    readingMinutes: 6,
    eli5:
      'Two siblings have to split one piece of cake, and both want the bigger half. Instead of arguing, Mom invents a brilliant rule: "One kid cuts the cake, and the OTHER kid picks which piece they want!" Suddenly, the cutter slices it dead even! That’s Mechanism Design—inventing smart rules.',
    simpleExplanation:
      'Normal Game Theory takes the rules as given and predicts how players will act. Mechanism Design flips the problem upside down: start with the outcome you WANT (fairness, honesty, maximum revenue, clean air) and engineer the rules so that selfish, strategic players naturally choose that outcome on their own.',
    detailedExplanation:
      'Pioneered by 2007 Nobel Laureates Leonid Hurwicz, Eric Maskin, and Roger Myerson, Mechanism Design centers on Incentive Compatibility (truth-telling is a player’s best response) and the Revelation Principle (any equilibrium outcome of any complex game can be replicated by a direct, truthful mechanism). Applications include Vickrey-Clarke-Groves (VCG) mechanisms, kidney-exchange matching markets (Alvin Roth & Lloyd Shapley, 2012 Nobel), and modern ad auctions.',
    mathFormula: 'IC:  u_i(f(θ_i, θ_{-i}), θ_i) ≥ u_i(f(θ_i′, θ_{-i}), θ_i)  ∀ θ_i′',
    assumptions: [
      'The designer can commit credibly to enforcing the chosen mechanism rules.',
    ],
    limitations:
      'The Myerson-Satterthwaite theorem proves that under bilateral private information, no mechanism can simultaneously be budget-balanced, individually rational, and 100% efficient.',
    realWorldApps: [
      'Medical residency matching and kidney-exchange clearinghouses',
      'Google/Meta online ad auctions and government 5G spectrum allocations',
      'I-cut-you-choose fair division and employee bonus structures',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'Why is Mechanism Design often called "Reverse Game Theory"?',
      options: [
        'Because players move from last to first',
        'Because instead of predicting outcomes from fixed rules, you design the rules to produce a desired equilibrium outcome',
        'Because payoffs are multiplied by -1',
      ],
      correctIndex: 1,
      explanation:
        'Mechanism designers work backward from a social or business goal to construct incentive-compatible rules.',
    },
    relatedSlugs: ['auction-theory', 'principal-agent-problems', 'public-goods-games'],
    referenceIds: ['nobel-2007', 'nobel-2020'],
  },
  {
    id: 'auction-theory',
    slug: 'auction-theory',
    title: 'Auction Theory',
    level: 'advanced',
    tagline: 'How bidding rules shape truth-telling, revenue, and the dreaded Winner’s Curse.',
    readingMinutes: 6,
    eli5:
      'Suppose a jar of coins is auctioned off to your class. Everyone guesses how much is inside. Who wins the jar? Usually the kid who guessed WAY too high—so they end up paying ₹300 for a jar with ₹200 of coins! Auction theory teaches you how to bid smart and how to design better auctions.',
    simpleExplanation:
      'Auctions allocate trillions of dollars of goods—from IPL cricket players and telecom 5G spectrum to Treasury bonds and online ads. Auction Theory compares formats (English ascending, Dutch descending, First-Price Sealed, and Vickrey Second-Price) and uncovers subtle traps like the Winner’s Curse in common-value auctions.',
    detailedExplanation:
      'Key pillars include: (1) Vickrey’s (1961) result that truthful bidding is weakly dominant in second-price private-value auctions; (2) the Revenue Equivalence Theorem (under independent private values and risk neutrality, standard formats yield identical expected seller revenue); and (3) Milgrom & Wilson’s (2020 Nobel Prize) analysis of common-value auctions and Simultaneous Multiple-Round Auctions (SMRA) used worldwide for radio spectrum sales.',
    mathFormula: 'First-Price Optimal Bid (N uniform bidders):  b*(v) = ((N − 1) / N) · v',
    assumptions: [
      'Standard benchmarks assume risk-neutral bidders without collusion.',
    ],
    limitations:
      'Real auctions face bidder collusion, budget constraints, emotional bidding wars, and synergistic package valuations.',
    realWorldApps: [
      'IPL Player Auctions, FCC & Indian 5G Telecom Spectrum Auctions',
      'Online search advertising (generalized second-price / VCG auctions) and government bond sales',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'In a common-value auction (like an offshore oil lease), why does the "Winner’s Curse" happen?',
      options: [
        'Because the auctioneer secretly raises the price',
        'Because winning reveals that your estimate of the item’s value was the highest—and likely overly optimistic—among all bidders',
        'Because second-price auctions always overcharge',
      ],
      correctIndex: 1,
      explanation:
        'Conditioning on the event of winning lowers your expected true value; smart bidders shade bids downward to avoid overpaying.',
    },
    relatedSlugs: ['mechanism-design', 'bayesian-game-theory', 'information-asymmetry'],
    referenceIds: ['nobel-2020', 'nobel-2007', 'yale-econ-159'],
  },
  {
    id: 'principal-agent-problems',
    slug: 'principal-agent-problems',
    title: 'Principal-Agent Problems',
    level: 'advanced',
    tagline: 'Aligning incentives whenever one person hires another to act on their behalf.',
    readingMinutes: 5,
    eli5:
      'Suppose you pay a neighbor kid ₹100 an hour to mow your lawn. If you pay by the hour, they might walk super slowly! If you pay ₹100 for the whole lawn, they might rush and miss spots! Designing a fair deal so they do a great job is the Principal-Agent Problem.',
    simpleExplanation:
      'Whenever a Principal (shareholder, patient, homeowner, voter) delegates work to an Agent (CEO, doctor, contractor, politician) whose effort cannot be perfectly observed, their goals can diverge. Solving the Principal-Agent problem means crafting contracts—equity, bonuses, milestones, audits—that balance motivation against risk.',
    detailedExplanation:
      'Formally, the Principal chooses a compensation schedule w(y) based on noisy observed output y = e + ε to maximize E[y − w(y)], subject to the Agent’s Participation Constraint (IR: taking the job beats their outside option) and Incentive Compatibility Constraint (IC: choosing high effort maximizes the agent’s own utility). High-powered incentives motivate effort but force risk-averse agents to bear random noise—creating the fundamental Risk–Incentive Trade-off.',
    mathFormula: 'IC:  e* ∈ argmax_e  E[u(w(y(e))) − c(e)]',
    assumptions: [
      'Agent’s effort is unobservable or non-contractible; only noisy outcomes can be verified.',
    ],
    limitations:
      'Rewarding the wrong measurable metric ("multitasking problem," Holmström & Milgrom 1991) causes agents to game the metric while neglecting unmeasured quality.',
    realWorldApps: [
      'Executive stock options aligning CEOs with shareholders',
      'Real estate agent commissions (why agents may sell your house faster at a slightly lower price than their own house)',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'Why don’t companies simply tie 100% of every employee’s pay to volatile company stock price?',
      options: [
        'Because stock options never motivate effort',
        'Because risk-averse workers demand a steep premium to bear uncontrollable market noise (the Risk–Incentive Trade-off)',
        'Because fixed salaries always produce maximum effort',
      ],
      correctIndex: 1,
      explanation:
        'Optimal contracts balance fixed salary (insurance against random noise) with variable performance pay (effort motivation).',
    },
    relatedSlugs: ['moral-hazard', 'adverse-selection', 'mechanism-design'],
    referenceIds: ['nobel-2001', 'nobel-2007'],
  },
  {
    id: 'moral-hazard',
    slug: 'moral-hazard',
    title: 'Moral Hazard',
    level: 'advanced',
    tagline: 'When protection from downside risk quietly encourages riskier behavior.',
    readingMinutes: 5,
    eli5:
      'If you borrow your friend’s bike and know you’ll never have to pay if it gets scratched, you might ride over bumps a little faster than you would on your own bike. That’s Moral Hazard—taking extra risks when someone else holds the bill.',
    simpleExplanation:
      'Moral Hazard occurs AFTER a contract or safety net is in place, when one party’s hidden actions become riskier because another party bears the cost of failure. Insurance companies counter this with deductibles and no-claim bonuses; banks counter it with collateral and covenants.',
    detailedExplanation:
      'A classic post-contractual hidden-action problem within Principal-Agent theory. Complete insurance eliminates risk but destroys the insured’s incentive to take costly precautions. Optimal contracts therefore require "skin in the game"—partial co-insurance, experience rating (higher premiums after claims), or monitoring.',
    assumptions: [
      'The insurer or principal cannot perfectly observe or enforce the agent’s care level.',
    ],
    limitations:
      'Not all risk-taking is malicious—sometimes safety nets also enable valuable entrepreneurship and innovation that would otherwise be too scary to attempt.',
    realWorldApps: [
      'Auto and health insurance deductibles / co-pays keeping "skin in the game"',
      'The 2008 financial crisis ("Too Big to Fail" bank bailout expectations)',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'Why do car insurers include a deductible (excess) and a No-Claim Bonus?',
      options: [
        'To make policies harder to understand',
        'To reduce Moral Hazard by ensuring the driver still has a financial incentive to drive carefully',
        'To eliminate adverse selection completely',
      ],
      correctIndex: 1,
      explanation:
        'Deductibles and No-Claim Bonuses restore "skin in the game," aligning the driver’s post-contract care with the insurer’s risk.',
    },
    relatedSlugs: ['principal-agent-problems', 'adverse-selection', 'information-asymmetry'],
    referenceIds: ['nobel-2001'],
  },
  {
    id: 'adverse-selection',
    slug: 'adverse-selection',
    title: 'Adverse Selection',
    level: 'advanced',
    tagline: 'Akerlof’s "Market for Lemons": how hidden defects can cause an entire market to unravel.',
    readingMinutes: 5,
    eli5:
      'Imagine a mystery box sale where half the boxes have brand-new toys (worth ₹500) and half have broken toys (worth ₹100). Buyers only offer ₹300. Owners of great toys say "No way, I’m keeping mine!" Soon, ONLY broken toys are left for sale!',
    simpleExplanation:
      'Adverse Selection happens BEFORE a deal is signed when hidden quality causes the wrong side of the market to participate. In George Akerlof’s famous 1970 paper "The Market for Lemons," buyers’ inability to distinguish good used cars ("peaches") from defective ones ("lemons") pushes prices down—driving honest sellers out until only lemons remain.',
    detailedExplanation:
      'In insurance markets, if an insurer sets one average premium for all drivers, low-risk drivers opt out while high-risk drivers eagerly buy—forcing premiums higher in an "adverse selection death spiral." Markets combat this through mandatory pooling, third-party certification (Carfax/inspections), warranties (signaling), and contract menus (screening).',
    assumptions: [
      'Quality is known to one side prior to trade and cannot be costlessly verified by the other.',
    ],
    limitations:
      'Reputable intermediaries, brands, and digital inspection platforms mitigate—though never fully erase—adverse selection.',
    realWorldApps: [
      'Used-car markets and certified pre-owned dealer programs',
      'Health insurance pools and online freelance marketplaces',
    ],
    simulatorId: 'daily-challenge',
    quiz: {
      question: 'In Akerlof’s "Market for Lemons," why do high-quality sellers leave the market?',
      options: [
        'Because buyers refuse to buy any cars at all initially',
        'Because buyers only pay the average expected value, which is below what a high-quality car is actually worth',
        'Because taxes are too high',
      ],
      correctIndex: 1,
      explanation:
        'Pooling good and bad cars at an average price underpays honest sellers, driving them out and lowering the remaining average quality further.',
    },
    relatedSlugs: ['information-asymmetry', 'signaling-and-screening', 'moral-hazard'],
    referenceIds: ['nobel-2001', 'yale-econ-159'],
  },
  {
    id: 'subgame-perfect-equilibrium',
    slug: 'subgame-perfect-equilibrium',
    title: 'Subgame Perfect Equilibrium',
    level: 'advanced',
    tagline: 'Reinhard Selten’s razor: slicing away empty bluffs from sequential Nash Equilibria.',
    readingMinutes: 5,
    eli5:
      'Suppose your older brother says, "If you touch my Lego set, I’ll smash my OWN Xbox!" You know he loves his Xbox and would NEVER actually do that once you touch a brick. Subgame Perfect Equilibrium throws out silly empty threats like that and keeps only real ones.',
    simpleExplanation:
      'Standard Nash Equilibrium allows weird, unrealistic threats that a player would never carry out if actually called on their bluff. Reinhard Selten (1994 Nobel Prize) refined it: a Subgame Perfect Equilibrium (SPE) requires that players’ strategies form a valid Nash Equilibrium in EVERY remaining branch (subgame) of the game—whether or not that branch is expected to be reached.',
    detailedExplanation:
      'In finite games of perfect information, Backward Induction directly yields the Subgame Perfect Equilibrium. In infinite repeated games, the One-Shot Deviation Principle states that a strategy profile is an SPE if and only if no player can gain by deviating in a single period at any history and then returning to the strategy.',
    assumptions: [
      'Players remain sequentially rational at every possible future subgame.',
    ],
    limitations:
      'When games have imperfect information (no proper subgames), SPE has no bite—motivating Perfect Bayesian Equilibrium.',
    realWorldApps: [
      'Evaluating whether a competitor’s price-war threat is credible or a bluff',
      'Designing multi-stage diplomatic deterrence and labor-negotiation strategies',
    ],
    simulatorId: 'business-strategy',
    quiz: {
      question: 'What flaw in standard Nash Equilibrium does Subgame Perfect Equilibrium fix?',
      options: [
        'It allows zero-sum games to have equilibria',
        'It eliminates equilibria supported by non-credible threats off the equilibrium path',
        'It guarantees Pareto efficiency',
      ],
      correctIndex: 1,
      explanation:
        'By requiring optimality inside every subgame, SPE ensures threats and promises are actually in the player’s interest if tested.',
    },
    relatedSlugs: ['backward-induction', 'commitment-and-credibility', 'perfect-bayesian-equilibrium'],
    referenceIds: ['nobel-1994', 'yale-econ-159'],
  },
  {
    id: 'perfect-bayesian-equilibrium',
    slug: 'perfect-bayesian-equilibrium',
    title: 'Perfect Bayesian Equilibrium',
    level: 'advanced',
    tagline: 'Combining sequential rationality with Bayesian belief updating in dynamic games with secrets.',
    readingMinutes: 6,
    eli5:
      'Imagine playing a two-round card game where your friend suddenly bets all their chips on Round 1. You don’t know their cards, but that huge bet makes you update your guess: "Whoa, they probably have a great hand!" Perfect Bayesian Equilibrium makes sure your guesses match their strategy, and your moves match your guesses.',
    simpleExplanation:
      'What happens when a game is BOTH sequential AND has hidden information (like poker, job-market signaling, or diplomatic crises)? Perfect Bayesian Equilibrium (PBE) marries Subgame Perfection with Bayes’ Rule: at every turn, players update their beliefs about hidden types based on observed actions, and choose optimal moves given those updated beliefs.',
    detailedExplanation:
      'A PBE consists of a strategy profile σ* and a belief system μ satisfying: (1) Sequential Rationality—every action maximizes expected utility at every information set given beliefs μ; and (2) Bayesian Consistency—along the equilibrium path, beliefs μ are derived via Bayes’ Rule from prior probabilities and σ*. In signaling games, PBE classifies outcomes into Separating Equilibria (actions reveal types), Pooling Equilibria (all types act identically), and Semi-Separating Equilibria.',
    mathFormula: 'μ(θ | a) = [ P(θ) · σ(a | θ) ] / Σ_{θ′} P(θ′) · σ(a | θ′)',
    assumptions: [
      'Players update beliefs rationally via Bayes’ Rule whenever actions occur with positive probability.',
    ],
    limitations:
      'Bayes’ Rule does not constrain beliefs after zero-probability ("off-equilibrium") surprises, sometimes requiring further refinements like the Intuitive Criterion (Cho & Kreps).',
    realWorldApps: [
      'Corporate finance signaling (why issuing debt vs. equity signals management’s private view of stock valuation)',
      'Poker betting rounds and criminal-justice plea bargaining',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'What two ingredients define a Perfect Bayesian Equilibrium (PBE)?',
      options: [
        'Zero-sum payoffs and dominant strategies',
        'Sequential rationality at every information set plus Bayesian belief updating from observed actions',
        'Equal payoffs and full transparency',
      ],
      correctIndex: 1,
      explanation:
        'PBE ensures beliefs are logically updated via Bayes’ Rule and strategies remain optimal at every stage given those beliefs.',
    },
    relatedSlugs: ['bayesian-game-theory', 'subgame-perfect-equilibrium', 'signaling-and-screening'],
    referenceIds: ['mit-14-126', 'nobel-1994'],
  },
  {
    id: 'coalition-formation',
    slug: 'coalition-formation',
    title: 'Coalition Formation & Cooperative Games',
    level: 'advanced',
    tagline: 'How alliances form, stay stable, and fairly split the value they create together.',
    readingMinutes: 5,
    eli5:
      'Three friends share a taxi home. Alone, each would pay ₹300, ₹400, and ₹500, but together the total ride is only ₹600! How should they split the ₹600 fairly so nobody feels ripped off and leaves the cab? Cooperative game theory has the exact math for that.',
    simpleExplanation:
      'Unlike non-cooperative games where players act alone, Cooperative Game Theory studies alliances (coalitions) that can sign binding agreements. Two central tools guide coalition stability and fairness: the Core (allocations where no subgroup can break away and do better on its own) and the Shapley Value (crediting each member by their average marginal contribution across all possible join orders).',
    detailedExplanation:
      'Given a characteristic function v(S) mapping every coalition S ⊆ N to its total worth, the Core consists of efficient payoff vectors x where Σ_{i∈S} x_i ≥ v(S) for all S. Lloyd Shapley (2012 Nobel Prize) proved there is a unique fair allocation—the Shapley Value—satisfying Efficiency, Symmetry, Dummy Player, and Additivity. Today, Shapley values even power Explainable AI (SHAP) to attribute machine-learning predictions to individual features!',
    mathFormula: 'φ_i(v) = Σ_{S ⊆ N\\{i}} [ |S|!(|N|−|S|−1)! / |N|! ] · (v(S ∪ {i}) − v(S))',
    assumptions: [
      'Coalitions can make binding, enforceable agreements and transfer payoffs among members.',
    ],
    limitations:
      'Some games have an "empty Core"—meaning every possible split can be destabilized by some rival sub-coalition (common in parliamentary coalition politics).',
    realWorldApps: [
      'Parliamentary government coalitions and international trade blocs',
      'AI Explainability (SHAP values), joint-venture profit sharing, and shared airport-runway cost allocation',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'What does the Shapley Value measure in a cooperative coalition?',
      options: [
        'Each player’s equal 1/N split regardless of effort',
        'Each player’s average marginal contribution across all possible ways the coalition could assemble',
        'Only the strongest player’s payoff',
      ],
      correctIndex: 1,
      explanation:
        'The Shapley Value rewards each member strictly according to the extra value they bring to every possible subset of teammates.',
    },
    relatedSlugs: ['bargaining-theory', 'cooperation-vs-competition', 'multi-agent-strategic-interactions'],
    referenceIds: ['mit-14-126', 'sep-game-theory'],
  },
  {
    id: 'multi-agent-strategic-interactions',
    slug: 'multi-agent-strategic-interactions',
    title: 'Multi-Agent Strategic Interactions',
    level: 'advanced',
    tagline: 'From two players to millions: network effects, congestion, herding, and multi-agent AI.',
    readingMinutes: 5,
    eli5:
      'Choosing a restaurant with one friend is easy. Now imagine 10,000 drivers all using GPS apps at rush hour, or millions of people picking which social media app to join! When huge crowds interact, tiny individual nudges can spark giant waves.',
    simpleExplanation:
      'When dozens or millions of agents interact simultaneously, new emergent phenomena appear: network effects (platforms becoming winner-take-all), congestion games (traffic jams and Braess’s Paradox), information cascades (herding on viral trends), and multi-agent reinforcement learning (MARL) where AI systems learn to compete or cooperate with each other.',
    detailedExplanation:
      'Large-population games are analyzed through Congestion Games (Rosenthal, 1973—which always possess pure Nash equilibria via potential functions), Mean Field Games (approximating millions of interacting agents as playing against a population distribution), and Network Games (where your payoff depends on your direct neighbors in a social graph).',
    assumptions: [
      'Agents respond to aggregate behavior or local network neighbors.',
    ],
    limitations:
      'High-dimensional multi-agent systems can exhibit chaotic cycles, tipping points, and algorithmic collusion that are difficult to predict from two-player intuition alone.',
    realWorldApps: [
      'Ride-sharing surge pricing and GPS route optimization',
      'Social media platform network effects and multi-agent AI safety / autonomous vehicle coordination',
    ],
    simulatorId: 'international-relations',
    quiz: {
      question: 'What is a "network effect" in multi-agent platform competition?',
      options: [
        'When a platform slows down as more users join',
        'When a product or platform becomes more valuable to each user as more other users adopt it',
        'When users never interact with each other',
      ],
      correctIndex: 1,
      explanation:
        'Positive network effects turn platform adoption into a massive multi-player coordination game that often tips toward one or two dominant ecosystems.',
    },
    relatedSlugs: ['coordination-games', 'evolutionary-game-theory', 'tragedy-of-the-commons'],
    referenceIds: ['mit-14-126', 'nobel-2005'],
  },
  {
    id: 'dynamic-games',
    slug: 'dynamic-games',
    title: 'Dynamic & Differential Games',
    level: 'advanced',
    tagline: 'Strategy in a changing world—where today’s move reshapes tomorrow’s battlefield.',
    readingMinutes: 6,
    eli5:
      'In a repeated game, you play the exact same board every day. In a dynamic game, today’s move CHANGES the board for tomorrow! If two fishermen catch too many fish today, tomorrow’s lake has fewer fish for both of them.',
    simpleExplanation:
      'Dynamic (or Stochastic) Games go beyond repeated games by adding a changing "state of the world"—like a company’s cash reserves, a nation’s nuclear stockpile, an aquifer’s water level, or a cricket team’s remaining wickets and overs. Your move today affects both your immediate reward AND the state of the game you inherit tomorrow.',
    detailedExplanation:
      'Introduced by Lloyd Shapley (1953) for stochastic games and Rufus Isaacs for differential games, dynamic games are solved via Markov Perfect Equilibrium (MPE), where strategies depend only on the current payoff-relevant state variable x_t rather than the full history. Bellman optimality equations link immediate payoffs to discounted continuation values V_i(x_{t+1}).',
    mathFormula: 'V_i(x) = max_{a_i}  [ u_i(a_i, a_{-i}; x) + δ · E[ V_i(x′) | x, a ] ]',
    assumptions: [
      'State transitions follow known deterministic or stochastic laws.',
    ],
    limitations:
      'Computing exact Markov Perfect Equilibria in complex state spaces suffers from the "curse of dimensionality," often requiring simulation or reinforcement learning approximations.',
    realWorldApps: [
      'Cricket run-chase strategy: every ball changes the state (runs needed, balls left, wickets in hand)',
      'Renewable resource extraction, R&D patent races, and central-bank monetary policy',
    ],
    simulatorId: 'cricket-strategy',
    quiz: {
      question: 'How does a Dynamic (Stochastic) Game differ from a standard Repeated Game?',
      options: [
        'Dynamic games only last one round',
        'In a dynamic game, players’ actions today alter the underlying state of the world (resources, score, capacity) in future rounds',
        'Dynamic games have no payoffs',
      ],
      correctIndex: 1,
      explanation:
        'State transitions—like wickets falling in cricket or fish stocks shrinking—mean tomorrow’s game is structurally changed by today’s choices.',
    },
    relatedSlugs: ['repeated-games', 'subgame-perfect-equilibrium', 'tragedy-of-the-commons'],
    referenceIds: ['mit-14-126', 'sep-game-theory'],
  },
];
