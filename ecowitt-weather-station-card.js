/**
 * Ecowitt Weather Station Dashboard Card for Home Assistant Lovelace
 * Version: 1.1.0
 *
 * Pure JavaScript Web Component (no build step, no external dependencies).
 * Designed for Ecowitt WS2900 (MQTT or official Ecowitt integration) and
 * compatible with any Ecowitt station via `entity_prefix` or explicit `entities`.
 *
 * Highlights (v1.1.0):
 * - Visual parity with classic Ecowitt light/dark layout (sharp inner grids,
 *   bright pastel palette, crisp dark labels, aligned moon/battery header strip,
 *   centered rainfall rows, 50/50 divided battery table, filled SVG weather icons).
 * - Multi-language support (`auto`, `it`, `en`, `es`, `fr`, `de`, `pt`, `nl`) plus
 *   full custom translation overrides directly in Lovelace YAML (`labels:`).
 * - Complete Lovelace customization: theme override, color palette & custom colors,
 *   border radius, font/compass sizing, unit system conversion (metric/imperial),
 *   decimals, decimal separator, 12h/24h time, relative time style, stale alert,
 *   battery thresholds/inversion, per-entity tap actions, and responsive breakpoints.
 */

const CARD_VERSION = "1.1.0";

const COMPASS_DIRS = [
  "N", "NNE", "NE", "ENE",
  "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW",
  "W", "WNW", "NW", "NNW",
];

const DEFAULT_SECTIONS = [
  "outdoor",
  "indoor",
  "solar",
  "rainfall",
  "wind",
  "pressure",
  "battery",
];

const DEFAULT_RAIN_ITEMS = [
  "eventrain",
  "hourlyrain",
  "weeklyrain",
  "monthlyrain",
  "yearlyrain",
];

const I18N = {
  it: {
    defaultTitle: "Stazione meteo Ecowitt",
    updatedAt: "Dati aggiornati alle",
    ago: "fa",
    sec: "s",
    secLong: "secondo",
    secLongPlural: "secondi",
    min: "min",
    minLong: "minuto",
    minLongPlural: "minuti",
    hr: "h",
    hrLong: "ora",
    hrLongPlural: "ore",
    day: "g",
    dayLong: "giorno",
    dayLongPlural: "giorni",
    outdoor: "Esterno",
    indoor: "Interno",
    temperature: "Temperatura",
    humidity: "Umidità",
    feelsLike: "Percepita",
    dewPoint: "Punto di rugiada",
    vpd: "VPD",
    solarTitle: "Sole e UVI",
    solar: "Rad. Solare",
    uvi: "UVI",
    sunRise: "Alba",
    sunSet: "Tramonto",
    today: "Oggi",
    tomorrow: "Domani",
    rainfall: "Pioggia",
    rainRate: "Intensità /h",
    daily: "Giornaliera",
    event: "Evento",
    hourly: "Oraria",
    weekly: "Settimanale",
    monthly: "Mensile",
    yearly: "Annuale",
    windTitle: "Vento",
    wind: "Vento",
    gust: "Raffica",
    realTime: "Tempo reale",
    pressureTitle: "Pressione",
    relative: "Relativa",
    absolute: "Assoluta",
    batteryTitle: "Batteria",
    sensorArray: "Sensore Esterno",
    battNormal: "Normale",
    battLow: "Batteria scarica",
    battUnknown: "Sconosciuto",
    staleLabel: "Stazione non aggiornata",
    moonPhases: {
      new_moon: "Luna nuova",
      waxing_crescent: "Luna crescente",
      first_quarter: "Primo quarto",
      waxing_gibbous: "Gibbosa crescente",
      full_moon: "Luna piena",
      waning_gibbous: "Gibbosa calante",
      last_quarter: "Ultimo quarto",
      waning_crescent: "Luna calante",
    },
    forecast: {
      rain: "Pioggia in corso",
      storm: "Peggioramento rapido, pioggia o temporali",
      likelyRain: "Nuvoloso, probabile pioggia in arrivo",
      unstable: "Bassa pressione, tempo instabile",
      improving: "In miglioramento, tendenza al sereno",
      fair: "Alta pressione, bel tempo stabile",
      humidSouth: "Venti umidi da Sud, nuvolosità in aumento",
      variable: "Tempo variabile o stabile",
    },
  },
  en: {
    defaultTitle: "Ecowitt Weather Station",
    updatedAt: "Data updated at",
    ago: "ago",
    sec: "s",
    secLong: "second",
    secLongPlural: "seconds",
    min: "m",
    minLong: "minute",
    minLongPlural: "minutes",
    hr: "h",
    hrLong: "hour",
    hrLongPlural: "hours",
    day: "d",
    dayLong: "day",
    dayLongPlural: "days",
    outdoor: "Outdoor",
    indoor: "Indoor",
    temperature: "Temperature",
    humidity: "Humidity",
    feelsLike: "Feels Like",
    dewPoint: "Dew Point",
    vpd: "VPD",
    solarTitle: "Solar and UVI",
    solar: "Solar",
    uvi: "UVI",
    sunRise: "Sun Rise",
    sunSet: "Sun Set",
    today: "Today",
    tomorrow: "Tomorrow",
    rainfall: "Rainfall",
    rainRate: "Rain Rate /hr",
    daily: "Daily",
    event: "Event",
    hourly: "Hourly",
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
    windTitle: "Wind",
    wind: "Wind",
    gust: "Gust",
    realTime: "Real-Time",
    pressureTitle: "Pressure",
    relative: "Relative",
    absolute: "Absolute",
    batteryTitle: "Battery",
    sensorArray: "Sensor Array",
    battNormal: "Normal",
    battLow: "Low Battery",
    battUnknown: "Unknown",
    staleLabel: "Data stale",
    moonPhases: {
      new_moon: "New Moon",
      waxing_crescent: "Waxing Crescent",
      first_quarter: "First Quarter",
      waxing_gibbous: "Waxing Gibbous",
      full_moon: "Full Moon",
      waning_gibbous: "Waning Gibbous",
      last_quarter: "Last Quarter",
      waning_crescent: "Waning Crescent",
    },
    forecast: {
      rain: "Rain in progress",
      storm: "Rapid deterioration, rain or storms",
      likelyRain: "Cloudy, rain likely soon",
      unstable: "Low pressure, unsettled weather",
      improving: "Improving, clearing trend",
      fair: "High pressure, fair & stable",
      humidSouth: "Humid southerly winds, increasing clouds",
      variable: "Partly cloudy or steady",
    },
  },
  es: {
    defaultTitle: "Estación meteorológica Ecowitt",
    updatedAt: "Datos actualizados a las",
    ago: "hace",
    agoPrefix: true,
    sec: "s",
    secLong: "segundo",
    secLongPlural: "segundos",
    min: "min",
    minLong: "minuto",
    minLongPlural: "minutos",
    hr: "h",
    hrLong: "hora",
    hrLongPlural: "horas",
    day: "d",
    dayLong: "día",
    dayLongPlural: "días",
    outdoor: "Exterior",
    indoor: "Interior",
    temperature: "Temperatura",
    humidity: "Humedad",
    feelsLike: "Sensación",
    dewPoint: "Punto de rocío",
    vpd: "VPD",
    solarTitle: "Solar y UVI",
    solar: "Solar",
    uvi: "UVI",
    sunRise: "Amanecer",
    sunSet: "Atardecer",
    today: "Hoy",
    tomorrow: "Mañana",
    rainfall: "Lluvia",
    rainRate: "Intensidad /h",
    daily: "Diaria",
    event: "Evento",
    hourly: "Horaria",
    weekly: "Semanal",
    monthly: "Mensual",
    yearly: "Anual",
    windTitle: "Viento",
    wind: "Viento",
    gust: "Racha",
    realTime: "Tiempo real",
    pressureTitle: "Presión",
    relative: "Relativa",
    absolute: "Absoluta",
    batteryTitle: "Batería",
    sensorArray: "Sensor Exterior",
    battNormal: "Normal",
    battLow: "Batería baja",
    battUnknown: "Desconocido",
    staleLabel: "Datos desactualizados",
    moonPhases: {
      new_moon: "Luna nueva",
      waxing_crescent: "Creciente",
      first_quarter: "Cuarto creciente",
      waxing_gibbous: "Gibosa creciente",
      full_moon: "Luna llena",
      waning_gibbous: "Gibosa menguante",
      last_quarter: "Cuarto menguante",
      waning_crescent: "Menguante",
    },
    forecast: {
      rain: "Lluvia en curso",
      storm: "Empeoramiento rápido, lluvia o tormentas",
      likelyRain: "Nublado, lluvia probable",
      unstable: "Baja presión, tiempo inestable",
      improving: "Mejorando, tendencia a despejar",
      fair: "Alta presión, tiempo estable",
      humidSouth: "Vientos húmedos del Sur, nubes en aumento",
      variable: "Parcialmente nublado o estable",
    },
  },
  fr: {
    defaultTitle: "Station météo Ecowitt",
    updatedAt: "Données mises à jour à",
    ago: "il y a",
    agoPrefix: true,
    sec: "s",
    secLong: "seconde",
    secLongPlural: "secondes",
    min: "min",
    minLong: "minute",
    minLongPlural: "minutes",
    hr: "h",
    hrLong: "heure",
    hrLongPlural: "heures",
    day: "j",
    dayLong: "jour",
    dayLongPlural: "jours",
    outdoor: "Extérieur",
    indoor: "Intérieur",
    temperature: "Température",
    humidity: "Humidité",
    feelsLike: "Ressenti",
    dewPoint: "Point de rosée",
    vpd: "VPD",
    solarTitle: "Solaire et UVI",
    solar: "Solaire",
    uvi: "UVI",
    sunRise: "Lever",
    sunSet: "Coucher",
    today: "Aujourd'hui",
    tomorrow: "Demain",
    rainfall: "Pluie",
    rainRate: "Intensité /h",
    daily: "Journalière",
    event: "Événement",
    hourly: "Horaire",
    weekly: "Hebdo",
    monthly: "Mensuelle",
    yearly: "Annuelle",
    windTitle: "Vent",
    wind: "Vent",
    gust: "Rafale",
    realTime: "Temps réel",
    pressureTitle: "Pression",
    relative: "Relative",
    absolute: "Absolue",
    batteryTitle: "Batterie",
    sensorArray: "Capteur Extérieur",
    battNormal: "Normal",
    battLow: "Batterie faible",
    battUnknown: "Inconnu",
    staleLabel: "Données obsolètes",
    moonPhases: {
      new_moon: "Nouvelle lune",
      waxing_crescent: "Premier croissant",
      first_quarter: "Premier quartier",
      waxing_gibbous: "Gibbeuse croissante",
      full_moon: "Pleine lune",
      waning_gibbous: "Gibbeuse décroissante",
      last_quarter: "Dernier quartier",
      waning_crescent: "Dernier croissant",
    },
    forecast: {
      rain: "Pluie en cours",
      storm: "Dégradation rapide, pluie ou orages",
      likelyRain: "Nuageux, pluie probable",
      unstable: "Basse pression, temps instable",
      improving: "En amélioration, éclaircies",
      fair: "Haute pression, beau temps stable",
      humidSouth: "Vents humides du Sud, nuages en hausse",
      variable: "Temps variable ou stable",
    },
  },
  de: {
    defaultTitle: "Ecowitt Wetterstation",
    updatedAt: "Aktualisiert um",
    ago: "vor",
    agoPrefix: true,
    sec: "s",
    secLong: "Sekunde",
    secLongPlural: "Sekunden",
    min: "min",
    minLong: "Minute",
    minLongPlural: "Minuten",
    hr: "h",
    hrLong: "Stunde",
    hrLongPlural: "Stunden",
    day: "T",
    dayLong: "Tag",
    dayLongPlural: "Tagen",
    outdoor: "Außen",
    indoor: "Innen",
    temperature: "Temperatur",
    humidity: "Luftfeuchte",
    feelsLike: "Gefühlt",
    dewPoint: "Taupunkt",
    vpd: "VPD",
    solarTitle: "Solar und UVI",
    solar: "Solar",
    uvi: "UVI",
    sunRise: "Sonnenaufg.",
    sunSet: "Sonnenunterg.",
    today: "Heute",
    tomorrow: "Morgen",
    rainfall: "Regen",
    rainRate: "Regenrate /h",
    daily: "Täglich",
    event: "Ereignis",
    hourly: "Stündlich",
    weekly: "Wöchentlich",
    monthly: "Monatlich",
    yearly: "Jährlich",
    windTitle: "Wind",
    wind: "Wind",
    gust: "Böe",
    realTime: "Echtzeit",
    pressureTitle: "Luftdruck",
    relative: "Relativ",
    absolute: "Absolut",
    batteryTitle: "Batterie",
    sensorArray: "Außensensor",
    battNormal: "Normal",
    battLow: "Batterie schwach",
    battUnknown: "Unbekannt",
    staleLabel: "Daten veraltet",
    moonPhases: {
      new_moon: "Neumond",
      waxing_crescent: "Zun. Sichel",
      first_quarter: "Erstes Viertel",
      waxing_gibbous: "Zun. Mond",
      full_moon: "Vollmond",
      waning_gibbous: "Abn. Mond",
      last_quarter: "Letztes Viertel",
      waning_crescent: "Abn. Sichel",
    },
    forecast: {
      rain: "Regen",
      storm: "Rasche Verschlechterung, Regen/Gewitter",
      likelyRain: "Bewölkt, Regen wahrscheinlich",
      unstable: "Tiefdruck, unbeständig",
      improving: "Besserung, aufklarend",
      fair: "Hochdruck, stabiles schönes Wetter",
      humidSouth: "Feuchte Südwinde, zunehmend bewölkt",
      variable: "Wechselhaft oder beständig",
    },
  },
  pt: {
    defaultTitle: "Estação Meteorológica Ecowitt",
    updatedAt: "Dados atualizados às",
    ago: "há",
    agoPrefix: true,
    sec: "s",
    secLong: "segundo",
    secLongPlural: "segundos",
    min: "min",
    minLong: "minuto",
    minLongPlural: "minutos",
    hr: "h",
    hrLong: "hora",
    hrLongPlural: "horas",
    day: "d",
    dayLong: "dia",
    dayLongPlural: "dias",
    outdoor: "Exterior",
    indoor: "Interior",
    temperature: "Temperatura",
    humidity: "Umidade",
    feelsLike: "Sensação",
    dewPoint: "Ponto de orvalho",
    vpd: "VPD",
    solarTitle: "Solar e UVI",
    solar: "Solar",
    uvi: "UVI",
    sunRise: "Nascer do sol",
    sunSet: "Pôr do sol",
    today: "Hoje",
    tomorrow: "Amanhã",
    rainfall: "Chuva",
    rainRate: "Taxa /h",
    daily: "Diária",
    event: "Evento",
    hourly: "Horária",
    weekly: "Semanal",
    monthly: "Mensal",
    yearly: "Anual",
    windTitle: "Vento",
    wind: "Vento",
    gust: "Rajada",
    realTime: "Tempo real",
    pressureTitle: "Pressão",
    relative: "Relativa",
    absolute: "Absoluta",
    batteryTitle: "Bateria",
    sensorArray: "Sensor Exterior",
    battNormal: "Normal",
    battLow: "Bateria fraca",
    battUnknown: "Desconhecido",
    staleLabel: "Dados desatualizados",
    moonPhases: {
      new_moon: "Lua nova",
      waxing_crescent: "Crescente",
      first_quarter: "Quarto crescente",
      waxing_gibbous: "Gibosa crescente",
      full_moon: "Lua cheia",
      waning_gibbous: "Gibosa minguante",
      last_quarter: "Quarto minguante",
      waning_crescent: "Minguante",
    },
    forecast: {
      rain: "Chuva em andamento",
      storm: "Piora rápida, chuva ou tempestades",
      likelyRain: "Nublado, chuva provável",
      unstable: "Baixa pressão, tempo instável",
      improving: "Melhorando, tendência de céu limpo",
      fair: "Alta pressão, tempo bom e estável",
      humidSouth: "Ventos úmidos do Sul, nuvens em aumento",
      variable: "Parcialmente nublado ou estável",
    },
  },
  nl: {
    defaultTitle: "Ecowitt Weerstation",
    updatedAt: "Bijgewerkt om",
    ago: "geleden",
    sec: "s",
    secLong: "seconde",
    secLongPlural: "seconden",
    min: "min",
    minLong: "minuut",
    minLongPlural: "minuten",
    hr: "u",
    hrLong: "uur",
    hrLongPlural: "uren",
    day: "d",
    dayLong: "dag",
    dayLongPlural: "dagen",
    outdoor: "Buiten",
    indoor: "Binnen",
    temperature: "Temperatuur",
    humidity: "Luchtvochtigheid",
    feelsLike: "Gevoels.",
    dewPoint: "Dauwpunt",
    vpd: "VPD",
    solarTitle: "Zon en UVI",
    solar: "Zon",
    uvi: "UVI",
    sunRise: "Zonsopg.",
    sunSet: "Zonsonderg.",
    today: "Vandaag",
    tomorrow: "Morgen",
    rainfall: "Neerslag",
    rainRate: "Intensiteit /u",
    daily: "Dag",
    event: "Gebeurtenis",
    hourly: "Uur",
    weekly: "Week",
    monthly: "Maand",
    yearly: "Jaar",
    windTitle: "Wind",
    wind: "Wind",
    gust: "Vlaag",
    realTime: "Actueel",
    pressureTitle: "Luchtdruk",
    relative: "Relatief",
    absolute: "Absoluut",
    batteryTitle: "Batterij",
    sensorArray: "Buitensensor",
    battNormal: "Normaal",
    battLow: "Batterij laag",
    battUnknown: "Onbekend",
    staleLabel: "Gegevens verouderd",
    moonPhases: {
      new_moon: "Nieuwe maan",
      waxing_crescent: "Wassende sikkel",
      first_quarter: "Eerste kwartier",
      waxing_gibbous: "Wassende maan",
      full_moon: "Volle maan",
      waning_gibbous: "Afnemende maan",
      last_quarter: "Laatste kwartier",
      waning_crescent: "Afnemende sikkel",
    },
    forecast: {
      rain: "Regen",
      storm: "Snelle verslechtering, regen/onweer",
      likelyRain: "Bewolkt, regen waarschijnlijk",
      unstable: "Lagedruk, wisselvallig",
      improving: "Verbetering, opklaringen",
      fair: "Hogedruk, stabiel mooi weer",
      humidSouth: "Vochtige zuidenwind, meer bewolking",
      variable: "Wisselvallig of stabiel",
    },
  },
};

