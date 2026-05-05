// ─── Activity Data ────────────────────────────────────────────────────────────
// Populate this file based on the layout set in src/config.js.
// See CLAUDE.md for the full data format for each layout type.

// ── Shared lookup tables (used by all layouts) ────────────────────────────────

export const easeConfig = {
  Easy:   { label: 'Easy',   color: 'bg-green-100 text-green-800 border-green-300' },
  Medium: { label: 'Medium', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  Hard:   { label: 'Hard',   color: 'bg-red-100   text-red-800   border-red-300'   },
}

// Priority badges — key is the label shown on the badge
// Add or rename entries as needed for the activity.
export const priorityConfig = {
  'ALL CUBS':  { color: 'bg-[#00a650] text-white', icon: '★'  },
  'SIXERS':    { color: 'bg-[#7b2d8b] text-white', icon: '★★' },
}

// ── Bases layout data ─────────────────────────────────────────────────────────
// Used when config.layout === 'bases'
// Each item is one rotation station / badge activity card.

export const bases = [
  {
    id: 'base-1',
    name: 'TODO: Base 1 Name',
    youtubeId: null,           // YouTube video ID string, or null for no video
    ease: 'Easy',              // 'Easy' | 'Medium' | 'Hard'
    priority: null,            // 'ALL CUBS' | 'SIXERS' | null — or add your own key to priorityConfig
    use: 'TODO: Explain why Cubs are doing this activity and when this skill is useful in real life.',
    steps: [
      'TODO: Step one',
      'TODO: Step two',
      'TODO: Step three',
    ],
    tip: 'TODO: A memory trick, safety note, or fun fact to help Cubs remember.',
  },
  {
    id: 'base-2',
    name: 'TODO: Base 2 Name',
    youtubeId: null,
    ease: 'Medium',
    priority: null,
    use: 'TODO: Explain the purpose of this base.',
    steps: [
      'TODO: Step one',
      'TODO: Step two',
    ],
    tip: 'TODO: Leader tip or cub memory aid.',
  },
]

// ── Session layout data ───────────────────────────────────────────────────────
// Used when config.layout === 'session'
// Represents the full meeting running order with timed slots.

export const session = {
  // Optional intro banner shown above the timeline
  intro: 'TODO: One sentence describing what Cubs will achieve tonight.',

  // Badges being worked towards (shown as pills in the header area)
  badges: [
    { name: 'TODO: Badge Name', objectives: ['TODO: Objective 1', 'TODO: Objective 2'] },
  ],

  // Timeline items in chronological order
  items: [
    {
      id: 'slot-1',
      time: '18:30',
      title: 'TODO: Opening / Welcome',
      description: 'TODO: What happens at this point in the meeting.',
      leader: 'TODO: Leader name or role',
      durationMins: 10,
    },
    {
      id: 'slot-2',
      time: '18:40',
      title: 'TODO: Main Activity',
      description: 'TODO: Description of the activity.',
      leader: 'TODO: Leader name or role',
      durationMins: 60,
      // Optional: sub-activities (e.g. base rotations within a slot)
      subItems: [
        { title: 'TODO: Sub-activity 1', description: 'TODO: Details.' },
        { title: 'TODO: Sub-activity 2', description: 'TODO: Details.' },
      ],
    },
    {
      id: 'slot-3',
      time: '19:55',
      title: 'TODO: Closing Reflection',
      description: 'TODO: Wrap-up notes, reminders for next week.',
      leader: 'TODO: Leader name or role',
      durationMins: 5,
    },
  ],
}

// ── Cards layout data ─────────────────────────────────────────────────────────
// Used when config.layout === 'cards'
// Simple card grid — no video. Good for games, rules, instructions.

export const cards = [
  {
    id: 'card-1',
    title: 'TODO: Card Title',
    description: 'TODO: Main description of this activity, game, or instruction set.',
    details: [
      'TODO: Detail point one',
      'TODO: Detail point two',
    ],
    resources: ['TODO: Item needed', 'TODO: Another item'],
    tip: 'TODO: Leader tip or variation to make it harder / easier.',
    badge: null, // optional label string, e.g. 'Team Game'
  },
  {
    id: 'card-2',
    title: 'TODO: Card Title',
    description: 'TODO: Description.',
    details: ['TODO: Detail'],
    resources: [],
    tip: null,
    badge: null,
  },
]
