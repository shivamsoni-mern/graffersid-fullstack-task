import { Star, MapPin, Calendar } from 'lucide-react';

export default function CompanyCard({ company, onAddReview, onViewDetails }) {
  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`star ${i < Math.round(rating) ? '' : 'empty'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="company-card">
      <img src={company.logo} alt={company.name} className="company-logo" />
      <div className="company-info">
        <h3 className="company-name">{company.name}</h3>
        <div className="company-location">
          <MapPin size={16} />
          <span>{company.location}</span>
        </div>
        <div className="company-details">
          <div className="detail-item">
            <Calendar size={14} />
            <span>Founded on {new Date(company.foundedOn).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      <div className="rating-section">
        <div>
          {renderStars(company.averageRating)}
          <div style={{ marginTop: '0.5rem' }}>
            <span className="rating-text">{company.averageRating.toFixed(1)}</span>
            <span className="review-count">({company.totalReviews} Reviews)</span>
          </div>
        </div>
      </div>
      <div className="action-buttons">
        <button className="btn btn-small btn-secondary" onClick={() => onAddReview(company._id)}>
          + Add Review
        </button>
        <button className="btn btn-small btn-detail" onClick={() => onViewDetails(company._id)}>
          Detail Review
        </button>
      </div>
    </div>
  );
}
