import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { apiRequest } from '../utils/api';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  serviceRequired: '',
  budget: '',
  message: ''
};

function QuoteModal({ open, onClose }) {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  if (!open) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const data = await apiRequest('/quote', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      setStatus({ type: 'success', message: data.message });
      setFormData(initialForm);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="quote-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close quote form">
          <FaTimes />
        </button>
        <span className="section-tag">Project quote</span>
        <h2>Tell us what you want to build</h2>
        {status.message && <p className={`form-alert ${status.type}`}>{status.message}</p>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <input name="name" value={formData.name} onChange={handleChange} placeholder=" " />
            <label>Name</label>
          </div>
          <div className="form-group">
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder=" " />
            <label>Email</label>
          </div>
          <div className="form-group">
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder=" " />
            <label>Phone</label>
          </div>
          <div className="form-group">
            <select name="serviceRequired" value={formData.serviceRequired} onChange={handleChange}>
              <option value="">Service Required</option>
              <option>Website Design</option>
              <option>Web Development</option>
              <option>E-Commerce</option>
              <option>SEO Marketing</option>
            </select>
          </div>
          <div className="form-group">
            <select name="budget" value={formData.budget} onChange={handleChange}>
              <option value="">Budget</option>
              <option>$500 - $1,000</option>
              <option>$1,000 - $3,000</option>
              <option>$3,000 - $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>
          <div className="form-group modal-message">
            <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder=" " />
            <label>Message</label>
          </div>
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Quote Request'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default QuoteModal;
