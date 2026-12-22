// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightLinksValidator from 'starlight-links-validator';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Served at https://docs.transitsketch.city (GitHub Pages custom domain;
// public/CNAME). Old transitsketch.github.io/docs/ links redirect here.
export default defineConfig({
	site: 'https://docs.transitsketch.city',
	// Old addresses still in use: the app links to /getting-started/sample-projects/
	// until its next release.
	redirects: {
		'/what-is-transitsketch': '/get-started/',
		'/getting-started': '/get-started/explore-a-sample-project/',
		'/getting-started/sample-projects': '/sample-projects/',
		'/getting-started/installation': '/installation/',
	},
	// Maths in pages, $inline$ and $$display$$, rendered with KaTeX (the
	// methodology page). Astro's default Markdown processor, Sätteri, parses
	// maths but doesn't render it, so pages go through unified with
	// remark-math and rehype-katex instead. KaTeX's CSS is in customCss.
	markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },
	integrations: [
		starlight({
			title: 'TransitSketch',
			description: 'The TransitSketch user manual: sketch a transit network, then measure access and equity.',
			// The dark logo swaps navy for teal; navy disappears on a dark background.
			logo: { light: './src/assets/logo.svg', dark: './src/assets/logo-dark.svg', alt: 'TransitSketch' },
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/TransitSketch/docs' }],
			customCss: ['katex/dist/katex.min.css', './src/styles/fonts.css', './src/styles/theme.css'],
			components: { PageTitle: './src/components/PageTitle.astro' },
			plugins: [
				starlightLlmsTxt({
					projectName: 'TransitSketch',
					description: 'User manual for TransitSketch, a transit network sketching and access and equity analysis tool.',
				}),
				starlightLinksValidator({ errorOnRelativeLinks: false }),
			],
			sidebar: [
				{
					label: 'Get started',
					items: [
						{ slug: 'get-started', label: 'What TransitSketch does' },
						'get-started/start-from-scratch',
						'get-started/build-on-existing-service',
						'get-started/explore-a-sample-project',
					],
				},
				'hosted-beta',
				{
					label: 'Guides',
					items: [
						'starting-a-project',
						'baseline-and-comparison',
						'sketching',
						'departures-and-service-days',
						'geographies-and-land-uses',
						'measurements-and-results',
					],
				},
				{
					label: 'Quick reference',
					items: [
						{ slug: 'quick-reference', label: 'Overview' },
						'settings',
						'keyboard-shortcuts',
						'glossary',
						'methodology',
						'known-limitations',
						'sample-projects',
						'installation',
					],
				},
				{ label: 'Writing for this site', collapsed: true, items: ['contributing/video-clip-test'] },
			],
		}),
	],
});
