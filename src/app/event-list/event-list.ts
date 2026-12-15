import { Component, computed,signal} from '@angular/core';
import {EventItem}  from '../models/event.model';
import { EventCard } from '../event-card/event-card';



@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  events = signal<EventItem[]>([
    {
      id: 1,
      title: 'Atelier TypeScript',
      category: 'Atelier',
      date: '2026-11-15',
      place: 'Campus',
      price: 0,
      imageUrl: 'https://picsum.photos/seed/1/400/250',
      description: 'Découverte de TypeScript',
    },
    {
      id: 2,
      title: 'Conférence IA',
      category: 'Conférence',
      date: '2026-11-20',
      place: 'Amphi A',
      price: 15,
      imageUrl: 'https://picsum.photos/seed/2/400/250',
      description: 'Tendances de l’IA',
    },
    {
      id: 3,
      title: 'Tournoi de football',
      category: 'Sport',
      date: '2026-12-01',
      place: 'Stade',
      price: 5,
      imageUrl: 'https://picsum.photos/seed/3/400/250',
      description: 'Tournoi inter-départements',
    },
    {
      id: 4,
      title: 'Atelier Git',
      category: 'Atelier',
      date: '2026-12-05',
      place: 'Salle B12',
      price: 0,
      imageUrl: 'https://picsum.photos/seed/4/400/250',
      description: 'Maîtriser Git et GitHub',
    },
    {
      id: 5,
      title: 'Conférence Cybersécurité',
      category: 'Conférence',
      date: '2026-12-10',
      place: 'Amphi B',
      price: 20,
      imageUrl: 'https://picsum.photos/seed/5/400/250',
      description: 'Introduction à la cybersécurité',
    },
    {
      id: 6,
      title: 'Course solidaire',
      category: 'Sport',
      date: '2026-12-18',
      place: 'Parc',
      price: 10,
      imageUrl: 'https://picsum.photos/seed/6/400/250',
      description: 'Course au profit d’une association',
    },
  ]);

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
