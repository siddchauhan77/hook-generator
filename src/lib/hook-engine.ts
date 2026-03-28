// Hook Engine — generates hooks from the 8 psychological triggers x 35 tactics taxonomy

export type Trigger =
  | "Pattern Interrupt"
  | "Identity Call-Out"
  | "Pain Agitation"
  | "Curiosity Gap"
  | "Social Proof"
  | "Contrarian"
  | "Aspiration"
  | "Urgency";

export type AwarenessStage =
  | "Unaware"
  | "Problem-Aware"
  | "Solution-Aware"
  | "Product-Aware"
  | "Most-Aware";

export type Tactic =
  | "Aspirational" | "Authority" | "Bold Claim" | "Confession"
  | "Contrast" | "Contrarian" | "Curiosity" | "Demographic Callout"
  | "Direct Address" | "Directive" | "FOMO" | "How To"
  | "If Then" | "Listicle" | "Myth Busting" | "Question"
  | "Reasons Why" | "Relatability" | "Reverse Psychology"
  | "Shocking Statement" | "Social Proof" | "Statistic"
  | "Storytelling" | "Urgency" | "Warning";

export interface GeneratedHook {
  id: string;
  text: string;
  trigger: Trigger;
  tactic: Tactic;
  awarenessStage: AwarenessStage;
}

export const TRIGGER_META: Record<Trigger, { color: string; emoji: string; description: string }> = {
  "Pattern Interrupt":  { color: "accent-purple", emoji: "\u26A1", description: "Break mental autopilot" },
  "Identity Call-Out":  { color: "accent-blue",   emoji: "\uD83C\uDFAF", description: "Make the right people self-select" },
  "Pain Agitation":     { color: "accent-red",    emoji: "\uD83D\uDD25", description: "Mirror their internal monologue" },
  "Curiosity Gap":      { color: "accent-cyan",   emoji: "\uD83D\uDD0D", description: "Create an open loop" },
  "Social Proof":       { color: "accent-green",  emoji: "\u2B50", description: "Real people, real results" },
  "Contrarian":         { color: "accent-orange", emoji: "\uD83D\uDCA1", description: "Challenge a held belief" },
  "Aspiration":         { color: "accent-pink",   emoji: "\u2728", description: "Show what's possible" },
  "Urgency":            { color: "accent-yellow", emoji: "\u23F0", description: "Make inaction feel costly" },
};

export const AWARENESS_STAGES: AwarenessStage[] = [
  "Unaware", "Problem-Aware", "Solution-Aware", "Product-Aware", "Most-Aware",
];

