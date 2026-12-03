export const palettes = {
  light: {
    surface: "rgb(250, 247, 244)",
    ink: "rgb(35, 32, 30)",
    muted: "rgb(111, 104, 98)",
    boundary: "rgb(138, 129, 121)",
    primary: "rgb(179, 58, 8)",
    focus: "rgb(179, 58, 8)",
    panel: "rgba(24, 34, 45, 0.08) 0px 4px 16px 0px",
    elevated: "rgba(24, 34, 45, 0.12) 0px 8px 28px 0px",
    footer: "rgb(42, 24, 18)",
  },
  dark: {
    surface: "rgb(23, 21, 20)",
    ink: "rgb(241, 236, 232)",
    muted: "rgb(168, 159, 151)",
    boundary: "rgb(138, 129, 121)",
    primary: "rgb(255, 138, 76)",
    focus: "rgb(255, 176, 103)",
    panel: "rgba(0, 0, 0, 0.18) 0px 4px 16px 0px",
    elevated: "rgba(0, 0, 0, 0.24) 0px 8px 28px 0px",
    footer: "rgb(42, 24, 18)",
  },
} as const;

export const brand = {
  light: "rgb(179, 58, 8)",
  dark: "rgb(255, 138, 76)",
} as const;
