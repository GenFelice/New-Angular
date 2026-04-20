import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: false,
  templateUrl: './greeting.html',
  styleUrl: './greeting.css',
})
export class Greeting {
message = 'I am the greeting component '
}
