/**
 * Интерактивная логика Auto4Travel Ярославль
 * Синхронизация Hero-поиска, каталога, калькулятора, модалок и ссылок в Telegram / WhatsApp
 */
(function () {
  'use strict';

  const CONFIG = window.AUTO4TRAVEL_CONFIG;
  const CARS = window.AUTO4TRAVEL_CARS;
  const TRIPS = window.AUTO4TRAVEL_TRIPS;
  const FAQ = window.AUTO4TRAVEL_FAQ;

  // Утилиты форматирования
  const formatRub = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';

  function pluralDays(n) {
    const abs = Math.abs(n) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return `${n} суток`;
    if (n1 === 1) return `${n} сутки`;
    return `${n} суток`;
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatRuDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function addDays(iso, days) {
    const dt = new Date(iso + 'T12:00:00');
    dt.setDate(dt.getDate() + days);
    return toISODate(dt);
  }

  function diffDays(startIso, endIso) {
    const s = new Date(startIso + 'T12:00:00');
    const e = new Date(endIso + 'T12:00:00');
    const diff = Math.round((e - s) / 86400000);
    return Math.max(1, Math.min(60, diff || 1));
  }

  function getTierForDays(days) {
    const d = Math.max(1, Number(days) || 1);
    return (
      CONFIG.tariffTiers.find((t) => d >= t.min && d <= t.max) ||
      CONFIG.tariffTiers[CONFIG.tariffTiers.length - 1]
    );
  }

  function getCarPricing(car, days) {
    const d = Math.max(1, Math.min(60, Number(days) || 1));
    const tier = getTierForDays(d);
    const dailyRate = car.tariffs[tier.key];
    const baseRate = car.tariffs.d1_2;
    const totalRent = dailyRate * d;
    const baseTotal = baseRate * d;
    const savingsRub = Math.max(0, baseTotal - totalRent);
    const savingsPct = baseRate > 0 ? Math.round(((baseRate - dailyRate) / baseRate) * 100) : 0;
    return { days: d, tier, dailyRate, baseRate, totalRent, savingsRub, savingsPct };
  }

  function buildMessengerUrls(text) {
    const encoded = encodeURIComponent(text);
    return {
      tg: `${CONFIG.telegramUrl}?text=${encoded}`,
      wa: `${CONFIG.whatsappUrl}&text=${encoded}`
    };
  }

  function buildCarMessage(car, days, startDate, endDate, extra = {}) {
    const p = getCarPricing(car, days);
    const lines = [
      `Здравствуйте, Auto4Travel (Ярославль)!`,
      `Хочу забронировать: ${car.name} (${car.transmission}, ${car.engine}).`,
      `Даты: с ${formatRuDate(startDate)} по ${formatRuDate(endDate)} (${pluralDays(days)}).`,
      `Тариф: ${formatRub(p.dailyRate)}/сут (${p.tier.label}).`
    ];
    if (extra.deliveryLabel) {
      lines.push(`Получение: ${extra.deliveryLabel}${extra.deliveryPrice ? ` (+${formatRub(extra.deliveryPrice)})` : ' (бесплатно)'}.`);
    }
    if (extra.addonsList && extra.addonsList.length) {
      lines.push(`Доп. опции: ${extra.addonsList.join(', ')}.`);
    }
    const finalTotal = extra.grandTotal != null ? extra.grandTotal : p.totalRent;
    lines.push(`Расчётная стоимость: ${formatRub(finalTotal)} (+ возвратный залог ${formatRub(car.deposit)}).`);
    if (extra.customerName) {
      lines.push(`Имя: ${extra.customerName}${extra.customerPhone ? `, тел.: ${extra.customerPhone}` : ''}.`);
    }
    if (extra.comment) {
      lines.push(`Комментарий: ${extra.comment}`);
    }
    lines.push(`Подскажите, свободен ли автомобиль?`);
    return lines.join('\n');
  }

  // Fallback SVG на случай офлайна или недоступности фото
  const FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#e9f0ec"/><g fill="none" stroke="#059669" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(200 130)"><path d="M210 110h20c6 0 10-4 10-10V70c0-9-7-17-15-19l-45-11-22-23c-5-4-11-7-18-7H70c-6 0-11 4-14 9L42 48A37 37 0 0 0 20 80v20c0 6 4 10 10 10h20"/><circle cx="70" cy="110" r="20"/><path d="M90 110h80"/><circle cx="190" cy="110" r="20"/></g><text x="320" y="305" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#4e635a">Auto4Travel · Ярославль</text></svg>`
    );

  // Глобальное состояние приложения
  const today = new Date();
  const initialStart = toISODate(today);
  const initialDays = 3;
  const initialEnd = addDays(initialStart, initialDays);

  const state = {
    startDate: initialStart,
    endDate: initialEnd,
    days: initialDays,
    selectedClass: 'all',
    only4WD: false,
    sortBy: 'popular',
    calcCarId: 'kia-cerato-luxe-gray',
    calcDelivery: 'office',
    addons: {
      night: false,
      seat: false,
      booster: false,
      nav: false
    }
  };

  // DOM-элементы
  const els = {
    // Hero
    heroForm: document.getElementById('heroSearchForm'),
    heroStart: document.getElementById('heroStartDate'),
    heroEnd: document.getElementById('heroEndDate'),
    heroDaysText: document.getElementById('heroDaysText'),
    heroTierText: document.getElementById('heroTierText'),
    heroDiscountBadge: document.getElementById('heroDiscountBadge'),
    heroClassBtns: document.querySelectorAll('[data-hero-class]'),
    heroMatchCount: document.getElementById('heroMatchCount'),
    heroMinPrice: document.getElementById('heroMinPrice'),
    heroTgQuick: document.getElementById('heroTgQuick'),
    heroWaQuick: document.getElementById('heroWaQuick'),

    // Каталог
    catalogStart: document.getElementById('catalogStartDate'),
    catalogEnd: document.getElementById('catalogEndDate'),
    catalogSlider: document.getElementById('catalogDaysSlider'),
    catalogDaysLabel: document.getElementById('catalogDaysLabel'),
    catalogTierBadge: document.getElementById('catalogTierBadge'),
    presetBtns: document.querySelectorAll('.preset-btn'),
    classTabs: document.querySelectorAll('#classFilterTabs .filter-tab'),
    filter4WD: document.getElementById('filter4WD'),
    sortSelect: document.getElementById('sortSelect'),
    catalogResultCount: document.getElementById('catalogResultCount'),
    carsGrid: document.getElementById('carsGrid'),

    // Калькулятор
    calcCarSelect: document.getElementById('calcCarSelect'),
    calcStart: document.getElementById('calcStartDate'),
    calcEnd: document.getElementById('calcEndDate'),
    calcSlider: document.getElementById('calcDaysSlider'),
    calcDaysBadge: document.getElementById('calcDaysBadge'),
    calcTiersPreview: document.getElementById('calcTiersPreview'),
    calcDeliveryRadios: document.querySelectorAll('input[name="calcDelivery"]'),
    addonNight: document.getElementById('addonNight'),
    addonSeat: document.getElementById('addonSeat'),
    addonBooster: document.getElementById('addonBooster'),
    addonNav: document.getElementById('addonNav'),
    calcCarImg: document.getElementById('calcCarImg'),
    calcCarClass: document.getElementById('calcCarClass'),
    calcCarName: document.getElementById('calcCarName'),
    calcCarMeta: document.getElementById('calcCarMeta'),
    calcTierName: document.getElementById('calcTierName'),
    calcDailyRate: document.getElementById('calcDailyRate'),
    calcRentFormula: document.getElementById('calcRentFormula'),
    calcBaseRent: document.getElementById('calcBaseRent'),
    calcSavingsRow: document.getElementById('calcSavingsRow'),
    calcSavingsValue: document.getElementById('calcSavingsValue'),
    calcDeliveryLabel: document.getElementById('calcDeliveryLabel'),
    calcDeliveryCost: document.getElementById('calcDeliveryCost'),
    calcAddonsRow: document.getElementById('calcAddonsRow'),
    calcAddonsCost: document.getElementById('calcAddonsCost'),
    calcKmIncluded: document.getElementById('calcKmIncluded'),
    calcTotalPrice: document.getElementById('calcTotalPrice'),
    calcDeposit: document.getElementById('calcDeposit'),
    calcBookBtn: document.getElementById('calcBookBtn'),
    calcTgBtn: document.getElementById('calcTgBtn'),
    calcWaBtn: document.getElementById('calcWaBtn'),

    // Контентные блоки
    tripsGrid: document.getElementById('tripsGrid'),
    faqList: document.getElementById('faqList'),
    docTabs: document.querySelectorAll('[data-doc-tab]'),
    docPanels: document.querySelectorAll('[data-doc-panel]'),

    // Модалка деталей
    detailsModal: document.getElementById('carDetailsModal'),
    detailsContent: document.getElementById('carDetailsContent'),

    // Модалка брони
    bookingModal: document.getElementById('bookingModal'),
    bookingFormView: document.getElementById('bookingFormView'),
    bookingSuccessView: document.getElementById('bookingSuccessView'),
    bookingForm: document.getElementById('bookingForm'),
    bookingSummaryBar: document.getElementById('bookingSummaryBar'),
    bookCarSelect: document.getElementById('bookCarSelect'),
    bookStartDate: document.getElementById('bookStartDate'),
    bookEndDate: document.getElementById('bookEndDate'),
    bookDeliverySelect: document.getElementById('bookDeliverySelect'),
    bookName: document.getElementById('bookName'),
    bookPhone: document.getElementById('bookPhone'),
    bookComment: document.getElementById('bookComment'),
    modalTgLink: document.getElementById('modalTgLink'),
    modalWaLink: document.getElementById('modalWaLink'),
    bookingSuccessText: document.getElementById('bookingSuccessText'),
    bookingSuccessSummary: document.getElementById('bookingSuccessSummary'),
    successTgLink: document.getElementById('successTgLink'),
    successWaLink: document.getElementById('successWaLink'),

    // Мобильное меню
    burgerBtn: document.getElementById('burgerBtn'),
    mobileMenu: document.getElementById('mobileMenu')
  };

  // ---------- Обновление дат и длительности ----------
  function setDateRange(startIso, endIso) {
    let start = startIso || initialStart;
    if (start < initialStart) start = initialStart;
    let end = endIso;
    if (!end || end <= start) {
      end = addDays(start, 1);
    }
    const days = diffDays(start, end);
    state.startDate = start;
    state.days = days;
    state.endDate = addDays(start, days);
    syncAllViews();
  }

  function setDaysCount(days) {
    const clamped = Math.max(1, Math.min(60, Number(days) || 1));
    state.days = clamped;
    state.endDate = addDays(state.startDate, clamped);
    syncAllViews();
  }

  // ---------- Фильтрация и сортировка каталога ----------
  function getFilteredCars(overrideClass) {
    const cls = overrideClass !== undefined ? overrideClass : state.selectedClass;
    let list = CARS.filter((car) => {
      const classOk = cls === 'all' || car.classes.includes(cls);
      const driveOk = !state.only4WD || car.is4WD;
      return classOk && driveOk;
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => getCarPricing(a, state.days).dailyRate - getCarPricing(b, state.days).dailyRate);
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => getCarPricing(b, state.days).dailyRate - getCarPricing(a, state.days).dailyRate);
    } else {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }

  function updateClassCounts() {
    const counts = {
      all: CARS.length,
      economy: CARS.filter((c) => c.classes.includes('economy')).length,
      comfort: CARS.filter((c) => c.classes.includes('comfort')).length,
      crossover: CARS.filter((c) => c.classes.includes('crossover')).length,
      business: CARS.filter((c) => c.classes.includes('business')).length
    };
    document.querySelectorAll('[data-count]').forEach((el) => {
      const key = el.getAttribute('data-count');
      if (counts[key] != null) el.textContent = counts[key];
    });
  }

  // ---------- Обновление Hero-блока ----------
  function syncHero() {
    els.heroStart.min = initialStart;
    els.heroStart.value = state.startDate;
    els.heroEnd.min = addDays(state.startDate, 1);
    els.heroEnd.value = state.endDate;

    const tier = getTierForDays(state.days);
    els.heroDaysText.textContent = pluralDays(state.days);
    els.heroTierText.textContent = `Тариф «${tier.label}»`;

    const matching = CARS.filter((c) => state.selectedClass === 'all' || c.classes.includes(state.selectedClass));
    const minDaily = Math.min(...matching.map((c) => getCarPricing(c, state.days).dailyRate));
    const maxPct = Math.max(...matching.map((c) => getCarPricing(c, state.days).savingsPct));

    if (maxPct > 0) {
      els.heroDiscountBadge.textContent = `Выгода до −${maxPct}%`;
      els.heroDiscountBadge.classList.remove('discount-pill--base');
    } else {
      els.heroDiscountBadge.textContent = 'Базовый тариф';
      els.heroDiscountBadge.classList.add('discount-pill--base');
    }

    els.heroMatchCount.textContent = `Доступно ${matching.length} авто`;
    els.heroMinPrice.textContent = `от ${formatRub(minDaily)}/сут · от ${formatRub(minDaily * state.days)} всего`;

    els.heroClassBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.heroClass === state.selectedClass);
    });

    const classNames = {
      all: 'любого класса',
      economy: 'класса Эконом',
      comfort: 'класса Комфорт',
      crossover: 'Кроссовер',
      business: 'класса Бизнес'
    };
    const quickMsg = `Здравствуйте, Auto4Travel (Ярославль)! Подберите, пожалуйста, автомобиль (${classNames[state.selectedClass]}) на даты с ${formatRuDate(state.startDate)} по ${formatRuDate(state.endDate)} (${pluralDays(state.days)}).`;
    const urls = buildMessengerUrls(quickMsg);
    els.heroTgQuick.href = urls.tg;
    els.heroWaQuick.href = urls.wa;
  }

  // ---------- Рендер каталога ----------
  function renderCatalog() {
    els.catalogStart.min = initialStart;
    els.catalogStart.value = state.startDate;
    els.catalogEnd.min = addDays(state.startDate, 1);
    els.catalogEnd.value = state.endDate;
    els.catalogSlider.value = state.days;

    const tier = getTierForDays(state.days);
    els.catalogDaysLabel.textContent = pluralDays(state.days);
    els.catalogTierBadge.textContent = `Тариф ${tier.label}`;

    els.presetBtns.forEach((btn) => {
      const targetDays = Number(btn.dataset.days);
      const btnTier = getTierForDays(targetDays);
      btn.classList.toggle('is-active', btnTier.key === tier.key);
    });

    els.classTabs.forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.class === state.selectedClass);
    });

    const filtered = getFilteredCars();
    els.catalogResultCount.textContent = `Показано ${filtered.length} из ${CARS.length} автомобилей`;

    if (!filtered.length) {
      els.carsGrid.innerHTML = `
        <div class="empty-state">
          <h3>Под эти параметры машин не найдено</h3>
          <p>Попробуйте отключить фильтр «Только 4WD» или выбрать другой класс автомобилей.</p>
          <button type="button" class="btn btn--primary btn--sm" id="resetFiltersBtn">Сбросить фильтры</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.selectedClass = 'all';
          state.only4WD = false;
          els.filter4WD.checked = false;
          syncAllViews();
        });
      }
      return;
    }

    const html = filtered
      .map((car, idx) => {
        const p = getCarPricing(car, state.days);
        const msg = buildCarMessage(car, state.days, state.startDate, state.endDate);
        const links = buildMessengerUrls(msg);
        const isPng = car.image.toLowerCase().endsWith('.png');
        const loadingAttr = idx < 4 ? 'eager' : 'lazy';

        const tariffsHtml = CONFIG.tariffTiers
          .map((t) => {
            const activeCls = t.key === p.tier.key ? ' is-active' : '';
            return `
              <button type="button" class="tariff-cell${activeCls}" data-set-days="${t.min}" title="Пересчитать на ${t.label}">
                <span>${t.label}</span>
                <strong>${new Intl.NumberFormat('ru-RU').format(car.tariffs[t.key])} ₽</strong>
              </button>
            `;
          })
          .join('');

        return `
          <article class="car-card" data-car-id="${car.id}">
            <div class="car-card__media">
              <img
                src="${car.image}"
                alt="${car.name} — аренда в Ярославле"
                class="car-card__img${isPng ? ' car-card__img--png' : ''}"
                loading="${loadingAttr}"
                onerror="this.onerror=null;this.src='${FALLBACK_SVG}';this.classList.add('car-card__img--png');"
              />
              <div class="car-card__badges">
                <div class="car-badge-group">
                  <span class="badge badge--class">${car.classLabel}</span>
                  ${car.badge ? `<span class="badge badge--hit">${car.badge}</span>` : ''}
                </div>
                <span class="badge badge--casco">ОСАГО + КАСКО</span>
              </div>
            </div>

            <div class="car-card__body">
              <div class="car-card__top">
                <div>
                  <h3 class="car-card__title">${car.name}</h3>
                  <p class="car-card__subtitle">${car.body} · ${car.color}</p>
                </div>
                <button type="button" class="car-card__details-link" data-open-details="${car.id}">Подробнее</button>
              </div>

              <div class="car-specs-row">
                <span class="spec-tag">${car.transmission}</span>
                <span class="spec-tag">${car.engine}</span>
                <span class="spec-tag${car.is4WD ? ' spec-tag--4wd' : ''}">${car.is4WD ? '4WD Полный' : '2WD Передний'}</span>
                <span class="spec-tag">${car.highlights[0]}</span>
              </div>

              <div class="tariff-grid" aria-label="Тарифы по срокам аренды">
                ${tariffsHtml}
              </div>

              <div class="car-conditions">
                <div class="cond-cell">
                  <span>Залог</span>
                  <strong>${formatRub(car.deposit)}</strong>
                </div>
                <div class="cond-cell">
                  <span>Лимит пробега</span>
                  <strong>${car.dailyKm} км/сут</strong>
                </div>
                <div class="cond-cell">
                  <span>Возраст / стаж</span>
                  <strong>${car.minAge}+ / от ${car.minExp} лет</strong>
                </div>
              </div>

              <div class="car-card__footer">
                <div class="car-price-row">
                  <div class="car-price-main">
                    <span class="car-price-main__day">${formatRub(p.dailyRate)} <small>/ сут</small></span>
                    <span class="car-price-main__total">Итого за ${pluralDays(state.days)}: <strong>${formatRub(p.totalRent)}</strong></span>
                  </div>
                  ${
                    p.savingsRub > 0
                      ? `<span class="savings-badge">Экономия ${formatRub(p.savingsRub)} (−${p.savingsPct}%)</span>`
                      : `<span class="savings-badge">Скидка от 3 суток</span>`
                  }
                </div>

                <div class="car-card__actions">
                  <button type="button" class="btn btn--primary" data-open-booking="${car.id}">Забронировать</button>
                  <a href="${links.tg}" target="_blank" rel="noopener" class="car-msg-btn car-msg-btn--tg" title="Забронировать ${car.name} в Telegram">TG</a>
                  <a href="${links.wa}" target="_blank" rel="noopener" class="car-msg-btn car-msg-btn--wa" title="Забронировать ${car.name} в WhatsApp">WA</a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    els.carsGrid.innerHTML = html;
  }

  // ---------- Калькулятор стоимости ----------
  function populateCarSelects() {
    const optionsHtml = CARS.map(
      (car) => `<option value="${car.id}">${car.name} — от ${formatRub(car.tariffs.d31_60)}/сут (${car.classLabel})</option>`
    ).join('');
    els.calcCarSelect.innerHTML = optionsHtml;
    els.bookCarSelect.innerHTML = optionsHtml;
    els.calcCarSelect.value = state.calcCarId;
  }

  function calculateAddons(days) {
    let total = 0;
    const list = [];
    if (state.addons.night) {
      total += CONFIG.addons.nightDelivery.price;
      list.push('Ночная выдача 22:00–08:00 (+1 000 ₽)');
    }
    if (state.addons.seat) {
      total += CONFIG.addons.childSeat.price;
      list.push('Детское кресло (+500 ₽)');
    }
    if (state.addons.booster) {
      list.push('Бустер (бесплатно)');
    }
    if (state.addons.nav) {
      const navCost = Math.min(CONFIG.addons.navigator.maxPrice, days * CONFIG.addons.navigator.pricePerDay);
      total += navCost;
      list.push(`GPS-навигатор (+${formatRub(navCost)})`);
    }
    return { total, list };
  }

  function syncCalculator() {
    const car = CARS.find((c) => c.id === state.calcCarId) || CARS[0];
    const p = getCarPricing(car, state.days);
    const delivery = CONFIG.deliveryOptions.find((d) => d.id === state.calcDelivery) || CONFIG.deliveryOptions[0];
    const addonsInfo = calculateAddons(state.days);
    const grandTotal = p.totalRent + delivery.price + addonsInfo.total;

    els.calcCarSelect.value = car.id;
    els.calcStart.min = initialStart;
    els.calcStart.value = state.startDate;
    els.calcEnd.min = addDays(state.startDate, 1);
    els.calcEnd.value = state.endDate;
    els.calcSlider.value = state.days;
    els.calcDaysBadge.textContent = pluralDays(state.days);

    // Отображение 5 тарифов выбранной машины в калькуляторе
    els.calcTiersPreview.innerHTML = CONFIG.tariffTiers
      .map((t) => {
        const active = t.key === p.tier.key ? ' is-active' : '';
        return `
          <div class="calc-tier-chip${active}">
            <span>${t.label}</span>
            <strong>${formatRub(car.tariffs[t.key])}</strong>
          </div>
        `;
      })
      .join('');

    // Радио-карточки доставки
    els.calcDeliveryRadios.forEach((r) => {
      r.checked = r.value === state.calcDelivery;
      r.closest('.radio-card').classList.toggle('is-selected', r.checked);
    });

    // Сводка справа
    els.calcCarImg.src = car.image;
    els.calcCarImg.alt = car.name;
    els.calcCarImg.onerror = () => {
      els.calcCarImg.src = FALLBACK_SVG;
    };
    els.calcCarClass.textContent = car.classLabel;
    els.calcCarName.textContent = car.name;
    els.calcCarMeta.textContent = `${car.transmission} · ${car.engine} · ${car.drive} · ОСАГО + КАСКО`;

    els.calcTierName.textContent = p.tier.label;
    els.calcDailyRate.textContent = formatRub(p.dailyRate);
    els.calcRentFormula.textContent = `${state.days} сут × ${formatRub(p.dailyRate)}`;
    els.calcBaseRent.textContent = formatRub(p.totalRent);

    if (p.savingsRub > 0) {
      els.calcSavingsRow.hidden = false;
      els.calcSavingsValue.textContent = `−${formatRub(p.savingsRub)} (−${p.savingsPct}%)`;
    } else {
      els.calcSavingsRow.hidden = true;
    }

    els.calcDeliveryLabel.textContent = delivery.label;
    els.calcDeliveryCost.textContent = delivery.price ? `+${formatRub(delivery.price)}` : 'Бесплатно';

    if (addonsInfo.list.length) {
      els.calcAddonsRow.hidden = false;
      els.calcAddonsCost.textContent = addonsInfo.total ? `+${formatRub(addonsInfo.total)}` : 'Бесплатно';
    } else {
      els.calcAddonsRow.hidden = true;
    }

    els.calcKmIncluded.textContent = `${new Intl.NumberFormat('ru-RU').format(state.days * car.dailyKm)} км (${car.dailyKm} км/сут)`;
    els.calcTotalPrice.textContent = formatRub(grandTotal);
    els.calcDeposit.textContent = formatRub(car.deposit);

    const msg = buildCarMessage(car, state.days, state.startDate, state.endDate, {
      deliveryLabel: delivery.label,
      deliveryPrice: delivery.price,
      addonsList: addonsInfo.list,
      grandTotal
    });
    const links = buildMessengerUrls(msg);
    els.calcTgBtn.href = links.tg;
    els.calcWaBtn.href = links.wa;
  }

  // ---------- Модалка подробностей об авто ----------
  function openCarDetails(carId) {
    const car = CARS.find((c) => c.id === carId);
    if (!car) return;
    const p = getCarPricing(car, state.days);
    const isPng = car.image.toLowerCase().endsWith('.png');
    const msg = buildCarMessage(car, state.days, state.startDate, state.endDate);
    const links = buildMessengerUrls(msg);

    const tariffsHtml = CONFIG.tariffTiers
      .map(
        (t) => `
          <div class="tariff-cell${t.key === p.tier.key ? ' is-active' : ''}">
            <span>${t.label}</span>
            <strong>${formatRub(car.tariffs[t.key])}</strong>
          </div>
        `
      )
      .join('');

    els.detailsContent.innerHTML = `
      <span class="section-eyebrow">${car.classLabel} · ${car.body}</span>
      <h2 class="modal__title" id="detailsTitle">${car.name}</h2>
      <p class="modal__subtitle">Цвет: ${car.color} · ОСАГО + КАСКО включены · Без скрытых комиссий</p>

      <div class="details-hero">
        <div class="details-img-wrap">
          <img src="${car.image}" alt="${car.name}" class="${isPng ? 'car-card__img--png' : ''}" onerror="this.onerror=null;this.src='${FALLBACK_SVG}';" />
        </div>
        <div>
          <div class="tariff-grid" style="margin-bottom: 12px;">${tariffsHtml}</div>
          <div class="car-conditions">
            <div class="cond-cell"><span>Залог</span><strong>${formatRub(car.deposit)}</strong></div>
            <div class="cond-cell"><span>Пробег</span><strong>${car.dailyKm} км/сут</strong></div>
            <div class="cond-cell"><span>Требования</span><strong>${car.minAge}+ / ${car.minExp}+ лет</strong></div>
          </div>
          <div style="margin-top: 14px; display:flex; align-items:baseline; justify-content:space-between; gap:10px;">
            <div>
              <strong style="font-size:24px;">${formatRub(p.dailyRate)}/сут</strong>
              <div style="font-size:13px; color:var(--text-secondary);">За ${pluralDays(state.days)}: <strong>${formatRub(p.totalRent)}</strong></div>
            </div>
            ${p.savingsRub > 0 ? `<span class="savings-badge">Выгода ${formatRub(p.savingsRub)}</span>` : ''}
          </div>
        </div>
      </div>

      <div class="details-specs-grid">
        <div class="details-spec-box"><span>Двигатель</span><strong>${car.engine}</strong></div>
        <div class="details-spec-box"><span>Коробка / Привод</span><strong>${car.transmission} · ${car.is4WD ? '4WD' : '2WD'}</strong></div>
        <div class="details-spec-box"><span>Багажник / Клиренс</span><strong>${car.specs.trunk} / ${car.specs.clearance}</strong></div>
        <div class="details-spec-box"><span>Смешанный расход</span><strong>${car.specs.consumption}</strong></div>
      </div>

      <h3 style="margin:0 0 10px; font-size:16px;">Оснащение и комплектация</h3>
      <ul class="details-features">
        ${car.features.map((f) => `<li>${f}</li>`).join('')}
      </ul>

      <div style="display:grid; grid-template-columns: 1.4fr 1fr 1fr; gap:10px;">
        <button type="button" class="btn btn--primary" data-book-from-details="${car.id}">Забронировать авто</button>
        <a href="${links.tg}" target="_blank" rel="noopener" class="btn btn--tg">Telegram</a>
        <a href="${links.wa}" target="_blank" rel="noopener" class="btn btn--wa">WhatsApp</a>
      </div>
    `;

    openModal('carDetailsModal');
  }

  // ---------- Модалка бронирования ----------
  function openBookingModal(carId, fromCalculator = false) {
    const targetCarId = carId || state.calcCarId || CARS[0].id;
    els.bookCarSelect.value = targetCarId;
    els.bookStartDate.min = initialStart;
    els.bookStartDate.value = state.startDate;
    els.bookEndDate.min = addDays(state.startDate, 1);
    els.bookEndDate.value = state.endDate;
    els.bookDeliverySelect.value = fromCalculator ? state.calcDelivery : 'office';

    if (fromCalculator) {
      const addonsInfo = calculateAddons(state.days);
      els.bookComment.value = addonsInfo.list.join(', ');
    }

    els.bookingFormView.hidden = false;
    els.bookingSuccessView.hidden = true;
    updateBookingModalSummary();
    openModal('bookingModal');
  }

  function updateBookingModalSummary() {
    const car = CARS.find((c) => c.id === els.bookCarSelect.value) || CARS[0];
    const start = els.bookStartDate.value || state.startDate;
    let end = els.bookEndDate.value || state.endDate;
    if (end <= start) {
      end = addDays(start, 1);
      els.bookEndDate.value = end;
    }
    const days = diffDays(start, end);
    const p = getCarPricing(car, days);
    const delivery = CONFIG.deliveryOptions.find((d) => d.id === els.bookDeliverySelect.value) || CONFIG.deliveryOptions[0];
    const grandTotal = p.totalRent + delivery.price;

    els.bookingSummaryBar.innerHTML = `
      <div>
        <div><strong>${car.name}</strong> · ${pluralDays(days)}</div>
        <div style="font-size:12px; color:var(--text-secondary);">Тариф ${formatRub(p.dailyRate)}/сут · Залог ${formatRub(car.deposit)}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11.5px; color:var(--text-secondary);">Итого к оплате</div>
        <strong>${formatRub(grandTotal)}</strong>
      </div>
    `;

    const msg = buildCarMessage(car, days, start, end, {
      deliveryLabel: delivery.label,
      deliveryPrice: delivery.price,
      grandTotal,
      customerName: els.bookName.value.trim(),
      customerPhone: els.bookPhone.value.trim(),
      comment: els.bookComment.value.trim()
    });
    const links = buildMessengerUrls(msg);
    els.modalTgLink.href = links.tg;
    els.modalWaLink.href = links.wa;
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll('.modal')).some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = '';
  }

  // ---------- Рендер поездок и FAQ ----------
  function renderTrips() {
    els.tripsGrid.innerHTML = TRIPS.map(
      (t) => `
        <div class="trip-card">
          <div class="trip-card__meta">
            <span>${t.tag}</span>
            <span>${t.time} · ${t.dist}</span>
          </div>
          <h4>${t.name}</h4>
          <p>${t.desc}</p>
        </div>
      `
    ).join('');
  }

  function renderFaq() {
    els.faqList.innerHTML = FAQ.map(
      (item, idx) => `
        <div class="faq-item${idx === 0 ? ' is-open' : ''}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span>${item.q}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer">${item.a}</div>
        </div>
      `
    ).join('');

    els.faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const willOpen = !item.classList.contains('is-open');
      els.faqList.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // ---------- Полная синхронизация ----------
  function syncAllViews() {
    syncHero();
    renderCatalog();
    syncCalculator();
  }

  // ---------- Привязка событий ----------
  function bindEvents() {
    // Hero-даты и классы
    els.heroStart.addEventListener('change', () => setDateRange(els.heroStart.value, els.heroEnd.value));
    els.heroEnd.addEventListener('change', () => setDateRange(els.heroStart.value, els.heroEnd.value));

    els.heroClassBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedClass = btn.dataset.heroClass;
        syncAllViews();
      });
    });

    els.heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      syncAllViews();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Каталог: даты, ползунок, пресеты
    els.catalogStart.addEventListener('change', () => setDateRange(els.catalogStart.value, els.catalogEnd.value));
    els.catalogEnd.addEventListener('change', () => setDateRange(els.catalogStart.value, els.catalogEnd.value));
    els.catalogSlider.addEventListener('input', () => setDaysCount(els.catalogSlider.value));

    els.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => setDaysCount(btn.dataset.days));
    });

    // Фильтры каталога
    els.classTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.selectedClass = tab.dataset.class;
        syncAllViews();
      });
    });

    els.filter4WD.addEventListener('change', () => {
      state.only4WD = els.filter4WD.checked;
      renderCatalog();
    });

    els.sortSelect.addEventListener('change', () => {
      state.sortBy = els.sortSelect.value;
      renderCatalog();
    });

    // Делегирование кликов внутри сетки карточек
    els.carsGrid.addEventListener('click', (e) => {
      const tariffBtn = e.target.closest('[data-set-days]');
      if (tariffBtn) {
        setDaysCount(tariffBtn.dataset.setDays);
        return;
      }

      const detailsBtn = e.target.closest('[data-open-details]');
      if (detailsBtn) {
        openCarDetails(detailsBtn.dataset.openDetails);
        return;
      }

      const bookBtn = e.target.closest('[data-open-booking]');
      if (bookBtn) {
        openBookingModal(bookBtn.dataset.openBooking, false);
      }
    });

    // Калькулятор
    els.calcCarSelect.addEventListener('change', () => {
      state.calcCarId = els.calcCarSelect.value;
      syncCalculator();
    });
    els.calcStart.addEventListener('change', () => setDateRange(els.calcStart.value, els.calcEnd.value));
    els.calcEnd.addEventListener('change', () => setDateRange(els.calcStart.value, els.calcEnd.value));
    els.calcSlider.addEventListener('input', () => setDaysCount(els.calcSlider.value));

    els.calcDeliveryRadios.forEach((r) => {
      r.addEventListener('change', () => {
        state.calcDelivery = r.value;
        syncCalculator();
      });
    });

    els.addonNight.addEventListener('change', () => {
      state.addons.night = els.addonNight.checked;
      syncCalculator();
    });
    els.addonSeat.addEventListener('change', () => {
      state.addons.seat = els.addonSeat.checked;
      syncCalculator();
    });
    els.addonBooster.addEventListener('change', () => {
      state.addons.booster = els.addonBooster.checked;
      syncCalculator();
    });
    els.addonNav.addEventListener('change', () => {
      state.addons.nav = els.addonNav.checked;
      syncCalculator();
    });

    els.calcBookBtn.addEventListener('click', () => {
      openBookingModal(state.calcCarId, true);
    });

    // Вкладки документов
    els.docTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.docTab;
        els.docTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.docTab === key));
        els.docPanels.forEach((p) => p.classList.toggle('is-active', p.dataset.docPanel === key));
      });
    });

    // Общие триггеры открытия/закрытия модалок
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-booking]');
      if (openBtn && !e.target.closest('#carsGrid')) {
        openBookingModal(openBtn.dataset.openBooking || '', false);
        return;
      }

      const bookFromDetails = e.target.closest('[data-book-from-details]');
      if (bookFromDetails) {
        closeModal('carDetailsModal');
        openBookingModal(bookFromDetails.dataset.bookFromDetails, false);
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('carDetailsModal');
        closeModal('bookingModal');
      }
    });

    // Обновление расчёта внутри формы бронирования
    ['change', 'input'].forEach((evt) => {
      els.bookCarSelect.addEventListener(evt, updateBookingModalSummary);
      els.bookStartDate.addEventListener(evt, updateBookingModalSummary);
      els.bookEndDate.addEventListener(evt, updateBookingModalSummary);
      els.bookDeliverySelect.addEventListener(evt, updateBookingModalSummary);
      els.bookName.addEventListener(evt, updateBookingModalSummary);
      els.bookPhone.addEventListener(evt, updateBookingModalSummary);
      els.bookComment.addEventListener(evt, updateBookingModalSummary);
    });

    // Отправка формы бронирования
    els.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const car = CARS.find((c) => c.id === els.bookCarSelect.value) || CARS[0];
      const start = els.bookStartDate.value;
      const end = els.bookEndDate.value;
      const days = diffDays(start, end);
      const p = getCarPricing(car, days);
      const delivery = CONFIG.deliveryOptions.find((d) => d.id === els.bookDeliverySelect.value) || CONFIG.deliveryOptions[0];
      const grandTotal = p.totalRent + delivery.price;
      const name = els.bookName.value.trim();
      const phone = els.bookPhone.value.trim();
      const comment = els.bookComment.value.trim();

      const msg = buildCarMessage(car, days, start, end, {
        deliveryLabel: delivery.label,
        deliveryPrice: delivery.price,
        grandTotal,
        customerName: name,
        customerPhone: phone,
        comment
      });
      const links = buildMessengerUrls(msg);

      els.bookingSuccessText.textContent = `${name}, спасибо! Менеджер Auto4Travel свяжется с вами по номеру ${phone} в течение 15 минут.`;
      els.bookingSuccessSummary.innerHTML = `
        <strong>Автомобиль:</strong> ${car.name}<br/>
        <strong>Период:</strong> ${formatRuDate(start)} — ${formatRuDate(end)} (${pluralDays(days)})<br/>
        <strong>Получение:</strong> ${delivery.label}<br/>
        <strong>Расчётная стоимость:</strong> ${formatRub(grandTotal)} (залог ${formatRub(car.deposit)})
        ${comment ? `<br/><strong>Комментарий:</strong> ${comment}` : ''}
      `;
      els.successTgLink.href = links.tg;
      els.successWaLink.href = links.wa;

      els.bookingFormView.hidden = true;
      els.bookingSuccessView.hidden = false;
    });

    // Мобильное меню
    els.burgerBtn.addEventListener('click', () => {
      const isOpen = !els.mobileMenu.hidden;
      els.mobileMenu.hidden = isOpen;
      els.burgerBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    els.mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) {
        els.mobileMenu.hidden = true;
        els.burgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Инициализация
  updateClassCounts();
  populateCarSelects();
  renderTrips();
  renderFaq();
  bindEvents();
  syncAllViews();
})();
