export interface LinkedInPostData {
	authorName: string;
	authorHeadline: string;
	authorAvatarUrl: string;
	content: string;
	imageUrl: string;
	/** e.g. "Article", "Photo", empty for text-only */
	postType: "text" | "image" | "article";
	articleTitle: string;
	articleSource: string;
}

export type LinkedInDevice = "mobile" | "desktop";

export interface LinkedInPreviewProps {
	post: LinkedInPostData;
	darkMode: boolean;
	device: LinkedInDevice;
	shuffleKey: number;
}
