import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JOURNAL_POSTS_DATA } from './blog-posts.data';

@Component({
  selector: 'app-document-evals-blog',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './document-evals-blog.component.html',
  styleUrl: './blog.component.css'
})
export class DocumentEvalsBlogComponent {
  @Output() back = new EventEmitter<void>();
  readonly post = JOURNAL_POSTS_DATA.find(p => p.slug === 'document-agent-evals-and-accuracy')!;
}
