
import React from 'react';
import TopCoinsList from '../components/TopCoinsList';
import CandlestickChart from '../components/CandlestickChart';
import PortfolioMetrics from '../components/PortfolioMetrics';

const Dashboard = () => {
  const dummyMetrics = {
    balance: 54280.15,
    change: 1.75,
    gainLoss: 932.81,
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <PortfolioMetrics {...dummyMetrics} />
      <CandlestickChart coinId="BTC" />
      <TopCoinsList />
    </div>
  );
};

export default Dashboard;
