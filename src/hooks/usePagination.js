import { useMemo, useState } from 'react';
export default function usePagination(items = [], pageSize = 10) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageItems = useMemo(() => items.slice((currentPage - 1) * pageSize, currentPage * pageSize), [items, currentPage, pageSize]);
  return {
    page: currentPage,
    pageCount,
    pageItems,
    setPage
  };
}