const LABEL_ALIASES = {
  default_title: "defaultTitle",
  updated_at: "updatedAt",
  ago_prefix: "agoPrefix",
  sec_long: "secLong",
  sec_long_plural: "secLongPlural",
  min_long: "minLong",
  min_long_plural: "minLongPlural",
  hr_long: "hrLong",
  hr_long_plural: "hrLongPlural",
  day_long: "dayLong",
  day_long_plural: "dayLongPlural",
  feels_like: "feelsLike",
  dew_point: "dewPoint",
  solar_title: "solarTitle",
  sun_rise: "sunRise",
  sun_set: "sunSet",
  rain_rate: "rainRate",
  wind_title: "windTitle",
  real_time: "realTime",
  pressure_title: "pressureTitle",
  battery_title: "batteryTitle",
  sensor_array: "sensorArray",
  batt_normal: "battNormal",
  batt_low: "battLow",
  batt_unknown: "battUnknown",
  stale_label: "staleLabel",
};

const MOON_ICONS = {
  new_moon: "mdi:moon-new",
  waxing_crescent: "mdi:moon-waxing-crescent",
  first_quarter: "mdi:moon-first-quarter",
  waxing_gibbous: "mdi:moon-waxing-gibbous",
  full_moon: "mdi:moon-full",
  waning_gibbous: "mdi:moon-waning-gibbous",
  last_quarter: "mdi:moon-last-quarter",
  waning_crescent: "mdi:moon-waning-crescent",
};

const FORECAST_EMOJIS = {
  "mdi:weather-sunny": "☀️",
  "mdi:weather-clear-night": "🌙",
  "mdi:weather-night": "🌙",
  "mdi:weather-partly-cloudy": "⛅",
  "mdi:weather-night-partly-cloudy": "☁️",
  "mdi:weather-cloudy": "☁️",
  "mdi:weather-fog": "🌫️",
  "mdi:weather-hail": "🌨️",
  "mdi:weather-rainy": "🌧️",
  "mdi:weather-pouring": "🌧️",
  "mdi:weather-partly-rainy": "🌦️",
  "mdi:weather-lightning": "🌩️",
  "mdi:weather-lightning-rainy": "⛈️",
  "mdi:weather-snowy": "❄️",
  "mdi:weather-snowy-rainy": "🌨️",
  "mdi:weather-windy": "💨",
};

const FORECAST_COLORS = {
  "mdi:weather-sunny": "#f5b800",
  "mdi:weather-clear-night": "#7986cb",
  "mdi:weather-night": "#7986cb",
  "mdi:weather-partly-cloudy": "#f59e0b",
  "mdi:weather-cloudy": "#78909c",
  "mdi:weather-fog": "#90a4ae",
  "mdi:weather-rainy": "#42a5f5",
  "mdi:weather-pouring": "#1e88e5",
  "mdi:weather-partly-rainy": "#42a5f5",
  "mdi:weather-lightning": "#ffb300",
  "mdi:weather-lightning-rainy": "#ef6c00",
  "mdi:weather-snowy": "#64b5f6",
  "mdi:weather-snowy-rainy": "#64b5f6",
  "mdi:weather-windy": "#4db6ac",
};

const ENTITY_SUFFIXES = {
  // Outdoor
  temp: ["sensor", "temp"],
  temp_hourly_change: ["sensor", "temp_hourly_change"],
  temp_daily_max: ["sensor", "temp_daily_max"],
  temp_daily_min: ["sensor", "temp_daily_min"],
  humidity: ["sensor", "humidity"],
  humidity_daily_max: ["sensor", "humidity_daily_max"],
  humidity_daily_min: ["sensor", "humidity_daily_min"],
  feelslike: ["sensor", "feelslike"],
  dewpoint: ["sensor", "dewpoint"],
  vpd: ["sensor", "vpd"],
  vpd_kpa: ["sensor", "vpd_kpa"],
  // Indoor
  tempin: ["sensor", "tempin"],
  tempin_hourly_change: ["sensor", "tempin_hourly_change"],
  tempin_daily_max: ["sensor", "tempin_daily_max"],
  tempin_daily_min: ["sensor", "tempin_daily_min"],
  humidityin: ["sensor", "humidityin"],
  humidityin_daily_max: ["sensor", "humidityin_daily_max"],
  humidityin_daily_min: ["sensor", "humidityin_daily_min"],
  feelslike_indoor: ["sensor", "feelslike_indoor"],
  dewpoint_indoor: ["sensor", "dewpoint_indoor"],
  // Solar & UVI
  solarradiation: ["sensor", "solarradiation"],
  solarradiation_daily_max: ["sensor", "solarradiation_daily_max"],
  uv: ["sensor", "uv"],
  uv_daily_max: ["sensor", "uv_daily_max"],
  // Rainfall
  rainrate: ["sensor", "rainrate"],
  dailyrain: ["sensor", "dailyrain"],
  eventrain: ["sensor", "eventrain"],
  hourlyrain: ["sensor", "hourlyrain"],
  weeklyrain: ["sensor", "weeklyrain"],
  monthlyrain: ["sensor", "monthlyrain"],
  yearlyrain: ["sensor", "yearlyrain"],
  // Wind
  windspeed: ["sensor", "windspeed"],
  windspeed_daily_max: ["sensor", "windspeed_daily_max"],
  windgust: ["sensor", "windgust"],
  maxdailygust: ["sensor", "maxdailygust"],
  maxdailygust_time: ["sensor", "maxdailygust_time"],
  winddir: ["sensor", "winddir"],
  winddir_name: ["sensor", "winddir_name"],
  // Pressure
  baromrel: ["sensor", "baromrel"],
  baromrel_hourly_change: ["sensor", "baromrel_hourly_change"],
  baromrel_daily_max: ["sensor", "baromrel_daily_max"],
  baromrel_daily_min: ["sensor", "baromrel_daily_min"],
  baromabs: ["sensor", "baromabs"],
  baromabs_hourly_change: ["sensor", "baromabs_hourly_change"],
  baromabs_daily_max: ["sensor", "baromabs_daily_max"],
  baromabs_daily_min: ["sensor", "baromabs_daily_min"],
  // Diagnostics & forecast
  runtime: ["sensor", "runtime"],
  forecast: ["sensor", "local_forecast"],
  battery: ["binary_sensor", "wh65batt"],
};

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidState(stateObj) {
  if (!stateObj) return false;
  const s = stateObj.state;
  return s !== undefined && s !== null && s !== "" && s !== "unknown" && s !== "unavailable";
}

function toNum(stateObj) {
  if (!isValidState(stateObj)) return null;
  const n = parseFloat(stateObj.state);
  return Number.isFinite(n) ? n : null;
}

