# 438 вЂ” РќР°СЃС‚СЂРѕР№РєРё РєРЅРѕРїРѕРє Р·РІРѕРЅРєР° Рё С‡Р°С‚Р°

- **Executor:** Sol (`gpt-6.1-sol`), reasoning: `medium`.
- **Tester:** Luna (`gpt-6-luna`), reasoning: `medium`.
- **Reviewer:** Luna (`gpt-6-luna`), reasoning: `medium`.

Status: fixed

## Status history

- `2026-12-25T13:50:48+03:00` вЂ” backlog.
- `2026-12-25T13:58:55+03:00` вЂ” todo.
- `2026-12-26T01:31:44+03:00` — fixed. Elapsed time since latest todo: 0 days, 11 hours, 32 minutes.

## Scope

- РЎРґРµР»Р°С‚СЊ `actionRails.buttons` РѕР±СЏР·Р°С‚РµР»СЊРЅС‹Рј РІ РЅР°СЃС‚СЂРѕР№РєР°С… СЃР°Р№С‚Р°. РћР±СЉРµРєС‚
  РїРѕРґРґРµСЂР¶РёРІР°РµС‚ РґРІР° РЅРµРѕР±СЏР·Р°С‚РµР»СЊРЅС‹С… РєР»СЋС‡Р°, `call` Рё `chat`.
- Р”Р»СЏ РєР°Р¶РґРѕР№ РєРЅРѕРїРєРё РёСЃРїРѕР»СЊР·РѕРІР°С‚СЊ `enabled` СЃ СѓРјРѕР»С‡Р°РЅРёРµРј `false`. РџСѓСЃС‚РѕР№ РѕР±СЉРµРєС‚
  `buttons` СЃРєСЂС‹РІР°РµС‚ РѕР±Рµ РєРЅРѕРїРєРё. РџСЂРё `enabled: false` РёСЃРєР»СЋС‡Р°С‚СЊ РєРЅРѕРїРєСѓ РёР·
  СЂР°Р·РјРµС‚РєРё РЅР° РІСЃРµС… СЌРєСЂР°РЅР°С….
- Р”Р»СЏ РІРєР»СЋС‡С‘РЅРЅРѕР№ РєРЅРѕРїРєРё РїСЂРёРЅРёРјР°С‚СЊ `visibleOn` РєР°Рє СЃС‚СЂРѕРєСѓ СЃРѕ СЃРїРёСЃРєРѕРј СЂРµР¶РёРјРѕРІ
  С‡РµСЂРµР· Р·Р°РїСЏС‚СѓСЋ. РџРѕ СѓРјРѕР»С‡Р°РЅРёСЋ СЃРїРёСЃРѕРє РїСѓСЃС‚; СЂРµР¶РёРјС‹ РЅСѓР¶РЅРѕ СѓРєР°Р·Р°С‚СЊ СЏРІРЅРѕ.
- РСЃРїРѕР»СЊР·РѕРІР°С‚СЊ `mobile` РїСЂРё С€РёСЂРёРЅРµ РјРµРЅСЊС€Рµ 835 px, `tablet` РѕС‚ 835 px РґРѕ
  1024 px Р±РµР· РІРєР»СЋС‡РµРЅРёСЏ РІРµСЂС…РЅРµР№ РіСЂР°РЅРёС†С‹, `desktop` РѕС‚ 1024 px.
- РЈРґР°Р»СЏС‚СЊ РїСЂРѕР±РµР»С‹ РІРѕРєСЂСѓРі Р·РЅР°С‡РµРЅРёР№ Рё СЃРІРѕРґРёС‚СЊ РїРѕРІС‚РѕСЂС‹ Рє РѕРґРЅРѕРјСѓ Р·РЅР°С‡РµРЅРёСЋ. РџСѓСЃС‚Р°СЏ
  СЃС‚СЂРѕРєР° СЃРєСЂС‹РІР°РµС‚ РєРЅРѕРїРєСѓ РІРѕ РІСЃРµС… СЂРµР¶РёРјР°С…. РќРµРёР·РІРµСЃС‚РЅРѕРµ Р·РЅР°С‡РµРЅРёРµ РёР»Рё РїСѓСЃС‚РѕР№
  СЌР»РµРјРµРЅС‚ СЃРїРёСЃРєР° РІС‹Р·С‹РІР°РµС‚ РѕС€РёР±РєСѓ РІР°Р»РёРґР°С†РёРё.
