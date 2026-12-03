export const palettes = {
  light: {
    surface: "rgb(255, 255, 255)",
    ink: "rgb(24, 34, 45)",
    muted: "rgb(82, 97, 112)",
    boundary: "rgb(104, 119, 135)",
    primary: "rgb(178, 56, 10)",
    focus: "rgb(178, 56, 10)",
    panel: "rgba(24, 34, 45, 0.08) 0px 4px 16px 0px",
    elevated: "rgba(24, 34, 45, 0.12) 0px 8px 28px 0px",
    footer: "rgb(24, 34, 45)",
  },
  dark: {
    surface: "rgb(24, 33, 43)",
    ink: "rgb(237, 242, 247)",
    muted: "rgb(189, 200, 212)",
    boundary: "rgb(135, 152, 170)",
    primary: "rgb(255, 160, 77)",
    focus: "rgb(255, 160, 77)",
    panel: "rgba(0, 0, 0, 0.18) 0px 4px 16px 0px",
    elevated: "rgba(0, 0, 0, 0.24) 0px 8px 28px 0px",
    footer: "rgb(32, 44, 56)",
  },
} as const;

export const brand = {
  light: "rgb(234, 88, 12)",
  dark: "rgb(234, 88, 12)",
} as const;
