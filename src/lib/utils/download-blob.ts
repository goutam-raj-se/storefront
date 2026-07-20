/**
 * Triggers a client-side "save file" for a Blob (e.g. a CSV downloaded from the API).
 */
export function downloadBlob(blob: Blob, fileName: string): void {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = fileName;
	link.style.visibility = "hidden";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}

/**
 * Extracts the file name from a `Content-Disposition: attachment; filename="..."` header.
 * Returns undefined when the header is missing or has no filename (e.g. not exposed over CORS).
 */
export function getFileNameFromContentDisposition(header: string | undefined): string | undefined {
	if (!header) return undefined;
	const match = /filename="?([^";]+)"?/i.exec(header);
	return match?.[1];
}
