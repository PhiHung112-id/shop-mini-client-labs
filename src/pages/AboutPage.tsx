import { Link } from 'react-router'
import PageFrame from '../components/PageFrame'

export default function AboutPage() {
  return (
    <PageFrame title="Về chúng tôi" type="about">
      <div className="showroom-content">
        <header className="page-heading">
          <div>
            <h1>Về chúng tôi</h1>
            <p>Đường Đua – Showroom xe đã qua sử dụng.</p>
          </div>
          <span className="showroom-note">Thông tin demo</span>
        </header>

        <div className="showroom-feature about-intro">
          <img className="showroom-image"
            src="/images/backgrounds/showroom-lineup.jpg"
            alt="Showroom Đường Đua" />

          <div className="showroom-copy">
            <h2>Khám phá những mẫu xe tại Đường Đua</h2>

            <p>
              Đường Đua giới thiệu các dòng sedan, SUV
              và xe hiệu năng cao từ nhiều hãng xe.
              Khách hàng có thể tìm kiếm, xem cấu hình,
              hình ảnh và giá minh họa của từng mẫu xe.
            </p>

            <p>
              Website được xây dựng phục vụ môn
              Công nghệ lập trình hiện đại.
            </p>

            <div className="showroom-actions">
              <Link className="button button-primary" to="/products">
                Khám phá kho xe
              </Link>
            </div>
          </div>
        </div>

        <div className="about-services">
          <section>
            <h2>Kho xe đa dạng</h2>
            <p>Khám phá các mẫu xe theo hãng và mức giá.</p>
          </section>

          <section>
            <h2>Thông tin xe</h2>
            <p>Xem hình ảnh, cấu hình và số lượng còn hàng.</p>
          </section>

          <section>
            <h2>Giỏ xe</h2>
            <p>Chọn xe và quản lý danh sách mua sắm demo.</p>
          </section>
        </div>
      </div>
    </PageFrame>
  )
}