import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, signOut } from '../supabase';
import './Dashboard.css';

interface Booking {
  id: string;
  date: string;
  tripType: 'half-day' | 'full-day' | 'overnight';
  customer: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
}

export const Dashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showNewBooking, setShowNewBooking] = useState(false);
  const [newBooking, setNewBooking] = useState({
    date: '',
    tripType: 'half-day' as 'half-day' | 'full-day' | 'overnight',
    customer: '',
    groupSize: 2
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*')
        .order('date', { ascending: true });
      
      if (data) setBookings(data);
    };
    
    fetchBookings();
  }, []);

  const createBooking = async () => {
    setLoading(true);
    const price = newBooking.tripType === 'half-day' ? 150 : newBooking.tripType === 'full-day' ? 250 : 400;
    
    const { data, error } = await supabase
      .from('bookings')
      .insert([{
        date: newBooking.date,
        trip_type: newBooking.tripType,
        customer: newBooking.customer,
        status: 'pending',
        price
      }])
      .select();

    if (data) {
      setBookings([...bookings, data[0]]);
    }
    setLoading(false);
    setShowNewBooking(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="logo">REELBOOK</h1>
          <nav><button onClick={handleLogout} className="logout-btn">Logout</button></nav>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="sidebar">
          <ul>
            <li><a href="#" className="active">Bookings</a></li>
            <li><a href="#">Customers</a></li>
            <li><a href="#">Waivers</a></li>
            <li><a href="#">Reports</a></li>
          </ul>
        </aside>

        <main className="main-content">
          <div className="main-header">
            <h2>Your Bookings</h2>
            <button className="new-booking-btn" onClick={() => setShowNewBooking(true)}>
              + New Booking
            </button>
          </div>
          
          <div className="bookings-list">
            {bookings.length === 0 ? (
              <p className="no-bookings">No bookings yet. Click "New Booking" to create one.</p>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-date">{booking.date}</div>
                  <div className="booking-details">
                    <span>{booking.tripType}</span>
                    <span>{booking.customer}</span>
                  </div>
                  <div className="booking-status">{booking.status}</div>
                  <div className="booking-price">${booking.price}</div>
                </div>
              ))
            )}
          </div>

          {showNewBooking && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>New Booking</h3>
                <input
                  type="date"
                  value={newBooking.date}
                  onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
                />
                <select
                  value={newBooking.tripType}
                  onChange={(e) => setNewBooking({ ...newBooking, tripType: e.target.value as any })}
                >
                  <option value="half-day">Half Day ($150)</option>
                  <option value="full-day">Full Day ($250)</option>
                  <option value="overnight">Overnight ($400)</option>
                </select>
                <input
                  type="text"
                  placeholder="Customer name"
                  value={newBooking.customer}
                  onChange={(e) => setNewBooking({ ...newBooking, customer: e.target.value })}
                />
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={newBooking.groupSize}
                  onChange={(e) => setNewBooking({ ...newBooking, groupSize: parseInt(e.target.value) })}
                />
                <div className="modal-actions">
                  <button onClick={createBooking} disabled={loading}>Create</button>
                  <button onClick={() => setShowNewBooking(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};