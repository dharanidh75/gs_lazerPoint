# GS Lazer Point - Design System Specification
Generated following the `ui-ux-pro-max-skill` methodology.

## 1. Context & Business Domain
- **Product**: GS Lazer Point - Precision Gold & Silver Laser Services Showcase
- **Theme Constraints**: White (Background) + Yellow (Gold/Structure) + Green (Emerald/Laser/Action)
- **Target Audience**: Retail jewelry store owners, master goldsmiths, silversmiths, bespoke jewelry buyers, antique collectors.
- **Tone & Mood**: High-tech luxury, clinical precision, metallurgical trust, clean and modern.

## 2. 60-30-10 Color Architecture
- **60% Dominant (Canvas & Backgrounds)**:
  - Base Background Canvas: `#FFFFFF` (pure luminous white)
  - Secondary Surface / Off-white: `#F8FAFC` (slate-50) & `#F9FAFB` (neutral tint)
  - Card Surfaces: `#FFFFFF` with soft shadows (`0 4px 20px -2px rgba(15, 23, 42, 0.05)`)
  - Border System: `#E2E8F0` (light border) / `#CBD5E1` (active)
- **30% Secondary (Structure, Typography & Warm Yellow / Gold Accents)**:
  - High Contrast Headings: `#0F172A` (deep slate-900, contrast > 12:1 against white)
  - Body Copy & Secondary Text: `#475569` (slate-600, contrast > 6:1 for full WCAG AAA compliance)
  - Yellow / Gold Accents:
    - Primary Gold / Warm Yellow: `#D97706` / `#B45309` (accessible on white)
    - Badge Backgrounds: `#FEF3C7` (warm amber-100) with `#92400E` (amber-800) text
    - Metallic Gradient: `linear-gradient(135deg, #F59E0B 0%, #D97706 100%)`
    - Yellow Card Borders: `rgba(217, 119, 6, 0.25)`
- **10% Accent / Focus (Laser Emerald Green)**:
  - Primary CTA Buttons: `#059669` / `#10B981` (emerald green) with `#FFFFFF` text (contrast > 4.6:1)
  - Hover CTA: `#047857` (emerald-700)
  - Subtle Green Badge Surface: `#ECFDF5` (emerald-50) with `#065F46` (emerald-800) text
  - Active Indicators & Pulsing Laser Accents: `#10B981`

## 3. Typography Hierarchy
- **Heading Family**: `'Outfit', 'Cinzel', sans-serif`
  - H1: 3.25rem (52px), weight 800, line-height 1.15
  - H2: 2.25rem (36px), weight 800, line-height 1.2
  - H3: 1.35rem (22px), weight 700
- **Body Family**: `'Outfit', system-ui, sans-serif`
  - Body Large: 1.12rem (18px), line-height 1.7
  - Body Regular: 0.95rem (15px), line-height 1.65
- **Technical & Metric Badges**: `'Space Grotesk', monospace`

## 4. Anti-Patterns Flagged & Avoided
- ❌ **No dark mode**: Fully shifted to a clean, luminous white canvas.
- ❌ **No unreadable yellow text on white**: Yellow/gold is paired with deep amber `#92400E` or dark borders to strictly satisfy WCAG 4.5:1 contrast standards.
- ❌ **No low touch-targets**: All buttons and interactive pills maintain `>= 44px` height.
- ❌ **No sudden transitions**: 250ms - 350ms cubic-bezier transitions on hover states.
- ❌ **No viewport overflow traps**: Full mobile responsiveness with fluid flex/grid.
