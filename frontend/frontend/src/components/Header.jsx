import { useState } from 'react';
import { Search } from 'lucide-react';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span>⭐</span>
          <span>Review&RATE</span>
        </div>
        <div className="search-wrapper">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={20} className="search-icon" />
          </div>
        </div>
        <div className="auth-buttons">
          <button className="signup-btn">SignUp</button>
          <button className="login-btn">Login</button>
        </div>
      </div>
    </header>
  );
}
