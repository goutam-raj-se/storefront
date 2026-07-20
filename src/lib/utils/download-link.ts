export interface DownloadLink {
	url: string;
	fileName: string;
}

export function openDownloadLink(link: DownloadLink): void {
	const anchor = document.createElement("a");
	anchor.href = link.url;
	anchor.download = link.fileName;
	anchor.click();
}
