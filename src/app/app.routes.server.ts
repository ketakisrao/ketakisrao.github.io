import { RenderMode, ServerRoute } from '@angular/ssr';
// Best practice: import your actual posts array so slugs never drift
import { JOURNAL_POSTS_DATA } from './pages/blog/blog-posts.data';
import { CASE_STUDIES_DATA } from './pages/work/case-studies.data';
export const serverRoutes: ServerRoute[] = [
    {
        path: 'work/:slug',
        renderMode: RenderMode.Prerender,
        async getPrerenderParams() {
            return CASE_STUDIES_DATA.map((study) => ({ slug: study.slug }));
        },
    },
    {
        path: 'journal/:slug',
        renderMode: RenderMode.Prerender,
        async getPrerenderParams() {
            return JOURNAL_POSTS_DATA
                .filter((post) => Boolean(post.slug))
                .map((post) => ({ slug: post.slug }));
        },
    },
    {
        path: 'hobbies',
        renderMode: RenderMode.Prerender,
    },
    {
        path: 'origami',
        renderMode: RenderMode.Client,
    },
    {
        path: 'hobbies/origami',
        renderMode: RenderMode.Prerender,
    },
    {
        path: '**',
        renderMode: RenderMode.Prerender,
    },
];