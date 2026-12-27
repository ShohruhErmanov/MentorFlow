# MentorFlow

A front-end prototype of a learning management system for mentors, students, parents and administrators. The interface is in Uzbek.

[Open the demo](https://mentor-flow-seven.vercel.app)

> **Status: prototype.** There is no backend. All people, groups, numbers and sign-ins are sample data in the source code.

## What it shows

- **Mentor:** groups, students, assignments, submission review, attendance and ranking
- **Administrator:** users, mentors, parents, courses, groups, assignments and attendance
- **Student and parent:** a dashboard for each
- Routes protected by role, validated forms, light and dark themes

**Stack:** React 19, Vite, React Router, Tailwind CSS 4, React Hook Form, Zod, Recharts, Framer Motion

## Run locally

```bash
npm install
npm run dev
```

## Structure

| Path | Contents |
|---|---|
| `src/pages/` | Screens by role |
| `src/components/` | Interface parts by feature |
| `src/validation/` | Zod schemas |
| `src/constants/`, `src/auth/` | Sample data and mock users |

## Known limits

- Route protection runs only in the browser, so it is not real security
- No automated tests
