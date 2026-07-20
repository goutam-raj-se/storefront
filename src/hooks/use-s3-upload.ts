"use client";

import { useMutation } from "@tanstack/react-query";

import { apiClient } from "@/lib/api";
import type { ApiResponse } from "@/types/api-response";

const PRESIGNED_URL = "/aws/presigned-url";

interface PresignedUrlResponse {
	url: string;
	keyFile: string;
	publicUrl: string;
}

export function useS3Upload() {
	return useMutation({
		mutationFn: async (file: File): Promise<string> => {
			const response = await apiClient.post<ApiResponse<PresignedUrlResponse>>(PRESIGNED_URL, {
				fileName: file.name,
				fileType: file.type,
			});
			const { url, publicUrl } = response.data.data;

			await fetch(url, {
				method: "PUT",
				headers: { "Content-Type": file.type || "application/octet-stream" },
				body: file,
			});

			return publicUrl;
		},
	});
}
