
import React from 'react';
import './AlertsList.css';

const AlertsList = ({ alerts }) => {
  return (
    <div className="alerts-list">
      {alerts.map((alert) => (
        <div key={alert.id} className={`alert-card ${alert.triggered ? 'alert-triggered' : ''}`}>
          <p>{alert.coin} {alert.condition} ${alert.target}</p>
        </div>
      ))}
    </div>
  );
};

export default AlertsList;
