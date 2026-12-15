import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BlogComponent } from './pages/blog/blog.component';
import { HobbiesComponent } from './pages/hobbies/hobbies.component';
import { OrigamiGalleryComponent } from './pages/origami/origami-gallery.component';
import { CaseStudyComponent } from './pages/work/case-study.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Ketaki Rao | Staff Software Engineer, Applied AI' },
  // Lab is hidden until it has real content. The component stays in pages/lab.
  { path: 'work/:slug', component: CaseStudyComponent },
  { path: 'journal', component: BlogComponent, title: 'The Journal | Ketaki Rao' },
  { path: 'journal/:slug', component: BlogComponent },
  { path: 'hobbies', component: HobbiesComponent, title: 'Tactile Explorations | Ketaki Rao' },
  { path: 'hobbies/origami', component: OrigamiGalleryComponent, title: 'Origami Gallery | Ketaki Rao' },
  { path: 'origami', component: OrigamiGalleryComponent, title: 'Origami Gallery | Ketaki Rao' },
  { path: '**', redirectTo: '' }
];
