import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  private pendingSubject = new BehaviorSubject<number>(0);

  getTasks(): Observable<Task[]> {
    return this.tasksSubject.asObservable();
  }

  getPendingCount(): Observable<number> {
    return this.pendingSubject.asObservable();
  }

  addTask(title: string): void {
    const task: Task = {
      id: Date.now(),
      title,
      completed: false
    };

    this.tasks = [...this.tasks, task];
    this.publishChanges();
  }

  toggleTask(id: number): void {
    this.tasks = this.tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    this.publishChanges();
  }

  private publishChanges(): void {
    this.tasksSubject.next(this.tasks);

    const pending = this.tasks.filter(
      task => !task.completed
    ).length;

    this.pendingSubject.next(pending);
  }
}
