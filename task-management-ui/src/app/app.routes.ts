import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login/login';
import { TaskPageComponent } from './features/tasks/task-page/task-page';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'tasks', component: TaskPageComponent, canActivate: [authGuard] }
];