"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface FileUploadMessages {
	invalidType: string;
	tooLarge: string;
	failed: string;
}

interface UseFileUploadOptions {
	upload: (file: File) => Promise<string>;
	maxBytes: number;
	accept: string;
	messages: FileUploadMessages;
	withPreview?: boolean;
	/** Runs after validation, before preview/upload — e.g. to normalize an image. */
	transform?: (file: File) => Promise<File>;
	onUploaded?: (url: string, file: File) => void;
}

interface UseFileUploadResult {
	preview: string | null;
	isUploading: boolean;
	error: string | null;
	handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
	reset: () => void;
	clearError: () => void;
}

export function useFileUpload({
	upload,
	maxBytes,
	accept,
	messages,
	withPreview = false,
	transform,
	onUploaded,
}: UseFileUploadOptions): UseFileUploadResult {
	const previewUrlRef = useRef<string | null>(null);
	const [preview, setPreview] = useState<string | null>(null);
	const [isUploading, setIsUploading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const revokePreview = useCallback(() => {
		if (previewUrlRef.current) {
			URL.revokeObjectURL(previewUrlRef.current);
			previewUrlRef.current = null;
		}
	}, []);

	// Free any pending preview URL when the consumer unmounts.
	useEffect(() => revokePreview, [revokePreview]);

	const clearError = useCallback(() => setError(null), []);

	const reset = useCallback(() => {
		revokePreview();
		setPreview(null);
		setError(null);
	}, [revokePreview]);

	const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;

		setError(null);
		if (!file.type.startsWith(accept)) {
			setError(messages.invalidType);
			return;
		}
		if (file.size > maxBytes) {
			setError(messages.tooLarge);
			return;
		}

		setIsUploading(true);
		try {
			const uploadFile = transform ? await transform(file) : file;

			if (withPreview) {
				revokePreview();
				const localPreview = URL.createObjectURL(uploadFile);
				previewUrlRef.current = localPreview;
				setPreview(localPreview);
			}

			const url = await upload(uploadFile);
			onUploaded?.(url, uploadFile);
		} catch {
			if (withPreview) {
				revokePreview();
				setPreview(null);
			}
			setError(messages.failed);
		} finally {
			setIsUploading(false);
		}
	};

	return { preview, isUploading, error, handleFileChange, reset, clearError };
}
