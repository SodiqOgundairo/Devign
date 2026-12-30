import * as React from "react";

export interface DevignConfig {
  /**
   * Default for every component's `animated` prop. A prop set on a component
   * still wins. Leave unset for the library default (animated).
   */
  animated?: boolean;
}

const DevignConfigContext = React.createContext<DevignConfig>({});

/** Sets library-wide defaults for everything inside it. */
export const DevignProvider: React.FC<
  DevignConfig & { children?: React.ReactNode }
> = ({ animated, children }) => {
  const value = React.useMemo(() => ({ animated }), [animated]);
  return (
    <DevignConfigContext.Provider value={value}>
      {children}
    </DevignConfigContext.Provider>
  );
};

/** Resolves an `animated` prop: the prop, then the provider, then true. */
export function useAnimated(prop?: boolean): boolean {
  const { animated } = React.useContext(DevignConfigContext);
  return prop ?? animated ?? true;
}
