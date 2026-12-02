// Shape of the page content. One object per language (en.ts, es.ts), same structure,
// so the components never contain copy and both versions stay in sync.

export type Lang = 'en' | 'es';

export type FlowStage = { label: string; items: string[] };
export type Link = { label: string; href: string };

export type PipelineNode = {
	id: string;
	label: string;
	tool: string;
	detail: string;
	/** Grid position in the diagram. Same in every language. */
	col: number;
	row: number;
};

export type Pipeline = {
	id: string;
	/** Project this pipeline belongs to (a case study id). */
	caseId: string;
	title: string;
	problem: string;
	nodes: PipelineNode[];
	edges: [string, string][];
	steps: { title: string; text: string; nodes: string[] }[];
	impact: { value: number; prefix?: string; suffix?: string; label: string }[];
	status?: 'live' | 'in-progress';
};

export type OtherProject = {
	id: string;
	title: string;
	kind: string;
	year: string;
	description: string;
	stack: string[];
	links: Link[];
};

export type CaseStudy = {
	id: string;
	title: string;
	kind: string;
	year: string;
	summary: string;
	problem: string;
	built: string[];
	result: string;
	stack: string[];
	flow: FlowStage[];
	links: Link[];
	note?: string;
	image?: { src: string; alt: string; width: number; height: number };
	status?: 'live' | 'in-progress';
	/** Big numbers for the featured card. */
	highlights?: { value: string; label: string }[];
};

export type Content = {
	lang: Lang;
	locale: string;
	path: string;
	meta: { title: string; description: string; ogAlt: string };
	ui: {
		skip: string;
		nav: { work: string; experience: string; contact: string; cv: string; mainLabel: string };
		switchLang: { label: string; href: string; short: string };
		sections: {
			work: string;
			caseCount: (n: number) => string;
			experience: string;
			education: string;
			stack: string;
			about: string;
			contact: string;
			alsoBuilt: string;
		};
		caseLabels: {
			problem: string;
			built: string;
			result: string;
			architecture: string;
			stack: string;
			inProgress: string;
			diagramLabel: (title: string) => string;
		};
		showcase: {
			hint: string;
			open: (title: string) => string;
			close: string;
			summary: string;
			tech: string;
			readCase: string;
			howItWorks: string;
			stackPending: string;
			featured: string;
			openFeatured: string;
			screenTab: string;
			flowTab: string;
			viewLabel: string;
			groups: Record<'frontend' | 'backend' | 'data' | 'infra' | 'other', string>;
		};
		pipelines: {
			title: string;
			intro: string;
			problem: string;
			how: string;
			impact: string;
			impactPending: string;
			pause: string;
			play: string;
			diagramLabel: (title: string) => string;
			nodeHint: string;
		};
		music: { open: string; close: string; title: string; note: string };
		languagesLabel: string;
		nowLabel: string;
		downloadCv: string;
		email: string;
		replayIntro: string;
		introLabel: string;
		introMadeBy: string;
	};
	hero: {
		role: string;
		location: string;
		availability: string;
		lead: string;
		body: string[];
		now: string;
	};
	cvs: Link[];
	caseStudies: CaseStudy[];
	otherProjects: OtherProject[];
	pipelines: Pipeline[];
	card: {
		caption: string;
		alt: string;
		flip: string;
		title: string;
		classLabel: string;
		classValue: string;
		skillsLabel: string;
		skills: { name: string; level: number }[];
		languagesLabel: string;
		languages: string;
		specialLabel: string;
		special: string;
	};
	jobs: { role: string; org: string; period: string; points: string[] }[];
	education: { title: string; org: string; period: string }[];
	stack: { group: string; items: string[] }[];
	about: { paragraphs: string[]; languages: { name: string; level: string; score: number }[] };
	contact: { pitch: string; cvLabel: (label: string) => string; copy: string; copied: string; now: string };
};
