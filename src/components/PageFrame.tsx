import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'

type Props = {
  title: string
  children: ReactNode
  backTo?: string
  type?: 'catalog' | 'vehicle' | 'cart' | 'about'
  category?: string
}

export default function PageFrame({
  title, children, backTo = '/', type = 'catalog', category
}: Props) {
  const navigate = useNavigate()
  const [closing, setClosing] = useState(false)

  function close() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate(backTo)
    } else {
      setClosing(true)
    }
  }

  return (
    <div className="scene" data-page={type}>
      <div className={`page-stage animate-entrance ${closing ? 'is-closing' : ''}`}>
        <div className="page-panel-frame">
          <button className="button icon-button dialog-close panel-close"
            onClick={close} disabled={closing} aria-label="Đóng trang">
            ×
          </button>

          <section className="page-panel" onAnimationEnd={e => {
            if (closing && e.target === e.currentTarget &&
                e.animationName === 'panel-fold') navigate(backTo)
          }}>
            <header className="panel-toolbar">
              <nav className="breadcrumbs">
                <Link to={type === "about" ? "/" : "/products"}>{type === "about" ? "Đường Đua" : "Kho xe"}</Link>
                <span>/</span>

                {category && <>
                  <Link to={`/category/${encodeURIComponent(category)}`}>
                    {category}
                  </Link>
                  <span>/</span>
                </>}

                <span>{title}</span>
              </nav>
            </header>

            <div className="panel-body">{children}</div>
          </section>
        </div>
      </div>
    </div>
  )
}