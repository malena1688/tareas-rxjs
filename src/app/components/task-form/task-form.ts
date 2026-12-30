import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  taskTitle = '';

  constructor(private taskService: TaskService) { }

  addTask(): void {
    const title = this.taskTitle.trim();

    if (title === '') {
      return;
    }

    this.taskService.addTask(title);
    this.taskTitle = '';
  }
}
