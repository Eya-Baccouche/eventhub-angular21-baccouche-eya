import { Component, input, output } from '@angular/core';
import {CurrencyPipe, DatePipe,UpperCasePipe} from '@angular/common';
import {EventItem} from '../models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<EventItem>();
  isFavorite = input(false);
  favoriteToggled = output<number>();

  onFavoriteClick() {
    this.favoriteToggled.emit(this.event().id);
  }
}
