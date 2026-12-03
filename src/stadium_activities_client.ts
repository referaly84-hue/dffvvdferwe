/* Стадионные активности, билеты в рублях, квоты 7%/10%, предматчевое шоу, зазыв болельщиков и Народный рейтинг */

declare global {
  interface Window {
    __RPL_STADIUM_ACT__?: {
      renderClubStadiumTab: (
        container: HTMLElement,
        clubData: any,
        onRefresh: () => void,
        preselectFid?: string
      ) => Promise<void>;
      renderMatchdaySummaryStrip: (matchData: any) => string;
      renderPeoplesRatingPage: (container: HTMLElement) => Promise<void>;
      renderPeoplesRatingPanel: (container: HTMLElement) => Promise<void>;
      fetchTeamRatingBadge: (teamId: string) => Promise<any>;
    };
  }
}

function saEsc(s: any): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function saNum(n: any): string {
  return Math.round(Number(n || 0)).toLocaleString("ru-RU");
}

function saRub(n: any): string {
  const v = Math.round(Number(n || 0));
  return v < 0 ? `−${Math.abs(v).toLocaleString("ru-RU")} ₽` : `${v.toLocaleString("ru-RU")} ₽`;
}

function saEur(n: any): string {
  const v = Math.round(Number(n || 0));
  return v < 0 ? `−€${Math.abs(v).toLocaleString("ru-RU")}` : `€${v.toLocaleString("ru-RU")}`;
}

function getAppBridge(): any {
  return (window as any).__RPL_APP__ || {};
}

function ensureStadiumActStyles() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("rpl_stad_act_styles") as HTMLStyleElement | null;
  if (!st) {
    st = document.createElement("style");
    st.id = "rpl_stad_act_styles";
    document.head.appendChild(st);
  }
  st.textContent = `
    .sa-wrap{display:flex;flex-direction:column;gap:14px}
    .sa-num{font-variant-numeric:tabular-nums}
    .sa-hero{
      background:linear-gradient(135deg,#0d2f21 0%,#14442f 65%,#195238 100%);
      color:#fff;border-radius:12px;padding:16px 18px;
      display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;
      border:1px solid rgba(255,255,255,0.08);
    }
    .sa-hero-kpis{display:flex;gap:10px;flex-wrap:wrap}
    .sa-kpi{
      background:rgba(255,255,255,0.09);border:1px solid rgba(255,255,255,0.14);
      border-radius:9px;padding:8px 12px;min-width:115px;
    }
    .sa-kpi-l{font-size:11px;color:#b8d4c3;text-transform:uppercase;letter-spacing:.4px}
    .sa-kpi-v{font-size:18px;font-weight:800;margin-top:2px;font-variant-numeric:tabular-nums}
    .sa-mot-alert{
      background:#fefce8;border:1px solid #f59e0b;border-left:4px solid #d97706;
      border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;
    }
    .sa-fx-strip{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
    .sa-fx-btn{
      text-align:left;padding:9px 12px;border-radius:9px;border:1px solid var(--line);
      background:#fff;cursor:pointer;min-width:215px;flex-shrink:0;transition:border-color .15s,background .15s;
    }
    .sa-fx-btn:hover{border-color:#195238;background:#f8fcf9}
    .sa-fx-btn.on{border-color:#0d2f21;background:#eef7f1;box-shadow:inset 0 0 0 1px #0d2f21}
    .sa-grid-2{display:grid;grid-template-columns:1.25fr 0.95fr;gap:14px;align-items:start}
    @media(max-width:860px){.sa-grid-2{grid-template-columns:1fr}}
    .sa-section{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px}
    .sa-sec-hdr{font-size:14px;font-weight:800;color:var(--deep);margin:0 0 8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
    .sa-rule-box{
      background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:9px 11px;font-size:12px;color:#334155;line-height:1.45;margin-top:8px
    }
    .sa-opt-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    @media(max-width:600px){.sa-opt-grid{grid-template-columns:1fr}}
    .sa-chk-card{
      display:flex;gap:9px;align-items:flex-start;padding:9px 10px;border:1px solid var(--line);
      border-radius:9px;background:#fcfefd;cursor:pointer;transition:border-color .12s,background .12s;
    }
    .sa-chk-card.on{border-color:#15803d;background:#f0fdf4}
    .sa-chk-card input[type="checkbox"]{margin-top:3px;accent-color:#0d2f21}
    .sa-summary-box{
      background:#f8fbf9;border:1px solid #cce0d2;border-radius:10px;padding:14px 16px;position:sticky;top:14px;
    }
    .sa-stat-row{
      display:flex;justify-content:space-between;align-items:center;gap:8px;
      padding:6px 0;border-bottom:1px dashed #e2e8f0;font-size:13px;
    }
    .sa-stat-row:last-child{border-bottom:0}
    .sa-bar-track{height:7px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-top:4px}
    .sa-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#16a34a,#0d2f21)}
    .sa-match-strip{
      background:#fff;border:1px solid var(--line);border-radius:10px;padding:11px 14px;margin:10px 0 14px;
      display:flex;flex-direction:column;gap:8px;
    }
    .sa-match-strip-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
    .sa-nr-pill-track{display:inline-flex;align-items:center;gap:6px;min-width:92px}
    .sa-preset-btn{
      border:1px solid var(--line);background:#f8fafc;color:var(--ink);border-radius:6px;
      padding:4px 9px;font-size:12px;font-weight:700;cursor:pointer;font-variant-numeric:tabular-nums;
    }
    .sa-preset-btn.on{background:var(--deep);border-color:var(--deep);color:#f0c419}
  `;
}

let SELECTED_CLUB_FID = "";
let PR_FILTER_COMP = "";
let PR_SEARCH_Q = "";

