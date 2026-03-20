import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

import { ApiService } from '../../../../api.service';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  styleUrl: './projects-page.scss',
  templateUrl: './projects-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, AsyncPipe], 
})
export class ProjectsPage {
  private api = inject(ApiService);
  private router = inject(Router);

  projects$ = this.api.getProjectsWithTaskCount();

  trackById = (_: number, p: any) => p.id;

  viewTasks(projectId: number) {
    this.router.navigate(['/projects', projectId, 'tasks']);
  }
}