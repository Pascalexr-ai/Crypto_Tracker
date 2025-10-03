import React, { useState } from 'react';
import AlertsList from '../components/AlertsList.jsx';
import AddAlertForm from '../components/AddAlertForm.jsx';

const initialAlerts = [
  { id: 1, coin: 'BTC', condition: '>', target: 65000, triggered: false },
  { id: 2, coin: 'ETH', condition: '<', target: 1800, triggered: true },
];

const Alerts = () => {
  const [alerts, setAlerts] = useState(initialAlerts);

  const addNewAlert = (alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      triggered: false,
    };
    setAlerts((prev) => [...prev, newAlert]);
  };

  return (
    <section className="alerts-section">
      <h2 className="section-title">Alerts & Notifications</h2>
      <AddAlertForm onAdd={addNewAlert} />
      <AlertsList alerts={alerts} />
    </section>
  );
};

export default Alerts;

