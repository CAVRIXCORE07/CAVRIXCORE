CavrixCore Full Version - Dark Futuristic Upgrade (non-destructive changes)

What was added/changed:
- Dark futuristic global CSS: styles/global.darkfuturistic.css (visuals only)
- FuturisticEffects component for cursor glow and background parallax (src/components/FuturisticEffects.tsx)
- Ensured _app imports the global CSS (created src/pages/_app.tsx if none existed)
- Added Tailwind & PostCSS configs (tailwind.config.cjs, postcss.config.cjs)
- Updated package.json with animation and tailwind deps (gsap, framer-motion, tailwindcss)
- Dockerfile, render.yaml, GitHub Actions workflow added (for Render deploy + Docker)
- Prisma schema swapped to postgresql provider (prisma/schema.prisma backed up to .bak)
- .env.example updated with production-ready variables
- All theme/content files were NOT modified except the footer credit change earlier (mrdryanox -> cavrixcore).
- Original uploaded tar was preserved as a backup in the environment where this was run.
