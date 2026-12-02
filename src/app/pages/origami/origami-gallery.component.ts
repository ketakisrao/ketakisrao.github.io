import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ORIGAMI_MODELS_DATA, OrigamiModel } from './origami.data';
import {
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-origami-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './origami-gallery.component.html',
  styleUrl: './origami-gallery.component.css'
})
export class OrigamiGalleryComponent {
  readonly models = ORIGAMI_MODELS_DATA;
  selectedModel: OrigamiModel | null = null;
  activeFilter: string = 'All';
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly document = inject(DOCUMENT);

  get categories(): string[] {
    const allTags = new Set<string>();
    this.models.forEach(m => m.tags.forEach(t => allTags.add(t)));
    return ['All', ...Array.from(allTags)];
  }

  get filteredModels(): OrigamiModel[] {
    if (this.activeFilter === 'All') {
      return this.models;
    }
    return this.models.filter(m => m.tags.includes(this.activeFilter));
  }

  openLightbox(model: OrigamiModel): void {
    if (!this.isBrowser) {
      return;
    }
    this.selectedModel = model;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    if (!this.isBrowser) {
      return;
    }
    this.selectedModel = null;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedModel) {
      this.closeLightbox();
    }
  }
}
