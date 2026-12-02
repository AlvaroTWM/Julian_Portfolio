// Details that are the same in every language.
export const site = {
	name: 'Julian Arámbulo',
	url: 'https://julian-portafolio.vercel.app',
	timezone: 'UTC−3',
	email: 'alvaroarambulo@gmail.com',
	githubUrl: 'https://github.com/AlvaroTWM',
	githubHandle: 'AlvaroTWM',
	linkedinUrl: 'https://www.linkedin.com/in/alvaro-arambulo',
	linkedinHandle: 'alvaro-arambulo',
	cv: {
		dataEngineer: '/cv/julian-arambulo-cv-data-engineer.pdf',
		developer: '/cv/julian-arambulo-cv-software-developer.pdf',
	},
};

export const images = {
	backoffice: { src: '/projects/backoffice.jpg', width: 1200, height: 759 },
	talentlink: { src: '/projects/talentlink.jpg', width: 1200, height: 630 },
};

/** Public playlist for the music player. */
export const SPOTIFY_PLAYLIST = '1QiiDjWpg4k7VlxnDQKKyF';

/** Images and tint per project: the glow around its tile and the backdrop wash. */
type Media = {
	thumb: string;
	preview?: { src: string; width: number; height: number; fit?: 'cover' | 'contain' };
	tint: string;
};

export const media: Record<string, Media> = {
	'loyalty-backoffice': {
		thumb: '/projects/thumbs/loyalty.webp',
		preview: { src: '/projects/preview/loyalty.webp', width: 1600, height: 1000 },
		tint: '#6d5bf5',
	},
	'report-automation': { thumb: '/projects/thumbs/report-automation.webp', tint: '#9b6bff' },
	talentlink: {
		thumb: '/projects/thumbs/talentlink.webp',
		preview: { src: '/projects/preview/talentlink.webp', width: 1600, height: 836 },
		tint: '#c76bff',
	},
	castwell: {
		thumb: '/projects/thumbs/castwell.webp',
		preview: { src: '/projects/preview/castwell.webp', width: 1200, height: 696 },
		tint: '#e0609b',
	},
	malobank: {
		thumb: '/projects/thumbs/malobank.webp',
		preview: { src: '/projects/preview/malobank.webp', width: 900, height: 1239, fit: 'contain' },
		tint: '#f0abfc',
	},
	'py-data-pipeline': { thumb: '/projects/thumbs/py-data-pipeline.webp', tint: '#7c8bff' },
	'this-site': { thumb: '/projects/thumbs/this-site.webp', tint: '#b99cff' },
};

const groups: Record<string, 'frontend' | 'backend' | 'data' | 'infra'> = {
	React: 'frontend',
	TypeScript: 'frontend',
	TailwindCSS: 'frontend',
	SvelteKit: 'frontend',
	'Svelte 5': 'frontend',
	JavaScript: 'frontend',
	Canvas: 'frontend',
	PWA: 'frontend',
	Astro: 'frontend',
	CSS: 'frontend',
	'Node.js': 'backend',
	Supabase: 'backend',
	'Google OAuth': 'backend',
	n8n: 'backend',
	SQL: 'data',
	Python: 'data',
	dbt: 'data',
	Dagster: 'data',
	Airflow: 'data',
	DuckDB: 'data',
	PostgreSQL: 'data',
	'Amazon Athena': 'data',
	'Amazon Aurora': 'data',
	'Amazon S3': 'data',
	QuickSight: 'data',
	Docker: 'infra',
	'GitHub Actions': 'infra',
	Vercel: 'infra',
	Playwright: 'infra',
};

export const techGroup = (tech: string) => groups[tech] ?? 'other';
