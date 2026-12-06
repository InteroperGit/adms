import {
  TABLET_MIN_WIDTH_PX,
  DESKTOP_MIN_WIDTH_PX,
  DESKTOP_WIDE_MIN_WIDTH_PX,
} from "../../src/styles/viewportBreakpoints.mjs";

// Shared viewport examples and exact boundaries used by browser tests.
export const viewportWidths = {
  narrow: 320,
  mobile: 375,
  mobileWide: 390,
  galleryTwoColumns: 720,
  legacyTablet: 768,
  mobileMax: TABLET_MIN_WIDTH_PX - 1,
  tablet: TABLET_MIN_WIDTH_PX,
  tabletMax: DESKTOP_MIN_WIDTH_PX - 1,
  desktop: DESKTOP_MIN_WIDTH_PX,
  desktopMax: DESKTOP_WIDE_MIN_WIDTH_PX - 1,
  desktopWide: DESKTOP_WIDE_MIN_WIDTH_PX,
  desktopSample: 1280,
  largeDesktop: 1440,
};

export const viewportHeights = {
  veryShort: 300,
  short: 360,
  shortDesktop: 400,
  compact: 700,
  tablet: 768,
  standard: 800,
  phone: 812,
  tallPhone: 844,
  desktop: 900,
};
