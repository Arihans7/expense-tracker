import React from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export default function ExpenseList({ expenses, onDeleted }){
  const handleDelete = async (id) => {
    if(!confirm('Delete this expense?')) return;
    try {
      await axios.delete(`${API_BASE}/expenses/${id}`);
      onDeleted();
    } catch(err){ console.error(err); alert('Delete failed'); }
  };
  return (
    <div>
      <h4>Expenses</h4>
      <table className="table">
        <thead><tr><th>Title</th><th>Amount</th><th>Category</th><th>Date</th><th></th></tr></thead>
        <tbody>
          {expenses.map(e=>(
            <tr key={e._id || e.id}>
              <td>{e.title}</td>
              <td>{e.amount}</td>
               <td>
                  <span className={`badge badge-${e.category.toLowerCase()}`}>
                  {e.category}
                  </span>
                  </td>
              <td>{new Date(e.date).toLocaleDateString()}</td>
              <td><button className="btn btn-sm btn-danger" onClick={()=>handleDelete(e._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
