import React from 'react';
import { Pie } from 'react-chartjs-2';
import {Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

export default function Summary({ expenses }) {
  const total = expenses.reduce((s,e)=>s+Number(e.amount),0);
  const byCat = expenses.reduce((acc,e)=>{ acc[e.category] = (acc[e.category]||0)+Number(e.amount); return acc; }, {});
  const labels = Object.keys(byCat);
  const data = { labels, datasets: [{ data: labels.map(l=>byCat[l]), backgroundColor: labels.map((_,i)=>`hsl(${i*60 % 360} 70% 50%)`)}] };
  return (
    <div className="mb-4">
      <h4>Summary</h4>
      <p>Total spent: ₹{total}</p>
      {labels.length>0 ? <div style={{maxWidth:400}}><Pie data={data}/></div> : <p>No expenses yet</p>}
    </div>
  );
}
