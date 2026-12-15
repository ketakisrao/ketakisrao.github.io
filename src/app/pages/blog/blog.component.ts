import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { GroundingBlogComponent } from './grounding-blog.component';
import { EvalsBlogComponent } from './evals-blog.component';
import { SecurityBlogComponent } from './security-blog.component';
import { StaffMindsetBlogComponent } from './staff-mindset-blog.component';
import { WorkSpeakBlogComponent } from './work-speak-blog.component';
import { DocumentEvalsBlogComponent } from './document-evals-blog.component';
import { JOURNAL_POSTS_DATA, BlogPostMeta } from './blog-posts.data';
import { CASE_STUDIES_DATA } from '../work/case-studies.data';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [
    GroundingBlogComponent,
    EvalsBlogComponent,
    SecurityBlogComponent,
    StaffMindsetBlogComponent,
    WorkSpeakBlogComponent,
    DocumentEvalsBlogComponent,
    FormsModule,
    RouterLink
  ],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);
  selectedPost: BlogPostMeta | null = null;
  searchText: string = '';
  sortOrder: 'desc' | 'asc' = 'desc';

  readonly posts: BlogPostMeta[] = JOURNAL_POSTS_DATA;
  readonly caseStudies = CASE_STUDIES_DATA;

  get filteredCaseStudies() {
    const query = this.searchText.trim().toLowerCase();
    return this.caseStudies.filter(study => study.title.toLowerCase().includes(query));
  }

  openCaseStudy(slug: string): void {
    this.router.navigate(['/work', slug]);
  }

  get filteredAndSortedPosts() {
    let result = this.posts.filter(post =>
      post.title.toLowerCase().includes(this.searchText.trim().toLowerCase())
    );

    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        const post = this.posts.find(p => p.slug === slug);
        if (post) {
          this.selectedPost = post;
          this.title.setTitle(`${post.title} | Ketaki Rao`);
          this.meta.updateTag({ name: 'description', content: post.summary });
        } else {
          this.selectedPost = null;
          this.router.navigate(['/journal']);
        }
      } else {
        this.selectedPost = null;
        this.meta.updateTag({ name: 'description', content: 'Essays by Ketaki Rao on AI agents, evals, LLM security and staff engineering.' });
      }
    });
  }

  selectPost(post: BlogPostMeta): void {
    this.router.navigate(['/journal', post.slug]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deselectPost(): void {
    this.router.navigate(['/journal']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
