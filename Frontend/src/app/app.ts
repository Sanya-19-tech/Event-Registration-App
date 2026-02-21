import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService } from './services/event.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  events: any[] = [];

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents() {
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
      },
      error: () => {
        alert("Failed to load events.");
      }
    });
  }

  register(event: any) {

    if (!event.tempName || !event.tempEmail) {
      alert("Please enter name and email.");
      return;
    }

    const participant = {
      name: event.tempName,
      email: event.tempEmail
    };

    this.eventService.registerParticipant(event.id, participant)
      .subscribe({
        next: () => {
          alert("Participant registered successfully!");
          event.tempName = '';
          event.tempEmail = '';
          this.loadEvents();
        },
        error: (err) => {
          if (typeof err.error === 'string') {
            alert(err.error);
          } else {
            alert("Registration failed.");
          }
        }
      });
  }
}
