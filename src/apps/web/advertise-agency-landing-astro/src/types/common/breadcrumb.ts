export interface BreadcrumbItem {
  label: string;
  href: string;
  /** Optional caller-owned attributes for progressive enhancement hooks. */
  attributes?: Record<string, string | boolean | undefined>;
}