function computeClientPlanNumbers(hub: any, fxItem: any, draft: any) {
  const f = fxItem.forecast || {};
  const qr = f.quotaRule || {};
  const capacity = Number(f.capacity || 15000);
  const comp = String(fxItem.comp || "rpl").toLowerCase();
  const isNeutral = qr.ruleCode === "neutral_50";
  const price = Math.max(50, Math.round(Number(draft.homeTicketPriceRub ?? f.homeTicketPriceRub ?? 1000)));
  const rubPerEur = Number(hub?.rubPerEur || 105);

  const reqHomePct: 7 | 10 =
    comp === "fnl" || comp === "cup" ? 10 : Number(draft.homeQuotaChoicePct) === 10 ? 10 : 7;
  const effAwayPct = isNeutral
    ? 50
    : comp === "fnl" || comp === "cup"
      ? 10
      : draft.awayPaymentGuarantee
        ? 10
        : reqHomePct;
  const awayQuotaSeats = isNeutral
    ? Math.floor(capacity * 0.5)
    : Math.max(40, Math.round(capacity * (effAwayPct / 100)));
  const homeQuotaSeats = Math.max(100, capacity - awayQuotaSeats);

  // Costs from catalog
  const shows = hub?.catalog?.shows || [];
  const outreach = hub?.catalog?.outreach || [];
  let showCostRub = 0;
  let showHype = 0;
  for (const id of draft.showActivities || []) {
    const it = shows.find((x: any) => x.id === id);
    if (it) {
      showCostRub += Number(it.costRub || 0);
      showHype += Number(it.hypeBoost || 0);
    }
  }
  let homeOutCost = 0;
  let homeOutLift = 0;
  for (const id of draft.homeOutreach || []) {
    const it = outreach.find((x: any) => x.id === id);
    if (it) {
      homeOutCost += Number(it.costRub || 0);
      homeOutLift += Number(it.homeBoostPct || 0);
    }
  }
  let awayOutCost = 0;
  let awayOutLift = 0;
  for (const id of draft.awayOutreach || []) {
    const it = outreach.find((x: any) => x.id === id);
    if (it) {
      awayOutCost += Number(it.costRub || 0);
      awayOutLift += Number(it.awayBoostPct || 0);
    }
  }

  const defAnchor = Number(hub?.catalog?.defaultTicketPriceRub || 1000);
  const ratio = price / Math.max(100, defAnchor);
  let priceLift = 0;
  let priceLabel = "Рыночная цена";
  if (ratio <= 0.65) {
    priceLift = 0.14;
    priceLabel = "Очень доступная цена";
  } else if (ratio <= 0.9) {
    priceLift = 0.08;
    priceLabel = "Дружелюбная цена";
  } else if (ratio <= 1.2) {
    priceLift = 0;
    priceLabel = "Стандартная цена";
  } else if (ratio <= 1.65) {
    priceLift = -0.10;
    priceLabel = "Повышенная цена";
  } else {
    priceLift = -0.22;
    priceLabel = "Завышенная цена";
  }

  const baseHomePct =
    comp === "rpl" ? 0.58 : comp === "cup" ? 0.55 : comp === "fnl" ? 0.46 : 0.42;
  const motLift = fxItem.isMatchOfTheTour ? 0.20 : 0;
  const appealHomeLift = (draft.homeAppealText || "").trim().length >= 6 ? 0.025 : 0;
  const estHomeFill = Math.max(0.16, Math.min(0.995, baseHomePct + priceLift + showHype + homeOutLift + motLift + appealHomeLift));
  const estHomeFans = Math.round(homeQuotaSeats * estHomeFill);

  const effBuyoutPct = comp === "rpl" && draft.awayPaymentGuarantee ? 100 : Math.max(0, Math.min(100, Number(draft.awayBuyoutPct || 0)));
  const awayBoughtSeats = Math.round(awayQuotaSeats * (effBuyoutPct / 100));
  const resalePrice = awayBoughtSeats > 0 ? Math.max(0, Math.min(price, Math.round(Number(draft.awayResalePriceRub ?? price)))) : price;
  const discountRatio = awayBoughtSeats > 0 && price > 0 ? Math.max(0, (price - resalePrice) / price) : 0;

  const baseAwayFill = (comp === "rpl" ? 0.42 : comp === "fnl" ? 0.34 : 0.38) + (fxItem.isMatchOfTheTour ? 0.2 : 0);
  const appealAwayLift = (draft.awayAppealText || "").trim().length >= 6 ? 0.03 : 0;
  const estAwayFill = Math.max(0.08, Math.min(1.0, baseAwayFill + (effBuyoutPct / 100) * 0.22 + discountRatio * 0.36 + awayOutLift + appealAwayLift));
  const estAwayFans = Math.round(awayQuotaSeats * estAwayFill);

  const estTotal = estHomeFans + estAwayFans;
  const estFillPct = capacity > 0 ? Math.min(100, Math.round((estTotal / capacity) * 100)) : 0;

  const awaySoldFromBuyout = Math.min(estAwayFans, awayBoughtSeats);
  const awayDirect = Math.max(0, estAwayFans - awayBoughtSeats);
  const homeGateRub = (estHomeFans + awayBoughtSeats + awayDirect) * price;
  const homeNetRub = homeGateRub - showCostRub - homeOutCost;

  const awayBuyoutGrossRub = awayBoughtSeats * price;
  const awayResaleRecoupRub = awaySoldFromBuyout * resalePrice;
  const awayNetRub = awayResaleRecoupRub - awayBuyoutGrossRub - awayOutCost;

  const actCount = (draft.showActivities || []).length;
  const motReady = !fxItem.isMatchOfTheTour || actCount >= 2 || (actCount >= 1 && (draft.homeOutreach || []).length >= 1);

  return {
    capacity,
    effAwayPct,
    awayQuotaSeats,
    homeQuotaSeats,
    estHomeFans,
    estAwayFans,
    estTotal,
    estFillPct,
    price,
    priceLabel,
    showCostRub,
    homeOutCost,
    homeGateRub,
    homeNetRub,
    homeNetEur: Math.round(homeNetRub / rubPerEur),
    effBuyoutPct,
    awayBoughtSeats,
    resalePrice,
    discountRatio,
    awayBuyoutGrossRub,
    awayResaleRecoupRub,
    awayOutCost,
    awayNetRub,
    awayNetEur: Math.round(awayNetRub / rubPerEur),
    motReady,
    motNeedActs: fxItem.isMatchOfTheTour ? Math.max(0, 2 - actCount) : 0,
  };
}

