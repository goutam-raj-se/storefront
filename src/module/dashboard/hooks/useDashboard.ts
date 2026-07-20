import { apiClient } from "@/lib/api";
import { patientKeys } from "@/lib/constants/query-keys";
import type { IUser } from "@/types";
import type { ApiResponse } from "@/types/api-response";
import { useQuery } from "@tanstack/react-query";

const API_USER_URL = "/user";

export const useDashboardAPI = () => {
	const useCurrentUserQuery = () =>
		useQuery({
			queryKey: patientKeys.me,
			queryFn: async () => {
				const response = await apiClient.get<ApiResponse<IUser>>(`${API_USER_URL}/me`);
				return response.data.data;
			},
		});

	return {
		useCurrentUserQuery,
	};
};
