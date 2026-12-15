import { Component, computed,signal} from '@angular/core';
import {EventItem}  from '../models/event.model';
import { EventCard } from '../event-card/event-card';
import {EVENTS} from '../data/events.data';


@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal<EventItem[]>(EVENTS);

  favorites = signal<number[]>([]);

  favoritesCount = computed(() => this.favorites().length);

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }

  toggleFavorite(id: number) {
    this.favorites.update((list) =>
      list.includes(id) ? list.filter((i) => i !== id) : [...list, id],
    );
  }

  selectedCategory = signal('Tous');

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((e) => e.category === category);
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}
