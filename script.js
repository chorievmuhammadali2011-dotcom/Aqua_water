const STORAGE_KEY = "aquasave_uz_auto30_v1";

// Настройки автоцикла: 30 секунд -> вытекает 5.5 литра (0.0055 м³)
const AUTO_DURATION_SEC = 30;
const AUTO_LITERS_TARGET = 5.5;
const AUTO_M3_TARGET = AUTO_LITERS_TARGET / 1000; // 0.0055 м³

const TARIFFS = {
  cold: 2200,
  warm: 5500,
  hot: 8800
};

const i18n = {
  ru: {
    subtitle: "Умная система воды",
    nav_meter: "Счётчик и расход",
    nav_problem: "Проблема в УЗ",
    nav_solutions: "Решения",
    reset_btn: "Сброс",
    hero_kicker: "ВОДА — ГЛАВНЫЙ РЕСУРС УЗБЕКИСТАНА",
    hero_title: 'Каждый литр<br><span class="gradient-text">имеет значение.</span>',
    hero_desc: "Нажмите «Тёплая» (или другой поток), чтобы запустить автоцикл на 30 секунд: за это время вытечет ровно 5.5 литра, счётчик будет крутиться, а затем кран закроется сам.",
    sim_hint: "Автоцикл 30 сек → 5.5 л (0.0055 м³):",
    turbo_off: "⚡ Сцена: 30 сек",
    turbo_on: "⚡ Сцена: ускорено (3 сек)",
    water_cold: "Холодная",
    water_warm: "Тёплая",
    water_hot: "Горячая",
    water_stop: "Стоп",
    status_closed: "КРАН ЗАКРЫТ",
    status_open: "АВТОПОТОК",
    auto_ready: "Автокран готов (30 сек · выльется 5.5 л)",
    auto_running: "Автоцикл идёт — выльется 5.5 л и закроется сам",
    auto_done: "Автоцикл завершён: вытекло 5.5 л (0.0055 м³), кран закрыт",
    lpm_unit: "л/мин",
    lpd_unit: "л/день",
    manual_step: "Ручной шаг:",
    period_kicker: "ПРОГНОЗ И СТАТИСТИКА ПОТРЕБЛЕНИЯ",
    period_title: "Расход за неделю, месяц и год",
    stat_total: "Всего на счётчике",
    stat_week: "За неделю (7 дней)",
    stat_month: "За месяц (30 дней)",
    stat_year: "За год (365 дней)",
    cost_kicker: "ФИНАНСОВЫЙ РАСЧЁТ",
    cost_title: "Сколько тратим по деньгам (UZS)",
    tariff_note: "Тарифы: хол. 2 200 · тёпл. 5 500 · гор. 8 800 сум/м³",
    cost_day: "За день",
    cost_week: "За неделю",
    cost_month: "За месяц",
    cost_year: "За год",
    currency_unit: "сум",
    types_kicker: "РАЗДЕЛЬНЫЙ УЧЁТ",
    types_title: "Холодная, тёплая и горячая вода",
    types_desc: "Регулируйте объём каждого потока кнопками «+» и «−» или запустите автоцикл выше.",
    leak_kicker: "ДИАГНОСТИКА СИСТЕМЫ",
    leak_title: "Контроль утечки",
    leak_ok_title: "Расход в пределах нормы",
    leak_ok_desc: "Резких скачков потребления не обнаружено.",
    leak_warn_title: "Повышенный расход воды!",
    leak_warn_desc: "Проверьте, плотно ли закрыты краны и нет ли утечки.",
    risk_level: "Уровень нагрузки на сеть",
    prob_kicker: "ЭКОЛОГИЧЕСКИЙ ВЫЗОВ РЕГИОНА",
    prob_title: 'Почему в Узбекистане<br><span class="gradient-text">остро не хватает воды?</span>',
    prob_lead: "Узбекистан расположен в засушливом регионе и зависит от рек Амударья и Сырдарья. Из-за роста населения, устаревших каналов и потерь в быту дефицит воды усиливается.",
    p_stat1_t: "Потери в сетях",
    p_stat1_d: "Теряется при транспортировке по старым каналам",
    p_stat2_t: "Прогноз дефицита к 2030",
    p_stat2_d: "Ожидаемая нехватка водных ресурсов",
    p_stat3_t: "Аральское море",
    p_stat3_d: "Площади водоёма потеряно за десятилетия",
    p_stat4_t: "Бытовой перерасход",
    p_stat4_d: "Средний расход на жителя города",
    p_card1_t: "Таяние ледников",
    p_card1_d: "Ледники Памира и Тянь-Шаня, питающие реки региона, сокращаются из-за потепления климата.",
    p_card2_t: "Неэффективный полив",
    p_card2_d: "Традиционный полив тратит в 2–3 раза больше воды, чем современные капельные системы.",
    p_card3_t: "Отсутствие учёта дома",
    p_card3_d: "Без наглядных счётчиков люди не замечают капающие краны и ежедневный перерасход.",
    sol_kicker: "ТЕХНОЛОГИИ И ДЕЙСТВИЯ",
    sol_title: 'Как решить проблему:<br><span class="gradient-text">от умного дома до страны</span>',
    sol_lead: "Умные счётчики, аэраторы и капельное орошение помогают сократить расход воды до 40% без потери комфорта.",
    s_card1_t: "Умные IoT-счётчики",
    s_card1_d: "Показывают расход за день, неделю, месяц и год, считают расходы и предупреждают об утечках.",
    s_card2_t: "Аэраторы на краны",
    s_card2_d: "Насыщают струю воздухом: напор остаётся сильным, а расход воды снижается почти вдвое.",
    s_card3_t: "Капельное орошение",
    s_card3_d: "Подача воды точно к корням растений экономит до 60% водных ресурсов в сельском хозяйстве.",
    calc_kicker: "КАЛЬКУЛЯТОР ВКЛАДА",
    calc_title: "Что если экономить всего 20%?",
    calc_desc: "Двигайте ползунок количества домов, чтобы увидеть годовую экономию воды.",
    calc_houses: "Количество семей / домов:",
    calc_saved_label: "сэкономленной чистой воды в год",
    footer_text: "Интерактивный проект по сохранению водных ресурсов Узбекистана"
  },
  uz: {
    subtitle: "Aqlli suv nazorati",
    nav_meter: "Hisoblagich va sarf",
    nav_problem: "O'zbekistondagi muammo",
    nav_solutions: "Yechimlar",
    reset_btn: "Tiklash",
    hero_kicker: "SUV — O'ZBEKISTONNING ENG MUHIM RESURSI",
    hero_title: 'Har bir litr<br><span class="gradient-text">muhim ahamiyatga ega.</span>',
    hero_desc: "«Iliq suv» (yoki boshqa oqimni) bosing: 30 soniyalik avtosikl ishga tushadi, roppa-rosa 5.5 litr suv oqadi, hisoblagich aylanadi va jo'mrak o'zi yopiladi.",
    sim_hint: "Avtosikl 30 soniya → 5.5 l (0.0055 m³):",
    turbo_off: "⚡ Sahna: 30 soniya",
    turbo_on: "⚡ Sahna: tezkor (3 soniya)",
    water_cold: "Sovuq suv",
    water_warm: "Iliq suv",
    water_hot: "Issiq suv",
    water_stop: "To'xtatish",
    status_closed: "JO'MRAK YOPIQ",
    status_open: "AVTO-OQIM",
    auto_ready: "Avtojo'mrak tayyor (30 soniya · 5.5 l oqadi)",
    auto_running: "Avtosikl bormoqda — 5.5 l oqib, o'zi yopiladi",
    auto_done: "Avtosikl tugadi: 5.5 l (0.0055 m³) oqdi, jo'mrak yopildi",
    lpm_unit: "l/daq",
    lpd_unit: "l/kun",
    manual_step: "Qo'lda qadam:",
    period_kicker: "ISTE'MOL STATISTIKASI VA PROGNOZ",
    period_title: "Haftalik, oylik va yillik sarf",
    stat_total: "Hisoblagichdagi jami",
    stat_week: "Bir haftada (7 kun)",
    stat_month: "Bir oyda (30 kun)",
    stat_year: "Bir yilda (365 kun)",
    cost_kicker: "MOLIYAVIY HISOB-KITOB",
    cost_title: "Sarflanayotgan mablag' (UZS)",
    tariff_note: "Tariflar: sov. 2 200 · iliq 5 500 · issiq 8 800 so'm/m³",
    cost_day: "Bir kunda",
    cost_week: "Bir haftada",
    cost_month: "Bir oyda",
    cost_year: "Bir yilda",
    currency_unit: "so'm",
    types_kicker: "ALOHIDA HISOB",
    types_title: "Sovuq, iliq va issiq suv",
    types_desc: "Har bir oqim hajmini «+» va «−» tugmalari bilan o'zgartiring yoki yuqoridagi avtosiklni yoqing.",
    leak_kicker: "TIZIM DIAGNOSTIKASI",
    leak_title: "Sizib chiqish nazorati",
    leak_ok_title: "Sarf me'yor doirasida",
    leak_ok_desc: "Suv sarfida keskin o'zgarishlar aniqlanmadi.",
    leak_warn_title: "Suv sarfi ortib ketdi!",
    leak_warn_desc: "Jo'mraklar yopiqligini va suv oqmayotganini tekshiring.",
    risk_level: "Tarmoqqa yuklama darajasi",
    prob_kicker: "MINTAQAVIY EKOLOGIK MUAMMO",
    prob_title: 'Nega O‘zbekistonda<br><span class="gradient-text">suv tanqisligi kuchaymoqda?</span>',
    prob_lead: "O'zbekiston qurg'oqchil iqlim zonasida joylashgan va Amudaryo hamda Sirdaryo suvlariga bog'liq. Aholi o'sishi va eskirgan quvurlar tufayli suv tanqisligi ortmoqda.",
    p_stat1_t: "Tarmoqlardagi yo'qotish",
    p_stat1_d: "Eski ariq va quvurlarda tuproqqa singib ketadi",
    p_stat2_t: "2030-yilgacha tanqislik",
    p_stat2_d: "Mamlakatda kutilayotgan suv yetishmovchiligi",
    p_stat3_t: "Orol dengizi fojiasi",
    p_stat3_d: "So'nggi o'n yilliklarda yo'qotilgan dengiz maydoni",
    p_stat4_t: "Maishiy ortiqcha sarf",
    p_stat4_d: "Shahar aholisining o'rtacha kunlik sarfi",
    p_card1_t: "Muzliklarning erishi",
    p_card1_d: "Daryolarni to'yintiruvchi Pomir va Tyan-Shan muzliklari iqlim isishi sababli qisqarmoqda.",
    p_card2_t: "Samarasiz sug'orish",
    p_card2_d: "An'anaviy sug'orish tomchilatib sug'orishga qaraganda 2–3 baravar ko'p suv sarflaydi.",
    p_card3_t: "Uylarda nazorat yo'qligi",
    p_card3_d: "Aqlli hisoblagichlarsiz tomchilayotgan jo'mraklar va kunlik isrof sezilmay qoladi.",
    sol_kicker: "TEXNOLOGIYALAR VA YECHIMLAR",
    sol_title: 'Muammoni qanday hal qilamiz:<br><span class="gradient-text">aqlli uydan mamlakatgacha</span>',
    sol_lead: "Aqlli hisoblagichlar, aeratorlar va tomchilatib sug'orish suv sarfini 40% gacha kamaytirish imkonini beradi.",
    s_card1_t: "Aqlli IoT-hisoblagichlar",
    s_card1_d: "Kunlik, haftalik, oylik va yillik sarfni ko'rsatadi, xarajatlarni hisoblaydi va ogohlantiradi.",
    s_card2_t: "Jo'mrak aeratorlari",
    s_card2_d: "Suvni havo bilan aralashtirib, bosimni saqlagan holda sarfni qariyb ikki baravar kamaytiradi.",
    s_card3_t: "Tomchilatib sug'orish",
    s_card3_d: "Suvni o'simlik ildiziga yo'naltirish qishloq xo'jaligida 60% gacha suvni tejaydi.",
    calc_kicker: "TEJAMKORLIK KALKULYATORI",
    calc_title: "Atigi 20% suv tejasak-chi?",
    calc_desc: "Uylar soni slayderini suring va yillik suv tejamkorligini ko'ring.",
    calc_houses: "Oilalar / uylar soni:",
    calc_saved_label: "bir yilda tejalgan toza suv",
    footer_text: "O'zbekiston suv resurslarini asrash bo'yicha interaktiv loyiha"
  },
  en: {
    subtitle: "Smart water system",
    nav_meter: "Meter & Usage",
    nav_problem: "Uzbekistan Crisis",
    nav_solutions: "Solutions",
    reset_btn: "Reset",
    hero_kicker: "WATER IS UZBEKISTAN'S VITAL RESOURCE",
    hero_title: 'Every single liter<br><span class="gradient-text">truly matters.</span>',
    hero_desc: "Click Warm (or another stream) to run a 30-second auto cycle: 5.5 liters flow out while the meter spins, and the valve closes automatically at the end.",
    sim_hint: "Auto cycle 30s → 5.5 L (0.0055 m³):",
    turbo_off: "⚡ Stage: 30 sec",
    turbo_on: "⚡ Stage: fast (3 sec)",
    water_cold: "Cold water",
    water_warm: "Warm water",
    water_hot: "Hot water",
    water_stop: "Stop",
    status_closed: "VALVE CLOSED",
    status_open: "AUTO FLOW",
    auto_ready: "Auto valve ready (30s · dispenses 5.5 L)",
    auto_running: "Auto cycle running — 5.5 L then auto-close",
    auto_done: "Auto cycle complete: 5.5 L (0.0055 m³) dispensed, valve closed",
    lpm_unit: "L/min",
    lpd_unit: "L/day",
    manual_step: "Manual step:",
    period_kicker: "CONSUMPTION ANALYTICS & FORECAST",
    period_title: "Weekly, Monthly & Yearly Usage",
    stat_total: "Total Meter Reading",
    stat_week: "Per Week (7 days)",
    stat_month: "Per Month (30 days)",
    stat_year: "Per Year (365 days)",
    cost_kicker: "COST BREAKDOWN",
    cost_title: "Spending Summary (UZS)",
    tariff_note: "Rates: cold 2,200 · warm 5,500 · hot 8,800 UZS/m³",
    cost_day: "Per Day",
    cost_week: "Per Week",
    cost_month: "Per Month",
    cost_year: "Per Year",
    currency_unit: "UZS",
    types_kicker: "SPLIT METERING",
    types_title: "Cold, Warm & Hot Water",
    types_desc: "Adjust each stream with + and − buttons or start the auto cycle above.",
    leak_kicker: "SYSTEM DIAGNOSTICS",
    leak_title: "Leak Detection",
    leak_ok_title: "Consumption is normal",
    leak_ok_desc: "No abnormal spikes in water flow detected.",
    leak_warn_title: "High water consumption!",
    leak_warn_desc: "Check if taps are tightly closed and inspect for leaks.",
    risk_level: "Grid load level",
    prob_kicker: "REGIONAL ECOLOGICAL CHALLENGE",
    prob_title: 'Why is Uzbekistan facing<br><span class="gradient-text">severe water scarcity?</span>',
    prob_lead: "Uzbekistan lies in an arid zone relying on the Amu Darya and Syr Darya rivers. Population growth, aging canals, and household waste deepen the deficit.",
    p_stat1_t: "Network losses",
    p_stat1_d: "Lost in transit through old canals and pipes",
    p_stat2_t: "2030 Deficit Forecast",
    p_stat2_d: "Projected annual water shortage",
    p_stat3_t: "Aral Sea Tragedy",
    p_stat3_d: "Surface area lost over recent decades",
    p_stat4_t: "Household Overuse",
    p_stat4_d: "Average daily usage per urban resident",
    p_card1_t: "Melting Glaciers",
    p_card1_d: "Pamir and Tian Shan glaciers feeding regional rivers are shrinking due to warming.",
    p_card2_t: "Outdated Irrigation",
    p_card2_d: "Traditional flood irrigation uses 2–3x more water than drip irrigation.",
    p_card3_t: "Lack of Home Metering",
    p_card3_d: "Without visual smart meters, dripping taps and daily waste go unnoticed.",
    sol_kicker: "TECHNOLOGY & ACTION",
    sol_title: 'Solving the crisis:<br><span class="gradient-text">from smart homes to the nation</span>',
    sol_lead: "Smart meters, aerators, and drip irrigation cut water usage by up to 40% without losing comfort.",
    s_card1_t: "Smart IoT Meters",
    s_card1_d: "Track daily, weekly, monthly, and yearly usage, calculate costs, and flag leaks.",
    s_card2_t: "Faucet Aerators",
    s_card2_d: "Mix air into the stream to keep pressure strong while cutting flow nearly in half.",
    s_card3_t: "Drip Irrigation",
    s_card3_d: "Delivering water directly to plant roots saves up to 60% in agriculture.",
    calc_kicker: "IMPACT CALCULATOR",
    calc_title: "What if we save just 20%?",
    calc_desc: "Move the slider to see annual water savings across connected homes.",
    calc_houses: "Connected families / homes:",
    calc_saved_label: "clean water saved per year",
    footer_text: "Interactive project for preserving Uzbekistan's water resources"
  }
};

