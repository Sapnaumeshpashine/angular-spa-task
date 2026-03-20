import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../../shared/models/project.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>{{ project.name }}</div>
  `
})
export class ProjectCard {
  @Input() project!: Project;
}