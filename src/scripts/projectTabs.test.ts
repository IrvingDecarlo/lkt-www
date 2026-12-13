/**
 * @vitest-environment happy-dom
 *
 * Click behaviour for the projects tabs. The rest of the suite stays on
 * the node environment; this file is the one that needs a document.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { initProjectTabs } from './projectTabs';

function mountTabs(): {
  games: HTMLButtonElement;
  software: HTMLButtonElement;
  gamesPanel: HTMLElement;
  softwarePanel: HTMLElement;
} {
  document.body.innerHTML = `
    <section data-project-tabs>
      <button type="button" role="tab" id="games-tab" aria-selected="true" aria-controls="games-panel" tabindex="0">Games</button>
      <button type="button" role="tab" id="software-tab" aria-selected="false" aria-controls="software-panel" tabindex="-1">Software</button>
      <div id="games-panel" role="tabpanel">
        <article data-reveal></article>
      </div>
      <p id="software-panel" role="tabpanel" hidden></p>
    </section>
  `;
  const games = document.querySelector<HTMLButtonElement>('#games-tab');
  const software = document.querySelector<HTMLButtonElement>('#software-tab');
  const gamesPanel = document.getElementById('games-panel');
  const softwarePanel = document.getElementById('software-panel');
  if (!games || !software || !gamesPanel || !softwarePanel) {
    throw new Error('tab fixture did not render');
  }
  return { games, software, gamesPanel, softwarePanel };
}

describe('initProjectTabs', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('does nothing when the projects root is missing', () => {
    document.body.innerHTML = '<button type="button" role="tab" aria-selected="true">Games</button>';
    initProjectTabs(document);
    const tab = document.querySelector<HTMLButtonElement>('[role="tab"]');
    expect(tab).not.toBeNull();
    tab?.click();
    expect(tab?.getAttribute('aria-selected')).toBe('true');
  });

  it('toggles aria-selected and hidden when a tab is clicked', () => {
    const { games, software, gamesPanel, softwarePanel } = mountTabs();
    initProjectTabs(document);

    software.click();
    expect(games.getAttribute('aria-selected')).toBe('false');
    expect(software.getAttribute('aria-selected')).toBe('true');
    expect(gamesPanel.hidden).toBe(true);
    expect(softwarePanel.hidden).toBe(false);
    expect(gamesPanel.getAttribute('aria-hidden')).toBe('true');
    expect(softwarePanel.hasAttribute('aria-hidden')).toBe(false);
    expect(softwarePanel.classList.contains('is-in')).toBe(true);

    games.click();
    expect(games.getAttribute('aria-selected')).toBe('true');
    expect(software.getAttribute('aria-selected')).toBe('false');
    expect(gamesPanel.hidden).toBe(false);
    expect(softwarePanel.hidden).toBe(true);
    expect(gamesPanel.hasAttribute('aria-hidden')).toBe(false);
    expect(softwarePanel.getAttribute('aria-hidden')).toBe('true');
    expect(gamesPanel.classList.contains('is-in')).toBe(true);
    expect(gamesPanel.querySelector('[data-reveal]')?.classList.contains('is-in')).toBe(true);
  });
});
