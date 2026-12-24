export interface CookieEntry {
  name: string;
  purpose: string;
  provider: string;
  retention: string;
  category: string;
  alwaysChecked: boolean;
}

export interface CookieInventory {
  entries: CookieEntry[];
}
