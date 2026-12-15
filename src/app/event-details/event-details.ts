import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { EVENTS } from '../data/events.data';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  id = input.required<string>();
  event = computed(() => EVENTS.find((e) => e.id === Number(this.id())));
}
