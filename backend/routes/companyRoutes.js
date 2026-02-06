import express from 'express';
import { Company } from '../models/Company.js';
import { Review } from '../models/Review.js';

const router = express.Router();

// Add Company
router.post('/companies', async (req, res) => {
  try {
    console.log('📝 Received add company request:', req.body);
    const { name, description, location, city, foundedOn } = req.body;

    if (!name || !location || !city || !foundedOn) {
      console.warn('⚠️ Missing required fields');
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const company = new Company({
      name,
      description,
      location,
      city,
      foundedOn: new Date(foundedOn),
    });

    await company.save();
    console.log('✅ Company saved successfully:', company);
    res.status(201).json(company);
  } catch (error) {
    console.error(' Error saving company:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Company already exists' });
    }
    res.status(500).json({ message: error.message });
  }
});

// Get all companies with search and filter
router.get('/companies', async (req, res) => {
  try {
    console.log('🔍 Fetching companies with query:', req.query);
    const { search, city, sortBy } = req.query;
    let filter = {};

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    if (city) {
      filter.city = city;
    }

    let query = Company.find(filter);

    if (sortBy === 'name') {
      query = query.sort({ name: 1 });
    } else if (sortBy === 'rating') {
      query = query.sort({ averageRating: -1 });
    } else if (sortBy === 'newest') {
      query = query.sort({ createdAt: -1 });
    } else {
      query = query.sort({ name: 1 });
    }

    const companies = await query.exec();
    console.log(`✅ Found ${companies.length} companies`);
    res.json(companies);
  } catch (error) {
    console.error('❌ Error fetching companies:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get company by ID
router.get('/companies/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all unique cities
router.get('/cities/all', async (req, res) => {
  try {
    const cities = await Company.distinct('city');
    res.json(cities.sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