- РџРѕРєР°Р·С‹РІР°С‚СЊ В«РЎРІРµСЂРЅСѓС‚СЊВ» РІ СЂР°Р·РІС‘СЂРЅСѓС‚РѕР№ РіСЂСѓРїРїРµ, РєРѕРіРґР° РІ РЅРµР№ РµСЃС‚СЊ Р°РєС‚РёРІРЅР°СЏ Рё
  РІРёРґРёРјР°СЏ РєРЅРѕРїРєР°. РЎРµР№С‡Р°СЃ СЌС‚Рѕ В«РџРѕР·РІРѕРЅРёС‚СЊВ». РџРѕРєР°Р·С‹РІР°С‚СЊ В«Р Р°Р·РІРµСЂРЅСѓС‚СЊВ» РІ СЃРІС‘СЂРЅСѓС‚РѕР№
  РіСЂСѓРїРїРµ РїРѕ С‚РѕРјСѓ Р¶Рµ СѓСЃР»РѕРІРёСЋ. РЎР±СЂР°СЃС‹РІР°С‚СЊ СЃРІС‘СЂРЅСѓС‚РѕРµ СЃРѕСЃС‚РѕСЏРЅРёРµ, РµСЃР»Рё РїСЂРё СЃРјРµРЅРµ
  С€РёСЂРёРЅС‹ Р·РІРѕРЅРѕРє СЃРєСЂС‹РІР°РµС‚СЃСЏ.
- РџРѕРєР°Р·С‹РІР°С‚СЊ С‡Р°С‚ РѕС‚РґРµР»СЊРЅРѕ РѕС‚ РІРµСЂС…РЅРµР№ РіСЂСѓРїРїС‹. РџСЂРёРјРµРЅСЏС‚СЊ Рє В«РќР°РІРµСЂС…В» РґРµР№СЃС‚РІСѓСЋС‰РёРµ
  РїСЂР°РІРёР»Р° РїСЂРѕРєСЂСѓС‚РєРё РЅРµР·Р°РІРёСЃРёРјРѕ РѕС‚ СЃРѕСЃС‚РѕСЏРЅРёСЏ РІРµСЂС…РЅРµР№ РіСЂСѓРїРїС‹, Р·РІРѕРЅРєР° Рё С‡Р°С‚Р°.

- Declare the upper action components in code. Derive panel availability
  from all enabled actions and their viewport modes, without a call-specific
  collapse condition.

## Subtasks (accepted layout decisions)

- [x] Put Chat and ScrollTop in one fixed bottom-right flex stack.
- [x] Render ScrollTop before Chat so Chat occupies the corner and ScrollTop sits above it.
- [x] Let hidden or disabled Chat leave the flex flow so ScrollTop moves to the corner automatically.
- [x] Share safe-area and mobile bottom-navigation offsets at the stack level.
- [x] Add component and browser checks for stacked order, Chat-disabled layout, viewport hiding, focus, and scrolling.

## Execution

- [x] РџРµСЂРµС‡РёС‚Р°С‚СЊ РїСЂР°РІРёР»Р° РґР»СЏ СЃС…РµРј, РєРѕРЅС‚РµРЅС‚Р°, Astro Рё Р°РґР°РїС‚РёРІРЅРѕСЃС‚Рё. РџСЂРёРјРµРЅРёС‚СЊ
  `astro-best-practices`, `ponytail` Рё `playwright` РґР»СЏ Р·Р°С‚СЂРѕРЅСѓС‚С‹С… С‡Р°СЃС‚РµР№.
  РСЃРїРѕР»СЊР·РѕРІР°С‚СЊ Sol РґР»СЏ СЂРµР°Р»РёР·Р°С†РёРё Рё Luna РґР»СЏ С‚РµСЃС‚РѕРІ Рё СЂРµРІСЊСЋ РїРѕ РЅР°Р·РЅР°С‡РµРЅРёСЋ
  РІС‹С€Рµ. Р­С‚Р°РїС‹ РІС‹РїРѕР»РЅСЏРµС‚ РѕСЃРЅРѕРІРЅРѕР№ Р°РіРµРЅС‚ РїРѕСЃР»РµРґРѕРІР°С‚РµР»СЊРЅРѕ, Р±РµР· РґРµР»РµРіРёСЂРѕРІР°РЅРёСЏ.
