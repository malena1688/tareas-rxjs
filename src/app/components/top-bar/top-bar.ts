
import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-top-bar',
  imports: [AsyncPipe],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css'
})
export class TopBar {
  pendingCount$: Observable<number>;

  constructor(private taskService: TaskService) {
    this.pendingCount$ = this.taskService.getPendingCount();
  }
}
