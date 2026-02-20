import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BuscadorDestinos } from './buscador-destinos/buscador-destinos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BuscadorDestinos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('destinos');
}
