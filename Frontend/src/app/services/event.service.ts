import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private apiUrl = 'https://localhost:7260/api/events'; 
  // ⚠️ Confirm this matches your backend port

  constructor(private http: HttpClient) { }

  getEvents(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createEvent(event: any): Observable<any> {
    return this.http.post(this.apiUrl, event);
  }

  registerParticipant(eventId: number, participant: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/${eventId}/register`, participant);
  }
}
