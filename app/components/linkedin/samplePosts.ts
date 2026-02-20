import type { LinkedInPostData } from "./types";

function avatarUri(letter: string, hue: number): string {
	return `data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88">` +
			`<rect width="88" height="88" rx="44" fill="hsl(${hue},45%,40%)"/>` +
			`<text x="44" y="44" dy=".35em" text-anchor="middle" fill="#fff" font-size="38" font-family="sans-serif">${letter}</text>` +
			`</svg>`,
	)}`;
}

export interface SampleLinkedInPost {
	authorName: string;
	authorHeadline: string;
	authorAvatarUrl: string;
	content: string;
	imageUrl: string;
	postType: "text" | "image" | "article";
	articleTitle: string;
	articleSource: string;
	likes: number;
	comments: number;
	reposts: number;
	timeAgo: string;
}

export function shufflePosts(
	posts: SampleLinkedInPost[],
	key: number,
): SampleLinkedInPost[] {
	const arr = [...posts];
	let seed = key;
	for (let i = arr.length - 1; i > 0; i--) {
		seed = (seed * 16807 + 11) % 2147483647;
		const j = seed % (i + 1);
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

function formatNumber(n: number): string {
	if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
	return n.toString();
}

export { formatNumber };

export const SAMPLE_POSTS: SampleLinkedInPost[] = [
	{
		authorName: "Sarah Chen",
		authorHeadline: "VP of Engineering at Dataflow · Ex-Google",
		authorAvatarUrl: avatarUri("S", 210),
		content:
			"Hot take: The best engineering managers I've worked with all share one trait — they still write code.\n\nNot because they have to. But because staying close to the craft keeps them grounded in what their teams actually face day to day.\n\nThoughts?",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 4283,
		comments: 312,
		reposts: 89,
		timeAgo: "2h",
	},
	{
		authorName: "Marcus Johnson",
		authorHeadline: "Founder & CEO at GreenStack | Climate Tech",
		authorAvatarUrl: avatarUri("M", 140),
		content:
			"Thrilled to announce that GreenStack just closed our Series B! 🎉\n\nWe're building the operating system for carbon credit verification, and this $42M round will help us scale to 50+ countries by 2027.\n\nGrateful to our investors, team, and everyone who believed in us from day one. The hard work is just beginning.\n\n#climatetech #startup #fundraising",
		imageUrl:
			"https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=640&h=400&fit=crop",
		postType: "image",
		articleTitle: "",
		articleSource: "",
		likes: 8721,
		comments: 543,
		reposts: 234,
		timeAgo: "5h",
	},
	{
		authorName: "Dr. Priya Sharma",
		authorHeadline:
			"AI Researcher @ DeepMind · PhD in Machine Learning · TEDx Speaker",
		authorAvatarUrl: avatarUri("P", 300),
		content:
			"New paper out today! We show that smaller, well-curated datasets consistently outperform massive noisy ones for domain-specific fine-tuning.\n\nThe key insight: quality of data labeling matters 10x more than quantity. A 50K carefully annotated dataset beat a 5M auto-labeled one across every benchmark we tested.\n\nLink in the comments for the full paper.",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 2156,
		comments: 187,
		reposts: 412,
		timeAgo: "8h",
	},
	{
		authorName: "Alex Rivera",
		authorHeadline: "Senior Product Designer at Figma",
		authorAvatarUrl: avatarUri("A", 30),
		content:
			"I redesigned my entire portfolio in 48 hours using only AI-generated layouts as a starting point, then refined every pixel by hand.\n\nHere's what I learned about the current state of AI in design:\n\n1. It's incredible for ideation and rough concepts\n2. It still can't handle micro-interactions\n3. Typography choices are consistently mediocre\n4. The biggest value is speed, not quality\n\nAI won't replace designers. But designers who use AI will replace those who don't.",
		imageUrl:
			"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&h=400&fit=crop",
		postType: "image",
		articleTitle: "",
		articleSource: "",
		likes: 5490,
		comments: 278,
		reposts: 156,
		timeAgo: "1d",
	},
	{
		authorName: "James O'Brien",
		authorHeadline:
			"Engineering Lead at Stripe · Building payment infrastructure",
		authorAvatarUrl: avatarUri("J", 220),
		content:
			"We just migrated 2.3 billion rows of transaction data from PostgreSQL to a custom sharded architecture with zero downtime.\n\nNo data loss. No customer impact. Took 14 months of planning and 3 months of execution.\n\nHere's the boring truth about large-scale migrations: the actual migration is maybe 20% of the work. The other 80% is testing, rollback plans, monitoring, and convincing stakeholders it's worth the risk.",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 3892,
		comments: 201,
		reposts: 98,
		timeAgo: "3h",
	},
	{
		authorName: "Nina Patel",
		authorHeadline: "Head of People at Notion · Culture Builder",
		authorAvatarUrl: avatarUri("N", 340),
		content:
			"Unpopular opinion: unlimited PTO is a scam.\n\nWe switched to a minimum PTO policy instead — every employee MUST take at least 20 days off per year.\n\nResult after 18 months:\n• Average days taken went from 12 to 24\n• Burnout reports dropped 60%\n• Retention improved by 35%\n\nStop offering unlimited time off. Start requiring rest.",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 12450,
		comments: 892,
		reposts: 567,
		timeAgo: "12h",
	},
	{
		authorName: "David Kim",
		authorHeadline: "Tech Journalist at The Verge · Covering AI & Startups",
		authorAvatarUrl: avatarUri("D", 180),
		content:
			"Just published: my deep dive into why enterprise AI adoption is stalling, despite billions in investment.\n\nThe TL;DR — it's not a technology problem. It's a change management problem.",
		imageUrl:
			"https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=640&h=400&fit=crop",
		postType: "article",
		articleTitle:
			"Why Enterprise AI Is Stuck: The Change Management Crisis Nobody Talks About",
		articleSource: "theverge.com",
		likes: 1834,
		comments: 145,
		reposts: 312,
		timeAgo: "6h",
	},
	{
		authorName: "Emma Torres",
		authorHeadline:
			"Staff Software Engineer at Netflix · Distributed Systems",
		authorAvatarUrl: avatarUri("E", 260),
		content:
			"After 8 years at Netflix, today is my last day.\n\nWhat I'll miss most: the culture of radical candor. What I won't miss: the anxiety of deploying to 260M users.\n\nExcited to share what's next soon. For now, I'm taking a real break — no laptop, no Slack, no \"quick check-ins.\"\n\nSee you on the other side! 👋",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 6213,
		comments: 489,
		reposts: 43,
		timeAgo: "4h",
	},
	{
		authorName: "Raj Mehta",
		authorHeadline: "CTO at HealthBridge · Digital Health Pioneer",
		authorAvatarUrl: avatarUri("R", 100),
		content:
			"We just shipped our telemedicine platform to 500 rural clinics across India. 2 million patients now have access to specialist consultations they couldn't physically reach before.\n\nTech isn't always about disruption. Sometimes it's about connection.\n\nProud of this team. 🙏",
		imageUrl:
			"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=640&h=400&fit=crop",
		postType: "image",
		articleTitle: "",
		articleSource: "",
		likes: 9876,
		comments: 234,
		reposts: 678,
		timeAgo: "1d",
	},
	{
		authorName: "Lisa Chang",
		authorHeadline:
			"Director of ML Platform at Spotify · Recommendation Systems",
		authorAvatarUrl: avatarUri("L", 60),
		content:
			"PSA for anyone building recommendation systems:\n\nStop optimizing purely for engagement. Start measuring for user satisfaction.\n\nEngagement metrics will push your algorithm toward rage-bait and addiction. Satisfaction metrics push toward genuine value.\n\nThe difference between a product people use and a product people love.",
		imageUrl: "",
		postType: "text",
		articleTitle: "",
		articleSource: "",
		likes: 3421,
		comments: 156,
		reposts: 289,
		timeAgo: "9h",
	},
];
