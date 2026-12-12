/** Visible label on every AI agent. The founder is not an agent. */
export const AI_AGENT_LABEL = 'AI agent';

export const HUMAN_LABEL = 'Human';

export interface TeamMember {
  name: string;
  role: string;
  kind: 'human' | 'agent';
  /** File stem in src/assets/team. The first name. */
  portrait: string;
  /** Alt text. Names the member. */
  alt: string;
}

export const team: readonly TeamMember[] = [
  { name: 'Irving Decarlo', role: 'Founder', kind: 'human', portrait: 'Irving', alt: 'Irving Decarlo' },
  { name: 'Wren', role: 'Chief of Staff', kind: 'agent', portrait: 'Wren', alt: 'Wren' },
  { name: 'Lumi', role: 'Personal Assistant', kind: 'agent', portrait: 'Lumi', alt: 'Lumi' },
  { name: 'Scout', role: 'Research', kind: 'agent', portrait: 'Scout', alt: 'Scout' },
  { name: 'Kit', role: 'Development', kind: 'agent', portrait: 'Kit', alt: 'Kit' },
  { name: 'Ridge', role: 'Infrastructure', kind: 'agent', portrait: 'Ridge', alt: 'Ridge' },
  { name: 'Iris', role: 'Visual Design', kind: 'agent', portrait: 'Iris', alt: 'Iris' },
  { name: 'Skye', role: 'Communications', kind: 'agent', portrait: 'Skye', alt: 'Skye' },
  { name: 'Lyra', role: 'Audio Design', kind: 'agent', portrait: 'Lyra', alt: 'Lyra' },
];

export type PortraitName = (typeof team)[number]['portrait'];

/** Label shown on the member's card. Agents are always "AI agent". */
export function labelFor(member: TeamMember): string {
  return member.kind === 'agent' ? AI_AGENT_LABEL : HUMAN_LABEL;
}
