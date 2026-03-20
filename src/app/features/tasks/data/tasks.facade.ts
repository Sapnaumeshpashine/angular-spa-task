import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { ApiService } from '../../../api.service';
import { Task } from '../../../shared/models/task.model';

export type TaskFilter = 'all' | 'completed' | 'pending';

@Injectable({ providedIn: 'root' })
export class TasksFacade {
  private api = inject(ApiService);

  private readonly createdTasks$ = new BehaviorSubject<Task[]>([]);

  readonly allTasks$: Observable<Task[]> = combineLatest([
    this.api.getTasks(),
    this.createdTasks$,
  ]).pipe(
    map(([apiTasks, created]: [Task[], Task[]]) => [...created, ...apiTasks])
  );

  createTask(payload: Partial<Task>) {
    return this.api.createTask(payload);
  }

  addLocalTask(task: Task): void {
    this.createdTasks$.next([task, ...this.createdTasks$.value]);
  }
}