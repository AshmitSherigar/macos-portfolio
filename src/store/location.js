import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { locations } from '../constants';

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(
  immer((set) => ({
    activeLocation: DEFAULT_LOCATION,
    navigationStack: [],
    recentItems: [],
    isFilesRoot: true,
    setActiveLocation: (location) =>
      set((state) => {
        if (location === undefined) return;
        state.activeLocation = location;
        state.navigationStack = [];
        state.isFilesRoot = false;
      }),
    navigateToLocation: (location) =>
      set((state) => {
        if (location === undefined || location === state.activeLocation) return;
        state.navigationStack.push(state.activeLocation);
        state.activeLocation = location;
        state.isFilesRoot = false;
      }),
    goBack: () =>
      set((state) => {
        const parent = state.navigationStack.pop();
        if (parent) state.activeLocation = parent;
      }),
    recordRecentItem: (item, parent) =>
      set((state) => {
        if (!item) return;
        const containingFolder = parent || state.activeLocation;
        const key = `${containingFolder?.name || ''}/${item.name || item.id || 'item'}`;
        state.recentItems = [
          { key, item, parent: containingFolder, openedAt: Date.now() },
          ...state.recentItems.filter((entry) => entry.key !== key),
        ].slice(0, 20);
      }),
    setFilesRoot: (isRoot) =>
      set((state) => {
        state.isFilesRoot = isRoot;
        if (isRoot) state.navigationStack = [];
      }),
    resetActiveLocation: () => {
      set((state) => {
        state.activeLocation = DEFAULT_LOCATION;
        state.navigationStack = [];
        state.isFilesRoot = false;
      });
    },
  })),
);

export default useLocationStore;