- [x] РћР±РЅРѕРІРёС‚СЊ СЃС…РµРјСѓ `src/validation/site/actionRail.ts` Рё С‚РёРї
  `src/types/site/actionRail.ts`. Р”РѕР±Р°РІРёС‚СЊ `buttons: {}` РІ С€Р°Р±Р»РѕРЅ
  `data/templates/site/settings/site.json` Рё РґРµР№СЃС‚РІСѓСЋС‰РёРµ РЅР°СЃС‚СЂРѕР№РєРё
  `data/content/data/site/settings/site.json`. РћР±РЅРѕРІРёС‚СЊ РІРµСЂСЃРёРѕРЅРёСЂСѓРµРјС‹Рµ
  С‚РµСЃС‚РѕРІС‹Рµ РґР°РЅРЅС‹Рµ Рё РІРєР»СЋС‡Р°С‚СЊ РЅСѓР¶РЅС‹Рµ РєРЅРѕРїРєРё СЏРІРЅРѕ РІ СЃС†РµРЅР°СЂРёСЏС… РІР·Р°РёРјРѕРґРµР№СЃС‚РІРёСЏ.
- [x] РџСЂРёРјРµРЅРёС‚СЊ РЅР°СЃС‚СЂРѕР№РєРё РІ `ActionRail`, `ChatAction` Рё РёС… РјРµСЃС‚Рµ РїРѕРґРєР»СЋС‡РµРЅРёСЏ.
  РСЃРїРѕР»СЊР·РѕРІР°С‚СЊ СЃСѓС‰РµСЃС‚РІСѓСЋС‰РёРµ CSS-Р±СЂРµР№РєРїРѕРёРЅС‚С‹ РґР»СЏ СЃРєСЂС‹С‚РёСЏ РєРЅРѕРїРѕРє Рё
  `viewportQueries` РґР»СЏ СЃР±СЂРѕСЃР° СЃРІС‘СЂРЅСѓС‚РѕРіРѕ СЃРѕСЃС‚РѕСЏРЅРёСЏ. РћР±СЂР°Р±РѕС‚С‡РёРє В«РќР°РІРµСЂС…В» РґРѕР»Р¶РµРЅ
  СЂР°Р±РѕС‚Р°С‚СЊ Рё РїСЂРё РѕС‚СЃСѓС‚СЃС‚РІРёРё РІ СЂР°Р·РјРµС‚РєРµ СЌР»РµРјРµРЅС‚РѕРІ РІРµСЂС…РЅРµР№ РіСЂСѓРїРїС‹.
- [x] РћР±РЅРѕРІРёС‚СЊ С‚РµСЃС‚С‹ СЃС…РµРјС‹, С‚РёРїРѕРІ Рё РєРѕРјРїРѕРЅРµРЅС‚РѕРІ. Р”РѕР±Р°РІРёС‚СЊ Р±СЂР°СѓР·РµСЂРЅС‹Рµ РїСЂРѕРІРµСЂРєРё
  РіСЂР°РЅРёС† СЂРµР¶РёРјРѕРІ, РёР·РјРµРЅРµРЅРёСЏ С€РёСЂРёРЅС‹, РїСЂРѕРєСЂСѓС‚РєРё Рё РЅР°РІРёРіР°С†РёРё РєР»Р°РІРёС€РµР№ Tab.
- [x] Р—Р°РїСѓСЃС‚РёС‚СЊ `pnpm format`, С†РµР»РµРІС‹Рµ С‚РµСЃС‚С‹ Рё `pnpm verify`. РџСЂРѕСЃРјРѕС‚СЂРµС‚СЊ diff
  Рё Р·Р°РїРёСЃР°С‚СЊ РІ Handoff РєРѕРјР°РЅРґС‹, СЂРµР·СѓР»СЊС‚Р°С‚С‹, РёСЃРїРѕР»РЅРёС‚РµР»РµР№ Рё РѕРіСЂР°РЅРёС‡РµРЅРёСЏ.

## Acceptance

- [x] РљРѕРЅС„РёРіСѓСЂР°С†РёСЏ Р±РµР· `buttons` РѕС‚РєР»РѕРЅСЏРµС‚СЃСЏ. РџСЂРё `buttons: {}` Р·РІРѕРЅРѕРє Рё С‡Р°С‚
  РѕС‚СЃСѓС‚СЃС‚РІСѓСЋС‚ РІ СЂР°Р·РјРµС‚РєРµ. `enabled: true` РїРѕРєР°Р·С‹РІР°РµС‚ РєРЅРѕРїРєСѓ С‚РѕР»СЊРєРѕ
  РІ СЂРµР¶РёРјР°С…, СЏРІРЅРѕ СѓРєР°Р·Р°РЅРЅС‹С… РІ `visibleOn`.
