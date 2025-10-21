import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type RegisterDTO = { displayName: string; email: string; password: string; };
type LoginDTO    = { email: string; password: string; };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Dating App - Login / Register';

  readonly apiBase = 'http://localhost:5094/api';

  registerData: RegisterDTO = { displayName: '', email: '', password: '' };
  loginData:    LoginDTO    = { email: '', password: '' };

  serverMessage = '';
  members: any[] = [];

  constructor(private http: HttpClient) {}

  register(f?: NgForm) {
    this.serverMessage = '';
    this.http.post(`${this.apiBase}/account/register`, this.registerData)
      .subscribe({
        next: (res) => {
          this.serverMessage = 'Registered successfully ✅';
          f?.resetForm();
          this.loadMembers();
        },
        error: (err) => {
          this.serverMessage = err?.error ?? 'Registration failed';
        }
      });
  }

  login(f?: NgForm) {
    this.serverMessage = '';
    this.http.post(`${this.apiBase}/account/login`, this.loginData)
      .subscribe({
        next: (res) => {
          this.serverMessage = 'Logged in ✅';
          f?.resetForm();
        },
        error: (err) => {
          this.serverMessage = err?.error ?? 'Login failed';
        }
      });
  }

  loadMembers() {
    this.http.get<any[]>(`${this.apiBase}/members`)
      .subscribe({
        next: (res) => this.members = res ?? [],
        error: (err) => console.error(err)
      });
  }
}
