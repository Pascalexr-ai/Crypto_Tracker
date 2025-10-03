
import React from 'react';
import './HoldingsTable.css';

const HoldingsTable = ({ holdings }) => {
  return (
    <table className="holdings-table">
      <thead>
        <tr>
          <th>Coin</th>
          <th>Amount</th>
          <th>Value</th>
          <th>P/L %</th>
        </tr>
      </thead>
      <tbody>
        {holdings.map((h) => (
          <tr key={h.coin}>
            <td>{h.coin}</td>
            <td>{h.amount}</td>
            <td>${h.value.toLocaleString()}</td>
            <td className={h.pl >= 0 ? 'positive' : 'negative'}>{h.pl.toFixed(2)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default HoldingsTable;
