import { DailyChallenge, PredictScenario } from '../types';

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'dc-1',
    title: 'The Midnight Coffee Shop Price War',
    category: 'business',
    scenario:
      'You and a rival café sit across from each other on a busy street. Both charge ₹250 for a latte and earn ₹40,000/week. If you quietly cut your price to ₹180 while they stay at ₹250, you jump to ₹55,000 and they drop to ₹15,000. If both cut to ₹180, both earn only ₹24,000. You will compete on this street for the next 5 years.',
    question: 'What is your wisest long-term strategic move?',
    options: [
      {
        label: 'Cut price to ₹180 immediately',
        description: 'Grab short-term market share before they think of it.',
      },
      {
        label: 'Hold ₹250, signal quality, and match only if they cut',
        description: 'Play a reciprocal repeated-game strategy (Tit-for-Tat).',
      },
      {
        label: 'Cut price to ₹150 permanently',
        description: 'Try to bankrupt them regardless of your own losses.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Repeated Games & Tit-for-Tat',
    conceptSlug: 'repeated-games',
    theoreticalExplanation:
      'In a one-shot game, cutting price is a strictly dominant strategy (Prisoner’s Dilemma). However, because you will interact for 5 years (a high "shadow of the future"), mutual cooperation at ₹250 can be sustained as a subgame perfect equilibrium via reciprocal deterrence.',
    possibleOutcomes:
      'Cutting early triggers an immediate match, trapping both cafés at ₹24,000/week—destroying ₹16,000/week in profit for each.',
    strategicReasoning:
      'Start cooperative, make your pricing transparent, and maintain credible capacity to match any discount immediately so your rival gains nothing from undercutting.',
  },
  {
    id: 'dc-2',
    title: 'The Final-Over Yorker Dilemma',
    category: 'sports',
    scenario:
      'T20 match: 10 runs needed off 3 balls. You are the death bowler. Your yorker is your strongest weapon, holding a set batter to 0.8 expected runs if they expect a bouncer—but if the batter anticipates the yorker and steps deep in the crease, they scoop it for 4+ runs.',
    question: 'How should you plan your next three deliveries?',
    options: [
      {
        label: 'Bowl your best ball (yorker) every single delivery',
        description: 'Always rely on your highest-skill execution.',
      },
      {
        label: 'Randomize unpredictably between yorker, slower ball, and wide line',
        description: 'Use a mixed strategy so the batter cannot pre-commit.',
      },
      {
        label: 'Follow a fixed pattern: yorker, bouncer, yorker',
        description: 'Stay disciplined with a pre-planned sequence.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Mixed Strategies',
    conceptSlug: 'mixed-strategies',
    theoreticalExplanation:
      'Bowler vs. batter in the death overs is a zero-sum game with no pure-strategy Nash equilibrium. Any predictable choice—even your single best delivery—gets exploited once the batter anticipates it.',
    possibleOutcomes:
      'Pure yorkers invite premeditated ramps and deep-crease hitting. Optimal mixing keeps the batter indifferent and minimizes expected runs.',
    strategicReasoning:
      'Just as Ignacio Palacios-Huerta proved for football penalty kicks, elite competitors must mix frequencies proportionally to keep opponents guessing.',
  },
  {
    id: 'dc-3',
    title: 'The Second-Price Rare Art Auction',
    category: 'everyday',
    scenario:
      'You are bidding in a sealed-bid Vickrey (second-price) auction for a vintage watch. The highest bidder wins, but pays the second-highest bid. You genuinely value the watch at ₹80,000.',
    question: 'What bid maximizes your expected surplus?',
    options: [
      {
        label: 'Bid ₹65,000 to get a bargain',
        description: 'Shade your bid downward to avoid overpaying.',
      },
      {
        label: 'Bid exactly ₹80,000 (your true valuation)',
        description: 'Reveal your exact maximum willingness to pay.',
      },
      {
        label: 'Bid ₹95,000 to guarantee winning',
        description: 'Bid aggressively since you only pay the second-highest price.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Auction Theory & Mechanism Design',
    conceptSlug: 'auction-theory',
    theoreticalExplanation:
      'William Vickrey proved in 1961 that in a private-value second-price sealed-bid auction, bidding your exact true valuation is a weakly dominant strategy.',
    possibleOutcomes:
      'Bidding ₹65,000 never lowers the price you pay when you win, yet risks losing when the rival bids ₹72,000 (a profitable win!). Bidding ₹95,000 risks winning at ₹88,000—losing ₹8,000.',
    strategicReasoning:
      'Because your own bid only determines WHETHER you win—never HOW MUCH you pay—truthful bidding is mathematically optimal.',
  },
  {
    id: 'dc-4',
    title: 'The Split-the-Pot Ultimatum',
    category: 'everyday',
    scenario:
      'A stranger is handed ₹10,000 to split with you. They offer you ₹1,000 and keep ₹9,000. If you accept, you get ₹1,000; if you reject, both of you walk away with ₹0.',
    question: 'If YOU were the proposer instead, what offer maximizes your expected payout against a real human?',
    options: [
      {
        label: 'Offer ₹100 (the pure mathematical minimum)',
        description: 'Any rational responder prefers ₹100 over ₹0.',
      },
      {
        label: 'Offer ₹4,000–₹5,000 (a fair split)',
        description: 'Account for human fairness norms and costly punishment.',
      },
      {
        label: 'Offer ₹1,500',
        description: 'Give just enough to avoid insulting them.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Ultimatum Game & Behavioral Economics',
    conceptSlug: 'ultimatum-game',
    theoreticalExplanation:
      'Classical backward induction predicts the proposer offers the smallest positive unit and the responder accepts. In real-world experiments (Güth et al., 1982), offers below 25–30% are rejected over half the time.',
    possibleOutcomes:
      'Offering ₹4,000–₹4,500 enjoys near-100% acceptance, yielding higher expected payoff than aggressive ₹1,500 offers that get rejected half the time.',
    strategicReasoning:
      'Real players optimize for both material payoff and fairness/dignity. Anticipating behavioral retaliation is essential in salary and business negotiations.',
  },
  {
    id: 'dc-5',
    title: 'The Used Car "Lemons" Dilemma',
    category: 'business',
    scenario:
      'You are selling a meticulously maintained used car worth ₹6,00,000, while average cars of the same model on the market have hidden defects and are worth only ₹4,20,000. Buyers cannot tell good cars from bad ones just by looking.',
    question: 'How do you break the information asymmetry and get full value?',
    options: [
      {
        label: 'Write an enthusiastic ad promising "Zero issues, trust me!"',
        description: 'Use persuasive verbal assurances.',
      },
      {
        label: 'Offer a paid independent inspection + 6-month written mechanical warranty',
        description: 'Use a costly signal that lemon-sellers cannot afford to copy.',
      },
      {
        label: 'Lower your price to ₹4,50,000 to sell quickly',
        description: 'Accept the market average discount.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Signaling & Adverse Selection',
    conceptSlug: 'signaling-and-screening',
    theoreticalExplanation:
      'George Akerlof’s Market for Lemons shows that verbal claims ("cheap talk") fail because dishonest sellers copy them for free. Michael Spence showed that a credible signal must be much cheaper for a high-quality seller than a low-quality seller.',
    possibleOutcomes:
      'A warranty costs you almost nothing (your car is sound) but would bankrupt a lemon-seller. Buyers recognize this separating equilibrium and pay near ₹6,00,000.',
    strategicReasoning:
      'Whenever you hold genuine quality that others cannot verify, invent a verifiable, costly-to-fake commitment.',
  },
  {
    id: 'dc-6',
    title: 'The Group Project Free-Rider Trap',
    category: 'everyday',
    scenario:
      'Four teammates share a single grade on a major report. Every hour anyone works adds value to the whole group, but each person personally bears 100% of their own effort cost while getting only 25% of the credit.',
    question: 'What structural change best solves the free-rider problem before work begins?',
    options: [
      {
        label: 'Give a motivational speech about teamwork',
        description: 'Appeal to goodwill without changing incentives.',
      },
      {
        label: 'Split into named, individually visible deliverables with weekly check-ins',
        description: 'Transform an anonymous public good into a repeated, observable game.',
      },
      {
        label: 'Threaten to do nothing unless everyone else starts first',
        description: 'Wait for others to move.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Public Goods Games',
    conceptSlug: 'public-goods-games',
    theoreticalExplanation:
      'Anonymous public goods games collapse toward zero contribution over time because free-riding strictly dominates. Adding observability, named ownership, and repeated checkpoints shifts individual incentives toward cooperation.',
    possibleOutcomes:
      'Visible ownership attaches reputational payoffs to each section, aligning private interest with group success.',
    strategicReasoning:
      'Don’t rely solely on willpower to beat a broken incentive structure—redesign the rules (Mechanism Design).',
  },
  {
    id: 'dc-7',
    title: 'The Lost Friend in Delhi (No Phones)',
    category: 'everyday',
    scenario:
      'You and a close friend planned to meet in Connaught Place today, but both phones died before you picked an exact time or spot. You cannot communicate.',
    question: 'Where and when should you go?',
    options: [
      {
        label: 'A quiet side-lane café you once walked past',
        description: 'Pick a cozy, less crowded spot.',
      },
      {
        label: 'Central Park / Flagpole right at 12:00 PM noon',
        description: 'Choose the most salient cultural focal point.',
      },
      {
        label: 'Walk randomly around the outer circle',
        description: 'Hope to bump into each other.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Coordination Games & Focal Points',
    conceptSlug: 'coordination-games',
    theoreticalExplanation:
      'Thomas Schelling discovered that in pure coordination games with dozens of mathematically identical equilibria, humans converge remarkably well on "focal points" (Schelling points)—prominent landmarks and round times like noon.',
    possibleOutcomes:
      'Both players independently ask "Where would they expect me to expect them to go?" and converge on the single most obvious landmark.',
    strategicReasoning:
      'In coordination games, uniqueness and obviousness beat personal preference.',
  },
  {
    id: 'dc-8',
    title: 'The Stag Hunt Startup Pivot',
    category: 'business',
    scenario:
      'You and a co-founder can either build an ambitious AI platform together (huge payoff if BOTH commit fully, zero if only one commits) or safely freelance on the side (guaranteed modest income regardless of what the other does).',
    question: 'Why does the ambitious outcome often fail even when both founders prefer it?',
    options: [
      {
        label: 'Because freelancing always pays more than building a startup',
        description: 'Safe options have higher maximum payoffs.',
      },
      {
        label: 'Strategic uncertainty: if you doubt your partner’s commitment, freelancing is safer',
        description: 'Stag Hunt has two Nash equilibria—payoff-dominant vs. risk-dominant.',
      },
      {
        label: 'Because startup founders are irrational',
        description: 'It is purely a cognitive bias.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Stag Hunt',
    conceptSlug: 'stag-hunt',
    theoreticalExplanation:
      'Unlike the Prisoner’s Dilemma, mutual cooperation (Hunting Stag) IS a Nash Equilibrium in the Stag Hunt. The barrier isn’t greed—it’s fear that your partner will play it safe (Hunt Hare).',
    possibleOutcomes:
      'Without mutual trust, vesting cliffs, or shared milestones, both players retreat to the risk-dominant (Hare, Hare) equilibrium.',
    strategicReasoning:
      'In a Stag Hunt, transparent commitment devices (like founder vesting schedules and public launches) eliminate fear and unlock the high-payoff equilibrium.',
  },
  {
    id: 'dc-9',
    title: 'The Empty Market-Entry Threat',
    category: 'business',
    scenario:
      'A giant telecom incumbent warns your new startup: "If you enter our city, we will slash prices below cost and bleed both of us dry!" Once you actually build your network, accommodating you earns the giant ₹100 Cr/yr, while fighting a below-cost price war loses them ₹40 Cr/yr.',
    question: 'Should you believe their threat?',
    options: [
      {
        label: 'Yes—never challenge a giant who threatens a price war',
        description: 'Take every public warning at face value.',
      },
      {
        label: 'No—unless they have pre-committed or are protecting reputation across many cities',
        description: 'Apply Backward Induction to test credibility.',
      },
      {
        label: 'Ignore them completely in all situations',
        description: 'Incumbents never fight price wars.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Subgame Perfect Equilibrium & Credibility',
    conceptSlug: 'commitment-and-credibility',
    theoreticalExplanation:
      'In a single-market sequential game, fighting after entry is a non-credible threat: once you are in, accommodating yields +₹100 Cr vs. -₹40 Cr. However, Reinhard Selten’s Chain Store Paradox and reputation models show multi-market giants may fight early to deter future entrants.',
    possibleOutcomes:
      'Testing whether the threat is in the rival’s post-entry self-interest separates hollow bluffs from genuine deterrence.',
    strategicReasoning:
      'Never judge a threat by how loudly it is stated—judge it by the rival’s payoff at the exact moment they must carry it out.',
  },
  {
    id: 'dc-10',
    title: 'The Highway Shortcut Paradox',
    category: 'everyday',
    scenario:
      'City planners build a brand-new, ultra-fast connector bridge linking two congested commuter routes. Every individual driver now has a faster personal shortcut—so everyone switches to it.',
    question: 'What counterintuitive result can occur?',
    options: [
      {
        label: 'Average commute times strictly decrease for everyone',
        description: 'More road capacity always helps.',
      },
      {
        label: 'Every single driver’s commute can become slower than before the bridge existed',
        description: 'Braess’s Paradox: selfish Nash routing degrades collective flow.',
      },
      {
        label: 'Traffic disappears completely',
        description: 'Drivers balance perfectly across all routes.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Nash Equilibrium & Braess’s Paradox',
    conceptSlug: 'nash-equilibrium',
    theoreticalExplanation:
      'Mathematician Dietrich Braess (1968) proved that adding a zero-cost link to a network can shift the Nash Equilibrium of selfish drivers onto bottlenecked segments, making every commuter worse off.',
    possibleOutcomes:
      'Real cities including Seoul (Cheonggyecheon) and New York (42nd Street closures) observed traffic flow improve after removing certain road links.',
    strategicReasoning:
      'Individual optimization in coupled systems does not guarantee system-wide optimization.',
  },
  {
    id: 'dc-11',
    title: 'The Oilfield Common-Value Auction',
    category: 'business',
    scenario:
      'Ten energy firms independently estimate the oil reserves under an offshore block. The true value is identical for all ten firms, but each firm’s geological survey has random estimation noise. Everyone bids their own estimate.',
    question: 'What happens to the firm that wins the auction?',
    options: [
      {
        label: 'They earn average industry profits',
        description: 'Errors cancel out across ten bidders.',
      },
      {
        label: 'They likely overpaid—because winning means their estimate was the most overly optimistic',
        description: 'The Winner’s Curse (Wilson & Milgrom).',
      },
      {
        label: 'They automatically discovered more oil than rivals',
        description: 'Higher estimates imply higher reserves.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Auction Theory & Winner’s Curse',
    conceptSlug: 'auction-theory',
    theoreticalExplanation:
      'Nobel Laureates Robert Wilson and Paul Milgrom showed that in common-value auctions, winning itself is bad news: it reveals that nine other experts estimated lower values than you did.',
    possibleOutcomes:
      'Naive bidders consistently lose money; sophisticated bidders shade their bids downward more aggressively as the number of competing bidders grows.',
    strategicReasoning:
      'Always condition your valuation on the information revealed by the fact that you won.',
  },
  {
    id: 'dc-12',
    title: 'The Climate Accord Free-Rider',
    category: 'politics',
    scenario:
      'Every country benefits from a stable global climate, but cutting industrial emissions imposes local short-term economic costs while the climate benefit is shared worldwide.',
    question: 'Which mechanism best turns a global climate Prisoner’s Dilemma into stable cooperation?',
    options: [
      {
        label: 'Voluntary non-binding pledges with no trade consequences',
        description: 'Rely purely on global goodwill.',
      },
      {
        label: 'Climate clubs with transparent monitoring and carbon border tariffs on non-members',
        description: 'Link climate cooperation to enforceable trade payoffs (Nordhaus’s Climate Club).',
      },
      {
        label: 'Waiting for one country to solve it alone',
        description: 'Unilateral sacrifice.',
      },
    ],
    optimalIndex: 1,
    conceptName: 'Tragedy of the Commons & Mechanism Design',
    conceptSlug: 'tragedy-of-the-commons',
    theoreticalExplanation:
      'When cooperation is non-excludable, defection dominates. Linking emissions compliance to excludable club benefits (tariff-free trade among members, border adjustments for free riders) alters the payoff matrix so joining becomes a Nash equilibrium.',
    possibleOutcomes:
      'Mechanism design converts a fragile public-goods dilemma into a self-enforcing coalition.',
    strategicReasoning:
      'Enduring global agreements reshape incentives rather than wishing away self-interest.',
  },
];

export const PREDICT_SCENARIOS: PredictScenario[] = [
  {
    id: 'pred-1',
    title: 'The 1971 US Cigarette TV Advertising Ban',
    domain: 'Business & Economics',
    setup:
      'In 1971, the US government banned cigarette companies from advertising on television and radio. Tobacco executives had fought the ban publicly—yet right after the ban took effect, what happened to major tobacco companies’ profits?',
    options: [
      'Their profits collapsed by over 40% due to lost brand visibility',
      'Their profits actually ROSE significantly',
      'Consumers stopped smoking overnight and two major firms went bankrupt',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Major tobacco companies’ profits rose! Before the ban, rival brands were trapped in a classic Prisoner’s Dilemma: each spent hundreds of millions on TV ads largely to cancel out competitors’ ads rather than expand total demand.',
    strategicMechanism:
      'The government ban acted as an external commitment device that forced all rivals to simultaneously "Cooperate" (stop wasteful defensive ad spending), moving them from the (Defect, Defect) equilibrium to the higher-profit (Cooperate, Cooperate) outcome.',
    conceptSlug: 'prisoners-dilemma',
    lesson:
      'Sometimes an external rule that restricts everyone’s freedom actually rescues competitors from a mutually destructive arms race.',
  },
  {
    id: 'pred-2',
    title: 'The Israeli Daycare Late-Pickup Fine',
    domain: 'Behavioral Economics',
    setup:
      'Economists Uri Gneezy and Aldo Rustichini (2000) studied daycare centers in Haifa where parents occasionally arrived late to pick up children. To deter lateness, the centers introduced a small monetary fine for arriving more than 10 minutes late. What happened next?',
    options: [
      'Late pickups dropped by 75% within two weeks',
      'Late pickups nearly DOUBLED—and stayed high even after the fine was removed',
      'Late pickups remained completely unchanged',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Late pickups roughly doubled! Once a small monetary price was attached to lateness, parents stopped viewing lateness as a guilty breach of social trust and began treating it as a cheap babysitting service they were entitled to buy.',
    strategicMechanism:
      'Crowding out of intrinsic/reputational payoffs: changing the game’s payoff framing replaced a high social-guilt cost with a low financial fee—and removing the fee later couldn’t restore the original social norm.',
    conceptSlug: 'mechanism-design',
    lesson:
      'Incentives don’t operate in a vacuum. A poorly calibrated penalty can replace a strong moral norm with a weak market price.',
  },
  {
    id: 'pred-3',
    title: 'World War I Christmas Truce & "Live and Let Live"',
    domain: 'History & Politics',
    setup:
      'During WWI trench warfare, opposing British and German battalions sat facing each other across the same stretch of mud for months on end. Even against strict orders from high command, what pattern emerged in quiet sectors?',
    options: [
      'Soldiers escalated artillery fire nonstop because it was a zero-sum war',
      'Unofficial tacit truces emerged—both sides deliberately aimed artillery over heads at predictable times',
      'Only one side stopped firing while the other exploited them',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Historian Tony Ashworth and political scientist Robert Axelrod documented widespread "Live and Let Live" tacit cooperation: opposing units fired harmlessly at fixed routines, and retaliated sharply only if the other side broke the truce.',
    strategicMechanism:
      'Because the same units faced each other repeatedly (high shadow of the future), a lethal one-shot game transformed into an Iterated Prisoner’s Dilemma stabilized by Tit-for-Tat. High command eventually broke the truces by ordering random raids and rotating battalions.',
    conceptSlug: 'tit-for-tat',
    lesson:
      'Even bitter enemies can evolve stable cooperation when interactions repeat and retaliation is clear and proportional.',
  },
  {
    id: 'pred-4',
    title: 'Professional Football Penalty Kicks',
    domain: 'Sports',
    setup:
      'Economist Ignacio Palacios-Huerta analyzed 1,417 penalty kicks in top European leagues. Kickers are naturally stronger aiming to their natural side. Do professional kickers and goalkeepers become predictable, or do they match von Neumann’s mathematical Minimax predictions?',
    options: [
      'Kickers aim to their strong side 90% of the time and keepers guess randomly',
      'Both kickers and keepers mix left/right so accurately that scoring probabilities are statistically equal across sides and serially independent',
      'Goalkeepers always wait until after the ball is kicked',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Published in The Review of Economic Studies (2003), Palacios-Huerta proved that elite professionals randomize with uncanny precision: kickers’ scoring rates when aiming left vs. right were statistically indistinguishable, and consecutive kicks showed no predictable pattern.',
    strategicMechanism:
      'Mixed-Strategy Nash Equilibrium in a zero-sum game: if a kicker had a higher scoring rate on one side, the keeper would shift dives there until indifference is restored.',
    conceptSlug: 'mixed-strategies',
    lesson:
      'Through intense practice and evolutionary selection, elite athletes intuitively discover mixed-strategy equilibria without solving a single equation.',
  },
  {
    id: 'pred-5',
    title: 'OPEC Production Quotas During Oil Gluts',
    domain: 'Business & Economics',
    setup:
      'When oil prices fall, OPEC nations agree to cut production quotas so global prices rebound—which benefits every member. Yet historically, once quotas are announced, what do individual member states frequently do?',
    options: [
      'Strictly obey quotas with zero deviations for decades',
      'Quietly pump above their assigned quota, forcing cartel leaders to threaten price wars',
      'Shut down all oil exports permanently',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Chronic quota cheating has recurred throughout OPEC’s history. When prices rise because others cut back, any single member can earn massive windfall revenue by secretly pumping extra barrels—until swing producers like Saudi Arabia threaten to flood the market (Grim Trigger / Tit-for-Tat retaliation).',
    strategicMechanism:
      'Multi-player Prisoner’s Dilemma with imperfect monitoring: cartel cooperation holds only when members fear credible retaliatory flooding more than they value short-term cheating profits.',
    conceptSlug: 'repeated-games',
    lesson:
      'Cartels are inherently unstable because every member’s private incentive is to let everyone else restrict supply while they sell more.',
  },
  {
    id: 'pred-6',
    title: 'Swiss Alpine Grazing Meadows (Elinor Ostrom’s Fieldwork)',
    domain: 'Economics & Governance',
    setup:
      'Garrett Hardin’s 1968 "Tragedy of the Commons" predicted that shared grazing pastures inevitably collapse unless privatized or seized by a central government. When Nobel Laureate Elinor Ostrom studied Törbel, Switzerland—a village grazing common shared for over 500 years—what did she find?',
    options: [
      'The meadow had collapsed into barren wasteland by the 1800s',
      'The villagers sustained the pasture for centuries using strict self-governed rules tying summer grazing rights to winter hay capacity',
      'The Swiss federal army policed every cow daily',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Törbel’s communal pasture thrived for half a millennium! Villagers invented the "wintering rule" (you could only graze as many cows in summer as you could feed through winter), transparent local monitoring, and graduated fines.',
    strategicMechanism:
      'Local institutional design solved the Commons Dilemma by creating clear boundaries, low-cost monitoring, and credible community sanctions—earning Elinor Ostrom the 2009 Nobel Prize in Economics.',
    conceptSlug: 'tragedy-of-the-commons',
    lesson:
      'The Tragedy of the Commons is not destiny; well-designed local rules and accountability can sustain shared resources for centuries.',
  },
  {
    id: 'pred-7',
    title: 'Closing a Major Highway in Seoul',
    domain: 'Everyday Life & Urban Systems',
    setup:
      'In 2003, Seoul demolished the elevated Cheonggyecheon Expressway—a 6-lane highway carrying 168,000 cars daily—to restore a natural stream and park. Traffic engineers feared total city gridlock. What actually happened to city-wide travel speeds?',
    options: [
      'Commute times tripled across Seoul',
      'Traffic speeds in the surrounding network actually improved as commuters re-equilibrated',
      'Car ownership dropped to zero',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Instead of gridlock, traffic flow smoothly adapted and average travel speeds in parts of central Seoul improved alongside upgraded bus transit.',
    strategicMechanism:
      'Braess’s Paradox in reverse: removing a route that concentrated selfish Nash equilibrium traffic redistributed demand across alternative paths and transit modes.',
    conceptSlug: 'nash-equilibrium',
    lesson:
      'In strategic networks, subtracting a tempting bottleneck option can produce a better equilibrium for everyone.',
  },
  {
    id: 'pred-8',
    title: 'The "Dollar Auction" Escalation Trap',
    domain: 'Behavioral Game Theory',
    setup:
      'Economist Martin Shubik designed an auction for a single $1 bill: highest bidder wins the $1, BUT the second-highest bidder must ALSO pay their losing bid and gets nothing. Bidding starts at $0.05. How high do real university students routinely bid for a $1 bill?',
    options: [
      'Bidding stops at $0.95 because nobody would pay more than $1 for $1',
      'Bidding routinely escalates past $2, $3, or even $5 for a single $1 bill',
      'Nobody places a first bid',
    ],
    correctIndex: 1,
    whatActuallyHappened:
      'Students and executives routinely bid $2 to $5+ for a single $1 bill! Once you have bid $0.95 and your rival bids $1.00, stopping locks in a $0.95 loss, whereas bidding $1.05 looks like only a $0.05 loss—triggering an endless escalation trap.',
    strategicMechanism:
      'War of Attrition / Sunk-Cost Escalation: locally rational incremental moves create a globally ruinous spiral unless players use backward induction before ever placing the first bid.',
    conceptSlug: 'backward-induction',
    lesson:
      'The only way to win a rigged escalation game (arms races, ego-driven bidding wars) is to recognize the trap early and refuse to enter.',
  },
];
