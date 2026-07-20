import { useState } from "react";

interface UsePaginationOptions {
	initialPage?: number;
	initialPageSize?: number;
}

export function usePagination({ initialPage = 1, initialPageSize = 10 }: UsePaginationOptions = {}) {
	const [page, setPage] = useState<number>(initialPage);
	const [pageSize, setPageSize] = useState<number>(initialPageSize);

	const handlePageChange = (newPage: number, totalPages = Infinity) => {
		if (newPage < 1 || newPage > totalPages) return;
		setPage(newPage);
	};

	const handlePageSizeChange = (newPageSize: number) => {
		setPageSize(newPageSize);
		setPage(1);
	};

	const calculateTotalPages = (totalItems: number) => {
		return Math.ceil(totalItems / pageSize);
	};

	const resetPage = () => setPage(1);

	return {
		page,
		pageSize,
		handlePageChange,
		handlePageSizeChange,
		calculateTotalPages,
		resetPage,
	};
}
