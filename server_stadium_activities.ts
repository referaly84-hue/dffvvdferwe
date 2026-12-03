import crypto from "crypto";
import type { Express, Request, Response } from "express";

export const RUB_PER_EUR = 105;

export type ShowActivityId =
  | "star_concert"
  | "banners_tifo"
  | "lights_pyro"
  | "fanzone_legends"
  | "free_scarves";

export type FanOutreachId =
  | "social_appeal"
  | "bring_friend"
  | "open_training"
  | "fan_buses";

export interface ShowActivityCatalogItem {
  id: ShowActivityId;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  baseCostRub: number;
  hypeBoost: number;
  ratingBoost: number;
  crowdMood: string;
}

export interface FanOutreachCatalogItem {
  id: FanOutreachId;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  baseCostRub: number;
  homeBoostPct: number;
  awayBoostPct: number;
  ratingBoost: number;
}

export const SHOW_ACTIVITY_CATALOG: ShowActivityCatalogItem[] = [
  {
    id: "star_concert",
    title: "Выступление звезды перед матчем",
    shortTitle: "Выступление звезды",
    icon: "🎤",
    description: "Концерт известного артиста или группы на арене перед стартовым свистком: сцена у поля, живой звук и разогрев трибун.",
    baseCostRub: 1_500_000,
    hypeBoost: 0.16,
    ratingBoost: 4.5,
    crowdMood: "праздничный предматчевый концерт хедлайнера",
  },
  {
    id: "banners_tifo",
    title: "Плакаты, баннеры и модульное тифо",
    shortTitle: "Плакаты и баннеры",
    icon: "🚩",
    description: "Оформление трибун растяжками, клубными плакатами и большим перформансом на выход команд.",
    baseCostRub: 320_000,
    hypeBoost: 0.08,
    ratingBoost: 2.5,
    crowdMood: "красочные плакаты и баннеры на фанатских секторах",
  },
  {
    id: "lights_pyro",
    title: "Световое шоу и огни на стадионе",
    shortTitle: "Свет и огни",
    icon: "🎆",
    description: "Гаснут прожекторы, горят огни и лазеры, огненные фонтаны у кромки поля перед выходом команд.",
    baseCostRub: 580_000,
    hypeBoost: 0.11,
    ratingBoost: 3.2,
    crowdMood: "яркие огни, лазеры и световое шоу перед стартовым свистком",
  },
  {
    id: "fanzone_legends",
    title: "Фан-зона и автографы легенд",
    shortTitle: "Фан-зона",
    icon: "⚽",
    description: "Большая площадь перед стадионом с конкурсами, фотозоной и встречей с ветеранами клуба.",
    baseCostRub: 240_000,
    hypeBoost: 0.07,
    ratingBoost: 2.4,
    crowdMood: "многолюдная фан-зона и праздничный гул ещё за час до игры",
  },
  {
    id: "free_scarves",
    title: "Раздача шарфов и флажков трибунам",
    shortTitle: "Шарфы и флажки",
    icon: "🧣",
    description: "Памятные шарфы и флажки в цветах клуба на сиденьях для создания сплошного визуального моря.",
    baseCostRub: 390_000,
    hypeBoost: 0.08,
    ratingBoost: 2.8,
    crowdMood: "сплошное море клубных шарфов и флажков на всех ярусах",
  },
];

export const FAN_OUTREACH_CATALOG: FanOutreachCatalogItem[] = [
  {
    id: "social_appeal",
    title: "Призыв капитана и тренера: «Все на трибуны!»",
    shortTitle: "Призыв к болельщикам",
    icon: "📣",
    description: "Публичное видеообращение игроков и штаба с приглашением поддержать команду живьём.",
    baseCostRub: 0,
    homeBoostPct: 0.06,
    awayBoostPct: 0.08,
    ratingBoost: 2.0,
  },
  {
    id: "bring_friend",
    title: "Акция «Приведи друга» и семейный сектор",
    shortTitle: "Приведи друга",
    icon: "👨‍👩‍👧",
    description: "Семейные и студенческие промо-приглашения для увеличения живой аудитории на трибунах.",
    baseCostRub: 90_000,
    homeBoostPct: 0.09,
    awayBoostPct: 0.04,
    ratingBoost: 2.6,
  },
  {
    id: "open_training",
    title: "Открытая тренировка и общение с людьми",
    shortTitle: "Открытая тренировка",
    icon: "🤝",
    description: "Прямой контакт футболистов с жителями города, селфи-зона и билеты прямо из рук игроков.",
    baseCostRub: 130_000,
    homeBoostPct: 0.07,
    awayBoostPct: 0.05,
    ratingBoost: 3.4,
  },
  {
    id: "fan_buses",
    title: "Бесплатные фан-автобусы / фан-экспресс",
    shortTitle: "Фан-автобусы",
    icon: "🚌",
    description: "Трансфер из районов города для домашних игр или организованные автобусы на гостевой выезд.",
    baseCostRub: 220_000,
    homeBoostPct: 0.08,
    awayBoostPct: 0.22,
    ratingBoost: 3.6,
  },
];

export const PRESET_ARTISTS: string[] = [
  "Симфонический рок-оркестр и хор",
  "Баста — разогрев перед матчем",
  "Звери — живой сет на бровке",
  "DJ-сет и барабанное шоу",
  "Группа «Кино» (трибьют) / классика стадиона",
  "Местная поп-рок группа",
];

export interface StadiumMatchPlanRecord {
  fixtureId: string;
  season: string;
  comp: string;
  homeTeamId: string;
  awayTeamId: string;
  // Home configuration
  homeTicketPriceRub: number;
  homeQuotaChoicePct: 7 | 10; // RPL can be reduced to 7 by home; FNL & Cup always 10
  showActivities: ShowActivityId[];
  starArtistName: string;
  bannerText: string;
  homeOutreach: FanOutreachId[];
  homeAppealText: string;
  homeUpdatedAt?: string | null;
  homeConfiguredByClub?: boolean;
  // Away configuration
  awayPaymentGuarantee: boolean; // In RPL unlocks full 10% even when home chose 7%
  awayBuyoutPct: number; // 0..100 (% of effective away quota bought out by away club)
  awayResalePriceRub: number; // Resale price to own away fans in RUB (0 .. homeTicketPriceRub)
  awayOutreach: FanOutreachId[];
  awayAppealText: string;
  awayUpdatedAt?: string | null;
  awayConfiguredByClub?: boolean;
  // League mandatory Match of the Tour enforcement flag
  autoActivatedMotShow?: boolean;
  rewardedKeys?: string[];
  settled?: boolean;
  settledAt?: string | null;
  settlement?: SettledAttendanceSummary | null;
}

export interface QuotaRuleResolution {
  ruleCode: "rpl_7_or_10_guarantee" | "mandatory_10" | "neutral_50" | "standard_10";
  ruleLabel: string;
  ruleExplanation: string;
  compCategory: "rpl" | "fnl" | "cup" | "other";
  homeQuotaOptions: Array<7 | 10>;
  homeRequestedAwayQuotaPct: number;
  awayPaymentGuarantee: boolean;
  effectiveAwayQuotaPct: number;
  effectiveHomeQuotaPct: number;
  awayQuotaLockedReason: string | null;
}

export interface MatchdayAttendanceForecast {
  capacity: number;
  homeQuotaSeats: number;
  awayQuotaSeats: number;
  homeFans: number;
  awayFans: number;
  totalAttendance: number;
  fillPct: number;
  homeTicketPriceRub: number;
  awayResalePriceRub: number;
  awayBuyoutPct: number;
  awayBoughtSeats: number;
  awayBoughtSoldSeats: number;
  awayDirectSoldSeats: number;
  homeGateRevenueRub: number;
  homeShowCostRub: number;
  homeOutreachCostRub: number;
  homeNetRub: number;
  homeNetEur: number;
  awayBuyoutGrossRub: number;
  awayResaleRecoupRub: number;
  awayOutreachCostRub: number;
  awayNetRub: number;
  awayNetEur: number;
  showCount: number;
  outreachCountHome: number;
  outreachCountAway: number;
  isMatchOfTheTour: boolean;
  motCompliant: boolean;
  motMissingCount: number;
  homeSupportScore: number; // 0..100
  awaySupportScore: number; // 0..100
  atmosphereLabel: string;
  priceFairnessLabel: string;
  quotaRule: QuotaRuleResolution;
}

export interface SettledAttendanceSummary extends MatchdayAttendanceForecast {
  showHighlights: string;
  showItems: Array<{ id: ShowActivityId; title: string; icon: string }>;
  homeAppealText: string;
  awayAppealText: string;
  starArtistName: string;
  bannerText: string;
  settledAt: string;
  recordBroken: boolean;
}

