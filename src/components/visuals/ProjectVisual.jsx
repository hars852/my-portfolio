/**
 * Bespoke interactive product exhibition visuals for each portfolio project.
 * Renders rich, crisp UI compositions with zero external broken-image risk.
 */
export default function ProjectVisual({ project, variant = 'card' }) {
  const { previewType, name, accent } = project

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
        {previewType === 'ecommerce' && (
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

        {previewType === 'streaming' && (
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

        {previewType === 'restaurant' && (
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

        {previewType === 'dating' && (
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

        {previewType === 'books' && (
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
