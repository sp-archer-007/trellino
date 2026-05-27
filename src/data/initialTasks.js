export const COLUMNS = [
  { id: 'backlog',      label: 'Backlog',      icon: 'archive' },
  { id: 'todo',         label: 'To Do',        icon: 'circle' },
  { id: 'in-progress',  label: 'In Progress',  icon: 'clock' },
  { id: 'in-review',    label: 'In Review',    icon: 'eye' },
  { id: 'done',         label: 'Done',         icon: 'check-circle' },
]

export const PRIORITIES = ['Critical', 'High', 'Medium', 'Low']

export const PRIORITY_CONFIG = {
  Critical: { color: '#ef4444', bg: '#3f1212', label: 'Critical' },
  High:     { color: '#f97316', bg: '#3f1a0a', label: 'High' },
  Medium:   { color: '#eab308', bg: '#3a300a', label: 'Medium' },
  Low:      { color: '#22c55e', bg: '#0f2d18', label: 'Low' },
}

export const LABELS = ['Engineering', 'Design', 'Bug', 'Feature']

export const LABEL_CONFIG = {
  Engineering: { color: '#6366f1', bg: 'rgba(99,102,241,0.15)' },
  Design:      { color: '#ec4899', bg: 'rgba(236,72,153,0.15)' },
  Bug:         { color: '#ef4444', bg: 'rgba(239,68,68,0.15)' },
  Feature:     { color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },
}

export const ASSIGNEES = ['Alex', 'Sara', 'Mike', 'Chris']

export const ASSIGNEE_CONFIG = {
  Alex:  { color: '#7c3aed', bg: 'rgba(124,58,237,0.2)' },
  Sara:  { color: '#ec4899', bg: 'rgba(236,72,153,0.2)' },
  Mike:  { color: '#0ea5e9', bg: 'rgba(14,165,233,0.2)' },
  Chris: { color: '#f97316', bg: 'rgba(249,115,22,0.2)' },
}

export const initialTasks = [
  {
    id: 'task-1',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions workflows for automated testing and deployment to staging and production environments.',
    priority: 'High',
    label: 'Engineering',
    assignee: 'Alex',
    columnId: 'in-progress',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Design system tokens',
    description: 'Define and document color tokens, typography scales, spacing values, and component variants for the design system.',
    priority: 'Medium',
    label: 'Design',
    assignee: 'Sara',
    columnId: 'todo',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'task-3',
    title: 'Write API documentation',
    description: 'Create comprehensive OpenAPI/Swagger documentation for all REST endpoints with examples and error codes.',
    priority: 'Low',
    label: 'Engineering',
    assignee: 'Mike',
    columnId: 'backlog',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: 'task-4',
    title: 'Fix login page bug',
    description: 'Users are unable to login when using Safari on iOS 17. Session token is not being persisted correctly after redirect.',
    priority: 'Critical',
    label: 'Bug',
    assignee: 'Alex',
    columnId: 'in-progress',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'task-5',
    title: 'User onboarding flow',
    description: 'Design and implement a step-by-step onboarding experience for new users including tooltips, empty states, and progress tracking.',
    priority: 'High',
    label: 'Design',
    assignee: 'Sara',
    columnId: 'in-review',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'task-6',
    title: 'Database migration script',
    description: 'Write and test migration scripts for transitioning from PostgreSQL 13 to 15, including data validation checks.',
    priority: 'Medium',
    label: 'Engineering',
    assignee: 'Mike',
    columnId: 'todo',
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
  },
  {
    id: 'task-7',
    title: 'Performance audit',
    description: 'Run Lighthouse audits across all key pages, identify bottlenecks, and implement fixes to achieve 90+ scores.',
    priority: 'High',
    label: 'Engineering',
    assignee: 'Chris',
    columnId: 'backlog',
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
  },
  {
    id: 'task-8',
    title: 'Mobile responsive fixes',
    description: 'Fix layout issues on screens smaller than 768px — navigation overflow, broken grid layouts, and oversized touch targets.',
    priority: 'Medium',
    label: 'Design',
    assignee: 'Sara',
    columnId: 'done',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
  {
    id: 'task-9',
    title: 'Add dark mode toggle',
    description: 'Implement system-aware dark mode with manual override, persisted to localStorage. Apply to all components.',
    priority: 'Low',
    label: 'Feature',
    assignee: 'Chris',
    columnId: 'backlog',
    createdAt: new Date(Date.now() - 86400000 * 9).toISOString(),
  },
  {
    id: 'task-10',
    title: 'Security vulnerability patch',
    description: 'Address CVE-2024-1234 in the JWT parsing library. Upgrade to patched version and run security regression tests.',
    priority: 'Critical',
    label: 'Bug',
    assignee: 'Alex',
    columnId: 'in-review',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'task-11',
    title: 'Analytics dashboard',
    description: 'Build an internal analytics dashboard showing key metrics: DAU, retention, conversion rates, and revenue charts.',
    priority: 'High',
    label: 'Feature',
    assignee: 'Mike',
    columnId: 'todo',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'task-12',
    title: 'Update dependencies',
    description: 'Audit and update all npm packages to their latest stable versions. Run full test suite to verify compatibility.',
    priority: 'Low',
    label: 'Engineering',
    assignee: 'Chris',
    columnId: 'done',
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
  },
]