async function renderClubStadiumTab(
  container: HTMLElement,
  clubData: any,
  onRefresh: () => void,
  preselectFid?: string
) {
  ensureStadiumActStyles();
  const { api, act, toast, fmtD } = getAppBridge();
  const tid = clubData?.team?.id || clubData?.stadiumMatchday?.teamId;
  if (!tid) {
    container.innerHTML = `<div class="panel warn">Клуб не выбран</div>`;
    return;
  }

  let hub = clubData?.stadiumMatchday || null;
  if (!hub && typeof api === "function") {
    container.innerHTML = `<div class="panel"><div class="empty">Загрузка билетов, стадионов и Народного рейтинга…</div></div>`;
    try {
      hub = await api(`/club/matchday-hub?teamId=${encodeURIComponent(tid)}`);
    } catch (err: any) {
      container.innerHTML = `<div class="panel warn">Ошибка загрузки: ${saEsc(err?.message || err)}</div>`;
      return;
    }
  }

  const upcoming: any[] = hub?.upcoming || [];
  if (preselectFid && upcoming.some((u) => u.fixtureId === preselectFid)) {
    SELECTED_CLUB_FID = preselectFid;
  } else if (!SELECTED_CLUB_FID || !upcoming.some((u) => u.fixtureId === SELECTED_CLUB_FID)) {
    const motPending = upcoming.find((u) => u.role === "home" && u.isMatchOfTheTour && !u.forecast?.motCompliant);
    SELECTED_CLUB_FID = (motPending || upcoming[0])?.fixtureId || "";
  }

  const fanRating = hub?.fanRating || { rank: null, score: 50, pillars: {} };
  const pillars = fanRating.pillars || {};
  const recentSettled: any[] = hub?.recentSettled || [];
  const motPendingCount = Number(hub?.motNeedActionCount || 0);

  const selectedFx = upcoming.find((x) => x.fixtureId === SELECTED_CLUB_FID) || upcoming[0] || null;
  const draft = selectedFx
    ? {
        homeTicketPriceRub: selectedFx.plan.homeTicketPriceRub,
        homeQuotaChoicePct: selectedFx.plan.homeQuotaChoicePct,
        showActivities: [...(selectedFx.plan.showActivities || [])],
        starArtistName: selectedFx.plan.starArtistName || "",
        bannerText: selectedFx.plan.bannerText || "",
        homeOutreach: [...(selectedFx.plan.homeOutreach || [])],
        homeAppealText: selectedFx.plan.homeAppealText || "",
        awayPaymentGuarantee: !!selectedFx.plan.awayPaymentGuarantee,
        awayBuyoutPct: Number(selectedFx.plan.awayBuyoutPct || 0),
        awayResalePriceRub: Number(selectedFx.plan.awayResalePriceRub ?? selectedFx.plan.homeTicketPriceRub),
        awayOutreach: [...(selectedFx.plan.awayOutreach || [])],
        awayAppealText: selectedFx.plan.awayAppealText || "",
      }
    : null;

  const paintEditor = () => {
    const editorHost = container.querySelector("#sa_editor_host") as HTMLElement | null;
    if (!editorHost || !selectedFx || !draft) return;

    const est = computeClientPlanNumbers(hub, selectedFx, draft);
    const comp = String(selectedFx.comp || "rpl").toLowerCase();
    const lockDisabled = selectedFx.locked ? "disabled" : "";
    const qr = selectedFx.forecast?.quotaRule || {};

    if (selectedFx.role === "home") {
      const ticketPresets =
        comp === "rpl" || comp === "supercup"
          ? [400, 700, 1000, 1200, 1600, 2200]
          : comp === "cup"
            ? [300, 500, 800, 1100, 1500]
            : [150, 300, 450, 650, 900];

      editorHost.innerHTML = `
        ${selectedFx.isMatchOfTheTour ? `
          <div class="sa-mot-alert" style="margin-bottom:12px">
            <div style="min-width:0">
              <div style="font-weight:800;font-size:13.5px;color:#92400e">
                ⭐ МАТЧ ТУРА: ${saEsc(selectedFx.matchOfTheTourReason || "Центральная игра тура")}
                ${est.motReady
                  ? `<span class="tag sm" style="background:#dcfce7;color:#166534;border-color:#86efac;margin-left:6px">✅ Шоу-программа готова</span>`
                  : `<span class="tag sm" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;margin-left:6px">Требуются обязательные активности (ещё ${est.motNeedActs})</span>`}
              </div>
              <div class="small" style="color:#78350f;margin-top:3px">
                В Матче тура больше внимания ТВ и трибун — по регламенту обязательны предматчевые активности (звезда, огни, плакаты). Если не настроить до старта, лига запустит базовый шоу-пакет.
              </div>
            </div>
            ${!selectedFx.locked ? `<button type="button" class="btn sm" id="sa_btn_mot_pack" style="background:#0d2f21;color:#f0c419;white-space:nowrap">⚡ Включить пакет «Матч тура»</button>` : ""}
          </div>
        ` : ""}

        <div class="sa-grid-2">
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="sa-section">
              <div class="sa-sec-hdr">
                <span>🎟️ Стоимость билетов (₽) и квота гостей</span>
                <span class="tag sm" style="background:#eef7f1;color:#0d2f21">${saEsc(est.priceLabel)}</span>
              </div>
              <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
                <div style="flex:1;min-width:170px">
                  <label class="small muted" style="display:block;margin-bottom:3px">Цена билета на домашний матч (₽)</label>
                  <input id="sa_home_price" type="number" min="50" max="15000" step="50" value="${draft.homeTicketPriceRub}" ${lockDisabled} style="width:100%;font-weight:700" class="sa-num">
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:flex-end;padding-top:16px">
                  ${ticketPresets.map((p) => `<button type="button" class="sa-preset-btn ${Number(draft.homeTicketPriceRub) === p ? "on" : ""}" data-price-preset="${p}" ${lockDisabled}>${saNum(p)} ₽</button>`).join("")}
                </div>
              </div>

              <div style="margin-top:10px">
                <div class="small" style="font-weight:700;margin-bottom:6px">Распределение квоты болельщиков (домашняя / гостевая):</div>
                ${comp === "fnl" || comp === "cup" ? `
                  <div class="sa-rule-box" style="background:#f0fdf4;border-color:#86efac;color:#14532d">
                    <b>${comp === "cup" ? "🏆 Кубок России" : "📋 Первенство ФНЛ"}: квота гостей строго 10%</b> (90% хозяевам · <b>${saNum(est.awayQuotaSeats)}</b> гостевых мест).<br>
                    По регламенту ФНЛ и Кубка России гостевая квота в 10% обязательна и не сокращается.
                  </div>
                ` : `
                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm ${draft.homeQuotaChoicePct === 7 ? "" : "alt"}" data-quota-opt="7" ${lockDisabled}>7% гостям / 93% своим (норма РПЛ с 2019 г.)</button>
                    <button type="button" class="btn sm ${draft.homeQuotaChoicePct === 10 ? "" : "alt"}" data-quota-opt="10" ${lockDisabled}>10% гостям / 90% своим (полная квота)</button>
                  </div>
                  <div class="sa-rule-box">
                    ${draft.awayPaymentGuarantee
                      ? `<b style="color:#b45309">⚠️ Активированы гарантии оплаты клуба-гостя:</b> хотя хозяева выбрали 7%, максимальная квота <b>10% (${saNum(est.awayQuotaSeats)} мест)</b> сохраняется по регламенту!`
                      : `В 2019 году клубы РПЛ проголосовали за сокращение гостевой квоты до <b>7%</b>. При этом максимальная квота в <b>10%</b> сохраняется, если «${saEsc(selectedFx.awayName)}» предоставит гарантии оплаты запрошенного блока билетов.`}
                  </div>
                `}
              </div>
            </div>

            <div class="sa-section">
              <div class="sa-sec-hdr">
                <span>🎭 Предматчевое шоу и активности на стадионе</span>
                <span class="small muted sa-num">Затраты: <b>${saRub(est.showCostRub)}</b></span>
              </div>
              <div class="sa-opt-grid">
                ${(hub.catalog?.shows || []).map((it: any) => {
                  const on = draft.showActivities.includes(it.id);
                  return `
                    <label class="sa-chk-card ${on ? "on" : ""}">
                      <input type="checkbox" data-show-chk="${saEsc(it.id)}" ${on ? "checked" : ""} ${lockDisabled}>
                      <div style="min-width:0;flex:1">
                        <div style="font-weight:700;font-size:13px">${it.icon} ${saEsc(it.shortTitle)}</div>
                        <div class="small muted" style="line-height:1.35;margin-top:2px">${saEsc(it.description)}</div>
                        <div class="small sa-num" style="margin-top:4px;font-weight:700;color:#0d2f21">
                          ${saRub(it.costRub)} · +${Math.round(it.hypeBoost * 100)}% явки · +${it.ratingBoost} нар. рейтинг
                        </div>
                      </div>
                    </label>
                  `;
                }).join("")}
              </div>

              ${draft.showActivities.includes("star_concert") ? `
                <div style="margin-top:10px;padding:9px 11px;border-radius:8px;background:#fefce8;border:1px solid #fde047">
                  <label class="small" style="font-weight:700;display:block;margin-bottom:4px">🎤 Кто выступает перед матчем (артист / шоу):</label>
                  <input id="sa_star_artist" value="${saEsc(draft.starArtistName)}" placeholder="Например: Баста, Симфонический оркестр, Сектор Газа трибьют…" maxlength="90" ${lockDisabled} style="width:100%">
                  <div class="row" style="gap:5px;flex-wrap:wrap;margin-top:6px">
                    ${(hub.catalog?.presetArtists || []).map((a: string) => `<button type="button" class="sa-preset-btn" data-artist-pick="${saEsc(a)}" ${lockDisabled}>${saEsc(a)}</button>`).join("")}
                  </div>
                </div>
              ` : ""}

              ${draft.showActivities.includes("banners_tifo") ? `
                <div style="margin-top:8px">
                  <label class="small" style="font-weight:700;display:block;margin-bottom:3px">🚩 Надпись на главном баннере / плакате трибун:</label>
                  <input id="sa_banner_text" value="${saEsc(draft.bannerText)}" placeholder="Например: «Город с тобой! Вперёд к победе!»" maxlength="110" ${lockDisabled} style="width:100%">
                </div>
              ` : ""}
            </div>

            <div class="sa-section">
              <div class="sa-sec-hdr">
                <span>📣 Зазывать болельщиков на трибуны (работа с людьми)</span>
                <span class="small muted sa-num">Бюджет акций: <b>${saRub(est.homeOutCost)}</b></span>
              </div>
              <div class="sa-opt-grid">
                ${(hub.catalog?.outreach || []).map((it: any) => {
                  const on = draft.homeOutreach.includes(it.id);
                  return `
                    <label class="sa-chk-card ${on ? "on" : ""}">
                      <input type="checkbox" data-home-out="${saEsc(it.id)}" ${on ? "checked" : ""} ${lockDisabled}>
                      <div style="min-width:0;flex:1">
                        <div style="font-weight:700;font-size:13px">${it.icon} ${saEsc(it.shortTitle)}</div>
                        <div class="small muted" style="line-height:1.35;margin-top:2px">${saEsc(it.description)}</div>
                        <div class="small sa-num" style="margin-top:4px;font-weight:700;color:#15803d">
                          ${it.costRub > 0 ? saRub(it.costRub) : "Бесплатно"} · +${Math.round(it.homeBoostPct * 100)}% явки
                        </div>
                      </div>
                    </label>
                  `;
                }).join("")}
              </div>
              <div style="margin-top:9px">
                <label class="small" style="font-weight:700;display:block;margin-bottom:3px">Свой призыв к болельщикам (прозвучит в афише и эфире матча):</label>
                <input id="sa_home_appeal" value="${saEsc(draft.homeAppealText)}" placeholder="Например: «Все на стадион! Нам нужна ваша громкая поддержка с первой минуты!»" maxlength="160" ${lockDisabled} style="width:100%">
              </div>
            </div>
          </div>

          <div class="sa-summary-box">
            <div class="sa-sec-hdr" style="margin-bottom:6px">
              <span>📊 Прогноз дня матча</span>
              <span class="small muted sa-num">${saNum(est.capacity)} мест</span>
            </div>
            <div style="font-size:12.5px;color:#334155;margin-bottom:8px">
              🏟 <b>${saEsc(selectedFx.stadiumName)}</b> · ${saEsc(selectedFx.homeName)} — ${saEsc(selectedFx.awayName)}
            </div>
            <div class="sa-bar-track" style="height:10px;margin-bottom:8px">
              <div class="sa-bar-fill" style="width:${est.estFillPct}%"></div>
            </div>
            <div class="sa-stat-row"><span>Ожидаемая посещаемость</span><b class="sa-num">${saNum(est.estTotal)} / ${saNum(est.capacity)} (${est.estFillPct}%)</b></div>
            <div class="sa-stat-row"><span>Домашние болельщики (${100 - est.effAwayPct}%)</span><b class="sa-num">${saNum(est.estHomeFans)} из ${saNum(est.homeQuotaSeats)}</b></div>
            <div class="sa-stat-row"><span>Гостевой сектор (${est.effAwayPct}%)</span><b class="sa-num">${saNum(est.estAwayFans)} из ${saNum(est.awayQuotaSeats)}</b></div>
            <div class="sa-stat-row"><span>Билетная выручка</span><b class="sa-num" style="color:#15803d">+${saRub(est.homeGateRub)}</b></div>
            <div class="sa-stat-row"><span>Шоу и акции с фанатами</span><b class="sa-num" style="color:#b91c1c">−${saRub(est.showCostRub + est.homeOutCost)}</b></div>
            <div class="sa-stat-row" style="border-top:2px solid #cbd5e1;margin-top:4px;padding-top:8px">
              <b>Чистый итог в бюджет</b>
              <b class="sa-num" style="color:${est.homeNetRub >= 0 ? "#15803d" : "#b91c1c"};font-size:14.5px">${saRub(est.homeNetRub)} <span class="muted small">(${saEur(est.homeNetEur)})</span></b>
            </div>
            ${draft.awayBuyoutPct > 0 ? `
              <div class="sa-rule-box" style="margin-top:10px;background:#eff6ff;border-color:#93c5fd;color:#1e3a8a">
                🚌 Клуб-гость выкупает <b>${draft.awayBuyoutPct}%</b> сектора (${saNum(est.awayBoughtSeats)} бил.) и продаёт своим фанатам по <b>${saRub(draft.awayResalePriceRub)}</b>.
              </div>
            ` : ""}
            <div style="margin-top:12px">
              ${selectedFx.locked
                ? `<div class="tag" style="width:100%;justify-content:center;background:#fee2e2;color:#991b1b">🔒 ${saEsc(selectedFx.lockReason || "Правки закрыты")}</div>`
                : `<button type="button" class="btn" id="sa_save_home" style="width:100%;padding:10px 14px;font-weight:700">💾 Сохранить билеты, квоту и шоу</button>`}
            </div>
          </div>
        </div>
      `;

      // Bind Home inputs
      const priceInp = editorHost.querySelector("#sa_home_price") as HTMLInputElement | null;
      if (priceInp) {
        priceInp.onchange = () => {
          draft.homeTicketPriceRub = Math.max(50, Math.min(15000, Math.round(Number(priceInp.value || 1000))));
          paintEditor();
        };
      }
      editorHost.querySelectorAll("[data-price-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          draft.homeTicketPriceRub = Number((btn as HTMLElement).dataset.pricePreset || 1000);
          paintEditor();
        });
      });
      editorHost.querySelectorAll("[data-quota-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          draft.homeQuotaChoicePct = Number((btn as HTMLElement).dataset.quotaOpt) === 10 ? 10 : 7;
          paintEditor();
        });
      });
      editorHost.querySelector("#sa_btn_mot_pack")?.addEventListener("click", () => {
        for (const id of ["banners_tifo", "lights_pyro", ...(comp === "rpl" || comp === "cup" || comp === "supercup" ? ["star_concert"] : [])]) {
          if (!draft.showActivities.includes(id)) draft.showActivities.push(id);
        }
        if (!draft.homeOutreach.includes("social_appeal")) draft.homeOutreach.push("social_appeal");
        if (!draft.starArtistName) draft.starArtistName = hub.catalog?.presetArtists?.[0] || "Хэдлайнер матча тура";
        paintEditor();
      });
      editorHost.querySelectorAll("[data-show-chk]").forEach((el) => {
        el.addEventListener("change", (ev: any) => {
          const id = (el as HTMLElement).dataset.showChk!;
          if (ev.target.checked) {
            if (!draft.showActivities.includes(id)) draft.showActivities.push(id);
          } else {
            draft.showActivities = draft.showActivities.filter((x: string) => x !== id);
          }
          paintEditor();
        });
      });
      editorHost.querySelectorAll("[data-home-out]").forEach((el) => {
        el.addEventListener("change", (ev: any) => {
          const id = (el as HTMLElement).dataset.homeOut!;
          if (ev.target.checked) {
            if (!draft.homeOutreach.includes(id)) draft.homeOutreach.push(id);
          } else {
            draft.homeOutreach = draft.homeOutreach.filter((x: string) => x !== id);
          }
          paintEditor();
        });
      });
      editorHost.querySelectorAll("[data-artist-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          draft.starArtistName = (btn as HTMLElement).dataset.artistPick || "";
          paintEditor();
        });
      });
      editorHost.querySelector("#sa_star_artist")?.addEventListener("input", (ev: any) => {
        draft.starArtistName = ev.target.value;
      });
      editorHost.querySelector("#sa_banner_text")?.addEventListener("input", (ev: any) => {
        draft.bannerText = ev.target.value;
      });
      editorHost.querySelector("#sa_home_appeal")?.addEventListener("input", (ev: any) => {
        draft.homeAppealText = ev.target.value;
      });
      editorHost.querySelector("#sa_save_home")?.addEventListener("click", async () => {
        const res = await act(
          () =>
            api("/club/stadium/plan", {
              teamId: tid,
              fixtureId: selectedFx.fixtureId,
              homeTicketPriceRub: draft.homeTicketPriceRub,
              homeQuotaChoicePct: draft.homeQuotaChoicePct,
              showActivities: draft.showActivities,
              starArtistName: draft.starArtistName,
              bannerText: draft.bannerText,
              homeOutreach: draft.homeOutreach,
              homeAppealText: draft.homeAppealText,
            }),
          "План стадиона, билеты и шоу сохранены!"
        );
        if (res?.hub) {
          clubData.stadiumMatchday = res.hub;
          clubData.fanRating = res.hub.fanRating;
          onRefresh();
        }
      });
    } else {
      // AWAY MATCH VIEW: Payment Guarantee (10% in RPL), Buyout Block, Discounted Resale to Own Fans (RUB), Rally Away Sector
      const hostPrice = Number(selectedFx.plan?.homeTicketPriceRub || est.price);
      const buyoutPcts = [0, 25, 50, 75, 100];
      const canUseGuarantee = comp === "rpl" && selectedFx.plan?.homeQuotaChoicePct === 7;
      const discountRub = est.awayBoughtSeats > 0 ? Math.max(0, hostPrice - est.resalePrice) : 0;

      editorHost.innerHTML = `
        <div class="sa-grid-2">
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="sa-section">
              <div class="sa-sec-hdr">
                <span>🚌 Гостевой сектор, квота и выкуп билетов (₽)</span>
                <span class="tag sm" style="background:#eff6ff;color:#1d4ed8">Цена хозяев: ${saRub(hostPrice)}</span>
              </div>
              <div class="sa-rule-box" style="margin-top:0;margin-bottom:10px">
                <b>${saEsc(qr.ruleLabel || "Гостевая квота")}</b><br>
                <span>${saEsc(qr.ruleExplanation || "")}</span>
              </div>

              ${canUseGuarantee ? `
                <label class="sa-chk-card ${draft.awayPaymentGuarantee ? "on" : ""}" style="margin-bottom:10px">
                  <input type="checkbox" id="sa_away_guarantee" ${draft.awayPaymentGuarantee ? "checked" : ""} ${lockDisabled}>
                  <div>
                    <div style="font-weight:800;font-size:13px;color:#0d2f21">🛡️ Предоставить гарантии оплаты полного блока 10% (${saNum(Math.round(est.capacity * 0.10))} мест)</div>
                    <div class="small muted">Хозяева («${saEsc(selectedFx.homeName)}») сократили квоту до 7%. Подтвердив гарантию оплаты 100% запрашиваемых билетов, вы сохраните максимальную квоту 10% для наших болельщиков!</div>
                  </div>
                </label>
              ` : ""}

              <div style="margin-bottom:10px">
                <div class="small" style="font-weight:700;margin-bottom:5px">Сколько билетов выкупит клуб-гость для перепродажи своим болельщикам:</div>
                <div class="row" style="gap:6px;flex-wrap:wrap">
                  ${buyoutPcts.map((pct) => {
                    const disabledBtn = selectedFx.locked || (comp === "rpl" && draft.awayPaymentGuarantee && pct < 100);
                    return `<button type="button" class="sa-preset-btn ${Number(est.effBuyoutPct) === pct ? "on" : ""}" data-buyout-pct="${pct}" ${disabledBtn ? "disabled" : ""}>${pct}% сектора</button>`;
                  }).join("")}
                </div>
              </div>

              ${est.awayBoughtSeats > 0 ? `
                <div style="padding:10px 12px;border-radius:9px;background:#f0fdf4;border:1px solid #86efac">
                  <div class="row sp" style="margin-bottom:4px">
                    <label class="small" style="font-weight:700;color:#14532d">💸 Цена перепродажи своим болельщикам (₽):</label>
                    <b class="sa-num" style="color:#15803d">${saRub(draft.awayResalePriceRub)} ${discountRub > 0 ? `(дешевле на ${saRub(discountRub)}!)` : "(без скидки)"}</b>
                  </div>
                  <input id="sa_away_resale" type="range" min="0" max="${hostPrice}" step="50" value="${Math.min(hostPrice, Number(draft.awayResalePriceRub || 0))}" ${lockDisabled} style="width:100%;accent-color:#0d2f21">
                  <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
                    <button type="button" class="sa-preset-btn ${draft.awayResalePriceRub === 0 ? "on" : ""}" data-resale-rub="0" ${lockDisabled}>0 ₽ (бесплатный выезд!)</button>
                    <button type="button" class="sa-preset-btn ${draft.awayResalePriceRub === Math.round((hostPrice * 0.5) / 50) * 50 ? "on" : ""}" data-resale-rub="${Math.round((hostPrice * 0.5) / 50) * 50}" ${lockDisabled}>Полцены (${saRub(Math.round((hostPrice * 0.5) / 50) * 50)})</button>
                    <button type="button" class="sa-preset-btn ${draft.awayResalePriceRub === hostPrice ? "on" : ""}" data-resale-rub="${hostPrice}" ${lockDisabled}>По номиналу (${saRub(hostPrice)})</button>
                  </div>
                </div>
              ` : `<div class="small muted">Выберите долю выкупа выше, чтобы снизить цену билета для своих болельщиков.</div>`}
            </div>

            <div class="sa-section">
              <div class="sa-sec-hdr">
                <span>📣 Зазывать болельщиков на гостевой выезд</span>
                <span class="small muted sa-num">Затраты: <b>${saRub(est.awayOutCost)}</b></span>
              </div>
              <div class="sa-opt-grid">
                ${(hub.catalog?.outreach || []).map((it: any) => {
                  const on = draft.awayOutreach.includes(it.id);
                  return `
                    <label class="sa-chk-card ${on ? "on" : ""}">
                      <input type="checkbox" data-away-out="${saEsc(it.id)}" ${on ? "checked" : ""} ${lockDisabled}>
                      <div style="min-width:0;flex:1">
                        <div style="font-weight:700;font-size:13px">${it.icon} ${saEsc(it.shortTitle)}</div>
                        <div class="small muted" style="line-height:1.35;margin-top:2px">${saEsc(it.description)}</div>
                        <div class="small sa-num" style="margin-top:4px;font-weight:700;color:#15803d">
                          ${it.costRub > 0 ? saRub(it.costRub) : "Бесплатно"} · +${Math.round(it.awayBoostPct * 100)}% на выезде
                        </div>
                      </div>
                    </label>
                  `;
                }).join("")}
              </div>
              <div style="margin-top:9px">
                <label class="small" style="font-weight:700;display:block;margin-bottom:3px">Призыв к выездному сектору:</label>
                <input id="sa_away_appeal" value="${saEsc(draft.awayAppealText)}" placeholder="Например: «Едем в гости! Клуб оплачивает половину билета!»" maxlength="160" ${lockDisabled} style="width:100%">
              </div>
            </div>
          </div>

          <div class="sa-summary-box">
            <div class="sa-sec-hdr"><span>🚌 Итог выездной квоты</span></div>
            <div class="sa-stat-row"><span>Доступно мест гостям (${est.effAwayPct}%)</span><b class="sa-num">${saNum(est.awayQuotaSeats)} мест</b></div>
            <div class="sa-stat-row"><span>Прогноз гостевых болельщиков</span><b class="sa-num" style="color:#0d2f21">${saNum(est.estAwayFans)} чел.</b></div>
            <div class="sa-stat-row"><span>Клуб выкупает билетов</span><b class="sa-num">${saNum(est.awayBoughtSeats)} шт. (${saRub(est.awayBuyoutGrossRub)})</b></div>
            <div class="sa-stat-row"><span>Возврат от перепродажи фанатам</span><b class="sa-num" style="color:#15803d">+${saRub(est.awayResaleRecoupRub)}</b></div>
            <div class="sa-stat-row"><span>Акции и фан-автобусы</span><b class="sa-num" style="color:#b91c1c">−${saRub(est.awayOutCost)}</b></div>
            <div class="sa-stat-row" style="border-top:2px solid #cbd5e1;margin-top:4px;padding-top:8px">
              <b>Чистая дотация клуба</b>
              <b class="sa-num" style="color:${est.awayNetRub < 0 ? "#b91c1c" : "#15803d"}">${saRub(est.awayNetRub)} <span class="muted small">(${saEur(est.awayNetEur)})</span></b>
            </div>
            <div style="margin-top:12px">
              ${selectedFx.locked
                ? `<div class="tag" style="width:100%;justify-content:center;background:#fee2e2;color:#991b1b">🔒 ${saEsc(selectedFx.lockReason || "Правки закрыты")}</div>`
                : `<button type="button" class="btn" id="sa_save_away" style="width:100%;padding:10px 14px;font-weight:700">💾 Подтвердить выездную квоту и скидку</button>`}
            </div>
          </div>
        </div>
      `;

      editorHost.querySelector("#sa_away_guarantee")?.addEventListener("change", (ev: any) => {
        draft.awayPaymentGuarantee = !!ev.target.checked;
        if (draft.awayPaymentGuarantee) draft.awayBuyoutPct = 100;
        paintEditor();
      });
      editorHost.querySelectorAll("[data-buyout-pct]").forEach((btn) => {
        btn.addEventListener("click", () => {
          draft.awayBuyoutPct = Number((btn as HTMLElement).dataset.buyoutPct || 0);
          paintEditor();
        });
      });
      editorHost.querySelector("#sa_away_resale")?.addEventListener("input", (ev: any) => {
        draft.awayResalePriceRub = Number(ev.target.value || 0);
        paintEditor();
      });
      editorHost.querySelectorAll("[data-resale-rub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          draft.awayResalePriceRub = Number((btn as HTMLElement).dataset.resaleRub || 0);
          paintEditor();
        });
      });
      editorHost.querySelectorAll("[data-away-out]").forEach((el) => {
        el.addEventListener("change", (ev: any) => {
          const id = (el as HTMLElement).dataset.awayOut!;
          if (ev.target.checked) {
            if (!draft.awayOutreach.includes(id)) draft.awayOutreach.push(id);
          } else {
            draft.awayOutreach = draft.awayOutreach.filter((x: string) => x !== id);
          }
          paintEditor();
        });
      });
      editorHost.querySelector("#sa_away_appeal")?.addEventListener("input", (ev: any) => {
        draft.awayAppealText = ev.target.value;
      });
      editorHost.querySelector("#sa_save_away")?.addEventListener("click", async () => {
        const res = await act(
          () =>
            api("/club/stadium/away-tickets", {
              teamId: tid,
              fixtureId: selectedFx.fixtureId,
              awayPaymentGuarantee: draft.awayPaymentGuarantee,
              awayBuyoutPct: draft.awayPaymentGuarantee ? 100 : draft.awayBuyoutPct,
              awayResalePriceRub: draft.awayResalePriceRub,
              awayOutreach: draft.awayOutreach,
              awayAppealText: draft.awayAppealText,
            }),
          "Выкуп гостевых билетов и призыв болельщиков сохранены!"
        );
        if (res?.hub) {
          clubData.stadiumMatchday = res.hub;
          clubData.fanRating = res.hub.fanRating;
          onRefresh();
        }
      });
    }
  };

  container.innerHTML = `
    <div class="sa-wrap">
      <div class="sa-hero">
        <div style="flex:1;min-width:250px">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:.7px;color:#f0c419;font-weight:700">Стадион, билеты (₽) и работа с болельщиками</div>
          <h2 style="margin:4px 0 6px;color:#fff;font-size:20px">${saEsc(hub.teamName)} · Народный рейтинг клуба</h2>
          <div style="font-size:12.5px;color:#d6e8dc;line-height:1.45">
            Управляйте ценой билетов в рублях, квотой гостей (РПЛ 7% / 10% с гарантией, ФНЛ и Кубок — 10%), заказывайте предматчевые концерты звёзд и световые шоу, зазывайте фанатов и выкупайте гостевые блоки дешевле!
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <a href="#/peoples-rating" class="btn sm" style="background:#f0c419;color:#0d2f21;font-weight:800;text-decoration:none">🔥 Открыть Народный рейтинг лиг</a>
            ${motPendingCount > 0 ? `<span class="tag sm" style="background:rgba(245,158,11,0.22);color:#fde68a;border-color:#f59e0b">⭐ Матчей тура ждёт активности: ${motPendingCount}</span>` : ""}
          </div>
        </div>
        <div class="sa-hero-kpis">
          <div class="sa-kpi">
            <div class="sa-kpi-l">Народный рейтинг</div>
            <div class="sa-kpi-v" style="color:#f0c419">${fanRating.score}/100</div>
            <div class="small" style="color:#b8d4c3">${fanRating.rank ? `${fanRating.rank}-е место из ${fanRating.totalClubs}` : "—"}</div>
          </div>
          <div class="sa-kpi">
            <div class="sa-kpi-l">Ср. заполняемость</div>
            <div class="sa-kpi-v">${fanRating.stats?.avgFillPct || 0}%</div>
            <div class="small" style="color:#b8d4c3">Игр дома: ${fanRating.stats?.matchesHosted || 0}</div>
          </div>
          <div class="sa-kpi">
            <div class="sa-kpi-l">Шоу / Акций</div>
            <div class="sa-kpi-v">${(fanRating.stats?.showsHosted || 0)} / ${(fanRating.stats?.outreachActions || 0)}</div>
            <div class="small" style="color:#b8d4c3">Трибуны: ${pillars.attendance || 0} · Билеты: ${pillars.affordability || 0}</div>
          </div>
        </div>
      </div>

      ${upcoming.length ? `
        <div class="panel" style="padding:12px 14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">Выберите ближайший матч (дома или на выезде):</div>
          <div class="sa-fx-strip">
            ${upcoming.map((u) => `
              <button type="button" class="sa-fx-btn ${u.fixtureId === SELECTED_CLUB_FID ? "on" : ""}" data-select-fx="${saEsc(u.fixtureId)}">
                <div class="row sp" style="gap:6px;margin-bottom:3px">
                  <span class="tag sm" style="${u.role === "home" ? "background:#dcfce7;color:#166534" : "background:#eff6ff;color:#1d4ed8"}">${u.role === "home" ? "🏠 ДОМА" : "🚌 ВЫЕЗД"}</span>
                  ${u.isMatchOfTheTour ? `<span class="tag sm mot">⭐ МАТЧ ТУРА</span>` : `<span class="small muted">${saEsc(u.label)}</span>`}
                </div>
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${u.role === "home" ? `против ${saEsc(u.oppName)}` : `в гостях у ${saEsc(u.oppName)}`}
                </div>
                <div class="small muted sa-num" style="margin-top:2px">
                  ${fmtD ? fmtD(u.realDate) : saEsc(u.realDate)} · ${saRub(u.plan.homeTicketPriceRub)} · квота ${u.forecast?.quotaRule?.effectiveAwayQuotaPct || 10}%
                </div>
              </button>
            `).join("")}
          </div>
        </div>
        <div id="sa_editor_host"></div>
      ` : `<div class="panel"><div class="empty">Ближайших официальных матчей пока нет.</div></div>`}

      ${recentSettled.length ? `
        <div class="panel">
          <h3 style="margin:0 0 10px">📈 Посещаемость и сборы последних матчей</h3>
          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Матч</th>
                  <th>Счёт</th>
                  <th>Посещаемость</th>
                  <th>Гостей</th>
                  <th>Цена ₽</th>
                  <th class="l">Предматчевое шоу</th>
                </tr>
              </thead>
              <tbody>
                ${recentSettled.map((r) => {
                  const att = r.attendance || {};
                  return `
                    <tr>
                      <td class="l"><a href="#/match/${saEsc(r.fixtureId)}"><b>${saEsc(r.homeName)} — ${saEsc(r.awayName)}</b></a><div class="small muted">${saEsc(r.compName)}</div></td>
                      <td class="sa-num"><b>${saEsc(r.score)}</b></td>
                      <td class="sa-num"><b>${saNum(att.total)}</b> <span class="muted small">/ ${saNum(att.capacity)} (${att.pct || 0}%)</span></td>
                      <td class="sa-num"><b>${saNum(att.awayFans)}</b> <span class="muted small">(${att.awayQuotaPct || 10}%)</span></td>
                      <td class="sa-num">${saRub(att.ticketPriceRub)}</td>
                      <td class="l">${att.showHighlights ? saEsc(att.showHighlights) : `<span class="muted small">Без шоу-программы</span>`}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : ""}
    </div>
  `;

  container.querySelectorAll("[data-select-fx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SELECTED_CLUB_FID = (btn as HTMLElement).dataset.selectFx || "";
      renderClubStadiumTab(container, clubData, onRefresh, SELECTED_CLUB_FID);
    });
  });

  if (selectedFx && draft) paintEditor();
}

