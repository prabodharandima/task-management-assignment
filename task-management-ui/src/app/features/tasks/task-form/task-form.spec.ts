import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateTaskRequest, TaskItem } from '../../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})

export class TaskFormComponent implements OnChanges {
  @Input() selectedTask: TaskItem | null = null;

  @Output() saveTask = new EventEmitter<CreateTaskRequest>();
  @Output() clearForm = new EventEmitter<void>();

  taskForm: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: [''],
      priority: [1, Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedTask']) {
      this.isSubmitting = false;

      if (this.selectedTask) {
        this.taskForm.patchValue({
          title: this.selectedTask.title,
          description: this.selectedTask.description ?? '',
          dueDate: this.formatDateForInput(this.selectedTask.dueDate),
          priority: this.selectedTask.priority
        });
      } else {
        this.taskForm.reset({
          title: '',
          description: '',
          dueDate: '',
          priority: 1
        });
      }
    }
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.saveTask.emit(this.taskForm.value);

    setTimeout(() => {
      this.isSubmitting = false;
    }, 800);
  }

  onClear(): void {
    this.taskForm.reset({
      title: '',
      description: '',
      dueDate: '',
      priority: 1
    });

    this.isSubmitting = false;
    this.clearForm.emit();
  }

  private formatDateForInput(dateValue?: string | null): string {
    if (!dateValue) {
      return '';
    }

    return dateValue.split('T')[0];
  }
}