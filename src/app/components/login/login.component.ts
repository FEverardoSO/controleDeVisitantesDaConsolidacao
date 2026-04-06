import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  showRegisterForm: boolean = false;
  registerEmail: string = '';
  registerPassword: string = '';
  registerName: string = '';
  isAdminRegister: boolean = false;
  loginError: string = '';
  registerError: string = '';
  registerSuccess: string = '';

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.isLoggedIn()) {
      this.router.navigate([this.authService.isAdmin() ? '/admin' : '/visitor-form']);
    }
  }

  login(): void {
    this.loginError = '';
    if (!this.email || !this.password) {
      this.loginError = 'Por favor, preencha todos os campos';
      return;
    }

    if (this.authService.login(this.email, this.password)) {
      this.router.navigate([this.authService.isAdmin() ? '/admin' : '/visitor-form']);
    } else {
      this.loginError = 'Email ou senha inválidos';
    }
  }

  toggleRegisterForm(): void {
    this.showRegisterForm = !this.showRegisterForm;
    this.registerError = '';
    this.registerSuccess = '';
  }

  register(): void {
    this.registerError = '';
    this.registerSuccess = '';

    if (!this.registerEmail || !this.registerPassword || !this.registerName) {
      this.registerError = 'Por favor, preencha todos os campos';
      return;
    }

    if (this.registerPassword.length < 6) {
      this.registerError = 'A senha deve ter pelo menos 6 caracteres';
      return;
    }

    if (this.authService.register(this.registerEmail, this.registerPassword, this.registerName, this.isAdminRegister)) {
      this.registerSuccess = 'Usuário registrado com sucesso! Faça login.';
      this.registerEmail = '';
      this.registerPassword = '';
      this.registerName = '';
      this.isAdminRegister = false;
      setTimeout(() => {
        this.showRegisterForm = false;
      }, 2000);
    } else {
      this.registerError = 'Este email já está registrado';
    }
  }
}
