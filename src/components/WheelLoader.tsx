export default function WheelLoader() {
  return (
    <div className="wheel-loading" role="status">
      <div className="brand-wheel">
        <div className="brand-wheel-tire">
          <div className="brand-wheel-rim">
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} className="brand-wheel-spoke" />
            ))}
          </div>
        </div>
        <div className="brand-wheel-cap" />
      </div>
      <p>Đang tải...</p>
    </div>
  )
}