function clampNum(value, fallback, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function normalizeUnitToken(u) {
  return String(u || "").trim().toLowerCase().replace(/\s+/g, "");
}

function convertTemp(val, fromUnit, toUnit, isDelta = false) {
  if (val === null || !Number.isFinite(val)) return null;
  const f = normalizeUnitToken(fromUnit);
  const t = normalizeUnitToken(toUnit);
  if (!f || !t || f === t) return val;
  const fromF = f === "°f" || f === "f";
  const toF = t === "°f" || t === "f";
  if (fromF === toF) return val;
  if (isDelta) return toF ? val * 1.8 : val / 1.8;
  return toF ? val * 1.8 + 32 : (val - 32) / 1.8;
}

function convertWind(val, fromUnit, toUnit) {
  if (val === null || !Number.isFinite(val)) return null;
  const f = normalizeUnitToken(fromUnit);
  const t = normalizeUnitToken(toUnit);
  if (!f || !t || f === t) return val;
  const toKmh = (v, u) => {
    if (u === "mph" || u === "mi/h") return v * 1.609344;
    if (u === "m/s" || u === "mps") return v * 3.6;
    if (u === "kn" || u === "kt" || u === "kts" || u === "knots") return v * 1.852;
    return v;
  };
  const fromKmh = (v, u) => {
    if (u === "mph" || u === "mi/h") return v / 1.609344;
    if (u === "m/s" || u === "mps") return v / 3.6;
    if (u === "kn" || u === "kt" || u === "kts" || u === "knots") return v / 1.852;
    return v;
  };
  return fromKmh(toKmh(val, f), t);
}

function convertPressure(val, fromUnit, toUnit) {
  if (val === null || !Number.isFinite(val)) return null;
  const f = normalizeUnitToken(fromUnit);
  const t = normalizeUnitToken(toUnit);
  if (!f || !t || f === t) return val;
  const toHpa = (v, u) => {
    if (u === "inhg") return v * 33.8638866667;
    if (u === "mmhg") return v * 1.33322387415;
    if (u === "kpa") return v * 10;
    if (u === "psi") return v * 68.9475729;
    return v;
  };
  const fromHpa = (v, u) => {
    if (u === "inhg") return v / 33.8638866667;
    if (u === "mmhg") return v / 1.33322387415;
    if (u === "kpa") return v / 10;
    if (u === "psi") return v / 68.9475729;
    return v;
  };
  return fromHpa(toHpa(val, f), t);
}

function convertRain(val, fromUnit, toUnit) {
  if (val === null || !Number.isFinite(val)) return null;
  const f = normalizeUnitToken(fromUnit);
  const t = normalizeUnitToken(toUnit);
  if (!f || !t || f === t) return val;
  const fromIn = f === "in" || f === "inch" || f === "inches";
  const toIn = t === "in" || t === "inch" || t === "inches";
  if (fromIn === toIn) return val;
  return toIn ? val / 25.4 : val * 25.4;
}

function convertVpd(val, fromUnit, toUnit) {
  if (val === null || !Number.isFinite(val)) return null;
  const f = normalizeUnitToken(fromUnit);
  const t = normalizeUnitToken(toUnit);
  if (!f || !t || f === t) return val;
  const toKpa = (v, u) => {
    if (u === "inhg") return v * 3.3863886667;
    if (u === "hpa" || u === "mbar") return v / 10;
    if (u === "pa") return v / 1000;
    return v;
  };
  const fromKpa = (v, u) => {
    if (u === "inhg") return v / 3.3863886667;
    if (u === "hpa" || u === "mbar") return v * 10;
    if (u === "pa") return v * 1000;
    return v;
  };
  return fromKpa(toKpa(val, f), t);
}

function calcDewPointC(tempC, rh) {
  if (tempC === null || rh === null || rh <= 0) return null;
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(rh / 100);
  const dp = (b * alpha) / (a - alpha);
  return Number.isFinite(dp) ? dp : null;
}

function calcHeatIndexC(tempC, rh) {
  if (tempC === null || rh === null) return null;
  if (tempC < 26.7 || rh < 40) return tempC;
  const tf = tempC * 1.8 + 32;
  const hi =
    -42.379 +
    2.04901523 * tf +
    10.14333127 * rh -
    0.22475541 * tf * rh -
    0.00683783 * tf * tf -
    0.05481717 * rh * rh +
    0.00122874 * tf * tf * rh +
    0.00085282 * tf * rh * rh -
    0.00000199 * tf * tf * rh * rh;
  return (hi - 32) / 1.8;
}

function calcVpdKpa(tempC, rh) {
  if (tempC === null || rh === null) return null;
  const svp = 0.61078 * Math.exp((17.27 * tempC) / (tempC + 237.3));
  const vpd = svp * (1 - rh / 100);
  return Number.isFinite(vpd) ? Math.max(0, vpd) : null;
}

function degToCompass(deg) {
  if (deg === null || !Number.isFinite(deg)) return "--";
  const norm = ((deg % 360) + 360) % 360;
  return COMPASS_DIRS[Math.floor((norm + 11.25) / 22.5) % 16];
}

function calcMoonPhaseKey(date = new Date()) {
  const age = (((date.getTime() / 1000) - 947182440) / 86400) % 29.53058867;
  const normAge = age < 0 ? age + 29.53058867 : age;
  if (normAge < 1.85) return "new_moon";
  if (normAge < 5.54) return "waxing_crescent";
  if (normAge < 9.23) return "first_quarter";
  if (normAge < 12.92) return "waxing_gibbous";
  if (normAge < 16.61) return "full_moon";
  if (normAge < 20.30) return "waning_gibbous";
  if (normAge < 23.99) return "last_quarter";
  if (normAge < 27.68) return "waning_crescent";
  return "new_moon";
}

function normalizePrefix(raw) {
  let clean = String(raw || "ws2900").trim();
  if (clean.includes(".")) {
    clean = clean.split(".").slice(1).join(".");
  }
  return clean.replace(/_+$/, "") || "ws2900";
}

function normalizeCustomLabels(raw) {
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  for (const [key, val] of Object.entries(raw)) {
    const mapped = LABEL_ALIASES[key] || key;
    if (mapped === "moonPhases" || mapped === "moon_phases") {
      if (val && typeof val === "object") {
        out.moonPhases = { ...(out.moonPhases || {}), ...val };
      }
    } else if (mapped === "forecast") {
      if (val && typeof val === "object") {
        out.forecast = { ...(out.forecast || {}), ...val };
      }
    } else if (val !== undefined && val !== null) {
      out[mapped] = val;
    }
  }
  return out;
}

function renderWeatherSvg(iconName, size) {
  const s = Math.round(size);
  const stroke = "#1a1a1a";
  switch (iconName) {
    case "mdi:weather-sunny": {
      const rays = [];
      const count = 12;
      for (let i = 0; i < count; i++) {
        const a1 = ((i * 360) / count) * (Math.PI / 180);
        const a2 = (((i + 0.5) * 360) / count) * (Math.PI / 180);
        const rOuter = 21.5;
        const rInner = 15.2;
        rays.push(`${(24 + rOuter * Math.cos(a1)).toFixed(1)},${(24 + rOuter * Math.sin(a1)).toFixed(1)}`);
        rays.push(`${(24 + rInner * Math.cos(a2)).toFixed(1)},${(24 + rInner * Math.sin(a2)).toFixed(1)}`);
      }
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="${rays.join(" ")}" fill="#ffd600" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" />
        <circle cx="24" cy="24" r="11.2" fill="#ffe033" stroke="${stroke}" stroke-width="1.4" />
      </svg>`;
    }
    case "mdi:weather-partly-cloudy":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="19" cy="18" r="8.5" fill="#ffd600" stroke="${stroke}" stroke-width="1.8" />
        <path d="M16 35h18.5a6.5 6.5 0 0 0 1-12.9A8.5 8.5 0 0 0 19 20a6 6 0 0 0-3 15z" fill="#eceff1" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
      </svg>`;
    case "mdi:weather-cloudy":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13.5 34h21.5a6.8 6.8 0 0 0 1-13.5A9 9 0 0 0 18.6 18a6.8 6.8 0 0 0-5.1 16z" fill="#cfd8dc" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
      </svg>`;
    case "mdi:weather-rainy":
    case "mdi:weather-pouring":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13 28.5h22a6.2 6.2 0 0 0 .9-12.3A8.4 8.4 0 0 0 19.6 14a6.2 6.2 0 0 0-6.6 14.5z" fill="#b0bec5" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
        <line x1="17" y1="33" x2="14.5" y2="41" stroke="#29b6f6" stroke-width="2.6" stroke-linecap="round" />
        <line x1="25" y1="33" x2="22.5" y2="41" stroke="#29b6f6" stroke-width="2.6" stroke-linecap="round" />
        <line x1="33" y1="33" x2="30.5" y2="41" stroke="#29b6f6" stroke-width="2.6" stroke-linecap="round" />
      </svg>`;
    case "mdi:weather-partly-rainy":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="18" cy="16" r="7" fill="#ffd600" stroke="${stroke}" stroke-width="1.6" />
        <path d="M14 29h20a6 6 0 0 0 .9-11.9A8 8 0 0 0 19.4 15a5.8 5.8 0 0 0-5.4 14z" fill="#cfd8dc" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
        <line x1="19" y1="33.5" x2="17" y2="40.5" stroke="#29b6f6" stroke-width="2.5" stroke-linecap="round" />
        <line x1="28" y1="33.5" x2="26" y2="40.5" stroke="#29b6f6" stroke-width="2.5" stroke-linecap="round" />
      </svg>`;
    case "mdi:weather-lightning-rainy":
    case "mdi:weather-lightning":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13 27.5h22a6.2 6.2 0 0 0 .9-12.3A8.4 8.4 0 0 0 19.6 13a6.2 6.2 0 0 0-6.6 14.5z" fill="#90a4ae" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
        <polygon points="25,26 19,35 24,35 21.5,43 30.5,32.5 25.5,32.5" fill="#ffd600" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" />
        <line x1="14.5" y1="32" x2="12.5" y2="39" stroke="#29b6f6" stroke-width="2.4" stroke-linecap="round" />
        <line x1="34.5" y1="32" x2="32.5" y2="39" stroke="#29b6f6" stroke-width="2.4" stroke-linecap="round" />
      </svg>`;
    case "mdi:weather-fog":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13 25h22a6 6 0 0 0 .8-11.9A8 8 0 0 0 20 11.2a6 6 0 0 0-7 13.8z" fill="#cfd8dc" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
        <line x1="11" y1="31" x2="37" y2="31" stroke="#78909c" stroke-width="2.6" stroke-linecap="round" />
        <line x1="14" y1="37" x2="34" y2="37" stroke="#90a4ae" stroke-width="2.6" stroke-linecap="round" />
      </svg>`;
    case "mdi:weather-snowy":
    case "mdi:weather-snowy-rainy":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13 28h22a6.2 6.2 0 0 0 .9-12.3A8.4 8.4 0 0 0 19.6 13.5a6.2 6.2 0 0 0-6.6 14.5z" fill="#cfd8dc" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
        <circle cx="17" cy="35" r="2.2" fill="#81d4fa" stroke="${stroke}" stroke-width="1" />
        <circle cx="24.5" cy="39" r="2.2" fill="#81d4fa" stroke="${stroke}" stroke-width="1" />
        <circle cx="31.5" cy="35" r="2.2" fill="#81d4fa" stroke="${stroke}" stroke-width="1" />
      </svg>`;
    case "mdi:weather-clear-night":
    case "mdi:weather-night":
      return `<svg class="ec-weather-svg" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M31.5 31.8A12 12 0 0 1 19.8 11.2a12.8 12.8 0 1 0 15.8 18.8 12 12 0 0 1-4.1 1.8z" fill="#ffd54f" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" />
      </svg>`;
    default:
      return null;
  }
}

class EcowittDashboardCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._lastSig = "";
    this._clockTimer = null;
    this._mediaQuery = null;
    this._onThemeChange = null;
  }

  static getStubConfig() {
    return {
      title: "Stazione meteo Ecowitt",
      entity_prefix: "sensor.ws2900_",
      layout: "full",
      language: "auto",
      ecowitt_labels: true,
      color_palette: "ecowitt",
      forecast_icon_style: "svg",
      forecast_icon_size: 32,
      relative_time_style: "long",
      sun_day_mode: "auto",
      show_header: true,
      show_forecast: true,
      auto_forecast: true,
      show_updated: true,
      show_border: true,
      transparent: false,
      inner_border_radius: 0,
      rain_list_align: "center",
      battery_table_divider: true,
      sections: [
        "outdoor",
        "indoor",
        "solar",
        "rainfall",
        "wind",
        "pressure",
        "battery",
      ],
    };
  }

  setConfig(config = {}) {
    const prefixBase = normalizePrefix(config.entity_prefix || "sensor.ws2900_");
    const explicitEntities = config.entities && typeof config.entities === "object"
      ? config.entities
      : {};

    const entities = {};
    for (const [key, [domain, suffix]] of Object.entries(ENTITY_SUFFIXES)) {
      if (typeof explicitEntities[key] === "string" && explicitEntities[key].trim()) {
        entities[key] = explicitEntities[key].trim();
      } else {
        entities[key] = `${domain}.${prefixBase}_${suffix}`;
      }
    }

    entities.sun = typeof explicitEntities.sun === "string" && explicitEntities.sun.trim()
      ? explicitEntities.sun.trim()
      : "sun.sun";
    entities.moon = typeof explicitEntities.moon === "string" && explicitEntities.moon.trim()
      ? explicitEntities.moon.trim()
      : "sensor.moon_phase";

    const layout = config.layout === "single" || config.section ? "single" : "full";
    const section = config.section ? String(config.section).toLowerCase() : null;
    if (layout === "single" && !["header", ...DEFAULT_SECTIONS].includes(section)) {
      throw new Error(
        `Invalid section "${section}". Use one of: header, ${DEFAULT_SECTIONS.join(", ")}.`
      );
    }

    let sections = Array.isArray(config.sections)
      ? config.sections.map((s) => String(s).toLowerCase()).filter((s) => DEFAULT_SECTIONS.includes(s))
      : [...DEFAULT_SECTIONS];
    if (sections.length === 0) sections = [...DEFAULT_SECTIONS];

    if (config.show_outdoor === false) sections = sections.filter((s) => s !== "outdoor");
    if (config.show_indoor === false) sections = sections.filter((s) => s !== "indoor");
    if (config.show_solar === false) sections = sections.filter((s) => s !== "solar");
    if (config.show_rainfall === false) sections = sections.filter((s) => s !== "rainfall");
    if (config.show_wind === false) sections = sections.filter((s) => s !== "wind");
    if (config.show_pressure === false) sections = sections.filter((s) => s !== "pressure");
    if (config.show_battery === false) sections = sections.filter((s) => s !== "battery");

    const rainItems = Array.isArray(config.show_rain_items)
      ? config.show_rain_items.map((r) => String(r).toLowerCase()).filter((r) => DEFAULT_RAIN_ITEMS.includes(r))
      : [...DEFAULT_RAIN_ITEMS];

    const rawBatteries = Array.isArray(config.battery_sensors)
      ? config.battery_sensors
      : null;

    const columns = Number(config.columns);
    const validColumns = Number.isFinite(columns) && columns >= 1 && columns <= 4
      ? Math.round(columns)
      : null;

    const rawLang = typeof config.language === "string" ? config.language.trim().toLowerCase() : "auto";
    const language = rawLang || "auto";

    const rawTheme = String(config.theme || "auto").toLowerCase();
    const theme = rawTheme === "light" || rawTheme === "dark" ? rawTheme : "auto";

    const rawPalette = String(config.color_palette || "ecowitt").toLowerCase();
    const colorPalette = rawPalette === "high_contrast" ? "high_contrast" : "ecowitt";

    const rawIconStyle = String(config.forecast_icon_style || "svg").toLowerCase();
    const forecastIconStyle = ["svg", "emoji", "mdi_colored", "mdi"].includes(rawIconStyle)
      ? rawIconStyle
      : "svg";

    const rawRelStyle = String(config.relative_time_style || "long").toLowerCase();
    const relativeTimeStyle = rawRelStyle === "short" ? "short" : "long";

    const rawSunDay = String(config.sun_day_mode || "auto").toLowerCase();
    const sunDayMode = ["auto", "today", "hidden"].includes(rawSunDay) ? rawSunDay : "auto";

    const rawRainAlign = String(config.rain_list_align || "center").toLowerCase();
    const rainListAlign = rawRainAlign === "space_between" ? "space_between" : "center";

    const rawMoonPlacement = String(config.moon_placement || "above").toLowerCase();
    const moonPlacement = rawMoonPlacement === "inside" ? "inside" : "above";

    const rawUnitSystem = String(config.unit_system || "auto").toLowerCase();
    const unitSystem = ["auto", "metric", "imperial"].includes(rawUnitSystem) ? rawUnitSystem : "auto";

    const rawTrendColors = String(config.trend_colors || "accent").toLowerCase();
    const trendColors = rawTrendColors === "directional" ? "directional" : "accent";

    const customLabels = normalizeCustomLabels(config.labels || config.custom_labels);

    const breakpoints = config.breakpoints && typeof config.breakpoints === "object"
      ? {
          tablet: clampNum(config.breakpoints.tablet, 1120, 480, 2000),
          mobile: clampNum(config.breakpoints.mobile, 560, 280, 1200),
        }
      : { tablet: 1120, mobile: 560 };

    const decimalsCfg = config.decimals && typeof config.decimals === "object"
      ? config.decimals
      : {};

    this._config = {
      title: typeof config.title === "string" ? config.title.trim() : "",
      language,
      customLabels,
      ecowittLabels: config.ecowitt_labels !== false,
      layout,
      section,
      sections,
      columns: validColumns,
      breakpoints,
      entities,
      updateEntity: typeof config.update_entity === "string" ? config.update_entity.trim() : "",
      batterySensors: rawBatteries,
      batteryLowThreshold: clampNum(config.battery_low_threshold, 20, 1, 99),
      batteryTableDivider: config.battery_table_divider !== false,
      showBatterySummary: config.show_battery_summary !== false,
      rainItems: rainItems.length > 0 ? rainItems : [...DEFAULT_RAIN_ITEMS],
      rainListAlign,
      showHeader: config.show_header !== false,
      showForecast: config.show_forecast !== false,
      autoForecast: config.auto_forecast !== false,
      showUpdated: config.show_updated !== false,
      showSeconds: config.show_seconds !== false,
      showBorder: config.show_border !== false,
      showInnerBorders: config.show_inner_borders !== false,
      showShadow: Boolean(config.show_shadow),
      showMoon: config.show_moon !== false,
      showSun: config.show_sun !== false,
      showTrends: config.show_trends !== false,
      showMinMax: config.show_minmax !== false,
      showCompassTicks: Boolean(config.show_compass_ticks),
      hideUnavailableSections: Boolean(config.hide_unavailable_sections),
      transparent: Boolean(config.transparent),
      compact: Boolean(config.compact),
      theme,
      colorPalette,
      colors: config.colors && typeof config.colors === "object" ? config.colors : {},
      trendColors,
      innerBorderRadius: clampNum(config.inner_border_radius, 0, 0, 24),
      cardBorderRadius: config.card_border_radius !== undefined
        ? clampNum(config.card_border_radius, 12, 0, 32)
        : null,
      titleSize: clampNum(config.title_size, 21, 14, 42),
      valueSize: clampNum(config.value_size, 30, 18, 48),
      windValueSize: clampNum(config.wind_value_size, 28, 16, 44),
      compassSize: clampNum(config.compass_size, 152, 96, 240),
      panelMinHeight: clampNum(config.panel_min_height, 204, 130, 360),
      gridGap: clampNum(config.grid_gap, 12, 0, 32),
      unitSystem,
      units: config.units && typeof config.units === "object" ? config.units : {},
      vpdUnit: typeof config.vpd_unit === "string" ? config.vpd_unit.trim() : "kPa",
      pressureTrendSuffix: typeof config.pressure_trend_suffix === "string"
        ? config.pressure_trend_suffix
        : "",
      decimalSeparator: config.decimal_separator === "," ? "," : ".",
      decimals: {
        temp: clampNum(decimalsCfg.temp, 1, 0, 3),
        humidity: clampNum(decimalsCfg.humidity, 0, 0, 2),
        vpd: clampNum(decimalsCfg.vpd, 3, 0, 4),
        solar: clampNum(decimalsCfg.solar, 1, 0, 2),
        uv: clampNum(decimalsCfg.uv, 0, 0, 2),
        rain: clampNum(decimalsCfg.rain, 1, 0, 3),
        wind: clampNum(decimalsCfg.wind, 1, 0, 2),
        pressure: clampNum(decimalsCfg.pressure, 1, 0, 3),
      },
      timeFormat: config.time_format === "12h" ? "12h" : "24h",
      relativeTimeStyle,
      sunDayMode,
      moonPlacement,
      forecastIconStyle,
      forecastIconSize: clampNum(config.forecast_icon_size, 32, 18, 64),
      forecastIconColor: typeof config.forecast_icon_color === "string"
        ? config.forecast_icon_color.trim()
        : "",
      forecastCustomMap: config.forecast_custom_map && typeof config.forecast_custom_map === "object"
        ? config.forecast_custom_map
        : {},
      staleThresholdMinutes: clampNum(config.stale_threshold_minutes, 0, 0, 10080),
      refreshInterval: clampNum(config.refresh_interval, 5, 1, 60),
      tapActionMoreInfo: config.tap_action_more_info !== false,
      clickActions: config.click_actions && typeof config.click_actions === "object"
        ? config.click_actions
        : {},
      debugMode: Boolean(config.debug_mode),
    };

    if (this._config.debugMode) {
      console.info("[ecowitt-dashboard-card] Resolved config:", this._config);
    }

    this._restartTimer();
    this._lastSig = "";
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    const sig = this._computeSignature();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render();
    }
  }

  _restartTimer() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    const intervalMs = (this._config?.refreshInterval || 5) * 1000;
    this._clockTimer = setInterval(() => {
      if (this._hass && this._config && this._needsHeader()) {
        this._updateTimestampOnly();
      }
    }, intervalMs);
  }

  connectedCallback() {
    this._mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)") || null;
    if (this._mediaQuery) {
      this._onThemeChange = () => this._updateThemeAttr();
      if (this._mediaQuery.addEventListener) {
        this._mediaQuery.addEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.addListener) {
        this._mediaQuery.addListener(this._onThemeChange);
      }
    }
    this._restartTimer();
  }

  disconnectedCallback() {
    if (this._clockTimer) {
      clearInterval(this._clockTimer);
      this._clockTimer = null;
    }
    if (this._mediaQuery && this._onThemeChange) {
      if (this._mediaQuery.removeEventListener) {
        this._mediaQuery.removeEventListener("change", this._onThemeChange);
      } else if (this._mediaQuery.removeListener) {
        this._mediaQuery.removeListener(this._onThemeChange);
      }
      this._onThemeChange = null;
    }
  }

  getCardSize() {
    if (!this._config) return 4;
    if (this._config.layout === "single") {
      return this._config.section === "header" ? 2 : 4;
    }
    return this._config.sections.length > 4 ? 8 : 5;
  }

  getGridOptions() {
    if (!this._config || this._config.layout === "full" || this._config.section === "header") {
      return { columns: "full", rows: "auto" };
    }
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  _needsHeader() {
    if (!this._config) return false;
    return this._config.layout === "single"
      ? this._config.section === "header"
      : this._config.showHeader;
  }

  _getLang() {
    const cfg = this._config?.language || "auto";
    if (cfg !== "auto") {
      if (I18N[cfg]) return cfg;
      const short = cfg.split(/[-_]/)[0];
      if (I18N[short]) return short;
      return "en";
    }
    const haLang = String(this._hass?.locale?.language || this._hass?.language || "it").toLowerCase();
    const short = haLang.split(/[-_]/)[0];
    return I18N[short] ? short : "en";
  }

  _t() {
    const base = I18N[this._getLang()] || I18N.en;
    const custom = this._config?.customLabels || {};
    return {
      ...base,
      ...custom,
      moonPhases: { ...base.moonPhases, ...(custom.moonPhases || {}) },
      forecast: { ...base.forecast, ...(custom.forecast || {}) },
    };
  }

  _label(key, ecowittFallback) {
    const custom = this._config?.customLabels || {};
    if (Object.prototype.hasOwnProperty.call(custom, key)) {
      return String(custom[key]);
    }
    if (this._config?.ecowittLabels && ecowittFallback !== undefined) {
      return ecowittFallback;
    }
    const t = this._t();
    return t[key] !== undefined ? String(t[key]) : (ecowittFallback ?? key);
  }

  _moonLabel(moonKey) {
    const customMoon = this._config?.customLabels?.moonPhases || {};
    if (Object.prototype.hasOwnProperty.call(customMoon, moonKey)) {
      return String(customMoon[moonKey]);
    }
    if (this._config?.ecowittLabels) {
      return I18N.en.moonPhases[moonKey] || moonKey;
    }
    return this._t().moonPhases[moonKey] || I18N.en.moonPhases[moonKey] || moonKey;
  }

  _isDarkMode() {
    if (this._config?.theme === "dark") return true;
    if (this._config?.theme === "light") return false;
    if (typeof this._hass?.themes?.darkMode === "boolean") {
      return this._hass.themes.darkMode;
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  }

  _updateThemeAttr() {
    const root = this.shadowRoot?.querySelector(".ec-root");
    if (root) {
      root.dataset.theme = this._isDarkMode() ? "dark" : "light";
    }
  }

  _stateObj(key) {
    if (!this._hass || !this._config) return null;
    const eid = this._config.entities[key] || key;
    return this._hass.states[eid] || null;
  }

  _getBatteryItems() {
    if (this._config.batterySensors && this._config.batterySensors.length > 0) {
      return this._config.batterySensors
        .filter((item) => item && typeof item.entity === "string" && item.entity.trim())
        .map((item) => ({
          entity: item.entity.trim(),
          name: item.name || item.entity.split(".").pop().replace(/_/g, " "),
          lowThreshold: item.low_threshold !== undefined
            ? clampNum(item.low_threshold, this._config.batteryLowThreshold, 1, 99)
            : this._config.batteryLowThreshold,
          invert: Boolean(item.invert),
        }));
    }
    return [{
      entity: this._config.entities.battery,
      name: this._label("sensorArray", "Sensor Array"),
      lowThreshold: this._config.batteryLowThreshold,
      invert: false,
    }];
  }

  _computeSignature() {
    const parts = [this._isDarkMode() ? "dark" : "light", this._getLang()];
    const tracked = new Set(Object.values(this._config.entities));
    if (this._config.updateEntity) tracked.add(this._config.updateEntity);
    for (const item of this._getBatteryItems()) {
      tracked.add(item.entity);
    }
    for (const eid of tracked) {
      const st = this._hass.states[eid];
      parts.push(st ? `${eid}=${st.state}@${st.last_updated}` : `${eid}=`);
    }
    const sun = this._hass.states[this._config.entities.sun];
    if (sun) {
      parts.push(`sun=${sun.attributes?.next_rising}|${sun.attributes?.next_setting}`);
    }
    return parts.join(";");
  }

  _handleClick(entityId) {
    const actionCfg = this._config.clickActions[entityId];
    if (actionCfg && typeof actionCfg === "object") {
      if (actionCfg.action === "none") return;
      if (actionCfg.action === "navigate" && actionCfg.navigation_path) {
        window.history.pushState(null, "", actionCfg.navigation_path);
        window.dispatchEvent(new CustomEvent("location-changed", { bubbles: true, composed: true }));
        return;
      }
      if (actionCfg.action === "url" && actionCfg.url_path) {
        window.open(actionCfg.url_path, "_blank", "noopener");
        return;
      }
    }
    if (!this._config.tapActionMoreInfo || !entityId) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId },
      })
    );
  }

  _targetUnit(category, keyFallback, defaultMetric, defaultImperial) {
    const u = this._config.units;
    const explicit = u[category] ?? (keyFallback ? u[keyFallback] : undefined);
    if (typeof explicit === "string" && explicit.trim()) return explicit.trim();
    if (this._config.unitSystem === "imperial") return defaultImperial;
    if (this._config.unitSystem === "metric") return defaultMetric;
    const obj = this._stateObj(keyFallback || category);
    const haUnit = obj?.attributes?.unit_of_measurement;
    if (typeof haUnit === "string" && haUnit.trim()) return haUnit.trim();
    return defaultMetric;
  }

  _rawUnit(key, fallback) {
    const obj = this._stateObj(key);
    const haUnit = obj?.attributes?.unit_of_measurement;
    if (typeof haUnit === "string" && haUnit.trim()) return haUnit.trim();
    return fallback;
  }

  _fmt(val, decimals = 1, placeholder = "--") {
    if (val === null || val === undefined || !Number.isFinite(val)) return placeholder;
    const str = val.toFixed(decimals);
    return this._config.decimalSeparator === "," ? str.replace(".", ",") : str;
  }

  _formatClock(dt, includeSeconds = false) {
    const mm = String(dt.getMinutes()).padStart(2, "0");
    const ss = String(dt.getSeconds()).padStart(2, "0");
    if (this._config.timeFormat === "12h") {
      const h24 = dt.getHours();
      const suffix = h24 >= 12 ? "PM" : "AM";
      const h12 = h24 % 12 || 12;
      return `${h12}:${mm}${includeSeconds ? `:${ss}` : ""} ${suffix}`;
    }
    const hh = String(dt.getHours()).padStart(2, "0");
    return `${hh}:${mm}${includeSeconds ? `:${ss}` : ""}`;
  }

  _convertVal(category, val, fromUnit, toUnit, isDelta = false) {
    switch (category) {
      case "temp": return convertTemp(val, fromUnit, toUnit, isDelta);
      case "wind": return convertWind(val, fromUnit, toUnit);
      case "pressure": return convertPressure(val, fromUnit, toUnit);
      case "rain": return convertRain(val, fromUnit, toUnit);
      case "vpd": return convertVpd(val, fromUnit, toUnit);
      default: return val;
    }
  }

  _trendHtml(rateObj, unit, decimals, entityId, category, fromFallback) {
    if (!this._config.showTrends) return "";
    const rawRate = toNum(rateObj);
    if (rawRate === null) return `<div class="ec-trend ec-muted">&nbsp;</div>`;
    const fromU = rateObj?.attributes?.unit_of_measurement || fromFallback;
    const baseRateUnit = String(fromU || "").replace(/\/h(r)?$/i, "").trim();
    const baseTargetUnit = String(unit || "").replace(/\/h(r)?$/i, "").trim();
    const convRate = this._convertVal(category, rawRate, baseRateUnit, baseTargetUnit, true);
    const val = convRate ?? rawRate;
    const rounded = Number(val.toFixed(decimals));
    const arrow = rounded > 0 ? "↑" : rounded < 0 ? "↓" : "~";
    const cls = rounded > 0 ? "ec-up" : rounded < 0 ? "ec-down" : "ec-flat";
    return `<div class="ec-trend ${cls} ec-click" data-entity="${esc(entityId)}">${arrow} ${esc(
      this._fmt(Math.abs(rounded), decimals)
    )} ${esc(unit)}</div>`;
  }

  _resolveVpd(tempUnit, tempC, rh) {
    const targetVpd = this._config.units.vpd || this._config.vpdUnit || "kPa";
    const kpaObj = this._stateObj("vpd_kpa");
    const kpaVal = toNum(kpaObj);
    if (kpaVal !== null) {
      const converted = convertVpd(kpaVal, "kPa", targetVpd);
      return { value: converted, unit: targetVpd, entity: this._config.entities.vpd_kpa };
    }

    const rawObj = this._stateObj("vpd");
    const rawVal = toNum(rawObj);
    if (rawVal !== null) {
      const rawUnit = rawObj.attributes?.unit_of_measurement || "inHg";
      const converted = convertVpd(rawVal, rawUnit, targetVpd);
      return { value: converted, unit: targetVpd, entity: this._config.entities.vpd };
    }

    const calc = calcVpdKpa(tempC, rh);
    if (calc !== null) {
      const converted = convertVpd(calc, "kPa", targetVpd);
      return { value: converted, unit: targetVpd, entity: this._config.entities.temp };
    }
    return { value: null, unit: targetVpd, entity: this._config.entities.vpd };
  }

  _resolveForecast() {
    const t = this._t();
    const entityObj = this._stateObj("forecast");
    if (isValidState(entityObj)) {
      const text = String(entityObj.state);
      let icon = entityObj.attributes?.icon || "mdi:weather-partly-cloudy";
      if (this._config.forecastCustomMap) {
        const lower = text.toLowerCase();
        for (const [key, mappedIcon] of Object.entries(this._config.forecastCustomMap)) {
          if (lower === key.toLowerCase() || lower.includes(key.toLowerCase())) {
            icon = String(mappedIcon);
            break;
          }
        }
      }
      return { text, icon, entity: this._config.entities.forecast };
    }
    if (!this._config.autoForecast) return null;

    const pObj = this._stateObj("baromrel");
    const rawP = toNum(pObj);
    if (rawP === null) return null;
    const pHpa = convertPressure(rawP, pObj.attributes?.unit_of_measurement || "hPa", "hPa");

    const trendObj = this._stateObj("baromrel_hourly_change");
    const rawTrend = toNum(trendObj) ?? 0;
    const trendHpa = convertPressure(
      rawTrend,
      String(trendObj?.attributes?.unit_of_measurement || "hPa").replace(/\/h(r)?$/i, ""),
      "hPa"
    );

    const wd = toNum(this._stateObj("winddir")) ?? 0;
    const rainObj = this._stateObj("rainrate");
    const rain = toNum(rainObj) ?? 0;

    if (rain > 0) return { text: t.forecast.rain, icon: "mdi:weather-pouring", entity: this._config.entities.rainrate };
    if (trendHpa <= -1.2) return { text: t.forecast.storm, icon: "mdi:weather-lightning-rainy", entity: this._config.entities.baromrel };
    if (trendHpa <= -0.5 && pHpa < 1016) return { text: t.forecast.likelyRain, icon: "mdi:weather-rainy", entity: this._config.entities.baromrel };
    if (pHpa < 1005) return { text: t.forecast.unstable, icon: "mdi:weather-partly-rainy", entity: this._config.entities.baromrel };
    if (trendHpa >= 0.8 && pHpa >= 1010) return { text: t.forecast.improving, icon: "mdi:weather-partly-cloudy", entity: this._config.entities.baromrel };
    if (pHpa >= 1022 && trendHpa > -0.4) return { text: t.forecast.fair, icon: "mdi:weather-sunny", entity: this._config.entities.baromrel };
    if (wd >= 135 && wd <= 250 && pHpa < 1018) return { text: t.forecast.humidSouth, icon: "mdi:weather-cloudy", entity: this._config.entities.baromrel };
    return { text: t.forecast.variable, icon: "mdi:weather-partly-cloudy", entity: this._config.entities.baromrel };
  }

  _buildForecastIconHtml(icon) {
    const size = this._config.forecastIconSize;
    const style = this._config.forecastIconStyle;

    // If user mapped directly to an emoji (non-mdi string)
    if (icon && !icon.startsWith("mdi:") && !icon.startsWith("hass:")) {
      return `<span class="ec-forecast-emoji" style="font-size:${size}px;line-height:1">${esc(icon)}</span>`;
    }

    if (style === "svg") {
      const svg = renderWeatherSvg(icon, size);
      if (svg) return svg;
    }

    if (style === "emoji") {
      const emoji = FORECAST_EMOJIS[icon];
      if (emoji) {
        return `<span class="ec-forecast-emoji" style="font-size:${size}px;line-height:1">${emoji}</span>`;
      }
    }

    let color = this._config.forecastIconColor;
    if (!color) {
      color = style === "mdi_colored"
        ? (FORECAST_COLORS[icon] || "var(--ec-accent)")
        : "var(--ec-accent)";
    }
    return `<ha-icon icon="${esc(icon)}" style="--mdc-icon-size:${size}px;color:${esc(color)}"></ha-icon>`;
  }

  _getLastUpdateDate() {
    if (this._config.updateEntity) {
      const explicit = this._hass?.states?.[this._config.updateEntity];
      if (isValidState(explicit) && explicit.last_updated) {
        const dt = new Date(explicit.last_updated);
        if (!Number.isNaN(dt.getTime())) return dt;
      }
    }
    for (const key of ["runtime", "temp", "baromrel"]) {
      const st = this._stateObj(key);
      if (isValidState(st) && st.last_updated) {
        const dt = new Date(st.last_updated);
        if (!Number.isNaN(dt.getTime())) return dt;
      }
    }
    return null;
  }

  _formatTimestampParts() {
    const t = this._t();
    const dt = this._getLastUpdateDate();
    if (!dt) return null;
    const timeStr = this._formatClock(dt, this._config.showSeconds);
    const diffSec = Math.max(0, Math.floor((Date.now() - dt.getTime()) / 1000));
    const isLong = this._config.relativeTimeStyle === "long";

    const fmtUnit = (val, shortTok, sing, plur) => {
      if (!isLong) return `${val}${shortTok}`;
      return `${val} ${val === 1 ? sing : plur}`;
    };

    let amount;
    if (diffSec < 60) {
      amount = fmtUnit(diffSec, t.sec, t.secLong || t.sec, t.secLongPlural || t.sec);
    } else if (diffSec < 3600) {
      const m = Math.floor(diffSec / 60);
      amount = fmtUnit(m, t.min, t.minLong || t.min, t.minLongPlural || t.min);
    } else if (diffSec < 86400) {
      const h = Math.floor(diffSec / 3600);
      amount = fmtUnit(h, t.hr, t.hrLong || t.hr, t.hrLongPlural || t.hr);
    } else {
      const d = Math.floor(diffSec / 86400);
      amount = fmtUnit(d, t.day, t.dayLong || t.day, t.dayLongPlural || t.day);
    }

    const relStr = t.agoPrefix ? `${t.ago} ${amount}` : `${amount} ${t.ago}`;
    const isStale = this._config.staleThresholdMinutes > 0 &&
      diffSec > this._config.staleThresholdMinutes * 60;
    return { timeStr, relStr, isStale };
  }

  _updateTimestampOnly() {
    const el = this.shadowRoot?.querySelector(".ec-updated");
    if (!el) return;
    const parts = this._formatTimestampParts();
    if (!parts) return;
    const t = this._t();
    el.classList.toggle("ec-stale", parts.isStale);
    const staleHtml = parts.isStale ? ` • <b>${esc(t.staleLabel)}</b>` : "";
    el.innerHTML = `${esc(t.updatedAt)} <b>${esc(parts.timeStr)}</b> (${esc(parts.relStr)})${staleHtml}`;
  }

  _formatSunTime(isoStr) {
    if (!isoStr) return { dayLabel: "", time: "--:--" };
    const dt = new Date(isoStr);
    if (Number.isNaN(dt.getTime())) return { dayLabel: "", time: "--:--" };
    let dayLabel = "";
    if (this._config.sunDayMode === "today") {
      dayLabel = this._label("today", "Today");
    } else if (this._config.sunDayMode === "auto") {
      const now = new Date();
      const isToday =
        dt.getFullYear() === now.getFullYear() &&
        dt.getMonth() === now.getMonth() &&
        dt.getDate() === now.getDate();
      dayLabel = isToday ? this._label("today", "Today") : this._label("tomorrow", "Tomorrow");
    }
    return { dayLabel, time: this._formatClock(dt, false) };
  }

  _resolveBatteryStatus(entityId, lowThreshold = 20, invert = false) {
    const obj = this._hass?.states?.[entityId];
    if (!isValidState(obj)) {
      return { ok: null, label: this._label("battUnknown", "Unknown"), cls: "unknown" };
    }
    const val = String(obj.state).toLowerCase();
    const isBinary = entityId.startsWith("binary_sensor.");
    if (isBinary) {
      const isOff = val === "off";
      const isOn = val === "on";
      if (isOff || isOn) {
        const ok = invert ? isOn : isOff;
        return ok
          ? { ok: true, label: this._label("battNormal", "Normal"), cls: "ok" }
          : { ok: false, label: this._label("battLow", "Low Battery"), cls: "low" };
      }
    } else {
      if (["off", "0", "normal", "normale", "ok", "good"].includes(val)) {
        const ok = !invert;
        return ok
          ? { ok: true, label: this._label("battNormal", "Normal"), cls: "ok" }
          : { ok: false, label: this._label("battLow", "Low Battery"), cls: "low" };
      }
      if (["on", "1", "low", "low battery", "scarica"].includes(val)) {
        const ok = invert;
        return ok
          ? { ok: true, label: this._label("battNormal", "Normal"), cls: "ok" }
          : { ok: false, label: this._label("battLow", "Low Battery"), cls: "low" };
      }
      const num = parseFloat(val);
      if (Number.isFinite(num)) {
        const unit = obj.attributes?.unit_of_measurement || "%";
        const label = unit === "V" || unit === "v"
          ? `${this._fmt(num, 2)} V`
          : `${Math.round(num)}%`;
        const ok = unit === "V" || unit === "v" ? num >= 1.25 : num >= lowThreshold;
        return { ok, label, cls: ok ? "ok" : "low" };
      }
    }
    return { ok: null, label: obj.state, cls: "unknown" };
  }

  _hasDataForSection(name) {
    if (!this._config.hideUnavailableSections) return true;
    switch (name) {
      case "outdoor": return isValidState(this._stateObj("temp")) || isValidState(this._stateObj("humidity"));
      case "indoor": return isValidState(this._stateObj("tempin")) || isValidState(this._stateObj("humidityin"));
      case "solar": return isValidState(this._stateObj("solarradiation")) || isValidState(this._stateObj("uv"));
      case "rainfall": return isValidState(this._stateObj("rainrate")) || isValidState(this._stateObj("dailyrain"));
      case "wind": return isValidState(this._stateObj("windspeed")) || isValidState(this._stateObj("winddir"));
      case "pressure": return isValidState(this._stateObj("baromrel")) || isValidState(this._stateObj("baromabs"));
      case "battery": return this._getBatteryItems().some((i) => isValidState(this._hass?.states?.[i.entity]));
      default: return true;
    }
  }

  _subhdrSpacerHtml(showSubhdr) {
    if (!showSubhdr) return "";
    return `<div class="ec-panel-subhdr ec-panel-subhdr-empty" aria-hidden="true"></div>`;
  }

  _buildHeaderHtml() {
    const t = this._t();
    const title = this._config.title || t.defaultTitle;
    const forecast = this._config.showForecast ? this._resolveForecast() : null;
    const upd = this._config.showUpdated ? this._formatTimestampParts() : null;
    const staleHtml = upd?.isStale ? ` • <b>${esc(t.staleLabel)}</b>` : "";

    return `
      <div class="ec-header">
        <div class="ec-station-title">${esc(title)}</div>
        ${
          forecast
            ? `<div class="ec-forecast ec-click" data-entity="${esc(forecast.entity)}">
                ${this._buildForecastIconHtml(forecast.icon)}
                <span>${esc(forecast.text)}</span>
              </div>`
            : ""
        }
        ${
          upd
            ? `<div class="ec-updated${upd.isStale ? " ec-stale" : ""}">${esc(t.updatedAt)} <b>${esc(upd.timeStr)}</b> (${esc(upd.relStr)})${staleHtml}</div>`
            : ""
        }
      </div>
    `;
  }

  _buildOutdoorHtml(showSubhdr) {
    const decT = this._config.decimals.temp;
    const decH = this._config.decimals.humidity;
    const decV = this._config.decimals.vpd;

    const tempObj = this._stateObj("temp");
    const rawTemp = toNum(tempObj);
    const rawTempUnit = this._rawUnit("temp", "°C");
    const tempUnit = this._targetUnit("temp", "temp", "°C", "°F");
    const temp = convertTemp(rawTemp, rawTempUnit, tempUnit, false);
    const tempC = convertTemp(rawTemp, rawTempUnit, "°C", false);

    const tMaxRaw = toNum(this._stateObj("temp_daily_max"));
    const tMinRaw = toNum(this._stateObj("temp_daily_min"));
    const tMax = convertTemp(tMaxRaw, this._rawUnit("temp_daily_max", rawTempUnit), tempUnit, false);
    const tMin = convertTemp(tMinRaw, this._rawUnit("temp_daily_min", rawTempUnit), tempUnit, false);

    const hum = toNum(this._stateObj("humidity"));
    const hMax = toNum(this._stateObj("humidity_daily_max"));
    const hMin = toNum(this._stateObj("humidity_daily_min"));

    const flObj = this._stateObj("feelslike");
    const flRaw = toNum(flObj);
    const fl = flRaw !== null
      ? convertTemp(flRaw, this._rawUnit("feelslike", rawTempUnit), tempUnit, false)
      : (tempC !== null && hum !== null ? convertTemp(calcHeatIndexC(tempC, hum), "°C", tempUnit, false) : temp);

    const dpObj = this._stateObj("dewpoint");
    const dpRaw = toNum(dpObj);
    const dp = dpRaw !== null
      ? convertTemp(dpRaw, this._rawUnit("dewpoint", rawTempUnit), tempUnit, false)
      : convertTemp(calcDewPointC(tempC, hum), "°C", tempUnit, false);

    const vpd = this._resolveVpd(tempUnit, tempC, hum);

    const tMinMaxHtml = this._config.showMinMax
      ? (tMax !== null || tMin !== null
          ? `<div class="ec-minmax">
              ${tMax !== null ? `<span class="ec-max">↑ ${this._fmt(tMax, decT)} ${esc(tempUnit)}</span>` : ""}
              ${tMin !== null ? `<span class="ec-min">↓ ${this._fmt(tMin, decT)} ${esc(tempUnit)}</span>` : ""}
            </div>`
          : `<div class="ec-minmax">&nbsp;</div>`)
      : "";

    const hMinMaxHtml = this._config.showMinMax
      ? (hMax !== null || hMin !== null
          ? `<div class="ec-minmax">
              ${hMax !== null ? `<span class="ec-max">↑ ${this._fmt(hMax, decH)} %</span>` : ""}
              ${hMin !== null ? `<span class="ec-min">↓ ${this._fmt(hMin, decH)} %</span>` : ""}
            </div>`
          : `<div class="ec-minmax">&nbsp;</div>`)
      : "";

    return `
      <section class="ec-panel">
        <div class="ec-panel-title">${esc(this._label("outdoor", "Outdoor"))}</div>
        ${this._subhdrSpacerHtml(showSubhdr)}
        <div class="ec-split ec-two">
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.temp)}">
            <div class="ec-metric-label">${esc(this._label("temperature", "Temperature"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(temp, decT)}</span>
              <span class="ec-unit">${esc(tempUnit)}</span>
            </div>
            ${this._trendHtml(this._stateObj("temp_hourly_change"), `${tempUnit}/hr`, decT, this._config.entities.temp_hourly_change, "temp", rawTempUnit)}
            ${tMinMaxHtml}
            <div class="ec-kv-line ec-click" data-entity="${esc(vpd.entity)}">
              <span>${esc(this._label("vpd", "VPD"))}</span>
              <b class="ec-green">${this._fmt(vpd.value, decV)} ${esc(vpd.unit)}</b>
            </div>
          </div>
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.humidity)}">
            <div class="ec-metric-label">${esc(this._label("humidity", "Humidity"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(hum, decH)}</span>
              <span class="ec-unit">%</span>
            </div>
            ${hMinMaxHtml}
            <div class="ec-kv-line ec-click" data-entity="${esc(this._config.entities.feelslike)}">
              <span>${esc(this._label("feelsLike", "Feels Like"))}</span>
              <b class="ec-green">${this._fmt(fl, decT)} ${esc(tempUnit)}</b>
            </div>
            <div class="ec-kv-line ec-click" data-entity="${esc(this._config.entities.dewpoint)}">
              <span>${esc(this._label("dewPoint", "Dew Point"))}</span>
              <b class="ec-green">${this._fmt(dp, decT)} ${esc(tempUnit)}</b>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  _buildIndoorHtml(showSubhdr) {
    const decT = this._config.decimals.temp;
    const decH = this._config.decimals.humidity;

    const tempObj = this._stateObj("tempin");
    const rawTemp = toNum(tempObj);
    const rawTempUnit = this._rawUnit("tempin", "°C");
    const tempUnit = this._targetUnit("temp", "tempin", "°C", "°F");
    const temp = convertTemp(rawTemp, rawTempUnit, tempUnit, false);
    const tempC = convertTemp(rawTemp, rawTempUnit, "°C", false);

    const tMaxRaw = toNum(this._stateObj("tempin_daily_max"));
    const tMinRaw = toNum(this._stateObj("tempin_daily_min"));
    const tMax = convertTemp(tMaxRaw, this._rawUnit("tempin_daily_max", rawTempUnit), tempUnit, false);
    const tMin = convertTemp(tMinRaw, this._rawUnit("tempin_daily_min", rawTempUnit), tempUnit, false);

    const hum = toNum(this._stateObj("humidityin"));
    const hMax = toNum(this._stateObj("humidityin_daily_max"));
    const hMin = toNum(this._stateObj("humidityin_daily_min"));

    const flObj = this._stateObj("feelslike_indoor");
    const flRaw = toNum(flObj);
    const fl = flRaw !== null
      ? convertTemp(flRaw, this._rawUnit("feelslike_indoor", rawTempUnit), tempUnit, false)
      : convertTemp(calcHeatIndexC(tempC, hum), "°C", tempUnit, false);

    const dpObj = this._stateObj("dewpoint_indoor");
    const dpRaw = toNum(dpObj);
    const dp = dpRaw !== null
      ? convertTemp(dpRaw, this._rawUnit("dewpoint_indoor", rawTempUnit), tempUnit, false)
      : convertTemp(calcDewPointC(tempC, hum), "°C", tempUnit, false);

    const tMinMaxHtml = this._config.showMinMax
      ? (tMax !== null || tMin !== null
          ? `<div class="ec-minmax">
              ${tMax !== null ? `<span class="ec-max">↑ ${this._fmt(tMax, decT)} ${esc(tempUnit)}</span>` : ""}
              ${tMin !== null ? `<span class="ec-min">↓ ${this._fmt(tMin, decT)} ${esc(tempUnit)}</span>` : ""}
            </div>`
          : `<div class="ec-minmax">&nbsp;</div>`)
      : "";

    const hMinMaxHtml = this._config.showMinMax
      ? (hMax !== null || hMin !== null
          ? `<div class="ec-minmax">
              ${hMax !== null ? `<span class="ec-max">↑ ${this._fmt(hMax, decH)} %</span>` : ""}
              ${hMin !== null ? `<span class="ec-min">↓ ${this._fmt(hMin, decH)} %</span>` : ""}
            </div>`
          : `<div class="ec-minmax">&nbsp;</div>`)
      : "";

    return `
      <section class="ec-panel">
        <div class="ec-panel-title">${esc(this._label("indoor", "Indoor"))}</div>
        ${this._subhdrSpacerHtml(showSubhdr)}
        <div class="ec-split ec-two">
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.tempin)}">
            <div class="ec-metric-label">${esc(this._label("temperature", "Temperature"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(temp, decT)}</span>
              <span class="ec-unit">${esc(tempUnit)}</span>
            </div>
            ${this._trendHtml(this._stateObj("tempin_hourly_change"), `${tempUnit}/hr`, decT, this._config.entities.tempin_hourly_change, "temp", rawTempUnit)}
            ${tMinMaxHtml}
            <div class="ec-kv-line">&nbsp;</div>
          </div>
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.humidityin)}">
            <div class="ec-metric-label">${esc(this._label("humidity", "Humidity"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(hum, decH)}</span>
              <span class="ec-unit">%</span>
            </div>
            ${hMinMaxHtml}
            <div class="ec-kv-line ec-click" data-entity="${esc(this._config.entities.feelslike_indoor)}">
              <span>${esc(this._label("feelsLike", "Feels Like"))}</span>
              <b class="ec-green">${this._fmt(fl, decT)} ${esc(tempUnit)}</b>
            </div>
            <div class="ec-kv-line ec-click" data-entity="${esc(this._config.entities.dewpoint_indoor)}">
              <span>${esc(this._label("dewPoint", "Dew Point"))}</span>
              <b class="ec-green">${this._fmt(dp, decT)} ${esc(tempUnit)}</b>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  _buildSolarHtml(showSubhdr) {
    const decS = this._config.decimals.solar;
    const decU = this._config.decimals.uv;

    const sol = toNum(this._stateObj("solarradiation"));
    const solMax = toNum(this._stateObj("solarradiation_daily_max"));
    const solUnit = this._config.units.solar || this._config.units.solarradiation || this._rawUnit("solarradiation", "W/m²");

    const uv = toNum(this._stateObj("uv"));
    const uvMax = toNum(this._stateObj("uv_daily_max"));

    const sunObj = this._stateObj("sun");
    const rise = this._formatSunTime(sunObj?.attributes?.next_rising);
    const set = this._formatSunTime(sunObj?.attributes?.next_setting);

    const moonObj = this._stateObj("moon");
    const moonKey =
      isValidState(moonObj) && MOON_ICONS[moonObj.state]
        ? moonObj.state
        : calcMoonPhaseKey();
    const moonIcon = MOON_ICONS[moonKey] || "mdi:moon-first-quarter";
    const moonName = this._moonLabel(moonKey);

    const moonAbove = this._config.showMoon && this._config.moonPlacement === "above";
    const moonInside = this._config.showMoon && this._config.moonPlacement === "inside";

    const moonRowHtml = `
      <div class="ec-moon-row ec-click" data-entity="${esc(this._config.entities.moon)}">
        <ha-icon icon="${esc(moonIcon)}" style="--mdc-icon-size:17px"></ha-icon>
        <span>${esc(moonName)}</span>
      </div>`;

    const subhdrHtml = moonAbove
      ? `<div class="ec-panel-subhdr ec-subhdr-moon">
          <div class="ec-subhdr-half">${moonRowHtml}</div>
          <div class="ec-subhdr-half"></div>
        </div>`
      : this._subhdrSpacerHtml(showSubhdr);

    const riseHtml = this._config.showSun
      ? `<div class="ec-sun-label">
          <ha-icon icon="mdi:weather-sunset-up" style="--mdc-icon-size:18px"></ha-icon>
          <span>${esc(this._label("sunRise", "Sun Rise"))}</span>
        </div>
        <div class="ec-sun-time">${esc(rise.dayLabel ? `${rise.dayLabel} ${rise.time}` : rise.time)}</div>`
      : "";

    const setHtml = this._config.showSun
      ? `<div class="ec-sun-label">
          <ha-icon icon="mdi:weather-sunset-down" style="--mdc-icon-size:18px"></ha-icon>
          <span>${esc(this._label("sunSet", "Sun Set"))}</span>
        </div>
        <div class="ec-sun-time">${esc(set.dayLabel ? `${set.dayLabel} ${set.time}` : set.time)}</div>`
      : "";

    return `
      <section class="ec-panel ec-panel-solar">
        <div class="ec-panel-title">${esc(this._label("solarTitle", "Solar and UVI"))}</div>
        ${subhdrHtml}
        <div class="ec-split ec-two">
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.solarradiation)}">
            ${moonInside ? moonRowHtml : ""}
            <div class="ec-metric-label">${esc(this._label("solar", "Solar"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(sol, decS)}</span>
            </div>
            ${
              this._config.showMinMax
                ? (solMax !== null
                    ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(solMax, decS)} ${esc(solUnit)}</span></div>`
                    : `<div class="ec-minmax">&nbsp;</div>`)
                : ""
            }
            ${riseHtml}
          </div>
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.uv)}">
            ${moonInside ? `<div class="ec-moon-row ec-moon-spacer" aria-hidden="true">&nbsp;</div>` : ""}
            <div class="ec-metric-label">${esc(this._label("uvi", "UVI"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(uv, decU)}</span>
            </div>
            ${
              this._config.showMinMax
                ? (uvMax !== null
                    ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(uvMax, decU)}</span></div>`
                    : `<div class="ec-minmax">&nbsp;</div>`)
                : ""
            }
            ${setHtml}
          </div>
        </div>
      </section>
    `;
  }

  _buildRainfallHtml(showSubhdr) {
    const decR = this._config.decimals.rain;
    const rawRainUnit = this._rawUnit("dailyrain", "mm");
    const rainUnit = this._targetUnit("rain", "dailyrain", "mm", "in");

    const rateObj = this._stateObj("rainrate");
    const rateRaw = toNum(rateObj);
    const rateFrom = String(rateObj?.attributes?.unit_of_measurement || rawRainUnit).replace(/\/h(r)?$/i, "");
    const rate = convertRain(rateRaw, rateFrom, rainUnit);

    const dailyObj = this._stateObj("dailyrain");
    const daily = convertRain(toNum(dailyObj), this._rawUnit("dailyrain", rawRainUnit), rainUnit);

    const labelMap = {
      eventrain: this._label("event", "Event"),
      hourlyrain: this._label("hourly", "Hourly"),
      weeklyrain: this._label("weekly", "Weekly"),
      monthlyrain: this._label("monthly", "Monthly"),
      yearlyrain: this._label("yearly", "Yearly"),
    };

    const listHtml = this._config.rainItems
      .map((key) => {
        const obj = this._stateObj(key);
        const val = convertRain(toNum(obj), this._rawUnit(key, rawRainUnit), rainUnit);
        return `<div class="ec-rain-row ec-click" data-entity="${esc(this._config.entities[key])}">
          <span>${esc(labelMap[key])}</span>
          <b class="ec-green">${this._fmt(val, decR)} ${esc(rainUnit)}</b>
        </div>`;
      })
      .join("");

    const listCls = this._config.rainListAlign === "space_between"
      ? "ec-rain-list ec-rain-spread"
      : "ec-rain-list ec-rain-center";

    return `
      <section class="ec-panel">
        <div class="ec-panel-title">${esc(this._label("rainfall", "Rainfall"))}</div>
        ${this._subhdrSpacerHtml(showSubhdr)}
        <div class="ec-split ec-rain">
          <div class="ec-col ec-col-center">
            <div class="ec-click" data-entity="${esc(this._config.entities.rainrate)}">
              <div class="ec-metric-label">${esc(this._label("rainRate", "Rain Rate /hr"))}</div>
              <div class="ec-value-row ec-value-compact">
                <span class="ec-value">${this._fmt(rate, decR)}</span>
              </div>
            </div>
            <div class="ec-rain-daily ec-click" data-entity="${esc(this._config.entities.dailyrain)}">
              <div class="ec-metric-label">${esc(this._label("daily", "Daily"))}</div>
              <div class="ec-value-row ec-value-compact">
                <span class="ec-value">${this._fmt(daily, decR)}</span>
              </div>
            </div>
          </div>
          <div class="ec-col ec-col-center">
            <div class="${listCls}">${listHtml}</div>
          </div>
        </div>
      </section>
    `;
  }

  _buildWindHtml(showSubhdr) {
    const decW = this._config.decimals.wind;
    const rawWsUnit = this._rawUnit("windspeed", "km/h");
    const wsUnit = this._targetUnit("wind", "windspeed", "km/h", "mph");

    const ws = convertWind(toNum(this._stateObj("windspeed")), rawWsUnit, wsUnit);
    const wsMaxObj = this._stateObj("windspeed_daily_max");
    const wsMax = convertWind(toNum(wsMaxObj), this._rawUnit("windspeed_daily_max", rawWsUnit), wsUnit);
    const wsTime = wsMaxObj?.attributes?.time || "00:00";

    const wgObj = this._stateObj("windgust");
    const wg = convertWind(toNum(wgObj), this._rawUnit("windgust", rawWsUnit), wsUnit);
    const wgMaxObj = this._stateObj("maxdailygust");
    const wgMax = convertWind(toNum(wgMaxObj), this._rawUnit("maxdailygust", rawWsUnit), wsUnit);
    const wgTimeObj = this._stateObj("maxdailygust_time");
    const wgTime = isValidState(wgTimeObj) ? wgTimeObj.state : "00:00";

    const wd = toNum(this._stateObj("winddir")) ?? 0;
    const wdRound = Math.round(((wd % 360) + 360) % 360);
    const wdNameObj = this._stateObj("winddir_name");
    const wdName = isValidState(wdNameObj) ? wdNameObj.state : degToCompass(wdRound);

    const ticksSvg = this._config.showCompassTicks
      ? `<line x1="75" y1="11" x2="75" y2="15" stroke="var(--ec-accent)" stroke-width="1.5" stroke-opacity="0.6" />
         <line x1="139" y1="75" x2="135" y2="75" stroke="var(--ec-accent)" stroke-width="1.5" stroke-opacity="0.6" />
         <line x1="75" y1="139" x2="75" y2="135" stroke="var(--ec-accent)" stroke-width="1.5" stroke-opacity="0.6" />
         <line x1="11" y1="75" x2="15" y2="75" stroke="var(--ec-accent)" stroke-width="1.5" stroke-opacity="0.6" />`
      : "";

    const compassSvg = `
      <svg class="ec-compass" viewBox="0 0 150 150" role="img" aria-label="${esc(wdRound)}° ${esc(wdName)}">
        <circle cx="75" cy="75" r="65" fill="none" stroke="var(--ec-accent)" stroke-width="2.4" />
        <circle cx="75" cy="75" r="46" fill="none" stroke="var(--ec-accent)" stroke-width="1" stroke-opacity="0.35" />
        ${ticksSvg}
        <text x="75" y="19.5" class="cmp-north">N</text>
        <text x="102.8" y="26.9" class="cmp-deg">30</text>
        <text x="123.1" y="47.3" class="cmp-deg">60</text>
        <text x="130.5" y="75" class="cmp-cardinal">E</text>
        <text x="123.1" y="102.8" class="cmp-deg">120</text>
        <text x="102.8" y="123.1" class="cmp-deg">150</text>
        <text x="75" y="130.5" class="cmp-cardinal">S</text>
        <text x="47.3" y="123.1" class="cmp-deg">210</text>
        <text x="26.9" y="102.8" class="cmp-deg">240</text>
        <text x="19.5" y="75" class="cmp-cardinal">W</text>
        <text x="26.9" y="47.3" class="cmp-deg">300</text>
        <text x="47.3" y="26.9" class="cmp-deg">330</text>
        <text x="75" y="54" class="cmp-sub">${esc(this._label("realTime", "Real-Time"))}</text>
        <text x="75" y="76" class="cmp-main">${esc(wdRound)}°</text>
        <text x="75" y="97" class="cmp-dir">${esc(wdName)}</text>
        <polygon points="75,14 68,2 82,2" fill="var(--ec-cmp-arrow)" transform="rotate(${wdRound}, 75, 75)" />
      </svg>
    `;

    return `
      <section class="ec-panel">
        <div class="ec-panel-title">${esc(this._label("windTitle", "Wind"))}</div>
        ${this._subhdrSpacerHtml(showSubhdr)}
        <div class="ec-split ec-wind">
          <div class="ec-col ec-col-center ec-click" data-entity="${esc(this._config.entities.windspeed)}">
            <div class="ec-metric-label">${esc(this._label("wind", "Wind"))}</div>
            <div class="ec-value-row ec-value-compact">
              <span class="ec-value ec-value-md">${this._fmt(ws, decW)}</span>
            </div>
            ${
              this._config.showMinMax && wsMax !== null
                ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(wsMax, decW)} ${esc(wsUnit)}</span></div>
                   <div class="ec-sub-time">${esc(wsTime)}</div>`
                : ""
            }
          </div>
          <div class="ec-col ec-col-center ec-compass-cell ec-click" data-entity="${esc(this._config.entities.winddir)}">
            ${compassSvg}
          </div>
          <div class="ec-col ec-col-center ec-click" data-entity="${esc(this._config.entities.windgust)}">
            <div class="ec-metric-label">${esc(this._label("gust", "Gust"))}</div>
            <div class="ec-value-row ec-value-compact">
              <span class="ec-value ec-value-md">${this._fmt(wg, decW)}</span>
            </div>
            ${
              this._config.showMinMax && wgMax !== null
                ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(wgMax, decW)} ${esc(wsUnit)}</span></div>
                   <div class="ec-sub-time">${esc(wgTime)}</div>`
                : ""
            }
          </div>
        </div>
      </section>
    `;
  }

  _buildPressureHtml(showSubhdr) {
    const decP = this._config.decimals.pressure;
    const rawRelUnit = this._rawUnit("baromrel", "hPa");
    const pRelUnit = this._targetUnit("pressure", "baromrel", "hPa", "inHg");
    const rawAbsUnit = this._rawUnit("baromabs", rawRelUnit);
    const pAbsUnit = this._targetUnit("pressure", "baromabs", "hPa", "inHg");

    const pRel = convertPressure(toNum(this._stateObj("baromrel")), rawRelUnit, pRelUnit);
    const pRelMax = convertPressure(toNum(this._stateObj("baromrel_daily_max")), this._rawUnit("baromrel_daily_max", rawRelUnit), pRelUnit);
    const pRelMin = convertPressure(toNum(this._stateObj("baromrel_daily_min")), this._rawUnit("baromrel_daily_min", rawRelUnit), pRelUnit);

    const pAbs = convertPressure(toNum(this._stateObj("baromabs")), rawAbsUnit, pAbsUnit);
    const pAbsMax = convertPressure(toNum(this._stateObj("baromabs_daily_max")), this._rawUnit("baromabs_daily_max", rawAbsUnit), pAbsUnit);
    const pAbsMin = convertPressure(toNum(this._stateObj("baromabs_daily_min")), this._rawUnit("baromabs_daily_min", rawAbsUnit), pAbsUnit);

    const trendSuffix = this._config.pressureTrendSuffix;

    return `
      <section class="ec-panel">
        <div class="ec-panel-title">${esc(this._label("pressureTitle", "Pressure"))}</div>
        ${this._subhdrSpacerHtml(showSubhdr)}
        <div class="ec-split ec-two">
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.baromrel)}">
            <div class="ec-metric-label">${esc(this._label("relative", "Relative"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(pRel, decP)}</span>
            </div>
            ${this._trendHtml(this._stateObj("baromrel_hourly_change"), `${pRelUnit}${trendSuffix}`, decP, this._config.entities.baromrel_hourly_change, "pressure", rawRelUnit)}
            ${this._config.showMinMax && pRelMax !== null ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(pRelMax, decP)} ${esc(pRelUnit)}</span></div>` : ""}
            ${this._config.showMinMax && pRelMin !== null ? `<div class="ec-minmax"><span class="ec-min">↓ ${this._fmt(pRelMin, decP)} ${esc(pRelUnit)}</span></div>` : ""}
          </div>
          <div class="ec-col ec-click" data-entity="${esc(this._config.entities.baromabs)}">
            <div class="ec-metric-label">${esc(this._label("absolute", "Absolute"))}</div>
            <div class="ec-value-row">
              <span class="ec-value">${this._fmt(pAbs, decP)}</span>
            </div>
            ${this._trendHtml(this._stateObj("baromabs_hourly_change"), `${pAbsUnit}${trendSuffix}`, decP, this._config.entities.baromabs_hourly_change, "pressure", rawAbsUnit)}
            ${this._config.showMinMax && pAbsMax !== null ? `<div class="ec-minmax"><span class="ec-max">↑ ${this._fmt(pAbsMax, decP)} ${esc(pAbsUnit)}</span></div>` : ""}
            ${this._config.showMinMax && pAbsMin !== null ? `<div class="ec-minmax"><span class="ec-min">↓ ${this._fmt(pAbsMin, decP)} ${esc(pAbsUnit)}</span></div>` : ""}
          </div>
        </div>
      </section>
    `;
  }

  _buildBatteryHtml(showSubhdr) {
    const items = this._getBatteryItems().map((item) => ({
      ...item,
      status: this._resolveBatteryStatus(item.entity, item.lowThreshold, item.invert),
    }));

    const hasLow = items.some((i) => i.status.ok === false);
    const hasUnknown = items.every((i) => i.status.ok === null);
    const summaryCls = hasLow ? "low" : hasUnknown ? "unknown" : "ok";
    const summaryText = hasLow
      ? this._label("battLow", "Low Battery")
      : hasUnknown
        ? this._label("battUnknown", "Unknown")
        : this._label("battNormal", "Normal");

    const rowCls = this._config.batteryTableDivider ? "ec-batt-row ec-batt-split" : "ec-batt-row ec-batt-flex";
    const rowsHtml = items
      .map(
        (item) => `
          <div class="${rowCls} ec-click" data-entity="${esc(item.entity)}">
            <span class="ec-batt-name">${esc(item.name)}</span>
            <span class="ec-batt-val ec-batt-${item.status.cls}">${esc(item.status.label)}</span>
          </div>`
      )
      .join("");

    const summaryHtml = this._config.showBatterySummary
      ? `<div class="ec-panel-subhdr ec-subhdr-batt ec-batt-${summaryCls}">${esc(summaryText.toUpperCase())}</div>
         <div class="ec-batt-divider"></div>`
      : this._subhdrSpacerHtml(showSubhdr);

    return `
      <section class="ec-panel ec-panel-battery">
        <div class="ec-panel-title">${esc(this._label("batteryTitle", "Battery"))}</div>
        ${summaryHtml}
        <div class="ec-batt-table">${rowsHtml}</div>
      </section>
    `;
  }

  _renderSection(name, showSubhdr) {
    switch (name) {
      case "header": return this._buildHeaderHtml();
      case "outdoor": return this._buildOutdoorHtml(showSubhdr);
      case "indoor": return this._buildIndoorHtml(showSubhdr);
      case "solar": return this._buildSolarHtml(showSubhdr);
      case "rainfall": return this._buildRainfallHtml(showSubhdr);
      case "wind": return this._buildWindHtml(showSubhdr);
      case "pressure": return this._buildPressureHtml(showSubhdr);
      case "battery": return this._buildBatteryHtml(showSubhdr);
      default: return "";
    }
  }

  _buildCustomColorCss() {
    const c = this._config.colors;
    const map = {
      accent: "--ec-accent",
      green: "--ec-green",
      max: "--ec-red",
      min: "--ec-blue",
      batt_ok: "--ec-batt-ok",
      batt_low: "--ec-batt-low",
      title: "--ec-title",
      text: "--ec-text",
      muted: "--ec-muted",
      updated: "--ec-updated",
      bg: "--ec-bg",
      border: "--ec-border",
      inner_border: "--ec-inner-border",
      compass_arrow: "--ec-cmp-arrow",
      compass_north: "--ec-cmp-north",
    };
    const vars = [];
    for (const [k, cssVar] of Object.entries(map)) {
      if (typeof c[k] === "string" && c[k].trim()) {
        vars.push(`${cssVar}: ${c[k].trim()};`);
      }
    }
    if (this._config.cardBorderRadius !== null) {
      vars.push(`--ec-radius: ${this._config.cardBorderRadius}px;`);
    }
    return vars.join(" ");
  }

  _render() {
    if (!this._config) return;
    const dark = this._isDarkMode() ? "dark" : "light";
    const isSingle = this._config.layout === "single";

    const activeSections = isSingle
      ? [this._config.section]
      : this._config.sections.filter((s) => this._hasDataForSection(s));

    const showSubhdr = !isSingle && (
      (activeSections.includes("solar") && this._config.showMoon && this._config.moonPlacement === "above") ||
      (activeSections.includes("battery") && this._config.showBatterySummary)
    );

    const rootClasses = [
      "ec-root",
      this._config.transparent ? "ec-transparent" : "",
      !this._config.showBorder ? "ec-noborder" : "",
      !this._config.showInnerBorders ? "ec-no-inner-border" : "",
      this._config.showShadow ? "ec-shadow" : "",
      this._config.compact ? "ec-compact" : "",
      this._config.colorPalette === "high_contrast" ? "ec-high-contrast" : "ec-palette-ecowitt",
      this._config.trendColors === "directional" ? "ec-trend-directional" : "",
      isSingle ? "ec-single" : "ec-full",
    ]
      .filter(Boolean)
      .join(" ");

    const gridStyle = this._config.columns
      ? `style="grid-template-columns: repeat(${this._config.columns}, minmax(0, 1fr));"`
      : "";

    let bodyHtml = "";
    if (isSingle) {
      bodyHtml = this._renderSection(this._config.section, false);
    } else {
      const headerHtml = this._config.showHeader ? this._buildHeaderHtml() : "";
      const cardsHtml = activeSections.map((s) => this._renderSection(s, showSubhdr)).join("");
      bodyHtml = `${headerHtml}<div class="ec-grid" ${gridStyle}>${cardsHtml}</div>`;
    }

    const customVarsCss = this._buildCustomColorCss();
    const { tablet, mobile } = this._config.breakpoints;
    const titleSz = this._config.compact ? Math.max(16, this._config.titleSize - 2) : this._config.titleSize;
    const valSz = this._config.compact ? Math.max(20, this._config.valueSize - 5) : this._config.valueSize;
    const windSz = this._config.compact ? Math.max(18, this._config.windValueSize - 4) : this._config.windValueSize;
    const minH = this._config.compact ? Math.max(140, this._config.panelMinHeight - 36) : this._config.panelMinHeight;
    const gap = this._config.compact ? Math.min(8, this._config.gridGap) : this._config.gridGap;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          container-type: inline-size;
          font-family: var(--ha-card-font-family, var(--primary-font-family, Roboto, system-ui, -apple-system, sans-serif));
        }

        .ec-root {
          --ec-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
          --ec-border: var(--divider-color, rgba(0, 0, 0, 0.14));
          --ec-inner-border: rgba(0, 0, 0, 0.14);
          --ec-text: var(--primary-text-color, #212121);
          --ec-muted: var(--secondary-text-color, #757575);
          --ec-title: #9e9e9e;
          --ec-updated: #9e9e9e;
          --ec-accent: #4db6ac;
          --ec-green: #81c784;
          --ec-red: #ff8a65;
          --ec-blue: #64b5f6;
          --ec-batt-ok: #81c784;
          --ec-batt-low: #ff8a65;
          --ec-cmp-deg: #616161;
          --ec-cmp-sub: #757575;
          --ec-cmp-cardinal: #37474f;
          --ec-cmp-arrow: #2196f3;
          --ec-cmp-north: #ef5350;
          --ec-radius: var(--ha-card-border-radius, 12px);
          --ec-inner-radius: ${this._config.innerBorderRadius}px;
          color: var(--ec-text);
          box-sizing: border-box;
        }

        .ec-root.ec-high-contrast[data-theme="light"] {
          --ec-green: #2e9e5b;
          --ec-red: #e56b4d;
          --ec-blue: #3b8ee0;
          --ec-batt-ok: #46a868;
          --ec-batt-low: #e67e43;
          --ec-title: var(--secondary-text-color, #64748b);
          --ec-updated: var(--secondary-text-color, #64748b);
        }

        .ec-root[data-theme="dark"] {
          --ec-bg: var(--ha-card-background, var(--card-background-color, #1c1f24));
          --ec-border: var(--divider-color, rgba(255, 255, 255, 0.12));
          --ec-inner-border: rgba(255, 255, 255, 0.14);
          --ec-text: var(--primary-text-color, #f1f5f9);
          --ec-muted: var(--secondary-text-color, #9aa6b2);
          --ec-title: #9e9e9e;
          --ec-updated: #9e9e9e;
          --ec-green: #81c784;
          --ec-red: #ff8a65;
          --ec-blue: #64b5f6;
          --ec-batt-ok: #81c784;
          --ec-batt-low: #ff8a65;
          --ec-cmp-deg: #9e9e9e;
          --ec-cmp-sub: #bdbdbd;
          --ec-cmp-cardinal: #e0e0e0;
        }

        .ec-root *,
        .ec-root *::before,
        .ec-root *::after {
          box-sizing: border-box;
        }

        /* Header */
        .ec-header {
          text-align: center;
          padding: 8px 12px 14px;
        }
        .ec-single .ec-header {
          background: var(--ec-bg);
          border: 1px solid var(--ec-border);
          border-radius: var(--ec-radius);
          padding: 14px 16px;
        }
        .ec-shadow .ec-header,
        .ec-shadow .ec-panel {
          box-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.08));
        }
        .ec-transparent .ec-header,
        .ec-transparent .ec-panel {
          background: transparent;
        }
        .ec-noborder .ec-header,
        .ec-noborder .ec-panel {
          border-color: transparent;
          box-shadow: none;
        }
        .ec-no-inner-border .ec-split,
        .ec-no-inner-border .ec-col + .ec-col,
        .ec-no-inner-border .ec-batt-table,
        .ec-no-inner-border .ec-batt-divider,
        .ec-no-inner-border .ec-batt-split .ec-batt-val {
          border-color: transparent;
        }

        .ec-station-title {
          font-size: ${titleSz}px;
          font-weight: 700;
          line-height: 1.25;
          color: var(--ec-title-main, var(--ec-text));
        }
        .ec-forecast {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin: 9px 0 8px;
          font-size: 14.5px;
          font-weight: 700;
          color: var(--ec-text);
        }
        .ec-forecast ha-icon,
        .ec-weather-svg,
        .ec-forecast-emoji {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ec-updated {
          font-size: 11.5px;
          color: var(--ec-updated);
        }
        .ec-updated b {
          font-weight: 700;
        }
        .ec-updated.ec-stale {
          color: var(--ec-red);
        }

        /* Responsive Grid */
        .ec-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: ${gap}px;
          align-items: stretch;
        }

        @container (max-width: ${tablet}px) {
          .ec-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @container (max-width: ${mobile}px) {
          .ec-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Panels */
        .ec-panel {
          background: var(--ec-bg);
          border: 1px solid var(--ec-border);
          border-radius: var(--ec-radius);
          padding: ${this._config.compact ? "10px 10px 10px" : "14px 14px 14px"};
          display: flex;
          flex-direction: column;
          min-height: ${minH}px;
          overflow: hidden;
        }

        .ec-panel-title {
          text-align: center;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--ec-title);
          margin-bottom: 4px;
          line-height: 1.2;
        }

        /* Shared header slot for Solar moon & Battery NORMAL so inner borders line up exactly */
        .ec-panel-subhdr {
          min-height: 22px;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
        }
        .ec-subhdr-moon {
          display: grid;
          grid-template-columns: 50% 50%;
          width: 100%;
        }
        .ec-subhdr-half {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ec-subhdr-batt {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.3px;
          justify-content: flex-start;
        }
        .ec-batt-divider {
          border-top: 1px solid var(--ec-inner-border);
          margin-bottom: 8px;
          width: 100%;
        }

        .ec-split {
          flex: 1;
          display: grid;
          border: 1px solid var(--ec-inner-border);
          border-radius: var(--ec-inner-radius);
          overflow: hidden;
        }
        .ec-two {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .ec-rain {
          grid-template-columns: 44% 56%;
        }
        .ec-wind {
          grid-template-columns: 26% 48% 26%;
        }

        .ec-col {
          padding: ${this._config.compact ? "8px 6px" : "9px 8px"};
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 3px;
          min-width: 0;
        }
        .ec-col + .ec-col {
          border-left: 1px solid var(--ec-inner-border);
        }
        .ec-col-center {
          justify-content: center;
        }

        .ec-metric-label {
          font-size: 11.5px;
          color: var(--ec-text);
          line-height: 1.25;
          margin-bottom: 1px;
        }
        .ec-value-row {
          display: inline-flex;
          align-items: baseline;
          justify-content: center;
          gap: 3px;
          line-height: 1.08;
          margin: 2px 0 3px;
        }
        .ec-value {
          font-size: ${valSz}px;
          font-weight: 700;
          letter-spacing: -0.5px;
          color: var(--ec-text);
          font-variant-numeric: tabular-nums;
        }
        .ec-value-md {
          font-size: ${windSz}px;
        }
        .ec-value-compact {
          margin: 2px 0 2px;
        }
        .ec-unit {
          font-size: 11.5px;
          font-weight: 400;
          color: var(--ec-text);
        }

        .ec-trend {
          font-size: 12.5px;
          font-weight: 400;
          color: var(--ec-accent);
          line-height: 1.3;
          font-variant-numeric: tabular-nums;
        }
        .ec-trend-directional .ec-trend.ec-up { color: var(--ec-red); }
        .ec-trend-directional .ec-trend.ec-down { color: var(--ec-blue); }

        .ec-minmax {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          font-size: 12px;
          line-height: 1.35;
          font-variant-numeric: tabular-nums;
        }
        .ec-max { color: var(--ec-red); }
        .ec-min { color: var(--ec-blue); }
        .ec-green { color: var(--ec-green); font-weight: 700; }
        .ec-muted { color: var(--ec-muted); }

        .ec-kv-line {
          display: inline-flex;
          align-items: baseline;
          justify-content: center;
          gap: 7px;
          font-size: 11.5px;
          line-height: 1.35;
          white-space: nowrap;
        }
        .ec-kv-line span {
          color: var(--ec-text);
        }
        .ec-kv-line b {
          font-size: 12px;
        }

        /* Solar & Moon */
        .ec-moon-row {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          font-size: 11.5px;
          color: var(--ec-text);
          line-height: 1;
        }
        .ec-moon-row ha-icon {
          color: var(--ec-text);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ec-moon-spacer {
          visibility: hidden;
        }
        .ec-sun-label {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 11.5px;
          color: var(--ec-text);
          margin-top: 5px;
        }
        .ec-sun-label ha-icon {
          color: var(--ec-text);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ec-sun-time {
          font-size: 12.5px;
          font-weight: 700;
          color: var(--ec-text);
          font-variant-numeric: tabular-nums;
        }

        /* Rainfall */
        .ec-rain-daily {
          margin-top: 10px;
        }
        .ec-rain-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 100%;
          padding: 0 6px;
        }
        .ec-rain-row {
          display: flex;
          align-items: baseline;
          gap: 9px;
          font-size: 11.5px;
          font-variant-numeric: tabular-nums;
        }
        .ec-rain-center .ec-rain-row {
          justify-content: center;
        }
        .ec-rain-spread .ec-rain-row {
          justify-content: space-between;
        }
        .ec-rain-row span {
          color: var(--ec-text);
        }
        .ec-rain-row b {
          font-size: 12px;
        }

        /* Wind Compass SVG */
        .ec-compass-cell {
          padding: 4px 4px;
        }
        .ec-compass {
          width: 100%;
          max-width: ${this._config.compassSize}px;
          height: auto;
          aspect-ratio: 1 / 1;
          display: block;
          overflow: visible;
        }
        .ec-compass text {
          font-family: inherit;
          text-anchor: middle;
          dominant-baseline: central;
        }
        .cmp-main { fill: var(--ec-text); font-size: 21px; font-weight: 700; }
        .cmp-sub { fill: var(--ec-cmp-sub); font-size: 9px; }
        .cmp-deg { fill: var(--ec-cmp-deg); font-size: 8px; }
        .cmp-cardinal { fill: var(--ec-cmp-cardinal); font-size: 11.5px; font-weight: 700; }
        .cmp-north { fill: var(--ec-cmp-north); font-size: 12px; font-weight: 700; }
        .cmp-dir { fill: var(--ec-accent); font-size: 13px; font-weight: 700; }
        .ec-sub-time {
          font-size: 11.5px;
          color: var(--ec-text);
          font-variant-numeric: tabular-nums;
        }

        /* Battery aligned with Pressure top divider */
        .ec-panel-battery {
          justify-content: flex-start;
        }
        .ec-batt-ok { color: var(--ec-batt-ok); }
        .ec-batt-low { color: var(--ec-batt-low); }
        .ec-batt-unknown { color: var(--ec-muted); }
        .ec-batt-table {
          border: 1px solid var(--ec-inner-border);
          border-radius: var(--ec-inner-radius);
          overflow: hidden;
        }
        .ec-batt-row {
          font-size: 12.5px;
          align-items: center;
        }
        .ec-batt-row + .ec-batt-row {
          border-top: 1px solid var(--ec-inner-border);
        }
        .ec-batt-split {
          display: grid;
          grid-template-columns: 50% 50%;
        }
        .ec-batt-split .ec-batt-name {
          padding: 7px 10px;
          text-align: left;
        }
        .ec-batt-split .ec-batt-val {
          padding: 7px 10px;
          text-align: right;
          border-left: 1px solid var(--ec-inner-border);
        }
        .ec-batt-flex {
          display: flex;
          justify-content: space-between;
          padding: 7px 10px;
        }
        .ec-batt-name {
          color: var(--ec-text);
          font-weight: 400;
        }
        .ec-batt-val {
          font-weight: 700;
        }

        /* Clickable affordance */
        .ec-click {
          cursor: pointer;
          transition: opacity 0.14s ease;
        }
        .ec-click:hover {
          opacity: 0.8;
        }
        .ec-panel-title,
        .ec-subhdr-batt {
          cursor: default;
        }
      </style>
      <div class="${rootClasses}" data-theme="${dark}"${customVarsCss ? ` style="${esc(customVarsCss)}"` : ""}>
        ${bodyHtml}
      </div>
    `;

    this.shadowRoot.querySelectorAll(".ec-click[data-entity]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const eid = el.dataset.entity;
        if (eid) this._handleClick(eid);
      });
    });
  }
}

if (!customElements.get("ecowitt-dashboard-card")) {
  customElements.define("ecowitt-dashboard-card", EcowittDashboardCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "ecowitt-dashboard-card")) {
  window.customCards.push({
    type: "ecowitt-dashboard-card",
    name: "Ecowitt Dashboard Card",
    description:
      "Ecowitt-style weather station dashboard card with adaptive theme, SVG wind compass, auto VPD (kPa), unit conversion, multi-language & custom labels.",
  });
}

console.info(
  `%c ECOWITT-DASHBOARD-CARD %c v${CARD_VERSION} `,
  "color: #fff; background: #4db6ac; font-weight: 700; border-radius: 3px 0 0 3px;",
  "color: #4db6ac; background: #1c1f24; font-weight: 700; border-radius: 0 3px 3px 0;"
);
