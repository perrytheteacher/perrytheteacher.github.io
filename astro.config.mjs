// @ts-check
// Hlavní nastavení webu. Měníte tu hlavně název a pořadí oddílů v menu.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/** Sbalitelná skupina menu, která automaticky obsahuje všechny kapitoly ze složky. */
const oblast = (label, directory) => ({
	label,
	collapsed: true,
	items: [{ autogenerate: { directory } }],
});

export default defineConfig({
	site: 'https://perrytheteacher.github.io',
	// Přesunuté stránky – stará adresa přesměruje na novou.
	redirects: {
		'/chemie/anorganicka-chemie/stavebnice-iontu/': '/chemie/anorganicka-chemie/nazvoslovi/stavebnice-iontu/',
		'/chemie/organicka-chemie/01-alkoholy-nazvoslovi/': '/chemie/organicka-chemie/hydroxysloucheniny/01-alkoholy-nazvoslovi/',
		'/chemie/organicka-chemie/02-alkoholy-fyzikalni-vlastnosti/': '/chemie/organicka-chemie/hydroxysloucheniny/02-alkoholy-fyzikalni-vlastnosti/',
		'/chemie/organicka-chemie/03-alkoholy-chemicke-vlastnosti/': '/chemie/organicka-chemie/hydroxysloucheniny/03-alkoholy-chemicke-vlastnosti/',
		'/chemie/organicka-chemie/04-alkoholy-vyznamni-zastupci/': '/chemie/organicka-chemie/hydroxysloucheniny/04-alkoholy-vyznamni-zastupci/',
	},
	integrations: [
		starlight({
			title: 'Perry the Teacher',
			description: 'Chemie, biologie a AI pro gymnázia – výklad, procvičování, kritické myšlení a metodika pro učitele.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Čeština', lang: 'cs' },
			},
			customCss: ['./src/styles/vlastni.css'],
			components: {
				Footer: './src/components/Paticka.astro',
				PageTitle: './src/components/Nadpis.astro',
			},
			// Menu. Pořadí podkapitol se řídí pořadím v seznamech níže.
			// Novou oblast přidáte řádkem oblast('Název', 'cesta/ke/slozce').
			sidebar: [
				{ label: 'Úvod', slug: 'uvod' },
				{ label: 'Novinky', slug: 'novinky' },
				{
					label: 'Chemie',
					collapsed: true,
					items: [
						{ label: 'Přehled', slug: 'chemie' },
						{
							// Obecná chemie má podskupinu Atom (složka atom/): 1. Úvod, 2. Atomové jádro, 3. Elektronový obal a aplikace k elektronovému obalu.
							// Starší verze kapitol o atomu jsou archivované ve složce archiv/atom/ (nejsou na webu).
							// Další kapitoly přidejte do items jako { slug: 'chemie/obecna-chemie/…' }.
							label: 'Obecná chemie',
							collapsed: true,
							items: [
								{ slug: 'chemie/obecna-chemie', label: 'Přehled' },
								{
									// Nové kapitoly o atomu přidejte sem jako { slug: 'chemie/obecna-chemie/atom/…' }.
									label: 'Atom',
									collapsed: true,
									items: [
										{ slug: 'chemie/obecna-chemie/atom/01-uvod', label: '1. Úvod: od atomu k částicím' },
										{ slug: 'chemie/obecna-chemie/atom/02-jadro', label: '2. Atomové jádro' },
										{ slug: 'chemie/obecna-chemie/atom/03-elektronovy-obal', label: '3. Elektronový obal' },
										{ slug: 'chemie/obecna-chemie/atom/elektronovy-obal/aplikace', label: 'Aplikace: elektronový obal' },
									],
								},
							],
						},
						{
							// Anorganická chemie má podskupinu Názvosloví (složka nazvoslovi/).
							// Další kapitoly mimo názvosloví přidejte do items jako { slug: 'chemie/anorganicka-chemie/…' }.
							label: 'Anorganická chemie',
							collapsed: true,
							items: [
								{ slug: 'chemie/anorganicka-chemie', label: 'Přehled' },
								{
									label: 'Názvosloví',
									collapsed: true,
									items: [{ autogenerate: { directory: 'chemie/anorganicka-chemie/nazvoslovi' } }],
								},
							],
						},
						{
							// Organická chemie má podskupiny Halogenderiváty (halogenderivaty/), Hydroxysloučeniny (hydroxysloucheniny/), Ethery a sirné sloučeniny (ethery-sirne-slouceniny/) a Karbonylové sloučeniny (karbonylove-slouceniny/).
							// Další podskupiny (např. uhlovodíky, karbonylové sloučeniny) přidejte stejně jako Hydroxysloučeniny.
							label: 'Organická chemie',
							collapsed: true,
							items: [
								{ slug: 'chemie/organicka-chemie', label: 'Přehled' },
								{
									label: 'Halogenderiváty',
									collapsed: true,
									items: [{ autogenerate: { directory: 'chemie/organicka-chemie/halogenderivaty' } }],
								},
								{
									label: 'Hydroxysloučeniny',
									collapsed: true,
									items: [{ autogenerate: { directory: 'chemie/organicka-chemie/hydroxysloucheniny' } }],
								},
								{
									label: 'Ethery a sirné sloučeniny',
									collapsed: true,
									items: [{ autogenerate: { directory: 'chemie/organicka-chemie/ethery-sirne-slouceniny' } }],
								},
								{
									label: 'Karbonylové sloučeniny',
									collapsed: true,
									items: [{ autogenerate: { directory: 'chemie/organicka-chemie/karbonylove-slouceniny' } }],
								},
							],
						},
						oblast('Biochemie', 'chemie/biochemie'),
						oblast('Chemický seminář (CHS)', 'chemie/chemicky-seminar'),
					],
				},
				{
					label: 'Biologie',
					collapsed: true,
					items: [
						{ label: 'Přehled', slug: 'biologie' },
						oblast('Obecná biologie', 'biologie/obecna-biologie'),
						oblast('Buněčná biologie', 'biologie/bunecna-biologie'),
						oblast('Mykologie', 'biologie/mykologie'),
						oblast('Botanika', 'biologie/botanika'),
						oblast('Zoologie', 'biologie/zoologie'),
						oblast('Antropologie', 'biologie/antropologie'),
						oblast('Genetika', 'biologie/genetika'),
						oblast('Ekologie', 'biologie/ekologie'),
					],
				},
				{
					label: 'Umělá inteligence',
					collapsed: true,
					items: [{ autogenerate: { directory: 'ai' } }],
				},
				{
					label: 'Pro učitele',
					collapsed: true,
					items: [{ autogenerate: { directory: 'pro-ucitele' } }],
				},
			],
		}),
	],
});
