
import React, { useState } from 'react';
import './AddAlertForm.css';

const AddAlertForm = ({ onAdd }) => {
  const [coin, setCoin] = useState('');
  const [condition, setCondition] = useState('>');
  const [target, setTarget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ coin, condition, target: parseFloat(target), triggered: false });
    setCoin('');
    setCondition('>');
    setTarget('');
  };

  return (
    <form className="alert-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Coin (e.g. BTC)" value={coin} onChange={(e) => setCoin(e.target.value)} required />
      <select value={condition} onChange={(e) => setCondition(e.target.value)}>
        <option value=">">Above</option>
        <option value="<">Below</option>
      </select>
      <input type="number" placeholder="Target Price" value={target} onChange={(e) => setTarget(e.target.value)} required />
      <button type="submit" className="neon-button">+ Add Alert</button>
    </form>
  );
};

export default AddAlertForm;