export interface ClubFanRatingRecord {
  teamId: string;
  fanPoints: number; // dynamic rating points 0..100 (and season cumulative stats)
  matchesHosted: number;
  matchesVisited: number;
  totalHomeAttendance: number;
  totalHomeCapacity: number;
  totalAwayFansBrought: number;
  showsHosted: number;
  starsHosted: number;
  lightsHosted: number;
  bannersHosted: number;
  motHosted: number;
  outreachActions: number;
  awaySubsidiesCount: number;
  awaySubsidyRubTotal: number;
  fairPriceSumRatio: number;
  recentLogs: Array<{
    at: string;
    label: string;
    delta: number;
    fixtureId?: string;
  }>;
  updatedAt: string;
}

export interface StadiumActivitiesServerContext {
  getDb: () => any;
  save: () => void;
  S: () => string;
  team: (id: string) => any;
  tn: (id: string) => string;
  teamLogo: (id: string) => string;
  fx: (id: string) => any;
  pubFx: (f: any, compact?: boolean) => any;
  isIntraSquad: (f: any) => boolean;
  isFinalMatch: (f: any) => boolean;
  realAt: (f: any) => Date;
  needClub: any;
  admin: any;
  fail: (res: Response, msg: string, status?: number) => void;
  uid: () => string;
  compName: (id: string) => string;
  isClubOwned: (id: string) => boolean;
  findStadiumForTeam: (t: any) => any;
  findStadiumById: (id: string) => any;
  resolveFixtureStadiumId: (f: any) => string | null;
  getMatchOfTheTourInfo: (f: any) => { isMatchOfTheTour: boolean; reason: string; manual: boolean | null };
  table: (comp: string, date?: string) => any[];
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function fmtNumRu(n: number): string {
  return Math.round(Number(n || 0)).toLocaleString("ru-RU");
}

export function fmtRub(n: number): string {
  const v = Math.round(Number(n || 0));
  return v < 0 ? `-${Math.abs(v).toLocaleString("ru-RU")} ₽` : `${v.toLocaleString("ru-RU")} ₽`;
}

export function rubToEur(rub: number): number {
  return Math.round(Number(rub || 0) / RUB_PER_EUR);
}

export function ensureStadiumActivitiesDb(db: any): void {
  if (!db) return;
  if (!db.stadiumMatchPlans || typeof db.stadiumMatchPlans !== "object" || Array.isArray(db.stadiumMatchPlans)) {
    db.stadiumMatchPlans = {};
  }
  if (!db.clubFanRatings || typeof db.clubFanRatings !== "object" || Array.isArray(db.clubFanRatings)) {
    db.clubFanRatings = {};
  }
  if (!Array.isArray(db.budgetHistory)) db.budgetHistory = [];
  if (!Array.isArray(db.clubNotifications)) db.clubNotifications = [];
}

function seededRandFromStr(seed: string): number {
  const h = crypto.createHash("sha256").update(seed).digest();
  const num = h.readUInt32BE(0);
  return num / 4294967296;
}

export function getCompScaleFactor(comp?: string, homeComp?: string): number {
  const c = String(comp || homeComp || "rpl").toLowerCase();
  if (c === "rpl" || c === "supercup") return 1.0;
  if (c === "cup") return 0.72;
  if (c === "fnl") return 0.44;
  if (c === "2la_gold" || c === "2la_silver") return 0.25;
  return 0.16;
}

export function getDefaultTicketPriceRub(comp?: string, homeComp?: string): number {
  const c = String(comp || homeComp || "rpl").toLowerCase();
  if (c === "supercup") return 1600;
  if (c === "rpl") return 1100;
  if (c === "cup") return 800;
  if (c === "fnl") return 450;
  if (c === "2la_gold" || c === "2la_silver") return 300;
  if (c === "media" || c === "media_div2") return 500;
  return 250;
}

export function getActivityCostRub(item: ShowActivityCatalogItem | FanOutreachCatalogItem, comp?: string, homeComp?: string): number {
  if (!item.baseCostRub) return 0;
  const scale = getCompScaleFactor(comp, homeComp);
  return Math.round((item.baseCostRub * scale) / 1000) * 1000;
}

export function getFixtureEditLockInfo(ctx: StadiumActivitiesServerContext, f: any, nowMs = Date.now()) {
  if (!f || (f.status && f.status !== "scheduled")) {
    return { locked: true, reason: "Матч уже начался или завершён" };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(f.realDate || "").trim())) {
    return { locked: false, reason: "" };
  }
  const kickoffAt = ctx.realAt(f).getTime();
  const lockAt = kickoffAt - 10 * 60 * 1000;
  if (nowMs >= lockAt) {
    return { locked: true, reason: "До начала матча осталось менее 10 минут — правки билетов и шоу закрыты" };
  }
  return { locked: false, reason: "" };
}

export function resolveFixtureQuotaRule(
  ctx: StadiumActivitiesServerContext,
  f: any,
  plan?: Partial<StadiumMatchPlanRecord> | null
): QuotaRuleResolution {
  const isNeutral = !!(f?.neutralField || ctx.isFinalMatch(f));
  const comp = String(f?.comp || "rpl").toLowerCase();
  const awayPaymentGuarantee = !!plan?.awayPaymentGuarantee;

  if (isNeutral) {
    return {
      ruleCode: "neutral_50",
      ruleLabel: "Нейтральное поле / Финал: квота 50% на 50%",
      ruleExplanation: "На нейтральной арене сектора болельщиков делятся поровну между обеими командами.",
      compCategory: comp === "cup" ? "cup" : comp === "fnl" ? "fnl" : comp === "rpl" ? "rpl" : "other",
      homeQuotaOptions: [10],
      homeRequestedAwayQuotaPct: 50,
      awayPaymentGuarantee,
      effectiveAwayQuotaPct: 50,
      effectiveHomeQuotaPct: 50,
      awayQuotaLockedReason: "Финал / нейтральный стадион",
    };
  }

  if (comp === "fnl" || comp === "cup") {
    const label =
      comp === "fnl"
        ? "ФНЛ: обязательная квота для гостей — 10%"
        : "Кубок России: обязательная квота для гостей — 10%";
    return {
      ruleCode: "mandatory_10",
      ruleLabel: label,
      ruleExplanation:
        "В первенстве ФНЛ и Кубке России регламент фиксирует квоту для болельщиков гостевой команды ровно в 10% вместимости арены.",
      compCategory: comp as "fnl" | "cup",
      homeQuotaOptions: [10],
      homeRequestedAwayQuotaPct: 10,
      awayPaymentGuarantee,
      effectiveAwayQuotaPct: 10,
      effectiveHomeQuotaPct: 90,
      awayQuotaLockedReason: comp === "fnl" ? "Регламент ФНЛ (10%)" : "Регламент Кубка России (10%)",
    };
  }

  if (comp === "rpl") {
    const reqPct: 7 | 10 = Number(plan?.homeQuotaChoicePct) === 10 ? 10 : 7;
    const effAway = awayPaymentGuarantee ? 10 : reqPct;
    const effHome = 100 - effAway;
    return {
      ruleCode: "rpl_7_or_10_guarantee",
      ruleLabel:
        awayPaymentGuarantee && reqPct === 7
          ? "РПЛ: квота увеличена до 10% по гарантиям оплаты гостей"
          : `РПЛ: гостевая квота ${effAway}% (по решению клубов с 2019 г. — 7%, или 10% при гарантии оплаты)`,
      ruleExplanation:
        "В 2019 году клубы РПЛ проголосовали за сокращение гостевой квоты с 10% до 7%. При этом максимальная квота в 10% сохраняется, если клуб-гость предоставит гарантии оплаты запрошенного блока билетов.",
      compCategory: "rpl",
      homeQuotaOptions: [7, 10],
      homeRequestedAwayQuotaPct: reqPct,
      awayPaymentGuarantee,
      effectiveAwayQuotaPct: effAway,
      effectiveHomeQuotaPct: effHome,
      awayQuotaLockedReason: awayPaymentGuarantee ? "Активирована гарантия оплаты гостей (10%)" : null,
    };
  }

  const reqPct: 7 | 10 = Number(plan?.homeQuotaChoicePct) === 7 ? 7 : 10;
  return {
    ruleCode: "standard_10",
    ruleLabel: `Квота гостей ${reqPct}%`,
    ruleExplanation: "Стандартное распределение домашней и гостевой трибуны (10% или 7% по решению хозяев).",
    compCategory: "other",
    homeQuotaOptions: [7, 10],
    homeRequestedAwayQuotaPct: reqPct,
    awayPaymentGuarantee,
    effectiveAwayQuotaPct: awayPaymentGuarantee ? 10 : reqPct,
    effectiveHomeQuotaPct: awayPaymentGuarantee ? 90 : 100 - reqPct,
    awayQuotaLockedReason: null,
  };
}

export function resolveFixtureCapacity(ctx: StadiumActivitiesServerContext, f: any): number {
  const stId = ctx.resolveFixtureStadiumId(f);
  const stRec = stId ? ctx.findStadiumById(stId) : null;
  if (stRec?.capacity && Number(stRec.capacity) > 0) return Math.round(Number(stRec.capacity));
  const ht = f?.home ? ctx.team(f.home) : null;
  const hSt = ht ? ctx.findStadiumForTeam(ht) : null;
  if (hSt?.capacity && Number(hSt.capacity) > 0) return Math.round(Number(hSt.capacity));
  const c = String(f?.comp || ht?.comp || "rpl").toLowerCase();
  if (c === "rpl" || c === "supercup") return 22000;
  if (c === "fnl" || c === "cup") return 11000;
  return 4500;
}

