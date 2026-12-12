import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { AI_AGENT_LABEL, HUMAN_LABEL, labelFor, team } from './team';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

describe('team', () => {
  it('lists the founder first, then the agents, in credit order', () => {
    expect(team.map((member) => [member.name, member.role])).toEqual([
      ['Irving Decarlo', 'Founder'],
      ['Wren', 'Chief of Staff'],
      ['Lumi', 'Personal Assistant'],
      ['Scout', 'Research'],
      ['Kit', 'Development'],
      ['Ridge', 'Infrastructure'],
      ['Iris', 'Visual Design'],
      ['Skye', 'Communications'],
      ['Lyra', 'Audio Design'],
    ]);
  });

  it('labels every agent "AI agent" and does not label the founder as one', () => {
    const agents = team.filter((member) => member.kind === 'agent');
    expect(agents).toHaveLength(8);
    for (const member of agents) {
      expect(labelFor(member)).toBe(AI_AGENT_LABEL);
      expect(labelFor(member)).toBe('AI agent');
    }

    const founder = team[0];
    expect(founder?.kind).toBe('human');
    expect(labelFor(founder!)).toBe(HUMAN_LABEL);
    expect(labelFor(founder!)).not.toBe(AI_AGENT_LABEL);
  });

  it('names each member in the alt text and stores a framed portrait by first name', () => {
    const portraits = readdirSync(resolve(root, 'src/assets/team')).sort();
    expect(portraits).toEqual(team.map((member) => `${member.portrait}.png`).sort());

    for (const member of team) {
      expect(member.alt).toBe(member.name);
      expect(member.portrait).toBe(member.name.split(' ')[0]);
      const bytes = readFileSync(resolve(root, 'src/assets/team', `${member.portrait}.png`));
      expect(bytes.byteLength).toBeGreaterThan(0);
    }
  });
});
