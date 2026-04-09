import React, { useState, useEffect } from 'react';
import axios from 'axios';

const NavItem = ({ label, active, onClick, icon }) => (
  <button 
    onClick={onClick} 
    className={`nav-item ${active ? 'active' : ''}`}
  >
    {icon}
    {label}
  </button>
);

// Icon Components (Simple SVGs)
const Icons = {
  Dashboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
  Admins: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Locations: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
  Machines: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>,
  Transactions: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 21V3h7a5 5 0 0 1 0 10H7" /><path d="M5 8h10" /><path d="M5 12h10" /></svg>,
  Logs: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
};

function App() {
  const [view, setView] = useState('dashboard');
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Lists for dropdowns
  const [admins, setAdmins] = useState([]);
  const [locations, setLocations] = useState([]);
  const [machines, setMachines] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [logs, setLogs] = useState([]);

  const config = {
    dashboard: { label: 'Dashboard', icon: Icons.Dashboard },
    admins: { label: 'Admins', fields: ['name', 'email', 'password', 'contact_number'], icon: Icons.Admins },
    locations: { label: 'Locations', fields: ['name', 'address', 'city', 'dateInstalled'], icon: Icons.Locations },
    machines: { label: 'Machines', fields: ['machine_name', 'ip_address', 'status', 'location_id', 'admin_id', 'installation_date'], icon: Icons.Machines },
    transactions: { label: 'Transactions', fields: ['machine_id', 'amount', 'date', 'time_start', 'time_end'], icon: Icons.Transactions },
    logs: { label: 'Monitoring Logs', fields: ['machine_id', 'status', 'data_usage', 'active_users', 'date_record'], icon: Icons.Logs }
  };

  useEffect(() => {
    fetchRelatedLists();
    if (view !== 'dashboard') {
      fetchData();
    }
    setFormData({});
    setEditingId(null);
    setShowForm(false);
    setError(null);
  }, [view]);

  const fetchRelatedLists = async () => {
    try {
      const [adminsRes, locationsRes, machinesRes, transactionsRes, logsRes] = await Promise.all([
        axios.get('/api/admins'),
        axios.get('/api/locations'),
        axios.get('/api/machines'),
        axios.get('/api/transactions'),
        axios.get('/api/logs')
      ]);
      setAdmins(adminsRes.data);
      setLocations(locationsRes.data);
      setMachines(machinesRes.data);
      setTransactions(transactionsRes.data);
      setLogs(logsRes.data);
    } catch (err) {
      console.error("Fetch related lists error", err);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/${view}`);
      setData(Array.isArray(res.data) ? res.data : []);
      setError(null);
    } catch (err) {
      console.error("Fetch error", err);
      setError("Cannot connect to Backend. Is 'node server.js' running?");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/${view}/${editingId}`, formData);
      } else {
        await axios.post(`/api/${view}`, formData);
      }
      setFormData({});
      setEditingId(null);
      setShowForm(false);
      fetchData();
      fetchRelatedLists();
    } catch (err) {
      console.error("Save error", err);
      const msg = err.response?.data?.error || err.response?.data?.message || "Failed to save data.";
      setError(`${msg} (Check backend console for details)`);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this?")) {
      try {
        await axios.delete(`/api/${view}/${id}`);
        fetchData();
        fetchRelatedLists();
      } catch (err) {
        setError("Failed to delete item.");
      }
    }
  };

  const getInputType = (field) => {
    if (field.includes('date')) return 'date';
    if (field.includes('time')) return 'datetime-local';
    if (field.includes('email')) return 'email';
    if (field.includes('password')) return 'password';
    if (['amount', 'data_usage', 'active_users', 'location_id', 'admin_id', 'machine_id'].includes(field)) return 'number';
    return 'text';
  };

  const renderFieldInput = (field) => {
    if (field === 'location_id') {
      return (
        <select 
          required 
          className="form-control"
          value={formData[field] || ''} 
          onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        >
          <option value="">Select Location</option>
          {locations.map(loc => <option key={loc.id} value={loc.id}>{loc.name} (ID: {loc.id})</option>)}
        </select>
      );
    }
    
    if (field === 'admin_id') {
      return (
        <select 
          required 
          className="form-control"
          value={formData[field] || ''} 
          onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        >
          <option value="">Select Admin</option>
          {admins.map(adm => <option key={adm.id} value={adm.id}>{adm.name} (ID: {adm.id})</option>)}
        </select>
      );
    }
    
    if (field === 'machine_id') {
      return (
        <select 
          required 
          className="form-control"
          value={formData[field] || ''} 
          onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        >
          <option value="">Select Machine</option>
          {machines.map(mac => <option key={mac.id} value={mac.id}>{mac.machine_name} (ID: {mac.id})</option>)}
        </select>
      );
    }

    if (field === 'status' && (view === 'machines' || view === 'logs')) {
      return (
        <select 
          required 
          className="form-control"
          value={formData[field] || ''} 
          onChange={e => setFormData({ ...formData, [field]: e.target.value })}
        >
          <option value="">Select Status</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      );
    }

    return (
      <input 
        required 
        type={getInputType(field)}
        className="form-control"
        value={formData[field] || ''} 
        onChange={e => setFormData({ ...formData, [field]: e.target.value })} 
      />
    );
  };

  const renderBadge = (status) => {
    let className = 'badge ';
    if (status === 'Online') className += 'badge-success';
    else if (status === 'Offline') className += 'badge-danger';
    else if (status === 'Maintenance') className += 'badge-warning';
    else className += 'badge-info';
    return <span className={className}>{status}</span>;
  };

  const renderCellValue = (field, value) => {
    if (field === 'status') return renderBadge(value);
    if (field === 'amount') return `₱${Number(value || 0).toLocaleString()}`;
    if (field === 'time_start' || field === 'time_end') {
      if (!value) return '-';
      return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    return value;
  };

  const renderDashboard = () => {
    const totalRevenue = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
    const activeMachines = machines.filter(m => m.status === 'Online').length;
    const totalUsers = logs.reduce((sum, l) => sum + (l.active_users || 0), 0);

    return (
      <>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="label">Total Machines</span>
            <span className="value">{machines.length}</span>
          </div>
          <div className="stat-card">
            <span className="label">Online Machines</span>
            <span className="value" style={{ color: 'var(--success)' }}>{activeMachines}</span>
          </div>
          <div className="stat-card">
            <span className="label">Total Revenue</span>
            <span className="value">₱{totalRevenue.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="label">Active Users</span>
            <span className="value">{totalUsers}</span>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Machine Status Overview</h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Machine Name</th>
                  <th>IP Address</th>
                  <th>Status</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {machines.slice(0, 5).map(m => (
                  <tr key={m.id}>
                    <td>{m.machine_name}</td>
                    <td>{m.ip_address}</td>
                    <td>{renderBadge(m.status)}</td>
                    <td>{locations.find(l => l.id === m.location_id)?.name || 'N/A'}</td>
                  </tr>
                ))}
                {machines.length === 0 && <tr><td colSpan="4" style={{ textAlign: 'center' }}>No machines found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
          <h2>PisoWifi Pro</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {Object.keys(config).map(key => (
            <NavItem 
              key={key} 
              label={config[key].label} 
              active={view === key} 
              onClick={() => setView(key)} 
              icon={config[key].icon}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-header">
          <h1>{config[view].label}</h1>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {view !== 'dashboard' && !showForm && (
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add New {config[view].label.slice(0, -1)}
              </button>
            )}
            <button className="btn btn-outline" onClick={() => { fetchData(); fetchRelatedLists(); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            {error}
          </div>
        )}

        {view === 'dashboard' ? (
          <div className="dashboard-content">
            {renderDashboard()}
          </div>
        ) : (
          <>
            {/* Dynamic Form */}
            {showForm && (
              <div className="card">
                <div className="card-header">
                  <h3>{editingId ? 'Edit' : 'Add New'} {config[view].label.slice(0, -1)}</h3>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                      {config[view].fields.map(field => (
                        <div key={field} className="form-group">
                          <label>{field.toUpperCase().replace('_', ' ')}</label>
                          {renderFieldInput(field)}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4" style={{ display: 'flex', gap: '1rem' }}>
                      <button type="submit" className="btn btn-primary">
                        {editingId ? 'Update Record' : 'Save Record'}
                      </button>
                      <button 
                        type="button" 
                        className="btn btn-outline" 
                        onClick={() => { 
                          setEditingId(null); 
                          setFormData({}); 
                          setShowForm(false); 
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Data Table */}
            <div className="card table-card">
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      {config[view].fields.map(field => <th key={field}>{field.toUpperCase().replace('_', ' ')}</th>)}
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr><td colSpan={config[view].fields.length + 1} style={{ padding: '2rem', textAlign: 'center' }}>Loading...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={config[view].fields.length + 1} style={{ padding: '2rem', textAlign: 'center' }}>No records found.</td></tr>
                    ) : (
                      data.map(item => (
                        <tr key={item.id}>
                          {config[view].fields.map(field => (
                            <td key={field}>
                              {renderCellValue(field, item[field])}
                            </td>
                          ))}
                          <td>
                            <button onClick={() => handleEdit(item)} className="btn-edit-text">Edit</button>
                            <button onClick={() => handleDelete(item.id)} className="btn-danger-text">Delete</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
