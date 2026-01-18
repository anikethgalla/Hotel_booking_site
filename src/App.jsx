import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from './store'; 
import hotelsData from './data/hotels.json'; 

// Import Pages (Assumed existing)
import HotelDetails from './pages/HotelDetails';
import Profile from './pages/Profile';

// --- PAGE: LOGIN ---
function Login() {
  const login = useStore((state) => state.login);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email); 
    navigate('/'); 
  };

  return (
    <div className="login-container">
      <h2>Welcome Back</h2>
      <form onSubmit={handleLogin}>
        <input className="login-input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className="login-input" type="password" placeholder="Password" required />
        <button className="book-btn" style={{width: '100%'}}>Sign In</button>
      </form>
      <p style={{marginTop:'10px'}}>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}

// --- PAGE: REGISTER ---
function Register() {
  const login = useStore((state) => state.login);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleRegister = (e) => {
    e.preventDefault();
    login(formData.email, formData.name); 
    navigate('/'); 
  };

  return (
    <div className="login-container">
      <h2>Create Account</h2>
      <form onSubmit={handleRegister}>
        <input className="login-input" type="text" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input className="login-input" type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input className="login-input" type="password" placeholder="Password" required />
        <button className="book-btn" style={{width: '100%'}}>Sign Up</button>
      </form>
    </div>
  );
}

// --- PAGE: HOME (Advanced) ---
function Home() {
  // Search States
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' }); 
  
  // Filter States
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0); 
  const [sortBy, setSortBy] = useState('recommended');
  
  // UI States
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Logic
  const filteredHotels = hotelsData
    .filter(h => h.city.toLowerCase().includes(search.toLowerCase()))
    .filter(h => h.price >= minPrice && h.price <= maxPrice)
    .filter(h => h.rating >= minRating)
    .sort((a, b) => {
      if (sortBy === 'priceLow') return a.price - b.price;
      if (sortBy === 'priceHigh') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div>
      <div className="hero">
        <h1>Find your next stay</h1>
        {/* Search Bar with Dates */}
        <div className="search-box">
          <input type="text" placeholder="Where are you going?" value={search} onChange={(e) => setSearch(e.target.value)}/>
          <input type="date" value={dateRange.start} onChange={e => setDateRange({...dateRange, start: e.target.value})} title="Check-in"/>
          <input type="date" value={dateRange.end} onChange={e => setDateRange({...dateRange, end: e.target.value})} title="Check-out"/>
          <button className="search-btn">Search</button>
        </div>
      </div>

      <div className="container" style={{display: 'flex', gap: '30px', flexDirection: 'row'}}>
        {/* SIDEBAR FILTERS */}
        <aside style={{width: '250px', flexShrink: 0, background: 'white', padding: '20px', height: 'fit-content', borderRadius: '8px'}}>
          <h3>Filters</h3>
          
          <div style={{marginBottom: '20px'}}>
            <label style={{display:'block', marginBottom:'5px'}}>Max Price: ${maxPrice}</label>
            <input type="range" min="0" max="1000" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} style={{width: '100%'}} />
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display:'block', marginBottom:'5px'}}>Min Rating: {minRating}+ Stars</label>
            <select style={{width: '100%', padding: '8px'}} value={minRating} onChange={e => setMinRating(Number(e.target.value))}>
              <option value="0">Any</option>
              <option value="3">3+ Stars</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
            </select>
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display:'block', marginBottom:'5px'}}>Sort By</label>
            <select style={{width: '100%', padding: '8px'}} value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        {/* HOTEL LIST */}
        <div style={{flex: 1}}>
          {/* Layout Toggle Buttons */}
          <div style={{marginBottom: '15px', display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
            <button onClick={() => setViewMode('grid')} style={{padding: '5px 10px', background: viewMode==='grid' ? '#003580' : '#ddd', color: viewMode==='grid'?'white':'black', border:'none', borderRadius:'4px', cursor:'pointer'}}>Grid View</button>
            <button onClick={() => setViewMode('list')} style={{padding: '5px 10px', background: viewMode==='list' ? '#003580' : '#ddd', color: viewMode==='list'?'white':'black', border:'none', borderRadius:'4px', cursor:'pointer'}}>List View</button>
          </div>

          <div style={{
            display: viewMode === 'grid' ? 'grid' : 'flex',
            gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : 'none',
            flexDirection: 'column',
            gap: '20px'
          }}>
            {filteredHotels.map(hotel => (
               <div key={hotel.id} className="hotel-card" style={{display: 'flex', flexDirection: viewMode === 'grid' ? 'column' : 'row'}}>
                 <img src={hotel.image} alt={hotel.name} className="hotel-img" style={{width: viewMode === 'grid' ? '100%' : '250px', height: '200px', objectFit: 'cover'}} />
                 <div className="hotel-info" style={{flex: 1}}>
                   <div>
                     <div style={{display:'flex', justifyContent:'space-between'}}>
                       <h3>{hotel.name}</h3>
                       <span style={{background:'#003580', color:'white', padding:'5px', borderRadius:'4px', fontSize:'12px'}}>{hotel.rating} Excellent</span>
                     </div>
                     <p style={{color:'#666', fontSize:'14px'}}>{hotel.city} • {hotel.reviews} reviews</p>
                   </div>
                   <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginTop: viewMode === 'grid' ? '20px' : '0'}}>
                     <div><div className="price-tag">${hotel.price}</div></div>
                     <Link to={`/hotel/${hotel.id}`}><button className="book-btn">See Availability</button></Link>
                   </div>
                 </div>
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- NAVBAR ---
function Navbar() {
  const { user, logout } = useStore();
  return (
    <nav className="navbar">
      <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold'}}>BookingApp</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/profile">My Bookings</Link>
            <span style={{marginLeft: '15px'}}>Hi, {user.name}</span>
            <button onClick={logout} className="btn-logout">Logout</button>
          </>
        ) : (
          <><Link to="/register">Register</Link><Link to="/login" style={{marginLeft: '15px'}}>Sign In</Link></>
        )}
      </div>
    </nav>
  );
}

// --- APP ROOT ---
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;