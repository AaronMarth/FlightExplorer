import { Component, signal } from '@angular/core';
import { GoogleMapsModule } from '@angular/google-maps';
import { RouterOutlet } from '@angular/router';
import { MapComponent } from './components/map/map'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GoogleMapsModule, MapComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
