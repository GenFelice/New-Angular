import { Component, signal } from '@angular/core';
import { Header } from './header/header';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Hello-World');
}


