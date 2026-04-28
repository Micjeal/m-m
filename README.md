# Trailors — Bespoke Tailoring Website

## Project Overview
A premium, dark-luxury frontend for Trailors, Kampala's bespoke tailoring house.
Inspired by the Nexus design reference — rebuilt for the tailoring vertical.

## File Structure
```
trailors/
├── index.html              # Main HTML entry point
├── README.md               # Project documentation
└── assets/
    ├── css/
    │   └── style.css       # Complete responsive styling (13 blocks)
    ├── js/
    │   └── main.js         # 8 interactive JS modules
    └── images/
        └── .gitkeep        # Directory placeholder
```

## CSS Sections (style.css)
| Block | Purpose |
|-------|---------|
| 1. Variables & Reset | Design tokens, CSS variables, box-model reset |
| 2. Typography | Font scale, heading/body rules |
| 3. Utilities | Shared classes: container, buttons, labels |
| 4. Navigation | Fixed navbar, scroll state, mobile overlay |
| 5. Hero | Full-height hero + bento grid cards |
| 6. Services | 4-column service card grid |
| 7. Gallery | Filterable portfolio grid |
| 8. Stats | Horizontal KPI strip |
| 9. Testimonials | Auto-advancing carousel |
| 10. Booking | Two-column booking form |
| 11. Footer | Brand + links + social |
| 12. Responsive | Mobile breakpoints (1024px, 768px) |
| 13. Animations | Keyframes + scroll reveal classes |

## JS Modules (main.js)
| Module | Purpose |
|--------|---------|
| navInit() | Scroll-aware navbar + mobile burger menu |
| heroAnimations() | Bento card count-up on load |
| servicesHover() | 3D card tilt on mouse move |
| galleryFilter() | Category filter with fade transitions |
| statsCountUp() | Scroll-triggered number animation |
| testimonialsSlider() | Touch/click carousel with dots + autoplay |
| bookingForm() | Form validation + success state |
| revealOnScroll() | IntersectionObserver scroll reveal |

## Design System
- **Fonts**: Cormorant Garamond (display) + DM Sans (body)
- **Colors**: Obsidian bg, gold accents (#C0A062), cream text
- **Theme**: Dark luxury editorial — bespoke atelier meets digital precision
- **Radius**: 16px cards, 8px buttons
- **Breakpoints**: 1024px (tablet), 768px (mobile)

## Next Steps (Phase 2)
- Replace gallery placeholder divs with real photography
- Connect booking form to a backend / Formspree endpoint
- Add WhatsApp floating CTA button
- Integrate Google Maps embed in footer
- Add page preloader animation