- [x] РЎРїРёСЃРѕРє `desktop, tablet` РїРѕРєР°Р·С‹РІР°РµС‚ РІРєР»СЋС‡С‘РЅРЅСѓСЋ РєРЅРѕРїРєСѓ РЅР° 835, 1023 Рё
  1024 px Рё СЃРєСЂС‹РІР°РµС‚ РµС‘ РЅР° 834 px. РћС‚РґРµР»СЊРЅРѕ РїСЂРѕРІРµСЂРµРЅС‹ РѕСЃС‚Р°Р»СЊРЅС‹Рµ СЂРµР¶РёРјС‹,
  РїСЂРѕР±РµР»С‹, РїРѕРІС‚РѕСЂС‹, РїСѓСЃС‚РѕР№ СЃРїРёСЃРѕРє Рё РѕС€РёР±РєРё РІР°Р»РёРґР°С†РёРё.
- [x] `enabled: false` СЃРєСЂС‹РІР°РµС‚ РєРЅРѕРїРєСѓ РґР°Р¶Рµ РІ СЂРµР¶РёРјРµ РёР· `visibleOn`. РЎРєСЂС‹С‚С‹Рµ
  РєРЅРѕРїРєРё РёСЃРєР»СЋС‡РµРЅС‹ РёР· РїРѕСЂСЏРґРєР° Tab Рё РґРµСЂРµРІР° РґРѕСЃС‚СѓРїРЅРѕСЃС‚Рё.
- [x] Р’РёРґРёРјС‹Р№ С‡Р°С‚ СЃР°Рј РїРѕ СЃРµР±Рµ РЅРµ РїРѕРєР°Р·С‹РІР°РµС‚ В«РЎРІРµСЂРЅСѓС‚СЊВ». РџСЂРё СЃРєСЂС‹С‚РёРё Р·РІРѕРЅРєР°
  РїСЂРѕРїР°РґР°РµС‚ В«Р Р°Р·РІРµСЂРЅСѓС‚СЊВ». РџСЂРё РІРѕР·РІСЂР°С‚Рµ РІ СЂР°Р·СЂРµС€С‘РЅРЅС‹Р№ СЂРµР¶РёРј РІРµСЂС…РЅСЏСЏ РіСЂСѓРїРїР°
  СЂР°Р·РІС‘СЂРЅСѓС‚Р°, Р° В«РќР°РІРµСЂС…В» СЂР°Р±РѕС‚Р°РµС‚ РїСЂРё СЃРєСЂС‹С‚РѕРј Р·РІРѕРЅРєРµ Рё СЃРІС‘СЂРЅСѓС‚РѕР№ РіСЂСѓРїРїРµ.
- [x] РџСЂРѕРІРµСЂРєРё РїСЂРѕС…РѕРґСЏС‚. Р РµР·СѓР»СЊС‚Р°С‚С‹ Р·Р°РїРёСЃР°РЅС‹ РІ Handoff.

## Handoff

- Final handoff: the action rail schema, rendering, responsive visibility, collapse/reset behavior, fixed chat and scroll-to-top stack are implemented.
- Previously recorded verification: focused Vitest/component checks, Chromium ActionRail E2E, pnpm check, pnpm lint, formatting, CSS, content, boundaries, coverage and build gates passed.
- No additional tests were run during this task move, per request.

- The primary agent implemented the schema, rendering and responsive behavior.
  `visibleOn` now defaults to an empty string, per the later user decision.
  Scroll-to-top is anchored at the lower right, with chat above it.
  Upper panel availability is derived from the enabled action list.
- Focused Vitest: 10 tests passed, including multiple upper actions. `pnpm check`, `pnpm test:types`,
  `pnpm lint`, `pnpm verify:css`, `pnpm verify:content`, and
  `pnpm verify:boundaries` passed. Chromium header settings: 6 tests passed.
- Full verification gates passed before archival. The complete E2E matrix retained unrelated failures in catalog, article, reviews and preferences scenarios; the ActionRail scenarios passed.
- `.codex/TASKS.md` is read-only in the sandbox. Automatic approval rejected
  writing it; update the index when write access is granted.





