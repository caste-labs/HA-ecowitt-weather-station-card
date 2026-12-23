# Ecowitt Weather Station Card

[🇬🇧 English](README.md) | 🇮🇹 **Italiano**

Card personalizzata per **Home Assistant (Lovelace)** in JavaScript puro (senza dipendenze esterne) per stazioni meteo **Ecowitt** che inviano i dati tramite **MQTT**.

## 📸 Anteprima

![Vista completa](screenshots/Vista%20completa.png)

| Previsione meteo | Temperatura esterna | Vento e bussola |
| :---: | :---: | :---: |
| <img src="screenshots/Previsione%20meteo.png" width="260" alt="Previsione meteo"> | <img src="screenshots/Temperatura%20esterna.png" width="320" alt="Temperatura esterna"> | <img src="screenshots/Vento.png" width="320" alt="Vento e bussola"> |

## ✨ Funzionalità principali

- **JavaScript puro:** nessuna libreria esterna richiesta, leggera e veloce.
- **Basata su MQTT:** pensata per stazioni meteo Ecowitt che inviano i dati a Home Assistant tramite MQTT.
- **Dashboard meteo completa:** mostra temperatura e umidità esterne/interne (con percepita, punto di rugiada, VPD e min/max), pressione (relativa e assoluta), vento (velocità, raffiche e bussola in tempo reale), pioggia (intensità, giornaliera, evento, oraria, settimanale, mensile e annuale), radiazione solare, indice UV, fase lunare, alba/tramonto e stato batteria.
- **Tema adattivo:** si integra sia con il tema chiaro che con quello scuro di Home Assistant.
- **Compatibile con HACS:** pronta per essere installata come repository personalizzato tramite HACS.

## 🔧 Prerequisiti e configurazione di Home Assistant

### 1. Invio dati tramite MQTT
La stazione meteo passa i dati a Home Assistant tramite **MQTT**. Prima di aggiungere la card, assicurati che il **broker MQTT** (es. Mosquitto) e l'**integrazione MQTT** siano attivi e ricevano correttamente i sensori della tua stazione Ecowitt.

### 2. Attivare la cronologia dei sensori (`recorder:`) per i grafici
Se nel tuo `configuration.yaml` utilizzi un filtro `recorder:` (con `include:` o `exclude:`), **devi aggiungere esplicitamente i sensori di cui vuoi vedere lo storico e i grafici**, altrimenti Home Assistant non salverà la loro cronologia nel database.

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

*(Sostituisci gli `entity_id` con i nomi reali dei sensori MQTT della tua stazione. Se **non** hai un blocco `recorder:` in `configuration.yaml`, Home Assistant registra già automaticamente la cronologia di tutte le entità.)*

**Importante:** dopo aver modificato `recorder:` in `configuration.yaml`, esegui un **riavvio completo** di Home Assistant (**Strumenti per sviluppatori → YAML → Riavvia → Riavvia Home Assistant**, non il *Riavvio rapido*), altrimenti il database non rilegge le nuove inclusioni.

## 📁 Struttura del repository

```text
HA-ecowitt-weather-station-card/
├── ecowitt-weather-station-card.js   # Card Lovelace (JavaScript puro)
├── hacs.json                         # Metadati per installazione via HACS
├── LICENSE                           # Licenza MIT
├── README.md                         # Documentazione in inglese
├── README.it.md                      # Documentazione in italiano
├── .gitignore
├── screenshots/                      # Immagini di anteprima
└── examples/
    └── lovelace-card.yaml            # Esempio di configurazione YAML Lovelace
```

## 📦 Installazione

### Opzione A — Tramite HACS (Consigliata)
1. Apri **HACS → Frontend → ⋮ → Repository personalizzati**.
2. Inserisci `https://github.com/caste-labs/HA-ecowitt-weather-station-card` e seleziona la categoria **Dashboard**.
3. Clicca su **Scarica** e forza il ricaricamento del browser (`Ctrl + Shift + R`).

*(Ricordati di creare una **Release** su GitHub, es. `v1.0.0`, affinché HACS rilevi correttamente la versione.)*

### Opzione B — Manuale (senza HACS)
1. Copia `ecowitt-weather-station-card.js` in `/config/www/custom-cards/ecowitt-weather-station-card.js`.
2. In Home Assistant vai su **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
3. Inserisci:
   - **URL:** `/local/custom-cards/ecowitt-weather-station-card.js?v=1`
   - **Tipo:** Modulo JavaScript
4. Forza il ricaricamento del browser (`Ctrl + Shift + R`).

## ⚙️ Configurazione

Consulta [examples/lovelace-card.yaml](examples/lovelace-card.yaml) per un esempio YAML pronto all'uso e adatta gli `entity_id` ai sensori MQTT della tua stazione Ecowitt.

## 📄 Licenza

Distribuito con licenza [MIT](LICENSE).
