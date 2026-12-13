/**
 * Projects category tabs.
 *
 * Games starts selected in the markup and Software stays hidden, so the
 * card is still there if this file never runs. Left, Right, Home, and End
 * move the selected tab. The script toggles attributes, `hidden`, and `is-in`.
 * It does not write a style attribute: style-src is 'self' only.
 *
 * A panel that was `display: none` never intersects, so a reveal target
 * inside it would stay at opacity 0. Showing a panel marks that panel
 * and its reveal targets as in.
 */

/**
 * Index of the tab a key would select, or null when the key is not a tab key.
 * Left and Right wrap. Home and End jump to the ends.
 */
export function nextTabIndex(current: number, count: number, key: string): number | null {
  if (count < 1 || !Number.isInteger(current) || current < 0 || current >= count) return null;
  if (key === 'ArrowRight') return (current + 1) % count;
  if (key === 'ArrowLeft') return (current - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}

/** Wire the tab buttons inside `[data-project-tabs]`. No-op when that root is absent. */
export function initProjectTabs(doc: Document = document): void {
  const root = doc.querySelector<HTMLElement>('[data-project-tabs]');
  if (!root) return;

  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  if (tabs.length === 0) return;

  const panelFor = (tab: HTMLButtonElement): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    if (!id) return null;
    const panel = doc.getElementById(id);
    return panel instanceof HTMLElement ? panel : null;
  };

  const select = (index: number): void => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      const panel = panelFor(tab);
      if (!panel) return;
      panel.hidden = !selected;
      if (selected) panel.removeAttribute('aria-hidden');
      else panel.setAttribute('aria-hidden', 'true');
      if (!selected) return;
      panel.classList.add('is-in');
      panel.querySelectorAll('[data-reveal]').forEach((node) => {
        node.classList.add('is-in');
      });
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      select(index);
    });
    tab.addEventListener('keydown', (event) => {
      const next = nextTabIndex(index, tabs.length, event.key);
      if (next === null) return;
      event.preventDefault();
      select(next);
      tabs[next]?.focus();
    });
  });
}
