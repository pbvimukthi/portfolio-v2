
---
name: personal-portfolio
description: Complete development, redesign, React architecture, Three.js, UI/UX, creative cursor, animation, accessibility, and performance guidelines for a premium personal portfolio.
---

# Personal Portfolio Development Skill

## 1. Project Identity

This is the user's personal portfolio website.

It is an independent project, separate from all other websites and organizations.

The objective is to create a premium, modern, memorable, visually impressive personal portfolio that communicates the user's identity, technical skills, projects, and personality.

The final website should feel carefully designed and professionally developed, not like a generic portfolio template.

## 2. Mandatory Project Inspection

Before making changes:

1. Inspect the complete project structure.
2. Read package.json and understand dependencies.
3. Identify the React architecture and build system.
4. Inspect all existing pages and components.
5. Understand the current Three.js implementation.
6. Inspect existing scroll animations.
7. Inspect the custom cursor implementation.
8. Review existing styles, colors, typography, and layouts.
9. Inspect existing assets and project content.
10. Identify existing functionality worth preserving.

Do not immediately rewrite the project.

Never assume a particular framework or library without checking the existing code.

## 3. Existing Theme Preservation

The user likes the existing portfolio's theme.

This is an important design constraint.

- Preserve the existing visual identity.
- Retain the established color palette unless there is a strong reason to refine it.
- Preserve the overall atmosphere and aesthetic.
- Improve typography, spacing, proportions, contrast, and visual hierarchy.
- Improve consistency across sections.
- Avoid replacing the entire design with a generic template.

The goal is to elevate the existing theme, not abandon it.

## 4. Premium UI/UX Design

Prioritize:

- Strong visual hierarchy.
- Elegant typography.
- Balanced whitespace.
- Consistent spacing.
- High-quality layouts.
- Carefully designed section transitions.
- Meaningful visual details.
- Smooth interactions.
- Professional presentation.

Avoid:

- Generic portfolio layouts.
- Excessive gradients.
- Unnecessary glowing effects.
- Excessive glassmorphism.
- Random floating decorations.
- Excessively rounded cards.
- Inconsistent spacing.
- Unnecessary visual clutter.

Every design element should serve a purpose.

## 5. Three.js Experience Redesign

The user dislikes the existing Three.js scroll-driven animation.

Do not simply preserve or reproduce the existing animation.

First inspect how it works and identify its limitations.

Explore alternative experiences such as:

- Ambient 3D scenes.
- Interactive 3D objects.
- Mouse-responsive environments.
- Subtle camera movement.
- Controlled transitions between scenes.
- Carefully designed 3D hero experiences.

The preferred direction is an elegant combination of ambient motion and meaningful interaction.

Requirements:

- Avoid excessive scroll-linked transformations.
- Avoid distracting movement.
- Do not make scrolling feel like controlling a complicated animation.
- Keep the 3D experience visually connected to the existing theme.
- Ensure 3D elements complement rather than compete with content.
- Maintain good performance.
- Provide graceful fallbacks when WebGL is unavailable.
- Respect reduced-motion preferences.

Do not remove Three.js entirely without user approval.

## 6. Creative Custom Cursor

The existing portfolio has a minimal dot-and-ring cursor.

The user dislikes this design.

Do not reuse the conventional dot-and-ring cursor.

Create a more distinctive and creative cursor concept that complements the portfolio's visual identity.

Possible approaches:

- Creative geometric cursor.
- Morphing cursor.
- Context-aware cursor.
- Shape-based interactions.
- Subtle magnetic interactions.
- Carefully controlled motion effects.

The cursor should:

- Feel smooth and responsive.
- Have a distinctive visual identity.
- Adapt to different interactive elements.
- Avoid excessive trailing effects.
- Never obstruct important content.
- Avoid unnecessary lag.
- Work consistently throughout the website.
- Be disabled or replaced with native pointer behaviour on touch devices.
- Respect reduced-motion preferences.

Do not implement a different unrelated cursor design in every section.

