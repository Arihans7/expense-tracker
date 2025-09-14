import React, {useState} from 'react';
import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export default function AddExpenseForm({ onAdded }){
  const [title,setTitle]=useState('');
  const [amount,setAmount]=useState('');
  const [category,setCategory]=useState('');
  const [date,setDate]=useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/expenses`, { title, amount: Number(amount), category, date: date || new Date() });
      setTitle(''); setAmount(''); setCategory(''); setDate('');
      onAdded && onAdded();
    } catch(err){ console.error(err); alert('Add failed'); }
  };

  return (
    <form onSubmit={submit} className="mb-4">
      <div className="row g-2">
        <div className="col-md-4"><input required value={title} onChange={e=>setTitle(e.target.value)} className="form-control" placeholder="Title" /></div>
        <div className="col-md-2"><input required type="number" value={amount} onChange={e=>setAmount(e.target.value)} className="form-control" placeholder="Amount" /></div>
        <div className="col-md-3"><input required value={category} onChange={e=>setCategory(e.target.value)} className="form-control" placeholder="Category (e.g., Food)" /></div>
        <div className="col-md-2"><input type="date" value={date} onChange={e=>setDate(e.target.value)} className="form-control" /></div>
        <div className="col-md-1"><button className="btn btn-primary w-100" type="submit">Add</button></div>
      </div>
    </form>
  );
}
