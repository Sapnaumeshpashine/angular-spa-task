import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, startWith, combineLatest } from 'rxjs';
import { TasksFacade, TaskFilter } from '../../data/tasks.facade';
import { MatDialog } from '@angular/material/dialog';
import { TaskFormDialogComponent } from '../../components/task-form-dialog/task-form-dialog';
import { TaskListComponent } from '../../components/task-list/task-list';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';


@Component({
  selector: 'app-tasks-page',
  styleUrl: './tasks-page.scss',
  standalone: true,
  imports: [
    TaskListComponent, CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule
  ],
  templateUrl: './tasks-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksPageComponent {
  private route = inject(ActivatedRoute);
  private facade = inject(TasksFacade);
  private dialog = inject(MatDialog);

  filterCtrl = new FormControl<TaskFilter>('all', { nonNullable: true });
  searchCtrl = new FormControl<string>('', { nonNullable: true });

  projectId$ = this.route.paramMap.pipe(
    map(pm => Number(pm.get('projectId')))
  );

  search$ = this.searchCtrl.valueChanges.pipe(
    startWith(this.searchCtrl.value),
    debounceTime(300),
    distinctUntilChanged()
  );

  filter$ = this.filterCtrl.valueChanges.pipe(startWith(this.filterCtrl.value));

  vm$ = combineLatest([
    this.projectId$,
    this.facade.allTasks$,
    this.filter$,
    this.search$,
  ]).pipe(
    map(([projectId, tasks, filter, search]) => {
      const byProject = tasks.filter(t => t.userId === projectId);

      const byFilter =
        filter === 'completed' ? byProject.filter(t => t.completed) :
        filter === 'pending' ? byProject.filter(t => !t.completed) :
        byProject;

      const q = search.trim().toLowerCase();
      const bySearch = q ? byFilter.filter(t => t.title.toLowerCase().includes(q)) : byFilter;

      return {
        projectId,
        total: byProject.length,
        tasks: bySearch,
        emptyReason:
          byProject.length === 0 ? 'This project has no tasks.' :
          bySearch.length === 0 ? 'No tasks match your search/filter.' :
          null
      };
    })
  );

  trackById = (_: number, t: any) => t.id;

  openCreateTask(projectId: number) {
    const ref = this.dialog.open(TaskFormDialogComponent, {
      width: '420px',
      data: { projectId },
    });

    ref.afterClosed().subscribe((result: { title: string; completed: boolean; userId: number } | undefined) => {
  if (!result) return;
  this.facade.createTask(result).subscribe({
    next: (created) => {
      this.facade.addLocalTask({
        ...created,
        userId: projectId,
        completed: result.completed,
        title: result.title,
      });
    },
    error: (e) => {
      console.error(e);
    }
  });
});
  }
  clearSearch() {
  this.searchCtrl.setValue('');
}
}