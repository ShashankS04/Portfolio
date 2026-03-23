```markdown
# Design System Specification: The Kinetic Luminal Document

## 1. Overview & Creative North Star: "The Digital Curator"
This design system moves beyond the "developer template" by adopting the persona of **The Digital Curator**. It rejects the rigid, boxy constraints of standard web grids in favor of a fluid, high-tech editorial experience. Inspired by the precision of Apple and the mathematical beauty of Stripe, this system utilizes "Atmospheric Depth"—where UI elements aren't just placed on a screen, but exist within a pressurized, dark-matter environment.

**The Signature Look:** Intentional asymmetry, overlapping glass surfaces, and high-contrast typography scales that make code feel like art and projects feel like gallery installations.

---

## 2. Colors: Chromatic Depth
The palette is rooted in an ultra-deep `#0e0e0e` (Surface), punctuated by hyper-saturated "electric" accents that mimic the glow of a high-end terminal.

### The "No-Line" Rule
**Standard 1px solid borders are strictly prohibited for sectioning.** 
Structural boundaries must be defined through:
1.  **Tonal Shifts:** Transitioning from `surface` to `surface-container-low` to define a new content area.
2.  **Negative Space:** Utilizing the `20` (7rem) or `24` (8.5rem) spacing tokens to create a cognitive break between concepts.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of semi-transparent materials. 
*   **Base Level:** `surface` (#0e0e0e).
*   **Secondary Level:** `surface-container-low` (#131313) for large background sections.
*   **Floating Level:** `surface-container-highest` (#262626) with 80% opacity and a 20px backdrop-blur for cards.

### The "Glass & Gradient" Rule
To achieve a "Vercel-premium" feel, use gradients as light sources. Main CTAs should use a linear gradient from `primary` (#85adff) to `secondary` (#ac89ff) at a 135-degree angle. This provides a "visual soul" that flat colors lack.

---

## 3. Typography: The Editorial Engine
We use a high-contrast scale to create an authoritative, sophisticated hierarchy. All type is set in a clean, neo-grotesque sans-serif (Inter/Geist/San Francisco).

*   **Display (The Hook):** Use `display-lg` (3.5rem) for hero statements. Tighten letter-spacing to -0.04em. This is your "Apple-style" impact moment.
*   **Headline (The Narrative):** `headline-md` (1.75rem) should be used for section titles. Pair these with a `secondary` color accent to draw the eye.
*   **Body (The Detail):** `body-lg` (1rem) is the workhorse. Use `on_surface_variant` (#adaaaa) for secondary descriptions to reduce visual noise.
*   **Labels (The Metadata):** `label-md` (0.75rem) should always be uppercase with +0.1em tracking to denote high-tech precision.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "heavy" for this aesthetic. We achieve lift through light, not darkness.

### The Layering Principle
Instead of shadows, use **Surface Nesting**. 
*   **Example:** A project card (`surface-container-high`) sitting on a section background (`surface-container-low`). The 2-step jump in the container scale provides enough contrast to imply depth without a single line of CSS shadow.

### Ambient Shadows
If a "Floating" state (like a Modal or Hovered Card) is required:
*   **Shadow:** `0 20px 40px rgba(0, 0, 0, 0.4)`
*   **Tinted Glow:** Add a subtle 1px inner-stroke using `outline-variant` at **15% opacity**. This simulates light catching the "edge" of the glass.

### Glassmorphism
For the Navigation Bar and Floating Action Buttons:
*   **Background:** `surface-container-highest` at 60% opacity.
*   **Backdrop-Blur:** `blur(12px)`.
*   **Result:** A "frosted" effect that allows the underlying gradients and content to bleed through, integrating the UI into a single cohesive atmosphere.

---

## 5. Components: Precision Primitives

### Buttons
*   **Primary:** Gradient (`primary` to `secondary`), `full` roundedness, `body-lg` bold text. No border.
*   **Secondary:** Glass effect. `surface-container-highest` at 40% opacity with a 1px "Ghost Border" (`outline-variant` @ 20%).
*   **Interaction:** On hover, increase the `backdrop-blur` and scale the component by 1.02x.

### Cards (The "Gallery" Item)
*   **Radius:** Always use `lg` (2rem / 32px) or `xl` (3rem / 48px).
*   **Content:** No dividers. Use `Spacing 6` (2rem) to separate the image from the text.
*   **Background:** `surface-container-low`.

### Inputs & Fields
*   **Style:** Minimalist underline or subtle container.
*   **Focus State:** The border does not change color; instead, the background shifts to `surface-container-high` and the `tertiary` (#8ff5ff) color is used for the cursor/caret.

### Chips (Tech Stack Tags)
*   **Style:** `surface-container-highest` background, `label-md` typography.
*   **Accent:** A 4px dot of `primary` or `tertiary` next to the text to indicate "Active" or "Live" status.

---

## 6. Do's and Don'ts

### Do:
*   **DO** use asymmetric layouts. Place a large `display-lg` heading on the left and a small `body-md` paragraph shifted to the right.
*   **DO** use `surface-container-lowest` (#000000) for deep-nesting items like code blocks to make them feel "recessed" into the page.
*   **DO** ensure all glass elements have sufficient backdrop-blur (12px+) to maintain text readability.

### Don't:
*   **DON'T** use 100% opaque borders. It breaks the "liquid" feel of the dark theme.
*   **DON'T** use standard "Blue" links. Use `primary` (#85adff) with a subtle bottom-margin hover effect.
*   **DON'T** crowd the interface. If you feel like you need a divider line, you actually need more whitespace (`Spacing 10`).
*   **DON'T** use pure white text for everything. Use `on_surface` (#ffffff) for headings and `on_surface_variant` (#adaaaa) for body text to create a natural hierarchy.

---

## 7. Signature Interaction: The "Lume" Hover
When a user hovers over a major card or section, apply a subtle radial gradient background that follows the mouse cursor—using a very low opacity (5%) version of the `primary` color. This reinforces the high-tech, responsive nature of the "Digital Curator" persona.```