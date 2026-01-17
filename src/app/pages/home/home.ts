import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  featuredDestinations = [
    {
      id: 1,
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220',
      description: 'Beaches, nightlife, and Portuguese heritage'
    },
    {
      id: 2,
      name: 'Manali',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
      description: 'Snowy mountains and adventure sports'
    },
    {
      id: 3,
      name: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da',
      description: 'Royal palaces and rich culture'
    },
    {
      id: 4,
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944',
      description: 'Backwaters, greenery, and calm vibes'
    }
  ];
}