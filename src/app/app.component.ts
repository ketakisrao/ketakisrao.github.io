import { Component, DOCUMENT, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ThemeService } from './theme.service';

declare const gtag: Function | undefined;

const SITE_ORIGIN = 'https://www.ketakisrao.com';
// Routes that show the same page as another route point their canonical at that route.
const CANONICAL_ALIASES: Record<string, string> = { '/origami': '/hobbies/origami' };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {
  // Inject theme service to trigger its construction and initial theme application effect
  private themeService = inject(ThemeService);
  private router = inject(Router);
  private document = inject(DOCUMENT);
  private meta = inject(Meta);

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.setCanonical(event.urlAfterRedirects);
        if (typeof gtag !== 'undefined') {
          gtag('config', 'G-1VSF2YFC0Z', {
            page_path: event.urlAfterRedirects,
          });
        }
      });
  }

  // GitHub Pages serves each prerendered page as a folder, so the canonical URL ends in a slash.
  private setCanonical(url: string): void {
    let path = url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    path = CANONICAL_ALIASES[path] ?? path;
    const href = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}/`;

    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
    this.meta.updateTag({ property: 'og:url', content: href });
  }
}