export function ensureClubFanRating(ctx: StadiumActivitiesServerContext, teamId: string): ClubFanRatingRecord {
  const db = ctx.getDb();
  ensureStadiumActivitiesDb(db);
  let rec: ClubFanRatingRecord = db.clubFanRatings[teamId];
  const tObj = ctx.team(teamId);
  const comp = String(tObj?.comp || "rpl").toLowerCase();
  const baseStart =
    comp === "rpl" ? 56 : comp === "fnl" ? 51 : comp === "media" ? 54 : 48;

  if (!rec || typeof rec !== "object") {
    rec = {
      teamId,
      fanPoints: baseStart,
      matchesHosted: 0,
      matchesVisited: 0,
      totalHomeAttendance: 0,
      totalHomeCapacity: 0,
      totalAwayFansBrought: 0,
      showsHosted: 0,
      starsHosted: 0,
      lightsHosted: 0,
      bannersHosted: 0,
      motHosted: 0,
      outreachActions: 0,
      awaySubsidiesCount: 0,
      awaySubsidyRubTotal: 0,
      fairPriceSumRatio: 0,
      recentLogs: [],
      updatedAt: new Date().toISOString(),
    };
    db.clubFanRatings[teamId] = rec;
  }
  if (!Array.isArray(rec.recentLogs)) rec.recentLogs = [];
  if (!Number.isFinite(Number(rec.fanPoints))) rec.fanPoints = baseStart;
  return rec;
}

function appendRatingLog(rec: ClubFanRatingRecord, label: string, delta: number, fixtureId?: string) {
  rec.fanPoints = +clamp(Number(rec.fanPoints || 50) + delta, 10, 100).toFixed(1);
  rec.recentLogs.unshift({
    at: new Date().toISOString(),
    label,
    delta: +delta.toFixed(1),
    fixtureId,
  });
  if (rec.recentLogs.length > 25) rec.recentLogs.length = 25;
  rec.updatedAt = new Date().toISOString();
}

export function getOrBuildDefaultPlan(
  ctx: StadiumActivitiesServerContext,
  f: any,
  opts?: { persist?: boolean; autoEnforceMot?: boolean }
): StadiumMatchPlanRecord {
  const db = ctx.getDb();
  ensureStadiumActivitiesDb(db);
  const existing: StadiumMatchPlanRecord | undefined = db.stadiumMatchPlans[f.id];
  const comp = String(f.comp || "rpl").toLowerCase();
  const hTeam = ctx.team(f.home);
  const aTeam = ctx.team(f.away);
  const hComp = String(hTeam?.comp || comp).toLowerCase();
  const defPrice = getDefaultTicketPriceRub(comp, hComp);

  let plan: StadiumMatchPlanRecord = existing
    ? {
        ...existing,
        showActivities: Array.isArray(existing.showActivities) ? existing.showActivities.slice() : [],
        homeOutreach: Array.isArray(existing.homeOutreach) ? existing.homeOutreach.slice() : [],
        awayOutreach: Array.isArray(existing.awayOutreach) ? existing.awayOutreach.slice() : [],
      }
    : {
        fixtureId: f.id,
        season: String(f.season || ctx.S()),
        comp,
        homeTeamId: f.home,
        awayTeamId: f.away,
        homeTicketPriceRub: defPrice,
        homeQuotaChoicePct: comp === "fnl" || comp === "cup" ? 10 : 7,
        showActivities: [],
        starArtistName: "",
        bannerText: "",
        homeOutreach: [],
        homeAppealText: "",
        homeConfiguredByClub: false,
        awayPaymentGuarantee: false,
        awayBuyoutPct: 0,
        awayResalePriceRub: defPrice,
        awayOutreach: [],
        awayAppealText: "",
        awayConfiguredByClub: false,
        autoActivatedMotShow: false,
        settled: false,
      };

  // For AI-managed (unowned) clubs, populate smart realistic pre-match stadium behavior before simulation/preview
  const hOwned = ctx.isClubOwned(f.home);
  const aOwned = ctx.isClubOwned(f.away);
  const motInfo = ctx.getMatchOfTheTourInfo(f);
  const dbRef = db;
  const isDerby = !!dbRef.derbies?.find(
    (d: any) => (d.a === f.home && d.b === f.away) || (d.a === f.away && d.b === f.home)
  );

  if (!plan.homeConfiguredByClub && !hOwned && !plan.settled) {
    const r = seededRandFromStr(`ai_home:${f.id}:${f.home}`);
    if (motInfo.isMatchOfTheTour || isDerby || ctx.isFinalMatch(f)) {
      if (!plan.showActivities.includes("banners_tifo")) plan.showActivities.push("banners_tifo");
      if (!plan.showActivities.includes("lights_pyro")) plan.showActivities.push("lights_pyro");
      if ((motInfo.isMatchOfTheTour || ctx.isFinalMatch(f)) && !plan.showActivities.includes("star_concert")) {
        plan.showActivities.push("star_concert");
        if (!plan.starArtistName) {
          plan.starArtistName = PRESET_ARTISTS[Math.floor(r * PRESET_ARTISTS.length)] || PRESET_ARTISTS[0];
        }
      }
      if (!plan.homeOutreach.includes("social_appeal")) plan.homeOutreach.push("social_appeal");
    } else if (r > 0.55) {
      if (!plan.showActivities.includes("banners_tifo")) plan.showActivities.push("banners_tifo");
      if (r > 0.78 && !plan.showActivities.includes("lights_pyro")) plan.showActivities.push("lights_pyro");
      if (!plan.homeOutreach.includes("social_appeal")) plan.homeOutreach.push("social_appeal");
    }
    if (!existing) {
      const priceFactor = r < 0.35 ? 0.9 : r > 0.75 ? 1.15 : 1.0;
      plan.homeTicketPriceRub = Math.max(150, Math.round((defPrice * priceFactor) / 50) * 50);
      plan.awayResalePriceRub = plan.homeTicketPriceRub;
    }
  }

  if (!plan.awayConfiguredByClub && !aOwned && !plan.settled && (isDerby || motInfo.isMatchOfTheTour || ctx.isFinalMatch(f))) {
    const rAway = seededRandFromStr(`ai_away:${f.id}:${f.away}`);
    if (rAway > 0.4 && plan.awayBuyoutPct === 0) {
      plan.awayBuyoutPct = 100;
      plan.awayPaymentGuarantee = comp === "rpl" && plan.homeQuotaChoicePct === 7;
      plan.awayResalePriceRub = Math.round((plan.homeTicketPriceRub * 0.5) / 50) * 50;
      if (!plan.awayOutreach.includes("fan_buses")) plan.awayOutreach.push("fan_buses");
    }
  }

  // Mandatory "Матч тура" activities rule!
  // If Match of the Tour is about to run/settle and home club has < 2 activities, auto-launch the league Match-of-the-Tour package
  if (opts?.autoEnforceMot && motInfo.isMatchOfTheTour) {
    const currentActCount = plan.showActivities.length + (plan.homeOutreach.length > 0 ? 1 : 0);
    if (plan.showActivities.length < 2 || currentActCount < 2) {
      if (!plan.showActivities.includes("banners_tifo")) plan.showActivities.push("banners_tifo");
      if (!plan.showActivities.includes("lights_pyro")) plan.showActivities.push("lights_pyro");
      if ((comp === "rpl" || comp === "cup" || comp === "supercup") && !plan.showActivities.includes("star_concert")) {
        plan.showActivities.push("star_concert");
        if (!plan.starArtistName) {
          const rMot = seededRandFromStr(`mot_artist:${f.id}`);
          plan.starArtistName = PRESET_ARTISTS[Math.floor(rMot * PRESET_ARTISTS.length)] || PRESET_ARTISTS[0];
        }
      }
      if (!plan.homeOutreach.includes("social_appeal")) {
        plan.homeOutreach.push("social_appeal");
      }
      plan.autoActivatedMotShow = true;
    }
  }

  // Clamp resale price <= homeTicketPriceRub
  plan.homeTicketPriceRub = clamp(Math.round(Number(plan.homeTicketPriceRub || defPrice)), 50, 15000);
  if (plan.awayBuyoutPct > 0) {
    plan.awayResalePriceRub = clamp(Math.round(Number(plan.awayResalePriceRub ?? plan.homeTicketPriceRub)), 0, plan.homeTicketPriceRub);
  } else {
    plan.awayResalePriceRub = plan.homeTicketPriceRub;
  }

  if (opts?.persist) {
    db.stadiumMatchPlans[f.id] = plan;
  }
  return plan;
}

