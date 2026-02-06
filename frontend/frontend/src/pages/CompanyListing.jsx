import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CompanyCard from '../components/CompanyCard';
import AddCompanyModal from '../components/AddCompanyModal';
import AddReviewModal from '../components/AddReviewModal';

const API_BASE = 'http://localhost:5000/api';

export default function CompanyListing() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showAddCompanyModal, setShowAddCompanyModal] = useState(false);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch cities on component mount
  useEffect(() => {
    fetchCities();
    fetchCompanies();
  }, []);

  // Fetch companies when filters change
  useEffect(() => {
    fetchCompanies();
  }, [selectedCity, sortBy]);

  const fetchCities = async () => {
    try {
      console.log(' Fetching cities...');
      const response = await axios.get(`${API_BASE}/cities/all`);
      console.log(' Cities received:', response.data);
      setCities(response.data);
    } catch (error) {
      console.error(' Error fetching cities:', error);
    }
  };

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCity) params.append('city', selectedCity);
      if (sortBy) params.append('sortBy', sortBy);

      console.log(` Fetching companies from ${API_BASE}/companies?${params}`);
      const response = await axios.get(`${API_BASE}/companies?${params}`);
      console.log(' Companies received:', response.data);
      setCompanies(response.data);
    } catch (error) {
      console.error(' Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCompany = async (formData) => {
    try {
      console.log(' Submitting company:', formData);
      const response = await axios.post(`${API_BASE}/companies`, formData);
      console.log(' Company added:', response.data);
      setShowAddCompanyModal(false);
      fetchCompanies();
      fetchCities();
    } catch (error) {
      console.error(' Error adding company:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Error adding company';
      alert(`Error: ${errorMsg}`);
    }
  };

  const handleAddReview = async (formData) => {
    try {
      await axios.post(`${API_BASE}/reviews`, {
        ...formData,
        rating: parseInt(formData.rating),
      });
      setShowAddReviewModal(false);
      fetchCompanies();
    } catch (error) {
      console.error('Error adding review:', error);
      alert('Error adding review');
    }
  };

  const handleViewDetails = (companyId) => {
    navigate(`/company/${companyId}`);
  };

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="main-container">
      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-group">
          <label className="filter-label">Select City</label>
          <select
            className="city-input"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowAddCompanyModal(true)}
          style={{ marginLeft: 'auto' }}
        >
          + Add Company
        </button>

        <div className="filter-group">
          <label className="filter-label">Sort:</label>
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="rating">Rating</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Company List */}
      <div className="company-list">
        {loading ? (
          <div className="empty-state">
            <div className="empty-state-text">Loading companies...</div>
          </div>
        ) : filteredCompanies.length > 0 ? (
          filteredCompanies.map((company) => (
            <CompanyCard
              key={company._id}
              company={company}
              onAddReview={(companyId) => {
                setSelectedCompanyId(companyId);
                setShowAddReviewModal(true);
              }}
              onViewDetails={handleViewDetails}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-state-text">No companies found</div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddCompanyModal
        isOpen={showAddCompanyModal}
        onClose={() => setShowAddCompanyModal(false)}
        onSubmit={handleAddCompany}
      />

      <AddReviewModal
        isOpen={showAddReviewModal}
        onClose={() => setShowAddReviewModal(false)}
        onSubmit={handleAddReview}
        companyId={selectedCompanyId}
      />
    </div>
  );
}
