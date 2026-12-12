const storageKey = 'portfolio.ios.home-layout.v1';
export const dockLimit = 4;

export function readMobileLayout(ids, defaults) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.grid) && Array.isArray(saved?.dock) && saved.dock.length <= dockLimit) {
      const all = [...saved.grid, ...saved.dock];
      if (all.length === ids.length && new Set(all).size === ids.length && ids.every((id) => all.includes(id))) {
        return saved;
      }
    }
  } catch {
    // The launcher still works when storage is unavailable.
  }
  return defaults;
}

export function saveMobileLayout(layout) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(layout));
  } catch {
    // Keep the layout for the current session.
  }
}

export function moveMobileApp(layout, id, zone, anchor) {
  const source = layout.dock.includes(id) ? 'dock' : 'grid';
  if (!layout[source].includes(id) || anchor === id) return layout;
  const from = layout[source].indexOf(id);
  const target = layout[zone];
  const to = anchor ? target.indexOf(anchor) : target.length;
  if (to < 0) return layout;
  const next = { grid: [...layout.grid], dock: [...layout.dock] };
  if (source !== zone && zone === 'dock' && target.length >= dockLimit) {
    if (!anchor) return layout;
    next[source][from] = anchor;
    next.dock[to] = id;
  } else {
    next[source].splice(from, 1);
    next[zone].splice(to, 0, id);
  }
  return next;
}
