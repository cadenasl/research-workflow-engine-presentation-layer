## TaskFlow — Frontend Dashboard

A lightweight dashboard for submitting and monitoring distributed background jobs.

### Technologies

- Nuxt 4
- Vue 3 Composition API
- TypeScript
- Tailwind CSS 4

### Features

- Reactive job statistics
- Status-based job filtering
- Job submission with input validation
- Reusable, strongly typed Vue components
- Responsive dashboard layout
- SSR-friendly state management using Nuxt composables

### Architecture

The frontend separates presentation components, page-level orchestration, application state and TypeScript data contracts.

The current implementation uses mock data to enable frontend development independently of backend availability. The data layer is encapsulated in a composable to simplify future REST API integration.

### Run locally

```bash
cd frontend
npm install
npm run dev
```

### Future Integration

- Backend REST API integration
- Asynchronous job status polling
- Loading and API error handling
- Persistent job history
- Authentication and authorization