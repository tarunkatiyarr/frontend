
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Rsvp {
  name: string;
  attendance: string;
  message?: string;
}

export interface RsvpResponse {
  success: boolean;
  message: string;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class RsvpService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/rsvp`;

  submitRsvp(data: Rsvp): Observable<RsvpResponse> {
    return this.http.post<RsvpResponse>(
      this.apiUrl,
      data
    );
  }
}
