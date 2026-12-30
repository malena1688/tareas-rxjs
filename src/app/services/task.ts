import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

export interface Task {
    id: number;
    title: string;
    completed: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private tasksSubject = new BehaviorSubject<Task[]>([]);

    getTasks(): Observable<Task[]> {
        return this.tasksSubject.asObservable();
    }

    getPendingCount(): Observable<number> {
        return this.tasksSubject.pipe(
            map(tasks =>
                tasks.filter(task => !task.completed).length
            )
        );
    }

    addTask(title: string): void {
        const newTask: Task = {
            id: Date.now(),
            title,
            completed: false
        };

        const currentTasks = this.tasksSubject.value;

        this.tasksSubject.next([
            ...currentTasks,
            newTask
        ]);
    }

    toggleTask(id: number): void {
        const updatedTasks = this.tasksSubject.value.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );

        this.tasksSubject.next(updatedTasks);
    }
}
