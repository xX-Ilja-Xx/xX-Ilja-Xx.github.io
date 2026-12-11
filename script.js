document.addEventListener("DOMContentLoaded", () => {
  // Apply seasonal XP desktop theme automatically (or via ?season=... / saved preference)
  const SEASON_STORAGE_KEY = "ilja-os-season-mode-v1";
  const SEASON_LABELS = {
    winter: "Winter",
    spring: "Spring",
    summer: "Summer",
    autumn: "Autumn"
  };

  function getSeasonFromDate(date = new Date()) {
    const month = date.getMonth();
    if (month === 11 || month <= 1) return "winter";
    if (month <= 4) return "spring";
    if (month <= 7) return "summer";
    return "autumn";
  }

  const validSeasons = new Set(["winter", "spring", "summer", "autumn"]);
  const seasonParam = new URLSearchParams(window.location.search).get("season");

  function getSavedSeasonMode() {
    try {
      const saved = localStorage.getItem(SEASON_STORAGE_KEY);
      if (saved === "auto" || validSeasons.has(saved)) return saved;
    } catch (err) {
      // ignore storage errors
    }
    return "auto";
  }

  function saveSeasonMode(mode) {
    try {
      localStorage.setItem(SEASON_STORAGE_KEY, mode);
    } catch (err) {
      // ignore storage errors
    }
  }

  let seasonMode = validSeasons.has(seasonParam) ? seasonParam : getSavedSeasonMode();
  const seasonAmbientEl = document.getElementById("season-ambient");

  function renderSeasonParticles(season) {
    if (!seasonAmbientEl) return;
    seasonAmbientEl.innerHTML = "";

    if (season !== "spring") return;

    const count = 12;
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement("span");
      el.className = "season-particle";
      el.textContent = "🌸";

      const duration = 12 + Math.random() * 11;
      const delay = -(Math.random() * duration);
      const swayX = (Math.random() - 0.5) * 90;
      const endX = (Math.random() - 0.5) * 110;
      const rotStart = Math.round(Math.random() * 360);
      const rotDelta = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.round(Math.random() * 180));

      el.style.left = `${(Math.random() * 96).toFixed(1)}%`;
      el.style.fontSize = `${(12 + Math.random() * 8).toFixed(1)}px`;
      el.style.opacity = `${(0.45 + Math.random() * 0.35).toFixed(2)}`;
      el.style.setProperty("--fall-duration", `${duration.toFixed(2)}s`);
      el.style.setProperty("--fall-delay", `${delay.toFixed(2)}s`);
      el.style.setProperty("--sway-x", `${swayX.toFixed(0)}px`);
      el.style.setProperty("--end-x", `${endX.toFixed(0)}px`);
      el.style.setProperty("--rot-start", `${rotStart}deg`);
      el.style.setProperty("--rot-mid", `${rotStart + Math.round(rotDelta / 2)}deg`);
      el.style.setProperty("--rot-end", `${rotStart + rotDelta}deg`);

      seasonAmbientEl.appendChild(el);
    }
  }

  function applySeasonTheme() {
    const dateSeason = getSeasonFromDate();
    const resolvedSeason = seasonMode === "auto" ? dateSeason : seasonMode;
    document.body.dataset.season = resolvedSeason;
    renderSeasonParticles(resolvedSeason);
    return { dateSeason, resolvedSeason };
  }

  applySeasonTheme();

  const icons = document.querySelectorAll(".icon");
  const iosDockItems = document.querySelectorAll(".ios-dock-item");
  const windows = document.querySelectorAll(".window");
  const taskbarWindows = document.getElementById("taskbar-windows");
  const clockEl = document.getElementById("taskbar-clock");
  const iosStatusTimeEl = document.getElementById("ios-status-time");
  const taskbarWifiBtn = document.getElementById("taskbar-wifi");
  const iosStatusWifiBtn = document.getElementById("ios-status-wifi");
  const wifiMenuEl = document.getElementById("wifi-menu");
  const wifiMenuStatusEl = document.getElementById("wifi-menu-status");
  const wifiListEl = document.getElementById("wifi-list");
  const wifiRefreshBtn = document.getElementById("wifi-refresh-btn");
  const wifiWarningModalEl = document.getElementById("wifi-warning-modal");
  const wifiWarningOkBtn = document.getElementById("wifi-warning-ok");
  const wifiWarningCloseXBtn = document.getElementById("wifi-warning-close-x");
  const desktopEl = document.querySelector(".desktop");
  const desktopArea =
    document.querySelector(".desktop-icons") || desktopEl;
  const selectionBoxEl = document.getElementById("selection-box");
  const welcomeSplashEl = document.getElementById("welcome-splash");

  function isMobileView() {
    return window.innerWidth <= 600;
  }

  function getPoint(evt) {
    if (evt.touches && evt.touches[0]) {
      return { x: evt.touches[0].clientX, y: evt.touches[0].clientY };
    }
    return { x: evt.clientX, y: evt.clientY };
  }

  // NEW: Start button + menu elements
  const startButton = document.querySelector(".start-button");
  const startMenu = document.getElementById("start-menu");
  const shutdownBtn = document.getElementById("start-shutdown");
  const startProfile = document.getElementById("start-profile");   // NEW
  const startProjects = document.getElementById("start-projects"); // NEW
  const startContact = document.getElementById("start-contact");   // NEW
  const startWeather = document.getElementById("start-weather");   // NEW
  const startSeasons = document.getElementById("start-seasons");

  // Season switcher UI refs
  const seasonStatusEl = document.getElementById("season-status");
  const seasonAutoBtn = document.getElementById("season-auto-btn");
  const seasonOptionBtns = document.querySelectorAll("[data-season-choice]");

  // Weather UI refs
  const weatherLocationEl = document.getElementById("weather-location");
  const weatherTempEl = document.getElementById("weather-temp");
  const weatherConditionEl = document.getElementById("weather-condition");
  const weatherMetaEl = document.getElementById("weather-meta");
  const weatherForecastEl = document.getElementById("weather-forecast");
  const weatherNoteEl = document.getElementById("weather-note");
  const weatherEmojiEl = document.getElementById("weather-emoji");
  const openWeatherSearchBtn = document.getElementById("open-weather-search");
  const weatherRefreshBtn = document.getElementById("weather-refresh");

  // 2x2 iOS Home Screen Weather Widget refs
  const iosWeatherWidgetEl = document.getElementById("ios-weather-widget");
  const iosWidgetCityEl = document.getElementById("ios-widget-city");
  const iosWidgetTempEl = document.getElementById("ios-widget-temp");
  const iosWidgetCondEl = document.getElementById("ios-widget-cond");
  const iosWidgetEmojiEl = document.getElementById("ios-widget-emoji");

  // Camera app refs
  const cameraVideoEl = document.getElementById("camera-video");
  const cameraFlashEl = document.getElementById("camera-flash");
  const cameraStatusEl = document.getElementById("camera-status");
  const cameraCaptureBtn = document.getElementById("camera-capture-btn");
  const cameraFlipBtn = document.getElementById("camera-flip-btn");
  const cameraPreviewBarEl = document.getElementById("camera-preview-bar");
  const cameraPreviewImgEl = document.getElementById("camera-preview-img");
  const cameraDownloadLinkEl = document.getElementById("camera-download-link");
  const cameraClearBtn = document.getElementById("camera-clear-btn");

  // Weather Search sub-window refs
  const weatherSearchForm = document.getElementById("weather-search-form");
  const weatherSearchInput = document.getElementById("weather-search-input");
  const weatherSearchStatus = document.getElementById("weather-search-status");
  const weatherSearchResults = document.getElementById("weather-search-results");
  const weatherResetHelsinkiBtn = document.getElementById("weather-reset-helsinki");

  // Contact copy email refs
  const contactEmailEl = document.getElementById("contact-email");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailStatus = document.getElementById("copy-email-status");

  // Shutdown overlay refs
  const shutdownOverlay = document.getElementById("shutdown-overlay");
  let shutdownTimer = null;

  // Calendar tray popup refs
  const calendarMenu = document.getElementById("calendar-menu");
  const calendarLiveTimeEl = document.getElementById("calendar-live-time");
  const calendarLiveDateEl = document.getElementById("calendar-live-date");
  const calendarPrevBtn = document.getElementById("calendar-prev-month");
  const calendarNextBtn = document.getElementById("calendar-next-month");
  const calendarMonthSelect = document.getElementById("calendar-month-select");
  const calendarYearInput = document.getElementById("calendar-year-input");
  const calendarTodayBtn = document.getElementById("calendar-today-btn");
  const calendarGridEl = document.getElementById("calendar-grid");
  const calendarSelectedInfoEl = document.getElementById("calendar-selected-info");

  const WEATHER_MAX_AGE_MS = 10 * 60 * 1000; // 10 minutes
  const DEFAULT_WEATHER_LOCATION = {
    name: "Helsinki",
    region: "",
    country: "FI",
    latitude: 60.1699,
    longitude: 24.9384
  };
  let currentWeatherLocation = { ...DEFAULT_WEATHER_LOCATION };
  let weatherCache = { key: "", timestamp: 0, data: null };

  function formatLocationLabel(loc) {
    const parts = [loc.name];
    if (loc.country) {
      parts.push(loc.country);
    }
    return parts.join(", ");
  }

  function getLocationKey(loc) {
    return `${Number(loc.latitude).toFixed(4)},${Number(loc.longitude).toFixed(4)}`;
  }

  const weatherLookup = {
    0: { text: "Clear sky", emoji: "☀️" },
    1: { text: "Mainly clear", emoji: "🌤️" },
    2: { text: "Partly cloudy", emoji: "⛅" },
    3: { text: "Overcast", emoji: "☁️" },
    45: { text: "Fog", emoji: "🌫️" },
    48: { text: "Fog", emoji: "🌫️" },
    51: { text: "Light drizzle", emoji: "🌦️" },
    53: { text: "Drizzle", emoji: "🌦️" },
    55: { text: "Heavy drizzle", emoji: "🌧️" },
    56: { text: "Light freezing drizzle", emoji: "🌧️" },
    57: { text: "Freezing drizzle", emoji: "🌧️" },
    61: { text: "Light rain", emoji: "🌧️" },
    63: { text: "Rain", emoji: "🌧️" },
    65: { text: "Heavy rain", emoji: "🌧️" },
    66: { text: "Light freezing rain", emoji: "🌧️" },
    67: { text: "Freezing rain", emoji: "🌧️" },
    71: { text: "Light snow", emoji: "🌨️" },
    73: { text: "Snow", emoji: "🌨️" },
    75: { text: "Heavy snow", emoji: "❄️" },
    77: { text: "Snow grains", emoji: "❄️" },
    80: { text: "Light rain showers", emoji: "🌦️" },
    81: { text: "Rain showers", emoji: "🌧️" },
    82: { text: "Violent rain showers", emoji: "⛈️" },
    85: { text: "Snow showers", emoji: "🌨️" },
    86: { text: "Heavy snow showers", emoji: "❄️" },
    95: { text: "Thunderstorm", emoji: "⛈️" },
    96: { text: "Thunderstorm + hail", emoji: "⛈️" },
    99: { text: "Thunderstorm + heavy hail", emoji: "⛈️" }
  };

  function getWeatherInfo(code) {
    return weatherLookup[code] || { text: "Weather", emoji: "🌈" };
  }

  function formatTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (err) {
      return "--:--";
    }
  }

  function setWeatherStatus(message) {
    if (weatherConditionEl) weatherConditionEl.textContent = message;
    if (weatherMetaEl) weatherMetaEl.textContent = "";
    if (weatherForecastEl) weatherForecastEl.innerHTML = "";
    if (weatherNoteEl) weatherNoteEl.textContent = "";
    if (weatherEmojiEl) weatherEmojiEl.textContent = "";
    if (iosWidgetCondEl) iosWidgetCondEl.textContent = message;
  }

  function renderWeather(data) {
    if (!data || !data.current_weather || !data.daily) {
      setWeatherStatus("Unable to load weather data.");
      if (weatherNoteEl) weatherNoteEl.textContent = "Check your connection and try again.";
      return;
    }

    const current = data.current_weather;
    const daily = data.daily;
    const roundedTemp = `${Math.round(current.temperature)}°C`;
    const { text, emoji } = getWeatherInfo(current.weathercode);
    const locLabel = formatLocationLabel(currentWeatherLocation);

    if (weatherTempEl) weatherTempEl.textContent = roundedTemp;
    if (weatherConditionEl) {
      const wind = Math.round(current.windspeed);
      weatherConditionEl.textContent = `${text} · Wind ${wind} m/s`;
    }
    if (weatherEmojiEl) {
      weatherEmojiEl.textContent = emoji;
    }
    if (iosWidgetCityEl) iosWidgetCityEl.textContent = locLabel;
    if (iosWidgetTempEl) iosWidgetTempEl.textContent = roundedTemp;
    if (iosWidgetCondEl) iosWidgetCondEl.textContent = text;
    if (iosWidgetEmojiEl) iosWidgetEmojiEl.textContent = emoji;
    if (weatherMetaEl) {
      weatherMetaEl.textContent = `Updated ${formatTime(current.time)} · Source: Open-Meteo`;
    }

    if (weatherForecastEl) {
      weatherForecastEl.innerHTML = "";
      const days = daily.time || [];
      days.forEach((dayIso, idx) => {
        const maxArr = daily.temperature_2m_max || [];
        const minArr = daily.temperature_2m_min || [];
        const codeArr = daily.weathercode || [];
        const max = Math.round(maxArr[idx] ?? 0);
        const min = Math.round(minArr[idx] ?? 0);
        const code = codeArr[idx];
        const { text, emoji } = getWeatherInfo(code);

        const dayLabel = idx === 0
          ? "Today"
          : idx === 1
          ? "Tomorrow"
          : new Date(dayIso).toLocaleDateString([], { weekday: "short" });

        const item = document.createElement("div");
        item.className = "forecast-item";
        item.innerHTML = `
          <div class="forecast-day">${dayLabel}</div>
          <div class="forecast-temps">${max}°C / ${min}°C</div>
          <div class="forecast-note">${emoji} ${text}</div>
        `;
        weatherForecastEl.appendChild(item);
      });
    }

    if (weatherLocationEl) {
      weatherLocationEl.textContent = formatLocationLabel(currentWeatherLocation);
    }

    if (weatherNoteEl) {
      weatherNoteEl.textContent = `Live ${currentWeatherLocation.name} weather via Open-Meteo.`;
    }
  }

  async function fetchWeatherData() {
    const loc = currentWeatherLocation;
    const locLabel = formatLocationLabel(loc);
    if (weatherLocationEl) weatherLocationEl.textContent = locLabel;
    setWeatherStatus(`Loading ${loc.name} weather...`);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(loc.latitude)}&longitude=${encodeURIComponent(loc.longitude)}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=3&windspeed_unit=ms&timezone=auto`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      weatherCache = { key: getLocationKey(loc), timestamp: Date.now(), data: json };
      renderWeather(json);
    } catch (err) {
      setWeatherStatus("Could not fetch weather.");
      if (weatherNoteEl) weatherNoteEl.textContent = "Open-Meteo request failed. Please try again in a moment.";
    }
  }

  function loadWeather(force = false) {
    const age = Date.now() - weatherCache.timestamp;
    const currentKey = getLocationKey(currentWeatherLocation);
    if (!force && weatherCache.data && weatherCache.key === currentKey && age < WEATHER_MAX_AGE_MS) {
      renderWeather(weatherCache.data);
    } else {
      fetchWeatherData();
    }
  }

  function selectWeatherLocation(loc) {
    currentWeatherLocation = {
      name: loc.name,
      region: loc.region || "",
      country: loc.country || "",
      latitude: loc.latitude,
      longitude: loc.longitude
    };
    openWindowById("weather-window");
    loadWeather(true);
    if (weatherSearchStatus) {
      weatherSearchStatus.textContent = `Showing weather for ${formatLocationLabel(currentWeatherLocation)}.`;
    }
  }

  async function searchWeatherCities(query) {
    const trimmed = query.trim();
    if (!trimmed) {
      if (weatherSearchStatus) weatherSearchStatus.textContent = "Please enter a city name.";
      if (weatherSearchResults) weatherSearchResults.innerHTML = "";
      return;
    }

    if (weatherSearchStatus) weatherSearchStatus.textContent = `Searching for "${trimmed}"...`;
    if (weatherSearchResults) weatherSearchResults.innerHTML = "";

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const results = json.results || [];

      if (results.length === 0) {
        if (weatherSearchStatus) weatherSearchStatus.textContent = `No cities found for "${trimmed}".`;
        return;
      }

      if (weatherSearchStatus) {
        weatherSearchStatus.textContent = `Found ${results.length} match${results.length === 1 ? "" : "es"}. Click a city to load it:`;
      }

      if (weatherSearchResults) {
        results.forEach(place => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "weather-result-btn";

          const title = document.createElement("span");
          title.textContent = place.name;

          const sub = document.createElement("span");
          sub.className = "weather-result-sub";
          const details = [place.admin1, place.country].filter(Boolean).join(", ");
          sub.textContent = details || `${place.latitude.toFixed(2)}, ${place.longitude.toFixed(2)}`;

          btn.appendChild(title);
          btn.appendChild(sub);

          btn.addEventListener("click", () => {
            selectWeatherLocation({
              name: place.name,
              region: place.admin1 || "",
              country: place.country_code || place.country || "",
              latitude: place.latitude,
              longitude: place.longitude
            });
          });

          weatherSearchResults.appendChild(btn);
        });
      }
    } catch (err) {
      if (weatherSearchStatus) {
        weatherSearchStatus.textContent = "City search failed. Check your connection and try again.";
      }
    }
  }

  let zIndexCounter = 10;
  let windowCascadeIndex = 0;

  function positionWindowStaggered(win, anchorWin = null) {
    if (win.dataset.positioned === "true") return;

    const taskbarHeight = 32;
    const margin = 12;
    const winWidth = win.offsetWidth || 360;
    const winHeight = win.offsetHeight || 260;
    const maxLeft = Math.max(margin, window.innerWidth - winWidth - margin);
    const maxTop = Math.max(margin, window.innerHeight - taskbarHeight - winHeight - margin);

    let left;
    let top;

    if (anchorWin && anchorWin.style.display !== "none" && window.innerWidth > 600) {
      const anchorRect = anchorWin.getBoundingClientRect();
      const preferredRight = anchorRect.right + 16;
      if (preferredRight + winWidth + margin <= window.innerWidth) {
        left = preferredRight;
        top = anchorRect.top + 24;
      } else {
        left = anchorRect.left + 32;
        top = anchorRect.top + 32;
      }
    } else if (window.innerWidth <= 600) {
      const step = windowCascadeIndex % 5;
      windowCascadeIndex += 1;
      left = Math.max(8, Math.round((window.innerWidth - winWidth) / 2));
      top = 48 + step * 18;
    } else {
      const step = windowCascadeIndex % 6;
      windowCascadeIndex += 1;
      left = 130 + step * 28;
      top = 56 + step * 28;
    }

    win.style.left = `${Math.max(margin, Math.min(maxLeft, Math.round(left)))}px`;
    win.style.top = `${Math.max(margin, Math.min(maxTop, Math.round(top)))}px`;
    win.dataset.positioned = "true";
  }

  function activateWindow(win) {
    zIndexCounter += 1;
    win.style.zIndex = zIndexCounter;
    windows.forEach(w => w.classList.remove("active"));
    win.classList.add("active");

    const id = win.id;
    const btn = taskbarWindows.querySelector(`[data-window-id="${id}"]`);
    if (btn) {
      taskbarWindows.querySelectorAll(".taskbar-button").forEach(b => b.classList.add("inactive"));
      btn.classList.remove("inactive");
    }
  }

  function ensureTaskbarButton(win) {
    const id = win.id;
    if (!taskbarWindows.querySelector(`[data-window-id="${id}"]`)) {
      const btn = document.createElement("button");
      btn.className = "taskbar-button";
      btn.dataset.windowId = id;
      btn.textContent = win.querySelector(".window-title").textContent || "Window";
      btn.addEventListener("click", () => {
        if (win.style.display === "none" || win.dataset.minimized === "true") {
          win.style.display = "block";
          win.dataset.minimized = "false";
          activateWindow(win);
        } else {
          win.style.display = "none";
          win.dataset.minimized = "true";
          btn.classList.add("inactive");
        }
      });
      taskbarWindows.appendChild(btn);
    }
  }

  // Simple live Camera app (no recording/saving)
  let cameraStream = null;
  let cameraFacingMode = "environment";

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }
    if (cameraVideoEl) {
      cameraVideoEl.srcObject = null;
    }
  }

  async function startCamera() {
    if (!cameraVideoEl || !cameraStatusEl) return;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraStatusEl.textContent = "Camera is not supported in this browser.";
      cameraStatusEl.classList.remove("hidden");
      return;
    }

    stopCamera();
    cameraStatusEl.textContent = "Starting camera...";
    cameraStatusEl.classList.remove("hidden");

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: cameraFacingMode },
        audio: false
      });
      cameraVideoEl.srcObject = cameraStream;
      cameraStatusEl.classList.add("hidden");
    } catch (err) {
      cameraStatusEl.textContent = "Camera access denied or unavailable.";
      cameraStatusEl.classList.remove("hidden");
    }
  }

  if (cameraFlipBtn) {
    cameraFlipBtn.addEventListener("click", () => {
      cameraFacingMode = cameraFacingMode === "environment" ? "user" : "environment";
      startCamera();
    });
  }

  if (cameraCaptureBtn && cameraVideoEl) {
    cameraCaptureBtn.addEventListener("click", () => {
      if (!cameraStream || cameraVideoEl.videoWidth === 0 || cameraVideoEl.videoHeight === 0) {
        return;
      }

      if (cameraFlashEl) {
        cameraFlashEl.classList.add("active");
        requestAnimationFrame(() => {
          setTimeout(() => cameraFlashEl.classList.remove("active"), 40);
        });
      }

      const canvas = document.createElement("canvas");
      canvas.width = cameraVideoEl.videoWidth;
      canvas.height = cameraVideoEl.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(cameraVideoEl, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL("image/png");
      if (cameraPreviewImgEl) cameraPreviewImgEl.src = dataUrl;
      if (cameraDownloadLinkEl) cameraDownloadLinkEl.href = dataUrl;
      if (cameraPreviewBarEl) cameraPreviewBarEl.classList.add("visible");
    });
  }

  if (cameraClearBtn && cameraPreviewBarEl) {
    cameraClearBtn.addEventListener("click", () => {
      cameraPreviewBarEl.classList.remove("visible");
      if (cameraPreviewImgEl) cameraPreviewImgEl.removeAttribute("src");
      if (cameraDownloadLinkEl) cameraDownloadLinkEl.removeAttribute("href");
    });
  }

  // NEW: helper to open a window by id (used by icons + Start menu)
  function openWindowById(id, options = {}) {
    if (!id) return;
    const win = document.getElementById(id);
    if (!win) return;
    win.style.display = "block";
    win.dataset.minimized = "false";
    positionWindowStaggered(win, options.anchorWin || null);
    ensureTaskbarButton(win);
    activateWindow(win);
    if (id === "camera-window") {
      startCamera();
    }
  }

  icons.forEach(icon => {
    icon.addEventListener("dblclick", () => {
      const targetId = icon.dataset.window;
      openWindowById(targetId); // CHANGED: use helper
      if (targetId === "weather-window") {
        loadWeather();
      }
    });
  });

  iosDockItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetId = item.dataset.window;
      openWindowById(targetId);
      if (targetId === "weather-window") {
        loadWeather();
      }
    });
  });

  if (iosWeatherWidgetEl) {
    iosWeatherWidgetEl.addEventListener("click", () => {
      openWindowById("weather-window");
      loadWeather();
    });
  }

  windows.forEach(win => {
    const titlebar = win.querySelector(".window-titlebar");
    const btnClose = win.querySelector(".btn-close");
    const btnMin = win.querySelector(".btn-minimize");

    btnClose.addEventListener("click", () => {
      win.style.display = "none";
      if (win.id === "camera-window") {
        stopCamera();
      }
      // remove the taskbar button entirely when window is closed
      const btn = taskbarWindows.querySelector(`[data-window-id="${win.id}"]`);
      if (btn) {
        btn.remove();
      }
    });

    btnMin.addEventListener("click", () => {
      win.style.display = "none";
      win.dataset.minimized = "true";
      if (win.id === "camera-window") {
        stopCamera();
      }
      const btn = taskbarWindows.querySelector(`[data-window-id="${win.id}"]`);
      if (btn) {
        btn.classList.add("inactive");
      }
    });

    win.addEventListener("mousedown", () => {
      if (win.style.display !== "none") {
        activateWindow(win);
      }
    });

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    titlebar.addEventListener("mousedown", (e) => {
      if (isMobileView()) return;
      if (e.target.closest(".window-controls")) return;
      isDragging = true;
      win.dataset.positioned = "true";
      const rect = win.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      activateWindow(win);
      document.body.style.userSelect = "none";
    });

    titlebar.addEventListener("touchstart", (e) => {
      if (isMobileView()) return;
      if (e.target.closest(".window-controls")) return;
      const point = getPoint(e);
      isDragging = true;
      win.dataset.positioned = "true";
      const rect = win.getBoundingClientRect();
      offsetX = point.x - rect.left;
      offsetY = point.y - rect.top;
      activateWindow(win);
      document.body.style.userSelect = "none";
      e.preventDefault();
    }, { passive: false });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const x = e.clientX - offsetX;
      const y = e.clientY - offsetY;
      win.style.left = Math.max(0, Math.min(window.innerWidth - 100, x)) + "px";
      win.style.top = Math.max(0, Math.min(window.innerHeight - 80, y)) + "px";
    });

    document.addEventListener("mouseup", () => {
      isDragging = false;
      document.body.style.userSelect = "";
    });

    document.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      const point = getPoint(e);
      const x = point.x - offsetX;
      const y = point.y - offsetY;
      win.style.left = Math.max(0, Math.min(window.innerWidth - 100, x)) + "px";
      win.style.top = Math.max(0, Math.min(window.innerHeight - 80, y)) + "px";
      e.preventDefault();
    }, { passive: false });

    document.addEventListener("touchend", () => {
      if (isDragging) {
        isDragging = false;
        document.body.style.userSelect = "";
      }
    }, { passive: false });

    // NEW: add bottom-right resize handle to this window
    const resizer = document.createElement("div");
    resizer.className = "window-resizer";
    win.appendChild(resizer);

    resizer.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      isResizing = true;
      resizeWin = win;
      const rect = win.getBoundingClientRect();
      startWidth = rect.width;
      startHeight = rect.height;
      resizeStartX = e.clientX;
      resizeStartY = e.clientY;
      activateWindow(win);
      document.body.style.userSelect = "none";
    });

    resizer.addEventListener("touchstart", (e) => {
      e.stopPropagation();
      e.preventDefault();
      const point = getPoint(e);
      isResizing = true;
      resizeWin = win;
      const rect = win.getBoundingClientRect();
      startWidth = rect.width;
      startHeight = rect.height;
      resizeStartX = point.x;
      resizeStartY = point.y;
      activateWindow(win);
      document.body.style.userSelect = "none";
    }, { passive: false });
  });

  // State for desktop icon selection, dragging, and marquee box
  let activeIcon = null;
  let draggedIcons = [];
  let iconDragStartX = 0;
  let iconDragStartY = 0;
  let iconDidDrag = false;
  let iconOffsetX = 0;
  let iconOffsetY = 0;
  let iconTouchStart = null;
  let iconTouchMoved = false;

  let isMarqueeSelecting = false;
  let marqueeStartX = 0;
  let marqueeStartY = 0;
  let marqueePreservedSelection = new Set();

  function clearIconSelection() {
    icons.forEach(ic => ic.classList.remove("selected"));
  }

  function selectSingleIcon(targetIcon) {
    icons.forEach(ic => ic.classList.toggle("selected", ic === targetIcon));
  }

  // Make desktop icons selectable & draggable within the desktop area
  icons.forEach((icon, index) => {
    icon.style.position = "absolute";

    // simple default layout if no position is set yet
    if (!icon.style.left && !icon.style.top) {
      const baseX = 10;
      const baseY = 10;
      const verticalSpacing = 80;
      icon.style.left = `${baseX}px`;
      icon.style.top = `${baseY + index * verticalSpacing}px`;
    }

    icon.addEventListener("mousedown", (e) => {
      if (isMobileView()) return;
      if (e.button !== 0) return; // left button only
      e.stopPropagation();
      e.preventDefault();

      if (e.ctrlKey || e.metaKey) {
        icon.classList.toggle("selected");
      } else if (!icon.classList.contains("selected")) {
        selectSingleIcon(icon);
      }

      if (!desktopArea) return;
      const desktopRect = desktopArea.getBoundingClientRect();
      const selectedIcons = Array.from(icons).filter(ic => ic.classList.contains("selected"));
      const groupToDrag = selectedIcons.includes(icon) ? selectedIcons : [icon];

      activeIcon = icon;
      iconDragStartX = e.clientX;
      iconDragStartY = e.clientY;
      iconDidDrag = false;
      draggedIcons = groupToDrag.map(ic => {
        const rect = ic.getBoundingClientRect();
        return {
          icon: ic,
          startLeft: rect.left - desktopRect.left,
          startTop: rect.top - desktopRect.top,
          width: rect.width,
          height: rect.height
        };
      });
      document.body.style.userSelect = "none";
    });

    icon.addEventListener("click", (e) => {
      if (isMobileView()) {
        const targetId = icon.dataset.window;
        openWindowById(targetId);
        if (targetId === "weather-window") {
          loadWeather();
        }
        return;
      }
      if (!iconDidDrag && !e.ctrlKey && !e.metaKey) {
        selectSingleIcon(icon);
      }
    });

    icon.addEventListener("touchstart", (e) => {
      if (isMobileView()) return;
      const point = getPoint(e);
      selectSingleIcon(icon);
      iconTouchStart = point;
      iconTouchMoved = false;
      activeIcon = icon;
      const rect = icon.getBoundingClientRect();
      iconOffsetX = point.x - rect.left;
      iconOffsetY = point.y - rect.top;
      document.body.style.userSelect = "none";
      e.preventDefault();
    }, { passive: false });
  });

    if (desktopEl && desktopArea) {
    desktopEl.addEventListener("mousedown", (e) => {
      if (isMobileView()) return;
      if (e.button !== 0) return;
      if (e.target.closest(".icon, .window, .taskbar, .start-menu, .calendar-menu")) {
        return;
      }

      marqueePreservedSelection =
        e.ctrlKey || e.metaKey
          ? new Set(Array.from(icons).filter(ic => ic.classList.contains("selected")))
          : new Set();

      if (!(e.ctrlKey || e.metaKey)) {
        clearIconSelection();
      }

      isMarqueeSelecting = true;
      marqueeStartX = e.clientX;
      marqueeStartY = e.clientY;
      document.body.style.userSelect = "none";
    });
  }

  document.addEventListener("mousemove", (e) => {
    if (isMarqueeSelecting && desktopArea && selectionBoxEl) {
      const desktopRect = desktopArea.getBoundingClientRect();
      const clampedStartX = Math.max(desktopRect.left, Math.min(desktopRect.right, marqueeStartX));
      const clampedStartY = Math.max(desktopRect.top, Math.min(desktopRect.bottom, marqueeStartY));
      const curX = Math.max(desktopRect.left, Math.min(desktopRect.right, e.clientX));
      const curY = Math.max(desktopRect.top, Math.min(desktopRect.bottom, e.clientY));

      const left = Math.min(clampedStartX, curX);
      const top = Math.min(clampedStartY, curY);
      const right = Math.max(clampedStartX, curX);
      const bottom = Math.max(clampedStartY, curY);
      const width = right - left;
      const height = bottom - top;

      if (width > 3 || height > 3) {
        selectionBoxEl.style.display = "block";
        selectionBoxEl.style.left = `${left - desktopRect.left}px`;
        selectionBoxEl.style.top = `${top - desktopRect.top}px`;
        selectionBoxEl.style.width = `${width}px`;
        selectionBoxEl.style.height = `${height}px`;

        icons.forEach(ic => {
          const r = ic.getBoundingClientRect();
          const intersects = !(
            r.right < left ||
            r.left > right ||
            r.bottom < top ||
            r.top > bottom
          );
          const shouldSelect = intersects || marqueePreservedSelection.has(ic);
          ic.classList.toggle("selected", shouldSelect);
        });
      }
      return;
    }

    if (draggedIcons.length === 0 || !desktopArea) return;

    const dx = e.clientX - iconDragStartX;
    const dy = e.clientY - iconDragStartY;
    if (!iconDidDrag && Math.hypot(dx, dy) < 3) return;
    iconDidDrag = true;

    const desktopRect = desktopArea.getBoundingClientRect();
    draggedIcons.forEach(item => {
      const newLeft = Math.max(0, Math.min(desktopRect.width - item.width, item.startLeft + dx));
      const newTop = Math.max(0, Math.min(desktopRect.height - item.height, item.startTop + dy));
      item.icon.style.left = `${newLeft}px`;
      item.icon.style.top = `${newTop}px`;
    });
  });

  document.addEventListener("touchmove", (e) => {
    if (!activeIcon || !desktopArea) return;
    const point = getPoint(e);
    if (iconTouchStart && !iconTouchMoved) {
      const dx = point.x - iconTouchStart.x;
      const dy = point.y - iconTouchStart.y;
      if (Math.hypot(dx, dy) > 6) {
        iconTouchMoved = true;
      }
    }

    const desktopRect = desktopArea.getBoundingClientRect();
    const iconRect = activeIcon.getBoundingClientRect();

    let newLeft = point.x - desktopRect.left - iconOffsetX;
    let newTop = point.y - desktopRect.top - iconOffsetY;

    newLeft = Math.max(0, Math.min(desktopRect.width - iconRect.width, newLeft));
    newTop = Math.max(0, Math.min(desktopRect.height - iconRect.height, newTop));

    activeIcon.style.left = `${newLeft}px`;
    activeIcon.style.top = `${newTop}px`;
    e.preventDefault();
  }, { passive: false });

  // NEW: state for resizing windows
  let isResizing = false;
  let resizeWin = null;
  let resizeStartX = 0;
  let resizeStartY = 0;
  let startWidth = 0;
  let startHeight = 0;

  // NEW: handle window resize on mousemove
  document.addEventListener("mousemove", (e) => {
    if (!isResizing || !resizeWin) return;

    const dx = e.clientX - resizeStartX;
    const dy = e.clientY - resizeStartY;

    const minWidth = 220;
    const minHeight = 120;

    const newWidth = Math.max(minWidth, startWidth + dx);
    const newHeight = Math.max(minHeight, startHeight + dy);

    resizeWin.style.width = `${newWidth}px`;
    resizeWin.style.height = `${newHeight}px`;
  });

  document.addEventListener("touchmove", (e) => {
    if (!isResizing || !resizeWin) return;
    const point = getPoint(e);
    const dx = point.x - resizeStartX;
    const dy = point.y - resizeStartY;

    const minWidth = 220;
    const minHeight = 120;

    const newWidth = Math.max(minWidth, startWidth + dx);
    const newHeight = Math.max(minHeight, startHeight + dy);

    resizeWin.style.width = `${newWidth}px`;
    resizeWin.style.height = `${newHeight}px`;
    e.preventDefault();
  }, { passive: false });

  document.addEventListener("mouseup", () => {
    if (isMarqueeSelecting) {
      isMarqueeSelecting = false;
      marqueePreservedSelection = new Set();
      if (selectionBoxEl) {
        selectionBoxEl.style.display = "none";
      }
      document.body.style.userSelect = "";
    }
    if (activeIcon || draggedIcons.length > 0) {
      activeIcon = null;
      draggedIcons = [];
      document.body.style.userSelect = "";
    }
    // NEW: stop window resizing
    if (isResizing) {
      isResizing = false;
      resizeWin = null;
      document.body.style.userSelect = "";
    }
  });

  document.addEventListener("touchend", () => {
    if (activeIcon) {
      if (!iconTouchMoved) {
        const targetId = activeIcon.dataset.window;
        openWindowById(targetId);
        if (targetId === "weather-window") {
          loadWeather();
        }
      }
      activeIcon = null;
      iconTouchStart = null;
      iconTouchMoved = false;
      document.body.style.userSelect = "";
    }
    if (isResizing) {
      isResizing = false;
      resizeWin = null;
      document.body.style.userSelect = "";
    }
  }, { passive: false });

  // NEW: small helper to close the Start menu
  function closeStartMenu() {
    if (!startMenu || !startButton) return;
    startMenu.classList.remove("visible");
    startButton.classList.remove("active");
  }

  // toggle Start menu on Start button click
  if (startButton && startMenu) {
    startButton.addEventListener("click", (e) => {
      e.stopPropagation();
      const willShow = !startMenu.classList.contains("visible");
      if (willShow) {
        closeCalendarMenu();
      }
      startMenu.classList.toggle("visible", willShow);
      startButton.classList.toggle("active", willShow);
    });
  }

  // NEW: open windows from Start menu items
  if (startProfile) {
    startProfile.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindowById("profile-window");
      closeStartMenu();
    });
  }

  if (startProjects) {
    startProjects.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindowById("projects-window");
      closeStartMenu();
    });
  }

  if (startContact) {
    startContact.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindowById("contact-window");
      closeStartMenu();
    });
  }

  if (startWeather) {
    startWeather.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindowById("weather-window");
      loadWeather();
      closeStartMenu();
    });
  }

  if (startSeasons) {
    startSeasons.addEventListener("click", (e) => {
      e.stopPropagation();
      openWindowById("season-window");
      updateSeasonSwitcherUI();
      closeStartMenu();
    });
  }

  // Season switcher logic
  function updateSeasonSwitcherUI() {
    const { dateSeason, resolvedSeason } = applySeasonTheme();
    const activeLabel = SEASON_LABELS[resolvedSeason] || resolvedSeason;
    const dateLabel = SEASON_LABELS[dateSeason] || dateSeason;

    if (seasonStatusEl) {
      seasonStatusEl.textContent =
        seasonMode === "auto"
          ? `Active: ${activeLabel} (Auto by current date)`
          : `Active: ${activeLabel} (Manual · Today's season: ${dateLabel})`;
    }

    if (seasonAutoBtn) {
      seasonAutoBtn.classList.toggle("is-selected", seasonMode === "auto");
      seasonAutoBtn.textContent = `Auto (Current Date: ${dateLabel})`;
    }

    seasonOptionBtns.forEach(btn => {
      const choice = btn.dataset.seasonChoice;
      const isActive = choice === resolvedSeason;
      btn.classList.toggle("is-active", isActive);

      const badge = btn.querySelector("[data-season-badge]");
      if (badge) {
        if (isActive && choice === dateSeason) {
          badge.textContent = seasonMode === "auto" ? "Active · Now" : "Active · Today";
        } else if (isActive) {
          badge.textContent = "Active";
        } else if (choice === dateSeason) {
          badge.textContent = "Today";
        } else {
          badge.textContent = "";
        }
      }
    });
  }

  if (seasonAutoBtn) {
    seasonAutoBtn.addEventListener("click", () => {
      seasonMode = "auto";
      saveSeasonMode("auto");
      updateSeasonSwitcherUI();
    });
  }

  seasonOptionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.seasonChoice;
      if (!validSeasons.has(choice)) return;
      seasonMode = choice;
      saveSeasonMode(choice);
      updateSeasonSwitcherUI();
    });
  });

  updateSeasonSwitcherUI();

  // close Start menu and Calendar popup when clicking anywhere else
  document.addEventListener("click", (e) => {
    if (startMenu && startButton) {
      if (
        !startMenu.contains(e.target) &&
        !startButton.contains(e.target)
      ) {
        closeStartMenu(); // CHANGED: use helper
      }
    }
    if (calendarMenu && clockEl) {
      if (
        !calendarMenu.contains(e.target) &&
        !clockEl.contains(e.target) &&
        (!iosStatusTimeEl || !iosStatusTimeEl.contains(e.target))
      ) {
        closeCalendarMenu();
      }
    }
    if (wifiMenuEl) {
      if (
        !wifiMenuEl.contains(e.target) &&
        (!taskbarWifiBtn || !taskbarWifiBtn.contains(e.target)) &&
        (!iosStatusWifiBtn || !iosStatusWifiBtn.contains(e.target))
      ) {
        closeWifiMenu();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeStartMenu();
      closeCalendarMenu();
      closeWifiMenu();
    }
  });

  // Weather sub-window & refresh actions
  if (openWeatherSearchBtn) {
    openWeatherSearchBtn.addEventListener("click", () => {
      const weatherWin = document.getElementById("weather-window");
      openWindowById("weather-search-window", { anchorWin: weatherWin });
      if (weatherSearchInput) {
        weatherSearchInput.focus();
      }
    });
  }

  if (weatherRefreshBtn) {
    weatherRefreshBtn.addEventListener("click", () => {
      loadWeather(true);
    });
  }

  if (weatherSearchForm && weatherSearchInput) {
    weatherSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      searchWeatherCities(weatherSearchInput.value);
    });
  }

  if (weatherResetHelsinkiBtn) {
    weatherResetHelsinkiBtn.addEventListener("click", () => {
      if (weatherSearchInput) weatherSearchInput.value = "";
      if (weatherSearchResults) weatherSearchResults.innerHTML = "";
      selectWeatherLocation(DEFAULT_WEATHER_LOCATION);
    });
  }

  // Copy email to clipboard in Contact window
  if (copyEmailBtn && contactEmailEl) {
    let copyResetTimer = null;

    copyEmailBtn.addEventListener("click", async () => {
      const email = contactEmailEl.textContent.trim();
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (err) {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch (err) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      copyEmailBtn.textContent = copied ? "Copied!" : "Copy failed";
      if (copyEmailStatus) {
        copyEmailStatus.textContent = copied ? "Copied to clipboard" : "Select email manually";
      }

      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
        if (copyEmailStatus) copyEmailStatus.textContent = "";
      }, 2000);
    });
  }

  // XP "Shut Down..." animation (2.5s), then close the site across browsers
  const SHUTDOWN_SUBMESSAGES = [
    "bai bai :P please hire me",
    "already leaving??? ... hire me maybe? :P",
    ""
  ];
  const shutdownSubmessageEl = document.getElementById("shutdown-submessage");

  function closeSiteNow() {
    try {
      window.open("", "_self");
      window.close();
    } catch (err) {
      // ignore
    }

    // Cross-browser fallback when window.close() is blocked
    try {
      window.location.replace("about:blank");
    } catch (err) {
      window.location.href = "about:blank";
    }
  }

  function triggerShutdown() {
    if (!shutdownOverlay) {
      closeSiteNow();
      return;
    }
    if (shutdownTimer) clearTimeout(shutdownTimer);

    if (shutdownSubmessageEl) {
      const msg = SHUTDOWN_SUBMESSAGES[Math.floor(Math.random() * SHUTDOWN_SUBMESSAGES.length)];
      shutdownSubmessageEl.textContent = msg;
    }

    closeCalendarMenu();
    shutdownOverlay.classList.add("visible", "stage-progress");
    shutdownOverlay.setAttribute("aria-hidden", "false");

    shutdownTimer = setTimeout(() => {
      closeSiteNow();
    }, 2500);
  }

  if (shutdownBtn) {
    shutdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeStartMenu();
      triggerShutdown();
    });
  }

  function updateClock() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, "0");
    const m = now.getMinutes().toString().padStart(2, "0");
    const d = now.getDate().toString().padStart(2, "0");
    const mo = (now.getMonth() + 1).toString().padStart(2, "0");
    const y = now.getFullYear();

    // time + date, e.g. "14:37  20.01.2026"
    clockEl.textContent = `${h}:${m}  ${d}.${mo}.${y}`;
    if (iosStatusTimeEl) {
      iosStatusTimeEl.textContent = `${h}:${m}`;
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Classic OS taskbar clock/calendar popup
  const initialNow = new Date();
  let calendarViewYear = initialNow.getFullYear();
  let calendarViewMonth = initialNow.getMonth();
  let calendarSelectedKey = formatDateKey(
    initialNow.getFullYear(),
    initialNow.getMonth(),
    initialNow.getDate()
  );

  function formatDateKey(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function getIsoWeekNumber(date) {
    const tmp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    return Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  }

  function updateCalendarLiveClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    if (calendarLiveTimeEl) {
      calendarLiveTimeEl.textContent = `${h}:${m}:${s}`;
    }
    if (calendarLiveDateEl) {
      calendarLiveDateEl.textContent = now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }
  }

  function renderCalendarSelectedInfo() {
    if (!calendarSelectedInfoEl) return;

    const selected = parseDateKey(calendarSelectedKey);
    const today = new Date();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diffDays = Math.round((selected - todayMidnight) / 86400000);

    let relativeText = "Today";
    if (diffDays === 1) relativeText = "Tomorrow";
    else if (diffDays === -1) relativeText = "Yesterday";
    else if (diffDays > 1) relativeText = `In ${diffDays} days`;
    else if (diffDays < -1) relativeText = `${Math.abs(diffDays)} days ago`;

    const formatted = selected.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    const weekNum = getIsoWeekNumber(selected);

    calendarSelectedInfoEl.textContent = `${formatted} · Wk ${weekNum} (${relativeText})`;
  }

  function renderCalendarGrid() {
    if (!calendarGridEl) return;

    if (calendarMonthSelect) {
      calendarMonthSelect.value = String(calendarViewMonth);
    }
    if (calendarYearInput) {
      calendarYearInput.value = String(calendarViewYear);
    }

    calendarGridEl.innerHTML = "";

    const today = new Date();
    const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

    const firstOfMonth = new Date(calendarViewYear, calendarViewMonth, 1);
    const startWeekday = (firstOfMonth.getDay() + 6) % 7; // Monday = 0, Sunday = 6
    const daysInMonth = new Date(calendarViewYear, calendarViewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(calendarViewYear, calendarViewMonth, 0).getDate();

    for (let cellIndex = 0; cellIndex < 42; cellIndex += 1) {
      let cellYear = calendarViewYear;
      let cellMonth = calendarViewMonth;
      let dayNum;
      let isOtherMonth = false;

      if (cellIndex < startWeekday) {
        isOtherMonth = true;
        dayNum = daysInPrevMonth - startWeekday + cellIndex + 1;
        cellMonth -= 1;
        if (cellMonth < 0) {
          cellMonth = 11;
          cellYear -= 1;
        }
      } else if (cellIndex >= startWeekday + daysInMonth) {
        isOtherMonth = true;
        dayNum = cellIndex - (startWeekday + daysInMonth) + 1;
        cellMonth += 1;
        if (cellMonth > 11) {
          cellMonth = 0;
          cellYear += 1;
        }
      } else {
        dayNum = cellIndex - startWeekday + 1;
      }

      const key = formatDateKey(cellYear, cellMonth, dayNum);
      const dayOfWeek = cellIndex % 7;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "calendar-day";
      btn.textContent = String(dayNum);

      if (isOtherMonth) btn.classList.add("other-month");
      if (dayOfWeek >= 5) btn.classList.add("is-weekend");
      if (key === todayKey) btn.classList.add("is-today");
      if (key === calendarSelectedKey) btn.classList.add("is-selected");

      btn.addEventListener("click", () => {
        calendarSelectedKey = key;
        if (isOtherMonth) {
          calendarViewYear = cellYear;
          calendarViewMonth = cellMonth;
        }
        renderCalendarGrid();
        renderCalendarSelectedInfo();
      });

      calendarGridEl.appendChild(btn);
    }
  }

  function shiftCalendarMonth(delta) {
    calendarViewMonth += delta;
    if (calendarViewMonth < 0) {
      calendarViewMonth = 11;
      calendarViewYear -= 1;
    } else if (calendarViewMonth > 11) {
      calendarViewMonth = 0;
      calendarViewYear += 1;
    }
    calendarViewYear = Math.max(1970, Math.min(2100, calendarViewYear));
    renderCalendarGrid();
  }

  if (calendarPrevBtn) {
    calendarPrevBtn.addEventListener("click", () => shiftCalendarMonth(-1));
  }

  if (calendarNextBtn) {
    calendarNextBtn.addEventListener("click", () => shiftCalendarMonth(1));
  }

  if (calendarMonthSelect) {
    calendarMonthSelect.addEventListener("change", () => {
      calendarViewMonth = Number(calendarMonthSelect.value);
      renderCalendarGrid();
    });
  }

  if (calendarYearInput) {
    calendarYearInput.addEventListener("change", () => {
      const parsedYear = parseInt(calendarYearInput.value, 10);
      if (!Number.isNaN(parsedYear)) {
        calendarViewYear = Math.max(1970, Math.min(2100, parsedYear));
      }
      renderCalendarGrid();
    });
  }

  if (calendarTodayBtn) {
    calendarTodayBtn.addEventListener("click", () => {
      const now = new Date();
      calendarViewYear = now.getFullYear();
      calendarViewMonth = now.getMonth();
      calendarSelectedKey = formatDateKey(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      );
      renderCalendarGrid();
      renderCalendarSelectedInfo();
    });
  }

  function openCalendarMenu() {
    if (!calendarMenu || !clockEl) return;
    closeStartMenu();
    closeWifiMenu();
    updateCalendarLiveClock();
    renderCalendarGrid();
    renderCalendarSelectedInfo();
    calendarMenu.classList.add("visible");
    clockEl.classList.add("active");
    clockEl.setAttribute("aria-expanded", "true");
  }

  function closeCalendarMenu() {
    if (!calendarMenu || !clockEl) return;
    calendarMenu.classList.remove("visible");
    clockEl.classList.remove("active");
    clockEl.setAttribute("aria-expanded", "false");
  }

  function toggleCalendarFromTaskbar(e) {
    if (e) e.stopPropagation();
    if (!calendarMenu) return;
    if (calendarMenu.classList.contains("visible")) {
      closeCalendarMenu();
    } else {
      openCalendarMenu();
    }
  }

  if (calendarMenu) {
    calendarMenu.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  if (clockEl) {
    clockEl.addEventListener("click", toggleCalendarFromTaskbar);
    clockEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCalendarFromTaskbar(e);
      }
    });
  }

  if (iosStatusTimeEl) {
    iosStatusTimeEl.addEventListener("click", toggleCalendarFromTaskbar);
    iosStatusTimeEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCalendarFromTaskbar(e);
      }
    });
  }

  updateCalendarLiveClock();
  setInterval(updateCalendarLiveClock, 1000);
  renderCalendarGrid();
  renderCalendarSelectedInfo();

  // Wireless Network Connection popup (desktop tray + mobile status bar)
  const WIFI_NETWORKS = [
    { ssid: "Ilja_5G_Home", strength: 3, secured: true },
    { ssid: "Haaga-Helia_Guest", strength: 3, secured: false },
    { ssid: "SpearID_FIDO2_Lab", strength: 2, secured: true },
    { ssid: "xX-Ilja-Xx_Hotspot", strength: 2, secured: true },
    { ssid: "FBI_Surveillance_Van_42", strength: 1, secured: true },
    { ssid: "CoffeeShop_Free_WiFi", strength: 1, secured: false }
  ];
  let connectedWifiSsid = "Ilja_5G_Home";
  let wifiConnectTimer = null;

  function renderWifiList() {
    if (!wifiListEl) return;
    wifiListEl.innerHTML = "";

    WIFI_NETWORKS.forEach(net => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wifi-item";
      if (net.ssid === connectedWifiSsid) {
        btn.classList.add("connected");
      }

      const nameSpan = document.createElement("span");
      nameSpan.textContent = net.ssid;

      const metaSpan = document.createElement("span");
      metaSpan.className = "wifi-item-meta";

      const statusText = document.createElement("span");
      statusText.textContent = net.ssid === connectedWifiSsid ? "Connected" : (net.secured ? "🔒" : "Open");

      const bars = document.createElement("span");
      bars.className = "wifi-signal-bars";
      bars.setAttribute("aria-hidden", "true");
      for (let i = 1; i <= 3; i += 1) {
        const bar = document.createElement("span");
        if (i <= net.strength) bar.classList.add("on");
        bars.appendChild(bar);
      }

      metaSpan.appendChild(statusText);
      metaSpan.appendChild(bars);
      btn.appendChild(nameSpan);
      btn.appendChild(metaSpan);

      btn.addEventListener("click", () => {
        if (net.ssid === "CoffeeShop_Free_WiFi") {
          closeWifiMenu();
          openWifiWarningModal();
          return;
        }
        if (net.ssid === connectedWifiSsid) return;
        if (wifiConnectTimer) clearTimeout(wifiConnectTimer);
        if (wifiMenuStatusEl) {
          wifiMenuStatusEl.textContent = `Connecting to ${net.ssid}...`;
        }
        wifiConnectTimer = setTimeout(() => {
          connectedWifiSsid = net.ssid;
          if (wifiMenuStatusEl) {
            wifiMenuStatusEl.textContent = `Connected to ${connectedWifiSsid}`;
          }
          if (taskbarWifiBtn) {
            taskbarWifiBtn.title = `Wireless Network Connection: ${connectedWifiSsid}`;
          }
          function openWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.add("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "false");
    if (wifiWarningOkBtn) wifiWarningOkBtn.focus();
  }

  function closeWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.remove("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "true");
  }

  if (wifiWarningOkBtn) {
    wifiWarningOkBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningCloseXBtn) {
    wifiWarningCloseXBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningModalEl) {
    wifiWarningModalEl.addEventListener("click", (e) => {
      if (e.target === wifiWarningModalEl) closeWifiWarningModal();
    });
  }

  renderWifiList();
        }, 450);
      });

      wifiListEl.appendChild(btn);
    });
  }

  function openWifiMenu() {
    if (!wifiMenuEl) return;
    closeStartMenu();
    closeCalendarMenu();
    function openWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.add("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "false");
    if (wifiWarningOkBtn) wifiWarningOkBtn.focus();
  }

  function closeWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.remove("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "true");
  }

  if (wifiWarningOkBtn) {
    wifiWarningOkBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningCloseXBtn) {
    wifiWarningCloseXBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningModalEl) {
    wifiWarningModalEl.addEventListener("click", (e) => {
      if (e.target === wifiWarningModalEl) closeWifiWarningModal();
    });
  }

  renderWifiList();
    wifiMenuEl.classList.add("visible");
    if (taskbarWifiBtn) {
      taskbarWifiBtn.classList.add("active");
      taskbarWifiBtn.setAttribute("aria-expanded", "true");
    }
    if (iosStatusWifiBtn) {
      iosStatusWifiBtn.classList.add("active");
      iosStatusWifiBtn.setAttribute("aria-expanded", "true");
    }
  }

  function closeWifiMenu() {
    if (!wifiMenuEl) return;
    wifiMenuEl.classList.remove("visible");
    if (taskbarWifiBtn) {
      taskbarWifiBtn.classList.remove("active");
      taskbarWifiBtn.setAttribute("aria-expanded", "false");
    }
    if (iosStatusWifiBtn) {
      iosStatusWifiBtn.classList.remove("active");
      iosStatusWifiBtn.setAttribute("aria-expanded", "false");
    }
  }

  function toggleWifiMenu(e) {
    if (e) e.stopPropagation();
    if (!wifiMenuEl) return;
    if (wifiMenuEl.classList.contains("visible")) {
      closeWifiMenu();
    } else {
      openWifiMenu();
    }
  }

  if (wifiMenuEl) {
    wifiMenuEl.addEventListener("click", (e) => e.stopPropagation());
  }

  if (taskbarWifiBtn) {
    taskbarWifiBtn.addEventListener("click", toggleWifiMenu);
  }

  if (iosStatusWifiBtn) {
    iosStatusWifiBtn.addEventListener("click", toggleWifiMenu);
  }

  if (wifiRefreshBtn) {
    wifiRefreshBtn.addEventListener("click", () => {
      if (wifiMenuStatusEl) {
        wifiMenuStatusEl.textContent = "Scanning for wireless networks...";
      }
      setTimeout(() => {
        if (wifiMenuStatusEl) {
          wifiMenuStatusEl.textContent = `Connected to ${connectedWifiSsid}`;
        }
        function openWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.add("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "false");
    if (wifiWarningOkBtn) wifiWarningOkBtn.focus();
  }

  function closeWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.remove("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "true");
  }

  if (wifiWarningOkBtn) {
    wifiWarningOkBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningCloseXBtn) {
    wifiWarningCloseXBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningModalEl) {
    wifiWarningModalEl.addEventListener("click", (e) => {
      if (e.target === wifiWarningModalEl) closeWifiWarningModal();
    });
  }

  renderWifiList();
      }, 450);
    });
  }

  function openWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.add("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "false");
    if (wifiWarningOkBtn) wifiWarningOkBtn.focus();
  }

  function closeWifiWarningModal() {
    if (!wifiWarningModalEl) return;
    wifiWarningModalEl.classList.remove("visible");
    wifiWarningModalEl.setAttribute("aria-hidden", "true");
  }

  if (wifiWarningOkBtn) {
    wifiWarningOkBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningCloseXBtn) {
    wifiWarningCloseXBtn.addEventListener("click", closeWifiWarningModal);
  }
  if (wifiWarningModalEl) {
    wifiWarningModalEl.addEventListener("click", (e) => {
      if (e.target === wifiWarningModalEl) closeWifiWarningModal();
    });
  }

  renderWifiList();

  const profileWindow = document.getElementById("profile-window");
  if (profileWindow && !isMobileView()) {
    // CHANGED: use helper for consistency (on mobile, start on iOS Home Screen)
    openWindowById("profile-window");
  }

  if (isMobileView()) {
    loadWeather();
  }

  // Subtle XP Welcome splash on initial page load
  if (welcomeSplashEl) {
    let splashDismissed = false;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function dismissWelcomeSplash() {
      if (splashDismissed) return;
      splashDismissed = true;
      welcomeSplashEl.classList.add("fade-out");
      setTimeout(() => {
        welcomeSplashEl.classList.add("hidden");
      }, prefersReducedMotion ? 0 : 360);
    }

    setTimeout(dismissWelcomeSplash, prefersReducedMotion ? 200 : 1350);
    welcomeSplashEl.addEventListener("click", dismissWelcomeSplash);
    document.addEventListener("keydown", dismissWelcomeSplash, { once: true });
  }
});