import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: RegisterRequest = {
    username: '',
    email: '',
    password: ''
  };
  confirmPassword = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error = '';

    // Trim whitespace from inputs
    const trimmedUser: RegisterRequest = {
      username: this.user.username.trim(),
      email: this.user.email.trim(),
      password: this.user.password.trim()
    };
    const trimmedConfirmPassword = this.confirmPassword.trim();

    // Validate username length (3-50 chars)
    if (trimmedUser.username.length < 3 || trimmedUser.username.length > 50) {
      this.error = 'Le nom d\'utilisateur doit contenir entre 3 et 50 caractères';
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedUser.email)) {
      this.error = 'Veuillez entrer une adresse email valide';
      return;
    }

    // Validate password length (min 6 chars)
    if (trimmedUser.password.length < 6) {
      this.error = 'Le mot de passe doit contenir au moins 6 caractères';
      return;
    }

    // Check password confirmation
    if (trimmedUser.password !== trimmedConfirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas';
      return;
    }

    this.loading = true;

    this.authService.register(trimmedUser).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        this.router.navigate(['/pokemons']);
      },
      error: (err) => {
        console.error('Register error:', err);
        this.error = err.error?.error || err.error?.message || 'Erreur lors de l\'inscription';
        this.loading = false;
      }
    });
  }
}
