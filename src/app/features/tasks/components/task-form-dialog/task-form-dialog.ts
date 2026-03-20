import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-task-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
  ],
  templateUrl: './task-form-dialog.html',
})
export class TaskFormDialogComponent {
  private fb = inject(FormBuilder);

  private dialogRef = inject(MatDialogRef<TaskFormDialogComponent>);
  private data = inject(MAT_DIALOG_DATA) as { projectId: number };

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    completed: [false],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // ✅ send data back to TasksPageComponent
    this.dialogRef.close({
      userId: this.data.projectId,            
      title: this.form.value.title!,
      completed: this.form.value.completed!,
    });
  }
}