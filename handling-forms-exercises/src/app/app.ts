import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user-component/user-component';
import { LoginComponent } from './login-component/login-component';

@Component({
  imports: [RouterOutlet, UserComponent, LoginComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('handling-forms-exercises');
}
