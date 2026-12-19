# 🌫️ FogSafe — Safe to Step Out?

Winter mornings in India mean dense fog, cold waves and poor AQI. FogSafe gives one clear **0–100 safety score** before you step out — using **live visibility, temperature, humidity, wind, US AQI and PM2.5**, adjusted for who is going out (driver, student, senior citizen, asthma patient).

## Features
- Live city search + 📍 my-location
- Safety score ring with plain verdict: Safe / Caution / Avoid / Stay indoors
- Risk tags (dense fog, poor air, cold wave)
- Next-12-hours visibility chart
- Personalised checklist (fog driving, N95, cold care)
- One-tap share for family/WhatsApp

## AWS architecture
- **Frontend:** static app on **AWS Amplify** (`index.html`, no build step)
- **API:** **AWS Lambda** (`backend/lambda.mjs`, Node.js 20) behind **API Gateway**
  - `GET /score?city=Delhi&profile=driver`
- **Data:** Open-Meteo live weather + air-quality APIs (free, no key)
- Scoring weights: visibility (max −45), AQI (max −30), cold/humidity, profile adjustments

## Run locally
Open `index.html` in a browser, or `npx serve .`

## Deploy on AWS
1. Amplify: connect repo / drag-drop folder → deploy.
2. Lambda: create Node.js 20 function, paste `backend/lambda.mjs`, add API Gateway HTTP trigger.
3. Point frontend fetch to the API Gateway URL (optional; demo also works direct).

Built solo for **Winter Hacks (WeMakeDevs × AWS Builder Center)** by Sayed Mohammed Zaid.
