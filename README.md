# Ecowitt Weather Station Card

🇬🇧 **English** | [🇮🇹 Italiano](README.it.md)

Custom **Home Assistant (Lovelace)** card in pure JavaScript (no external dependencies) for **Ecowitt** weather stations sending data via **MQTT**.

## 📸 Preview

![Full View](screenshots/Vista%20completa.png)

| Weather Forecast Header | Outdoor Temperature & Humidity | Wind & Compass |
| :---: | :---: | :---: |
| <img src="screenshots/Previsione%20meteo.png" width="260" alt="Weather Forecast Header"> | <img src="screenshots/Temperatura%20esterna.png" width="320" alt="Outdoor Temperature and Humidity"> | <img src="screenshots/Vento.png" width="320" alt="Wind and Compass"> |

## ✨ Key Features

- **Pure JavaScript:** No external libraries required, lightweight and fast.
- **MQTT Ready:** Designed for Ecowitt weather stations publishing sensor data via MQTT.
- **Complete weather dashboard:** Displays outdoor/indoor temperature & humidity (with feels like, dew point, VPD, and min/max), pressure (relative & absolute), wind (speed, gust, and real-time compass), rain (rate, daily, event, hourly, weekly, monthly, yearly), solar radiation, UV index, moon phase, sunrise/sunset, and battery status.
- **Adaptive theme:** Fits smoothly into both light and dark Home Assistant themes.
- **HACS Ready:** Ready to be installed as a custom repository via HACS.

## 🔧 Prerequisites & Home Assistant Configuration

### 1. MQTT Data Source
This weather station integration passes data to Home Assistant via **MQTT**. Make sure your **MQTT broker** (e.g., Mosquitto) and the **MQTT integration** are configured and receiving telemetry from your Ecowitt station before adding the card.

### 2. Enable Sensor History (`recorder:`) for Graphs
If you use a `recorder:` filter (`include:` / `exclude:`) in your `configuration.yaml`, you **must explicitly include the sensors whose history/graphs you want to display**—otherwise Home Assistant will not store their historical data.

```yaml
# configuration.yaml
recorder:
  include:
    entities:
      - sensor.ecowitt_outdoor_temperature
      - sensor.ecowitt_humidity
      - sensor.ecowitt_relative_pressure
      - sensor.ecowitt_wind_speed
      - sensor.ecowitt_wind_gust
      - sensor.ecowitt_daily_rain
      - sensor.ecowitt_solar_radiation
```

*(Replace the `entity_id` values with your actual Ecowitt MQTT sensors. If you do **not** have a `recorder:` filter in `configuration.yaml`, Home Assistant records all entities by default.)*

**Important:** After modifying `recorder:` in `configuration.yaml`, perform a **full restart** of Home Assistant (**Settings → System → Restart** or **Developer Tools → YAML → Restart → Restart Home Assistant**), not a quick YAML reload, so the database picks up the new inclusions.

## 📁 Repository Structure

```text
HA-ecowitt-weather-station-card/
├── ecowitt-weather-station-card.js   # Lovelace card (pure JavaScript)
├── hacs.json                         # HACS metadata
├── LICENSE                           # MIT License
├── README.md                         # English documentation
├── README.it.md                      # Italian documentation
├── .gitignore
├── screenshots/                      # Preview images
└── examples/
    └── lovelace-card.yaml            # Example Lovelace YAML configuration
```

## 📦 Installation

### Option A — HACS (Recommended)
1. Open **HACS → Frontend → ⋮ → Custom repositories**.
2. Add `https://github.com/caste-labs/HA-ecowitt-weather-station-card` and select category **Dashboard**.
3. Click **Download** and hard-refresh your browser (`Ctrl + Shift + R`).

*(Remember to create a GitHub **Release**, e.g. `v1.0.0`, so HACS can detect the version.)*

### Option B — Manual Installation
1. Copy `ecowitt-weather-station-card.js` to `/config/www/custom-cards/ecowitt-weather-station-card.js`.
2. In Home Assistant go to **Settings → Dashboards → ⋮ → Resources → Add Resource**.
3. Set:
   - **URL:** `/local/custom-cards/ecowitt-weather-station-card.js?v=1`
   - **Type:** JavaScript Module
4. Hard-refresh your browser (`Ctrl + Shift + R`).

## ⚙️ Configuration

See [examples/lovelace-card.yaml](examples/lovelace-card.yaml) for a ready-to-use YAML example and adapt the `entity_id` values to match your Ecowitt MQTT sensors.

## 📄 License

Distributed under the [MIT License](LICENSE).
