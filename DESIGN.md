# Design System Document

## 1. Overview & Creative North Star: "The Digital Sanctuary"

This design system is not a mere utility; it is a **Digital Sanctuary**. In a world of notification fatigue, this system prioritizes cognitive ease through an "Editorial Focus" lens. We move away from the "boxy" nature of traditional SaaS interfaces by embracing **Tonal Depth** and **Asymmetric Breathing Room**. 

The interface should feel like an expensive, matte-finish notebook found in a high-end stationery shop in Istanbul—tactile, quiet, and premium. We achieve this by breaking the grid with intentional whitespace and replacing harsh structural lines with soft, organic transitions of light and shadow.

---

## 2. Colors: Tonal Layering & The "No-Line" Rule

The palette is built on a foundation of deep Slates and ethereal Violets. To maintain a premium feel, we strictly follow the **No-Line Rule**: boundaries are created through color shifts, never 1px solid borders.

### Surface Hierarchy & Nesting
Instead of flat containers, we treat the UI as a series of physical layers.
- **Base Layer:** `surface` (#060e20) — The infinite canvas.
- **Secondary Surfaces:** `surface_container_low` (#06122d) — Used for sidebars or navigation.
- **Elevated Surfaces:** `surface_container` (#05183c) — Used for the main note-writing area.
- **Active/Floating Surfaces:** `surface_container_highest` (#00225a) — For active states or modal overlays.

### The "Glass & Gradient" Rule
To add "soul" to the productivity experience:
- **CTAs:** Use a subtle linear gradient from `primary` (#bdc2ff) to `primary_container` (#2f3aa3) at a 135-degree angle.
- **Floating Elements:** Modals and tooltips must use **Glassmorphism**. Apply `surface_variant` with a 60% opacity and a `24px` backdrop-blur to allow the content underneath to bleed through softly.

---

## 3. Typography: Editorial Authority

We pair **Manrope** for high-level structure and **Inter** for the heavy lifting of reading and writing. The scale is dramatic to create a sense of hierarchy without needing bold colors.

| Role | Token | Font | Size | Weight | Turkish Context |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | 700 | "Bugün" (Hero headers) |
| **Headline** | `headline-md` | Manrope | 1.75rem | 600 | "Not Defterim" (Section titles) |
| **Title** | `title-md` | Inter | 1.125rem | 500 | "Toplantı Notları" (Card titles) |
| **Body** | `body-lg` | Inter | 1.0rem | 400 | "Fikirler burada başlar..." (Writing) |
| **Label** | `label-sm` | Inter | 0.6875rem | 600 | "DÜZENLENDİ" (Metadata) |

---

## 4. Elevation & Depth: The Layering Principle

We reject the "drop shadow" of the early 2000s. Hierarchy is achieved through **Tonal Stacking**.

- **Ambient Shadows:** For floating menus, use a shadow with a 40px blur, 0% spread, and a color of `rgba(0, 0, 0, 0.4)`. It should feel like a soft glow of darkness, not a hard shadow.
- **The Ghost Border:** If a separator is required for accessibility, use `outline_variant` (#2b4680) at **15% opacity**. It should be barely perceptible—a "ghost" of a line.
- **Corner Radius:** Follow the Roundedness Scale strictly. 
  - Main containers: `lg` (1rem).
  - Buttons/Inputs: `DEFAULT` (0.5rem).
  - Search bars: `full` (9999px).

---

## 5. Components: Functional Elegance

### Buttons (Butonlar)
- **Primary:** Gradient from `primary` to `primary_container`. Text: `on_primary`. Soft `lg` rounding.
- **Secondary:** Surface-only with a `Ghost Border`. Text: `on_surface`.
- **States:** On hover, increase the opacity of the `surface_tint` overlay by 8%.

### Input Fields (Giriş Alanları)
- **Text Area:** No background color. Only a bottom "Ghost Border" that expands into a full `primary` border on focus. 
- **Label Text:** Use `label-md` in `on_surface_variant`. 
- **Error State:** `error` (#ec7c8a) text with a subtle `error_container` background glow.

### Cards & Note Lists (Not Listeleri)
- **Constraint:** Prohibit divider lines. 
- **Method:** Separate note items using `24px` of vertical whitespace. On hover, the background should shift from `surface` to `surface_container_low`.
- **Chips (Etiketler):** Small, `full` rounded elements using `secondary_container`. Text in Turkish (e.g., "Önemli", "İş", "Kişisel").

### Specialist Component: The "Zen Focus" Bar
A floating bottom bar (Glassmorphism) containing word count ("240 Kelime") and a "Sadece Yaz" (Zen Mode) toggle. It should use `surface_container_highest` with high transparency.

---

## 6. Do’s and Don’ts (Yapılması Gerekenler ve Kaçınılması Gerekenler)

### Do’s
- **Geniş Boşluklar (Large Whitespace):** Give your text room to breathe. The note-taking experience should never feel cramped.
- **Tonal Hiyerarşi:** Use `surface_container_low` for the sidebar and `surface` for the editor to naturally guide the eye to the content.
- **Yumuşak Geçişler:** All hover and focus states must have a minimum `200ms` ease-in-out transition.

### Don’ts
- **Saf Siyah Kullanmayın:** Never use `#000000` for backgrounds. Use `surface_dim` (#060e20) to maintain depth and prevent eye strain.
- **Sert Kenarlar:** Avoid `none` roundedness. Even the sharpest corners should have at least `sm` (0.25rem) rounding to feel "modern."
- **Gürültülü İkonlar:** Do not use filled, multi-colored icons. Use thin-stroke (1.5px) outline icons in `on_surface_variant`.

---