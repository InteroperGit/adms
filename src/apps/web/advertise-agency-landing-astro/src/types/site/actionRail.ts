import type { AstroComponentFactory } from "astro/runtime/server/index.js";

export interface ActionRailConfig {
  callReminderInterval: number;
  buttons: {
    call?: ActionRailButtonConfig;
    chat?: ActionRailButtonConfig;
  };
}

export interface ActionRailButtonConfig {
  enabled: boolean;
  visibleOn: string;
}

export interface ActionRailItem<Props extends Record<string, unknown>> {
  component: (props: Props) => ReturnType<AstroComponentFactory>;
  config?: ActionRailButtonConfig;
  props: Props;
}