let state = loadState();
let currentLang = "ru";
let turboFastMode = false; // false = честные 30 сек, true = ускоренный режим 3 сек для сцены

// Состояние автоцикла
let autoCycle = {
  active: false,
  type: null,
  elapsedSec: 0,
  totalSec: AUTO_DURATION_SEC,
  dispensedLiters: 0,
  timerId: null
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.cold === "number") return saved;
  } catch (e) {}
  return {
    cold: 82.1000,
    warm: 36.0500,
    hot: 24.2000,
    dailyRateM3: 0.35
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function fmt(num, digits = 3) {
  return Number(num).toLocaleString("ru-RU", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function getAvgTariffPerM3() {
  const total = state.cold + state.warm + state.hot;
  if (total <= 0) return TARIFFS.cold;
  return (
    state.cold * TARIFFS.cold +
    state.warm * TARIFFS.warm +
    state.hot * TARIFFS.hot
  ) / total;
}

function updateAutoTimerUI() {
  const dict = i18n[currentLang];
  const pct = Math.min(100, (autoCycle.dispensedLiters / AUTO_LITERS_TARGET) * 100);
  const leftSec = Math.max(0, Math.ceil(autoCycle.totalSec - autoCycle.elapsedSec));

  document.getElementById("autoProgressFill").style.width = `${pct}%`;
  document.getElementById("autoCountdown").textContent =
    `${autoCycle.dispensedLiters.toFixed(1)} / ${AUTO_LITERS_TARGET.toFixed(1)} л · ${leftSec}с`;

  const statusEl = document.getElementById("autoStatusText");
  if (autoCycle.active) {
    statusEl.textContent = dict.auto_running;
  } else if (autoCycle.dispensedLiters >= AUTO_LITERS_TARGET) {
    statusEl.textContent = dict.auto_done;
  } else {
    statusEl.textContent = dict.auto_ready;
  }
}

function render() {
  const dict = i18n[currentLang];
  const total = state.cold + state.warm + state.hot;

  document.getElementById("meterDigits").textContent = total.toFixed(4).padStart(10, "0");
  document.getElementById("coldVal").textContent = state.cold.toFixed(4);
  document.getElementById("warmVal").textContent = state.warm.toFixed(4);
  document.getElementById("hotVal").textContent  = state.hot.toFixed(4);

  const dayM3 = state.dailyRateM3;
  const weekM3 = dayM3 * 7;
  const monthM3 = dayM3 * 30;
  const yearM3 = dayM3 * 365;

  document.getElementById("totalM3").textContent = fmt(total, 4);
  document.getElementById("totalLiters").textContent = `${Math.round(total * 1000).toLocaleString("ru-RU")} л`;

  document.getElementById("weekM3").textContent = fmt(weekM3, 2);
  document.getElementById("weekLiters").textContent = `${Math.round(weekM3 * 1000).toLocaleString("ru-RU")} л`;

  document.getElementById("monthM3").textContent = fmt(monthM3, 2);
  document.getElementById("monthLiters").textContent = `${Math.round(monthM3 * 1000).toLocaleString("ru-RU")} л`;

  document.getElementById("yearM3").textContent = fmt(yearM3, 1);
  document.getElementById("yearLiters").textContent = `${Math.round(yearM3 * 1000).toLocaleString("ru-RU")} л`;

  const avgTariff = getAvgTariffPerM3();
  const unit = dict.currency_unit;
  document.getElementById("costDay").textContent = `${Math.round(dayM3 * avgTariff).toLocaleString("ru-RU")} ${unit}`;
  document.getElementById("costWeek").textContent = `${Math.round(weekM3 * avgTariff).toLocaleString("ru-RU")} ${unit}`;
  document.getElementById("costMonth").textContent = `${Math.round(monthM3 * avgTariff).toLocaleString("ru-RU")} ${unit}`;
  document.getElementById("costYear").textContent = `${Math.round(yearM3 * avgTariff).toLocaleString("ru-RU")} ${unit}`;

  document.getElementById("volDay").textContent = `${fmt(dayM3, 2)} м³`;
  document.getElementById("volWeek").textContent = `${fmt(weekM3, 2)} м³`;
  document.getElementById("volMonth").textContent = `${fmt(monthM3, 2)} м³`;
  document.getElementById("volYear").textContent = `${fmt(yearM3, 1)} м³`;

  const isHigh = state.dailyRateM3 > 0.55;
  const statusBox = document.getElementById("leakStatus");
  const riskBar = document.getElementById("riskBar");

  if (isHigh) {
    statusBox.className = "status-box warning";
    statusBox.querySelector(".status-indicator").textContent = "!";
    document.getElementById("leakHead").textContent = dict.leak_warn_title;
    document.getElementById("leakSub").textContent = dict.leak_warn_desc;
    riskBar.style.width = "82%";
    riskBar.style.background = "#f59e0b";
    document.getElementById("riskLabel").textContent = "82%";
  } else {
    statusBox.className = "status-box neutral";
    statusBox.querySelector(".status-indicator").textContent = "✓";
    document.getElementById("leakHead").textContent = dict.leak_ok_title;
    document.getElementById("leakSub").textContent = dict.leak_ok_desc;
    riskBar.style.width = "26%";
    riskBar.style.background = "#63d7a1";
    document.getElementById("riskLabel").textContent = "26%";
  }

  renderMiniChart();
  updateCommunityCalc();
  updateAutoTimerUI();
}

function renderMiniChart() {
  const days = currentLang === "uz"
    ? ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"]
    : currentLang === "en"
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  const factors = [0.85, 0.95, 0.9, 1.05, 1.0, 1.25, 1.15];
  const chart = document.getElementById("chart");
  chart.innerHTML = days.map((day, idx) => {
    const h = Math.min(92, Math.round(state.dailyRateM3 * 130 * factors[idx]));
    return `<div class="bar-col"><div class="bar-fill" style="height:${Math.max(14, h)}px"></div><span>${day}</span></div>`;
  }).join("");
}

function adjustWater(type, delta) {
  state[type] = Math.max(0, +(state[type] + delta).toFixed(4));
  if (delta > 0) {
    state.dailyRateM3 = Math.min(1.2, +(state.dailyRateM3 + 0.02).toFixed(3));
    pulseWheel();
  } else {
    state.dailyRateM3 = Math.max(0.15, +(state.dailyRateM3 - 0.02).toFixed(3));
  }
  saveState();
  render();
}

function pulseWheel() {
  const wheel = document.getElementById("turbineWheel");
  wheel.classList.add("spinning");
  setTimeout(() => {
    if (!autoCycle.active) wheel.classList.remove("spinning");
  }, 600);
}

// Запуск автоматического цикла: за 30 сек (или 3 сек в ускоренном режиме) вытекает 5.5 л и кран закрывается сам
function startAutoFlow(type) {
  stopAutoFlow(false);

  autoCycle.active = true;
  autoCycle.type = type;
  autoCycle.elapsedSec = 0;
  autoCycle.totalSec = turboFastMode ? 3 : AUTO_DURATION_SEC;
  autoCycle.dispensedLiters = 0;

  const device = document.getElementById("meterDevice");
  const wheel = document.getElementById("turbineWheel");
  const badge = document.getElementById("flowBadge");
  const stopBtn = document.getElementById("stopFlowBtn");

  device.classList.add(`flowing-${type}`);
  wheel.classList.add("spinning");
  badge.classList.add("active");
  badge.textContent = i18n[currentLang].status_open;
  stopBtn.classList.remove("hidden");

  document.querySelectorAll(".flow-btn[data-type]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.type === type);
  });

  // Расход в л/мин для отображения на табло (5.5 л за 30 сек = 11 л/мин)
  const lpmDisplay = turboFastMode ? "110.0" : "11.0";
  document.getElementById("currentFlowRate").textContent = lpmDisplay;

  const tickMs = 100;
  const litersPerTick = AUTO_LITERS_TARGET / (autoCycle.totalSec * (1000 / tickMs));
  const m3PerTick = litersPerTick / 1000;

  autoCycle.timerId = setInterval(() => {
    autoCycle.elapsedSec += tickMs / 1000;
    const remainingLiters = Math.max(0, AUTO_LITERS_TARGET - autoCycle.dispensedLiters);
    const stepLiters = Math.min(litersPerTick, remainingLiters);
    const stepM3 = stepLiters / 1000;

    state[type] = +(state[type] + stepM3).toFixed(4);
    autoCycle.dispensedLiters = +(autoCycle.dispensedLiters + stepLiters).toFixed(2);
    state.dailyRateM3 = Math.min(1.2, +(state.dailyRateM3 + stepM3 * 2).toFixed(3));

    if (autoCycle.elapsedSec >= autoCycle.totalSec || autoCycle.dispensedLiters >= AUTO_LITERS_TARGET) {
      autoCycle.dispensedLiters = AUTO_LITERS_TARGET;
      saveState();
      stopAutoFlow(true);
      return;
    }

    saveState();
    render();
  }, tickMs);

  render();
}

function stopAutoFlow(completed = false) {
  clearInterval(autoCycle.timerId);
  autoCycle.active = false;
  autoCycle.timerId = null;

  const device = document.getElementById("meterDevice");
  const wheel = document.getElementById("turbineWheel");
  const badge = document.getElementById("flowBadge");
  const stopBtn = document.getElementById("stopFlowBtn");

  device.classList.remove("flowing-cold", "flowing-warm", "flowing-hot");
  wheel.classList.remove("spinning");
  badge.classList.remove("active");
  badge.textContent = i18n[currentLang].status_closed;
  stopBtn.classList.add("hidden");
  document.getElementById("currentFlowRate").textContent = "0.0";

  document.querySelectorAll(".flow-btn[data-type]").forEach(btn => btn.classList.remove("active"));

  if (!completed) {
    autoCycle.dispensedLiters = 0;
    autoCycle.elapsedSec = 0;
  }
  render();
}

function openPage(target) {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === target);
  });
  document.querySelectorAll(".page-view").forEach(view => {
    view.classList.toggle("hidden", view.id !== `page-${target}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => openPage(btn.dataset.page));
});
document.querySelectorAll("[data-page-jump]").forEach(el => {
  el.addEventListener("click", () => openPage(el.dataset.pageJump));
});

function applyLanguage(lang) {
  currentLang = lang;
  const dict = i18n[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (!dict[key]) return;
    if (key === "turbo_off") {
      el.innerHTML = turboFastMode ? dict.turbo_on : dict.turbo_off;
    } else {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.getElementById("flowBadge").textContent = autoCycle.active ? dict.status_open : dict.status_closed;
  render();
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".flow-btn[data-type]").forEach(btn => {
  btn.addEventListener("click", () => startAutoFlow(btn.dataset.type));
});
document.getElementById("stopFlowBtn").addEventListener("click", () => stopAutoFlow(false));

document.getElementById("turboBtn").addEventListener("click", () => {
  turboFastMode = !turboFastMode;
  const btn = document.getElementById("turboBtn");
  btn.classList.toggle("active", turboFastMode);
  btn.textContent = turboFastMode ? i18n[currentLang].turbo_on : i18n[currentLang].turbo_off;
  if (!autoCycle.active) {
    autoCycle.totalSec = turboFastMode ? 3 : AUTO_DURATION_SEC;
    updateAutoTimerUI();
  }
});

document.getElementById("plusWaterBtn").addEventListener("click", () => adjustWater("cold", 0.05));
document.getElementById("minusWaterBtn").addEventListener("click", () => adjustWater("cold", -0.05));

function updateCommunityCalc() {
  const slider = document.getElementById("houseSlider");
  if (!slider) return;
  const houses = Number(slider.value);
  const savedPerHouseYear = state.dailyRateM3 * 365 * 0.20;
  const totalSaved = Math.round(houses * savedPerHouseYear);

  document.getElementById("houseCountLabel").textContent = `${houses.toLocaleString("ru-RU")}`;
  document.getElementById("savedCommunityM3").textContent = `${totalSaved.toLocaleString("ru-RU")} м³`;
}
document.getElementById("houseSlider").addEventListener("input", updateCommunityCalc);

document.getElementById("resetBtn").addEventListener("click", () => {
  stopAutoFlow(false);
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  render();
});

document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("ru-RU", {
  day: "numeric", month: "long", year: "numeric"
});
render();