export function previewMatchdayAttendance(
  ctx: StadiumActivitiesServerContext,
  f: any,
  planInput?: StadiumMatchPlanRecord | null
): MatchdayAttendanceForecast {
  const db = ctx.getDb();
  const plan = planInput || getOrBuildDefaultPlan(ctx, f);
  const comp = String(f?.comp || "rpl").toLowerCase();
  const hTeam = ctx.team(f.home);
  const aTeam = ctx.team(f.away);
  const hComp = String(hTeam?.comp || comp).toLowerCase();
  const aComp = String(aTeam?.comp || comp).toLowerCase();

  const capacity = resolveFixtureCapacity(ctx, f);
  const quotaRule = resolveFixtureQuotaRule(ctx, f, plan);
  const motInfo = ctx.getMatchOfTheTourInfo(f);
  const isNeutral = !!(f?.neutralField || ctx.isFinalMatch(f));
  const dv = db.derbies?.find(
    (d: any) => (d.a === f.home && d.b === f.away) || (d.a === f.away && d.b === f.home)
  );
  const isDerby = !!(dv && !dv.principled);
  const isRivalry = !!(dv && dv.principled);

  const awayQuotaSeats = isNeutral
    ? Math.floor(capacity * 0.5)
    : Math.max(40, Math.round(capacity * (quotaRule.effectiveAwayQuotaPct / 100)));
  const homeQuotaSeats = Math.max(100, capacity - awayQuotaSeats);

  // League fair anchor price
  const fairAnchor = getDefaultTicketPriceRub(comp, hComp);
  const price = Math.max(50, Math.round(Number(plan.homeTicketPriceRub || fairAnchor)));
  const priceRatio = price / Math.max(100, fairAnchor);

  let priceFairnessLabel = "Рыночная цена";
  let priceDemandMod = 0;
  if (priceRatio <= 0.65) {
    priceFairnessLabel = "Очень доступная цена";
    priceDemandMod = 0.14;
  } else if (priceRatio <= 0.9) {
    priceFairnessLabel = "Дружелюбная цена";
    priceDemandMod = 0.08;
  } else if (priceRatio <= 1.2) {
    priceFairnessLabel = "Стандартная цена";
    priceDemandMod = 0;
  } else if (priceRatio <= 1.65) {
    priceFairnessLabel = "Повышенная цена";
    priceDemandMod = -0.10;
  } else {
    priceFairnessLabel = "Завышенная цена";
    priceDemandMod = -0.22;
  }

  // Standings & fan rating influence
  let standingsHPos = 8;
  let standingsAPos = 8;
  try {
    const rowsH = comp === "rpl" || comp === "fnl" ? ctx.table(comp, f.date) : ctx.table(hComp, f.date);
    const rH = rowsH.find((x: any) => x.id === f.home);
    const rA = rowsH.find((x: any) => x.id === f.away);
    if (rH?.pos) standingsHPos = rH.pos;
    if (rA?.pos) standingsAPos = rA.pos;
  } catch {}

  const hFanRec = ensureClubFanRating(ctx, f.home);
  const aFanRec = ensureClubFanRating(ctx, f.away);

  let baseFill =
    comp === "rpl"
      ? 0.58
      : comp === "supercup"
        ? 0.84
        : comp === "cup"
          ? 0.55
          : comp === "fnl"
            ? 0.46
            : comp === "media" || comp === "media_div2"
              ? 0.60
              : 0.40;

  if (ctx.isFinalMatch(f)) baseFill += 0.25;
  if (motInfo.isMatchOfTheTour) baseFill += 0.21;
  if (isDerby) baseFill += 0.18;
  else if (isRivalry) baseFill += 0.11;
  if (standingsHPos <= 4) baseFill += 0.08;
  if (standingsAPos <= 3) baseFill += 0.06;
  baseFill += (Number(hFanRec.fanPoints || 50) - 50) * 0.003;

  // Weather adjustment
  const wCond = String(f?.weatherDetails?.condition || "").toLowerCase();
  const wTemp = Number(f?.weatherDetails?.tempC);
  const stRec = ctx.resolveFixtureStadiumId(f) ? ctx.findStadiumById(ctx.resolveFixtureStadiumId(f)!) : null;
  const hasRoof = String(stRec?.roof || "").toLowerCase().includes("полн") || String(stRec?.roof || "").toLowerCase().includes("выдвиж");
  if (!hasRoof) {
    if (wCond === "snow" || wCond === "storm") baseFill -= 0.09;
    else if (wCond === "rain") baseFill -= 0.05;
    if (Number.isFinite(wTemp) && wTemp <= -8) baseFill -= 0.07;
  }

  // Show activities boost
  let homeShowHype = 0;
  let homeShowCostRub = 0;
  for (const actId of plan.showActivities || []) {
    const item = SHOW_ACTIVITY_CATALOG.find((x) => x.id === actId);
    if (!item) continue;
    homeShowHype += item.hypeBoost;
    homeShowCostRub += getActivityCostRub(item, comp, hComp);
  }

  // Home outreach boost
  let homeOutreachBoost = 0;
  let homeOutreachCostRub = 0;
  for (const oId of plan.homeOutreach || []) {
    const item = FAN_OUTREACH_CATALOG.find((x) => x.id === oId);
    if (!item) continue;
    homeOutreachBoost += item.homeBoostPct;
    homeOutreachCostRub += getActivityCostRub(item, comp, hComp);
  }
  if ((plan.homeAppealText || "").trim().length >= 6) homeOutreachBoost += 0.025;

  const jitterHome = (seededRandFromStr(`fill:${f.id}:h`) - 0.5) * 0.06;
  const homeFillRate = clamp(baseFill + priceDemandMod + homeShowHype + homeOutreachBoost + jitterHome, 0.16, 0.995);
  const homeFans = clamp(Math.round(homeQuotaSeats * homeFillRate), Math.min(120, homeQuotaSeats), homeQuotaSeats);

  // Away fan attendance calculation
  const awayBuyoutPct = quotaRule.ruleCode === "rpl_7_or_10_guarantee" && plan.awayPaymentGuarantee
    ? 100
    : clamp(Math.round(Number(plan.awayBuyoutPct || 0)), 0, 100);
  const awayBoughtSeats = Math.round(awayQuotaSeats * (awayBuyoutPct / 100));
  const awayResale = awayBoughtSeats > 0 ? clamp(Math.round(Number(plan.awayResalePriceRub ?? price)), 0, price) : price;
  const discountRatio = awayBoughtSeats > 0 && price > 0 ? clamp((price - awayResale) / price, 0, 1) : 0;

  let awayBaseFill =
    comp === "rpl"
      ? 0.42
      : comp === "supercup" || ctx.isFinalMatch(f)
        ? 0.85
        : comp === "cup"
          ? 0.46
          : comp === "fnl"
            ? 0.34
            : 0.28;

  if (motInfo.isMatchOfTheTour) awayBaseFill += 0.22;
  if (isDerby) awayBaseFill += 0.26;
  else if (isRivalry) awayBaseFill += 0.16;
  awayBaseFill += (Number(aFanRec.fanPoints || 50) - 50) * 0.003;

  // Buyout & cheap resale impact on away turnout
  const buyoutPull = (awayBuyoutPct / 100) * 0.22;
  const subsidyPull = discountRatio * 0.36; // Making away tickets much cheaper fills the away sector!

  let awayOutreachBoost = 0;
  let awayOutreachCostRub = 0;
  for (const oId of plan.awayOutreach || []) {
    const item = FAN_OUTREACH_CATALOG.find((x) => x.id === oId);
    if (!item) continue;
    awayOutreachBoost += item.awayBoostPct;
    awayOutreachCostRub += getActivityCostRub(item, comp, aComp);
  }
  if ((plan.awayAppealText || "").trim().length >= 6) awayOutreachBoost += 0.03;

  const jitterAway = (seededRandFromStr(`fill:${f.id}:a`) - 0.5) * 0.06;
  const directPricePenalty = awayBuyoutPct < 100 && priceRatio > 1.35 ? -0.10 : 0;
  const awayFillRate = clamp(awayBaseFill + buyoutPull + subsidyPull + awayOutreachBoost + directPricePenalty + jitterAway, 0.08, 1.0);
  const awayFans = clamp(Math.round(awayQuotaSeats * awayFillRate), Math.min(25, awayQuotaSeats), awayQuotaSeats);

  // Box-office financial mechanics in RUB:
  // Host gets full ticket price for all home fans + guaranteed/bought away seats + any direct non-bought away fans
  const awayBoughtSoldSeats = Math.min(awayFans, awayBoughtSeats);
  const awayDirectSoldSeats = Math.max(0, awayFans - awayBoughtSeats);
  const homeGateRevenueRub =
    homeFans * price +
    awayBoughtSeats * price +
    awayDirectSoldSeats * price;

  const homeNetRub = homeGateRevenueRub - homeShowCostRub - homeOutreachCostRub;
  const awayBuyoutGrossRub = awayBoughtSeats * price;
  const awayResaleRecoupRub = awayBoughtSoldSeats * awayResale;
  const awayNetRub = awayResaleRecoupRub - awayBuyoutGrossRub - awayOutreachCostRub;

  const totalAttendance = homeFans + awayFans;
  const fillPct = capacity > 0 ? Math.min(100, Math.round((totalAttendance / capacity) * 100)) : 0;

  // Crowd support scores (for match commentary + 10% external context simulation effect)
  const homeSupportScore = clamp(
    Math.round(homeFillRate * 65 + (plan.showActivities?.length || 0) * 7 + (plan.homeOutreach?.length || 0) * 4 + (motInfo.isMatchOfTheTour ? 8 : 0)),
    15,
    100
  );
  const awaySupportScore = clamp(
    Math.round(awayFillRate * 62 + (quotaRule.effectiveAwayQuotaPct >= 10 ? 10 : 0) + discountRatio * 14 + (plan.awayOutreach?.length || 0) * 6),
    10,
    100
  );

  let atmosphereLabel = "Спокойная рабочая обстановка";
  if (fillPct >= 90 || (homeSupportScore >= 82 && (plan.showActivities?.length || 0) >= 2)) {
    atmosphereLabel = "Огненный аншлаг и мощнейшее предматчевое шоу!";
  } else if (fillPct >= 72 || homeSupportScore >= 68) {
    atmosphereLabel = "Громкая поддержка трибун и высокий градус";
  } else if (fillPct >= 50) {
    atmosphereLabel = "Хорошая футбольная атмосфера";
  } else {
    atmosphereLabel = "Сдержанная явка — слышны подсказки тренеров";
  }

  const activeShowCount = (plan.showActivities || []).length;
  const motCompliant = !motInfo.isMatchOfTheTour || (activeShowCount >= 2 || (activeShowCount >= 1 && (plan.homeOutreach?.length || 0) >= 1));
  const motMissingCount = motInfo.isMatchOfTheTour ? Math.max(0, 2 - activeShowCount) : 0;

  return {
    capacity,
    homeQuotaSeats,
    awayQuotaSeats,
    homeFans,
    awayFans,
    totalAttendance,
    fillPct,
    homeTicketPriceRub: price,
    awayResalePriceRub: awayResale,
    awayBuyoutPct,
    awayBoughtSeats,
    awayBoughtSoldSeats,
    awayDirectSoldSeats,
    homeGateRevenueRub,
    homeShowCostRub,
    homeOutreachCostRub,
    homeNetRub,
    homeNetEur: rubToEur(homeNetRub),
    awayBuyoutGrossRub,
    awayResaleRecoupRub,
    awayOutreachCostRub,
    awayNetRub,
    awayNetEur: rubToEur(awayNetRub),
    showCount: activeShowCount,
    outreachCountHome: (plan.homeOutreach || []).length,
    outreachCountAway: (plan.awayOutreach || []).length,
    isMatchOfTheTour: motInfo.isMatchOfTheTour,
    motCompliant,
    motMissingCount,
    homeSupportScore,
    awaySupportScore,
    atmosphereLabel,
    priceFairnessLabel,
    quotaRule,
  };
}

