import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../store';
import hotelsData from '../data/hotels.json';
import { MapPin, Star, Wifi, Coffee, Car, Shield } from 'lucide-react';

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addBooking } = useStore();
  
  // Find the specific hotel based on the URL ID
  const hotel = hotelsData.find(h => h.id === parseInt(id));

  // --- STATE ---
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [priceModifier, setPriceModifier] = useState(0); // Tracks extra cost for room upgrades

  if (!hotel) return <div style={{padding: '50px', textAlign: 'center'}}>Hotel not found</div>;

  // --- CALCULATIONS ---
  const getDaysDiff = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const nights = getDaysDiff();
  const baseRate = hotel.price + priceModifier; // Base price + Room upgrade
  const stayTotal = nights * baseRate;
  const cleaningFee = 40;
  const serviceFee = 25;
  const grandTotal = stayTotal > 0 ? stayTotal + cleaningFee + serviceFee : 0;

  // --- HANDLER ---
  const handleBooking = () => {
    if (!user) {
      alert("Please sign in to book a hotel.");
      navigate('/login');
      return;
    }
    if (grandTotal <= 0) {
      alert("Please select valid dates.");
      return;
    }

    // Save to Global Store
    addBooking(hotel, { 
      checkIn, 
      checkOut, 
      guests, 
      roomTypePrice: baseRate, // Save the specific rate booked
      total: grandTotal 
    });
    
    alert(`Booking Confirmed! Total: $${grandTotal}`);
    navigate('/profile');
  };

  return (
    <div className="container" style={{maxWidth: '1100px', marginTop: '30px'}}>
      {/* HEADER */}
      <div style={{marginBottom: '20px'}}>
        <h1 style={{fontSize: '32px', marginBottom: '10px'}}>{hotel.name}</h1>
        <div style={{display: 'flex', gap: '15px', color: '#666'}}>
          <span style={{display:'flex', alignItems:'center'}}><Star size={18} fill="orange" color="orange"/> {hotel.rating} ({hotel.reviews} reviews)</span>
          <span style={{display:'flex', alignItems:'center'}}><MapPin size={18}/> {hotel.city}</span>
        </div>
      </div>

      {/* IMAGES GRID */}
      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px', height: '400px', borderRadius: '15px', overflow: 'hidden', marginBottom: '40px'}}>
        <img src={hotel.image} alt="Main" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{display: 'grid', gap: '10px'}}>
          <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80" alt="Room" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          <img src="https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?auto=format&fit=crop&w=400&q=80" alt="Pool" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px'}}>
        
        {/* LEFT: DETAILS */}
        <div>
          <h2>About this place</h2>
          <p style={{lineHeight: '1.6', color: '#444'}}>{hotel.description}</p>
          
          <h3 style={{marginTop: '30px'}}>What this place offers</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px'}}>
            <div style={{display:'flex', gap:'10px'}}><Wifi /> Fast Wifi</div>
            <div style={{display:'flex', gap:'10px'}}><Car /> Free Parking</div>
            <div style={{display:'flex', gap:'10px'}}><Coffee /> Breakfast Included</div>
            <div style={{display:'flex', gap:'10px'}}><Shield /> 24/7 Security</div>
          </div>
        </div>

        {/* RIGHT: BOOKING CARD */}
        <div style={{border: '1px solid #ddd', padding: '24px', borderRadius: '12px', boxShadow: '0 6px 16px rgba(0,0,0,0.12)', height: 'fit-content'}}>
          
          {/* Header Price Display */}
          <div style={{marginBottom: '20px'}}>
             <span style={{fontSize: '22px', fontWeight: 'bold'}}>${baseRate} <span style={{fontSize: '16px', fontWeight: 'normal'}}>/ night</span></span>
          </div>

          {/* ROOM TYPE SELECTOR */}
          <div style={{marginBottom: '15px'}}>
             <label style={{fontSize: '12px', fontWeight: 'bold'}}>ROOM TYPE</label>
             <select 
               style={{width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border:'1px solid #ccc'}} 
               onChange={(e) => setPriceModifier(Number(e.target.value))}
             >
               <option value="0">Standard King (${hotel.price})</option>
               <option value="50">Deluxe Suite (${hotel.price + 50})</option>
               <option value="100">Ocean View (${hotel.price + 100})</option>
             </select>
          </div>

          {/* DATES & GUESTS INPUTS */}
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid #aaa', borderRadius: '8px', overflow: 'hidden', marginBottom: '15px'}}>
            <div style={{padding: '10px', borderRight: '1px solid #aaa'}}>
              <label style={{fontSize: '10px', fontWeight: 'bold'}}>CHECK-IN</label>
              <input type="date" style={{width: '100%', border: 'none', outline: 'none'}} value={checkIn} onChange={e => setCheckIn(e.target.value)} />
            </div>
            <div style={{padding: '10px'}}>
              <label style={{fontSize: '10px', fontWeight: 'bold'}}>CHECKOUT</label>
              <input type="date" style={{width: '100%', border: 'none', outline: 'none'}} value={checkOut} onChange={e => setCheckOut(e.target.value)} />
            </div>
          </div>

          <div style={{marginBottom: '20px'}}>
              <label style={{fontSize: '12px', fontWeight: 'bold'}}>GUESTS</label>
              <select style={{width: '100%', padding: '10px', marginTop: '5px', borderRadius:'5px', border:'1px solid #ccc'}} value={guests} onChange={e => setGuests(e.target.value)}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
              </select>
          </div>

          <button 
            onClick={handleBooking}
            style={{width: '100%', background: '#ff385c', color: 'white', padding: '14px', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'}}
          >
            Reserve
          </button>
          
          {/* PRICE BREAKDOWN */}
          {stayTotal > 0 && (
            <div style={{marginTop: '20px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span style={{textDecoration: 'underline'}}>${baseRate} x {nights} nights</span>
                <span>${stayTotal}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span style={{textDecoration: 'underline'}}>Cleaning fee</span>
                <span>${cleaningFee}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                <span style={{textDecoration: 'underline'}}>Service fee</span>
                <span>${serviceFee}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', borderTop: '1px solid #ddd', paddingTop: '10px'}}>
                <span>Total</span>
                <span>${grandTotal}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}