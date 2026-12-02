import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LabComponent } from './pages/lab/lab.component';
import { BlogComponent } from './pages/blog/blog.component';
import { HobbiesComponent } from './pages/hobbies/hobbies.component';
import { OrigamiGalleryComponent } from './pages/origami/origami-gallery.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Ketaki Rao | Engineering & Artistry' },
  { path: 'lab', component: LabComponent, title: 'The Laboratory | Ketaki Rao' },
  { path: 'journal', component: BlogComponent, title: 'The Journal | Ketaki Rao' },
  { path: 'journal/:slug', component: BlogComponent, title: 'The Journal | Ketaki Rao' },
  { path: 'hobbies', component: HobbiesComponent, title: 'Tactile Explorations | Ketaki Rao' },
  { path: 'hobbies/origami', component: OrigamiGalleryComponent, title: 'Origami Gallery | Ketaki Rao' },
  { path: 'origami', component: OrigamiGalleryComponent, title: 'Origami Gallery | Ketaki Rao' },
  { path: '**', redirectTo: '' }
];
