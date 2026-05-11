import { useEffect, useState } from 'react';
import { apiRequest } from '../utils/api';

const formatDate = (date) => new Date(date).toLocaleDateString();

function Admin() {
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);
  const [newsletters, setNewsletters] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const [contactsData, usersData, newslettersData, quotesData] = await Promise.all([
        apiRequest('/admin/contacts'),
        apiRequest('/admin/users'),
        apiRequest('/admin/newsletters'),
        apiRequest('/admin/quotes')
      ]);
      setContacts(contactsData.contacts);
      setUsers(usersData.users);
      setNewsletters(newslettersData.newsletters);
      setQuotes(quotesData.quotes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const deleteContact = async (id) => {
    try {
      await apiRequest(`/admin/contacts/${id}`, { method: 'DELETE' });
      setContacts((current) => current.filter((contact) => contact._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="admin-page">
      <div className="container">
        <div className="admin-heading">
          <span className="section-tag">Admin</span>
          <h1>Dashboard</h1>
        </div>

        {error && <p className="form-alert error">{error}</p>}
        {loading ? (
          <div className="route-loader">Loading dashboard...</div>
        ) : (
          <>
            <div className="stats-grid">
              <div><span>Contacts</span><strong>{contacts.length}</strong></div>
              <div><span>Users</span><strong>{users.length}</strong></div>
              <div><span>Newsletter</span><strong>{newsletters.length}</strong></div>
              <div><span>Quotes</span><strong>{quotes.length}</strong></div>
            </div>

            <div className="admin-section">
              <h2>Contacts</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Subject</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact._id}>
                        <td>{contact.name}</td>
                        <td>{contact.email}</td>
                        <td>{contact.phone}</td>
                        <td>{contact.subject}</td>
                        <td>{contact.message}</td>
                        <td>{formatDate(contact.createdAt)}</td>
                        <td>
                          <button className="danger-btn" type="button" onClick={() => deleteContact(contact._id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-section">
              <h2>Users</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>{formatDate(user.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-section">
              <h2>Newsletter Subscriptions</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>Subscribed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsletters.map((newsletter) => (
                      <tr key={newsletter._id}>
                        <td>{newsletter.email}</td>
                        <td>{formatDate(newsletter.subscribedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-section">
              <h2>Quote Requests</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Service Required</th>
                      <th>Budget</th>
                      <th>Message</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map((quote) => (
                      <tr key={quote._id}>
                        <td>{quote.name}</td>
                        <td>{quote.email}</td>
                        <td>{quote.phone}</td>
                        <td>{quote.serviceRequired}</td>
                        <td>{quote.budget}</td>
                        <td>{quote.message}</td>
                        <td>{formatDate(quote.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Admin;
