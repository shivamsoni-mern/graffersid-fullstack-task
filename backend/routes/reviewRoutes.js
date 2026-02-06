import express from 'express';
import { Review } from '../models/Review.js';
import { Company } from '../models/Company.js';

const router = express.Router();

// Add Review
router.post('/reviews', async (req, res) => {
  try {
    const { companyId, fullName, subject, reviewText, rating } = req.body;

    if (!companyId || !fullName || !subject || !reviewText || !rating) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Verify company exists
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const review = new Review({
      companyId,
      fullName,
      subject,
      reviewText,
      rating,
    });

    await review.save();

    // Update company's average rating and review count
    const allReviews = await Review.find({ companyId });
    const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = (totalRating / allReviews.length).toFixed(1);

    await Company.findByIdAndUpdate(companyId, {
      averageRating: parseFloat(averageRating),
      totalReviews: allReviews.length,
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reviews for a company
router.get('/reviews/company/:companyId', async (req, res) => {
  try {
    const { sortBy } = req.query;
    let query = Review.find({ companyId: req.params.companyId });

    if (sortBy === 'rating') {
      query = query.sort({ rating: -1 });
    } else if (sortBy === 'date') {
      query = query.sort({ createdAt: -1 });
    } else if (sortBy === 'relevance') {
      query = query.sort({ likes: -1, createdAt: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const reviews = await query.exec();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Like a review
router.put('/reviews/:id/like', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Share a review
router.put('/reviews/:id/share', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { shares: 1 } },
      { new: true }
    );
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