function renderMatchdaySummaryStrip(matchData: any): string {
  ensureStadiumActStyles();
  const f = matchData?.fixture;
  if (!f || f.intraSquad) return "";
  const att = matchData?.attendance || f?.attendance || null;
  const sp = matchData?.stadiumPlan || null;
  if (!att && !sp) return "";

  if (att && (att.total || att.totalAttendance)) {
    const total = att.total ?? att.totalAttendance;
    const pct = att.pct ?? att.fillPct ?? 0;
    return `
      <div class="sa-match-strip">
        <div class="sa-match-strip-top">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span style="font-weight:800;color:var(--deep)">👥 Посещаемость: <span class="sa-num">${saNum(total)} / ${saNum(att.capacity)}</span> (${pct}%)</span>
            <span>·</span>
            <span>🚌 Гостевых болельщиков: <b class="sa-num">${saNum(att.awayFans)}</b> <span class="muted small">(квота ${att.awayQuotaPct || 10}%)</span></span>
            <span>·</span>
            <span>🎟️ Билет: <b class="sa-num">${saRub(att.ticketPriceRub)}</b>${att.awayBuyoutPct > 0 && att.awayResalePriceRub < att.ticketPriceRub ? ` <span class="small" style="color:#15803d">(выездным фанатам по ${saRub(att.awayResalePriceRub)})</span>` : ""}</span>
          </div>
          ${att.recordBroken ? `<span class="tag sm" style="background:#fef08a;color:#713f12;border-color:#eab308;font-weight:800">🏆 Рекорд арены!</span>` : ""}
        </div>
        ${att.showHighlights ? `<div class="small" style="color:#0d2f21">🎭 <b>Шоу перед матчем:</b> ${saEsc(att.showHighlights)}</div>` : ""}
      </div>
    `;
  }

  // Upcoming / live preview
  return `
    <div class="sa-match-strip">
      <div class="sa-match-strip-top">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px">
          <span>🎟️ Билеты: <b class="sa-num">${saRub(sp.homeTicketPriceRub)}</b></span>
          <span>·</span>
          <span>🚌 Квота гостей: <b>${sp.effectiveAwayQuotaPct}%</b> (ожидается ~<b class="sa-num">${saNum(sp.awayFans)}</b> бол.)${sp.awayBuyoutPct > 0 && sp.awayResalePriceRub < sp.homeTicketPriceRub ? ` · <span style="color:#15803d">выкуп клуба по ${saRub(sp.awayResalePriceRub)}</span>` : ""}</span>
          <span>·</span>
          <span>👥 Прогноз трибун: <b class="sa-num">${saNum(sp.totalAttendance)} / ${saNum(sp.capacity)}</b> (${sp.fillPct}%)</span>
        </div>
        ${sp.isMatchOfTheTour ? `<span class="tag sm mot">⭐ Шоу-программа Матча тура</span>` : ""}
      </div>
      ${sp.showHighlights ? `<div class="small" style="color:#0d2f21">🎭 <b>Программа на арене:</b> ${saEsc(sp.showHighlights)}</div>` : ""}
      ${sp.homeAppealText || sp.awayAppealText ? `<div class="small muted">📣 ${sp.homeAppealText ? `Хозяева: «${saEsc(sp.homeAppealText)}»` : ""}${sp.homeAppealText && sp.awayAppealText ? " · " : ""}${sp.awayAppealText ? `Гости: «${saEsc(sp.awayAppealText)}»` : ""}</div>` : ""}
    </div>
  `;
}

