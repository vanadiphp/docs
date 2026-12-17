// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://vanadiphp.github.io',
	base: '/docs',
	integrations: [
		starlight({
			title: 'Vanadi',
			description: 'Odoo-shaped accounting and Kenya eTIMS for Laravel / Filament',
			social: [
				{ icon: 'github', label: 'account', href: 'https://github.com/vanadiphp/account' },
				{ icon: 'github', label: 'l10n-ke', href: 'https://github.com/vanadiphp/l10n-ke' },
				{ icon: 'github', label: 'etims', href: 'https://github.com/vanadiphp/etims' },
			],
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Installation', slug: 'guides/installation' },
						{ label: 'Architecture', slug: 'guides/architecture' },
						{ label: 'Kenya setup', slug: 'guides/kenya-setup' },
						{ label: 'OSCU fiscalization', slug: 'guides/oscu-fiscalization' },
						{ label: 'VSCU stub', slug: 'guides/vscu-stub' },
					],
				},
				{
					label: 'Packages',
					items: [
						{ label: 'account', slug: 'reference/account' },
						{ label: 'l10n-ke', slug: 'reference/l10n-ke' },
						{ label: 'etims', slug: 'reference/etims' },
						{ label: 'TIS certification', slug: 'reference/certification' },
					],
				},
			],
		}),
	],
});
