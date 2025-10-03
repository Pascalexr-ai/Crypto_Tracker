
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TopCoinsList.css';

const TopCoinsList = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const fetchCoins = async () => {
      const { data } = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets',
        {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 5,
            page: 1,
          },
        }
      );
      setCoins(data);
    };
    fetchCoins();
  }, []);

  return (
    <div className="top-coins">
      {coins.map((coin) => (
        <div key={coin.id} className={`coin-card ${coin.price_change_percentage_24h > 0 ? 'price-flash-up' : 'price-flash-down'}`}>
          <img src={coin.image} alt={coin.name} />
          <div>{coin.name}</div>
          <div>${coin.current_price.toLocaleString()}</div>
          <div className="change">{coin.price_change_percentage_24h.toFixed(2)}%</div>
        </div>
      ))}
    </div>
  );
};

export default TopCoinsList;
