# Student Portal Agile Demo

An interactive, beginner-friendly demonstration of a student portal and an Agile project team managing its delivery. The project is an **educational Tuleap-inspired simulation** and is not the official Tuleap software.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## Deploy to GitHub Pages

GitHub Actions builds and publishes the site when changes are pushed to `main` or the `manteshb2006-student-portal-agile-demo` branch. The workflow can also be started manually from the repository’s Actions tab. The deployed site URL is shown in the successful workflow run.

## Explore the demo

- **Student portal:** Select Student portal in the sidebar. Sign in with `student@demo.edu` / `student123`, or create a local demo account. Browse attendance, examination marks, courses, notifications, and an editable profile.
- **Agile workspace:** Explore the product backlog, sprint board, bug tracker, team, and live reports. Stories, tasks, and bugs can be created, edited, prioritized, assigned, moved, and removed.
- **Kanban:** Drag task cards between To Do, In Progress, Testing, and Done, or use a task’s Move to menu. Status changes update sprint statistics and charts.
- **Presentation mode:** Select Present the demo for a guided, interactive walkthrough. Use Reset demo data in the footer to restore the original sample project.
- **Theme:** Switch between light and dark mode with the sun/moon button.

Demo project data and theme preference are saved in this browser’s local storage. All people, credentials, courses, marks, attendance, and defects are fictional sample data; there is no external API or database.

## Technology

React, Vite, Tailwind CSS, Recharts, and Lucide icons.