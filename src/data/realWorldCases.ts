import { RealWorldCase } from '../types';

export const REAL_WORLD_CASES: RealWorldCase[] = [
  // ======================== EVERYDAY LIFE ========================
  {
    id: 'case-salary-negotiation',
    title: 'Salary Negotiations & The Power of Outside Options',
    category: 'everyday',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Contemporary Workplace',
    subtitle: 'Why a competing offer—and understanding the hiring manager’s cost of delay—shifts compensation dramatically.',
    whatHappened:
      'A senior engineer receives a job offer of ₹24 LPA. Instead of immediately accepting or making an unsupported demand, they benchmark market rates, secure a competing offer of ₹27 LPA, and counter-propose ₹29 LPA with a clear explanation of expected impact.',
    players: ['Job Candidate', 'Hiring Manager / Employer'],
    choicesAvailable: [
      'Candidate: Accept immediately, Bluff without leverage, or Negotiate with a verified outside option (BATNA)',
      'Employer: Hold firm, Meet partway, or Walk away and restart a costly 3-month hiring search',
    ],
    incentives:
      'The candidate wants fair market pay without burning goodwill; the employer wants top talent while staying within band and avoiding the high cost of an unfilled role.',
    possibleOutcomes: [
      'Immediate acceptance: candidate leaves ₹3–5 LPA on the table',
      'Aggressive bluff called: offer rescinded, both lose',
      'Credible BATNA negotiation: agreement near ₹28–29 LPA, both capture surplus',
    ],
    gameTheoryConcept: 'Bargaining Theory (Nash Bargaining Solution & BATNA) + Signaling',
    relatedConceptSlugs: ['bargaining-theory', 'signaling-and-screening', 'ultimatum-game'],
    whatCouldBeDifferent:
      'Without a real outside option, a candidate’s threat to walk away is non-credible; conversely, employers who lowball risk Ultimatum-style rejection and resentment.',
    broaderLesson:
      'Your share of any negotiated pie grows with your verified disagreement point (BATNA) and your patience—not with how loudly you argue.',
    referenceIds: ['nobel-1994', 'mit-14-126'],
    featured: true,
  },
  {
    id: 'case-traffic-braess',
    title: 'Seoul’s Cheonggyecheon Expressway & Rush-Hour Traffic',
    category: 'everyday',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '2003–2005',
    subtitle: 'How demolishing a 6-lane highway carrying 168,000 cars a day improved urban traffic flow.',
    whatHappened:
      'In 2003, Seoul demolished the elevated Cheonggyecheon Expressway in the city center to restore an urban stream and pedestrian park. Despite dire predictions of gridlock, central city traffic speeds improved as commuters re-equilibrated across alternative routes and upgraded public transit.',
    players: ['Tens of thousands of individual daily commuters', 'City urban planners'],
    choicesAvailable: [
      'Commuters: Take the central highway bottleneck, use alternate surface arteries, or switch to metro/bus',
      'Planners: Expand highway lanes vs. remove the bottleneck and invest in transit',
    ],
    incentives:
      'Each driver selfishly minimizes their own commute time without accounting for the delay their car imposes on every driver behind them.',
    possibleOutcomes: [
      'Selfish Nash routing on an added shortcut concentrates traffic and slows everyone (Braess’s Paradox)',
      'Removing the deceptive shortcut redistributes flow to a faster equilibrium',
    ],
    gameTheoryConcept: 'Nash Equilibrium, Congestion Games & Braess’s Paradox',
    relatedConceptSlugs: ['nash-equilibrium', 'multi-agent-strategic-interactions'],
    whatCouldBeDifferent:
      'Had Seoul simply widened the elevated highway, induced demand and Braess-like rerouting would likely have refilled congestion within months.',
    broaderLesson:
      'In interconnected networks, adding a tempting individual shortcut can degrade the collective equilibrium for every single participant.',
    referenceIds: ['sep-game-theory'],
  },
  {
    id: 'case-household-chores',
    title: 'The Household Chores & Roommate Cleanliness Standoff',
    category: 'everyday',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Everyday Domestic Life',
    subtitle: 'Why dirty dishes pile up in shared apartments—and how simple mechanism design fixes it.',
    whatHappened:
      'Two busy roommates both prefer a clean kitchen to a messy one, but neither enjoys scrubbing pans after a 10-hour workday. Each hopes the other’s tolerance for mess will break first—resulting in a week-long standoff.',
    players: ['Roommate A', 'Roommate B'],
    choicesAvailable: ['Clean the kitchen now', 'Wait and hope the other roommate cleans it'],
    incentives:
      'Getting a clean kitchen without doing the work (+5) beats sharing the work (+3), which beats doing it alone (+1), which beats living in chaos (0).',
    possibleOutcomes: [
      'One roommate always caves (asymmetric Chicken equilibrium—breeding resentment)',
      'Both wait forever in a messy kitchen',
      'Explicit alternating rotation or chore-bidding mechanism (correlated equilibrium)',
    ],
    gameTheoryConcept: 'Chicken Game (Volunteer’s Dilemma) & Correlated Equilibrium',
    relatedConceptSlugs: ['chicken-game', 'coordination-games', 'mechanism-design'],
    whatCouldBeDifferent:
      'Establishing a visible weekly rotation (or letting roommates trade chores they hate least) removes the Chicken standoff entirely.',
    broaderLesson:
      'When two caring people still end up frustrated, look for a hidden Volunteer’s Dilemma in the unspoken rules rather than blaming character.',
  },
  {
    id: 'case-queue-jumping',
    title: 'Queue Jumping, Boarding Lines & Social Norms',
    category: 'everyday',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Everyday Public Spaces',
    subtitle: 'How fragile social cooperation holds—or instantly collapses—at ticket counters and boarding gates.',
    whatHappened:
      'At a crowded transit counter without physical stanchions, passengers initially form an orderly line. The moment two people cut near the front without pushback, dozens abandon the line and surge forward—slowing down service for everyone.',
    players: ['Orderly Waiters', 'Potential Queue-Jumpers', 'Service Staff'],
    choicesAvailable: ['Wait patiently in line', 'Push ahead to the front'],
    incentives:
      'If everyone waits, service is calm and fast. If nobody enforces order, waiting patiently becomes the "sucker’s payoff."',
    possibleOutcomes: [
      'High-trust orderly queue (cooperative equilibrium supported by norms/barriers)',
      'Chaotic mob rush (mutual defection equilibrium)',
    ],
    gameTheoryConcept: 'Multi-Player Prisoner’s Dilemma & Social Norms',
    relatedConceptSlugs: ['prisoners-dilemma', 'public-goods-games', 'reputation-and-trust'],
    whatCouldBeDifferent:
      'Simple physical mechanism design—serpentine rope barriers and numbered digital tokens—eliminates the payoff of cutting in line altogether.',
    broaderLesson:
      'Good physical and institutional design makes cooperation effortless so decent people aren’t punished for following the rules.',
  },

  // ======================== BUSINESS & ECONOMICS ========================
  {
    id: 'case-coke-vs-pepsi',
    title: 'Coca-Cola vs. Pepsi: The Multi-Billion Dollar Advertising Dilemma',
    category: 'business',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1970s–Present',
    subtitle: 'Why two beverage giants spend billions every year largely to cancel out each other’s campaigns.',
    whatHappened:
      'For decades, Coca-Cola and PepsiCo have each spent billions annually on celebrity endorsements, Super Bowl/IPL ads, and retail promotions. While total cola consumption in mature markets barely grows, neither brand can unilaterally cut ad spend without handing market share to the other.',
    players: ['The Coca-Cola Company', 'PepsiCo'],
    choicesAvailable: ['High Advertising Budget', 'Low Advertising Budget'],
    incentives:
      'If both advertise lightly, both keep similar market shares with much higher profits. Yet if one stays quiet while the other saturates TV and cricket broadcasts, the advertiser captures lucrative market share.',
    possibleOutcomes: [
      '(Low Ad, Low Ad): High profits for both (~$5B each in simplified model)',
      '(High Ad, Low Ad): Advertiser surges while quiet rival collapses',
      '(High Ad, High Ad): Unique Nash Equilibrium—both spend heavily and earn lower net profits',
    ],
    gameTheoryConcept: 'Prisoner’s Dilemma in Oligopoly Competition',
    relatedConceptSlugs: ['prisoners-dilemma', 'dominant-strategies', 'repeated-games'],
    whatCouldBeDifferent:
      'Antitrust law rightly forbids rivals from colluding to freeze ad budgets; instead, both firms gradually differentiated into broader snack, hydration, and energy portfolios to escape head-on zero-sum cola battles.',
    broaderLesson:
      'In mature duopolies, rational defensive spending often traps rivals in a high-cost arms race that primarily benefits media platforms.',
    referenceIds: ['yale-econ-159'],
    featured: true,
  },
  {
    id: 'case-apple-vs-samsung',
    title: 'Apple vs. Samsung: Co-opetition, Patents & Ecosystem Lock-In',
    category: 'business',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '2011–Present',
    subtitle: 'How two of the fiercest smartphone rivals on Earth simultaneously do billions in business together.',
    whatHappened:
      'Beginning in 2011, Apple and Samsung fought a seven-year global patent war across dozens of courtrooms while battling fiercely for flagship smartphone dominance. Yet simultaneously, Samsung Display and Samsung Semiconductor remained one of Apple’s largest critical suppliers of OLED screens and memory chips.',
    players: ['Apple Inc.', 'Samsung Electronics'],
    choicesAvailable: [
      'Pure Hostility: Sever supply ties and fight total legal war',
      'Co-opetition: Compete fiercely in retail smartphones while cooperating on high-margin component supply',
    ],
    incentives:
      'Apple needed world-leading OLED scale; Samsung’s component division earned billions supplying iPhones even when iPhones beat Galaxy phones.',
    possibleOutcomes: [
      'Full boycott: Apple suffers supply shortages, Samsung loses its biggest display customer',
      'Co-opetition equilibrium: Both earn massive profits by separating component partnership from retail rivalry',
    ],
    gameTheoryConcept: 'Co-opetition & Non-Zero-Sum Repeated Games',
    relatedConceptSlugs: ['cooperation-vs-competition', 'repeated-games', 'bargaining-theory'],
    whatCouldBeDifferent:
      'Apple gradually diversified suppliers (LG Display, BOE, TSMC) to improve its bargaining BATNA and avoid single-supplier hold-up.',
    broaderLesson:
      'Strategic maturity means recognizing when your fiercest competitor is also your most valuable partner.',
  },
  {
    id: 'case-opec-quotas',
    title: 'OPEC Production Quotas & Cartel Cheating',
    category: 'business',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1973–Present (Notable crises: 1986, 2014, 2020)',
    subtitle: 'Why oil-producing nations agree to restrict supply—and why members repeatedly cheat.',
    whatHappened:
      'OPEC+ coordinates crude oil output cuts to support global prices. Repeatedly—such as in 1985–86 and March 2020—individual members pumped above agreed quotas to capture high prices on extra barrels, prompting swing producer Saudi Arabia to retaliate by flooding the market and crashing prices to restore discipline.',
    players: ['Saudi Arabia (Swing Producer)', 'Other OPEC+ Member States', 'Non-OPEC Producers (e.g., US Shale)'],
    choicesAvailable: ['Honor assigned production quota (Cooperate)', 'Secretly overproduce (Defect)'],
    incentives:
      'If everyone restricts supply, oil prices rise and all members prosper. Yet at high prices, any single member earns an enormous windfall by secretly selling extra barrels.',
    possibleOutcomes: [
      'Quota discipline: Elevated oil prices and steady revenue',
      'Widespread cheating → Retaliatory price war (March 2020 crash) → Painful renegotiation',
    ],
    gameTheoryConcept: 'Repeated Prisoner’s Dilemma, Grim Trigger / Tit-for-Tat Retaliation',
    relatedConceptSlugs: ['repeated-games', 'tit-for-tat', 'prisoners-dilemma'],
    whatCouldBeDifferent:
      'Independent tanker-tracking satellites reduced imperfect monitoring, making quota cheating far harder to hide.',
    broaderLesson:
      'Cartels survive only when monitoring is transparent and the threat of retaliatory flooding is genuinely credible.',
    referenceIds: ['nobel-2005'],
  },
  {
    id: 'case-airline-price-wars',
    title: 'Airline Fare Wars & Transparent Price-Matching',
    category: 'business',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1992 US Airline Fare War & Modern Dynamic Pricing',
    subtitle: 'Why cutting airfares triggers instant retaliation—and how airlines segment business vs. leisure flyers.',
    whatHappened:
      'In 1992, American Airlines introduced simplified "Value Pricing" fares, which rivals Northwest and TWA immediately undercut, sparking a brutal summer fare war that wiped out billions in industry profits. Modern airlines use real-time fare visibility (so any cut is matched within minutes) and screening menus (Saturday-night stays, non-refundable tickets) to separate price-sensitive tourists from urgent business travelers.',
    players: ['Major Full-Service Carriers', 'Low-Cost Challengers'],
    choicesAvailable: ['Maintain profitable fares', 'Slash fares to grab load factor', 'Segment via fare classes (Screening)'],
    incentives:
      'An empty airline seat expires with zero value at takeoff—creating relentless short-term temptation to discount.',
    possibleOutcomes: [
      'Unchecked Bertrand price war: fares fall toward marginal fuel cost, industry loses money',
      'Transparent matching + fare-class screening: rivals deter price cuts and extract higher revenue from urgent flyers',
    ],
    gameTheoryConcept: 'Bertrand Competition, Repeated Games & Screening',
    relatedConceptSlugs: ['repeated-games', 'signaling-and-screening', 'commitment-and-credibility'],
    whatCouldBeDifferent:
      'Clear capacity discipline and differentiated service tiers outperform suicidal across-the-board fare slashing.',
    broaderLesson:
      'When products look identical and prices are transparent, pure price competition destroys industry profitability unless firms differentiate or establish credible restraint.',
  },

  // ======================== POLITICS & INTERNATIONAL RELATIONS ========================
  {
    id: 'case-cuban-missile-crisis',
    title: 'The 1962 Cuban Missile Crisis: Nuclear Brinkmanship',
    category: 'politics',
    evidenceType: 'Documented Historical Event',
    yearOrEra: 'October 1962',
    subtitle: 'Thirteen days on the edge of the ultimate Chicken Game—and how a face-saving exit averted catastrophe.',
    whatHappened:
      'When US reconnaissance discovered Soviet nuclear missiles in Cuba, President Kennedy and Premier Khrushchev entered a 13-day standoff. Rather than launching an immediate airstrike, Kennedy imposed a naval "quarantine" (raising risk incrementally—Schelling’s brinkmanship) while back-channel diplomacy secretly traded Soviet withdrawal from Cuba for a US pledge not to invade Cuba and a quiet removal of US Jupiter missiles from Turkey.',
    players: ['United States (Kennedy Administration)', 'Soviet Union (Khrushchev Leadership)'],
    choicesAvailable: ['Escalate militarily (Stay Straight)', 'Negotiate phased de-escalation (Swerve with face-saving off-ramp)'],
    incentives:
      'Neither superpower wanted nuclear annihilation (-1000, -1000), yet neither could afford domestic and global humiliation from unilateral capitulation.',
    possibleOutcomes: [
      'Mutual escalation: Catastrophic nuclear war',
      'Secret reciprocal compromise: Both leaders preserved domestic credibility while pulling back from the brink',
    ],
    gameTheoryConcept: 'Chicken Game, Brinkmanship & Credible Off-Ramps',
    relatedConceptSlugs: ['chicken-game', 'commitment-and-credibility', 'bargaining-theory'],
    whatCouldBeDifferent:
      'Without the secret back-channel "golden bridge" (Jupiter missiles in Turkey), Khrushchev might have been politically unable to back down. Afterwards, the two nations installed the Moscow–Washington Hotline to reduce miscalculation.',
    broaderLesson:
      'In a high-stakes Chicken standoff, always leave your opponent a dignified off-ramp—cornering a rival with no exit makes collision far more likely.',
    referenceIds: ['schelling-1960', 'nobel-2005'],
    featured: true,
  },
  {
    id: 'case-climate-accords',
    title: 'Global Climate Agreements (Kyoto & Paris Accord)',
    category: 'politics',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1997–Present',
    subtitle: 'Why nearly every nation agrees climate stability matters, yet emissions targets remain difficult to enforce.',
    whatHappened:
      'International treaties from Kyoto (1997) to Paris (2015) sought coordinated global carbon reductions. While Paris achieved near-universal sign-on through flexible voluntary pledges (NDCs), enforcement relies largely on transparency and peer pressure rather than binding sanctions—leaving persistent free-rider temptation.',
    players: ['190+ Sovereign Nations (Industrialized & Developing Economies)'],
    choicesAvailable: ['Invest heavily in rapid decarbonization (Cooperate)', 'Delay costly cuts while hoping others cut (Free-Ride)'],
    incentives:
      'A stable global climate is a pure public good—every nation benefits regardless of who cuts—while transition costs are borne locally and immediately.',
    possibleOutcomes: [
      'Voluntary pledges without trade linkage: Chronic under-provision',
      'Climate Clubs + Carbon Border Adjustments (e.g., EU CBAM): Linking trade access to emissions shifts payoffs toward cooperation',
    ],
    gameTheoryConcept: 'Tragedy of the Commons, Public Goods Game & Mechanism Design',
    relatedConceptSlugs: ['tragedy-of-the-commons', 'public-goods-games', 'mechanism-design'],
    whatCouldBeDifferent:
      'Nobel Laureate William Nordhaus proposed "Climate Clubs" with uniform tariffs on non-members, turning an unenforceable global public good into an incentive-compatible trade equilibrium.',
    broaderLesson:
      'Global collective-action problems rarely resolve through moral appeals alone; durable treaties reshape economic payoffs so clean technology and compliance win on self-interest.',
    referenceIds: ['nobel-2009', 'ostrom-1990'],
  },
  {
    id: 'case-trade-tariffs',
    title: 'International Trade Tariff Escalations',
    category: 'politics',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1930 Smoot-Hawley Act & Modern Trade Disputes',
    subtitle: 'How domestic political incentives pull trading partners into mutually costly tariff wars.',
    whatHappened:
      'In 1930, the US passed the Smoot-Hawley Tariff Act raising duties on over 20,000 imported goods. Trading partners swiftly retaliated with reciprocal tariffs, shrinking global trade sharply during the Great Depression. Modern trade rules (GATT/WTO) were specifically engineered to lock nations out of this Prisoner’s Dilemma.',
    players: ['Exporting & Importing Sovereign Nations'],
    choicesAvailable: ['Maintain Open Low-Tariff Trade (Cooperate)', 'Impose Protective Tariffs (Defect)'],
    incentives:
      'Unilateral tariffs can temporarily shield politically influential domestic industries, but mutual tariffs raise consumer prices and crush export sectors on both sides.',
    possibleOutcomes: [
      '(Open Trade, Open Trade): High mutual growth and lower consumer costs',
      '(Tariff War, Tariff War): Shrinking trade volume and deadweight loss for both economies',
    ],
    gameTheoryConcept: 'Prisoner’s Dilemma & Institutional Commitment (WTO)',
    relatedConceptSlugs: ['prisoners-dilemma', 'repeated-games', 'commitment-and-credibility'],
    whatCouldBeDifferent:
      'Reciprocal dispute-settlement institutions allow calibrated Tit-for-Tat responses without spiraling into total trade collapse.',
    broaderLesson:
      'International trade institutions act as commitment devices that help nations resist short-term protectionist temptation.',
  },

  // ======================== SPORTS (SPECIAL CRICKET FOCUS) ========================
  {
    id: 'case-cricket-death-overs',
    title: 'Cricket Death Overs: The Bowler–Batter Mixed Strategy Duel',
    category: 'sports',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Modern T20 & IPL Cricket',
    subtitle: 'Why Jasprit Bumrah and elite death bowlers must mathematically randomize yorkers, slower balls, and bouncers.',
    whatHappened:
      'With 18 runs needed off the final over of a T20 match, a set power-hitter anticipates the bowler’s trademark yorker by standing deep in the crease. If the bowler bowls predictable yorkers every ball, the batter turns them into full tosses or scoops them behind square. Elite death bowlers mix yorkers, dipping slower balls, wide-outside-off cutters, and sharp bouncers in unpredictable sequences.',
    players: ['Death-Overs Bowler & Captain', 'Set Striker Batter'],
    choicesAvailable: [
      'Bowler: Wide Yorker, Off-Cutter Slower Ball, Sharp Bouncer, Straight Yorker',
      'Batter: Deep-Crease Loft, Ramp/Scoop, Stand Tall & Pull, Access Off-Side Gaps',
    ],
    incentives:
      'Zero-sum contest: the batter maximizes expected runs while avoiding dismissal; the bowler minimizes runs and maximizes wicket probability.',
    possibleOutcomes: [
      'Predictable bowling: Batter pre-commits and averages 2.5+ runs/ball',
      'Mixed-Strategy Nash Equilibrium: Bowler varies pace and length at optimal frequencies, holding expected runs to ~1.2–1.5/ball with high wicket pressure',
    ],
    gameTheoryConcept: 'Zero-Sum Games & Mixed Strategy Nash Equilibrium',
    relatedConceptSlugs: ['mixed-strategies', 'zero-sum-vs-non-zero-sum', 'dynamic-games'],
    whatCouldBeDifferent:
      'Video analytics now reveal subtle bowling tendencies (e.g., bowling a slower ball 70% of the time right after being hit for a six)—allowing smart batters to exploit non-equilibrium patterns.',
    broaderLesson:
      'In high-speed adversarial duels, even your single strongest weapon fails if it becomes predictable. True mastery lies in optimal randomization.',
    referenceIds: ['palacios-huerta-2003'],
    featured: true,
  },
  {
    id: 'case-cricket-captaincy-field',
    title: 'Cricket Captaincy: Attacking vs. Defensive Field Placements',
    category: 'sports',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Test, ODI & T20 Cricket',
    subtitle: 'How field placements reshape the batter’s payoff matrix—and why taking wickets is often the best defense.',
    whatHappened:
      'In the middle overs of an ODI or a tight Test session, a captain faces a classic trade-off: pack close-in catching fielders (slips, short leg, silly point) to maximize wicket probability while leaving boundary gaps open, or spread fielders to the boundary rope to dry up fours while allowing easy singles and reducing dismissal chances.',
    players: ['Fielding Captain', 'Batting Partnership'],
    choicesAvailable: [
      'Captain: Attacking Catching Field vs. Defensive Boundary-Saving Field',
      'Batter: Counter-Attacking Strokes vs. Patient Strike Rotation',
    ],
    incentives:
      'Every wicket shifts the dynamic state of the innings (exposing lower-order batters), whereas conceding easy singles releases scoreboard pressure.',
    possibleOutcomes: [
      'Attacking field vs. cautious batter: Builds dot-ball pressure and forces false shots',
      'Attacking field vs. fearless counter-attack: High variance—either early wickets or rapid boundaries',
      'Defensive field vs. set batter: Low boundary risk, but lets the batter settle effortlessly',
    ],
    gameTheoryConcept: 'Dynamic State Games, Best Responses & Risk–Reward Trade-offs',
    relatedConceptSlugs: ['best-responses', 'dynamic-games', 'sequential-games'],
    whatCouldBeDifferent:
      'Great captains (like MS Dhoni, Pat Cummins, or Rohit Sharma) adjust fields dynamically to the match state—attacking fiercely when a new batter arrives at the crease before their eye is in.',
    broaderLesson:
      'Field placement isn’t passive protection—it is a strategic tool that changes your opponent’s payoffs to tempt them into lower-percentage risks.',
  },
  {
    id: 'case-cricket-toss-chasing',
    title: 'Batting First vs. Chasing in T20 Cricket: Information vs. Scoreboard Pressure',
    category: 'sports',
    evidenceType: 'Empirical Study',
    yearOrEra: 'Modern Day-Night T20 & IPL',
    subtitle: 'The ultimate sequential game: why captains overwhelmingly choose to bowl first under lights.',
    whatHappened:
      'In day-night T20 cricket (such as the IPL and World Cups), captains winning the toss overwhelmingly elect to field first. Chasing grants perfect target information (knowing the exact required run rate every ball) and often benefits from evening dew making the ball harder for bowlers to grip—a powerful second-mover advantage. Conversely, in high-pressure World Cup finals on dry pitches, setting a steep target exploits psychological scoreboard pressure.',
    players: ['Toss-Winning Captain', 'Opposing Captain'],
    choicesAvailable: ['Bat First (Set Target — First Mover)', 'Bowl First (Chase Target — Second Mover)'],
    incentives:
      'Maximize win probability given pitch deterioration, evening dew, and pacing information.',
    possibleOutcomes: [
      'Chasing with dew: Second-mover informational edge lets batters calibrate risk ball-by-ball',
      'Batting first on a slowing pitch: First-mover advantage locks in runs before conditions worsen',
    ],
    gameTheoryConcept: 'Sequential Games: First-Mover vs. Second-Mover Advantage',
    relatedConceptSlugs: ['sequential-games', 'dynamic-games', 'information-asymmetry'],
    whatCouldBeDifferent:
      'Teams batting first must carefully estimate "par score" under uncertainty—undershooting invites an easy chase, while reckless overshooting risks collapsing early.',
    broaderLesson:
      'Moving second is often superior when uncertainty is high, because observing the first mover’s exact target lets you optimize risk dynamically.',
  },
  {
    id: 'case-penalty-shootouts',
    title: 'Football Penalty Shootouts: Empirical Proof of Minimax',
    category: 'sports',
    evidenceType: 'Empirical Study',
    yearOrEra: '2003 (1,417 Professional Matches)',
    subtitle: 'Ignacio Palacios-Huerta’s landmark study proving elite athletes naturally compute Nash Equilibria.',
    whatHappened:
      'Analyzing 1,417 penalty kicks from top European leagues, economist Ignacio Palacios-Huerta tested von Neumann’s Minimax theorem on real high-stakes data. Because the ball reaches the goal in ~0.3 seconds, kicker and keeper effectively move simultaneously. He found that kickers and goalkeepers mixed left/right choices so precisely that scoring probabilities were statistically identical regardless of side (~80% overall), with zero predictable streaks.',
    players: ['Penalty Kicker', 'Goalkeeper'],
    choicesAvailable: ['Kick / Dive Natural Side', 'Kick / Dive Opposite Side', 'Center'],
    incentives:
      'Pure zero-sum battle: kicker wants to mismatch the keeper’s dive; keeper wants to match it.',
    possibleOutcomes: [
      'Any bias toward a favorite corner gets scouted and punished',
      'Equilibrium mixing yields ~80.1% conversion rate with identical expected value left vs. right',
    ],
    gameTheoryConcept: 'Mixed Strategy Nash Equilibrium & von Neumann Minimax Theorem',
    relatedConceptSlugs: ['mixed-strategies', 'matching-pennies', 'zero-sum-vs-non-zero-sum'],
    whatCouldBeDifferent:
      'Interestingly, Palacios-Huerta noted kickers rarely shoot dead center (~7.5%) despite high scoring odds, partly due to psychological fear of looking foolish if the keeper stands still.',
    broaderLesson:
      'Competitive pressure acts like an evolutionary solver—forcing top performers to play near-optimal mixed strategies.',
    referenceIds: ['palacios-huerta-2003', 'vnm-1944'],
    featured: true,
  },
  {
    id: 'case-tennis-serve',
    title: 'Wimbledon Tennis Serves: Walker & Wooders’ Minimax Study',
    category: 'sports',
    evidenceType: 'Empirical Study',
    yearOrEra: '2001 (Grand Slam Finals)',
    subtitle: 'Why Grand Slam champions mix serves to the forehand and backhand—even when one return is weaker.',
    whatHappened:
      'Economists Mark Walker and John Wooders (American Economic Review, 2001) examined serve directions in classic Wimbledon finals (including McEnroe, Borg, Sampras, and Agassi). Even when a receiver had a visibly weaker backhand, servers couldn’t serve exclusively there—doing so let the receiver cheat left and crush returns. Top players mixed serves so their win rates on wide vs. T serves equalized, closely matching Minimax theory.',
    players: ['Server', 'Receiver'],
    choicesAvailable: ['Serve Wide vs. Serve Down the T', 'Anticipate Wide vs. Anticipate T'],
    incentives:
      'Zero-sum point outcome where disguising serve placement neutralizes the receiver’s anticipation.',
    possibleOutcomes: [
      'Predictable targeting of a weak side fails once the receiver shifts position',
      'Equilibrium mixing keeps win probability equal across both serve zones',
    ],
    gameTheoryConcept: 'Mixed Strategies & Indifference Principle',
    relatedConceptSlugs: ['mixed-strategies', 'zero-sum-vs-non-zero-sum'],
    whatCouldBeDifferent:
      'Walker and Wooders found one subtle human flaw: pros switched serve directions slightly too often (negative autocorrelation), trying to "look random" instead of being truly independent.',
    broaderLesson:
      'True randomness includes streaks; artificially alternating makes you predictable to a sharp observer.',
  },

  // ======================== TECHNOLOGY ========================
  {
    id: 'case-ai-development-race',
    title: 'The Frontier AI Development Race & Safety Coordination',
    category: 'technology',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: '2023–Present',
    subtitle: 'Why competing AI labs face a classic Stag Hunt / Prisoner’s Dilemma between speed and safety testing.',
    whatHappened:
      'Leading AI laboratories race to train ever-more-capable frontier models. Every lab benefits if the industry maintains rigorous safety evaluations and avoids catastrophic failures, yet any single lab that pauses unilaterally risks losing market leadership, talent, and capital to faster rivals.',
    players: ['Frontier AI Labs', 'Open-Weight Developers', 'National Regulators'],
    choicesAvailable: [
      'Invest heavily in thorough safety evaluations before release (Cooperate)',
      'Ship fastest possible without waiting for shared safety standards (Defect)',
    ],
    incentives:
      'Winner-take-most platform dynamics reward first-to-market speed, while systemic safety risks are shared across the entire industry and society.',
    possibleOutcomes: [
      'Unregulated race to the bottom: Rushed releases and elevated systemic risk',
      'Shared third-party safety evaluations & verifiable compute standards: Shifts payoffs toward coordinated safe deployment',
    ],
    gameTheoryConcept: 'Prisoner’s Dilemma / Stag Hunt & Mechanism Design',
    relatedConceptSlugs: ['stag-hunt', 'prisoners-dilemma', 'mechanism-design'],
    whatCouldBeDifferent:
      'Independent third-party benchmarks, transparent incident reporting, and international verification treaties reduce strategic fear so labs can prioritize safety without falling behind.',
    broaderLesson:
      'When competitive speed threatens shared safety, voluntary goodwill rarely suffices—verifiable industry-wide rules protect everyone.',
    featured: true,
  },
  {
    id: 'case-platform-network-effects',
    title: 'Tech Platform Competition & Network Effects (Messaging & Marketplaces)',
    category: 'technology',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '2000s–Present',
    subtitle: 'Why one messaging app or marketplace dominates an entire country even when better alternatives exist.',
    whatHappened:
      'Platforms like WhatsApp, UPI, YouTube, and LinkedIn grew into near-universal standards not merely because of features, but because of network effects: each new user makes the platform more valuable for every existing user. Competitors with superior privacy or UI frequently struggle to pull users away because nobody wants to sit in an empty app.',
    players: ['Incumbent Platform', 'Challenger App', 'Millions of Users'],
    choicesAvailable: ['Stay on dominant incumbent network', 'Switch to challenger platform'],
    incentives:
      'Users prioritize being where their friends, family, and merchants already are—creating a massive multi-player coordination game.',
    possibleOutcomes: [
      'Lock-in equilibrium on incumbent platform',
      'Tipping point cascade if a challenger unlocks a niche cluster or interoperability mandate lowers switching costs',
    ],
    gameTheoryConcept: 'Coordination Games, Tipping Points & Multi-Agent Network Effects',
    relatedConceptSlugs: ['coordination-games', 'multi-agent-strategic-interactions'],
    whatCouldBeDifferent:
      'Open protocols (like India’s UPI and email/SMTP) break winner-take-all lock-in by letting users on different apps seamlessly transact with one another.',
    broaderLesson:
      'In networked markets, coordinating expectations matters as much as building a better product.',
  },
  {
    id: 'case-open-source-vs-proprietary',
    title: 'Open-Source vs. Proprietary Software (Linux, Chromium, PyTorch)',
    category: 'technology',
    evidenceType: 'Documented Historical Event',
    yearOrEra: '1991–Present',
    subtitle: 'Why fierce corporate rivals pour billions of engineering hours into free open-source software.',
    whatHappened:
      'Tech giants including Google, Meta, Microsoft, and IBM spend billions employing engineers to contribute freely to Linux, Kubernetes, React, and PyTorch. At first glance, giving away code seems like a Public Goods free-rider disaster—yet open-source thrives.',
    players: ['Competing Tech Enterprises', 'Independent Maintainers'],
    choicesAvailable: ['Build expensive closed-source infrastructure alone', 'Co-develop shared open-source infrastructure and monetize complements'],
    incentives:
      'Commoditizing a shared layer (like the OS or ML framework) lowers every firm’s R&D cost, denies any single rival monopoly control, and expands demand for each firm’s proprietary cloud/hardware complements.',
    possibleOutcomes: [
      'Fragmented closed silos: Duplicated cost and slower ecosystem growth',
      'Open-source co-opetition: Shared standard lowers costs for all while firms compete on cloud scale, enterprise support, and products',
    ],
    gameTheoryConcept: 'Public Goods, Co-opetition & Strategic Complements',
    relatedConceptSlugs: ['cooperation-vs-competition', 'public-goods-games', 'coalition-formation'],
    whatCouldBeDifferent:
      'Critical tiny open-source libraries maintained by a single unpaid volunteer still suffer from free-riding (as seen in Heartbleed / Log4j)—requiring dedicated foundation funding.',
    broaderLesson:
      'Open collaboration succeeds commercially when sharing the foundation makes your unique complementary business more valuable.',
  },
  {
    id: 'case-cybersecurity-defense',
    title: 'Cybersecurity: The Asymmetric Attacker–Defender Game',
    category: 'technology',
    evidenceType: 'Theoretical Illustration',
    yearOrEra: 'Modern Digital Infrastructure',
    subtitle: 'Why defenders use honeypots, bug bounties, and randomized patching against strategic adversaries.',
    whatHappened:
      'Enterprise security teams must defend hundreds of endpoints on a finite budget, while attackers only need to exploit one unguarded vulnerability. Static defense checklists fail because attackers observe and route around fixed defenses.',
    players: ['Security Defender (Blue Team)', 'Adversary / Threat Actor (Red Team)'],
    choicesAvailable: [
      'Defender: Allocate monitoring across servers, deploy deceptive honeypots, offer bug bounties',
      'Attacker: Probe high-value databases, target phishing endpoints, or stand down',
    ],
    incentives:
      'Adversarial Stackelberg security game: defenders move first by deploying visible and hidden controls; attackers observe and strike the softest profitable target.',
    possibleOutcomes: [
      'Static predictable defense: Attackers reliably bypass known rules',
      'Randomized patrols + deception (honeypots) + bug bounties: Raises attacker cost and uncertainty while converting ethical hackers into allies',
    ],
    gameTheoryConcept: 'Stackelberg Security Games, Mixed Strategies & Mechanism Design',
    relatedConceptSlugs: ['mixed-strategies', 'sequential-games', 'mechanism-design'],
    whatCouldBeDifferent:
      'Bug bounty programs brilliantly apply Mechanism Design—paying ethical researchers to report flaws rather than letting vulnerabilities enter black markets.',
    broaderLesson:
      'Against an intelligent adversary, unpredictability and aligned incentives (like bug bounties) outperform static walls.',
  },
];
