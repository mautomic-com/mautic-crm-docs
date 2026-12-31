// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';

export default defineConfig({
	site: 'https://www.mautomic.com',
	base: '/mautic-crm/docs/',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Mautomic CRM Docs',
			description: 'How to install and use Mautomic CRM, the free Open Source CRM plugin for Mautic.',
			plugins: [starlightImageZoom()],
			logo: {
				light: './src/assets/logo.svg',
				dark: './src/assets/logo-dark.png',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/mautomic-com/mautic-crm-bundle' }],
			editLink: { baseUrl: 'https://github.com/mautomic-com/mautic-crm-docs/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{ label: 'Introduction', slug: 'index' },
				{
					label: 'Getting started',
					items: [
						'getting-started/installation',
						'getting-started/first-setup',
						'getting-started/cron-jobs',
						'getting-started/users-and-permissions',
						'getting-started/troubleshooting',
					],
				},
				{
					label: 'Everyday work',
					items: [
						'everyday-work/pipelines-and-deals',
						'everyday-work/deal-page',
						'everyday-work/tasks',
						'everyday-work/inbox',
						'everyday-work/dashboard-and-goals',
						'everyday-work/reports',
					],
				},
				{
					label: 'Marketing',
					items: ['marketing/campaigns', 'marketing/segments', 'marketing/deal-sources'],
				},
				{
					label: 'Your data',
					items: ['data/import-and-export', 'data/hubspot', 'data/custom-fields'],
				},
				{
					label: 'Integrations',
					items: ['integrations/rest-api', 'integrations/mcp-server'],
				},
				{
					label: 'Administration',
					items: ['administration/files-backups-privacy', 'administration/versions'],
				},
			],
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
				Footer: './src/components/Footer.astro',
			},
			customCss: ['./src/styles/custom.css'],
			head: [
				// The banner of www.mautomic.com asks for consent and keeps the answer in the browser. These pages have the same
				// address, so they only read it: without a "yes" to analytics nothing is loaded from Google.
				{
					tag: 'script',
					content: `
(function () {
  var raw = null, ok = false;
  try { raw = localStorage.getItem('cookie-consent'); ok = raw === 'accepted' || JSON.parse(raw || '{}').analytical === true; } catch (e) {}
  if (!ok) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', 'G-BYVEGK9BZ4');
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-BYVEGK9BZ4';
  document.head.appendChild(s);
})();`.trim(),
				},
			],
		}),
	],
});
