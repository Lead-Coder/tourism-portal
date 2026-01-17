import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  image: string;
  rating?: number;
  tags?: string[];
}

@Component({
  selector: 'app-destinations',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './destinations.html',
  styleUrl: './destinations.css',
})
export class Destinations implements OnInit {
  searchTerm = '';
  selectedTag: string | null = null;

  destinations: Destination[] = [];

  ngOnInit(): void {
    this.destinations = [
      {
        id: 1,
        name: 'Paris',
        country: 'France',
        image:
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'City of lights — art, cafés, and timeless architecture.',
        rating: 4.8,
        tags: ['romantic', 'city']
      },
      {
        id: 2,
        name: 'Bali',
        country: 'Indonesia',
        image:
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Lush rice terraces, beaches, and spiritual retreats.',
        rating: 4.7,
        tags: ['beach', 'relax']
      },
      {
        id: 3,
        name: 'Kyoto',
        country: 'Japan',
        image:
          'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Historic temples, gardens, and exquisite cuisine.',
        rating: 4.9,
        tags: ['culture', 'historic']
      },
      {
        id: 4,
        name: 'Santorini',
        country: 'Greece',
        image:
          'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Iconic white buildings, sunsets, and blue domes.',
        rating: 4.8,
        tags: ['romantic', 'island']
      },
      {
        id: 5,
        name: 'New Zealand',
        country: 'New Zealand',
        image:
          'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Epic landscapes, adventure sports, and pristine nature.',
        rating: 4.9,
        tags: ['adventure', 'nature']
      },
      {
        id: 6,
        name: 'Machu Picchu',
        country: 'Peru',
        image:
          'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Ancient Incan citadel nestled in the Andes mountains.',
        rating: 4.9,
        tags: ['historic', 'adventure']
      },
      {
        id: 7,
        name: 'Maldives',
        country: 'Maldives',
        image:
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Crystal-clear waters, overwater bungalows, and coral reefs.',
        rating: 4.8,
        tags: ['beach', 'romantic', 'relax']
      },
      {
        id: 8,
        name: 'Iceland',
        country: 'Iceland',
        image:
          'https://images.unsplash.com/photo-1504829857797-ddff29c27927?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Volcanic landscapes, northern lights, and geothermal pools.',
        rating: 4.7,
        tags: ['nature', 'adventure']
      },
      {
        id: 9,
        name: 'Rome',
        country: 'Italy',
        image:
          'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Ancient ruins, Renaissance art, and world-class cuisine.',
        rating: 4.8,
        tags: ['historic', 'city', 'culture']
      },
      {
        id: 10,
        name: 'Dubai',
        country: 'UAE',
        image:
          'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Luxury shopping, futuristic architecture, and desert safaris.',
        rating: 4.6,
        tags: ['city', 'adventure']
      },
      {
        id: 11,
        name: 'Banff',
        country: 'Canada',
        image:
          'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Turquoise lakes, snow-capped peaks, and pristine wilderness.',
        rating: 4.9,
        tags: ['nature', 'adventure']
      },
      {
        id: 12,
        name: 'Barcelona',
        country: 'Spain',
        image:
          'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?q=80&w=1400&auto=format&fit=crop&crop=entropy',
        description: 'Gaudí masterpieces, Mediterranean beaches, and tapas culture.',
        rating: 4.7,
        tags: ['city', 'beach', 'culture']
      }
    ];
  }

  get tags(): string[] {
    const set = new Set<string>();
    this.destinations.forEach(d => d.tags?.forEach(t => set.add(t)));
    return Array.from(set);
  }

  setTag(tag: string | null) {
    this.selectedTag = tag;
  }

  get filteredDestinations(): Destination[] {
    return this.destinations.filter(d => {
      const matchesTag = this.selectedTag ? d.tags?.includes(this.selectedTag) : true;
      const txt = (d.name + ' ' + d.country + ' ' + d.description).toLowerCase();
      const matchesSearch = this.searchTerm ? txt.includes(this.searchTerm.toLowerCase()) : true;
      return matchesTag && matchesSearch;
    });
  }

  get topPicks(): Destination[] {
    return this.destinations.slice(0, 3);
  }

  formatRating(r?: number): string {
    return r ? r.toFixed(1) : '-';
  }
}