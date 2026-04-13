import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest } from '../../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'https://localhost:7167/api/auth';

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, request).pipe(
      tap(() => {
        localStorage.setItem('username', request.username);
        localStorage.setItem('password', request.password);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('username');
    localStorage.removeItem('password');
  }

  isLoggedIn(): boolean {
    const username = localStorage.getItem('username');
    const password = localStorage.getItem('password');

    return !!username && !!password;
  }

  getAuthHeader(): string | null {
    const username = localStorage.getItem('username');
    const password = localStorage.getItem('password');

    if (!username || !password) {
      return null;
    }

    return 'Basic ' + btoa(`${username}:${password}`);
  }
}