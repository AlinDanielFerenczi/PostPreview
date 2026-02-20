export interface PostData {
	title: string;
	description: string;
	thumbnailUrl: string;
	channelName: string;
	channelAvatarUrl: string;
	duration: string;
}

export type DeviceMode = "mobile" | "desktop" | "tv";
export type PreviewTab = "channel" | "search" | "recommended";

export interface PreviewProps {
	post: PostData;
	darkMode: boolean;
	device: DeviceMode;
	shuffleKey: number;
}
