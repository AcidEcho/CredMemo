import { origin } from './validation.ts';

export interface ScanTab {
  id: number;
  title: string;
  active: boolean;
}

export function scanTab(tab: chrome.tabs.Tab): ScanTab | null {
  if (tab.id === undefined || tab.id < 0 || !tab.url || !origin(tab.url)) return null;
  return { id: tab.id, title: (tab.title || tab.url).slice(0, 200), active: !!tab.active };
}

export function scanTabs(tabs: chrome.tabs.Tab[]): ScanTab[] {
  return tabs.map(scanTab).filter((item): item is ScanTab => item !== null);
}
