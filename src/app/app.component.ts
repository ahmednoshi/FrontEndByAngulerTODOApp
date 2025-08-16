import { Component, OnInit } from '@angular/core';
import { Task, TaskService } from './Service/task.service1';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [CommonModule, FormsModule],   
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = "Frontend";
  tasks: Task[] = [];
  newTaskTitle = '';

  filter: 'all' | 'active' | 'completed' = 'all';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => {
      this.tasks = data;
    });
  }

  addTask() {
  if (this.newTaskTitle.trim()) {
    const newTask: Task = {
      title: this.newTaskTitle,
      completed: false,
      active: true  
    };
    this.taskService.addTask(newTask).subscribe(() => {
      this.newTaskTitle = '';
      this.loadTasks();
    });
  }
}

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }

 toggleTask(task: Task) {
  task.completed = !task.completed;
  task.active = !task.completed;  // خلي active عكس completed
  this.taskService.toggleTask(task).subscribe(() => {
    this.loadTasks();
  });
}


  get filteredTasks(): Task[] {
    if (this.filter === 'active') {
      return this.tasks.filter(task => !task.completed);
    } else if (this.filter === 'completed') {
      return this.tasks.filter(task => task.completed);
    }
    return this.tasks; 
  }

  setFilter(filterValue: 'all' | 'active' | 'completed') {
    this.filter = filterValue;
  }
}








