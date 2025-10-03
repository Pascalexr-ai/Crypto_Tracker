
import axios from 'axios';
import Toast from '../components/Toast';
const BASE_URL = 'https://api.coingecko.com/api/v3';

export const getTopCoins = async () => {
  const { data } = await axios.get(`${BASE_URL}/coins/markets`, {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: 5,
      page: 1,
    },
  });
  return data;
};

export const getCoinData = async (coinId) => {
  const { data } = await axios.get(`${BASE_URL}/coins/${coinId}`);
  return data;
};

export const getMarketChart = async (coinId, days = 30) => {
  const { data } = await axios.get(`${BASE_URL}/coins/${coinId}/market_chart`, {
    params: {
      vs_currency: 'usd',
      days,
    },
  });
  return data;
};
