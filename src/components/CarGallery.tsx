import { useState, useRef } from 'react'
import type { Product } from '../data/products'

export default function CarGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)

  const photos = [
    { title: 'Ngoại thất', image: product.image },
    { title: 'Góc sau', image: product.photos?.rear },
    { title: 'Nội thất', image: product.photos?.interior }
  ].filter(photo => photo.image)

  function step(direction: number) {
    setIndex(i => (i + direction + photos.length) % photos.length)
  }

  return (
    <figure className="vehicle-gallery">
      <div className={`vehicle-gallery-grid ${photos.length > 1 ? 'has-previews' : ''}`}>

        <button className="gallery-display"
          onClick={() => dialog.current?.showModal()}
          aria-label="Phóng to ảnh">
          <img key={index} src={photos[index].image}
            alt={photos[index].title} />
          <span className="gallery-zoom">
            <span className="fullscreen-glyph"><i /><i /><i /><i /></span>
          </span>
        </button>

        {photos.length > 1 && (
          <div className="vehicle-gallery-previews">
            {photos.map((photo, i) => i !== index && (
              <button className="vehicle-gallery-preview"
                key={photo.title} onClick={() => setIndex(i)}>
                <img src={photo.image} alt={photo.title} />
                <span>{photo.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <figcaption className="vehicle-gallery-caption">
        <span className="photo-note">Ảnh minh họa theo mẫu xe</span>
        <button className="button button-link"
          onClick={() => dialog.current?.showModal()}>
          Bộ ảnh ({photos.length})
        </button>
      </figcaption>

      <dialog className="dd-gallery-dialog" ref={dialog}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}>
        <header className="dialog-heading">
          <h2>{product.name}</h2>
          <button className="button icon-button"
            onClick={() => dialog.current?.close()}>×</button>
        </header>

        <div className="dd-gallery-dialog-body">
          <img className="lightbox-image" src={photos[index].image}
            alt={photos[index].title} />

          <div className="gallery-steps">
            <button className="button button-outline"
              onClick={() => step(-1)}>‹</button>
            <span>{photos[index].title}</span>
            <button className="button button-outline"
              onClick={() => step(1)}>›</button>
          </div>
        </div>
      </dialog>
    </figure>
  )
}