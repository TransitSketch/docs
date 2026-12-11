// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightLinksValidator from 'starlight-links-validator';

// Served at https://transitsketch.github.io/docs/ for now. To move to
// docs.transitsketch.city: set `site` to it, remove `base`, add public/CNAME,
// and change the /docs/ prefixes in src/styles/fonts.css and `head` below.
export default defineConfig({
	site: 'https://transitsketch.github.io',
	base: '/docs',
	integrations: [
		starlight({
			title: 'TransitSketch',
			description: 'The TransitSketch user manual: sketch a transit network, then measure access and equity.',
			logo: { src: './src/assets/logo.svg', alt: 'TransitSketch' },
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/docs/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/docs/apple-touch-icon.png' } },
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/TransitSketch/docs' }],
			customCss: ['./src/styles/fonts.css', './src/styles/theme.css'],
			components: { PageTitle: './src/components/PageTitle.astro' },
			plugins: [
				starlightLlmsTxt({
					projectName: 'TransitSketch',
					description: 'User manual for TransitSketch, a transit network sketching and access and equity analysis tool.',
				}),
				starlightLinksValidator({ errorOnRelativeLinks: false }),
			],
			sidebar: [
				'what-is-transitsketch',
				{
					label: 'Getting started',
					items: ['getting-started', 'getting-started/sample-projects', 'getting-started/installation'],
				},
				'starting-a-project',
				'baseline-and-comparison',
				'sketching',
				'departures-and-service-days',
				'geographies-and-land-uses',
				'measurements-and-results',
				'methodology',
				'hosted-beta',
				'known-limitations',
				{ label: 'Writing for this site', collapsed: true, items: ['contributing/video-clip-test'] },
			],
		}),
	],
});
