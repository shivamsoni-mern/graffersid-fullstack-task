import { X } from 'lucide-react';
import { useState } from 'react';

export default function AddReviewModal({ isOpen, onClose, onSubmit, companyId }) {
  const [formData, setFormData] = useState({
    fullName: '',
    subject: '',
    reviewText: '',
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({
      ...prev,
      rating,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      alert('Please select a rating');
      return;
    }
    onSubmit({
      ...formData,
      companyId,
    });
    setFormData({
      fullName: '',
      subject: '',
      reviewText: '',
      rating: 0,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        <h2 className="modal-title">Add Review</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Subject *</label>
            <input
              type="text"
              name="subject"
              className="form-control"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Enter review subject"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Review Text *</label>
            <textarea
              name="reviewText"
              className="form-control"
              value={formData.reviewText}
              onChange={handleChange}
              required
              placeholder="Write your review"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rating *</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${formData.rating >= star ? 'selected' : ''}`}
                  onClick={() => handleRatingChange(star)}
                  style={{ cursor: 'pointer' }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
