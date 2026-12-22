import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HealthResponse {
  status: string;
  message: string;
  version: string;
}


export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_superuser:boolean;
  data_joined: Date;
  last_login: Date;
}

export interface UserResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: User[];
}


@Injectable({
  providedIn: 'root'
})

export class ApiService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = isDevMode()
    ? 'http://127.0.0.1:8000/api/v1'
    : '/api/v1';

  checkHealth(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>(
      `${this.apiUrl}/health/`,
      { timeout: 5000 }
    );
  }

  getUsers(page: number = 1): Observable<UserResponse> {
  return this.http.get<UserResponse>(
    '/api/v1/users/',
    {
      params: { page },
      timeout: 8000
    }
  );
}
}