async function renderPeoplesRatingPanel(container: HTMLElement) {
  ensureStadiumActStyles();
  const { api } = getAppBridge();
  container.innerHTML = `<div class="panel"><div class="empty">Загрузка Народного рейтинга клубов…</div></div>`;

  let data: any;
  try {
    data = await api("/stadium/peoples-rating");
  } catch (err: any) {
    container.innerHTML = `<div class="panel warn">Не удалось загрузить рейтинг: ${saEsc(err?.message || err)}</div>`;
    return;
  }

  const fullList: any[] = data?.leaderboard || [];
  const drawTable = () => {
    const q = PR_SEARCH_Q.trim().toLowerCase();
    const filtered = fullList.filter((r) => {
      if (PR_FILTER_COMP && r.comp !== PR_FILTER_COMP) return false;
      if (q && !String(r.teamName || "").toLowerCase().includes(q) && !String(r.stadiumName || "").toLowerCase().includes(q)) return false;
      return true;
    });

    const box = container.querySelector("#pr_table_host") as HTMLElement | null;
    if (!box) return;
    if (!filtered.length) {
      box.innerHTML = `<div class="panel"><div class="empty">Клубы по фильтру не найдены.</div></div>`;
      return;
    }

    box.innerHTML = `
      <div class="panel wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th class="l">Клуб</th>
              <th class="l">Лига / Стадион</th>
              <th>Народный рейтинг</th>
              <th>Заполняемость</th>
              <th>Гостевых фанов</th>
              <th>Шоу (★ / 🔥)</th>
              <th>Призывы / Субсидии</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((r, idx) => `
              <tr>
                <td class="pos sa-num">${idx + 1}</td>
                <td class="l">
                  <a href="#/team/${saEsc(r.teamId)}" class="t-cell" style="text-decoration:none;color:inherit">
                    ${r.logo ? `<img class="t-logo" src="${saEsc(r.logo)}" alt=""/>` : ""}
                    <b>${saEsc(r.teamName)}</b>
                  </a>
                </td>
                <td class="l">
                  <div class="small" style="font-weight:700">${saEsc(r.compName)}</div>
                  <div class="small muted">${saEsc(r.stadiumName || "—")}${r.stadiumCapacity ? ` (${saNum(r.stadiumCapacity)})` : ""}</div>
                </td>
                <td>
                  <div class="sa-nr-pill-track">
                    <b class="sa-num" style="font-size:15px;color:${r.score >= 75 ? "#15803d" : r.score >= 55 ? "#0d2f21" : "#64748b"}">${r.score}</b>
                    <span class="small muted">/100</span>
                  </div>
                  <div class="sa-bar-track"><div class="sa-bar-fill" style="width:${r.score}%"></div></div>
                </td>
                <td class="sa-num">
                  <b>${r.stats?.avgFillPct || 0}%</b>
                  <div class="small muted">${r.stats?.avgAttendance ? `ср. ${saNum(r.stats.avgAttendance)}` : "—"}</div>
                </td>
                <td class="sa-num">
                  <b>${saNum(r.stats?.totalAwayFansBrought || 0)}</b>
                  <div class="small muted">${r.stats?.matchesVisited ? `ср. ${saNum(r.stats.avgAwayFans)}` : "—"}</div>
                </td>
                <td class="sa-num">
                  <b>${r.stats?.showsHosted || 0}</b>
                  <div class="small muted">🎤 ${r.stats?.starsHosted || 0} · 🎆 ${r.stats?.lightsHosted || 0}</div>
                </td>
                <td class="sa-num">
                  <b>${r.stats?.outreachActions || 0} акций</b>
                  <div class="small muted">${r.stats?.awaySubsidiesCount ? `скидок выездам: ${r.stats.awaySubsidiesCount}` : "без дотаций"}</div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  };

  const comps = [
    ["", "Все лиги"],
    ["rpl", "РПЛ"],
    ["fnl", "ФНЛ"],
    ["2la_gold", "2Л-А Золото"],
    ["2la_silver", "2Л-А Серебро"],
    ["media", "Медиалига"],
  ];

  container.innerHTML = `
    <div class="sa-wrap">
      <div class="sa-hero">
        <div>
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:.7px;color:#f0c419;font-weight:700">Рейтинг работы с людьми и болельщиками</div>
          <h2 style="margin:4px 0 6px;color:#fff">🔥 Народный рейтинг клубов</h2>
          <div style="font-size:12.5px;color:#d6e8dc;max-width:680px;line-height:1.45">
            Оценка открытости и любви болельщиков: справедливые цены на билеты в рублях, субсидии и выкуп квот на выезды, концерты звёзд, плакаты, световые шоу и живые призывы на стадион.
          </div>
        </div>
        ${fullList[0] ? `
          <div class="sa-kpi" style="min-width:190px">
            <div class="sa-kpi-l">Лидер Народного рейтинга</div>
            <div class="sa-kpi-v" style="font-size:15px;color:#f0c419">🏆 ${saEsc(fullList[0].teamName)}</div>
            <div class="small" style="color:#d6e8dc">${fullList[0].score}/100 · ср. явка ${fullList[0].stats?.avgFillPct || 0}%</div>
          </div>
        ` : ""}
      </div>

      <div class="panel" style="padding:12px 14px">
        <div class="row sp" style="gap:10px;flex-wrap:wrap">
          <div class="row" style="gap:6px;flex-wrap:wrap">
            ${comps.map(([id, lbl]) => `<button type="button" class="btn sm ${PR_FILTER_COMP === id ? "" : "alt"}" data-pr-comp="${id}">${lbl}</button>`).join("")}
          </div>
          <input id="pr_search" value="${saEsc(PR_SEARCH_Q)}" placeholder="🔍 Поиск клуба или стадиона…" style="min-width:210px">
        </div>
      </div>

      <div id="pr_table_host"></div>
    </div>
  `;

  drawTable();
  container.querySelectorAll("[data-pr-comp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      PR_FILTER_COMP = (btn as HTMLElement).dataset.prComp || "";
      renderPeoplesRatingPanel(container);
    });
  });
  container.querySelector("#pr_search")?.addEventListener("input", (ev: any) => {
    PR_SEARCH_Q = ev.target.value;
    drawTable();
  });
}

async function renderPeoplesRatingPage(container: HTMLElement) {
  await renderPeoplesRatingPanel(container);
}

async function fetchTeamRatingBadge(teamId: string) {
  const { api } = getAppBridge();
  if (!api || !teamId) return null;
  try {
    const data = await api("/stadium/peoples-rating");
    const list: any[] = data?.leaderboard || [];
    const idx = list.findIndex((x) => x.teamId === teamId);
    if (idx < 0) return null;
    return { rank: idx + 1, total: list.length, ...list[idx] };
  } catch {
    return null;
  }
}

window.__RPL_STADIUM_ACT__ = {
  renderClubStadiumTab,
  renderMatchdaySummaryStrip,
  renderPeoplesRatingPage,
  renderPeoplesRatingPanel,
  fetchTeamRatingBadge,
};
