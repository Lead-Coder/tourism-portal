import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  longDescription: string;
  image: string;
  rating?: number;
  tags?: string[];
  bestTime?: string;
  language?: string;
  currency?: string;
  safety?: string;
  highlights: { title: string; description: string }[];
  gallery: string[];
  activities: { number: string; title: string; description: string }[];
}

@Component({
  selector: 'app-destination-detail',
  imports: [RouterModule, CommonModule],
  templateUrl: './dest-detail.html',
  styleUrl: './dest-detail.css',
})
export class DestinationDetail implements OnInit {
  destination: Destination | null = null;

  private destinations: Destination[] = [
    {
      id: 1,
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400&auto=format&fit=crop&crop=entropy',
      description: 'City of lights — art, cafés, and timeless architecture.',
      longDescription: 'Paris, the capital of France, is one of the most iconic cities in the world. Known for its art, fashion, gastronomy, and culture, Paris offers visitors an unforgettable experience. From the Eiffel Tower to charming cobblestone streets, every corner tells a story.',
      rating: 4.8,
      tags: ['romantic', 'city'],
      bestTime: 'April to June, September to October',
      language: 'French (English widely spoken)',
      currency: 'Euro (EUR)',
      safety: 'Very Safe',
      highlights: [
        { title: 'Eiffel Tower', description: 'Iconic iron lattice tower offering breathtaking city views' },
        { title: 'Louvre Museum', description: 'World\'s largest art museum housing the Mona Lisa' },
        { title: 'Notre-Dame Cathedral', description: 'Gothic masterpiece on the Île de la Cité' },
        { title: 'Champs-Élysées', description: 'Famous avenue lined with shops and cafés' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?q=80&w=800&auto=format&fit=crop'
      ],
      activities: [
        { number: '01', title: 'Seine River Cruise', description: 'Enjoy a romantic boat ride along the Seine with stunning views of Parisian landmarks' },
        { number: '02', title: 'Café Culture', description: 'Experience authentic French café culture in charming Montmartre' },
        { number: '03', title: 'Art & Museums', description: 'Explore world-class museums including the Louvre and Musée d\'Orsay' },
        { number: '04', title: 'French Cuisine', description: 'Indulge in gourmet dining and traditional French pastries' }
      ]
    },
    {
      id: 2,
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop&crop=entropy',
      description: 'Lush rice terraces, beaches, and spiritual retreats.',
      longDescription: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple. A haven for relaxation and adventure.',
      rating: 4.7,
      tags: ['beach', 'relax'],
      bestTime: 'April to October',
      language: 'Indonesian, Balinese',
      currency: 'Indonesian Rupiah (IDR)',
      safety: 'Safe',
      highlights: [
        { title: 'Ubud Rice Terraces', description: 'UNESCO heritage site with stunning emerald rice paddies' },
        { title: 'Tanah Lot Temple', description: 'Ancient Hindu shrine perched on a rock formation' },
        { title: 'Beach Clubs', description: 'World-class beach clubs in Seminyak and Canggu' },
        { title: 'Monkey Forest', description: 'Sacred sanctuary home to over 700 Balinese monkeys' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop'
      ],
      activities: [
        { number: '01', title: 'Surf Lessons', description: 'Catch waves at world-renowned surf spots like Uluwatu and Canggu' },
        { number: '02', title: 'Yoga Retreats', description: 'Find inner peace at spiritual yoga and meditation centers' },
        { number: '03', title: 'Temple Tours', description: 'Visit ancient temples and experience Balinese Hindu culture' },
        { number: '04', title: 'Snorkeling & Diving', description: 'Explore vibrant coral reefs and diverse marine life' }
      ]
    },
    {
      id: 3,
      name: 'Kyoto',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1400&auto=format&fit=crop&crop=entropy',
      description: 'Historic temples, gardens, and exquisite cuisine.',
      longDescription: 'Kyoto, once the capital of Japan, is a city on the island of Honshu. It\'s famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses.',
      rating: 4.9,
      tags: ['culture', 'historic'],
      bestTime: 'March to May, October to November',
      language: 'Japanese',
      currency: 'Japanese Yen (JPY)',
      safety: 'Very Safe',
      highlights: [
        { title: 'Fushimi Inari Shrine', description: 'Thousands of vermillion torii gates line mountain trails' },
        { title: 'Kinkaku-ji Temple', description: 'The stunning Golden Pavilion surrounded by gardens' },
        { title: 'Arashiyama Bamboo Grove', description: 'Walk through towering bamboo forest paths' },
        { title: 'Gion District', description: 'Traditional geisha district with preserved architecture' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop'
      ],
      activities: [
        { number: '01', title: 'Tea Ceremony', description: 'Experience authentic Japanese tea ceremony in traditional setting' },
        { number: '02', title: 'Temple Hopping', description: 'Explore UNESCO World Heritage temples and zen gardens' },
        { number: '03', title: 'Kaiseki Dining', description: 'Savor multi-course traditional Japanese cuisine' },
        { number: '04', title: 'Cherry Blossom Viewing', description: 'Witness the magical sakura season in spring' }
      ]
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.destination = this.destinations.find(d => d.id === id) || null;
    window.scrollTo(0, 0);
  }
}