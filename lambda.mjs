// FogSafe API - AWS Lambda (Node.js 20)
// GET /score?city=Delhi&profile=driver
// Uses Open-Meteo (free, no key). Deploy: Lambda + API Gateway, frontend on AWS Amplify.
export const handler = async (event) => {
  const q = event.queryStringParameters || {};
  const city = q.city || 'Delhi';
  const profile = q.profile || 'general';
  const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)).json();
  if (!geo.results?.length) return resp(404, { error: 'City not found' });
  const { latitude: lat, longitude: lon, name, country } = geo.results[0];
  const wx = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=visibility&forecast_days=1`)).json();
  const aq = await (await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`)).json();
  const hour = new Date().getHours();
  const vis = wx.hourly.visibility[hour] ?? 10000;
  const temp = wx.current.temperature_2m, hum = wx.current.relative_humidity_2m, wind = wx.current.wind_speed_10m;
  const aqi = aq.current?.us_aqi ?? 50;
  let score = 100;
  if (vis < 200) score -= 45; else if (vis < 500) score -= 32; else if (vis < 1000) score -= 20; else if (vis < 3000) score -= 8;
  if (aqi > 300) score -= 30; else if (aqi > 200) score -= 22; else if (aqi > 150) score -= 14; else if (aqi > 100) score -= 7;
  if (temp < 5) score -= 12; else if (temp < 10) score -= 6;
  if (hum > 90 && temp < 12) score -= 8; // fog formation
  if (profile === 'driver' && vis < 1000) score -= 10;
  if (profile === 'asthma' && aqi > 150) score -= 12;
  if (profile === 'senior' && temp < 10) score -= 8;
  score = Math.max(0, Math.min(100, Math.round(score)));
  const verdict = score >= 75 ? 'Safe to step out' : score >= 50 ? 'Go with caution' : score >= 30 ? 'Avoid if possible' : 'Stay indoors';
  return resp(200, { city: name, country, profile, score, verdict, visibility_m: vis, temperature_c: temp, humidity_pct: hum, wind_kmh: wind, us_aqi: aqi, source: 'Open-Meteo live data via AWS Lambda' });
};
const resp = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(body) });
