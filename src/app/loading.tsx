export default function HomeLoading() {
  return (
    <main className="loading-page" aria-busy="true" aria-label="Memuat katalog Nakama">
      <div className="loading-nav">
        <span className="skeleton skeleton-logo" />
        <span className="skeleton skeleton-nav" />
        <span className="skeleton skeleton-action" />
      </div>
      <section className="loading-hero">
        <div className="loading-hero-copy">
          <span className="skeleton skeleton-eyebrow" />
          <span className="skeleton skeleton-title" />
          <span className="skeleton skeleton-title skeleton-title-short" />
          <span className="skeleton skeleton-description" />
          <span className="skeleton skeleton-button" />
        </div>
        <span className="skeleton loading-hero-poster" />
      </section>
      <section className="loading-shelf">
        <span className="skeleton skeleton-heading" />
        <div className="loading-posters">
          {Array.from({ length: 6 }, (_, index) => <span className="skeleton loading-poster" key={index} />)}
        </div>
      </section>
      <section className="loading-shelf">
        <span className="skeleton skeleton-heading" />
        <div className="loading-posters">
          {Array.from({ length: 6 }, (_, index) => <span className="skeleton loading-poster" key={index} />)}
        </div>
      </section>
    </main>
  );
}
