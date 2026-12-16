export default function Pagination({ page, totalPages, onChange }: {
  page: number; totalPages: number; onChange: (page: number) => void
}) {
  if (totalPages <= 1) return null
  return <div className="lab-pagination">
    <button className="button button-outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>← Trước</button>
    <span>Trang {page}/{totalPages}</span>
    <button className="button button-outline" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Sau →</button>
  </div>
}
