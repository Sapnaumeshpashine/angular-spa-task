import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { Project } from './shared/models/project.model';
import { Task } from './shared/models/task.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.baseUrl}/users`);
  }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/todos`);
  }

  getTasksByUser(userId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/todos?userId=${userId}`);
  }

   createTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/todos`, task);
  }
  
  getProjectsWithTaskCount() {
    return forkJoin({
      users: this.getProjects(),
      todos: this.getTasks()
    }).pipe(
      map(({ users, todos }) =>
        users.map(user => ({
          ...user,
          taskCount: todos.filter(t => t.userId === user.id).length
        }))
      )
    );
  }
}