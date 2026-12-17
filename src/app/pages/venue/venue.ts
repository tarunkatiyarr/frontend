import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-venue',
  styleUrl: './venue.css',
  templateUrl: './venue.html',
})
export class Venue {
  venueName = 'Om Party Lawn';
  address = ' Uttar Pradesh';
  city = 'Auarl';

  // Replace this with the actual Google Maps location link.
  mapUrl = 'https://maps.app.goo.gl/kZUTV9YqjCKUV6fp7';
}
