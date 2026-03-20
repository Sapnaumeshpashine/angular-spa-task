import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Task } from '../../../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, MatListModule],
  template: `
    <mat-list>
      <mat-list-item *ngFor="let t of tasks; trackBy: trackById">
        <div matListItemTitle>{{ t.title }}</div>
        <div matListItemLine>
          Status: <strong>{{ t.completed ? 'Completed' : 'Pending' }}</strong>
        </div>
      </mat-list-item>
    </mat-list>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Input() trackById!: (index: number, task: Task) => number;
}