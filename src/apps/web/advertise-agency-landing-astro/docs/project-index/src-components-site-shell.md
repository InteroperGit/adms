# `src/components/site-shell/`

[Back to the project file index](project-index.md)

- [`src/components/site-shell/action-rail/ActionRail.astro`](../../src/components/site-shell/action-rail/ActionRail.astro)
  — Renders Action Rail using `./CallAction.astro`, `./CollapseAction.astro`,
  `./RestoreAction.astro`, `./ScrollTopAction.astro`.
- [`src/components/site-shell/action-rail/ActionRail.test.ts`](../../src/components/site-shell/action-rail/ActionRail.test.ts)
  — Checks `renders labeled phone, collapse, and return actions` and
  `keeps rail visible across collapse and focus`.
- [`src/components/site-shell/action-rail/CallAction.astro`](../../src/components/site-shell/action-rail/CallAction.astro)
  — Renders Call Action using `@/components/ui/Link.astro`.
- [`src/components/site-shell/action-rail/CallAction.test.ts`](../../src/components/site-shell/action-rail/CallAction.test.ts)
  — Checks `renders the supplied phone number and reminder interval`.
- [`src/components/site-shell/action-rail/ChatAction.astro`](../../src/components/site-shell/action-rail/ChatAction.astro)
  — Renders Chat Action.
- [`src/components/site-shell/action-rail/ChatAction.test.ts`](../../src/components/site-shell/action-rail/ChatAction.test.ts)
  — Checks `renders an independent labeled chat control`.
- [`src/components/site-shell/action-rail/CollapseAction.astro`](../../src/components/site-shell/action-rail/CollapseAction.astro)
  — Renders Collapse Action from component props.
- [`src/components/site-shell/action-rail/CollapseAction.test.ts`](../../src/components/site-shell/action-rail/CollapseAction.test.ts)
  — Checks `renders an accessible control`.
- [`src/components/site-shell/action-rail/RestoreAction.astro`](../../src/components/site-shell/action-rail/RestoreAction.astro)
  — Renders Restore Action from component props.
- [`src/components/site-shell/action-rail/RestoreAction.test.ts`](../../src/components/site-shell/action-rail/RestoreAction.test.ts)
  — Checks `renders an accessible control`.
- [`src/components/site-shell/action-rail/ScrollTopAction.astro`](../../src/components/site-shell/action-rail/ScrollTopAction.astro)
  — Renders Scroll Top Action from component props.
- [`src/components/site-shell/action-rail/ScrollTopAction.test.ts`](../../src/components/site-shell/action-rail/ScrollTopAction.test.ts)
  — Checks `renders an accessible control`.
- [`src/components/site-shell/branding/Brand.astro`](../../src/components/site-shell/branding/Brand.astro)
  — Renders Brand using `@/components/site-shell/branding/Logo.astro`,
  `@/components/ui/Link.astro`.
- [`src/components/site-shell/branding/Brand.test.ts`](../../src/components/site-shell/branding/Brand.test.ts)
  — Checks `renders the configured brand name and decorative logo` and
  `renders the footer logo size`.
- [`src/components/site-shell/branding/Logo.astro`](../../src/components/site-shell/branding/Logo.astro)
  — Renders Logo from component props.
- [`src/components/site-shell/branding/Logo.test.ts`](../../src/components/site-shell/branding/Logo.test.ts)
  — Checks `renders the decorative header asset with dimensions` and
  `keeps the footer size variant on the same local asset`.
- [`src/components/site-shell/footer/Footer.astro`](../../src/components/site-shell/footer/Footer.astro)
  — Renders Footer using `@/components/features/contacts/ContactInfo.astro`,
  `./FooterBrand.astro`, `./FooterNavigationGroup.astro`, `./FooterLegal.astro`.
- [`src/components/site-shell/footer/Footer.test.ts`](../../src/components/site-shell/footer/Footer.test.ts)
  — Checks `renders the configured footer content`.
- [`src/components/site-shell/footer/FooterBrand.astro`](../../src/components/site-shell/footer/FooterBrand.astro)
  — Renders Footer Brand using `@/components/site-shell/branding/Brand.astro`,
  `@/components/ui/social/MaxIcon.astro`, `@/components/ui/social/VkIcon.astro`,
  `@/components/ui/social/TelegramIcon.astro`.
- [`src/components/site-shell/footer/FooterBrand.test.ts`](../../src/components/site-shell/footer/FooterBrand.test.ts)
  — Checks `renders the configured brand and social links`.
- [`src/components/site-shell/footer/FooterEmptyServices.test.ts`](../../src/components/site-shell/footer/FooterEmptyServices.test.ts)
  — Checks `does not show the all services link for an empty list`.
- [`src/components/site-shell/footer/FooterLegal.astro`](../../src/components/site-shell/footer/FooterLegal.astro)
  — Renders Footer Legal using `@/components/ui/Link.astro`.
- [`src/components/site-shell/footer/FooterLegal.test.ts`](../../src/components/site-shell/footer/FooterLegal.test.ts)
  — Checks `renders legal links, sitemap and cookie settings`.
- [`src/components/site-shell/footer/FooterNavigationGroup.astro`](../../src/components/site-shell/footer/FooterNavigationGroup.astro)
  — Renders Footer Navigation Group using `@/components/ui/Link.astro`.
- [`src/components/site-shell/footer/FooterNavigationGroup.test.ts`](../../src/components/site-shell/footer/FooterNavigationGroup.test.ts)
  — Checks `renders the supplied title and links` and
  `renders no links for an empty list`.
- [`src/components/site-shell/header/Address.astro`](../../src/components/site-shell/header/Address.astro)
  — Renders Address using `@/components/ui/Link.astro`.
