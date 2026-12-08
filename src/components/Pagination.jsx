export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const windowSize = 3;
  const end = Math.min(totalPages, Math.max(currentPage + 1, windowSize));
  const start = Math.max(1, end - windowSize + 1);
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  return (
    <div className="flex border border-[#BDBDBD] rounded-md overflow-hidden font-montserrat font-bold text-sm leading-6 tracking-[0.2px] divide-x divide-[#E8E8E8]">
      <button
        onClick={() => onPageChange(1)}
        disabled={isFirst}
        className={`px-6 py-6 ${isFirst ? "bg-[#F3F3F3] text-[#BDBDBD] cursor-not-allowed" : "text-[#23A6F0]"}`}
      >
        First
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-5 py-6 ${page === currentPage ? "bg-[#23A6F0] text-white" : "text-[#23A6F0]"}`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLast}
        className={`px-6 py-6 ${isLast ? "bg-[#F3F3F3] text-[#BDBDBD] cursor-not-allowed" : "text-[#23A6F0]"}`}
      >
        Next
      </button>
    </div>
  );
}