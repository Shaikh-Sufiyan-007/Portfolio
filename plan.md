# Sufiyan — Cinematic Developer Portfolio

## Implementation approach

Build a plain JavaScript React/Vite single-page experience with seven semantic chapters connected by one scroll narrative. The existing portfolio source is preserved and extended in place: its numerical preloader now hands off to one GSAP-controlled cinematic intro, while the existing page sections, Lenis scroll system, and lazy Three.js scene remain the homepage underneath.

The visual system is **dark cinematic luxury**: deep charcoal and midnight black create a quiet stage, warm champagne/amber accents communicate craft and confidence, and editorial typography makes the portfolio feel authored rather than templated. The page uses a fixed, persistent React Three Fiber canvas behind the content instead of mounting separate scenes for each section. The 3D environment is procedural—an abstract metallic torus-knot centerpiece, a small ring system, instanced particles and controlled lights—so it stays light, avoids unverified external model assets, and can be reduced or disabled cleanly.

The first viewport renders immediately with the existing numerical preloader and never waits for the 3D canvas. After the count reaches 100%, `CinematicIntro` uses GSAP to raise a black curtain from the bottom, replace one centered greeting at a time across English, Hindi, Spanish, French, German, Italian, Portuguese, Japanese, Korean and Arabic, then lift the curtain upward to reveal the existing homepage. A session key prevents replay during internal navigation or subsequent reloads in the same browser session. The scene is lazy-mounted with `IntersectionObserver` near the “digital world” chapter and includes a static fallback when WebGL is unavailable. GSAP and ScrollTrigger coordinate chapter progress, text entrances, project reveals and the scene’s camera/object motion. Lenis starts after the intro unlocks the page, while reduced-motion mode simplifies large transitions and disables the paint trail.

Project and profile content live in centralized data modules. The four projects are presented honestly: real descriptions and stacks are included; missing screenshots, repositories and demos use explicit placeholders or disabled actions. DHATUPOSHNA is marked “In progress” until a real implementation URL or screenshot is supplied. The contact form validates fields locally and clearly explains that delivery is not configured until an email/backend service is connected.

## Design direction

- **Design movement:** editorial digital brutalism softened by cinematic art direction—large serif headlines, asymmetrical chapter compositions, quiet negative space, and restrained metallic details.
- **Core principles:** authored hierarchy over template grids; atmosphere without visual noise; motion as narrative punctuation; content credibility over decoration.
- **Color philosophy:** charcoal and black create depth for the story, ivory protects readability, and champagne/amber are reserved for signals of focus—active navigation, chapter markers, lines, and calls to action.
- **Layout paradigm:** a vertical, chapter-based composition with a fixed scene, offset editorial columns, oversized numerals, horizontal project rails, and pinned moments rather than repetitive card grids.
- **Signature elements:** a thin champagne progress rail; a “signal” ring motif echoed in the 3D scene and chapter metadata; and an ivory/champagne spotlight that follows the pointer only on desktop.
- **Interaction philosophy:** interactions should feel deliberate and tactile. Hover states expose context, buttons nudge rather than bounce, and scroll changes the atmosphere without stealing control. Every action remains keyboard reachable.
- **Animation:** quick entrance sequencing (2–3s maximum), 600–900ms section reveals, scrubbed scene progress, soft ease-out transitions, and no perpetual motion beyond the subtle scene drift and scroll indicator. `prefers-reduced-motion` swaps to opacity/transform fades.
- **Typography system:** Playfair Display for expressive display text, Manrope for UI/body, and JetBrains Mono for chapter labels, metadata and technical tags. Headlines use tight leading with careful italics; body copy stays readable at 16–18px.
- **Brand essence:** “A full stack developer shaping useful systems into meaningful digital experiences.” Personality: thoughtful, precise, exploratory.
- **Brand voice:** direct, reflective and quietly confident. Example lines: “Turning ideas into functional digital products.” / “Let’s build something meaningful.”
- **Wordmark & logo:** a compact `S/` monogram in a champagne square bracket, used as a text mark rather than an image asset.
- **Signature brand color:** Champagne Gold `#D8BC83`.

## Source structure

```text
index.html
package.json
vite.config.js
public/
  manus-routes.json
src/
  main.jsx
  App.jsx
  data/
    profile.js
    projects.js
    skills.js
	  journey.js
	  socialLinks.js
	components/
	  layout/
	    CinematicIntro.jsx
	    introState.js
	    Preloader.jsx
	    Navbar.jsx
	    ScrollProgress.jsx
	    CustomCursor.jsx
	    Footer.jsx
	  three/
	    ExperienceCanvas.jsx
	    Scene.jsx
	    WebGLFallback.jsx
	  sections/
	    Hero.jsx
	    DigitalWorld.jsx
	    About.jsx
	    Projects.jsx
	    Skills.jsx
	    Journey.jsx
	    Contact.jsx
	  ui/
	    ChapterHeader.jsx
	    MagneticButton.jsx
	    SectionReveal.jsx
  hooks/
    useReducedMotion.js
    useWebGLSupport.js
    useDeviceCapability.js
    useLenis.js
  styles/
    variables.css
    global.css
    animations.css
    responsive.css
```

`App.jsx` owns the page shell, loading state and section registration. Layout components own navigation/cursor/progress chrome. The section modules only render chapter content and invoke reusable reveal primitives. The scene modules own all WebGL lifecycle, adaptive quality and disposal. Data modules keep editable facts and links out of presentation code.

## Chapter mapping

1. **Cinematic introduction:** preloader, hero wordmark, status label, scroll cue and portrait placeholder.
2. **Enter my digital world:** lazy 3D canvas, atmospheric procedural scene and scene notes.
3. **Beyond the code:** background, education, interests and personal statement in editorial columns.
4. **Things I’ve built:** four project presentations with preview placeholders, stacks, honest status and detail drawers.
5. **Tools behind the experience:** categorized technology ecosystem with hover/focus descriptions instead of proficiency percentages.
6. **Every step builds something:** education, CodSoft internship, certification and project-learning timeline.
7. **Have an idea?:** final CTA, real-link placeholders, resume placeholder and validated contact form with delivery-status messaging.

## Interaction and quality constraints

- Smooth scrolling uses Lenis and GSAP ScrollTrigger refresh/cleanup.
- Desktop custom cursor is `pointer-events: none`, preserves native focus outlines and is disabled for touch/coarse pointers. Its single canvas overlay interpolates toward the pointer, draws a continuous silver/blue liquid trail with speed-reactive width, adds restrained lime sparks and click ripples, and scales the 14px core on interactive hover.
- Navigation uses semantic links, active chapter state, mobile menu state and `aria-expanded`.
- All cards/actions are keyboard reachable; detail panels use buttons and `aria-live` status messaging.
- Missing media is represented by labeled placeholders with useful alt text, never fabricated screenshots.
- WebGL support, reduced motion and lower-capability heuristics choose reduced particle counts and simplified scene settings.
- No horizontal overflow; mobile uses a lighter scene and a single-column chapter flow.
- `public/manus-routes.json` declares the `/` route for preview and publication tooling.

## Build and serving

Use Vite with ESM JavaScript. Install the small runtime set `react`, `react-dom`, `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `lenis`, and `lucide-react`. The local preview will run on the managed session port from Webdev configuration, bound to `127.0.0.1` with strict port behavior. Validate with `npm run build`, the managed diagnostics hook, the route manifest request, and a local HTTP readiness probe. No contact-service secret is requested because the brief explicitly requires honest non-delivery feedback until a real provider is configured.