- [`src/components/site-shell/header/Address.test.ts`](../../src/components/site-shell/header/Address.test.ts)
  — Checks `renders the address as a link to the contact section` and
  `renders the compact variant`.
- [`src/components/site-shell/header/Call.astro`](../../src/components/site-shell/header/Call.astro)
  — Renders Call using `@/components/ui/Link.astro`.
- [`src/components/site-shell/header/Call.test.ts`](../../src/components/site-shell/header/Call.test.ts)
  — Checks `renders a direct call link with the supplied phone number` and
  `renders the compact variant`.
- [`src/components/site-shell/header/ContactMenu.astro`](../../src/components/site-shell/header/ContactMenu.astro)
  — Renders Contact Menu using `@/components/ui/social/MaxIcon.astro`,
  `@/components/ui/social/VkIcon.astro`,
  `@/components/ui/social/TelegramIcon.astro`, `@/components/ui/Link.astro`.
- [`src/components/site-shell/header/ContactMenu.test.ts`](../../src/components/site-shell/header/ContactMenu.test.ts)
  — Checks `renders five contact choices with local social assets` and
  `opens a separate disabled callback modal`.
- [`src/components/site-shell/header/Header.astro`](../../src/components/site-shell/header/Header.astro)
  — Renders Header using
  `@/components/site-shell/navigation/DesktopNavigation.astro`,
  `./ContactMenu.astro`, `./Address.astro`, `./Call.astro`.
- [`src/components/site-shell/header/Header.test.ts`](../../src/components/site-shell/header/Header.test.ts)
  — Checks `composes navigation, settings, menu, and brand children` and
  `uses separate hide and reveal thresholds while scrolling`.
- [`src/components/site-shell/header/HeaderMenuOpener.astro`](../../src/components/site-shell/header/HeaderMenuOpener.astro)
  — Renders Header Menu Opener.
- [`src/components/site-shell/header/HeaderMenuOpener.test.ts`](../../src/components/site-shell/header/HeaderMenuOpener.test.ts)
  — Checks `renders an accessible menu trigger with both state icons`.
- [`src/components/site-shell/header/MobileMenuDialog.astro`](../../src/components/site-shell/header/MobileMenuDialog.astro)
  — Renders Mobile Menu Dialog using `./Address.astro`, `./Call.astro`,
  `@/components/site-shell/navigation/MobileNavLinks.astro`.
- [`src/components/site-shell/header/MobileMenuDialog.test.ts`](../../src/components/site-shell/header/MobileMenuDialog.test.ts)
  — Checks `renders navigation and shared contact links` and
  `opens and closes from the same trigger with animated state`.
- [`src/components/site-shell/navigation/DesktopNavigation.astro`](../../src/components/site-shell/navigation/DesktopNavigation.astro)
  — Renders Desktop Navigation using `./NavLinks.astro`.
- [`src/components/site-shell/navigation/DesktopNavigation.test.ts`](../../src/components/site-shell/navigation/DesktopNavigation.test.ts)
  — Checks `renders supplied destinations in the dedicated row`.
- [`src/components/site-shell/navigation/MobileBottomNav.astro`](../../src/components/site-shell/navigation/MobileBottomNav.astro)
  — Renders Mobile Bottom Nav using `@/components/ui/Link.astro`.
- [`src/components/site-shell/navigation/MobileBottomNav.test.ts`](../../src/components/site-shell/navigation/MobileBottomNav.test.ts)
  — Checks `renders the available section links as accessible anchors`.
- [`src/components/site-shell/navigation/MobileNavLinks.astro`](../../src/components/site-shell/navigation/MobileNavLinks.astro)
  — Renders Mobile Nav Links using `@/components/ui/Link.astro`.
- [`src/components/site-shell/navigation/MobileNavLinks.test.ts`](../../src/components/site-shell/navigation/MobileNavLinks.test.ts)
  — Checks
  `renders mobile destinations without icons and with theme typography`.
- [`src/components/site-shell/navigation/NavLinks.astro`](../../src/components/site-shell/navigation/NavLinks.astro)
  — Renders Nav Links using `@/components/ui/Link.astro`.
- [`src/components/site-shell/navigation/NavLinks.test.ts`](../../src/components/site-shell/navigation/NavLinks.test.ts)
  — Checks `leaves mobile contacts to the drawer and escapes item labels`.
- [`src/components/site-shell/preferences/Settings.astro`](../../src/components/site-shell/preferences/Settings.astro)
  — Renders Settings using `./ThemeToggle.astro`,
  `@/components/ui/Tooltip.astro`.
- [`src/components/site-shell/preferences/Settings.test.ts`](../../src/components/site-shell/preferences/Settings.test.ts)
  — Checks `renders the trigger and hidden theme choices` and
  `opens, places, resizes and dismisses the settings panel`.
- [`src/components/site-shell/preferences/ThemeInit.astro`](../../src/components/site-shell/preferences/ThemeInit.astro)
  — Renders Theme Init.
- [`src/components/site-shell/preferences/ThemeInit.test.ts`](../../src/components/site-shell/preferences/ThemeInit.test.ts)
  — Checks `renders only an inline head script without component markup` and
  `applies saved preferences before readiness`.
- [`src/components/site-shell/preferences/ThemeToggle.astro`](../../src/components/site-shell/preferences/ThemeToggle.astro)
  — Renders Theme Toggle.
- [`src/components/site-shell/preferences/ThemeToggle.test.ts`](../../src/components/site-shell/preferences/ThemeToggle.test.ts)
  — Checks `renders labelled radios with system selected by default`.
