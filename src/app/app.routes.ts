import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Destinations } from './pages/destinations/destinations';
import { DestinationDetail } from './pages/dest-detail/dest-detail';
import { Contact } from './pages/contact/contact';
import { TravelGuides } from './pages/travel-guides/travel-guides';
import { Blog } from './pages/blog/blog';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'destinations', component: Destinations },
   { path: 'destination/:id', component: DestinationDetail },
  { path: 'contact', component: Contact },
  { path: 'travel', component: TravelGuides },
  { path: 'blog', component: Blog },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
