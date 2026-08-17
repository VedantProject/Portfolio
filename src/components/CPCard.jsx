function CPCard({ platform, shortName, profile, rating, href }) {
  return (
    <article className="cp-card">
      <div className="cp-badge" aria-label={`${platform} badge`}>
        {shortName}
      </div>

      <h3 className="cp-platform">{platform}</h3>

      <div className="cp-meta">
        <div className="cp-row">
          <span className="cp-label">Handle</span>
          <span className="cp-value">{profile}</span>
        </div>
        <div className="cp-row">
          <span className="cp-label">Rating</span>
          <span className="cp-value">{rating}</span>
        </div>    
      </div>

      <a href={href} target="_blank" rel="noreferrer" className="cp-link">
        Open profile
      </a>
    </article>
  );
}

export default CPCard;
