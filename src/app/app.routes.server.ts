import { RenderMode, ServerRoute } from '@angular/ssr';
// Best practice: import your actual posts array so slugs never drift
import { JOURNAL_POSTS_DATA } from './pages/blog/blog-posts.data';
export const serverRoutes: ServerRoute[] = [
    {
        path: 'lab',
        renderMode: RenderMode.Client,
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
        renderMode: RenderMode.Client,
    },
    {
        path: 'origami',
        renderMode: RenderMode.Client,
    },
    {
        path: '**',
        renderMode: RenderMode.Prerender,
    },
];