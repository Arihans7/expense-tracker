const mongoose = require('mongoose');
const Expense = require('./models/Expense');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/expense_tracker';

async function seed(){
  await mongoose.connect(MONGODB_URI);
  await Expense.deleteMany({});
  await Expense.insertMany([
    { title: 'Lunch', amount: 120, category: 'Food', date: new Date() },
    { title: 'Uber', amount: 250, category: 'Transport', date: new Date() },
    { title: 'Groceries', amount: 800, category: 'Shopping', date: new Date() }
  ]);
  console.log('Seeded');
  process.exit(0);
}
seed().catch(err=>{ console.error(err); process.exit(1); });
