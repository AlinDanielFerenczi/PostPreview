export interface InstagramPostData {
	username: string;
	avatarUrl: string;
	imageUrl: string;
	caption: string;
	/** For reels */
	reelThumbnailUrl: string;
	reelDuration: string;
}

export type InstagramDevice = "mobile" | "desktop";
export type InstagramTab = "feed" | "reels" | "search";

/**
 * Pre-defined color palettes for the surrounding grid posts.
 * Each palette is a set of HSL-based colors that define a visual aesthetic.
 */
export interface ColorTheme {
	name: string;
	colors: string[]; // array of CSS color strings
}

export interface InstagramProfileData {
	displayName: string;
	bio: string;
	website: string;
	postsCount: number;
	followersCount: number;
	followingCount: number;
	isVerified: boolean;
	storyHighlights: string[];
}

export interface InstagramPreviewProps {
	post: InstagramPostData;
	darkMode: boolean;
	device: InstagramDevice;
	shuffleKey: number;
	colorTheme: ColorTheme;
}

export interface InstagramProfilePreviewProps extends InstagramPreviewProps {
	profile: InstagramProfileData;
}
