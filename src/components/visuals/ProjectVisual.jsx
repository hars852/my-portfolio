import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Bespoke interactive product exhibition visuals for each portfolio project.
 * Renders real project screenshots when available, with a gallery switcher in stage/modal views.
 */
export default function ProjectVisual({ project, variant = 'card' }) {
  const { previewType, name, accent, images } = project
  const [imgIndex, setImgIndex] = useState(0)

  useEffect(() => {
    setImgIndex(0)
  }, [project.id])

  const hasImages = Array.isArray(images) && images.length > 0
  const showGalleryControls = hasImages && images.length > 1 && variant !== 'card'

  const stepImage = (e, dir) => {
    e.stopPropagation()
    setImgIndex((prev) => (prev + dir + images.length) % images.length)
  }

  return (
    <div
      className={`pv-stage pv-stage-${variant}`}
      style={{ '--pv-accent': accent, background: project.gradient }}
    >
      <div className="pv-ambient-blob" aria-hidden="true" />
      <div className="pv-chrome">
        <div className="pv-chrome-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="pv-chrome-url">{name.toLowerCase().replace(/\s+/g, '-')}.app</div>
        <div className="pv-chrome-badge">{project.status}</div>
      </div>

      <div className="pv-viewport">
        {hasImages && (
          <div className="pv-gallery">
            <img
              src={images[imgIndex]}
              alt={`${name} screenshot ${imgIndex + 1}`}
              className="pv-gallery-img"
              loading="lazy"
            />
            {showGalleryControls && (
              <>
                <button
                  type="button"
                  className="pv-gallery-nav pv-gallery-prev"
                  onClick={(e) => stepImage(e, -1)}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="pv-gallery-nav pv-gallery-next"
                  onClick={(e) => stepImage(e, 1)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={16} />
                </button>
                <div className="pv-gallery-counter">
                  {imgIndex + 1} / {images.length}
                </div>
              </>
            )}
          </div>
        )}

        {!hasImages && previewType === 'ecommerce' && (
          <div className="pv-ui pv-ui-ecommerce">
            <div className="pv-ui-sidebar">
              <div className="pv-pill pv-pill-active">Catalog</div>
              <div className="pv-pill">Orders</div>
              <div className="pv-pill">Invoices</div>
              <div className="pv-pill">Razorpay</div>
            </div>
            <div className="pv-ui-main">
              <div className="pv-metric-row">
                <div className="pv-mini-card">
                  <span>Checkout</span>
                  <strong>99.4%</strong>
                </div>
                <div className="pv-mini-card">
                  <span>Invoice PDF</span>
                  <strong>Auto</strong>
                </div>
              </div>
              <div className="pv-product-grid">
                <div className="pv-product-tile">
                  <div className="pv-tile-thumb" />
                  <div className="pv-line w-70" />
                  <div className="pv-line w-40 accent" />
                </div>
                <div className="pv-product-tile">
                  <div className="pv-tile-thumb" />
                  <div className="pv-line w-80" />
                  <div className="pv-line w-50 accent" />
                </div>
              </div>
            </div>
          </div>
        )}

        {!hasImages && previewType === 'streaming' && (
          <div className="pv-ui pv-ui-streaming">
            <div className="pv-stream-hero">
              <span className="pv-stream-tag">ORIGINAL SERIES</span>
              <div className="pv-stream-title">CINIMER</div>
              <div className="pv-stream-actions">
                <span className="pv-btn-solid">▶ Play</span>
                <span className="pv-btn-ghost">+ My List</span>
              </div>
            </div>
            <div className="pv-stream-row">
              <div className="pv-poster" />
              <div className="pv-poster" />
              <div className="pv-poster" />
              <div className="pv-poster" />
            </div>
          </div>
        )}

        {!hasImages && previewType === 'restaurant' && (
          <div className="pv-ui pv-ui-restaurant">
            <div className="pv-food-header">
              <span>Chef&apos;s Menu</span>
              <span className="pv-cart-pill">Cart · 3</span>
            </div>
            <div className="pv-food-list">
              <div className="pv-food-item">
                <div className="pv-dish-dot" />
                <div className="pv-dish-lines">
                  <div className="pv-line w-70" />
                  <div className="pv-line w-40 accent" />
                </div>
                <span className="pv-add-btn">+</span>
              </div>
              <div className="pv-food-item">
                <div className="pv-dish-dot" />
                <div className="pv-dish-lines">
                  <div className="pv-line w-80" />
                  <div className="pv-line w-50 accent" />
                </div>
                <span className="pv-add-btn">+</span>
              </div>
            </div>
          </div>
        )}

        {!hasImages && previewType === 'dating' && (
          <div className="pv-ui pv-ui-dating">
            <div className="pv-dating-steps">
              <span className="active" />
              <span className="active" />
              <span />
            </div>
            <div className="pv-dating-card">
              <div className="pv-dating-avatar" />
              <div className="pv-line w-60" />
              <div className="pv-line w-40 accent" />
              <div className="pv-dating-actions">
                <span className="pv-circle-btn">✕</span>
                <span className="pv-circle-btn heart">♥</span>
              </div>
            </div>
          </div>
        )}

        {!hasImages && previewType === 'books' && (
          <div className="pv-ui pv-ui-books">
            <div className="pv-search-bar">Search titles, authors, ISBN...</div>
            <div className="pv-book-shelf">
              <div className="pv-book-spine b1" />
              <div className="pv-book-spine b2" />
              <div className="pv-book-spine b3" />
              <div className="pv-book-spine b4" />
            </div>
          </div>
        )}

        {previewType === 'business' && (
          <div className="pv-ui pv-ui-business">
            <div className="pv-seo-score">
              <div className="pv-score-ring">98</div>
              <div>
                <div className="pv-line w-80" />
                <div className="pv-line w-50 accent" />
              </div>
            </div>
            <div className="pv-seo-bars">
              <span style={{ height: '45%' }} />
              <span style={{ height: '72%' }} />
              <span style={{ height: '60%' }} />
              <span style={{ height: '92%' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