// Template bank — {product}, {persona}, {pain} are interpolated
const HOOK_TEMPLATES: Record<Trigger, { tactic: Tactic; templates: string[] }[]> = {
  "Pattern Interrupt": [
    { tactic: "Contrarian", templates: [
      "Stop using {product}. No, seriously.",
      "Everything you know about {pain} is wrong.",
      "Your {persona} routine is making {pain} worse.",
    ]},
    { tactic: "Shocking Statement", templates: [
      "I spent $0 on {product} last month and got the best results ever.",
      "The {product} industry doesn't want you to know this.",
    ]},
    { tactic: "Directive", templates: [
      "Stop wasting money on {product} that doesn't work.",
      "Delete every {product} in your {persona} routine. Start over.",
    ]},
  ],
  "Identity Call-Out": [
    { tactic: "Demographic Callout", templates: [
      "If you're a {persona} dealing with {pain}, watch this.",
      "This is for the {persona} who's tried everything for {pain}.",
      "Attention every {persona} who's given up on fixing {pain}.",
    ]},
    { tactic: "If Then", templates: [
      "If you've been a {persona} for more than a year, you need to hear this.",
      "If {pain} keeps you up at night, this changes everything.",
    ]},
    { tactic: "Direct Address", templates: [
      "Hey you — the {persona} pretending {pain} isn't a problem.",
      "Stop scrolling if you're a {persona} who's sick of {pain}.",
    ]},
  ],
  "Pain Agitation": [
    { tactic: "Relatability", templates: [
      "You've tried every {product} and {pain} is still there.",
      "The worst part about {pain} isn't the {pain} itself. It's pretending it doesn't bother you.",
      "POV: You're a {persona} who just spent another $200 on {product} that didn't work.",
    ]},
    { tactic: "Storytelling", templates: [
      "I spent 3 years as a {persona} fighting {pain}. Here's what nobody told me.",
      "Last Tuesday I almost gave up on fixing {pain}. Then this happened.",
    ]},
    { tactic: "Warning", templates: [
      "Don't buy another {product} until you understand why {pain} keeps coming back.",
      "If you're a {persona}, this is the mistake that's keeping {pain} alive.",
    ]},
  ],
  "Curiosity Gap": [
    { tactic: "Curiosity", templates: [
      "Nobody's talking about this {product} update.",
      "The thing about {pain} that every {product} brand gets wrong.",
      "Wait until you see what happened when I changed my {product} strategy...",
    ]},
    { tactic: "How To", templates: [
      "How to fix {pain} without spending a fortune on {product}.",
      "The 3-minute {product} hack every {persona} should know.",
    ]},
    { tactic: "Listicle", templates: [
      "5 {product} mistakes that make {pain} 10x worse.",
      "3 things every {persona} gets wrong about {pain}.",
    ]},
  ],
  "Social Proof": [
    { tactic: "Social Proof", templates: [
      "10,000 {persona}s switched to this {product} last month. Here's why.",
      "I've been a {persona} dealing with {pain} since I was 15. Here's what finally worked at 29.",
      "She solved {pain} in 6 weeks. Here's exactly what she did.",
    ]},
    { tactic: "Statistic", templates: [
      "93% of {persona}s report less {pain} within 30 days.",
      "4 out of 5 {persona}s said this was the only {product} that actually worked.",
    ]},
    { tactic: "Authority", templates: [
      "Recommended by the top experts in {product}.",
      "The {product} that {persona} professionals actually use behind closed doors.",
    ]},
  ],
  "Contrarian": [
    { tactic: "Myth Busting", templates: [
      "The popular {product} everyone recommends? It's making {pain} worse.",
      "{product} is the reason your {pain} keeps coming back.",
      "Your favorite {product} influencer is lying to you about {pain}.",
    ]},
    { tactic: "Contrarian", templates: [
      "I'm a {persona} who stopped using {product} entirely. Best decision ever.",
      "Unpopular opinion: {product} is overrated for {pain}.",
    ]},
    { tactic: "Confession", templates: [
      "I was wrong about {product}. Dead wrong.",
      "As a {persona}, I believed {product} was the answer for {pain}. I was the problem.",
    ]},
  ],
  "Aspiration": [
    { tactic: "Aspirational", templates: [
      "Imagine being a {persona} who never worries about {pain} again.",
      "You're 30 days away from forgetting {pain} was ever a problem.",
      "What if your {product} actually worked and {pain} just... stopped?",
    ]},
    { tactic: "Bold Claim", templates: [
      "The last {product} you'll ever need for {pain}.",
      "This {product} doesn't just reduce {pain} — it eliminates it.",
    ]},
    { tactic: "Contrast", templates: [
      "Before this {product}: constant {pain}. After: not a single flare-up in 6 months.",
      "Other {persona}s spend $500/month on {product}. This costs $20 and works better.",
    ]},
  ],
  "Urgency": [
    { tactic: "Urgency", templates: [
      "Every day you don't fix {pain}, it gets harder to reverse.",
      "This {product} deal ends tonight. {persona}s — don't miss this.",
      "Your {pain} isn't going to fix itself. Start today.",
    ]},
    { tactic: "FOMO", templates: [
      "Every {persona} on TikTok is switching to this {product}. You're falling behind.",
      "This {product} sold out 3 times. It's finally back for {persona}s with {pain}.",
    ]},
    { tactic: "Reverse Psychology", templates: [
      "Don't buy this {product}. It's probably not for {persona}s like you anyway.",
      "This isn't for every {persona}. Only the ones serious about fixing {pain}.",
    ]},
  ],
};

let hookCounter = 0;

export function generateHooks(input: {
  product: string;
  persona: string;
  pain: string;
  awarenessStage: AwarenessStage;
  count?: number;
}): GeneratedHook[] {
  const { product, persona, pain, awarenessStage, count = 12 } = input;
  const allHooks: GeneratedHook[] = [];

  const triggers = Object.keys(HOOK_TEMPLATES) as Trigger[];

  for (const trigger of triggers) {
    const tacticGroups = HOOK_TEMPLATES[trigger];
    for (const group of tacticGroups) {
      for (const template of group.templates) {
        const text = template
          .replace(/\{product\}/g, product)
          .replace(/\{persona\}/g, persona)
          .replace(/\{pain\}/g, pain);

        allHooks.push({
          id: `hook-${++hookCounter}`,
          text,
          trigger,
          tactic: group.tactic,
          awarenessStage,
        });
      }
    }
  }

  // Shuffle and pick a diverse set
  const shuffled = allHooks.sort(() => Math.random() - 0.5);

  // Ensure trigger diversity — pick at least one from each trigger
  const result: GeneratedHook[] = [];
  const usedTriggers = new Set<Trigger>();

  for (const hook of shuffled) {
    if (!usedTriggers.has(hook.trigger) && result.length < count) {
      result.push(hook);
      usedTriggers.add(hook.trigger);
    }
  }

  // Fill remaining slots
  for (const hook of shuffled) {
    if (result.length >= count) break;
    if (!result.includes(hook)) {
      result.push(hook);
    }
  }

  return result.slice(0, count);
}

// Sample presets for quick demo
export const PRESETS = [
  { product: "skincare serum", persona: "woman in her 30s", pain: "adult acne" },
  { product: "project management tool", persona: "startup founder", pain: "missed deadlines" },
  { product: "meal prep service", persona: "busy parent", pain: "no time to cook healthy" },
  { product: "online course", persona: "career switcher", pain: "feeling stuck in a dead-end job" },
  { product: "sleep supplement", persona: "overworked professional", pain: "insomnia" },
];
