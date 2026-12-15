import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { map } from 'rxjs/operators';
import { CASE_STUDIES_DATA, CaseStudy } from './case-studies.data';

@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './case-study.component.html',
  styleUrls: ['../blog/blog.component.css', './case-study.component.css']
})
export class CaseStudyComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);

  private slug = toSignal(this.route.paramMap.pipe(map(params => params.get('slug'))));

  study = computed<CaseStudy | undefined>(() => CASE_STUDIES_DATA.find(s => s.slug === this.slug()));

  otherStudies = computed(() => CASE_STUDIES_DATA.filter(s => s.slug !== this.slug()));

  constructor() {
    effect(() => {
      const study = this.study();
      if (study) {
        this.title.setTitle(`${study.title} | Ketaki Rao`);
        this.meta.updateTag({ name: 'description', content: study.summary });
      } else if (this.slug() !== undefined) {
        this.router.navigate(['/']);
      }
    });
  }
}
