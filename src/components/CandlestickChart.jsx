
import React from 'react';
import './CandlestickChart.css';

const CandlestickChart = ({ coinId }) => {
  return (
    <div className="chart-container">
      <iframe
        src={`https://www.tradingview.com/widgetembed/?symbol=COINBASE:${coinId.toUpperCase()}USD&interval=D&theme=dark`}
        frameBorder="0"
        width="100%"
        height="400"
        title="Candlestick Chart"
      />
    </div>
  );
};

export default CandlestickChart;
