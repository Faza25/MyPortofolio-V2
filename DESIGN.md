# Portfolio visual system

The user-pinned direction is soft neo-brutalism and playful minimalism, specified in `portfolio_redesign_codex.md`. The reference screenshot was not available during implementation; no screenshot fidelity is claimed.

- Warm cream (#FAF8F1) is the page surface; white cards use almost-black (#171717) outlines and small offset shadows.
- Decorative blue is #4778E7. Text and filled controls use darker blue for readable contrast. Coral (#F16B6B) and yellow (#FFD66B) are restrained accents.
- Locally hosted Outfit headings and DM Sans body text; fonts retain their OFL licenses in public/fonts.
- Pill navigation and controls, 16px content cards, a rounded photo frame with a blue circle and two geometric stickers.
- Preserve Indonesian content, factual profile data, project links, routes, form behavior, filters, dialogs, and pausable role animation.
- Mobile stacks the hero, preserves 44px controls, and contains decorations. Reduced motion disables transitions and presents static roles.

The homepage is an Experience surface: identity and real photograph lead into background, projects, skills, and contact. Standalone pages share the same tokens and components.

## Footer

The shared footer follows the three-column composition in `footer.png`: profile identity and introduction, navigation, and social/email links. It uses a soft blue (#E1E9FB) surface to distinguish it from the cream page, with ink outlines, a blue wordmark, yellow navigation label, coral connection label, and small offset shadows. The bottom divider separates copyright from the current-page back-to-top link. Below 720px the identity spans the full width above two link columns; the bottom row stacks and its controls wrap. Profile copy and contact destinations come from the existing profile data. Links retain 44px hit areas, visible focus, and reduced-motion-aware hover feedback.

## Motion

Both the homepage `/#skill` section and standalone `/skills` page follow `referensi.png`: a white surface, tilted green (#00E567) heading, and square white skill tiles with 3px ink borders and 5px offset shadows. All twelve skills share one horizontal strip without category headings, using a seamless 48-second GSAP loop and original brand logo colors. The strip pauses offscreen, in hidden tabs, and on hover. Keyboard focus makes it static and horizontally scrollable. System reduced motion replaces the strips with static wrapping grids. Repeated tiles are hidden from assistive technology.

Skill meters fill once on viewport entry using GSAP scaleX, preserving their actual widths and accessible proficiency values. Education connectors grow downward while entry text appears in a short sequence. These effects respect the system reduced-motion preference; their section containers do not also reveal. All values and timeline content are visible without JavaScript.

The hero name and primary section titles reveal word by word on first viewport entry, with a 560ms rise and fade per word and a 90ms stagger. The introduction follows the hero name. The portrait stays anchored while its stickers float by 4–5px on 3.8–4.6s cycles. All content is visible without JavaScript.

`PageMotion` owns route-level GSAP and ScrollTrigger cleanup. Supporting content reveals on viewport entry. Separate transforms on the skills viewport, strip, and cards let the entrance, marquee, and hover feedback run together. Sticker movement and role typing pause offscreen and in hidden tabs. System reduced-motion changes cancel entrance effects and decorative movement. Keyboard focus completes any active reveal immediately.

Cards, icons, navigation and contact actions use 200ms feedback. Pressed buttons retain tactile feedback; disabled buttons do not lift. Desktop navigation has no menu button; the right-aligned portrait and stacked mobile layout are preserved.
