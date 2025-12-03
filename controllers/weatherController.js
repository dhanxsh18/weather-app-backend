const axios = require('axios');

exports.getByCity = async (req, res) => {
  try {
    const city = req.query.city;
    if(!city) return res.status(400).json({ message: 'Missing city' });
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.WEATHER_KEY}&units=metric`;
    const resp = await axios.get(url);
    res.json(resp.data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ message: err.response?.data?.message || err.message });
  }
};

exports.getMultiple = async (req, res) => {
  try {
    // expects ?cities=City1,City2,City3
    const cities = (req.query.cities || '').split(',').map(s=>s.trim()).filter(Boolean);
    if (!cities.length) return res.status(400).json({ message: 'No cities provided' });
    const promises = cities.map(city => {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.WEATHER_KEY}&units=metric`;
      return axios.get(url).then(r=>r.data).catch(e=>({ error: e.response?.data?.message || e.message, city }));
    });
    const results = await Promise.all(promises);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
