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

  mapUrlAndroid = 'https://maps.app.goo.gl/kZUTV9YqjCKUV6fp7';
  mapUrlIOS = 'https://maps.app.goo.gl/kZUTV9YqjCKUV6fp7';

  getMapUrl(): string {
    const userAgent = navigator.userAgent || navigator.vendor;

    if (/android/i.test(userAgent)) {
      return this.mapUrlAndroid;
    }

    if (/iPad|iPhone|iPod/i.test(userAgent)) {
      return this.mapUrlIOS;
    }

    // Desktop and other devices
    return this.mapUrlAndroid;
  }
}
