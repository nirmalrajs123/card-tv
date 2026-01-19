import React from 'react';
import SalesCard from './components/SalesCard';
import './App.css';
import employeeImg from './assets/employee.png';

function App() {
  return (
    <div className="app-container">
      <SalesCard
        name="Sarah Jenkins"
        date="Jan 18, 2026"
        progress={92}
        product="Enterprise Solution"
        quantity={1}
        price="London"
        totalValue="$25,000"
        image={employeeImg}
      />
    </div>
  )
}

export default App