export function buildStadiumMatchImpact(ctx: StadiumActivitiesServerContext, f: any) {
  if (!f || ctx.isIntraSquad(f)) return null;
  const plan = getOrBuildDefaultPlan(ctx, f, { persist: true, autoEnforceMot: true });
  const forecast = previewMatchdayAttendance(ctx, f, plan);
  const showItems = (plan.showActivities || [])
    .map((id) => SHOW_ACTIVITY_CATALOG.find((x) => x.id === id))
    .filter(Boolean) as ShowActivityCatalogItem[];

  const showParts: string[] = [];
  for (const item of showItems) {
    if (item.id === "star_concert") {
      const art = (plan.starArtistName || "").trim() || "приглашённый хэдлайнер";
      showParts.push(`выступление звезды перед матчем (${art})`);
    } else if (item.id === "banners_tifo") {
      const bt = (plan.bannerText || "").trim();
      showParts.push(bt ? `баннеры и плакаты на трибунах («${bt}»)` : "большие баннеры, плакаты и перформанс на трибунах");
    } else if (item.id === "lights_pyro") {
      showParts.push("горят огни, лазерное и световое шоу перед стартовым свистком");
    } else {
      showParts.push(item.shortTitle.toLowerCase());
    }
  }

  // External crowd impact stays strictly inside the 10% external conditions slice (around +-0.04..+0.07)
  const crowdHomeEdgeDelta = ctx.isFinalMatch(f) || f.neutralField
    ? 0
    : +clamp(((forecast.homeSupportScore - 55) / 45) * 0.06, -0.03, 0.07).toFixed(3);
  const awayCrowdMitigation = ctx.isFinalMatch(f) || f.neutralField
    ? 0
    : +clamp(((forecast.awaySupportScore - 40) / 60) * 0.045, 0, 0.05).toFixed(3);

  const stId = ctx.resolveFixtureStadiumId(f);
  const stRec = stId ? ctx.findStadiumById(stId) : null;
  const arenaName = stRec?.name || f.stadium || ctx.team(f.home)?.stadium || "Стадион";

  return {
    arenaName,
    capacity: forecast.capacity,
    totalAttendance: forecast.totalAttendance,
    fillPct: forecast.fillPct,
    homeFans: forecast.homeFans,
    awayFans: forecast.awayFans,
    homeSupportScore: forecast.homeSupportScore,
    awaySupportScore: forecast.awaySupportScore,
    crowdHomeEdgeDelta,
    awayCrowdMitigation,
    atmosphereLabel: forecast.atmosphereLabel,
    homeTicketPriceRub: forecast.homeTicketPriceRub,
    awayResalePriceRub: forecast.awayResalePriceRub,
    awayBuyoutPct: forecast.awayBuyoutPct,
    effectiveAwayQuotaPct: forecast.quotaRule.effectiveAwayQuotaPct,
    quotaLabel: forecast.quotaRule.ruleLabel,
    showHighlights: showParts.join("; "),
    showItems: showItems.map((x) => ({ id: x.id, title: x.shortTitle, icon: x.icon })),
    starArtistName: (plan.starArtistName || "").trim(),
    bannerText: (plan.bannerText || "").trim(),
    homeAppealText: (plan.homeAppealText || "").trim(),
    awayAppealText: (plan.awayAppealText || "").trim(),
    isMatchOfTheTour: forecast.isMatchOfTheTour,
    autoActivatedMotShow: !!plan.autoActivatedMotShow,
  };
}

