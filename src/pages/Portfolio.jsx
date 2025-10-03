
import React from 'react';
import HoldingsTable from '../components/HoldingsTable';
import PortfolioPieChart from '../components/PortfolioPieChart';

const Portfolio = () => {
  const holdings = [
    { coin: 'BTC', amount: 1.25, value: 33431, pl: 2.5 },
    { coin: 'ETH', amount: 10, value: 23441, pl: 1.8 },
    { coin: 'BNB', amount: 20, value: 385.54, pl: 2.8 },
    { coin: 'XRP', amount: 1000, value: 0.689, pl: 0 },
    { coin: 'ADA', amount: 3000, value: 1.12, pl: -4.1 },
    { coin: 'DOGE', amount: 10000, value: 0.225, pl: 5.1 },
  ];

  const pieData = holdings.map((h) => ({
    coin: h.coin,
    value: h.value,
  }));

  return (
    <div>
      <h2>Portfolio</h2>
      <HoldingsTable holdings={holdings} />
      <PortfolioPieChart data={pieData} />
    </div>
  );
};

export default Portfolio;
