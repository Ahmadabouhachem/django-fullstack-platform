import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import {
  ApiService,
  UserResponse
} from '../../services/api.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './users.html',
  styleUrl: './users.scss'
  
})
export class Users implements OnInit {

  private readonly apiService = inject(ApiService);

  data = signal<UserResponse | null>(null);
  loading = signal(false);
  error = signal('');

  currentPage = 1;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(page: number = 1): void {

    this.loading.set(true);
    this.error.set('');
    this.data.set(null);

    this.apiService.getUsers(page).subscribe({

      next: (response) => {
        this.data.set(response);
        this.currentPage = page;
        this.loading.set(false);
      },

      error: (err) => {

        if (err.status === 401 || err.status === 403) {
          this.error.set(
            'Please sign in with permission to view users.'
          );
        } else {
          this.error.set('Unable to load users.');
        }

        this.loading.set(false);
      }

    });
  }
}