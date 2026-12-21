import { Service } from '@angular/core';


import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Rsvp {
    name: string;
    phone: string;
    attendance: 'yes' | 'no';
    guests: number;
    message: string;
    location?: {
        latitude: number;
        longitude: number;
        accuracy: number;
    };
}


@Injectable({
    providedIn: 'root'
})
export class RsvpService {

    private http = inject(HttpClient);

    private apiUrl = `${environment.apiUrl}/rsvp`;

    submitRsvp(data: Rsvp) {
        return this.http.post(this.apiUrl, data);
    }
}
