# NaturOS

A plant-care device and web platform that make looking after plants feel physical again. The device senses soil moisture, light and temperature, and answers through haptics, sound and light instead of raw data.

**Live site:** https://diegunther.github.io/naturos/
**Case study:** https://www.diegunther.com/work/naturos

## What's here

- `/` – the project story: problem, how it works, features, hardware (with an interactive 3D model of the enclosure), process, and ethics.
- `/dashboard` – a demo of the web platform with sample data.
- `/plants` – care basics for 14 houseplants and herbs, including pet safety.
- `/identify-plant` – how photo identification with Pl@ntNet works. Live identification is off on this static site, because it needs a server to keep the API key private.

The 3D model of the enclosure is in `public/models/naturos-device.stl`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying

Every push to `main` builds a static export (`out/`) and publishes it to GitHub Pages through `.github/workflows/deploy.yml`. The workflow sets `NEXT_PUBLIC_BASE_PATH=/naturos`, because Pages serves the site from that sub-path.

To build the Pages version locally:

```bash
NEXT_PUBLIC_BASE_PATH=/naturos npm run build
```

## Built with

Next.js 16, React 19, Tailwind CSS, Radix UI, Recharts and three.js. Hardware: Arduino Nano / ESP32, capacitive soil moisture sensor, infrared temperature sensor, mini solar panel, SSD1306 OLED, vibration motor and piezo, in a 3D-printed shell.

© Diego Günther
