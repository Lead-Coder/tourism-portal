import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';

interface BlogPost {
  id: number;
  title: string;
  category: string;
  description: string;
  content: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  tags?: string[];
}

@Component({
  selector: 'app-blog',
  imports: [RouterModule, TitleCasePipe, CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  posts: BlogPost[] = [];
  searchTerm = '';
  selectedCategory: string | null = null;
  categories: string[] = [];

  ngOnInit(): void {
    this.posts = [
      {
        id: 1,
        title: 'Top 10 Hidden Gems in Southeast Asia You Must Visit',
        category: 'destinations',
        description: 'Discover the most underrated destinations in Southeast Asia that offer authentic experiences away from crowds.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Alex Thompson',
        date: 'Jan 14, 2026',
        readTime: '12 min',
        featured: true,
        tags: ['asia', 'hidden-gems', 'travel']
      },
      {
        id: 2,
        title: 'Budget Travel Hacks: How to Travel the World for Less',
        category: 'tips',
        description: 'Learn practical tips and tricks to reduce your travel expenses without sacrificing comfort and experiences.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Maya Rodriguez',
        date: 'Jan 12, 2026',
        readTime: '10 min',
        featured: true,
        tags: ['budget', 'tips', 'savings']
      },
      {
        id: 3,
        title: 'Culinary Journey: Street Food Scene in Bangkok',
        category: 'food',
        description: 'Experience the vibrant street food culture of Bangkok through the eyes of a food enthusiast.',
        content: 'Full blog content here...',
        image: 'https://plus.unsplash.com/premium_photo-1664360227360-16628277f9f0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        author: 'James Chen',
        date: 'Jan 10, 2026',
        readTime: '8 min',
        featured: true,
        tags: ['food', 'thailand', 'street-food']
      },
      {
        id: 4,
        title: 'Solo Travel Safety Tips for Female Travelers',
        category: 'tips',
        description: 'Essential safety tips and advice for women traveling solo around the globe.',
        content: 'Full blog content here...',
        image: 'https://media.istockphoto.com/id/1318138963/photo/happy-to-travel-again.jpg?s=1024x1024&w=is&k=20&c=XOpRed-0b9C7RcgpBMXZsi9ylJFirWrMGwLAzS6Ap6c=',
        author: 'Sarah Mitchell',
        date: 'Jan 8, 2026',
        readTime: '11 min',
        tags: ['safety', 'solo-travel', 'women']
      },
      {
        id: 5,
        title: 'Winter Wonderland: Best Ski Resorts in the Alps',
        category: 'destinations',
        description: 'Explore the finest ski resorts in the Alps with stunning views and world-class facilities.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Michael Berg',
        date: 'Jan 5, 2026',
        readTime: '9 min',
        tags: ['skiing', 'europe', 'winter']
      },
      {
        id: 6,
        title: 'Photography Tips: Capturing Travel Moments Like a Pro',
        category: 'photography',
        description: 'Master the art of travel photography with practical tips and smartphone techniques.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1534413298607-48ba59e8a06d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9tZW50fGVufDB8fDB8fHww',
        author: 'Shale Watson',
        date: 'Jan 3, 2026',
        readTime: '7 min',
        tags: ['photography', 'tips', 'visuals']
      },
      {
        id: 7,
        title: 'Sustainable Tourism: Traveling Responsibly',
        category: 'sustainability',
        description: 'Learn how to be an eco-conscious traveler and minimize your environmental impact.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'Lisa Green',
        date: 'Dec 28, 2025',
        readTime: '13 min',
        tags: ['sustainability', 'eco-friendly', 'environment']
      },
      {
        id: 8,
        title: 'Adventure Sports: Thrilling Activities Around the Globe',
        category: 'adventure',
        description: 'Discover adrenaline-pumping activities and adventure sports destinations worldwide.',
        content: 'Full blog content here...',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop&crop=entropy',
        author: 'David Martinez',
        date: 'Dec 25, 2025',
        readTime: '10 min',
        tags: ['adventure', 'sports', 'thrill']
      }
    ];
    this.categories = ['destinations', 'tips', 'food', 'photography', 'sustainability', 'adventure'];
  }

  setCategory(category: string | null) {
    this.selectedCategory = category;
  }

  get filteredPosts(): BlogPost[] {
    return this.posts.filter(p => {
      const matchesCategory = this.selectedCategory ? p.category === this.selectedCategory : true;
      const txt = (p.title + ' ' + p.description + ' ' + p.category + ' ' + (p.tags?.join(' ') || '')).toLowerCase();
      const matchesSearch = this.searchTerm ? txt.includes(this.searchTerm.toLowerCase()) : true;
      return matchesCategory && matchesSearch;
    });
  }

  get featuredPosts(): BlogPost[] {
    return this.posts.filter(p => p.featured).slice(0, 3);
  }
}
