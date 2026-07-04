# Price Academy Frontend Rules

## Tech stack
- Use React with Vite.
- Use JavaScript only.
- Do not use TypeScript.
- Use JSX files, not TSX files.
- Use React Router DOM where routing is logically needed.
- Use lucide-react for icons.
- Use plain CSS or CSS modules.
- Do not add unnecessary libraries.

## Assets
- All images must be placed under:
  public/assets/img
- Do not import images from src/assets unless explicitly requested.
- Use public image paths like:
  /assets/img/image-name.png

## Architecture rules
- Avoid prop drilling.
- Simple parent-to-child props are allowed.
- If data needs to pass through many unrelated or deeply nested components, use React Context.
- Use Context only for real shared/global state such as:
  - language
  - theme
  - auth
  - globally reused programs/teachers data
- Do not use Context for every small prop.
- Keep components small, readable, and reusable.
- Do not put the whole page inside App.jsx.
- Do not modify unrelated files.
- Avoid duplicate code.

## Routing rules
- Use React Router logically where needed.
- Keep App.jsx clean.
- Put route definitions in a separate routes file if the project grows.
- Suggested routes:
  - /
  - /programs
  - /programs/:id
  - /teachers
  - /lesson-samples
  - /contact

## Folder structure
Use this structure where possible:

src/
  components/
    layout/
    common/
    home/
  pages/
  context/
  routes/
  data/
  styles/

## Styling rules
- The layout must be responsive.
- Support desktop, tablet, and mobile layouts.
- Match the Figma design as closely as possible.
- Preserve spacing, typography, colors, border radius, and layout hierarchy.
- Use semantic HTML where possible.
- Use accessible buttons, links, alt text, and labels.
- Avoid inline styles unless absolutely necessary.
- Prefer reusable CSS variables for colors, spacing, typography, and shadows.

## Icon rules
- Use lucide-react icons where icons are needed.
- Do not use random emoji icons instead of proper icons.
- Do not add another icon library unless explicitly requested.

## Workflow rules
- Implement one section at a time.
- Do not implement the full Figma design in one step.
- After every task, summarize changed files.
- Do not over-engineer.
- Do not create fake backend logic.
- Static mock data may be placed in src/data when needed.
- Keep the code ready for future backend API integration.

## Current project goal
Build the Price Academy frontend based on the Figma design.

Important requirements:
- Props drilling should be avoided.
- Context should be used only when it is actually needed.
- React Router should be used logically where needed.
- lucide-react icons should be used.
- The layout should be responsive.
- Images should be placed in the public/assets/img folder.
- TypeScript must not be used.
- JavaScript must be used.