import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/pages/projects-page/projects-page')
        .then(m => m.ProjectsPage),
  },
  {
    path: 'projects/:projectId/tasks',
    loadComponent: () =>
      import('./features/tasks/pages/tasks-page/tasks-page')
        .then(m => m.TasksPageComponent),
  },
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: '**', redirectTo: 'projects' },
];