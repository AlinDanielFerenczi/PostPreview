export interface XPostData {
	displayName: string;
	handle: string;
	avatarUrl: string;
	content: string;
	imageUrl: string;
	/** "text" | "image" | "quote" */
	postType: "text" | "image" | "quote";
	quotedHandle: string;
	quotedContent: string;
}

export type XDevice = "mobile" | "desktop";

export interface XPreviewProps {
	post: XPostData;
	darkMode: boolean;
	device: XDevice;
	shuffleKey: number;
}
