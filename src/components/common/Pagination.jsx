import '../../styles/components/Common.css';

export default function Pagination({
  page,
  pageCount,
  onPageChange
}) {
  if (pageCount < 2) return null;
  return <nav className="pagination"
    aria-label="Pagination">
    <button disabled={page <= 1}
      onClick={() => onPageChange(page - 1)}>
      Previous
    </button>
    <span>
      Page
      {page}
      {' '}
      of
      {pageCount}
    </span>
    <button disabled={page >= pageCount}
      onClick={() => onPageChange(page + 1)}>
      Next
    </button>
  </nav>;
}

