import { Component, Output, EventEmitter } from '@angular/core';
import { JOURNAL_POSTS_DATA } from './blog-posts.data';

@Component({
  selector: 'app-work-speak-blog',
  standalone: true,
  imports: [],
  templateUrl: './work-speak-blog.component.html',
  styleUrl: './blog.component.css'
})
export class WorkSpeakBlogComponent {
  @Output() back = new EventEmitter<void>();
  readonly post = JOURNAL_POSTS_DATA.find(p => p.slug === 'let-your-work-speak')!;
}
