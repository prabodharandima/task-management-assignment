import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { TaskService } from '../../../core/services/task.service';
import { TaskItem, CreateTaskRequest, UpdateTaskRequest } from '../../../models/task.model';
import { TaskListComponent } from '../task-list/task-list';
import { TaskFormComponent } from '../task-form/task-form';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [CommonModule, TaskListComponent, TaskFormComponent],
  templateUrl: './task-page.html',
  styleUrl: './task-page.css'
})
export class TaskPageComponent implements OnInit {
  tasks: TaskItem[] = [];
  selectedTask: TaskItem | null = null;
  message = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.tasks = [];

    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        console.log('Tasks loaded:', tasks);
        this.tasks = Array.isArray(tasks) ? tasks : [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Load tasks error:', err);
        this.errorMessage = 'Failed to load tasks.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSaveTask(formValue: CreateTaskRequest | UpdateTaskRequest): void {
    this.message = '';
    this.errorMessage = '';

    if (this.selectedTask) {
      const updateRequest: UpdateTaskRequest = {
        title: formValue.title,
        description: formValue.description,
        dueDate: formValue.dueDate,
        priority: formValue.priority,
        isCompleted: this.selectedTask.isCompleted
      };

      this.taskService.updateTask(this.selectedTask.id, updateRequest).subscribe({
        next: () => {
          this.message = 'Task updated successfully.';
          this.selectedTask = null;
          this.loadTasks();
          this.clearMessagesLater();
        },
        error: () => {
          this.errorMessage = 'Failed to update task.';
          this.clearMessagesLater();
        }
      });
    } 
    else {
      const createRequest: CreateTaskRequest = {
        title: formValue.title,
        description: formValue.description,
        dueDate: formValue.dueDate,
        priority: formValue.priority
      };

      this.taskService.createTask(createRequest).subscribe({
        next: () => {
          this.message = 'Task created successfully.';
          this.loadTasks();
          this.clearMessagesLater();
        },
        error: () => {
          this.errorMessage = 'Failed to create task.';
          this.clearMessagesLater();
        }
      });
    }
  }

  onEditTask(task: TaskItem): void {
    this.selectedTask = { ...task };
    this.message = '';
    this.errorMessage = '';
  }

  onDeleteTask(taskId: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this task?');

    if (!confirmed) {
      return;
    }

    this.message = '';
    this.errorMessage = '';

    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.message = 'Task deleted successfully.';
        if (this.selectedTask?.id === taskId) {
          this.selectedTask = null;
        }
        this.loadTasks();
        this.clearMessagesLater();
      },
      error: () => {
        this.errorMessage = 'Failed to delete task.';
        this.clearMessagesLater();
      }
    });
  }

  onCompleteTask(taskId: number): void {
    this.message = '';
    this.errorMessage = '';

    this.taskService.markComplete(taskId).subscribe({
      next: () => {
        this.message = 'Task marked as completed.';
        if (this.selectedTask?.id === taskId) {
          this.selectedTask = null;
        }
        this.loadTasks();
        this.clearMessagesLater();
      },
      error: () => {
        this.errorMessage = 'Failed to complete task.';
        this.clearMessagesLater();
      }
    });
  }

  onClearSelection(): void {
    this.selectedTask = null;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  private clearMessagesLater(): void {
    setTimeout(() => {
      this.message = '';
      this.errorMessage = '';
    }, 3000);
  }
}