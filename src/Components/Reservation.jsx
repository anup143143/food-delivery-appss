import React, { useState } from 'react';

export const Reservation = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [people, setPeople] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !email || !date || !time) {
      alert('Please fill all required fields!');
      return;
    }

    alert(`Reservation Confirmed!\n\nName: ${name}\nDate: ${date}\nTime: ${time}\nGuests: ${people}`);
    
    // Clear form
    setName('');
    setEmail('');
    setPeople(2);
    setDate('');
    setTime('');
    setMessage('');
  };

  return (
    <div className="simple-reservation">
      <div className="reservation-form">
        <h2>Book a Table</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name*</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Enter your name" 
              required
            />
          </div>

          <div className="form-group">
            <label>Email*</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email" 
              required
            />
          </div>

          <div className="form-group">
            <label>Number of People*</label>
            <select value={people} onChange={(e) => setPeople(e.target.value)}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date*</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                required
              />
            </div>

            <div className="form-group">
              <label>Time*</label>
              <input 
                type="time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Special Requests</label>
            <textarea 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              placeholder="Any special requirements?"
              rows="3"
            />
          </div>

          <button type="submit" className="submit-btn">
            Reserve Now
          </button>
        </form>
      </div>

      <div className="reservation-info">
        <h3>Why Reserve With Us?</h3>
        <ul>
          <li>Best tables guaranteed</li>
          <li>Quick confirmation</li>
          <li>Special requests honored</li>
          <li>Cancel anytime</li>
        </ul>
      </div>
    </div>
  );
};

export default Reservation;