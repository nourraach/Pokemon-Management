import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials: LoginRequest = {
    username: '',
    password: ''
  };
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error = '';

    // Trim whitespace from inputs
    const trimmedCredentials: LoginRequest = {
      username: this.credentials.username.trim(),
      password: this.credentials.password.trim()
    };

    // Validate required fields
    if (!trimmedCredentials.username || !trimmedCredentials.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;

    this.authService.login(trimmedCredentials).subscribe({
      next: () => {
        this.router.navigate(['/pokemons']);
      },
      error: (err) => {
        this.error = err.error?.error || err.error?.message || 'Identifiants incorrects';
        this.loading = false;
        console.error('Login error:', err);
      }
    });
  }
}
