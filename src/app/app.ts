import { Component } from '@angular/core';
import { TaskForm } from './components/task-form/task-form';
import { TaskList } from './components/task-list/task-list';
import { TopBar } from './components/top-bar/top-bar';

@Component({
  selector: 'app-root',
  imports: [TopBar, TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { }
