import { useStore } from '../store';
import { Link } from 'react-router-dom';
import { Trash2, Calendar, MapPin } from 'lucide-react';

export default function Profile() {
  const { user, bookings, cancelBooking } = useStore();

  if (!user) {
    return (
      <div style={{textAlign: 'center', marginTop: '50px'}}>
        <h2>Please sign in to view your profile</h2>
        <Link to="/login" style={{color: '#003580'}}>Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{maxWidth: '800px', marginTop: '40px'}}>
      <div style={{marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '20px'}}>
        <h1>My Profile</h1>
        <p style={{fontSize: '18px'}}>Welcome back, <strong>{user.name}</strong> ({user.email})</p>
      </div>

      <h2>My Bookings</h2>
      
      {bookings.length === 0 ? (
        <p style={{color: '#666'}}>You haven't booked any trips yet. <Link to="/">Start exploring!</Link></p>
      ) : (
        <div style={{display: 'grid', gap: '20px', marginTop: '20px'}}>
          {bookings.map((booking, index) => (
            <div key={index} style={{display: 'flex', border: '1px solid #ddd', borderRadius: '12px', padding: '20px', alignItems: 'center', gap: '20px', background: 'white'}}>
              <img src={booking.image} alt="Hotel" style={{width: '120px', height: '100px', objectFit: 'cover', borderRadius: '8px'}} />
              
              <div style={{flex: 1}}>
                <h3 style={{margin: '0 0 5px 0'}}>{booking.name}</h3>
                <p style={{color: '#666', fontSize: '14px', margin: 0, display: 'flex', alignItems: 'center', gap: '5px'}}>
                   <MapPin size={14}/> {booking.city}
                </p>
                
                <div style={{marginTop: '10px', display: 'flex', gap: '20px', fontSize: '14px'}}>
                  <span style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                    <Calendar size={14}/> {booking.dates.checkIn} → {booking.dates.checkOut}
                  </span>
                  <span style={{fontWeight: 'bold', color: '#003580'}}>Total: ${booking.dates.total}</span>
                </div>
              </div>

              <button 
                onClick={() => cancelBooking(booking.id)}
                style={{background: 'white', border: '1px solid red', color: 'red', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'}}
              >
                <Trash2 size={16}/> Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}