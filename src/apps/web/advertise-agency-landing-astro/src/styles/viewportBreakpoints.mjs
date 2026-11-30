export const TABLET_MIN_WIDTH_PX = 835;
export const DESKTOP_MIN_WIDTH_PX = 1024;
export const DESKTOP_WIDE_MIN_WIDTH_PX = 1200;

export const viewportQueries = {
  mobile: `(width < ${TABLET_MIN_WIDTH_PX}px)`,
  tablet: `(${TABLET_MIN_WIDTH_PX}px <= width < ${DESKTOP_MIN_WIDTH_PX}px)`,
  desktop: `(width >= ${DESKTOP_MIN_WIDTH_PX}px)`,
  desktopWide: `(width >= ${DESKTOP_WIDE_MIN_WIDTH_PX}px)`,
  tabletUp: `(width >= ${TABLET_MIN_WIDTH_PX}px)`,
  belowDesktop: `(width < ${DESKTOP_MIN_WIDTH_PX}px)`,
};

// Expand only known viewport aliases in media rule parameters.
export const viewportMediaPlugin = {
  postcssPlugin: "viewport-media",
  AtRule: {
    media(rule) {
      rule.params = rule.params.replace(
        /\(--viewport-(mobile|tablet|desktop|desktop-wide|tablet-up|below-desktop)\)/g,
        (match, name) => {
          const key = name.replace(/-([a-z])/g, (_, letter) =>
            letter.toUpperCase(),
          );
          return viewportQueries[key] ?? match;
        },
      );
    },
  },
};