export function settleMatchdayStadium(
  ctx: StadiumActivitiesServerContext,
  f: any,
  m?: any
): SettledAttendanceSummary | null {
  if (!f || ctx.isIntraSquad(f) || f.tech) return null;
  const db = ctx.getDb();
  ensureStadiumActivitiesDb(db);
  const existingPlan: StadiumMatchPlanRecord | undefined = db.stadiumMatchPlans[f.id];
  if (existingPlan?.settled && existingPlan.settlement) {
    if (!f.attendance) f.attendance = existingPlan.settlement;
    return existingPlan.settlement;
  }

  const plan = getOrBuildDefaultPlan(ctx, f, { persist: true, autoEnforceMot: true });
  const forecast = previewMatchdayAttendance(ctx, f, plan);
  const showItems = (plan.showActivities || [])
    .map((id) => SHOW_ACTIVITY_CATALOG.find((x) => x.id === id))
    .filter(Boolean) as ShowActivityCatalogItem[];

  const showParts: string[] = [];
  for (const item of showItems) {
    if (item.id === "star_concert") {
      showParts.push((plan.starArtistName || "").trim() ? `🎤 ${plan.starArtistName.trim()}` : "🎤 Выступление звезды");
    } else if (item.id === "lights_pyro") {
      showParts.push("🎆 Огни и световое шоу");
    } else if (item.id === "banners_tifo") {
      showParts.push((plan.bannerText || "").trim() ? `🚩 Плакаты «${plan.bannerText.trim()}»` : "🚩 Плакаты и баннеры");
    } else {
      showParts.push(`${item.icon} ${item.shortTitle}`);
    }
  }
  const showHighlights = showParts.join(" · ");

  // Update stadium attendance record if broken
  let recordBroken = false;
  const stId = ctx.resolveFixtureStadiumId(f);
  const stRec = stId ? ctx.findStadiumById(stId) : null;
  if (stRec && forecast.totalAttendance > Number(stRec.recordAttendance || 0)) {
    stRec.recordAttendance = forecast.totalAttendance;
    recordBroken = true;
  }

  const settledAt = new Date().toISOString();
  const settlement: SettledAttendanceSummary = {
    ...forecast,
    showHighlights,
    showItems: showItems.map((x) => ({ id: x.id, title: x.shortTitle, icon: x.icon })),
    homeAppealText: (plan.homeAppealText || "").trim(),
    awayAppealText: (plan.awayAppealText || "").trim(),
    starArtistName: (plan.starArtistName || "").trim(),
    bannerText: (plan.bannerText || "").trim(),
    settledAt,
    recordBroken,
  };

  plan.settled = true;
  plan.settledAt = settledAt;
  plan.settlement = settlement;
  db.stadiumMatchPlans[f.id] = plan;

  f.attendance = {
    total: settlement.totalAttendance,
    capacity: settlement.capacity,
    pct: settlement.fillPct,
    homeFans: settlement.homeFans,
    awayFans: settlement.awayFans,
    ticketPriceRub: settlement.homeTicketPriceRub,
    awayResalePriceRub: settlement.awayResalePriceRub,
    awayQuotaPct: settlement.quotaRule.effectiveAwayQuotaPct,
    awayBuyoutPct: settlement.awayBuyoutPct,
    showHighlights: settlement.showHighlights,
    showItems: settlement.showItems,
    atmosphereLabel: settlement.atmosphereLabel,
    isMatchOfTheTour: settlement.isMatchOfTheTour,
    recordBroken,
  };
  if (m && typeof m === "object") {
    m.attendance = f.attendance;
  }

  // Settle club budgets (EUR conversion at 105 RUB = 1 EUR)
  const hTeam = ctx.team(f.home);
  const aTeam = ctx.team(f.away);
  const hName = ctx.tn(f.home);
  const aName = ctx.tn(f.away);

  if (hTeam) {
    const oldH = Math.round(Number(hTeam.budget || 0));
    const deltaH = settlement.homeNetEur;
    const newH = oldH + deltaH;
    hTeam.budget = newH;
    const matchDateStr = String(f.realDate || f.date || settledAt.slice(0, 10));
    db.budgetHistory.push({
      id: ctx.uid(),
      teamId: hTeam.id,
      type: "stadium_matchday",
      typeLabel: "Билеты и шоу на стадионе",
      amount: deltaH,
      oldBudget: oldH,
      newBudget: newH,
      description: `Матч ${hName} — ${aName}: ${fmtNumRu(settlement.totalAttendance)} зрит. (${settlement.fillPct}%), выручка ${fmtRub(settlement.homeGateRevenueRub)}${settlement.homeShowCostRub + settlement.homeOutreachCostRub > 0 ? `, шоу/акции −${fmtRub(settlement.homeShowCostRub + settlement.homeOutreachCostRub)}` : ""}`,
      date: matchDateStr,
      timestamp: settledAt,
      season: String(f.season || ctx.S()),
    });
  }

  if (aTeam && (settlement.awayBoughtSeats > 0 || settlement.awayOutreachCostRub > 0)) {
    const oldA = Math.round(Number(aTeam.budget || 0));
    const deltaA = settlement.awayNetEur;
    const newA = oldA + deltaA;
    aTeam.budget = newA;
    const matchDateStr = String(f.realDate || f.date || settledAt.slice(0, 10));
    db.budgetHistory.push({
      id: ctx.uid(),
      teamId: aTeam.id,
      type: "stadium_away_tickets",
      typeLabel: "Выкуп гостевых билетов",
      amount: deltaA,
      oldBudget: oldA,
      newBudget: newA,
      description: `Выезд ${hName} — ${aName}: гостевых бол. ${fmtNumRu(settlement.awayFans)}, выкуп ${fmtNumRu(settlement.awayBoughtSeats)} билетов (${fmtRub(settlement.awayBuyoutGrossRub)}), продажа фанатам по ${fmtRub(settlement.awayResalePriceRub)}`,
      date: matchDateStr,
      timestamp: settledAt,
      season: String(f.season || ctx.S()),
    });
  }

  // Update "Народный рейтинг" for both clubs
  if (hTeam) {
    const hRec = ensureClubFanRating(ctx, hTeam.id);
    hRec.matchesHosted += 1;
    hRec.totalHomeAttendance += settlement.totalAttendance;
    hRec.totalHomeCapacity += settlement.capacity;
    if (showItems.length > 0) hRec.showsHosted += 1;
    if (plan.showActivities.includes("star_concert")) hRec.starsHosted += 1;
    if (plan.showActivities.includes("lights_pyro")) hRec.lightsHosted += 1;
    if (plan.showActivities.includes("banners_tifo")) hRec.bannersHosted += 1;
    if (settlement.isMatchOfTheTour) hRec.motHosted += 1;
    hRec.outreachActions += (plan.homeOutreach || []).length;
    const anchor = getDefaultTicketPriceRub(String(f.comp || "rpl"), hTeam.comp);
    hRec.fairPriceSumRatio += anchor > 0 ? clamp(anchor / Math.max(100, settlement.homeTicketPriceRub), 0.4, 2.0) : 1;

    let deltaPts = 0;
    if (settlement.fillPct >= 85) deltaPts += 2.6;
    else if (settlement.fillPct >= 65) deltaPts += 1.4;
    else if (settlement.fillPct < 35) deltaPts -= 0.8;
    deltaPts += showItems.reduce((s, it) => s + it.ratingBoost * 0.45, 0);
    deltaPts += (plan.homeOutreach || []).length * 0.8;
    if (settlement.homeTicketPriceRub <= anchor * 0.9) deltaPts += 1.5;
    else if (settlement.homeTicketPriceRub >= anchor * 1.65) deltaPts -= 1.2;
    if (Number(f.hg ?? 0) > Number(f.ag ?? 0) && settlement.fillPct >= 70) deltaPts += 0.9;
    appendRatingLog(
      hRec,
      `Домашний матч с «${aName}» (${fmtNumRu(settlement.totalAttendance)} зрит., ${settlement.fillPct}%)`,
      deltaPts,
      f.id
    );
  }

  if (aTeam) {
    const aRec = ensureClubFanRating(ctx, aTeam.id);
    aRec.matchesVisited += 1;
    aRec.totalAwayFansBrought += settlement.awayFans;
    aRec.outreachActions += (plan.awayOutreach || []).length;
    const discountPerTicket = Math.max(0, settlement.homeTicketPriceRub - settlement.awayResalePriceRub);
    if (settlement.awayBoughtSeats > 0 && discountPerTicket > 0) {
      aRec.awaySubsidiesCount += 1;
      aRec.awaySubsidyRubTotal += discountPerTicket * settlement.awayBoughtSoldSeats;
    }

    let deltaAwayPts = settlement.awayFans >= Math.max(200, Math.round(settlement.awayQuotaSeats * 0.75)) ? 1.8 : 0.6;
    if (settlement.quotaRule.awayPaymentGuarantee) deltaAwayPts += 1.5;
    if (settlement.awayBoughtSeats > 0 && discountPerTicket > 0) {
      deltaAwayPts += clamp((discountPerTicket / Math.max(100, settlement.homeTicketPriceRub)) * 3.2, 0.5, 3.2);
    }
    deltaAwayPts += (plan.awayOutreach || []).length * 0.9;
    appendRatingLog(
      aRec,
      `Выезд к «${hName}» (${fmtNumRu(settlement.awayFans)} гостей${discountPerTicket > 0 ? `, скидка ${fmtRub(discountPerTicket)}` : ""})`,
      deltaAwayPts,
      f.id
    );
  }

  return settlement;
}

export function getClubFanRatingSummary(ctx: StadiumActivitiesServerContext, teamId: string) {
  const board = getPeoplesRatingLeaderboard(ctx);
  const idx = board.findIndex((x: any) => x.teamId === teamId);
  const row = idx >= 0 ? board[idx] : null;
  const rec = ensureClubFanRating(ctx, teamId);
  return {
    rank: idx >= 0 ? idx + 1 : null,
    totalClubs: board.length,
    score: row?.score ?? Math.round(rec.fanPoints),
    pillars: row?.pillars || {
      attendance: 15,
      affordability: 14,
      shows: 10,
      outreach: 10,
    },
    stats: row?.stats || rec,
    recentLogs: (rec.recentLogs || []).slice(0, 8),
  };
}

