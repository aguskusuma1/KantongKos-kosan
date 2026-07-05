import { useState } from 'react';
import { Plus, PlusCircle } from 'lucide-react';

export default function ExpenseForm({ onAddExpense }) {
  const todayStr = new Date(new Date().getTime() - (new Date().getTimezoneOffset() * 60000)).toISOString().split('T')[0];
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState(todayStr);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    const clean = value.replace(/[^0-9]/g, '');
    const formatted = clean ? new Intl.NumberFormat('id-ID').format(clean) : '';
    setAmount(formatted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const rawValue = amount.replace(/[^0-9]/g, '');
    const numericAmount = Number(rawValue);
    if (!numericAmount || isNaN(numericAmount) || numericAmount <= 0) return;
    
    setIsSubmitting(true);
    await onAddExpense(numericAmount, desc, date);
    
    setAmount('');
    setDesc('');
    setDate(todayStr);
    setIsSubmitting(false);
  };

  return (
    <div className="glass-panel glow-panel" style={{ padding: '20px' }} role="region" aria-label="Form Catat Pengeluaran Baru">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <PlusCircle size={20} color="var(--primary)" />
        <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Catat Pengeluaran Baru</h3>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input 
            type="text" 
            inputMode="numeric"
            pattern="[0-9.]*"
            className="input-field" 
            placeholder="Nominal (Rp) (Contoh: 50.000)"
            value={amount}
            onChange={handleAmountChange}
            required
            aria-label="Nominal pengeluaran dalam Rupiah"
          />
        </div>
        <div className="input-group">
          <input 
            type="text" 
            className="input-field" 
            placeholder="Keterangan (Opsional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            aria-label="Keterangan atau rincian pengeluaran"
          />
        </div>
        <div className="input-group">
          <input 
            type="date" 
            className="input-field" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={{ color: 'var(--text-primary)' }}
            aria-label="Tanggal pengeluaran"
          />
        </div>
        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={isSubmitting}
          aria-label={isSubmitting ? 'Mencatat pengeluaran...' : 'Tambah Pengeluaran'}
        >
          <Plus size={20} />
          {isSubmitting ? 'Mencatat...' : 'Tambah Pengeluaran'}
        </button>
      </form>
    </div>
  );
}
