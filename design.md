# RestOS Design System

This file outlines the design and color system used throughout the RestOS project.

## Typography
- **Primary Font (Sans-serif)**: `Inter`, ui-sans-serif, system-ui, sans-serif
  Used for most of the body text and interactive elements.
- **Secondary Font (Serif)**: `Playfair Display`, ui-serif, Georgia, serif
  Used for headings, titles, and conveying a sense of elegance and luxury.

## Color Palette

Our colors are designed to feel vibrant, premium, and welcoming. We lean into a Kyoto-inspired aesthetic combining rich darks with soft, cherry-blossom pinks.

### Primary Colors
- **Primary Brand**: `#ac2471` (Deep Magenta/Cherry)
- **Primary Container**: `#ff69b4` (Hot Pink)
- **Secondary Brand**: `#874e58` (Muted Rosewood)

### Backgrounds & Surfaces
- **Brand Background**: `#fef8f5` (Warm off-white)
- **Brand Surface**: `#ffffff` (Pure white)
- **On Brand Surface**: `#1d1b19` (Near black for high-contrast text)
- **On Brand Variant**: `#564149` (Soft dark brown/purple for secondary text)

### Containers
- **Brand Container**: `#f2ede9`
- **Brand Container Low**: `#f8f2ef`
- **Brand Container High**: `#ede7e4`

### Accents & Outlines
- **Brand Outline**: `#897179`
- **Brand Outline Variant**: `#dcbfc9`
- **Brand Secondary Container**: `#ffb6c1`
- **Brand Pink Glow**: `#ffe6f2`

## Utility Classes

We employ custom utilities tailored to enhance the visual aesthetic:

- **`.paper-grain`**: Applies a subtle, natural paper texture to the background to evoke a traditional, handcrafted feel.
- **`.bounce-effect`**: A smooth hover transformation scaling up slightly using a custom cubic-bezier timing function (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for buttons and cards.
- **`.luxury-shadow`**: A very soft, expansive drop shadow (`box-shadow: 0px 10px 30px rgba(44, 42, 40, 0.05)`) that gives depth to cards without being too harsh.
- **`.transition-all-custom`**: standard global smooth transition using `cubic-bezier(0.4, 0, 0.2, 1)`.

## Micro-animations

Dynamic aesthetics are crucial. We incorporate hover states that slightly translate elements (`hover:-translate-y-1`, `hover:scale-102`), use subtle rotations for mockups, and glow effects (like the pink glow behind primary cards) to make the app feel alive and premium.