export function getPeoplesRatingLeaderboard(ctx: StadiumActivitiesServerContext) {
  const db = ctx.getDb();
  ensureStadiumActivitiesDb(db);
  const compMap = new Map<string, string>((db.comps || []).map((c: any) => [c.id, c.name]));

  const rows = (db.teams || [])
    .filter((t: any) => t && t.id && t.comp !== "national" && t.comp !== "national_u21" && t.comp !== "europe")
    .map((t: any) => {
      const rec = ensureClubFanRating(ctx, t.id);
      const avgFill = rec.totalHomeCapacity > 0
        ? Math.round((rec.totalHomeAttendance / rec.totalHomeCapacity) * 100)
        : 0;
      const avgAtt = rec.matchesHosted > 0
        ? Math.round(rec.totalHomeAttendance / rec.matchesHosted)
        : 0;
      const avgAway = rec.matchesVisited > 0
        ? Math.round(rec.totalAwayFansBrought / rec.matchesVisited)
        : 0;

      // Decompose 4 readable pillars summing cleanly alongside overall Peoples Score
      const attendanceScore = Math.min(30, Math.round((avgFill > 0 ? avgFill * 0.28 : (rec.fanPoints * 0.25)) + Math.min(6, rec.matchesHosted)));
      const affordabilityScore = Math.min(
        25,
        Math.round(
          (rec.matchesHosted > 0 ? clamp((rec.fairPriceSumRatio / rec.matchesHosted) * 12, 4, 16) : 11) +
            Math.min(9, rec.awaySubsidiesCount * 3)
        )
      );
      const showsScore = Math.min(
        25,
        Math.round(
          Math.min(12, rec.showsHosted * 3) +
            Math.min(6, rec.starsHosted * 3) +
            Math.min(4, rec.lightsHosted * 2) +
            Math.min(3, rec.bannersHosted * 1.5)
        )
      );
      const outreachScore = Math.min(20, Math.round(Math.min(14, rec.outreachActions * 2.5) + Math.min(6, rec.motHosted * 3)));

      const combinedScore = clamp(Math.round(rec.fanPoints * 0.65 + (attendanceScore + affordabilityScore + showsScore + outreachScore) * 0.35), 10, 100);
      const st = ctx.findStadiumForTeam(t);

      return {
        teamId: t.id,
        teamName: t.name,
        logo: ctx.teamLogo(t.id),
        comp: t.comp,
        compName: compMap.get(t.comp) || t.comp || "",
        stadiumName: st?.name || t.stadium || "",
        stadiumCapacity: Number(st?.capacity || 0),
        hasOwner: ctx.isClubOwned(t.id),
        score: combinedScore,
        fanPoints: +Number(rec.fanPoints || 50).toFixed(1),
        pillars: {
          attendance: attendanceScore,
          affordability: affordabilityScore,
          shows: showsScore,
          outreach: outreachScore,
        },
        stats: {
          matchesHosted: rec.matchesHosted,
          matchesVisited: rec.matchesVisited,
          avgFillPct: avgFill,
          avgAttendance: avgAtt,
          totalHomeAttendance: rec.totalHomeAttendance,
          totalAwayFansBrought: rec.totalAwayFansBrought,
          avgAwayFans: avgAway,
          showsHosted: rec.showsHosted,
          starsHosted: rec.starsHosted,
          lightsHosted: rec.lightsHosted,
          bannersHosted: rec.bannersHosted,
          outreachActions: rec.outreachActions,
          awaySubsidiesCount: rec.awaySubsidiesCount,
          awaySubsidyRubTotal: rec.awaySubsidyRubTotal,
        },
        recentLogs: (rec.recentLogs || []).slice(0, 5),
      };
    });

  rows.sort((a: any, b: any) => b.score - a.score || b.fanPoints - a.fanPoints || b.stats.totalHomeAttendance - a.stats.totalHomeAttendance || a.teamName.localeCompare(b.teamName, "ru"));
  return rows;
}

export function getClubMatchdayHub(ctx: StadiumActivitiesServerContext, teamId: string) {
  const db = ctx.getDb();
  ensureStadiumActivitiesDb(db);
  const curSeason = ctx.S();
  const teamObj = ctx.team(teamId);
  if (!teamObj) return null;

  const upcoming = (db.fixtures || [])
    .filter(
      (f: any) =>
        f &&
        f.status === "scheduled" &&
        !ctx.isIntraSquad(f) &&
        (f.home === teamId || f.away === teamId) &&
        (!f.season || f.season === curSeason)
    )
    .sort((a: any, b: any) => ctx.realAt(a).getTime() - ctx.realAt(b).getTime())
    .slice(0, 14)
    .map((f: any) => {
      const role: "home" | "away" = f.home === teamId ? "home" : "away";
      const plan = getOrBuildDefaultPlan(ctx, f, { persist: true });
      const forecast = previewMatchdayAttendance(ctx, f, plan);
      const lock = getFixtureEditLockInfo(ctx, f);
      const mot = ctx.getMatchOfTheTourInfo(f);
      const stId = ctx.resolveFixtureStadiumId(f);
      const stRec = stId ? ctx.findStadiumById(stId) : null;
      const oppId = role === "home" ? f.away : f.home;
      return {
        fixtureId: f.id,
        role,
        comp: f.comp,
        compName: ctx.compName(f.comp),
        label: f.label || `${f.round || ""}-й тур`,
        gameDate: f.gameDate || f.date,
        realDate: f.realDate || f.date,
        realTime: f.realTime || f.time || "",
        homeTeamId: f.home,
        awayTeamId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        homeLogo: ctx.teamLogo(f.home),
        awayLogo: ctx.teamLogo(f.away),
        oppId,
        oppName: ctx.tn(oppId),
        oppLogo: ctx.teamLogo(oppId),
        stadiumName: stRec?.name || f.stadium || ctx.team(f.home)?.stadium || "Стадион",
        stadiumId: stId,
        isMatchOfTheTour: mot.isMatchOfTheTour,
        matchOfTheTourReason: mot.reason,
        locked: lock.locked,
        lockReason: lock.reason,
        plan,
        forecast,
      };
    });

  const recentSettled = (db.fixtures || [])
    .filter(
      (f: any) =>
        f &&
        f.status === "done" &&
        !ctx.isIntraSquad(f) &&
        (f.home === teamId || f.away === teamId) &&
        f.attendance
    )
    .sort((a: any, b: any) => ctx.realAt(b).getTime() - ctx.realAt(a).getTime())
    .slice(0, 8)
    .map((f: any) => ({
      fixtureId: f.id,
      compName: ctx.compName(f.comp),
      homeName: ctx.tn(f.home),
      awayName: ctx.tn(f.away),
      score: `${f.hg ?? 0}:${f.ag ?? 0}`,
      date: f.realDate || f.date,
      isHome: f.home === teamId,
      attendance: f.attendance,
    }));

  const motNeedActionCount = upcoming.filter(
    (x: any) => x.role === "home" && x.isMatchOfTheTour && !x.forecast.motCompliant && !x.locked
  ).length;

  const hScaleComp = String(teamObj.comp || "rpl").toLowerCase();
  const showCatalog = SHOW_ACTIVITY_CATALOG.map((it) => ({
    ...it,
    costRub: getActivityCostRub(it, hScaleComp, hScaleComp),
  }));
  const outreachCatalog = FAN_OUTREACH_CATALOG.map((it) => ({
    ...it,
    costRub: getActivityCostRub(it, hScaleComp, hScaleComp),
  }));

  return {
    teamId,
    teamName: teamObj.name,
    teamComp: teamObj.comp,
    budgetEur: Math.round(Number(teamObj.budget || 0)),
    rubPerEur: RUB_PER_EUR,
    fanRating: getClubFanRatingSummary(ctx, teamId),
    upcoming,
    recentSettled,
    motNeedActionCount,
    catalog: {
      shows: showCatalog,
      outreach: outreachCatalog,
      presetArtists: PRESET_ARTISTS,
      defaultTicketPriceRub: getDefaultTicketPriceRub(hScaleComp, hScaleComp),
    },
  };
}

