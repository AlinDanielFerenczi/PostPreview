import type { XPostData } from "./types";

function avatarUri(letter: string, hue: number): string {
	return `data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88">` +
			`<rect width="88" height="88" rx="44" fill="hsl(${hue},50%,45%)"/>` +
			`<text x="44" y="44" dy=".35em" text-anchor="middle" fill="#fff" font-size="38" font-family="sans-serif">${letter}</text>` +
			`</svg>`,
	)}`;
}

export interface SampleTweet {
	displayName: string;
	handle: string;
	avatarUrl: string;
	content: string;
	imageUrl: string;
	postType: "text" | "image" | "quote";
	quotedHandle: string;
	quotedContent: string;
	likes: number;
	retweets: number;
	replies: number;
	views: number;
	timeAgo: string;
	isVerified: boolean;
}

export function shuffleTweets(
	tweets: SampleTweet[],
	key: number,
): SampleTweet[] {
	const arr = [...tweets];
	let seed = key;
	for (let i = arr.length - 1; i > 0; i--) {
		seed = (seed * 16807 + 11) % 2147483647;
		const j = seed % (i + 1);
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	return arr;
}

export function formatCount(n: number): string {
	if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
	if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
	return n.toString();
}

export const SAMPLE_TWEETS: SampleTweet[] = [
	{
		displayName: "Erika Wu",
		handle: "@erikawu_dev",
		avatarUrl: avatarUri("E", 210),
		content:
			"Just shipped a feature that took 3 months of work in a single PR. 4,200 lines added, 6,800 removed.\n\nThe best refactors are the ones that delete more code than they add.",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 8423,
		retweets: 1205,
		replies: 342,
		views: 285000,
		timeAgo: "2h",
		isVerified: true,
	},
	{
		displayName: "TechCrunch",
		handle: "@TechCrunch",
		avatarUrl: avatarUri("T", 150),
		content:
			"BREAKING: OpenAI announces GPT-6 with native multimodal reasoning. Early benchmarks show a 40% improvement over previous generation across all categories.",
		imageUrl:
			"https://images.unsplash.com/photo-1677442136019-21780ecad995?w=640&h=360&fit=crop",
		postType: "image",
		quotedHandle: "",
		quotedContent: "",
		likes: 24500,
		retweets: 8900,
		replies: 3200,
		views: 2400000,
		timeAgo: "4h",
		isVerified: true,
	},
	{
		displayName: "Marcus Chen",
		handle: "@marcusbuilds",
		avatarUrl: avatarUri("M", 30),
		content:
			"Hot take: most \"10x engineers\" are actually just people who say no to 9 out of 10 meetings.\n\nTime is the real multiplier.",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 15200,
		retweets: 3400,
		replies: 890,
		views: 1800000,
		timeAgo: "6h",
		isVerified: false,
	},
	{
		displayName: "Sarah Park",
		handle: "@sarahpark_ai",
		avatarUrl: avatarUri("S", 300),
		content: "This is wild. The future of search is here 👇",
		imageUrl: "",
		postType: "quote",
		quotedHandle: "@peraborgen",
		quotedContent:
			"We just launched our new AI search engine. It understands context, follows up on questions, and cites every source. Try it free at the link in bio.",
		likes: 4200,
		retweets: 1100,
		replies: 230,
		views: 520000,
		timeAgo: "8h",
		isVerified: true,
	},
	{
		displayName: "Dev Humor",
		handle: "@devhumor",
		avatarUrl: avatarUri("D", 60),
		content:
			"\"It works on my machine\"\n\n— every developer 5 minutes before the production incident",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 42000,
		retweets: 12000,
		replies: 1500,
		views: 5600000,
		timeAgo: "12h",
		isVerified: false,
	},
	{
		displayName: "Ava Mitchell",
		handle: "@avamitchell",
		avatarUrl: avatarUri("A", 180),
		content:
			"Just finished a 30-day design challenge. Here's day 30 — a complete design system built from scratch.\n\nEvery component, every token, every interaction documented.\n\nThread below 🧵",
		imageUrl:
			"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&h=360&fit=crop",
		postType: "image",
		quotedHandle: "",
		quotedContent: "",
		likes: 6700,
		retweets: 2300,
		replies: 410,
		views: 890000,
		timeAgo: "1d",
		isVerified: true,
	},
	{
		displayName: "Jason Torres",
		handle: "@jasonwrites",
		avatarUrl: avatarUri("J", 340),
		content:
			"Unpopular opinion: TypeScript is the best thing that happened to JavaScript.\n\nPopular opinion: configuring tsconfig.json is the worst thing that happened to developers.",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 19800,
		retweets: 4100,
		replies: 920,
		views: 2100000,
		timeAgo: "3h",
		isVerified: false,
	},
	{
		displayName: "Nina Patel",
		handle: "@ninapatel_vc",
		avatarUrl: avatarUri("N", 260),
		content:
			"We just closed our $200M Fund III focused on climate and AI infrastructure.\n\nLooking for founders building at the intersection of sustainability and deep tech.\n\nDMs are open. Let's build the future.",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 3200,
		retweets: 890,
		replies: 210,
		views: 420000,
		timeAgo: "5h",
		isVerified: true,
	},
	{
		displayName: "Liam O'Brien",
		handle: "@liamcodes",
		avatarUrl: avatarUri("L", 100),
		content:
			"Migrated our monolith to microservices.\n\nBefore: 1 thing to debug\nAfter: 47 things to debug, but distributed\n\nProgress? 🤷",
		imageUrl: "",
		postType: "text",
		quotedHandle: "",
		quotedContent: "",
		likes: 28000,
		retweets: 7600,
		replies: 1200,
		views: 3800000,
		timeAgo: "9h",
		isVerified: false,
	},
	{
		displayName: "Reuters Tech",
		handle: "@ReutersTech",
		avatarUrl: avatarUri("R", 220),
		content:
			"Apple reportedly in talks to acquire a major robotics startup for $2B, sources say. Deal could close by end of Q2.",
		imageUrl:
			"https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=640&h=360&fit=crop",
		postType: "image",
		quotedHandle: "",
		quotedContent: "",
		likes: 11000,
		retweets: 5400,
		replies: 1800,
		views: 4200000,
		timeAgo: "7h",
		isVerified: true,
	},
];
