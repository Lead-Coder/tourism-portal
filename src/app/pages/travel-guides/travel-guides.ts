import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';

interface TravelGuide {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  excerpt?: string;
}

@Component({
  selector: 'app-travel-guides',
  imports: [RouterModule, TitleCasePipe, CommonModule],
  templateUrl: './travel-guides.html',
  styleUrl: './travel-guides.css',
})
export class TravelGuides implements OnInit {
  guides: TravelGuide[] = [];
  searchTerm = '';
  selectedCategory: string | null = null;
  categories: string[] = [];

  ngOnInit(): void {
    this.guides = [
      {
        id: 1,
        title: '10 Best Budget Hotels in Paris',
        category: 'accommodation',
        description: 'Discover affordable yet comfortable hotels in the City of Light without breaking the bank.',
        image: 'https://images.unsplash.com/photo-1631049307038-da0ec84d70b7?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Sarah Johnson',
        date: 'Jan 10, 2026',
        readTime: '8 min',
        featured: true,
        excerpt: 'Find quality hotels at great prices'
      },
      {
        id: 2,
        title: 'Adventure Sports in New Zealand',
        category: 'activities',
        description: 'Experience adrenaline-pumping activities from bungee jumping to white water rafting.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Mike Chen',
        date: 'Jan 8, 2026',
        readTime: '10 min',
        featured: true,
        excerpt: 'Thrill-seeking adventures await'
      },
      {
        id: 3,
        title: 'Complete Bali Travel Guide',
        category: 'destinations',
        description: 'Everything you need to know about visiting Bali: beaches, temples, food, and culture.',
        image: 'https://images.unsplash.com/photo-1537225228614-b4fad34a2b08?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Emma Wilson',
        date: 'Jan 5, 2026',
        readTime: '15 min',
        featured: true
      },
      {
        id: 4,
        title: 'Street Food Guide to Bangkok',
        category: 'food',
        description: 'Explore Bangkok\'s best street food markets and learn where to eat like a local.',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561af1?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'James Lee',
        date: 'Jan 3, 2026',
        readTime: '7 min'
      },
      {
        id: 5,
        title: 'Winter Hiking in Swiss Alps',
        category: 'activities',
        description: 'Comprehensive guide to winter hiking trails in the Alps with safety tips and gear recommendations.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'David Garcia',
        date: 'Dec 28, 2025',
        readTime: '12 min'
      },
      {
        id: 6,
        title: 'Luxury Beach Resorts in Maldives',
        category: 'accommodation',
        description: 'Indulge in world-class luxury resorts with stunning ocean views and top-notch amenities.',
        image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Lisa Zhang',
        date: 'Dec 25, 2025',
        readTime: '9 min'
      },
      {
        id: 7,
        title: 'Historical Sites of Rome',
        category: 'culture',
        description: 'Walk through centuries of history with detailed guides to Rome\'s most iconic monuments.',
        image: 'https://images.unsplash.com/photo-1552832230-af0378f7f757?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Marco Rossi',
        date: 'Dec 20, 2025',
        readTime: '11 min'
      },
      {
        id: 8,
        title: 'Best Time to Visit Japan',
        category: 'planning',
        description: 'Learn about seasonal variations and plan your Japan trip for the perfect weather.',
        image: 'https://images.unsplash.com/photo-1524438549888-870cba1c5fe9?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Yuki Tanaka',
        date: 'Dec 15, 2025',
        readTime: '6 min'
      }
    ];
    this.categories = ['accommodation', 'activities', 'destinations', 'food', 'culture', 'planning'];
  }

  setCategory(category: string | null) {
    this.selectedCategory = category;
  }

  get filteredGuides(): TravelGuide[] {
    return this.guides.filter(g => {
      const matchesCategory = this.selectedCategory ? g.category === this.selectedCategory : true;
      const txt = (g.title + ' ' + g.description + ' ' + g.category).toLowerCase();
      const matchesSearch = this.searchTerm ? txt.includes(this.searchTerm.toLowerCase()) : true;
      return matchesCategory && matchesSearch;
    });
  }

  get featuredGuides(): TravelGuide[] {
    return this.guides.filter(g => g.featured).slice(0, 3);
  }
}
