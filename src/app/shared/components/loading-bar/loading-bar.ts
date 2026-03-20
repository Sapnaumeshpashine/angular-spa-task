import { Component, inject } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-spinner',
   standalone: true,
  imports: [
    CommonModule,          
    MatProgressBarModule,  
  ],
  template: `
    <div *ngIf="loading.loading$ | async">
      Loading...
    </div>
  `
})
export class SpinnerComponent {
  constructor(public loading: LoadingService) {}
}