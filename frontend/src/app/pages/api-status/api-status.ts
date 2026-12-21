import {
  Component,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  ApiService,
  HealthResponse
} from '../../services/api.service';

@Component({
  selector: 'app-api-status',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './api-status.html',
  styleUrl: './api-status.scss'
})
export class ApiStatus implements OnInit {

  private readonly apiService = inject(ApiService);

  loading = signal(false);
  error = signal(false);
  response = signal<HealthResponse | null>(null);

  ngOnInit(): void {
    this.checkConnection();
  }

  checkConnection(): void {
    this.loading.set(true);
    this.error.set(false);
    this.response.set(null);

    this.apiService.checkHealth().subscribe({
      next: (data) => {
        this.response.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }
}