import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskItem } from '../../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent {
  @Input() tasks: TaskItem[] = [];
  @Input() isLoading = false;

  @Output() editTask = new EventEmitter<TaskItem>();
  @Output() deleteTask = new EventEmitter<number>();
  @Output() completeTask = new EventEmitter<number>();

  searchText = '';
  statusFilter = 'All';
  sortBy = 'createdAt';

  get filteredTasks(): TaskItem[] {
    let filtered = Array.isArray(this.tasks) ? [...this.tasks] : [];

    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(search) ||
        (task.description ?? '').toLowerCase().includes(search)
      );
    }

    if (this.statusFilter === 'Completed') {
      filtered = filtered.filter(task => task.isCompleted);
    } else if (this.statusFilter === 'Pending') {
      filtered = filtered.filter(task => !task.isCompleted);
    }

    switch (this.sortBy) {
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'priority':
        filtered.sort((a, b) => b.priority - a.priority);
        break;
      case 'dueDate':
        filtered.sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
        break;
      default:
        filtered.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        break;
    }

    return filtered;
  }

  onEdit(task: TaskItem): void {
    this.editTask.emit(task);
  }

  onDelete(taskId: number): void {
    this.deleteTask.emit(taskId);
  }

  onComplete(taskId: number): void {
    this.completeTask.emit(taskId);
  }
}