import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Project } from '../../../shared/models/project.model';


import { ApiService } from '../../../api.service';

@Injectable({ providedIn: 'root' })
export class ProjectsFacade {
  projects$: Observable<Project[]>;

  constructor(private api: ApiService) {
    this.projects$ = this.api.getProjects();
  }
}