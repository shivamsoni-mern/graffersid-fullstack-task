import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import axios from 'axios';
import AddReviewModal from '../components/AddReviewModal';

const API_BASE = 'http://localhost:5000/api';

export default function CompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [sortBy, setSortBy] = useState('date');
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [likedReviews, setLikedReviews] = useState({});

  useEffect(() => {
    fetchCompany();
    fetchReviews();
  }, [id]);

  useEffect(() => {
    fetchReviews();
  }, [sortBy]);

  const fetchCompany = async () => {
    try {
      const response = await axios.get(`${API_BASE}/companies/${id}`);
      setCompany(response.data);
    } catch (error) {
      console.error('Error fetching company:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (sortBy) params.append('sortBy', sortBy);

      const response = await axios.get(`${API_BASE}/reviews/company/${id}?${params}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddReview = async (formData) => {
    try {
      await axios.post(`${API_BASE}/reviews`, {
        ...formData,
        rating: parseInt(formData.rating),
      });
      setShowAddReviewModal(false);
      fetchCompany();
      fetchReviews();
    } catch (error) {
      console.error('Error adding review:', error);
      alert('Error adding review');
    }
  };

  const handleLikeReview = async (reviewId) => {
    try {
      await axios.put(`${API_BASE}/reviews/${reviewId}/like`);
      setLikedReviews((prev) => ({
        ...prev,
        [reviewId]: true,
      }));
      fetchReviews();
    } catch (error) {
      console.error('Error liking review:', error);
    }
  };

  const handleShareReview = async (reviewId) => {
    try {
      await axios.put(`${API_BASE}/reviews/${reviewId}/share`);
      fetchReviews();
    } catch (error) {
      console.error('Error sharing review:', error);
    }
  };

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

  if (!company) {
    return (
      <div className="detail-page">
        <div className="empty-state">
          <div className="empty-state-text">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      {/* Back Button */}
      <button
        className="btn btn-secondary"
        onClick={() => navigate('/')}
        style={{ marginBottom: '2rem' }}
      >
        <ArrowLeft size={18} style={{ marginRight: '0.5rem', display: 'inline' }} />
        Back to Companies
      </button>

      {/* Company Header */}
      <div className="company-header">
        <img src={company.logo} alt={company.name} className="company-header-logo" />
        <div className="company-header-info">
          <h1>{company.name}</h1>
          <p>{company.description}</p>
          <div className="company-meta">
            <div className="meta-item">
              <div className="meta-label">Location</div>
              <div className="meta-value">{company.location}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">City</div>
              <div className="meta-value">{company.city}</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Founded On</div>
              <div className="meta-value">
                {new Date(company.foundedOn).toLocaleDateString()}
              </div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Average Rating</div>
              <div className="meta-value">{company.averageRating.toFixed(1)} / 5</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="reviews-header">
          <h2 className="section-title">Reviews ({company.totalReviews})</h2>
          <div className="review-controls">
            <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Latest</option>
              <option value="rating">Highest Rating</option>
              <option value="relevance">Most Relevant</option>
            </select>
            <button
              className="btn btn-primary btn-small"
              onClick={() => setShowAddReviewModal(true)}
            >
              + Add Review
            </button>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="empty-state-text">Loading reviews...</div>
          </div>
        ) : reviews.length > 0 ? (
          <div className="review-list">
            {reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <div>
                    <div className="review-author">{review.fullName}</div>
                    <div className="review-date">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <h4 className="review-subject">{review.subject}</h4>
                <p className="review-text">{review.reviewText}</p>
                <div className="review-footer">
                  <div className="review-rating">{renderStars(review.rating)}</div>
                  <div className="review-actions">
                    <button
                      className="action-button"
                      onClick={() => handleLikeReview(review._id)}
                    >
                      👍
                      <span className="action-count">{review.likes}</span>
                    </button>
                    <button
                      className="action-button"
                      onClick={() => handleShareReview(review._id)}
                    >
                      📤
                      <span className="action-count">{review.shares}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-text">No reviews yet. Be the first to review!</div>
          </div>
        )}
      </div>

      {/* Add Review Modal */}
      <AddReviewModal
        isOpen={showAddReviewModal}
        onClose={() => setShowAddReviewModal(false)}
        onSubmit={handleAddReview}
        companyId={id}
      />
    </div>
  );
}
