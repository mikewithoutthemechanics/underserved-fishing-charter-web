import { Link } from 'react-router-dom';
import './Admin.css';

export const Admin = () => {
  return (
    <div className="admin">
      <header className="admin-header">
        <h1>Admin Panel - ReelBook</h1>
      </header>
      <div className="admin-content">
        <h2>Guide Management</h2>
        <p>Manage guides, pricing, and business settings</p>
        <Link to="/dashboard" className="back-link">Back to Dashboard</Link>
      </div>
    </div>
  );
};