Build one cohesive cursor system with contextual states.

## 7. Unified Hover and Interaction System

All interactive elements must follow one consistent interaction language.

This includes:

- Navigation links.
- Primary buttons.
- Secondary buttons.
- Project cards.
- Social links.
- Icons.
- Interactive images.
- Other clickable elements.

Requirements:

- Consistent animation timing.
- Consistent easing.
- Consistent visual feedback.
- Clear hover states.
- Clear active states.
- Accessible keyboard focus states.
- Meaningful cursor responses.
- Subtle and intentional transitions.

Avoid random hover effects.

Buttons should feel like part of the same design system, even when their visual styles differ.

## 8. React Architecture

- Use reusable functional components.
- Follow the existing project architecture.
- Keep components focused.
- Separate data and presentation where appropriate.
- Avoid duplicated code.
- Use meaningful names.
- Avoid unnecessary abstractions.
- Avoid unnecessarily large components.
- Preserve existing functionality.

Inspect existing components before creating replacements.

## 9. Three.js Technical Quality

- Optimize geometry, materials, textures, and lighting.
- Reuse geometries and materials where appropriate.
- Avoid unnecessary draw calls.
- Use instancing where beneficial.
- Dispose of unused resources.
- Clean up animation loops and event listeners.
- Avoid unnecessary renderer creation.
- Optimize texture loading.
- Avoid unnecessary React state updates during animation frames.
- Handle WebGL failures gracefully.

Follow the existing Three.js implementation style unless a migration is justified and approved.

## 10. Responsive Design

Support:

- Large desktop displays.
- Standard desktop displays.
- Laptops.
- Tablets.
- Mobile phones.

Ensure:

- Navigation works correctly.
- Layouts adapt naturally.
- Typography scales properly.
- No unintended horizontal overflow.
- Interactive elements work on touch devices.
- 3D scenes adapt to screen dimensions.
- Expensive effects can be reduced on lower-powered devices.

Mobile must receive deliberate design attention.

## 11. Accessibility

- Use semantic HTML.
- Maintain proper heading hierarchy.
- Provide accessible names for icon buttons.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Use sufficient color contrast.
- Provide image alternative text.
- Respect reduced-motion preferences.
- Do not rely exclusively on hover interactions.

## 12. Performance

Performance is especially important because the project uses Three.js.

Prioritize:

- Lazy loading.
- Code splitting.
- Optimized images.
- Efficient asset loading.
- Reduced unnecessary renders.
- Optimized WebGL rendering.
- Memory management.
- Responsive rendering quality.
- Minimal unnecessary dependencies.

Never sacrifice usability and performance for decorative effects.

## 13. Personal Branding and Content

This website represents a real person.

- Preserve accurate personal information.
- Preserve actual project details.
- Never invent experience or qualifications.
- Never fabricate achievements.
- Keep project information editable.
- Present technical skills clearly.
- Use placeholders only when information is unavailable.

## 14. Code Quality

- Follow existing coding conventions.
- Use TypeScript if already configured.
- Avoid unnecessary dependencies.
- Avoid unused imports.
- Avoid duplicated logic.
- Avoid unexplained magic numbers.
- Handle errors properly.
- Keep styles maintainable.
- Avoid unnecessary TypeScript suppressions.

## 15. Development Workflow

For major changes:

1. Inspect the relevant implementation.
2. Explain the proposed changes.
3. Identify affected files.
4. Implement in logical stages.
5. Preserve unrelated functionality.
6. Check responsive layouts.
7. Verify cursor interactions.
8. Verify animations.
9. Check browser console errors.
10. Run available lint and build commands.

Do not claim successful testing without actually verifying it.

## 16. Final Quality Standard

The final portfolio must feel:

- Premium.
- Clean.
- Modern.
- Distinctive.
- Responsive.
- Technically impressive.
- Visually consistent.
- Smooth and interactive.
- Fast and maintainable.

Prioritize thoughtful design and quality over unnecessary complexity.