export function registerStadiumActivitiesRoutes(app: Express, ctx: StadiumActivitiesServerContext) {
  // Public People's Rating Leaderboard ("Народный рейтинг")
  app.get("/api/stadium/peoples-rating", (req: Request, res: Response) => {
    try {
      const comp = String(req.query.comp || "").trim().toLowerCase();
      let list = getPeoplesRatingLeaderboard(ctx);
      if (comp) {
        list = list.filter((x: any) => String(x.comp || "").toLowerCase() === comp);
      }
      res.json({
        leaderboard: list,
        rubPerEur: RUB_PER_EUR,
        updatedAt: new Date().toISOString(),
      });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка загрузки народного рейтинга", 500);
    }
  });

  // Public Matchday Tickets/Show/Attendance snapshot for Match page
  app.get("/api/stadium/activities/fixture/:id", (req: Request, res: Response) => {
    try {
      const f = ctx.fx(String(req.params.id || ""));
      if (!f) return ctx.fail(res, "Матч не найден", 404);
      const impact = buildStadiumMatchImpact(ctx, f);
      res.json({
        fixtureId: f.id,
        status: f.status,
        attendance: f.attendance || null,
        preview: impact,
      });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка загрузки активности стадиона", 500);
    }
  });

  // Club Matchday Hub
  app.get("/api/club/matchday-hub", ctx.needClub, (req: any, res: Response) => {
    try {
      const hub = getClubMatchdayHub(ctx, req.tid);
      if (!hub) return ctx.fail(res, "Клуб не найден", 404);
      res.json(hub);
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка загрузки стадионов и билетов", 500);
    }
  });

  // Home Club updates Ticket Price (RUB), Quota (7% vs 10% in RPL), Pre-Match Show & Fan Outreach
  app.post("/api/club/stadium/plan", ctx.needClub, (req: any, res: Response) => {
    try {
      const b = req.body || {};
      const f = ctx.fx(String(b.fixtureId || ""));
      if (!f) return ctx.fail(res, "Матч не найден", 404);
      if (ctx.isIntraSquad(f)) return ctx.fail(res, "Недоступно для внутрикомандного спарринга", 400);
      if (f.home !== req.tid) return ctx.fail(res, "Только клуб-хозяин может настраивать домашние билеты и шоу", 403);

      const lock = getFixtureEditLockInfo(ctx, f);
      if (lock.locked && req.me?.role !== "admin") {
        return ctx.fail(res, lock.reason, 400);
      }

      const db = ctx.getDb();
      ensureStadiumActivitiesDb(db);
      const plan = getOrBuildDefaultPlan(ctx, f, { persist: true });

      if (b.homeTicketPriceRub !== undefined) {
        const p = Math.round(Number(b.homeTicketPriceRub));
        if (!Number.isFinite(p) || p < 50 || p > 15000) {
          return ctx.fail(res, "Укажите цену билета от 50 ₽ до 15 000 ₽", 400);
        }
        plan.homeTicketPriceRub = p;
        // Clamp away resale price so it never exceeds host price
        if (plan.awayResalePriceRub > p) plan.awayResalePriceRub = p;
      }

      const comp = String(f.comp || "rpl").toLowerCase();
      if (comp === "fnl" || comp === "cup") {
        plan.homeQuotaChoicePct = 10;
      } else if (b.homeQuotaChoicePct !== undefined) {
        plan.homeQuotaChoicePct = Number(b.homeQuotaChoicePct) === 10 ? 10 : 7;
      }

      if (Array.isArray(b.showActivities)) {
        const validSet = new Set<string>(SHOW_ACTIVITY_CATALOG.map((x) => x.id));
        plan.showActivities = [...new Set(b.showActivities.map(String).filter((x: string) => validSet.has(x)))] as ShowActivityId[];
      }
      if (b.starArtistName !== undefined) {
        plan.starArtistName = String(b.starArtistName || "").trim().slice(0, 90);
      }
      if (b.bannerText !== undefined) {
        plan.bannerText = String(b.bannerText || "").trim().slice(0, 110);
      }
      if (Array.isArray(b.homeOutreach)) {
        const validOut = new Set<string>(FAN_OUTREACH_CATALOG.map((x) => x.id));
        plan.homeOutreach = [...new Set(b.homeOutreach.map(String).filter((x: string) => validOut.has(x)))] as FanOutreachId[];
      }
      if (b.homeAppealText !== undefined) {
        plan.homeAppealText = String(b.homeAppealText || "").trim().slice(0, 160);
      }

      // Check budget can reasonably cover show costs
      const preview = previewMatchdayAttendance(ctx, f, plan);
      const tObj = ctx.team(req.tid);
      const showCostEur = rubToEur(preview.homeShowCostRub + preview.homeOutreachCostRub);
      const budgetEur = Math.round(Number(tObj?.budget || 0));
      if (showCostEur > Math.max(0, budgetEur) + 50_000) {
        return ctx.fail(
          res,
          `Недостаточно бюджета клуба для выбранного шоу (требуется ≈ €${fmtNumRu(showCostEur)}, доступно €${fmtNumRu(budgetEur)})`,
          400
        );
      }

      plan.homeConfiguredByClub = true;
      plan.homeUpdatedAt = new Date().toISOString();
      plan.autoActivatedMotShow = false;
      if (!Array.isArray(plan.rewardedKeys)) plan.rewardedKeys = [];

      const fanRec = ensureClubFanRating(ctx, req.tid);
      let instantDelta = 0;
      let newOutreachAdded = 0;
      for (const oId of plan.homeOutreach) {
        const rk = `h_out:${oId}`;
        if (!plan.rewardedKeys.includes(rk)) {
          plan.rewardedKeys.push(rk);
          instantDelta += 0.6;
          newOutreachAdded += 1;
        }
      }
      for (const sId of plan.showActivities) {
        const rk = `h_show:${sId}`;
        if (!plan.rewardedKeys.includes(rk)) {
          plan.rewardedKeys.push(rk);
          instantDelta += 0.5;
        }
      }
      if (instantDelta > 0) {
        fanRec.outreachActions += newOutreachAdded;
        appendRatingLog(
          fanRec,
          `План дня матча против «${ctx.tn(f.away)}» (активности/призыв болельщиков)`,
          instantDelta,
          f.id
        );
      }
      db.stadiumMatchPlans[f.id] = plan;

      ctx.save();
      res.json({
        ok: 1,
        plan,
        forecast: preview,
        hub: getClubMatchdayHub(ctx, req.tid),
      });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка сохранения плана матча", 500);
    }
  });

  // Away Club buys out away tickets, grants payment guarantees (for 10% quota in RPL), sets cheaper fan resale (RUB), rallies away fans
  app.post("/api/club/stadium/away-tickets", ctx.needClub, (req: any, res: Response) => {
    try {
      const b = req.body || {};
      const f = ctx.fx(String(b.fixtureId || ""));
      if (!f) return ctx.fail(res, "Матч не найден", 404);
      if (ctx.isIntraSquad(f)) return ctx.fail(res, "Недоступно для внутрикомандного спарринга", 400);
      if (f.away !== req.tid) return ctx.fail(res, "Выкупать гостевую квоту может только команда-гость", 403);

      const lock = getFixtureEditLockInfo(ctx, f);
      if (lock.locked && req.me?.role !== "admin") {
        return ctx.fail(res, lock.reason, 400);
      }

      const db = ctx.getDb();
      ensureStadiumActivitiesDb(db);
      const plan = getOrBuildDefaultPlan(ctx, f, { persist: true });
      const prevDiscount = Math.max(0, plan.homeTicketPriceRub - plan.awayResalePriceRub);
      const prevGuarantee = !!plan.awayPaymentGuarantee;
      const prevOut = (plan.awayOutreach || []).length;

      const comp = String(f.comp || "rpl").toLowerCase();
      if (b.awayPaymentGuarantee !== undefined) {
        plan.awayPaymentGuarantee = !!b.awayPaymentGuarantee;
      }
      if (b.awayBuyoutPct !== undefined) {
        plan.awayBuyoutPct = clamp(Math.round(Number(b.awayBuyoutPct || 0)), 0, 100);
      }
      if (comp === "rpl" && plan.awayPaymentGuarantee) {
        plan.awayBuyoutPct = 100;
      }
      if (b.awayResalePriceRub !== undefined) {
        const rp = Math.round(Number(b.awayResalePriceRub));
        if (!Number.isFinite(rp) || rp < 0 || rp > plan.homeTicketPriceRub) {
          return ctx.fail(
            res,
            `Цена перепродажи своим болельщикам должна быть от 0 ₽ до цены хозяев (${fmtRub(plan.homeTicketPriceRub)})`,
            400
          );
        }
        plan.awayResalePriceRub = rp;
      }
      if (Array.isArray(b.awayOutreach)) {
        const validOut = new Set<string>(FAN_OUTREACH_CATALOG.map((x) => x.id));
        plan.awayOutreach = [...new Set(b.awayOutreach.map(String).filter((x: string) => validOut.has(x)))] as FanOutreachId[];
      }
      if (b.awayAppealText !== undefined) {
        plan.awayAppealText = String(b.awayAppealText || "").trim().slice(0, 160);
      }

      const preview = previewMatchdayAttendance(ctx, f, plan);
      const aObj = ctx.team(req.tid);
      const maxOutlayEur = rubToEur(preview.awayBuyoutGrossRub + preview.awayOutreachCostRub);
      const budgetEur = Math.round(Number(aObj?.budget || 0));
      if (maxOutlayEur > Math.max(0, budgetEur) + 50_000) {
        return ctx.fail(
          res,
          `Недостаточно бюджета для гарантий/выкупа билетов (требуется до €${fmtNumRu(maxOutlayEur)}, доступно €${fmtNumRu(budgetEur)})`,
          400
        );
      }

      plan.awayConfiguredByClub = true;
      plan.awayUpdatedAt = new Date().toISOString();
      if (!Array.isArray(plan.rewardedKeys)) plan.rewardedKeys = [];

      const fanRec = ensureClubFanRating(ctx, req.tid);
      const newDiscount = plan.awayBuyoutPct > 0 ? Math.max(0, plan.homeTicketPriceRub - plan.awayResalePriceRub) : 0;
      let instantDelta = 0;
      let addedOut = 0;
      if (plan.awayPaymentGuarantee && !plan.rewardedKeys.includes("a_guarantee")) {
        plan.rewardedKeys.push("a_guarantee");
        instantDelta += 0.8;
      }
      if (newDiscount > 0 && !plan.rewardedKeys.includes("a_discount")) {
        plan.rewardedKeys.push("a_discount");
        instantDelta += 0.7;
      }
      for (const oId of plan.awayOutreach) {
        const rk = `a_out:${oId}`;
        if (!plan.rewardedKeys.includes(rk)) {
          plan.rewardedKeys.push(rk);
          instantDelta += 0.5;
          addedOut += 1;
        }
      }
      if (instantDelta > 0) {
        fanRec.outreachActions += addedOut;
        appendRatingLog(
          fanRec,
          `Поддержка выезда к «${ctx.tn(f.home)}» (${plan.awayPaymentGuarantee ? "гарантии 10% + " : ""}${newDiscount > 0 ? `скидка фанатам ${fmtRub(newDiscount)}` : "призыв сектора"})`,
          instantDelta,
          f.id
        );
      }
      db.stadiumMatchPlans[f.id] = plan;

      ctx.save();
      res.json({
        ok: 1,
        plan,
        forecast: preview,
        hub: getClubMatchdayHub(ctx, req.tid),
      });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка оформления гостевых билетов", 500);
    }
  });
}
