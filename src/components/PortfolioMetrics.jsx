
import React from 'react';
import './PortfolioMetrics.css';

const PortfolioMetrics = ({ balance, change, gainLoss }) => {
  return (
    <div className="metrics">
      <div className="card">
        <h3>Total Balance</h3>
        <p>${balance.toLocaleString()}</p>
      </div>
      <div className="card">
        <h3>Daily Change</h3>
        <p className={change >= 0 ? 'positive' : 'negative'}>{change.toFixed(2)}%</p>
      </div>
      <div className="card">
        <h3>Gains/Losses</h3>
        <p className={gainLoss >= 0 ? 'positive' : 'negative'}>${gainLoss.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default PortfolioMetrics;
