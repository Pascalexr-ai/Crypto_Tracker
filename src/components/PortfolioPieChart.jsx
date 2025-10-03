
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './PortfolioPieChart.css';

const COLORS = ['#00E0FF', '#39FF14', '#FF00FF', '#FF4500', '#FFD700'];

const PortfolioPieChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="coin"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PortfolioPieChart;
