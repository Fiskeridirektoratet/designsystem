import type { TabOptions } from "./TabView";

/**
 * @param tabs: TabOptions[] - List of objects containing tab information.
 * @returns number - Key (index) of the first non-disabled item in Tab list, or 0 if all are disabled.
 */
export const getFirstValidTab = (tabs: TabOptions[]): number => {
  const tbs = tabs.filter((tab: TabOptions) => tab?.disabled !== true);
  return tbs[0]?.key || 0;
};
