# FogSafe — Safe to Step Out?

**Problem:** Every winter, dense fog causes road accidents and school/office chaos across North India, while AQI spikes harm lungs. Weather apps show numbers, not a decision. Families ask one question: "Is it safe to step out right now?"

**Solution:** FogSafe answers in 5 seconds with a 0–100 safety score and a plain verdict, from live visibility, temperature, humidity, wind, AQI and PM2.5. The score adapts to the person — driver, student, senior citizen, or asthma patient — with a practical checklist and a 12-hour visibility chart so users can pick a safer time to leave.

**AWS used:** Frontend hosted on AWS Amplify; scoring API as an AWS Lambda function (Node.js) behind API Gateway, fetching live Open-Meteo data server-side. Serverless = near-zero cost, scales for fog-season morning spikes.

**Tech stack:** HTML/CSS/JavaScript, AWS Amplify, AWS Lambda, API Gateway, Open-Meteo APIs.

**Impact:** Safer school runs, fewer fog accidents, better decisions for elders and asthma patients — shareable score for family WhatsApp groups.
