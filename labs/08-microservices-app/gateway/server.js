const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const app = express();
const PORT = process.env.PORT || 8080;
const ORDERS_URL = process.env.ORDERS_URL || 'http://orders:5000/orders';

app.get('/', async (req, res) => {
  res.json({service: 'gateway', status: 'ok'});
});

app.get('/orders', async (req, res) => {
  try {
    const r = await fetch(ORDERS_URL);
    const data = await r.json();
    res.json({gateway: 'v1', orders: data});
  } catch (e) {
    res.status(500).json({error: e.message});
  }
});

app.listen(PORT, () => console.log(`gateway listening on ${PORT}`));
