
import React from 'react';
import './NeonButton.css';

const NeonButton = ({ label, onClick }) => (
  <button className="neon-button" onClick={onClick}>
    {label}
  </button>
);

export default NeonButton;
