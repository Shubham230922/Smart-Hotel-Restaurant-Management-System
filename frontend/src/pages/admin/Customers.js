import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/auth/customers').then(r => setCustomers(r.data.customers || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout title="Manage Customers">
      <div className="mb-6">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." className="input-dark max-w-sm" />
      </div>
      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              {['Customer', 'Email', 'Phone', 'Loyalty Points', 'Joined', 'Status'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-gray-400 font-medium text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-8 bg-white/5 rounded shimmer" /></td></tr>
              ))
            ) : filtered.map(c => (
              <tr key={c._id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center text-black text-xs font-bold shrink-0">{c.name?.charAt(0)}</div>
                    <span className="text-white font-medium">{c.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-400">{c.email}</td>
                <td className="px-4 py-3 text-gray-400">{c.phone || '—'}</td>
                <td className="px-4 py-3 text-amber-400 font-medium">{c.loyaltyPoints || 0}</td>
                <td className="px-4 py-3 text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {c.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && filtered.length === 0 && (
          <div className="text-center py-10 text-gray-400">No customers found</div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Customers;
