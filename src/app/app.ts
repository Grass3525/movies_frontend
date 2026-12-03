import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth-service';
import { Logout } from './auth/logout/logout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Logout],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  auth = inject(AuthService);
}
