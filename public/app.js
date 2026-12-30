function icon(paths, extraClass = "") {
  return `<svg class="icon ${extraClass}" viewBox="0 0 24 24">${paths}</svg>`;
}
const ICONS = {
  plus: icon('<path d="M5 12h14M12 5v14"/>'),
  minus: icon('<path d="M5 12h14"/>'),
  info: icon('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
  cog: icon(
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  ),
  x: icon('<path d="M18 6 6 18M6 6l12 12"/>'),
  flame: icon(
    '<path d="M8.5 14.5a2.5 2.5 0 0 0 5 0c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7.5 7.5 0 1 1-15 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 1 2.5Z"/>',
  ),
  watch: icon(
    '<rect x="9" y="1" width="6" height="4" rx="1"/><rect x="9" y="19" width="6" height="4" rx="1"/><circle cx="12" cy="12" r="7"/><path d="M12 9v3l2 2"/>',
  ),
  activity: icon('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
  starOutline: icon(
    '<path d="M12 3.5 14.9 9.4l6.5.95-4.7 4.6 1.1 6.45L12 18.3 6.2 21.4l1.1-6.45-4.7-4.6 6.5-.95Z"/>',
  ),
  starFilled: icon(
    '<path d="M12 3.5 14.9 9.4l6.5.95-4.7 4.6 1.1 6.45L12 18.3 6.2 21.4l1.1-6.45-4.7-4.6 6.5-.95Z" fill="currentColor"/>',
  ),
  check: icon('<polyline points="20 6 9 17 4 12"/>'),
  pencil: icon('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  droplet: icon('<path d="M12 2.7 6.9 8.1a7.2 7.2 0 1 0 10.2 0Z"/>'),
  note: icon('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>'),
  share: icon('<path d="M12 15V3"/><polyline points="7 8 12 3 17 8"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
  chevronDown: icon('<polyline points="6 9 12 15 18 9"/>'),
  chevronUp: icon('<polyline points="18 15 12 9 6 15"/>'),
  utensils: icon('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'),
  heartPulse: icon('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M3.2 12H9l.5-1 2 4.5 2-7 1.5 3.5h5.3"/>'),
  bookmark: icon('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>'),
  lock: icon('<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'),
};

/**
 * An empty list, said as a small composed block — an icon in a well, a line
 * saying what isn't there, and a line saying how it gets there — rather than
 * a lone grey sentence where the content would be.
 */
function emptyState(iconSvg, title, body) {
  const wrap = document.createElement("div");
  wrap.className = "empty-block";
  const mark = document.createElement("span");
  mark.className = "empty-block-icon";
  mark.setAttribute("aria-hidden", "true");
  mark.innerHTML = iconSvg;
  const heading = document.createElement("p");
  heading.className = "empty-block-title";
  heading.textContent = title;
  wrap.append(mark, heading);
  if (body) {
    const text = document.createElement("p");
    text.className = "empty-block-body";
    text.textContent = body;
    wrap.appendChild(text);
  }
  return wrap;
}

/**
 * First-load placeholders.
 *
 * Before a screen's data arrives it used to show what an empty account
 * looks like — "Nothing logged yet this week", "0 kcal over 0 days", a ring
 * drawn full — and then swap it for the real thing a moment later. That is
 * the screen telling you something false and then correcting itself. A
 * skeleton says "coming" instead: the shape of the rows, no claims.
 *
 * Only the first load of each screen. Stepping between days or weeks keeps
 * the last numbers on screen until the next ones land, which reads as the
 * same screen updating rather than a new one loading.
 */
function skeletonRows(count, variant = "") {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const row = document.createElement("div");
    row.className = variant ? `skeleton-row skeleton-row--${variant}` : "skeleton-row";
    row.setAttribute("aria-hidden", "true");
    row.innerHTML = variant === "bar"
      ? '<span class="skeleton-line"></span><span class="skeleton-line skeleton-line--bar"></span><span class="skeleton-line"></span>'
      : '<span class="skeleton-line skeleton-line--title"></span><span class="skeleton-line skeleton-line--meta"></span>';
    frag.appendChild(row);
  }
  return frag;
}

function clearSkeletons(root) {
  for (const row of root?.querySelectorAll(".skeleton-row") ?? []) row.remove();
}

/** A screen's first load is over, whether it worked or not. */
function settleFirstLoad(screen) {
  if (!screen?.classList.contains("screen--loading")) return;
  screen.classList.remove("screen--loading");
  screen.removeAttribute("aria-busy");
  clearSkeletons(screen);
}

for (const [screenId, lists] of [
  ["today-screen", [["today-entry-list", 3]]],
  ["app-shell", [["exercise-list", 1], ["entry-list", 3]]],
]) {
  const screen = document.getElementById(screenId);
  screen?.classList.add("screen--loading");
  screen?.setAttribute("aria-busy", "true");
  for (const [listId, count, variant] of lists) {
    document.getElementById(listId)?.append(skeletonRows(count, variant));
  }
}
// Controls a plan can withhold stay out of sight until the plan is known, so
// a free account doesn't watch "Take a photo" appear and then vanish.
document.documentElement.classList.add("plan-pending");

// Food has no screen-wide figures to hold back, only its two lists.
document.getElementById("food-all-list")?.append(skeletonRows(4));
document.getElementById("meal-list")?.append(skeletonRows(1));

const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const todayScreen = document.getElementById("today-screen");
const tabBar = document.getElementById("tab-bar");
const authForm = document.getElementById("auth-form");
const authUsername = document.getElementById("auth-username");
const authPassword = document.getElementById("auth-password");
const authSubmit = document.getElementById("auth-submit");
const authError = document.getElementById("auth-error");
const authToggleText = document.getElementById("auth-toggle-text");
const authHeading = document.getElementById("auth-heading");
const authSubheading = document.getElementById("auth-subheading");
const authToggleBtn = document.getElementById("auth-toggle-btn");
const googleSigninBtn = document.getElementById("google-signin-btn");
const authDivider = document.getElementById("auth-divider");

const settingsScreen = document.getElementById("settings-screen");
const settingsBack = document.getElementById("settings-back");
const settingsUsername = document.getElementById("settings-username");
const settingsWeekday = document.getElementById("settings-weekday");
const settingsTime = document.getElementById("settings-time");
const weekStyleWhole = document.getElementById("week-style-whole");
const weekStyleTime = document.getElementById("week-style-time");
const weekTimeRow = document.getElementById("week-time-row");
const weekStyleNote = document.getElementById("week-style-note");
const settingsWeight = document.getElementById("settings-weight");
const settingsHeight = document.getElementById("settings-height");
const settingsHeightFt = document.getElementById("settings-height-ft");
const settingsHeightIn = document.getElementById("settings-height-in");
const heightCmWrap = document.getElementById("height-cm-wrap");
const heightFtWrap = document.getElementById("height-ft-wrap");
const weightLabel = document.getElementById("weight-label");
const goalLabel = document.getElementById("goal-label");
const settingsAge = document.getElementById("settings-age");
const settingsSex = document.getElementById("settings-sex");
const settingsActivity = document.getElementById("settings-activity");
const settingsGoal = document.getElementById("settings-goal");
const settingsGoalWeight = document.getElementById("settings-goal-weight");
const goalWeightLabel = document.getElementById("goal-weight-label");
const unitsMetricBtn = document.getElementById("units-metric");
const unitsImperialBtn = document.getElementById("units-imperial");
const settingsSave = document.getElementById("settings-save");
const settingsError = document.getElementById("settings-error");
const logoutBtn = document.getElementById("logout-btn");

const whoopStatusText = document.getElementById("whoop-status-text");
const whoopConnectBtn = document.getElementById("whoop-connect-btn");
const whoopSyncBtn = document.getElementById("whoop-sync-btn");
const whoopDisconnectBtn = document.getElementById("whoop-disconnect-btn");
const whoopUnconfiguredNote = document.getElementById("whoop-unconfigured-note");

const budgetWidget = document.getElementById("budget-widget");
const budgetSourceLabel = document.getElementById("budget-source-label");
const balanceInTotal = document.getElementById("balance-in-total");
const balanceOutTotal = document.getElementById("balance-out-total");
const balanceOutCaption = document.getElementById("balance-out-caption");
const balanceDiffCell = document.getElementById("balance-diff-cell");
const balanceDiff = document.getElementById("balance-diff");
const balanceDiffCaption = document.getElementById("balance-diff-caption");
const balanceKgCell = document.getElementById("balance-kg-cell");
const balanceKg = document.getElementById("balance-kg");
const balanceKgCaption = document.getElementById("balance-kg-caption");

const foodLibraryScreen = document.getElementById("food-library-screen");
const foodLibraryBack = document.getElementById("food-library-back");
const foodSearchInput = document.getElementById("food-search");
const foodFavoritesSection = document.getElementById("food-favorites-section");
const foodFavoritesList = document.getElementById("food-favorites-list");
const foodFavoritesToggle = document.getElementById("food-favorites-toggle");
const foodAllCount = document.getElementById("food-all-count");
const foodAllMore = document.getElementById("food-all-more");
const foodAllList = document.getElementById("food-all-list");
const foodLibraryError = document.getElementById("food-library-error");

const statsScreen = document.getElementById("stats-screen");
const statsBack = document.getElementById("stats-back");
const weighinSummary = document.getElementById("weighin-summary");
const weighinCurrent = document.getElementById("weighin-current");
const weighinStart = document.getElementById("weighin-start");
const weighinChangeCell = document.getElementById("weighin-change-cell");
const weighinChange = document.getElementById("weighin-change");
const weighinChangeCaption = document.getElementById("weighin-change-caption");
const weighinBmiCell = document.getElementById("weighin-bmi-cell");
const weighinBmi = document.getElementById("weighin-bmi");
const weighinPaceCell = document.getElementById("weighin-pace-cell");
const weighinPace = document.getElementById("weighin-pace");
const weighinPaceCaption = document.getElementById("weighin-pace-caption");
const weighinChartCard = document.getElementById("weighin-chart-card");
const weighinChart = document.getElementById("weighin-chart");
const weighinTrendCaption = document.getElementById("weighin-trend-caption");
const weighinForm = document.getElementById("weighin-form");
const weighinDate = document.getElementById("weighin-date");
const weighinWeight = document.getElementById("weighin-weight");
const weighinWeightLabel = document.getElementById("weighin-weight-label");
const weighinSave = document.getElementById("weighin-save");
const weighinError = document.getElementById("weighin-error");
const weighinList = document.getElementById("weighin-list");

const whoopStatsCard = document.getElementById("whoop-stats-card");
const whoopStatsPrompt = document.getElementById("whoop-stats-prompt");
const statRecoveryHero = document.getElementById("stat-recovery-hero");
const statRecovery = document.getElementById("stat-recovery");
const statSleep = document.getElementById("stat-sleep");
const whoopStatsAvg = document.getElementById("whoop-stats-avg");
const statAvgKcal = document.getElementById("stat-avg-kcal");
const statAvgKcal28 = document.getElementById("stat-avg-kcal-28");
const statAvgBurn = document.getElementById("stat-avg-burn");
const statAvgNet = document.getElementById("stat-avg-net");
const statAvgNetCell = document.getElementById("stat-avg-net-cell");
const statAvgNetCaption = document.getElementById("stat-avg-net-caption");
const statAvgWeeklyChange = document.getElementById("stat-avg-weekly-change");
const statAvgWeeklyChangeCaption = document.getElementById("stat-avg-weekly-change-caption");
const statAvgWorkouts = document.getElementById("stat-avg-workouts");
const statAvgRecovery = document.getElementById("stat-avg-recovery");
const statAvgSleep = document.getElementById("stat-avg-sleep");
const averagesCard = document.getElementById("averages-card");
const averagesWindow = document.getElementById("averages-window");
const streakCard = document.getElementById("streak-card");
const streakCurrent = document.getElementById("streak-current");
const streakBest = document.getElementById("streak-best");
const streakNote = document.getElementById("streak-note");
const insightsCard = document.getElementById("insights-card");
const insightsList = document.getElementById("insights-list");
const insightsMore = document.getElementById("insights-more");
const balanceTrendCard = document.getElementById("balance-trend-card");
const balanceTrendChart = document.getElementById("balance-trend-chart");
const balanceTrendCaption = document.getElementById("balance-trend-caption");
const granularityBtns = document.querySelectorAll(".granularity-btn");
const breakdownWeightCard = document.getElementById("breakdown-weight-card");
const breakdownWeightBody = document.getElementById("breakdown-weight-body");
const breakdownCaloriesCard = document.getElementById("breakdown-calories-card");
const breakdownCaloriesBody = document.getElementById("breakdown-calories-body");
const breakdownRecoveryCard = document.getElementById("breakdown-recovery-card");
const weightHero = document.getElementById("weight-hero");
const weightHeroValue = document.getElementById("weight-hero-value");
const weightHeroNote = document.getElementById("weight-hero-note");
const goalProgress = document.getElementById("goal-progress");
const goalProgressLabel = document.getElementById("goal-progress-label");
const goalProgressEta = document.getElementById("goal-progress-eta");
const goalProgressFill = document.getElementById("goal-progress-fill");
const tdeeCard = document.getElementById("tdee-card");
const tdeeValue = document.getElementById("tdee-value");
const tdeeConfidence = document.getElementById("tdee-confidence");
const tdeeExplain = document.getElementById("tdee-explain");
const tdeeUnderlogging = document.getElementById("tdee-underlogging");
const tdeePendingCard = document.getElementById("tdee-pending-card");
const tdeePendingText = document.getElementById("tdee-pending-text");
const importFile = document.getElementById("import-file");
const importStatus = document.getElementById("import-status");
const breakdownRecoveryBody = document.getElementById("breakdown-recovery-body");
const statsTabBtns = document.querySelectorAll("[data-stats-tab]");
const statsTabPanels = {
  weight: document.getElementById("stats-tab-weight"),
  calories: document.getElementById("stats-tab-calories"),
  recovery: document.getElementById("stats-tab-recovery"),
};

const exerciseToggle = document.getElementById("exercise-toggle");
const exerciseForm = document.getElementById("exercise-form");
const exerciseText = document.getElementById("exercise-text");
const exercisePhotoInput = document.getElementById("exercise-photo");
const exercisePhotoStatus = document.getElementById("exercise-photo-status");
const exerciseSubmit = document.getElementById("exercise-submit");
const exerciseError = document.getElementById("exercise-error");
const exerciseListEl = document.getElementById("exercise-list");
const whoopPromoNote = document.getElementById("whoop-promo-note");
const todayExerciseSection = document.getElementById("today-exercise-section");
const todayExerciseHeading = document.getElementById("today-exercise-heading");
const todayExerciseTotal = document.getElementById("today-exercise-total");
const todayExerciseListEl = document.getElementById("today-exercise-list");

let authMode = "login";
let googleClientId = null;
let gsiLoaded = false;

const form = document.getElementById("entry-form");
const textInput = document.getElementById("text");
const photoInput = document.getElementById("photo");
const photoStatus = document.getElementById("photo-status");
const submitBtn = document.getElementById("submit-btn");
const formError = document.getElementById("form-error");

const scanBarcodeBtn = document.getElementById("scan-barcode-btn");
const captureRowEl = document.querySelector(".capture-row");
const scanModal = document.getElementById("scan-modal");
const scanCloseBtn = document.getElementById("scan-close-btn");
const scanVideo = document.getElementById("scan-video");
const scanStatusEl = document.getElementById("scan-status-el");
const scanManualRow = document.getElementById("scan-manual-row");
const scanManualForm = document.getElementById("scan-manual-form");
const scanManualInput = document.getElementById("scan-manual-input");



const weekRangeEl = document.getElementById("week-range");
const daysLoggedWordEl = document.getElementById("days-logged-word");
const weekPrevBtn = document.getElementById("week-prev");
const weekNextBtn = document.getElementById("week-next");
const weekNoteEl = document.getElementById("week-note");
const weekTotalEl = document.getElementById("week-total");
const weekAvgEl = document.getElementById("week-avg");
const daysLoggedEl = document.getElementById("days-logged");
const weekChartEl = document.getElementById("week-chart");
const weekDayEl = document.getElementById("week-day");
const formGuideRecordEl = document.getElementById("form-guide-record");
const entryListEl = document.getElementById("entry-list");
const pendingNoteEl = document.getElementById("pending-note");
const exportPdfEl = document.getElementById("export-pdf");

let weeksAgo = 0;
// The one delete still waiting out its Undo — see deleteWithUndo().
let pendingDelete = null;
let userWeekStartWeekday = 0; // 0=Mon … 6=Sun (same encoding as settings select)
let userWeekStartHour = 17;
let userWeekStartMinute = 0;
let weekStyle = "time"; // "whole" | "time"
let currentUser = null;
let useImperial = localStorage.getItem("units") === "imperial";

const logWeekRow = document.getElementById("log-week-row");
const logWeekCurrentBtn = document.getElementById("log-week-current");
const logWeekLastBtn = document.getElementById("log-week-last");
let logToLastWeek = false;

logWeekCurrentBtn.addEventListener("click", () => {
  logToLastWeek = false;
  logWeekCurrentBtn.classList.add("log-week-btn--active");
  logWeekLastBtn.classList.remove("log-week-btn--active");
});
logWeekLastBtn.addEventListener("click", () => {
  logToLastWeek = true;
  logWeekLastBtn.classList.add("log-week-btn--active");
  logWeekCurrentBtn.classList.remove("log-week-btn--active");
});

function isRolloverDay(dateInputValue) {
  // A whole-day week has no split day, so nothing is ever ambiguous about
  // which week a date belongs to.
  if (userWeekStartHour === 0 && userWeekStartMinute === 0) return false;
  if (!dateInputValue) return false;
  const [year, month, day] = dateInputValue.split("-").map(Number);
  // App weekday: 0=Mon…6=Sun → JS getDay(): Mon=1…Sun=0, so JS day = (appWeekday+1)%7
  const rolloverJsDay = (userWeekStartWeekday + 1) % 7;
  return new Date(year, month - 1, day).getDay() === rolloverJsDay;
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const dayFmt = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

function toDateInputValue(timestamp) {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * The two ways to attach a photo, kept down to one file.
 *
 * "Take a photo" is a second file input carrying capture="environment", which
 * is what opens the rear camera rather than a file browser. Rather than teach
 * the submit path, the offline queue and the suggestion suppression about a
 * second input, the camera hands its file straight to #photo — so there is
 * still exactly one place the chosen photo lives.
 *
 * DataTransfer is the only way to write a FileList; assigning input.files
 * directly is otherwise read-only. Wrapped, because an older browser without
 * it should fall back to the file picker still working rather than throwing on
 * every camera tap.
 */
const photoCameraInput = document.getElementById("photo-camera");

function showChosenPhoto() {
  const file = photoInput.files?.[0];
  photoStatus.textContent = file ? file.name : "";
  photoStatus.hidden = !file;
}

/** After a successful log: no file on either input, and nothing said. */
function clearChosenPhoto() {
  photoInput.value = "";
  if (photoCameraInput) photoCameraInput.value = "";
  showChosenPhoto();
}

photoInput.addEventListener("change", showChosenPhoto);

photoCameraInput?.addEventListener("change", () => {
  const file = photoCameraInput.files?.[0];
  if (!file) return;
  try {
    const carrier = new DataTransfer();
    carrier.items.add(file);
    photoInput.files = carrier.files;
  } catch {
    // No DataTransfer: the camera shot can't be moved across, so say so rather
    // than silently logging without the photo the person just took.
    photoStatus.textContent = "Couldn't attach that photo — try Choose a photo.";
    photoStatus.hidden = false;
    return;
  }
  // Cleared so re-taking a second photo fires `change` again; without this,
  // picking the same filename twice in a row is a no-op.
  photoCameraInput.value = "";
  showChosenPhoto();
});

/**
 * The week's title in the header: the dates, and under them which week it is
 * relative to this one — the dates alone don't say whether you are looking at
 * last week or the one before it.
 */
function renderWeekRange(rangeLabel) {
  weekRangeEl.textContent = "";
  const main = document.createElement("span");
  main.className = "week-range-main";
  main.textContent = rangeLabel;
  const sub = document.createElement("span");
  sub.className = "week-range-sub";
  sub.textContent = weeksAgo === 0 ? "This week" : weeksAgo === 1 ? "Last week" : `${weeksAgo} weeks ago`;
  weekRangeEl.append(main, sub);
}

// Which way the last arrow went, for loadWeek() to slide the new week in from
// that side once it has drawn it. See playStep().
let pendingWeekStep = null;

weekPrevBtn.addEventListener("click", () => {
  weeksAgo += 1;
  pendingWeekStep = "back";
  refreshCurrentView();
});

weekNextBtn.addEventListener("click", () => {
  if (weeksAgo === 0) return;
  weeksAgo -= 1;
  pendingWeekStep = "forward";
  refreshCurrentView();
});


/**
 * Reloads whatever screen is in front of you after something changed.
 *
 * Only the current tab, deliberately: navTo() reloads each tab as you arrive
 * at it, so refreshing the others now would be two or three requests whose
 * results nobody is looking at.
 */
function refreshCurrentView() {
  if (currentTab === "week") return loadWeek();
  if (currentTab === "food-library") return loadFoods(foodSearchInput.value);
  if (currentTab === "stats") return loadStatsScreen();
  return loadToday();
}

async function loadWeek() {
  try {
    await loadWeekData();
  } finally {
    settleFirstLoad(appShell);
  }
}

async function loadWeekData() {
  await flushPendingDelete();
  const res = await fetch(`/api/match-weeks/current?weeksAgo=${weeksAgo}`);
  const week = await res.json();

  // Server-formatted in the app's timezone — see weekRangeLabel in
  // routes/matchWeeks.ts for why the browser can't be trusted to do this.
  renderWeekRange(week.rangeLabel);
  weekNextBtn.disabled = weeksAgo === 0;
  weekTotalEl.textContent = (week.totalKcal ?? 0).toLocaleString();
  weekAvgEl.textContent = Number.isFinite(Number(week.dailyAverage)) ? Number(week.dailyAverage).toLocaleString() : week.dailyAverage;
  daysLoggedEl.textContent = week.daysLogged;
  daysLoggedWordEl.textContent = Number(week.daysLogged) === 1 ? "day" : "days";
  exportPdfEl.href = `/api/match-weeks/current/report.pdf?weeksAgo=${weeksAgo}`;
  // "0 kcal/day avg over 0 days logged" is arithmetic about nothing, and a
  // share card or PDF of an empty week is a file nobody wants.
  const emptyWeek = Number(week.daysLogged) === 0 && (week.totalKcal ?? 0) === 0;
  document.getElementById("week-avg-line").hidden = emptyWeek;
  document.getElementById("week-empty-line").hidden = !emptyWeek;
  if (exportPdfEl.parentElement) exportPdfEl.parentElement.hidden = emptyWeek;

  weekNoteEl.hidden = weeksAgo === 0;
  exerciseToggle.hidden = weeksAgo !== 0;
  // The row belongs to the Today screen's log form, so the day on screen there
  // decides whether it shows — not which week this screen happens to be on.
  updateLogWeekRow();

  if (week.pendingEstimates > 0) {
    const plural = week.pendingEstimates > 1 ? "entries" : "entry";
    pendingNoteEl.textContent = `${week.pendingEstimates} ${plural} couldn't be estimated and ${week.pendingEstimates === 1 ? "isn't" : "aren't"} counted yet — tap the pencil on ${week.pendingEstimates > 1 ? "each" : "its"} row to add kcal.`;
    pendingNoteEl.hidden = false;
  } else {
    pendingNoteEl.hidden = true;
  }

  renderWeekChart(week.dailyTotals ?? [], week.whoop?.dailyBurn ?? []);
  renderEntries(week.entries);
  if (pendingWeekStep) {
    playStep([weekRangeEl, document.querySelector("#app-shell .summary"), document.getElementById("entry-list")], pendingWeekStep);
    pendingWeekStep = null;
  }
  renderExercises(week.exercises ?? []);
  renderBudgetWidget(week);
  loadTeamTable();
  // After renderEntries, since the notes attach to day headings it creates.
  loadDayNotes();
}


// ── The team table ─────────────────────────────────────────────────────────
//
// The app is named after a league, and a league is a table. Everything a table
// needs has been here for months — accounts, per-user weeks, weighted days
// logged — and nothing joined people together.
//
// What crosses is narrow and said out loud before anyone joins: a name, days
// logged, and weight change as a percentage. Percentage rather than kilos
// because a table ranked on kilos is a table ranked on starting weight, which
// the heaviest person wins every week for no effort. See src/teamTable.ts.

const teamCard = document.getElementById("team-card");
const teamTitle = document.getElementById("team-title");
const teamRange = document.getElementById("team-range");
const teamSetup = document.getElementById("team-setup");
const teamInviteNote = document.getElementById("team-invite-note");
const teamBody = document.getElementById("team-body");
const teamRowsEl = document.getElementById("team-rows");
const teamEmpty = document.getElementById("team-empty");
const teamNameInput = document.getElementById("team-name");
const teamCodeInput = document.getElementById("team-code");
const teamCreateBtn = document.getElementById("team-create");
const teamJoinBtn = document.getElementById("team-join");
const teamShareCodeBtn = document.getElementById("team-share-code");
const teamSwitchBtn = document.getElementById("team-switch");
const teamLeaveBtn = document.getElementById("team-leave");
const teamError = document.getElementById("team-error");

let myTeams = [];
let currentTeamId = null;

async function loadTeamTable() {
  // Off by default, and off means gone rather than empty: most people using
  // this are one person with a diary, and a card asking them to start a league
  // is a card in the way.
  const invite = window.quickcalsTeamInvite?.() ?? null;
  // Somebody who followed an invite link gets the card whether or not they
  // have the team table switched on: they asked for this by opening the link,
  // and hiding it would make the invite look broken.
  if (!currentUser?.teamsEnabled && !invite) {
    teamCard.hidden = true;
    return;
  }
  teamCard.hidden = false;
  try {
    const res = await fetch("/api/teams");
    if (!res.ok) throw new Error();
    myTeams = await res.json();
  } catch {
    // A table that can't be fetched is a card that shows its setup form, not
    // an error on a screen that is mostly about something else.
    myTeams = [];
  }

  if (myTeams.length === 0) {
    currentTeamId = null;
    teamTitle.textContent = "Your team";
    teamRange.textContent = "";
    teamSetup.hidden = false;
    if (invite) {
      teamCodeInput.value = invite;
      teamInviteNote.hidden = false;
    }
    teamBody.hidden = true;
    return;
  }

  // Stays on the team being looked at across a week change, and falls back to
  // the first when the current one has been left.
  if (!myTeams.some((team) => team.id === currentTeamId)) currentTeamId = myTeams[0].id;
  teamSetup.hidden = true;
  teamBody.hidden = false;
  teamSwitchBtn.hidden = myTeams.length < 2;

  try {
    const res = await fetch(`/api/teams/${currentTeamId}/table?weeksAgo=${weeksAgo}`);
    if (!res.ok) throw new Error("Couldn't load that table.");
    renderTeamTable(await res.json());
  } catch (error) {
    teamError.textContent = error.message;
    teamError.hidden = false;
  }
}

function renderTeamTable(data) {
  teamError.hidden = true;
  teamTitle.textContent = data.team.name;
  teamRange.textContent = data.rangeLabel;
  teamShareCodeBtn.textContent = "Invite someone";
  teamLeaveBtn.textContent = data.team.memberCount === 1 ? "Delete team" : "Leave";

  teamRowsEl.innerHTML = "";
  teamEmpty.hidden = data.rows.length > 0;
  if (data.rows.length === 0) {
    teamEmpty.textContent = "Nobody's in this yet — send someone the invite link.";
    return;
  }

  for (const row of data.rows) {
    const el = document.createElement("div");
    el.className = "team-row";
    if (row.userId === currentUser?.id) el.classList.add("team-row--you");

    const pos = document.createElement("span");
    pos.className = "team-pos";
    pos.textContent = row.position;

    const name = document.createElement("span");
    name.className = "team-name";
    name.textContent = row.name;
    const days = document.createElement("span");
    days.className = "team-days";
    days.textContent = `${formatQuantity(row.daysLogged)} ${row.daysLogged === 1 ? "day" : "days"} logged`;
    name.appendChild(days);

    const change = document.createElement("span");
    change.className = "team-change";
    if (row.changePct === null) {
      // No weigh-ins is a different thing from no change, and the row says so
      // rather than showing a zero nobody claimed.
      change.classList.add("team-change--none");
      change.textContent = "—";
    } else {
      change.classList.add(row.changePct < 0 ? "team-change--down" : "team-change--up");
      // A typographic minus, to match the kilos underneath it — a hyphen and
      // a minus sitting one above the other read as two different signs.
      change.textContent =
        `${row.changePct > 0 ? "+" : "−"}${Math.abs(row.changePct).toFixed(1)}%`;
      const kg = document.createElement("span");
      kg.className = "team-change-kg";
      // The kilos are shown in the viewer's own units — a table is compared
      // in percentages, but the figure beside it should read the way the rest
      // of their app does.
      kg.textContent =
        `${row.changeKg > 0 ? "+" : "−"}${kgToDisplay(Math.abs(row.changeKg))} ${weightUnit()}`;
      change.appendChild(kg);
    }

    el.append(pos, name, change);
    teamRowsEl.appendChild(el);
  }
}

async function teamRequest(path, options, onDone) {
  teamError.hidden = true;
  try {
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "That didn't work.");
    haptic();
    onDone?.(body);
    await loadTeamTable();
  } catch (error) {
    teamError.textContent = error.message;
    teamError.hidden = false;
  }
}

teamCreateBtn.addEventListener("click", () => {
  const name = teamNameInput.value.trim();
  if (!name) {
    teamError.textContent = "Give the team a name.";
    teamError.hidden = false;
    return;
  }
  teamRequest("/api/teams", { method: "POST", body: JSON.stringify({ name }) }, (team) => {
    teamNameInput.value = "";
    currentTeamId = team.id;
    showToast(`${team.name} created — share the code ${team.joinCode}`);
  });
});

teamJoinBtn.addEventListener("click", () => {
  const code = teamCodeInput.value.trim();
  if (!code) {
    teamError.textContent = "Type the code you were given.";
    teamError.hidden = false;
    return;
  }
  teamRequest("/api/teams/join", { method: "POST", body: JSON.stringify({ code }) }, (team) => {
    teamCodeInput.value = "";
    currentTeamId = team.id;
    teamInviteNote.hidden = true;
    // Spent, so the next person to use this browser doesn't inherit it.
    window.quickcalsClearTeamInvite?.();
    // Somebody who has joined a team wants the table, whatever the setting
    // said before they were invited.
    if (!currentUser?.teamsEnabled) {
      currentUser.teamsEnabled = true;
      settingTeams.checked = true;
      fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamsEnabled: true }),
      }).catch(() => {});
    }
    showToast(`Joined ${team.name}`);
  });
});

teamShareCodeBtn.addEventListener("click", async () => {
  const team = myTeams.find((t) => t.id === currentTeamId);
  if (!team) return;
  // A link, not a code to retype. Pasting six characters into a group chat asks
  // every reader to copy it correctly, open the app, find the right box and
  // type it in — and most won't. The old text also still carried the app's
  // pre-rebrand name, which it has not been called for a long time.
  const url = `${window.location.origin}/?team=${encodeURIComponent(team.joinCode)}`;
  const text = `Join my team on QuicKcals — ${url}`;
  // The OS share sheet where there is one, the clipboard otherwise — same
  // path a shared meal takes.
  try {
    if (navigator.share) await navigator.share({ text });
    else {
      await navigator.clipboard.writeText(url);
      showToast("Invite link copied");
    }
  } catch {
    // A share the user backed out of is not a failure worth reporting.
  }
});

teamSwitchBtn.addEventListener("click", () => {
  if (myTeams.length < 2) return;
  const index = myTeams.findIndex((t) => t.id === currentTeamId);
  currentTeamId = myTeams[(index + 1) % myTeams.length].id;
  loadTeamTable();
});

teamLeaveBtn.addEventListener("click", async () => {
  const team = myTeams.find((t) => t.id === currentTeamId);
  if (!team) return;
  const last = team.memberCount === 1;
  const ok = await appConfirm(last
    ? { title: `Delete ${team.name}?`, body: "You're the only one in it, so it goes for good.", confirmLabel: "Delete team", danger: true }
    : { title: `Leave ${team.name}?`, body: "You can rejoin with the team's code.", confirmLabel: "Leave", danger: true });
  if (!ok) return;

  teamRequest(
    `/api/teams/${team.id}/members/${currentUser.id}`,
    { method: "DELETE" },
    () => {
      currentTeamId = null;
      showToast(last ? "Team deleted" : `Left ${team.name}`);
    },
  );
});

/**
 * The week, a bar a day.
 *
 * It used to be told three times: a strip of coloured squares for how each
 * day went, a table of eight rows for how much, and a net figure under both.
 * This is all of it once. Height is what was eaten, colour is how it went,
 * and the mark across each column is what that day was measured against:
 * the tracker's burn where there is one, otherwise the target or the
 * estimate. A bar that clears its mark is a day over.
 *
 * Green under, amber over, paler for a day still going — the rules and the
 * colours of the chart on the weekly PDF, so the two never disagree.
 */
let selectedWeekDay = null;
let weekChartKey = null;

function renderWeekChart(days, whoopDailyBurn) {
  const burnByDate = new Map((whoopDailyBurn ?? []).map((b) => [b.date, b]));
  const reference = dailyReference();
  const todayKey = todayDateKey();

  const rows = days.map((day, index) => {
    const burn = burnByDate.get(day.date);
    // A future day only carries a projection, which isn't a measurement.
    const measured = !burn?.future && burn?.kcalWeighted != null ? burn.kcalWeighted : null;
    const against = measured ?? reference?.kcal ?? null;
    const kcal = day.kcal ?? 0;
    const future = !day.isToday && day.date > todayKey && !kcal;
    let state = "none";
    // Over is settled the moment it happens. Under isn't until the day is
    // done, and calling it a win at four in the afternoon is calling the
    // result at half-time.
    if (kcal > 0) state = against == null || (day.isToday && kcal <= against) ? "open" : kcal > against ? "over" : "under";
    // A day this light is half written down or half eaten, and neither is a
    // win. The week's two ends are only part of a day, so they are let off.
    if (state === "under" && index > 0 && index < days.length - 1 && isLightDay(kcal, against)) state = "light";
    return { day, kcal, measured, estimated: Boolean(burn?.estimated), against, future, state };
  });

  const under = rows.filter((x) => x.state === "under").length;
  const over = rows.filter((x) => x.state === "over").length;
  // No verdicts yet means no record to report — better silent than "0-0".
  formGuideRecordEl.textContent = under + over === 0 ? "" : `${under} under · ${over} over`;
  formGuideRecordEl.className = `form-guide-record ${under >= over ? "form-guide-record--good" : "form-guide-record--bad"}`;

  // Headroom, so the tallest bar never sits hard against the top.
  const scale = Math.max(1, ...rows.map((x) => x.kcal), ...rows.map((x) => (x.future ? 0 : x.against ?? 0))) * 1.06;

  // Bars grow in when a week arrives, not every time it is redrawn after an
  // edit — that would replay the whole chart to say one of them moved.
  const key = days[0]?.date ?? "";
  const arriving = key !== weekChartKey;
  weekChartKey = key;
  if (arriving || !rows.some((x) => x.day.date === selectedWeekDay)) {
    selectedWeekDay = (rows.find((x) => x.day.isToday) ?? rows.filter((x) => x.kcal > 0).pop())?.day.date ?? null;
  }

  weekChartEl.innerHTML = "";
  weekChartEl.classList.toggle("week-chart--arriving", arriving);
  weekChartEl.style.gridTemplateColumns = `repeat(${Math.max(rows.length, 1)}, minmax(0, 1fr))`;
  for (const [index, row] of rows.entries()) {
    const col = document.createElement("button");
    col.type = "button";
    col.className = `week-bar week-bar--${row.state}`;
    col.classList.toggle("week-bar--today", row.day.isToday);
    col.classList.toggle("week-bar--future", row.future);
    col.disabled = row.future;
    col.dataset.date = row.day.date;
    col.style.setProperty("--i", String(index));
    col.style.setProperty("--h", String(Math.min(1, row.kcal / scale)));
    if (row.against != null && !row.future) col.style.setProperty("--at", String(Math.min(1, row.against / scale)));
    const verdict = row.state === "under" ? ", under" : row.state === "over" ? ", over" : row.state === "light" ? ", a light day" : "";
    col.setAttribute("aria-label", `${row.day.label}: ${row.kcal.toLocaleString()} kcal${verdict}`);
    col.innerHTML =
      `<span class="week-bar-plot" aria-hidden="true"><span class="week-bar-fill"></span>${row.against != null && !row.future ? '<span class="week-bar-mark"></span>' : ""}</span>` +
      `<span class="week-bar-day" aria-hidden="true">${row.day.label.trim().charAt(0)}</span>`;
    col.addEventListener("click", () => {
      haptic();
      selectedWeekDay = row.day.date;
      paintWeekDay(rows);
    });
    weekChartEl.appendChild(col);
  }
  // A week with nothing in it has its sentence; an empty chart under that is
  // the same thing again, larger.
  weekChartEl.hidden = !rows.some((x) => x.kcal > 0);
  paintWeekDay(rows);
}

/** The line under the chart: the chosen day's figures, and the way into it. */
function paintWeekDay(rows) {
  for (const col of weekChartEl.children) col.setAttribute("aria-pressed", String(col.dataset.date === selectedWeekDay));
  const row = rows.find((x) => x.day.date === selectedWeekDay);
  weekDayEl.hidden = !row || weekChartEl.hidden;
  if (weekDayEl.hidden) return;

  const parts = [`${row.kcal.toLocaleString()} eaten`];
  if (row.measured != null) parts.push(`${row.measured.toLocaleString()} burned${row.estimated ? " (est.)" : ""}`);
  if (row.day.pending) parts.push("some not counted");

  weekDayEl.innerHTML = "";
  const text = document.createElement("div");
  text.className = "week-day-text";
  const title = document.createElement("span");
  title.className = "week-day-title";
  title.textContent = row.day.isToday ? "Today" : row.day.label;
  if (row.against != null && row.kcal > 0) {
    const net = Math.round(row.kcal - row.against);
    const tag = document.createElement("span");
    tag.className = `week-day-net week-day-net--${row.state}`;
    tag.textContent = row.state === "light" ? "a light day" : `${Math.abs(net).toLocaleString()} ${net > 0 ? "over" : row.state === "open" ? "to spare" : "under"}`;
    title.append(" ", tag);
  }
  const figures = document.createElement("span");
  figures.className = "week-day-figures";
  figures.textContent = parts.join(" · ");
  text.append(title, figures);
  const open = document.createElement("button");
  open.type = "button";
  open.className = "ghost-sm";
  open.textContent = "Open day";
  open.addEventListener("click", () => {
    haptic();
    navTo("today", { date: row.day.isToday ? null : row.day.date });
  });
  weekDayEl.append(text, open);
}

// Which days have been folded or opened by hand, so a redraw after an edit
// doesn't shut the day you are working in.
const dayFolds = new Map();

function renderEntries(entries) {
  entryListEl.innerHTML = "";
  weekSelectToggle.hidden = entries.length === 0;

  if (entries.length === 0) {
    // Left empty on purpose — the message is supplied by
    // #entry-list:empty::after in style.css, same as the exercise/food lists.
    return;
  }

  const todayKey = new Date().toDateString();

  const dayGroups = new Map();
  for (const entry of entries) {
    const d = new Date(entry.timestamp);
    const dayKey = d.toDateString();
    if (!dayGroups.has(dayKey)) dayGroups.set(dayKey, { date: d, entries: [] });
    dayGroups.get(dayKey).entries.push(entry);
  }

  const lastDayKey = [...dayGroups.keys()].pop();
  for (const [dayKey, { date, entries: dayEntries }] of dayGroups.entries()) {
    const group = document.createElement("div");
    group.className = "day-group";

    const isToday = dayKey === todayKey;
    const dayKcal = dayEntries.reduce((sum, e) => sum + (e.kcal ?? 0), 0);
    const dayPending = dayEntries.some((e) => e.kcal === null);

    const heading = document.createElement("div");
    heading.className = isToday ? "day-heading day-heading--today" : "day-heading";

    const dayKeyIso = toDateInputValue(date);
    // A week of rows is six screens long, and mostly it's one day you want.
    // Days fold; the latest is open, and so is any you've opened yourself.
    const headingLabel = document.createElement("button");
    headingLabel.type = "button";
    headingLabel.className = "day-heading-label";
    headingLabel.textContent = isToday ? "Today" : dayFmt.format(date);
    headingLabel.insertAdjacentHTML("beforeend", ICONS.chevronDown);

    const headingKcal = document.createElement("span");
    headingKcal.className = "day-heading-kcal";
    headingKcal.textContent = dayPending ? `${dayKcal.toLocaleString()} kcal + pending` : `${dayKcal.toLocaleString()} kcal`;

    // A note belongs to the calendar day, so it hangs off the day heading
    // rather than off any one meal. The button carries the note's presence as
    // well as opening it, so a day with something recorded reads differently
    // at a glance from one without.
    const noteBtn = document.createElement("button");
    noteBtn.type = "button";
    noteBtn.className = "day-note-btn";
    noteBtn.innerHTML = ICONS.note;
    noteBtn.title = "Note for this day";
    noteBtn.setAttribute("aria-label", `Note for ${dayFmt.format(date)}`);
    noteBtn.addEventListener("click", () => toggleDayNoteEditor(group, dayKeyIso, noteBtn));

    heading.append(headingLabel, noteBtn, headingKcal);
    group.appendChild(heading);

    const noteText = document.createElement("p");
    noteText.className = "day-note";
    noteText.dataset.dayNote = dayKeyIso;
    noteText.hidden = true;
    group.appendChild(noteText);
    applyDayNote(group, dayKeyIso);

    // The day's rows sit in one card of their own, under the heading, rather
    // than as a stack of separate cards — they are one list.
    const rows = document.createElement("div");
    rows.className = "entry-rows";
    appendEntries(dayEntries, rows);
    group.appendChild(rows);

    const latest = dayKey === lastDayKey;
    const fold = (open) => {
      group.classList.toggle("day-group--folded", !open);
      headingLabel.setAttribute("aria-expanded", String(open));
    };
    // Selecting is picking across days, so every day opens for it.
    fold(selectMode || (dayFolds.get(dayKeyIso) ?? latest));
    headingLabel.addEventListener("click", () => {
      const open = group.classList.contains("day-group--folded");
      dayFolds.set(dayKeyIso, open);
      haptic();
      fold(open);
    });

    entryListEl.appendChild(group);
  }
}

// ── Meals logged as one thing ───────────────────────────────────────────────
//
// Logging a saved "meal" writes each of its items as its own entry, which is
// right — they are separate foods and stay separately editable — but it buries
// the day under four rows where the person did one thing. Those rows are drawn
// as one line that opens instead.
//
// Which groups are open lives here rather than on the server: it is a way of
// looking at the list, not a fact about the food, and it should not survive
// into somebody's data.
const openMealGroups = new Set();

/**
 * Splits a list into meal groups and loose entries, keeping the original
 * order — a group sits where its first item was.
 */
function groupEntriesByMeal(entries) {
  const out = [];
  const byGroup = new Map();
  for (const entry of entries) {
    if (!entry.mealGroupId) {
      out.push({ kind: "entry", entry });
      continue;
    }
    const existing = byGroup.get(entry.mealGroupId);
    if (existing) {
      existing.entries.push(entry);
      continue;
    }
    const group = { kind: "group", id: entry.mealGroupId, name: entry.mealGroupName, entries: [entry] };
    byGroup.set(entry.mealGroupId, group);
    out.push(group);
  }
  // A group that ended up with one row — the rest deleted, say — is just an
  // entry again; a chevron over a single item is a lie about what is under it.
  return out.map((node) =>
    node.kind === "group" && node.entries.length === 1 ? { kind: "entry", entry: node.entries[0] } : node,
  );
}

/** The collapsed header for one meal, and its rows when open. */
function renderMealGroup(group, container) {
  const open = openMealGroups.has(group.id);

  const head = document.createElement("div");
  head.className = "entry-row meal-group-row";
  head.setAttribute("role", "button");
  head.setAttribute("aria-expanded", String(open));

  const main = document.createElement("div");
  main.className = "entry-main";
  const label = document.createElement("div");
  label.className = "entry-label";
  label.textContent = group.name || "Meal";
  const sub = document.createElement("div");
  sub.className = "entry-time";
  sub.textContent = `${group.entries.length} items`;
  main.append(label, sub);

  // The same macro line an entry row gets, added up. A collapsed meal that
  // showed only calories asked you to open it to answer "how much protein was
  // breakfast?" — which is most of what collapsing was meant to save.
  if (showsFigures() && group.entries.some(hasMacros)) {
    const macros = document.createElement("div");
    macros.className = "entry-macros";
    macros.textContent = macroLine(sumMacros(group.entries));
    // A meal where one item was never given macros totals only the rest of it,
    // and the row says so on hover rather than passing the sum off as whole.
    if (!group.entries.every(hasMacros)) {
      macros.title = "Adds up the items that have macros";
    }
    main.appendChild(macros);
  }

  const kcal = document.createElement("div");
  kcal.className = "entry-kcal";
  // Only the rows that have a figure, and said so when one of them doesn't —
  // a total that quietly omits an un-estimated item is worse than no total.
  const anyUnknown = group.entries.some((entry) => entry.kcal === null);
  const total = group.entries.reduce((sum, entry) => sum + (entry.kcal ?? 0), 0);
  kcal.textContent = anyUnknown ? `${total} kcal +` : `${total} kcal`;
  if (anyUnknown) kcal.title = "One item in this meal has no calorie figure yet";

  // Repeating the whole thing, without opening it and tapping + four times.
  // A meal is one thing the person ate; the diary collapsing it to one line
  // and then making them repeat it row by row was the collapse taking
  // something away.
  const actions = document.createElement("div");
  actions.className = "entry-actions";
  const repeatBtn = document.createElement("button");
  repeatBtn.type = "button";
  repeatBtn.className = "entry-action-icon";
  repeatBtn.innerHTML = ICONS.plus;
  repeatBtn.title = `Add ${group.name || "this meal"} to today`;
  repeatBtn.setAttribute("aria-label", `Add ${group.name || "this meal"} to today`);
  repeatBtn.addEventListener("click", (event) => {
    // The whole header is the open/close target, so the button has to say it
    // meant something else.
    event.stopPropagation();
    repeatEntries(group.entries, group.name);
  });
  actions.appendChild(repeatBtn);

  const chevron = document.createElement("span");
  chevron.className = "meal-group-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.innerHTML = open ? ICONS.chevronUp : ICONS.chevronDown;

  head.append(main, kcal, actions, chevron);
  head.addEventListener("click", () => {
    if (open) openMealGroups.delete(group.id);
    else openMealGroups.add(group.id);
    haptic();
    refreshCurrentView();
  });
  container.appendChild(head);

  if (!open) return;
  for (const entry of group.entries) {
    const row = renderEntryRow(entry);
    row.classList.add("entry-row--in-group");
    container.appendChild(row);
  }
}

/** Draws a list of entries, collapsing any that were logged as one meal. */
function appendEntries(entries, container) {
  for (const node of groupEntriesByMeal(entries)) {
    // Selecting is about individual rows, so a group opens out flat for it —
    // otherwise the items inside one would be unpickable.
    if (node.kind === "group" && !selectMode) renderMealGroup(node, container);
    else if (node.kind === "group") for (const entry of node.entries) container.appendChild(renderEntryRow(entry));
    else container.appendChild(renderEntryRow(node.entry));
  }
}

/**
 * Entries this page has already drawn. A list is rebuilt from scratch after
 * every change, and each row has an entrance — so logging one thing used to
 * replay the entrance on all twenty rows above it, and the one that was new
 * was the one thing you couldn't pick out. Rows that were already there are
 * drawn settled; only a row appearing for the first time comes in.
 */
const seenEntryIds = new Set();

function renderEntryRow(entry) {
  const row = document.createElement("div");
  row.className = "entry-row";
  row.dataset.id = entry.id;
  // A row arriving because the arrows stepped to another day or week rides in
  // with the slide instead (see playStep), rather than fading up inside it.
  if (seenEntryIds.has(entry.id) || pendingDayStep || pendingWeekStep) row.classList.add("entry-row--settled");
  seenEntryIds.add(entry.id);

  // While selecting, the row is a checkbox and nothing else: the Edit, repeat
  // and delete buttons are hidden, and the whole row is the target. Tapping a
  // tiny box beside a row you are trying to pick is a fiddle on a phone.
  if (selectMode) {
    row.classList.add("entry-row--pick");
    row.classList.toggle("entry-row--picked", selectedEntryIds.has(entry.id));
    const tick = document.createElement("span");
    tick.className = "entry-pick";
    tick.setAttribute("aria-hidden", "true");
    tick.innerHTML = ICONS.check;
    row.appendChild(tick);
    row.setAttribute("role", "button");
    row.setAttribute("aria-pressed", String(selectedEntryIds.has(entry.id)));
    row.addEventListener("click", () => {
      toggleEntrySelected(entry.id);
      row.setAttribute("aria-pressed", String(selectedEntryIds.has(entry.id)));
    });
  }

  // Time sits under the label rather than in its own column. At 390px the
  // old four-column row left the label about 76px, which wrapped "Beef
  // burger with bacon and cheese" over four lines. Stacking gives that
  // column back to the food's name, which is the part you actually read.
  // The photo was being uploaded, converted, resized and stored, and then
  // never shown — the one part of logging a meal that produced nothing to
  // look at afterwards.
  if (entry.imageUrl) {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "entry-thumb";
    thumb.setAttribute("aria-label", `View photo of ${entry.label}`);
    const img = document.createElement("img");
    img.src = entry.imageUrl;
    img.alt = "";
    img.loading = "lazy";
    thumb.appendChild(img);
    thumb.addEventListener("click", () => openPhotoModal(entry.imageUrl, entry.label));
    row.appendChild(thumb);
  }

  const main = document.createElement("div");
  main.className = "entry-main";

  const label = document.createElement("div");
  label.className = "entry-label";
  label.textContent = entry.label;
  const amount = describeAmount(entry.quantity ?? 1, entry.unitLabel);
  if (amount) {
    const qty = document.createElement("span");
    qty.className = "entry-qty";
    qty.textContent = amount;
    label.appendChild(qty);
  }

  const time = document.createElement("div");
  time.className = "entry-time";
  time.textContent = timeFmt.format(new Date(entry.timestamp));

  main.append(label, time);

  // The meal it was filed under, but only once the user has asked to be asked:
  // with tags off every entry still carries a slot inferred from the clock,
  // and showing a guess nobody made would be noise.
  if (mealTagsOn() && entryMealType(entry)) {
    const tag = document.createElement("span");
    tag.className = "entry-meal-tag";
    tag.textContent = mealTagName(entryMealType(entry));
    main.appendChild(tag);
  }

  // Only shown once macros are switched on, and only for entries that have
  // them — the back catalogue stays exactly as it looked before.
  if (showsFigures() && hasMacros(entry)) {
    const macros = document.createElement("div");
    macros.className = "entry-macros";
    macros.textContent = macroLine(entry);
    main.appendChild(macros);
  }

  const kcal = document.createElement("div");
  kcal.className = "entry-kcal";
  kcal.textContent = entry.kcal === null ? "Add kcal" : `${entry.kcal} kcal`;
  const badge = sourceBadgeFor(entry);
  if (badge) kcal.appendChild(badge);

  const actions = document.createElement("div");
  actions.className = "entry-actions";
  // A pencil rather than the word, the same one the exercise rows already
  // use. "Edit" was the widest of the three buttons, and on a phone the width
  // it took came straight out of the food's name, which wrapped to two lines
  // on nearly every row.
  const editBtn = document.createElement("button");
  editBtn.innerHTML = ICONS.pencil;
  editBtn.type = "button";
  editBtn.className = "entry-action-icon";
  editBtn.title = "Edit";
  editBtn.setAttribute("aria-label", "Edit entry");
  editBtn.addEventListener("click", () => enterEditMode(row, entry));
  const repeatBtn = document.createElement("button");
  repeatBtn.innerHTML = ICONS.plus;
  repeatBtn.type = "button";
  repeatBtn.className = "entry-action-icon";
  repeatBtn.title = "Add to today";
  repeatBtn.setAttribute("aria-label", "Add to today");
  repeatBtn.addEventListener("click", () => repeatEntry(entry));
  const delBtn = document.createElement("button");
  delBtn.innerHTML = ICONS.x;
  delBtn.type = "button";
  delBtn.className = "entry-action-icon entry-action-icon--danger";
  delBtn.title = "Delete";
  delBtn.setAttribute("aria-label", "Delete entry");
  delBtn.addEventListener("click", () => deleteEntry(entry));
  actions.append(editBtn, repeatBtn, delBtn);

  row.append(main, kcal);
  if (!selectMode) row.appendChild(actions);
  return row;
}

/**
 * One labelled field for an edit form.
 *
 * The edit row used to be bare boxes in a line: a name, then 168, then 1, then
 * a date, with no way to tell from looking which number was the calories and
 * which was how many of them. Every box carries its caption now.
 */
function editField(labelText, control, span = "half") {
  const field = document.createElement("label");
  field.className = `entry-edit-field entry-edit-field--${span}`;
  const caption = document.createElement("span");
  caption.className = "entry-edit-caption";
  caption.textContent = labelText;
  field.append(caption, control);
  return field;
}

function enterEditMode(row, entry) {
  row.innerHTML = "";
  const editRow = document.createElement("div");
  editRow.className = "entry-edit-grid";

  const labelInput = document.createElement("input");
  labelInput.type = "text";
  labelInput.value = entry.label;

  const kcalInput = document.createElement("input");
  kcalInput.type = "number";
  kcalInput.min = "0";
  kcalInput.value = entry.kcal ?? "";

  // The unit is now editable, so it is state rather than a constant read once.
  // Empty string means a bare multiplier, which is what unitLabel: null means
  // on the server.
  let currentUnit = typeof entry.unitLabel === "string" ? entry.unitLabel.trim().toLowerCase() : "";
  const qtyInput = document.createElement("input");
  qtyInput.type = "number";
  // Grams step by one and run into the hundreds; a count of slices steps by a
  // quarter and rarely passes ten. Same box, different sensible increments.
  Object.assign(qtyInput, unitStep(currentUnit));
  qtyInput.value = entry.quantity ?? 1;

  /**
   * Changing "how many" multiplies the figures, in the box, as you type.
   *
   * The server has always known how to rescale a quantity change, but this
   * form sent the calorie field on every save whether or not it had been
   * touched — and an explicitly sent figure rightly wins over the arithmetic.
   * So the rescale never once applied: setting a 46 kcal biscuit to 3 saved
   * 46 kcal. Doing it here instead means what you see in the box is what gets
   * saved, and there is no rule about which of two numbers wins.
   *
   * `perUnit` is the figures for one of them, kept up to date so typing over a
   * calorie figure and then changing the quantity scales from the number you
   * typed rather than the one it replaced.
   */
  const startQty = Number(entry.quantity) > 0 ? Number(entry.quantity) : 1;
  const perUnit = {
    kcal: entry.kcal === null || entry.kcal === undefined ? null : entry.kcal / startQty,
    protein: entry.proteinG === null || entry.proteinG === undefined ? null : entry.proteinG / startQty,
    carbs: entry.carbsG === null || entry.carbsG === undefined ? null : entry.carbsG / startQty,
    fat: entry.fatG === null || entry.fatG === undefined ? null : entry.fatG / startQty,
  };

  // Only offered when macros are on. Adding three more fields to every edit
  // row for someone tracking calories alone would be pure clutter.
  const macroInputs = {};
  if (currentUser?.macroTargets) {
    for (const key of ["protein", "carbs", "fat"]) {
      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.step = "1";
      input.placeholder = "g";
      input.value = entry[`${key}G`] ?? "";
      macroInputs[key] = input;
    }
  }

  function currentQty() {
    const value = Number(qtyInput.value);
    return Number.isFinite(value) && value > 0 ? value : 1;
  }

  /**
   * Changing the unit does not change any figure — it renames the number.
   *
   * That leaves one problem, and this flag is the answer to it. An entry
   * logged as "1 sandwich, 466 kcal" that you now want to record as "220 g"
   * is the same food described a second way: the calories must not move. But
   * the quantity box scales, so typing 220 into it would ask for 220 sandwiches
   * and bill you 102,520 kcal.
   *
   * So a unit change puts the box into stating-the-amount mode until you leave
   * it: every keystroke redefines what one unit costs and the totals sit
   * still. There is a caption under the field saying exactly that while it is
   * happening, because a mode you cannot see is a trap.
   */
  let restating = false;

  function figuresInBoxes() {
    const kcal = kcalInput.value === "" ? null : Number(kcalInput.value);
    const out = { kcal: Number.isFinite(kcal) ? kcal : null };
    for (const key of ["protein", "carbs", "fat"]) {
      const input = macroInputs[key];
      const typed = !input || input.value === "" ? null : Number(input.value);
      out[key] = typed !== null && Number.isFinite(typed) ? typed : null;
    }
    return out;
  }

  qtyInput.addEventListener("input", () => {
    const qty = currentQty();
    if (restating) {
      // The totals stay exactly as typed; only the per-unit rate moves.
      const totals = figuresInBoxes();
      for (const key of ["kcal", "protein", "carbs", "fat"]) {
        perUnit[key] = totals[key] === null ? null : totals[key] / qty;
      }
      return;
    }
    if (perUnit.kcal !== null) kcalInput.value = Math.round(perUnit.kcal * qty);
    for (const key of ["protein", "carbs", "fat"]) {
      const input = macroInputs[key];
      if (input && perUnit[key] !== null) input.value = Math.round(perUnit[key] * qty * 10) / 10;
    }
  });

  // Typing over a figure redefines what one of them costs, so a later quantity
  // change scales from the new number rather than reverting to the old one.
  kcalInput.addEventListener("input", () => {
    const typed = kcalInput.value === "" ? null : Number(kcalInput.value);
    perUnit.kcal = typed === null || !Number.isFinite(typed) ? null : typed / currentQty();
  });
  for (const key of ["protein", "carbs", "fat"]) {
    const input = macroInputs[key];
    if (!input) continue;
    input.addEventListener("input", () => {
      const typed = input.value === "" ? null : Number(input.value);
      perUnit[key] = typed === null || !Number.isFinite(typed) ? null : typed / currentQty();
    });
  }

  // Changing the tag is the other half of having one. Only offered when tags
  // are switched on, for the same reason the row only shows one then.
  let mealSelect = null;
  if (mealTagsOn()) {
    mealSelect = document.createElement("select");
    for (const option of [{ value: "", label: "No meal" }, ...MEAL_TAG_SLOTS.map((slot) => ({ value: slot, label: mealTagName(slot) }))]) {
      const opt = document.createElement("option");
      opt.value = option.value;
      opt.textContent = option.label;
      mealSelect.appendChild(opt);
    }
    mealSelect.value = entryMealType(entry) ?? "";
  }

  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.value = toDateInputValue(entry.timestamp);

  // On the rollover day an entry's timestamp determines which week it falls in
  // (before the rollover hour → last week; at/after → this week). Show a plain
  // selector so the user can move it without having to know what time to pick.
  const weekSelect = document.createElement("select");
  weekSelect.className = "week-select";
  const lastWeekOpt = document.createElement("option");
  lastWeekOpt.value = "last";
  lastWeekOpt.textContent = "Last week";
  const thisWeekOpt = document.createElement("option");
  thisWeekOpt.value = "current";
  thisWeekOpt.textContent = "This week";
  weekSelect.append(lastWeekOpt, thisWeekOpt);

  function updateWeekSelectVisibility() {
    weekSelect.hidden = !isRolloverDay(dateInput.value);
    if (!weekSelect.hidden) {
      const entryHour = new Date(entry.timestamp).getHours();
      weekSelect.value = entryHour < userWeekStartHour ? "last" : "current";
    }
  }
  updateWeekSelectVisibility();
  dateInput.addEventListener("input", updateWeekSelectVisibility);

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.textContent = "Save";
  saveBtn.addEventListener("click", async () => {
    // Everything in the boxes is already the total for the whole entry, scaled
    // as the quantity was changed, so it all goes as it stands. Nothing is
    // left for the server to work out.
    const body = {
      label: labelInput.value.trim(),
      kcal: kcalInput.value === "" ? null : Number(kcalInput.value),
      quantity: currentQty(),
      // Null, not omitted: choosing "just a number" is a decision to clear the
      // unit, and an omitted field would leave the old one in place.
      unitLabel: currentUnit || null,
      date: dateInput.value,
    };
    for (const key of ["protein", "carbs", "fat"]) {
      const input = macroInputs[key];
      if (!input) continue;
      body[`${key}G`] = input.value === "" ? null : Number(input.value);
    }
    // Null, not omitted: "No meal" is an answer to be saved, not a question
    // left blank for the clock to answer again.
    if (mealSelect) body.mealType = mealSelect.value === "" ? null : mealSelect.value;
    if (isRolloverDay(dateInput.value)) {
      body.hour = weekSelect.value === "last"
        ? Math.max(0, userWeekStartHour - 1)
        : userWeekStartHour;
    }
    await fetch(`/api/entries/${entry.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    refreshCurrentView();
  });

  // Cancel, because until now the only ways out of an edit were saving it or
  // reloading the page.
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "ghost-sm";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => refreshCurrentView());

  // The macro boxes are part of the same grid rather than a separate row
  // alongside it — as siblings of a flex parent they were being laid out
  // beside the other fields instead of under them, which is what made the
  // form look like two unrelated halves.
  // The amount: a number and the unit it is counted in, as one field. They are
  // two halves of one answer — "220" means nothing without "g" — so they sit
  // in one box rather than as two controls that happen to be adjacent.
  const amountRow = document.createElement("div");
  amountRow.className = "amount-row";
  const unitSelect = buildUnitSelect(
    // Read live rather than captured: renaming "sandwich" to "pizza" and then
    // opening the picker should offer slices.
    () => labelInput.value,
    currentUnit,
    (unit) => {
      currentUnit = unit ?? "";
      Object.assign(qtyInput, unitStep(currentUnit));
      amountField.querySelector(".entry-edit-caption").textContent = amountCaption(currentUnit);
      // Every figure stays exactly where it is; what moves is what the number
      // beside them means. See the comment on `restating` above.
      restating = true;
      restateHint.hidden = false;
      qtyInput.focus();
      qtyInput.select();
    },
  );
  amountRow.append(qtyInput, unitSelect);

  const restateHint = document.createElement("p");
  restateHint.className = "amount-hint";
  restateHint.textContent = "Set how much this was — the calories stay as they are.";
  restateHint.hidden = true;
  // Leaving the box ends the restatement: from here a quantity change means
  // "more of the same" again, and scales.
  qtyInput.addEventListener("blur", () => {
    restating = false;
    restateHint.hidden = true;
  });

  const amountField = editField(amountCaption(currentUnit), amountRow);
  amountField.appendChild(restateHint);

  editRow.append(
    editField("Item", labelInput, "full"),
    editField("Calories", kcalInput),
    amountField,
  );
  for (const key of ["protein", "carbs", "fat"]) {
    if (macroInputs[key]) editRow.appendChild(editField(`${MACRO_LABELS[key]} (g)`, macroInputs[key], "third"));
  }
  if (mealSelect) editRow.appendChild(editField("Meal", mealSelect, "half"));
  editRow.appendChild(editField("Date", dateInput, mealSelect ? "half" : "full"));
  // Only on a rollover day, when an entry genuinely could belong to either
  // week and the date alone can't say which.
  const weekField = editField("Counts toward", weekSelect, "full");
  weekField.hidden = weekSelect.hidden;
  dateInput.addEventListener("input", () => { weekField.hidden = weekSelect.hidden; });
  editRow.appendChild(weekField);

  const actions = document.createElement("div");
  actions.className = "entry-edit-actions";
  actions.append(cancelBtn, saveBtn);

  const wrap = document.createElement("div");
  wrap.className = "entry-edit";
  wrap.append(editRow, actions);
  row.appendChild(wrap);
}

/**
 * Deleting with an Undo, rather than with a question.
 *
 * A dialog asking "Delete? There's no undo" is the app protecting itself from
 * a mis-tap by taxing every deliberate one. The row goes at once and a toast
 * offers it back for five seconds, which costs nothing when you meant it and
 * one tap when you didn't.
 *
 * The request itself waits out those five seconds, so Undo has nothing to
 * restore — the row was never gone. Anything that would redraw the list in
 * the meantime (loadToday, loadWeekData), another delete, or the page going
 * away sends it early, so the hidden row can't come back on a refresh and a
 * closed tab can't leave it un-deleted.
 */
function flushPendingDelete({ keepalive = false } = {}) {
  return pendingDelete ? pendingDelete.commit({ keepalive }) : Promise.resolve();
}

function deleteWithUndo({ url, rows, message, refresh }) {
  flushPendingDelete();
  haptic();
  const rowList = [...rows].filter((row) => row.isConnected);
  collapseRows(rowList).then(() => {
    for (const row of rowList) row.hidden = true;
  });

  const pending = { done: false, timer: null };
  pending.commit = async ({ keepalive = false } = {}) => {
    if (pending.done) return;
    pending.done = true;
    clearTimeout(pending.timer);
    if (pendingDelete === pending) pendingDelete = null;
    try {
      await fetch(url, { method: "DELETE", keepalive });
    } catch {
      // Offline: the refresh that follows puts the row back, which is the truth.
    }
  };
  pending.timer = setTimeout(async () => {
    await pending.commit();
    refresh();
  }, 5000);
  pendingDelete = pending;

  showToast(message, {
    actionLabel: "Undo",
    duration: 5000,
    onAction: () => {
      if (pending.done) return;
      pending.done = true;
      clearTimeout(pending.timer);
      if (pendingDelete === pending) pendingDelete = null;
      refresh();
    },
  });
}

window.addEventListener("pagehide", () => flushPendingDelete({ keepalive: true }));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") flushPendingDelete({ keepalive: true });
});

function deleteEntry(entry) {
  deleteWithUndo({
    url: `/api/entries/${entry.id}`,
    rows: document.querySelectorAll(`.entry-row[data-id="${entry.id}"]`),
    message: entry.label ? `Deleted “${entry.label}”` : "Entry deleted",
    refresh: refreshCurrentView,
  });
}

/**
 * Adding something to today from the diary, or from the food library.
 *
 * These used to write straight through: one tap and yesterday's entry was on
 * today at exactly the figures it had then. That is right when it was the same
 * plate of food and wrong the rest of the time — 40g of oats one morning and
 * 60g the next is the same entry at a different amount, and copying it silently
 * logged a figure nobody chose.
 *
 * So they go through the confirm sheet instead, which already knows how to
 * rescale a row by its quantity. One extra tap when the amount is the same,
 * and the only way to get it right when it isn't.
 *
 * Nothing here costs a model call: the figures are already known.
 */
function openRepeatSheet(items, { title, note } = {}) {
  openConfirmSheet({
    items: items.map((item) => ({
      label: item.label,
      kcal: item.kcal,
      proteinG: item.proteinG,
      carbsG: item.carbsG,
      fatG: item.fatG,
      fibreG: item.fibreG,
      sugarG: item.sugarG,
      satFatG: item.satFatG,
      saltG: item.saltG,
      quantity: item.quantity ?? 1,
      unitLabel: item.unitLabel ?? null,
    })),
    // Not "ai": these figures were approved once already, and re-approving
    // them doesn't make them a fresh guess.
    source: "manual",
    // Today, full stop — not loggingDate().
    //
    // Every button that reaches this sheet says "Add to today", and two of
    // the three are on screens where the Today screen isn't even visible:
    // the week diary and the food library. loggingDate() reports the day the
    // *Today screen* is parked on, so stepping Today back one day and then
    // going to My Week meant "Add to today" silently filed to yesterday —
    // confirmed, saved, and nowhere to be seen on today.
    //
    // Null rather than a computed date: the server stamps `new Date()` when
    // no date arrives, which is the same answer without this file having to
    // agree with the server about which timezone the day turns over in.
    date: null,
    mealType: chosenMealTag(),
    sourceLabel: title ?? "From your diary",
    note: note ?? "Change the amount if it was different, then log it.",
  });
}

/**
 * Repeats several entries onto today, as one meal again.
 *
 * The whole group goes into the sheet together, so each row's amount can be
 * adjusted on its own — half the rice, all the chicken — which is what
 * repeating a meal a week later usually means.
 */
function repeatEntries(entries, name) {
  openRepeatSheet(entries, {
    title: name || "From your diary",
    note: "Change any amounts that were different, then log it.",
  });
}

function repeatEntry(entry) {
  openRepeatSheet([entry]);
}

// ── What plan you're on, and what's left of it ──────────────────────────────
//
// A limit you discover by being refused is a limit that feels like a fault, so
// the allowance is visible before it runs out — but only once it starts
// mattering. A counter sitting there all day is a nag; one that appears with
// three left is information.
//
// The money never appears here. What an account costs to run is the operator's
// business, and "you have used 43p of your £2" is both a strange thing to tell
// a customer and an invitation to game it.

const planCardEl = document.getElementById("plan-card");
const planNameEl = document.getElementById("plan-name");
const planPriceEl = document.getElementById("plan-price");
const planUsageEl = document.getElementById("plan-usage");
const planOptionsEl = document.getElementById("plan-options");
const planAllowanceEl = document.getElementById("plan-allowance");

/** Where the allowance stops being background and starts being news. */
const ALLOWANCE_WARN_AT = 3;

let currentPlan = null;

/**
 * Which way the plan picker is currently quoting.
 *
 * Kept out of localStorage on purpose: it isn't a preference, it's a question
 * being asked once at the moment of deciding, and remembering last month's
 * answer would quietly decide it again.
 */
let planInterval = "monthly";

function priceText(pence) {
  return pence === 0 ? "Free" : `£${(pence / 100).toFixed(2)}/mo`;
}

/**
 * The price of a plan at the interval on show.
 *
 * A year is quoted as the year, not as a per-month figure — the year is what
 * gets charged, and a "/mo" on a bill that arrives once is the small print
 * everybody resents afterwards.
 */
function planPriceAt(plan, interval) {
  if (plan.pricePence === 0) return "Free";
  if (interval === "yearly" && plan.yearlyPence !== null) {
    return `£${(plan.yearlyPence / 100).toFixed(2)}/yr`;
  }
  return priceText(plan.pricePence);
}

/** What a year saves, said as months rather than as a percentage. */
function yearlySaving(plan) {
  if (plan.pricePence === 0 || plan.yearlyPence === null) return null;
  const months = Math.round((plan.pricePence * 12 - plan.yearlyPence) / plan.pricePence);
  if (months < 1) return null;
  return months === 1 ? "1 month free" : `${months} months free`;
}

/**
 * Hides what this plan can't reach.
 *
 * The server refuses these on its own — this is not the security boundary,
 * and it isn't trying to be. It is the difference between a control that
 * isn't there and a control that is there and says no: the second one reads
 * as the app being broken, and you only find out after you have taken the
 * photograph.
 *
 * Two shapes, and the difference matters:
 *
 *   Recording something new is gated; reading what is already recorded never
 *   is. So the measurements and progress-photo cards stay exactly where they
 *   are with all their history — it is the "+ Add" that goes. An account that
 *   logged a waist every week for six months can still see and export every
 *   one of them on any plan.
 *
 *   A card that is purely computed (the eating window) has no history of its
 *   own to protect, so the whole card goes.
 *
 * Anything the server didn't send a flag for is treated as allowed, so an
 * older cached copy of /api/plan degrades to the app it already was rather
 * than to a locked one.
 */
function applyPlanGates(plan) {
  const allowed = (name) => plan[name] !== false;

  const hide = (el, ok) => { if (el) el.hidden = !ok; };
  const gate = (el, ok) => {
    if (!el) return;
    el.hidden = !ok;
    let note = el.nextElementSibling?.classList.contains("plan-gate") ? el.nextElementSibling : null;
    if (ok) {
      note?.remove();
      return;
    }
    if (note) return;
    note = document.createElement("button");
    note.type = "button";
    note.className = "plan-gate";
    note.innerHTML = `${ICONS.lock}<span>See plans</span>`;
    note.addEventListener("click", () => openSettingsSection(planCardEl));
    el.after(note);
  };

  // Logging by photo. The user's own log-method preference also hides this
  // (see applyLogMethods), so read both rather than fighting over one flag.
  if (photoLabelEl) {
    const wanted = !photoLabelEl.dataset.methodOff;
    photoLabelEl.hidden = !(allowed("photo") && wanted);
  }

  // Live features: the control that turns them on is what needs the plan.
  // Anyone who already had one running keeps it — the server gates changing
  // the setting, not holding it.
  hide(settingsEatingWindow?.closest(".settings-field"), allowed("fasting"));
  const ketoRow = ketoOnBtn?.closest(".settings-field");
  hide(ketoRow, allowed("keto"));

  // Records: the history stays, the "add" goes — and in its place a way to
  // the plans, so a card that can't take a new record says why rather than
  // just being a tip with nothing to do.
  gate(measurementToggle, allowed("measurements"));
  gate(progressPhotoInput?.closest(".photo-label"), allowed("progressPhotos"));

  // Purely computed, so nothing of the user's is behind it.
  hide(document.getElementById("eating-window-card"), allowed("eatingWindow"));
  hide(openReviewBtn, allowed("weeklyReview"));
}

async function loadPlan() {
  try {
    const res = await fetch("/api/plan");
    if (!res.ok) throw new Error();
    currentPlan = await res.json();
    renderPlan();
  } catch {
    // The diary works without knowing the plan. Failing quietly is right:
    // there is nothing the person could do about it, and a banner about
    // billing on a screen they came to log lunch on is worse than silence.
    planCardEl.hidden = true;
    planAllowanceEl.hidden = true;
  }
  // Until now the controls a plan can hold back were held back for everyone
  // (see "plan-pending" in style.css); from here applyPlanGates has the say,
  // or, if the plan couldn't be read, nothing is held back at all.
  document.documentElement.classList.remove("plan-pending");
}

function renderPlan() {
  if (!currentPlan) return;
  const { plan, estimates, monthlyCapReached } = currentPlan;

  planCardEl.hidden = false;
  planNameEl.textContent = plan.name;
  // The monthly price for now; renderPlanOptions corrects it to the yearly
  // one once it has read which way this account is actually billed. Set here
  // as well so the card is never briefly blank on a slow connection.
  planPriceEl.textContent = priceText(plan.pricePence);
  planUsageEl.textContent = monthlyCapReached
    ? "This month's AI estimates are used up. Search, barcodes and your saved meals still work."
    : `${estimates.remaining} of ${estimates.allowance} AI estimates left today.`;

  renderPlanOptions(plan.id);
  renderAds(currentPlan.ads);
  applyPlanGates(plan);
  renderWhoopPromo(currentPlan.promotion);

  // The line under the log button: silent until it isn't.
  const low = !monthlyCapReached && estimates.remaining <= ALLOWANCE_WARN_AT;
  planAllowanceEl.hidden = !(low || monthlyCapReached);
  if (monthlyCapReached) {
    planAllowanceEl.textContent = "No AI estimates left this month — search and barcodes still work.";
  } else if (low) {
    planAllowanceEl.textContent = estimates.remaining === 0
      ? "No AI estimates left today — search and barcodes still work."
      : `${estimates.remaining} AI ${estimates.remaining === 1 ? "estimate" : "estimates"} left today.`;
  }
}

/**
 * The WHOOP promotion note in Settings, while there is one.
 *
 * The server decides whether it is running, so this never has to know the
 * date or do its own arithmetic — when the promotion ends, `promotion` comes
 * back null and the note disappears without anybody deploying anything.
 *
 * It says what it is and when it stops, in that order. A note that only says
 * "free right now" leaves someone to find out the hard way; one that names
 * the date is a thing they can plan around, and it is the same sentence the
 * launch post makes, which is the point.
 */
function renderWhoopPromo(promotion) {
  if (!whoopPromoNote) return;
  if (!promotion || promotion.feature !== "health") {
    whoopPromoNote.hidden = true;
    whoopPromoNote.textContent = "";
    return;
  }
  const ends = new Date(promotion.endsAt);
  whoopPromoNote.hidden = false;
  whoopPromoNote.textContent =
    `WHOOP is free on every plan until ${promoDateFmt.format(ends)}, after which it goes back to being part of Pro. Anything already synced stays in your diary.`;
}

/** "21 October" — the date the promotion ends, as somebody would say it. */
const promoDateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/London",
});

/**
 * The monthly/yearly switch.
 *
 * A radio group rather than two buttons, because that is what it is: one
 * choice with two answers, and a screen reader should hear it that way.
 */
function buildIntervalToggle(currentId) {
  const wrap = document.createElement("div");
  wrap.className = "plan-interval";
  wrap.setAttribute("role", "radiogroup");
  wrap.setAttribute("aria-label", "Billing period");

  for (const [interval, label] of [["monthly", "Monthly"], ["yearly", "Yearly"]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "plan-interval-option";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(planInterval === interval));
    button.textContent = label;
    button.addEventListener("click", () => {
      if (planInterval === interval) return;
      planInterval = interval;
      // Re-rendering the whole block rather than patching each price keeps
      // one code path deciding what is shown, buttons and notes included.
      renderPlanOptions(currentId);
    });
    wrap.appendChild(button);
  }
  return wrap;
}

/** The plans above this one, as what they add rather than as a price list. */
async function renderPlanOptions(currentId) {
  planOptionsEl.innerHTML = "";
  try {
    const [catalogueRes, billingRes] = await Promise.all([
      fetch("/api/plan/catalogue"),
      fetch("/api/billing/status"),
    ]);
    if (!catalogueRes.ok) return;
    const { plans } = await catalogueRes.json();
    const billing = billingRes.ok ? await billingRes.json() : { purchasable: {}, canManage: false };
    const index = plans.findIndex((p) => p.id === currentId);
    const upgrades = plans.slice(index + 1);

    // Quote what this account actually pays. A yearly subscriber shown
    // "£9.99/mo" is being told the wrong number and the wrong frequency.
    const own = plans[index];
    if (own && billing.interval) planPriceEl.textContent = planPriceAt(own, billing.interval);

    /** The intervals this deployment has a Stripe price for, for one plan. */
    const intervalsFor = (id) => billing.purchasable?.[id] ?? [];
    const anyPlanOffers = (interval) => upgrades.some((p) => intervalsFor(p.id).includes(interval));

    // Somewhere to cancel, change card or see invoices. Stripe's own portal
    // does all of that properly, and a half-built copy of it here would be a
    // worse one that also has to be kept in step with their billing rules.
    if (billing.canManage) {
      const manage = document.createElement("button");
      manage.type = "button";
      manage.className = "ghost-sm plan-manage";
      manage.textContent = "Manage subscription";
      manage.addEventListener("click", () => openBillingPortal(manage));
      planOptionsEl.appendChild(manage);
    }

    // Monthly or yearly, offered only where both are actually sellable.
    // Half a toggle is worse than none: a switch that reveals a plan you
    // can't buy is a dead end dressed up as a choice.
    if (anyPlanOffers("monthly") && anyPlanOffers("yearly")) {
      planOptionsEl.appendChild(buildIntervalToggle(currentId));
    } else if (!anyPlanOffers(planInterval)) {
      // Nothing sells at the remembered interval — quote the one that does,
      // rather than pricing everything in a currency of no button.
      planInterval = anyPlanOffers("yearly") ? "yearly" : "monthly";
    }

    for (const plan of upgrades) {
      const intervals = intervalsFor(plan.id);
      const row = document.createElement("div");
      row.className = "plan-option";

      const head = document.createElement("div");
      head.className = "plan-option-head";
      const name = document.createElement("span");
      name.className = "plan-option-name";
      name.textContent = plan.name;
      const price = document.createElement("span");
      price.className = "plan-option-price";
      price.textContent = planPriceAt(plan, planInterval);
      head.append(name, price);

      const tagline = document.createElement("p");
      tagline.className = "plan-option-tagline";
      tagline.textContent = plan.tagline;

      const list = document.createElement("ul");
      list.className = "plan-option-list";
      for (const line of plan.highlights) {
        const li = document.createElement("li");
        li.textContent = line;
        list.appendChild(li);
      }

      row.append(head, tagline, list);

      // What a year saves, on the year's own terms. Said as free months
      // because that is a number somebody can hold in their head; "17% off"
      // is the same saving and lands as nothing.
      const saving = planInterval === "yearly" ? yearlySaving(plan) : null;
      if (saving && intervals.includes("yearly")) {
        const badge = document.createElement("span");
        badge.className = "plan-option-saving";
        badge.textContent = saving;
        row.appendChild(badge);
      }

      // After the list, not before it: the button is what you press once the
      // plan has made its case. Only offered where this deployment actually
      // has a Stripe price for it — a button that leads to "that plan isn't
      // available" is worse than no button.
      if (intervals.includes(planInterval)) {
        const buy = document.createElement("button");
        buy.type = "button";
        buy.className = "plan-buy";
        buy.textContent = `Get ${plan.name}`;
        buy.addEventListener("click", () => startCheckout(plan.id, planInterval, buy));
        row.appendChild(buy);
      } else if (intervals.length > 0) {
        // Sellable, just not this way round. Says which rather than leaving
        // a plan sitting there with no way to buy it and no reason given.
        const only = document.createElement("p");
        only.className = "plan-option-only";
        only.textContent = intervals.includes("monthly") ? "Monthly only." : "Yearly only.";
        row.appendChild(only);
      }

      planOptionsEl.appendChild(row);
    }

    // Said once at the bottom rather than stamped on every price. The prices
    // are VAT-inclusive, so the figure above is what gets charged — which is
    // the whole point of saying it: nothing is added at the last step.
    if (planOptionsEl.querySelector(".plan-buy")) {
      const note = document.createElement("p");
      note.className = "plan-tax-note";
      note.textContent = "Prices include VAT. No surprises at checkout.";
      planOptionsEl.appendChild(note);
    }
  } catch {
    // Same reasoning as loadPlan: nothing useful to say about it.
  }
}

/**
 * Says what happened after a trip to Stripe, then tidies the URL.
 *
 * Deliberately says "will appear shortly" rather than claiming the plan is
 * live: the plan changes when Stripe's webhook arrives, which is usually
 * immediate but is not this redirect. Telling someone they are on Pro and
 * then showing them Free would be worse than asking them to wait a moment.
 */
function handleBillingRedirect() {
  const params = new URLSearchParams(window.location.search);
  const billing = params.get("billing");
  if (!billing) return;

  if (billing === "done") {
    showToast("Payment taken — your new plan will appear in a moment.");
    // Stripe's webhook and this redirect race, and the webhook usually wins.
    // One look a few seconds later covers the times it doesn't.
    setTimeout(loadPlan, 4000);
  } else if (billing === "cancelled") {
    showToast("Checkout cancelled — nothing was charged.");
  }

  params.delete("billing");
  const query = params.toString();
  window.history.replaceState({}, "", window.location.pathname + (query ? `?${query}` : ""));
}

// ── Invites ─────────────────────────────────────────────────────────────────
//
// The offer is the same on both sides and the app says so plainly: the person
// invited gets their first month free, and the person who invited them gets a
// month back when that first month is actually paid for. See src/referrals.ts
// for why it is built to pay on a payment rather than on a signup.
//
// The code is stored per-device rather than per-session because the gap
// between following a link and finishing a sign-up runs through an email
// confirmation, a Google account chooser and, often, a different day.

const REFERRAL_KEY = "referralCode";

const referralCardEl = document.getElementById("referral-card");
const referralRewardEl = document.getElementById("referral-reward");
const referralPitchEl = document.getElementById("referral-pitch");
const referralCodeEl = document.getElementById("referral-code");
const referralShareBtn = document.getElementById("referral-share");
const referralNoteEl = document.getElementById("referral-note");
const referralStatsEl = document.getElementById("referral-stats");
const authInviteEl = document.getElementById("auth-invite");

/**
 * Takes ?ref= off the URL and keeps it.
 *
 * Stripped from the address bar for the same reason the billing params are:
 * a code left in the URL gets bookmarked, shared onward, and re-applied to
 * somebody who was never invited. The stored copy is what the sign-up uses.
 */
function captureReferral() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("ref");
  if (!code) return;

  try {
    localStorage.setItem(REFERRAL_KEY, code.trim().slice(0, 32));
  } catch {
    // Private browsing. The invite is lost, which costs a free month and
    // nothing else — not a reason to stop them signing up.
  }

  params.delete("ref");
  const query = params.toString();
  window.history.replaceState({}, "", window.location.pathname + (query ? `?${query}` : ""));
}

function storedReferral() {
  try {
    return localStorage.getItem(REFERRAL_KEY) || null;
  } catch {
    return null;
  }
}

function clearStoredReferral() {
  try {
    localStorage.removeItem(REFERRAL_KEY);
  } catch {
    // Nothing to do, and nothing that depends on it.
  }
}

/**
 * Names who invited them, on the sign-in card.
 *
 * Silent when the code doesn't resolve. Someone following a stale link is
 * still here to sign up, and "that invite isn't valid" is a bad first thing
 * for an app to say to a new person.
 */
async function showInviteBanner() {
  const code = storedReferral();
  if (!code) return;
  try {
    const res = await fetch(`/api/referrals/invite/${encodeURIComponent(code)}`);
    if (!res.ok) return;
    const invite = await res.json();
    if (!invite.valid) return;
    authInviteEl.textContent = `${invite.name} invited you — your first month of Plus or Pro is free.`;
    authInviteEl.hidden = false;
    // Straight to the sign-up form: someone arriving on an invite has no
    // account to log into, and making them find the toggle first is a step
    // between them and the thing they were invited to.
    setAuthMode("signup");
  } catch {
    // Offline, most likely. The code is still stored and still counts.
  }
}

async function loadReferrals() {
  try {
    const res = await fetch("/api/referrals");
    if (!res.ok) throw new Error();
    renderReferrals(await res.json());
  } catch {
    referralCardEl.hidden = true;
  }
}

function poundsText(pence) {
  return `£${(pence / 100).toFixed(2)}`;
}

function renderReferrals(referral) {
  // No card processor means no free month to give and no credit to pay it
  // with. A card offering both would be a card making a promise the server
  // can't keep.
  if (!referral.configured || !referral.code) {
    referralCardEl.hidden = true;
    return;
  }
  referralCardEl.hidden = false;

  referralRewardEl.textContent = referral.capReached
    ? "Thank you"
    : `${poundsText(referral.nextRewardPence)} each`;

  referralPitchEl.textContent = referral.capReached
    ? `You've been rewarded for ${referral.rewardCap} invites, which is the most the scheme pays. Your link still works — it just stops earning here.`
    : `They get their first ${referral.trialDays} days free. You get ${poundsText(referral.nextRewardPence)} off your next bill once they've paid for their first month.`;

  referralCodeEl.textContent = referral.code;
  referralShareBtn.dataset.url = referral.url ?? "";

  referralStatsEl.innerHTML = "";
  const stats = [
    ["Invited", String(referral.invited)],
    ["Subscribed", String(referral.converted)],
    ["Earned", poundsText(referral.earnedPence)],
  ];
  for (const [label, value] of stats) {
    const cell = document.createElement("div");
    cell.className = "referral-stat";
    const figure = document.createElement("span");
    figure.className = "referral-stat-value";
    figure.textContent = value;
    const caption = document.createElement("span");
    caption.className = "referral-stat-label";
    caption.textContent = label;
    cell.append(figure, caption);
    referralStatsEl.appendChild(cell);
  }

  // Their own free month, if they were invited and haven't used it. Told here
  // rather than at the checkout, where finding out is too late to be an offer.
  referralNoteEl.hidden = !referral.trialWaiting;
  if (referral.trialWaiting) {
    referralNoteEl.textContent = `You were invited, so your first ${referral.trialDays} days on Plus or Pro are free.`;
  }
}

referralShareBtn?.addEventListener("click", async () => {
  const url = referralShareBtn.dataset.url;
  if (!url) return;

  // The share sheet where there is one, because a link shared from it lands
  // in a message with the sender's name on it — which is most of what makes a
  // referral work. Clipboard everywhere else.
  if (navigator.share) {
    try {
      await navigator.share({
        title: "QuicKcals",
        text: "I use this to keep a food diary — your first month is free on me.",
        url,
      });
      return;
    } catch {
      // Dismissed, or refused. Fall through to the copy, which always works.
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    showToast("Invite link copied");
  } catch {
    showToast("Couldn't copy — the link is on your invite card");
  }
});

// ── The admin screen ────────────────────────────────────────────────────────
//
// Only rendered for an admin, and the server 404s the whole API for anyone
// else — so hiding it here is a convenience, not the protection.
//
// It shows the money, which nothing else in the app does. That is deliberate:
// what an account costs to serve is the operator's business, and the person
// using the app should never be shown a running total of themselves.

const adminScreen = document.getElementById("admin-screen");
const adminTabBtn = document.querySelector('.tab-btn[data-nav="admin"]');
const adminCardEl = document.getElementById("admin-card");
const adminSummaryEl = document.getElementById("admin-summary");
const adminUsersEl = document.getElementById("admin-users");
const adminErrorEl = document.getElementById("admin-error");
const adminRefreshBtn = document.getElementById("admin-refresh");
const adminSignupsOpenBtn = document.getElementById("admin-signups-open");
const adminSignupsClosedBtn = document.getElementById("admin-signups-closed");

const PLAN_ORDER = ["free", "plus", "pro"];

/**
 * Shows or hides the Admin tab for whoever is signed in.
 *
 * Called on sign-in rather than on navigation: the tab has to be there before
 * anybody can tap it, and an account that is not an admin should never see it
 * at all. The server 404s every /api/admin route regardless, so this is about
 * not showing somebody a door they can't open.
 */
function syncAdminTab() {
  if (adminTabBtn) adminTabBtn.hidden = !currentUser?.isAdmin;
}

async function loadAdmin() {
  if (!currentUser?.isAdmin) return;
  try {
    const res = await fetch("/api/admin/overview");
    if (!res.ok) throw new Error();
    renderAdmin(await res.json());
    adminErrorEl.hidden = true;
  } catch {
    adminErrorEl.textContent = "Couldn't load that.";
    adminErrorEl.hidden = false;
  }
}

function statTile(value, caption) {
  const cell = document.createElement("div");
  cell.className = "admin-stat";
  const number = document.createElement("span");
  number.className = "admin-stat-number";
  number.textContent = value;
  const label = document.createElement("span");
  label.className = "admin-stat-caption";
  label.textContent = caption;
  cell.append(number, label);
  return cell;
}

function renderAdmin(data) {
  adminErrorEl.hidden = true;
  adminSummaryEl.innerHTML = "";

  const margin = data.month.marginPence;
  adminSummaryEl.append(
    statTile(data.month.cost, "AI this month"),
    // "Subscriptions", not "plans": the figure is money that arrives, and
    // plenty of accounts are on a plan without any money arriving.
    statTile(`£${(data.month.revenuePence / 100).toFixed(2)}`, "subscriptions"),
    statTile(`${margin < 0 ? "-" : ""}£${Math.abs(margin / 100).toFixed(2)}`, "margin"),
    statTile(String(data.month.calls), "calls"),
  );
  // The one number the whole pricing structure exists to keep positive.
  adminSummaryEl.lastElementChild?.previousElementSibling
    ?.classList.toggle("admin-stat--bad", margin < 0);

  adminSignupsOpenBtn.classList.toggle("meal-kind-btn--active", data.signupsOpen);
  adminSignupsClosedBtn.classList.toggle("meal-kind-btn--active", !data.signupsOpen);

  adminUsersEl.innerHTML = "";

  // Who is on each plan, and how many of them are paying for it. Those are
  // different numbers and only one of them is income — the operator's own
  // account is on Pro and has never paid a penny for it.
  const counts = document.createElement("p");
  counts.className = "muted admin-counts";
  counts.textContent = data.plans
    .map((p) => {
      if (p.users === 0) return null;
      const extras = [
        p.paying ? `${p.paying} paying` : null,
        p.comped ? `${p.comped} comped` : null,
        p.lapsed ? `${p.lapsed} lapsed` : null,
      ].filter(Boolean);
      // Free has no paying/comped split to make, so it just gets a count.
      return extras.length ? `${p.users} ${p.name} (${extras.join(", ")})` : `${p.users} ${p.name}`;
    })
    .filter(Boolean)
    .join(" · ");
  adminUsersEl.appendChild(counts);

  for (const user of data.users) adminUsersEl.appendChild(adminUserRow(user));
}

function adminUserRow(user) {
  const row = document.createElement("div");
  row.className = `admin-user${user.atCap ? " admin-user--at-cap" : ""}`;

  const name = document.createElement("div");
  name.className = "admin-user-name";
  name.textContent = user.username;
  if (user.isAdmin) {
    const pill = document.createElement("span");
    pill.className = "admin-pill";
    pill.textContent = "Admin";
    name.appendChild(pill);
  }

  // A word for what this account IS, rather than a raw Stripe status that
  // means nothing at a glance. Only on paid plans: "free" as a badge next to
  // a Free plan dropdown says the same thing twice.
  if (user.kind && user.kind !== "free") {
    const kind = document.createElement("span");
    kind.className = `admin-pill admin-pill--${user.kind}`;
    kind.textContent = { paying: "Paying", comped: "Comped", lapsed: "Lapsed" }[user.kind] ?? user.kind;
    name.appendChild(kind);
  }

  const meta = document.createElement("div");
  meta.className = "admin-user-meta";
  const worth = user.monthlyPence
    ? `£${(user.monthlyPence / 100).toFixed(2)}/mo${user.interval === "year" ? " (yearly)" : ""}`
    : null;
  meta.textContent = [
    `${user.monthCalls} calls`,
    user.monthCost,
    worth,
    user.atCap ? "at cap" : null,
  ].filter(Boolean).join(" · ");

  const select = document.createElement("select");
  select.className = "admin-user-plan";
  select.setAttribute("aria-label", `Plan for ${user.username}`);
  for (const id of PLAN_ORDER) {
    const option = document.createElement("option");
    option.value = id;
    // Named the way the rest of the app names them, not as the raw id.
    option.textContent = id.charAt(0).toUpperCase() + id.slice(1);
    option.selected = user.plan === id;
    select.appendChild(option);
  }
  select.addEventListener("change", () => patchAdminUser(user.id, { plan: select.value }));

  row.append(name, meta, select);
  return row;
}

async function patchAdminUser(id, body) {
  try {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const answer = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(answer.error || "Couldn't change that.");
    showToast("Saved");
    await loadAdmin();
  } catch (error) {
    adminErrorEl.textContent = error.message;
    adminErrorEl.hidden = false;
  }
}

async function setSignups(open) {
  try {
    const res = await fetch("/api/admin/signups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ open }),
    });
    if (!res.ok) throw new Error("Couldn't change sign-ups.");
    showToast(open ? "Sign-ups open" : "Sign-ups closed");
    await loadAdmin();
  } catch (error) {
    adminErrorEl.textContent = error.message;
    adminErrorEl.hidden = false;
  }
}

adminSignupsOpenBtn.addEventListener("click", () => setSignups(true));
adminSignupsClosedBtn.addEventListener("click", () => setSignups(false));
adminRefreshBtn.addEventListener("click", loadAdmin);

// Back goes to Settings rather than Today: Admin is where you end up from
// there, and dumping somebody on the diary is a jarring way to leave a screen
// they opened deliberately.
document.getElementById("admin-back")?.addEventListener("click", () => navTo("settings"));

// ── Suggest an update ───────────────────────────────────────────────────────
//
// Deliberately not a mailto: link. The useful half of a suggestion is the
// context around it — which version they were on, what kind of thing it is,
// who to go back to — and an email loses all three.

/**
 * What the service worker is caching under, which is the closest thing the
 * client has to a build number. Sent with a suggestion because "which version
 * were you on" is most of the answer to "I can't reproduce that".
 */
const APP_VERSION = document.querySelector('meta[name="app-version"]')?.content ?? "unknown";

const suggestBodyEl = document.getElementById("suggest-body");
const suggestSendBtn = document.getElementById("suggest-send");
const suggestNoteEl = document.getElementById("suggest-note");
const suggestErrorEl = document.getElementById("suggest-error");
const suggestKindBtns = {
  idea: document.getElementById("suggest-kind-idea"),
  problem: document.getElementById("suggest-kind-problem"),
  other: document.getElementById("suggest-kind-other"),
};

let suggestKind = "idea";

function setSuggestKind(kind) {
  suggestKind = kind;
  for (const [id, btn] of Object.entries(suggestKindBtns)) {
    btn.classList.toggle("meal-kind-btn--active", id === kind);
  }
}
for (const [id, btn] of Object.entries(suggestKindBtns)) {
  btn.addEventListener("click", () => setSuggestKind(id));
}

suggestSendBtn.addEventListener("click", async () => {
  const body = suggestBodyEl.value.trim();
  suggestErrorEl.hidden = true;
  suggestNoteEl.hidden = true;
  if (body.length < 4) {
    suggestErrorEl.textContent = "Write a sentence or two about what you'd change.";
    suggestErrorEl.hidden = false;
    return;
  }

  suggestSendBtn.disabled = true;
  suggestSendBtn.textContent = "Sending…";
  try {
    const res = await fetch("/api/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: suggestKind, body, appVersion: APP_VERSION }),
    });
    const answer = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(answer.error || "Couldn't send that — please try again.");
    haptic();
    suggestBodyEl.value = "";
    setSuggestKind("idea");
    // Said here rather than as a toast: they are looking at this box, and a
    // toast at the bottom of a long settings screen is a message nobody sees.
    suggestNoteEl.textContent = "Sent — thank you. It goes straight to whoever builds this.";
    suggestNoteEl.hidden = false;
  } catch (error) {
    suggestErrorEl.textContent = error.message;
    suggestErrorEl.hidden = false;
  } finally {
    suggestSendBtn.disabled = false;
    suggestSendBtn.textContent = "Send it";
  }
});

// ── Where people fall out ───────────────────────────────────────────────────
//
// The other admin sections answer what the app costs and earns. This one
// answers why, which is a different question and the one that matters while
// you are still finding out whether any of this works.
//
// Read it as three questions in order, because they have three different
// fixes and only one of them is a marketing problem:
//
//   Are people arriving?      signups per week
//   Do they start?            activated — logged anything at all
//   Do they stay?             still logging — logged in the last week
//   Do they pay?              paying
//
// A week with signups but no activation is an onboarding problem, and pouring
// more traffic in makes it worse rather than better.

const adminFunnelEl = document.getElementById("admin-funnel");
const adminFunnelToggle = document.getElementById("admin-funnel-toggle");

adminFunnelToggle.addEventListener("click", async () => {
  const showing = !adminFunnelEl.hidden;
  adminFunnelEl.hidden = showing;
  adminFunnelToggle.textContent = showing ? "Show" : "Hide";
  if (!showing) await loadFunnel();
});

async function loadFunnel() {
  try {
    const res = await fetch("/api/admin/funnel");
    if (!res.ok) throw new Error();
    renderFunnel(await res.json());
  } catch {
    adminFunnelEl.innerHTML = '<p class="muted">Couldn\'t load that.</p>';
  }
}



// ── Where they came from ────────────────────────────────────────────────────
//
// The report that says which of the things you did actually worked. The funnel
// says how many arrived and how many stayed; this says what to do more of.
const adminSourcesEl = document.getElementById("admin-sources");
const adminSourcesToggle = document.getElementById("admin-sources-toggle");

adminSourcesToggle.addEventListener("click", async () => {
  const showing = !adminSourcesEl.hidden;
  adminSourcesEl.hidden = showing;
  adminSourcesToggle.textContent = showing ? "Show" : "Hide";
  if (!showing) await loadSources();
});

async function loadSources() {
  try {
    const res = await fetch("/api/admin/sources");
    if (!res.ok) throw new Error();
    renderSources(await res.json());
  } catch {
    adminSourcesEl.innerHTML = '<p class="muted">Couldn\'t load that.</p>';
  }
}

function renderSources(data) {
  adminSourcesEl.innerHTML = "";
  const sources = data.sources ?? [];

  if (!sources.length) {
    const none = document.createElement("p");
    none.className = "muted";
    none.textContent = data.unattributed
      ? `No sources recorded yet — ${data.unattributed} account${data.unattributed === 1 ? "" : "s"} predate the tracking.`
      : "No signups yet.";
    adminSourcesEl.appendChild(none);
    return;
  }

  const top = Math.max(1, ...sources.map((s) => s.signups));

  for (const row of sources) {
    const block = document.createElement("div");
    block.className = "admin-source";

    const head = document.createElement("div");
    head.className = "admin-source-head";

    const name = document.createElement("span");
    name.className = "admin-source-name";
    // textContent: a source can be a bare hostname taken from a referrer,
    // which is somebody else's string.
    name.textContent = row.source;

    const bar = document.createElement("span");
    bar.className = "admin-source-bar";
    const fill = document.createElement("span");
    fill.style.width = `${Math.round((row.signups / top) * 100)}%`;
    bar.appendChild(fill);

    const count = document.createElement("span");
    count.className = "admin-source-count";
    // Paying beside signups, because a channel that sends a hundred people who
    // never pay is not the same finding as one that sends ten who do.
    count.textContent = row.paying ? `${row.signups} · ${row.paying} paying` : String(row.signups);

    head.append(name, bar, count);
    block.appendChild(head);

    for (const [label, items] of [["landed on", row.landings], ["campaign", row.campaigns]]) {
      if (!items?.length) continue;
      const line = document.createElement("p");
      line.className = "admin-source-detail";
      line.textContent = `${label}: ${items.map((i) => `${i.name} (${i.count})`).join(", ")}`;
      block.appendChild(line);
    }

    adminSourcesEl.appendChild(block);
  }

  if (data.unattributed) {
    const note = document.createElement("p");
    note.className = "muted admin-source-detail";
    note.textContent = `${data.unattributed} account${data.unattributed === 1 ? "" : "s"} predate the tracking and have no source.`;
    adminSourcesEl.appendChild(note);
  }
}

// ── What people asked for ───────────────────────────────────────────────────
//
// The tally behind the landing page's "what's next" section. Shown here rather
// than on the page itself because a count is social proof once it is large and
// an argument against yourself while it is small — and because this is the only
// audience it is a decision for.
const adminRoadmapEl = document.getElementById("admin-roadmap");
const adminRoadmapToggle = document.getElementById("admin-roadmap-toggle");

adminRoadmapToggle.addEventListener("click", async () => {
  const showing = !adminRoadmapEl.hidden;
  adminRoadmapEl.hidden = showing;
  adminRoadmapToggle.textContent = showing ? "Show" : "Hide";
  if (!showing) await loadRoadmapVotes();
});

async function loadRoadmapVotes() {
  try {
    const res = await fetch("/api/admin/roadmap");
    if (!res.ok) throw new Error();
    renderRoadmapVotes(await res.json());
  } catch {
    adminRoadmapEl.innerHTML = '<p class="muted">Couldn\'t load that.</p>';
  }
}

function renderRoadmapVotes(data) {
  adminRoadmapEl.innerHTML = "";
  const items = data.items ?? [];
  if (!items.length) {
    adminRoadmapEl.innerHTML = '<p class="muted">Nothing on the roadmap yet.</p>';
    return;
  }

  const total = data.totalVotes ?? 0;
  const summary = document.createElement("p");
  summary.className = "muted admin-roadmap-total";
  summary.textContent = `${total} vote${total === 1 ? "" : "s"} so far.`;
  adminRoadmapEl.appendChild(summary);

  // The biggest count sets the bar width, so bars compare items against each
  // other rather than against a total that means nothing on its own.
  const top = Math.max(1, ...items.map((i) => i.votes));

  for (const group of [
    { key: "connect", label: "Things to connect" },
    { key: "feature", label: "Things to build" },
  ]) {
    const rows = items.filter((i) => i.group === group.key);
    if (!rows.length) continue;

    const heading = document.createElement("h4");
    heading.className = "admin-roadmap-group";
    heading.textContent = group.label;
    adminRoadmapEl.appendChild(heading);

    for (const item of rows) {
      const row = document.createElement("div");
      row.className = "admin-roadmap-row";

      const name = document.createElement("span");
      name.className = "admin-roadmap-name";
      name.textContent = item.title;

      const bar = document.createElement("span");
      bar.className = "admin-roadmap-bar";
      const fill = document.createElement("span");
      fill.style.width = `${Math.round((item.votes / top) * 100)}%`;
      bar.appendChild(fill);

      const count = document.createElement("span");
      count.className = "admin-roadmap-count";
      count.textContent = String(item.votes);

      row.append(name, bar, count);
      adminRoadmapEl.appendChild(row);
    }
  }

  const emails = data.emails ?? [];
  const asked = document.createElement("h4");
  asked.className = "admin-roadmap-group";
  asked.textContent = `Asked to be told (${emails.length})`;
  adminRoadmapEl.appendChild(asked);

  if (!emails.length) {
    const none = document.createElement("p");
    none.className = "muted";
    none.textContent = "Nobody yet.";
    adminRoadmapEl.appendChild(none);
    return;
  }

  for (const person of emails) {
    const row = document.createElement("div");
    row.className = "admin-roadmap-email";

    // textContent throughout, because every value below arrives from an
    // endpoint that takes no login. An address is validated on the way in, but
    // the place to be careful about somebody else's text is where it is put on
    // a screen — and this screen belongs to the one account worth attacking.
    const who = document.createElement("span");
    who.textContent = person.email;

    const wanted = document.createElement("span");
    wanted.className = "muted";
    wanted.textContent = (person.items ?? []).join(", ");

    row.append(who, wanted);
    adminRoadmapEl.appendChild(row);
  }
}

/** n out of total, as a percentage, with no division by zero. */
function share(n, total) {
  if (!total) return "—";
  return `${Math.round((n / total) * 100)}%`;
}

function renderFunnel(data) {
  adminFunnelEl.innerHTML = "";
  const { totals, activation, cohorts } = data;

  if (totals.users === 0) {
    adminFunnelEl.innerHTML = '<p class="muted">Nobody has signed up yet.</p>';
    return;
  }

  // The four numbers in the order the questions get asked.
  const summary = document.createElement("div");
  summary.className = "admin-summary";
  summary.append(
    statTile(String(totals.users), "signed up"),
    statTile(share(totals.activated, totals.users), "logged anything"),
    statTile(share(totals.activeLast7, totals.users), "still logging"),
    statTile(share(totals.paying, totals.users), "paying"),
  );
  adminFunnelEl.appendChild(summary);

  // The single most useful line on the screen: people who signed up and never
  // logged a thing. Nothing downstream can be fixed while that number is big.
  const lede = document.createElement("p");
  lede.className = "muted admin-funnel-lede";
  const never = totals.neverLogged;
  // Two separate sentences, because the second one has nothing to say when
  // nobody has started yet — and "— started the same day" is what it said.
  const missing = never === 0
    ? "Everyone who signed up has logged something."
    : `${never} ${never === 1 ? "account" : "accounts"} signed up and never logged anything `
      + `(${share(never, totals.users)}).`;
  const started = totals.activated > 0
    ? ` Of those who did start, ${share(activation.sameDay, totals.activated)} started the same day.`
    : "";
  lede.textContent = missing + started;
  adminFunnelEl.appendChild(lede);

  if (totals.lapsing > 0) {
    const warn = document.createElement("p");
    warn.className = "error admin-funnel-lapsing";
    warn.hidden = false;
    warn.textContent = `${totals.lapsing} paid ${totals.lapsing === 1 ? "account is" : "accounts are"} `
      + "cancelling or unpaid.";
    adminFunnelEl.appendChild(warn);
  }

  const table = document.createElement("table");
  table.className = "admin-plan-grid admin-funnel-table";
  const head = document.createElement("tr");
  for (const label of ["Signed up", "Joined", "Started", "Still here", "Paying"]) {
    const th = document.createElement("th");
    th.textContent = label;
    head.appendChild(th);
  }
  const thead = document.createElement("thead");
  thead.appendChild(head);
  table.appendChild(thead);

  const body = document.createElement("tbody");
  for (const row of cohorts) {
    const tr = document.createElement("tr");
    tr.className = "admin-plan-row";
    const week = document.createElement("th");
    week.scope = "row";
    week.className = "admin-plan-feature";
    // The Monday the cohort signed up in, not a range: short enough to read
    // in a narrow column and unambiguous once you know it's a week.
    week.textContent = new Date(`${row.week}T00:00:00Z`).toLocaleDateString(undefined, {
      day: "numeric", month: "short",
    });
    tr.appendChild(week);
    // Counts, not percentages, for a single week — a cohort of three reading
    // "33%" says far less than it appears to.
    for (const value of [
      row.signups,
      `${row.activated} · ${share(row.activated, row.signups)}`,
      `${row.stillLogging} · ${share(row.stillLogging, row.signups)}`,
      row.paying,
    ]) {
      const td = document.createElement("td");
      td.textContent = String(value);
      tr.appendChild(td);
    }
    body.appendChild(tr);
  }
  table.appendChild(body);

  const scroller = document.createElement("div");
  scroller.className = "admin-funnel-scroll";
  scroller.appendChild(table);
  adminFunnelEl.appendChild(scroller);

  const note = document.createElement("p");
  note.className = "muted admin-plan-note";
  note.textContent =
    "Each row is the week people signed up in, followed for as long as they've been around — "
    + "so the newest row has had the least time to do anything. \"Still here\" means they logged "
    + "something in the last seven days.";
  adminFunnelEl.appendChild(note);
}

// ── What each tier includes ─────────────────────────────────────────────────
//
// The tick grid from the feature review, made live. Changing a tier used to
// mean editing src/plans.ts and waiting for a deploy, which is a long way
// round for a decision that is really just "should Plus get this".
//
// Two things on this screen are shown but not editable, and that is on
// purpose. The price is Stripe's, and a second copy of it here would end up
// disagreeing with what customers are actually charged. The monthly ceiling is
// what makes "no plan costs more to serve than it brings in" structurally
// true — every AI call is metered against it — so it stays in code where it
// gets reviewed. Whatever gets ticked here, the spend behind it is still
// capped, which is the entire reason these levers are safe to hand over.

const adminPlansEl = document.getElementById("admin-plans");
const adminPlansToggle = document.getElementById("admin-plans-toggle");

adminPlansToggle.addEventListener("click", async () => {
  const showing = !adminPlansEl.hidden;
  adminPlansEl.hidden = showing;
  adminPlansToggle.textContent = showing ? "Show" : "Hide";
  if (!showing) await loadPlanGrid();
});

async function loadPlanGrid() {
  try {
    const res = await fetch("/api/admin/plans");
    if (!res.ok) throw new Error();
    renderPlanGrid(await res.json());
  } catch {
    adminPlansEl.innerHTML = '<p class="muted">Couldn\'t load the tiers.</p>';
  }
}

/**
 * Sends a change and redraws from whatever comes back.
 *
 * The server returns the whole grid, not an acknowledgement, because one tick
 * moves up to three cells — the ladder below — and redrawing from the server's
 * answer is how the screen and the database stay in agreement without this
 * file having to work the cascade out a second time.
 */
async function savePlanChange(path, body) {
  adminPlansEl.classList.add("admin-plans--saving");
  try {
    const res = await fetch(`/api/admin/plans${path}`, {
      method: path === "/reset" ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error();
    renderPlanGrid(await res.json());
  } catch {
    // Put the screen back to what the server actually holds, rather than
    // leaving a tick showing a change that never landed.
    await loadPlanGrid();
  } finally {
    adminPlansEl.classList.remove("admin-plans--saving");
  }
}

/**
 * The ladder, applied here as well as on the server.
 *
 * Not duplicated logic for its own sake — the two enforcements answer two
 * different questions. The server's is the guarantee: no account can ever be
 * worse off for paying more, whatever a request body says. This one is so the
 * tick moves under your finger instead of a third of a second later, and so
 * the screen never shows an impossible half-state while the save is in flight.
 * The server's answer overwrites this the moment it arrives.
 */
function cascadeInGrid(data, key, planId, enabled) {
  const at = PLAN_ORDER.indexOf(planId);
  for (const [index, id] of PLAN_ORDER.entries()) {
    if (enabled ? index >= at : index <= at) {
      const plan = data.plans.find((p) => p.id === id);
      if (plan?.flags[key]) plan.flags[key].on = enabled;
    }
  }
}

function renderPlanGrid(data) {
  adminPlansEl.innerHTML = "";

  const table = document.createElement("table");
  table.className = "admin-plan-grid";

  const head = document.createElement("tr");
  head.appendChild(document.createElement("th"));
  for (const plan of data.plans) {
    const cell = document.createElement("th");
    const name = document.createElement("span");
    name.className = "admin-plan-name";
    name.textContent = plan.name;
    const price = document.createElement("span");
    price.className = "admin-plan-price";
    price.textContent = plan.pricePence === 0 ? "free" : `£${(plan.pricePence / 100).toFixed(2)}`;
    cell.append(name, price);
    head.appendChild(cell);
  }
  const thead = document.createElement("thead");
  thead.appendChild(head);
  table.appendChild(thead);

  const body = document.createElement("tbody");

  // The allowance first, because it is the one number on this screen that
  // costs money, and the one most likely to be the reason anybody opened it.
  const allowanceRow = document.createElement("tr");
  allowanceRow.className = "admin-plan-row admin-plan-row--allowance";
  allowanceRow.appendChild(rowLabel("AI estimates a day", "What the plan promises. The monthly ceiling below is what keeps the promise affordable."));
  for (const plan of data.plans) {
    const cell = document.createElement("td");
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "500";
    input.step = "1";
    input.inputMode = "numeric";
    input.className = "admin-plan-number";
    input.value = plan.dailyEstimates;
    if (plan.dailyEstimates !== plan.dailyEstimatesDefault) input.classList.add("admin-plan-number--edited");
    input.addEventListener("change", () => {
      const value = Number(input.value);
      if (!Number.isInteger(value) || value < 0 || value > 500) {
        input.value = plan.dailyEstimates;
        return;
      }
      savePlanChange("/estimates", { plan: plan.id, dailyEstimates: value });
    });
    cell.appendChild(input);
    allowanceRow.appendChild(cell);
  }
  body.appendChild(allowanceRow);

  for (const feature of data.features) {
    const row = document.createElement("tr");
    row.className = "admin-plan-row";
    row.appendChild(rowLabel(feature.name, feature.note, feature.metered));
    for (const plan of data.plans) {
      const cell = document.createElement("td");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.className = "admin-plan-tick";
      box.checked = plan.flags[feature.key].on;
      box.setAttribute("aria-label", `${feature.name} on ${plan.name}`);
      if (plan.flags[feature.key].on !== plan.flags[feature.key].default) {
        box.classList.add("admin-plan-tick--edited");
      }
      box.addEventListener("change", () => {
        cascadeInGrid(data, feature.key, plan.id, box.checked);
        renderPlanGrid(data);
        savePlanChange("/flag", { flag: feature.key, plan: plan.id, enabled: box.checked });
      });
      cell.appendChild(box);
      row.appendChild(cell);
    }
    body.appendChild(row);
  }

  // Set in code, shown here so the numbers above can be read against
  // something. There is no request that changes either of these.
  body.appendChild(factRow("Monthly AI ceiling", data.plans.map((p) => p.monthlyCostCap)));
  body.appendChild(factRow("Model", data.plans.map((p) => p.model.replace(/^claude-/, "").replace(/-\d{8}$/, ""))));

  table.appendChild(body);
  adminPlansEl.appendChild(table);

  const note = document.createElement("p");
  note.className = "muted admin-plan-note";
  note.textContent =
    "Ticking a tier ticks every tier above it, and unticking one unticks every tier below — "
    + "so nobody is ever worse off for paying more. Prices and the monthly ceiling are set in "
    + "code: whatever's ticked, an account still can't spend past its ceiling.";
  adminPlansEl.appendChild(note);

  const edited = data.plans.some((plan) => plan.edited);
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "ghost-sm admin-plan-reset";
  reset.textContent = "Put every tier back to the defaults";
  reset.hidden = !edited;
  reset.addEventListener("click", async () => {
    const ok = await appConfirm({
      title: "Put every tier back?",
      body: "Every change made here is undone, and each plan goes back to what the app ships with.",
      confirmLabel: "Reset tiers",
      danger: true,
    });
    if (!ok) return;
    savePlanChange("/reset", {});
  });
  adminPlansEl.appendChild(reset);
}

function rowLabel(name, note, metered = false) {
  const cell = document.createElement("th");
  cell.scope = "row";
  const title = document.createElement("span");
  title.className = "admin-plan-feature";
  title.textContent = name;
  if (metered) {
    const tag = document.createElement("span");
    tag.className = "admin-plan-metered";
    // Which switches spend money every time somebody uses them, as against
    // the ones that are tier levers purely because they're worth paying for.
    tag.textContent = "costs per use";
    title.appendChild(tag);
  }
  const sub = document.createElement("small");
  sub.className = "admin-plan-note-sm";
  sub.textContent = note;
  cell.append(title, sub);
  return cell;
}

function factRow(name, values) {
  const row = document.createElement("tr");
  row.className = "admin-plan-row admin-plan-row--fact";
  const label = document.createElement("th");
  label.scope = "row";
  label.className = "admin-plan-feature";
  label.textContent = name;
  row.appendChild(label);
  for (const value of values) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  }
  return row;
}

// ── The pile, for whoever acts on them ──────────────────────────────────────
const adminSuggestionsEl = document.getElementById("admin-suggestions");
const adminSuggestionsToggle = document.getElementById("admin-suggestions-toggle");

adminSuggestionsToggle.addEventListener("click", async () => {
  const showing = !adminSuggestionsEl.hidden;
  adminSuggestionsEl.hidden = showing;
  adminSuggestionsToggle.textContent = showing ? "Show" : "Hide";
  if (!showing) await loadSuggestions();
});

async function loadSuggestions() {
  try {
    const res = await fetch("/api/suggestions");
    if (!res.ok) throw new Error();
    renderSuggestions((await res.json()).suggestions ?? []);
  } catch {
    adminSuggestionsEl.innerHTML = '<p class="muted">Couldn\'t load those.</p>';
  }
}

const SUGGEST_KIND_LABEL = { idea: "Idea", problem: "Problem", other: "Other" };

function renderSuggestions(suggestions) {
  adminSuggestionsEl.innerHTML = "";
  if (suggestions.length === 0) {
    adminSuggestionsEl.innerHTML = '<p class="muted">Nothing suggested yet.</p>';
    return;
  }

  for (const suggestion of suggestions) {
    const row = document.createElement("div");
    row.className = `suggestion${suggestion.handled ? " suggestion--handled" : ""}`;

    const head = document.createElement("div");
    head.className = "suggestion-head";
    const kind = document.createElement("span");
    kind.className = `suggestion-kind suggestion-kind--${suggestion.kind}`;
    kind.textContent = SUGGEST_KIND_LABEL[suggestion.kind] ?? suggestion.kind;
    const who = document.createElement("span");
    who.className = "suggestion-who";
    who.textContent = `${suggestion.from} · ${new Date(suggestion.createdAt).toLocaleDateString()}`;
    head.append(kind, who);

    const body = document.createElement("p");
    body.className = "suggestion-body";
    // textContent, not innerHTML: this is text somebody else typed.
    body.textContent = suggestion.body;

    const done = document.createElement("button");
    done.type = "button";
    done.className = "ghost-sm suggestion-done";
    done.textContent = suggestion.handled ? "Reopen" : "Mark done";
    done.addEventListener("click", async () => {
      done.disabled = true;
      await fetch(`/api/suggestions/${suggestion.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handled: !suggestion.handled }),
      }).catch(() => {});
      await loadSuggestions();
    });

    row.append(head, body, done);
    adminSuggestionsEl.appendChild(row);
  }
}

// ── Ads, on the free tier only ──────────────────────────────────────────────
//
// What pays for the free tier. Three rules:
//
//   - The publisher id only reaches accounts that get ads, so for anyone
//     paying the advertising script is never loaded rather than loaded and
//     hidden. That is the difference between "no ads" meaning something and
//     it being decoration — nothing is fetched, nothing is measured, nothing
//     of theirs goes anywhere.
//   - One slot per tab, at the bottom, below everything they came for. An ad
//     between someone and their own diary is the kind that makes people leave.
//     Settings is the exception and stays clean: it is where you go to fix a
//     problem or to pay to be rid of the ads, and an advert beside the button
//     that removes adverts reads as contempt.
//   - It says it is an ad, and it says how to be rid of it.
//
// The one thing that makes this harder than four copies of one slot: this is
// a single page. All five screens live in one document, and four of them are
// hidden at any moment. AdSense will not fill a unit inside a hidden element
// — it measures zero width, gives up, and marks that unit done, so the ad
// never appears even after you navigate to it. So a unit is pushed the first
// time its screen is actually on screen, not when the page loads.

/**
 * The tabs that carry an ad, keyed by the name navTo() uses.
 *
 * Settings is deliberately absent. Adding it is a one-line change and should
 * not be made — see the note above.
 */
const AD_SLOTS = {
  today: "today",
  week: "week",
  "food-library": "food",
  stats: "stats",
};

/** Loaded once per page, and only if there is an ad to show. */
let adScriptLoaded = false;

/** The payload from /api/plan: null for a paying account, or no ads set up. */
let adConfig = null;

/** Tabs whose unit has been pushed. Pushing the same one twice is an error. */
const adFilled = new Set();

function loadAdScript(client) {
  if (adScriptLoaded) return;
  adScriptLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  document.head.appendChild(script);
}

function renderAds(ads) {
  // No ads configured, or this account pays: nothing to show and nothing to
  // fetch. Every slot stays hidden and empty rather than filled and hidden.
  adConfig = ads?.client && ads.slots ? ads : null;

  for (const key of Object.values(AD_SLOTS)) {
    const section = document.getElementById(`ad-${key}`);
    if (section) section.hidden = !(adConfig && adConfig.slots[key]);
  }

  if (!adConfig) return;
  loadAdScript(adConfig.client);
  // Whichever tab is open right now. On first load that is Today; on a plan
  // change it is wherever they happen to be standing.
  fillAdFor(currentTab);
}

/**
 * Puts the ad unit into one tab's slot, the first time that tab is shown.
 *
 * Everything here is a guard against one of two failure modes: pushing into
 * an element AdSense can't measure, and pushing the same element twice — the
 * second of which throws "All ins elements ... already have ads in them" and
 * takes out every later push with it.
 */
function fillAdFor(tab) {
  const key = AD_SLOTS[tab];
  if (!key || !adConfig || adFilled.has(key)) return;

  const slot = adConfig.slots[key];
  const section = document.getElementById(`ad-${key}`);
  const container = document.getElementById(`ad-${key}-unit`);
  if (!slot || !section || !container) return;

  // offsetParent is null for anything inside a hidden ancestor, which is the
  // exact condition AdSense can't fill. Better to wait for the next visit
  // than to spend the one push this unit gets on a screen nobody is looking
  // at.
  if (section.offsetParent === null) return;

  adFilled.add(key);

  const unit = document.createElement("ins");
  unit.className = "adsbygoogle";
  unit.style.display = "block";
  unit.dataset.adClient = adConfig.client;
  unit.dataset.adSlot = slot;
  unit.dataset.adFormat = "auto";
  unit.dataset.fullWidthResponsive = "true";
  container.appendChild(unit);

  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    // Blocked, offline, or refused: leave the space empty rather than showing
    // a broken frame. Nobody needs to be told their ad blocker worked.
    section.hidden = true;
  }
}

for (const button of document.querySelectorAll(".ad-remove")) {
  button.addEventListener("click", () => {
    openSettingsSection(planCardEl);
  });
}

/** Sends someone to Stripe's hosted checkout. */
async function startCheckout(planId, interval, button) {
  button.disabled = true;
  const previous = button.textContent;
  button.textContent = "Opening…";
  try {
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId, interval }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.url) throw new Error(body.error || "Couldn't start checkout.");
    window.location.href = body.url;
  } catch (error) {
    showToast(error.message);
    button.disabled = false;
    button.textContent = previous;
  }
}

async function openBillingPortal(button) {
  button.disabled = true;
  try {
    const res = await fetch("/api/billing/portal", { method: "POST" });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.url) throw new Error(body.error || "Couldn't open the billing page.");
    window.location.href = body.url;
  } catch (error) {
    showToast(error.message);
    button.disabled = false;
  }
}

/**
 * What to say when the server refuses on plan grounds.
 *
 * Every one of these names something that still works. A limit that only says
 * no reads as the app being broken rather than as a choice someone can make.
 */
function showPlanLimit(body) {
  formError.textContent = body.error ?? "That needs a different plan.";
  formError.hidden = false;
  // Refresh so the count under the button agrees with what just happened.
  void loadPlan();
}

// ── Matches as you type ─────────────────────────────────────────────────────
//
// The databases should answer before the model does, and the moment to offer
// that is while someone is still typing the name — not after they have pressed
// log. Diverting the log button into a search panel did put the databases
// first, but it moved the answer to the bottom of the screen and turned the
// panel's way out into a loop back into itself.
//
// So the matches come to the box instead. Tapping one logs that food at its
// real published figures; ignoring them and pressing log estimates, the way it
// always did. Nothing here costs a model call.

const textSuggestionsEl = document.getElementById("text-suggestions");
const SUGGEST_MIN_CHARS = 3;
const SUGGEST_LIMIT = 5;
const SUGGEST_DEBOUNCE_MS = 300;

let suggestTimer = null;
// The query the in-flight request was for, so a slow answer to an old query
// can't land on top of a newer one.
let suggestQuery = "";

function hideTextSuggestions() {
  clearTimeout(suggestTimer);
  suggestQuery = "";
  textSuggestionsEl.innerHTML = "";
  textSuggestionsEl.hidden = true;
  textInput.setAttribute("aria-expanded", "false");
}

function renderTextSuggestions(results, query) {
  textSuggestionsEl.innerHTML = "";
  if (results.length === 0) {
    hideTextSuggestions();
    return;
  }

  for (const result of results) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "text-suggestion";
    row.setAttribute("role", "option");

    const name = document.createElement("span");
    name.className = "text-suggestion-name";
    name.textContent = result.name;

    const meta = document.createElement("span");
    meta.className = "text-suggestion-meta";
    meta.textContent = [result.brand, foodResultFigures(result)].filter(Boolean).join(" · ");

    row.append(name, meta);
    row.addEventListener("click", () => {
      hideTextSuggestions();
      textInput.value = "";
      haptic();
      closeLogSheet();
      openFoodResult(result);
    });
    textSuggestionsEl.appendChild(row);
  }

  textSuggestionsEl.hidden = false;
  textInput.setAttribute("aria-expanded", "true");
}

async function runTextSuggestions(query) {
  suggestQuery = query;
  try {
    const res = await fetch(`/api/food-search?q=${encodeURIComponent(query)}&limit=${SUGGEST_LIMIT}`);
    if (!res.ok) throw new Error();
    const body = await res.json();
    // Only paint if this is still what is in the box.
    if (suggestQuery !== query || textInput.value.trim() !== query) return;
    renderTextSuggestions(body.results ?? [], query);
  } catch {
    // A suggestion list is a convenience: failing to fetch one should leave
    // the box exactly as usable as it was, with nothing said about it.
    hideTextSuggestions();
  }
}

textInput.addEventListener("input", () => {
  clearTimeout(suggestTimer);
  const query = textInput.value.trim();
  // A photo is being logged, or the description has grown into a meal rather
  // than a food's name — neither is something to look up.
  if (query.length < SUGGEST_MIN_CHARS || photoInput.files?.length || query.length > 60) {
    hideTextSuggestions();
    return;
  }
  suggestTimer = setTimeout(() => runTextSuggestions(query), SUGGEST_DEBOUNCE_MS);
});

textInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !textSuggestionsEl.hidden) {
    e.stopPropagation();
    hideTextSuggestions();
  }
});

// A tap on a suggestion has to register before the list goes, so the blur
// handler waits a beat rather than closing under the finger.
textInput.addEventListener("blur", () => {
  setTimeout(() => {
    if (!textSuggestionsEl.contains(document.activeElement)) hideTextSuggestions();
  }, 150);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;

  const text = textInput.value.trim();
  const photo = photoInput.files?.[0];
  if (!text && !photo) {
    formError.textContent = "Add a description or a photo first.";
    formError.hidden = false;
    return;
  }

  // The log button logs. It used to divert anything that read like a food's
  // name into the search panel instead, which put the databases first but made
  // "estimate it instead" a loop: that button put the words back in this box,
  // and pressing log sent them straight back to search. The databases still go
  // first — the server checks them before it calls the model, and matches now
  // appear under the box as you type — but pressing log always logs.
  hideTextSuggestions();

  const data = new FormData();
  if (text) data.append("text", text);
  if (photo) data.append("photo", photo);
  if (logToLastWeek) data.append("lastWeek", "true");

  submitBtn.disabled = true;
  submitBtn.textContent = "Estimating…";

  try {
    let res;
    try {
      res = await fetch("/api/entries/preview", { method: "POST", body: data });
    } catch (error) {
      // No connection: keep what was typed rather than losing it to an error
      // message. It goes out as soon as the network is back.
      if (!isNetworkFailure(error)) throw error;
      await enqueue({
        kind: "entry",
        payload: {
          text,
          photo: photo ?? null,
          photoName: photo?.name ?? null,
          lastWeek: logToLastWeek,
          date: loggingDate() ?? null,
          mealType: chosenMealTag(),
        },
      });
      haptic();
      form.reset();
      clearChosenPhoto();
      closeLogSheet();
      showToast("Saved. It'll be logged when you're back online.");
      logToLastWeek = false;
      logWeekCurrentBtn.classList.add("log-week-btn--active");
      logWeekLastBtn.classList.remove("log-week-btn--active");
      return;
    }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      // A plan limit is not an error, it is an answer — and it comes with
      // somewhere to go. Anything else falls through to the message.
      if (body.limit) {
        showPlanLimit(body);
        return;
      }
      throw new Error(body.error ? JSON.stringify(body.error) : "Failed to estimate that.");
    }
    const preview = await res.json();
    haptic();
    // The estimate that just happened is one off today's allowance, so the
    // count on screen is stale the moment it returns.
    void loadPlan();

    form.reset();
    clearChosenPhoto();

    // The server answers from what it already knows where it can, and only
    // calls the model when it can't (see src/estimateShortcut.ts) — so the
    // sheet says which of the three it was rather than always "AI estimate".
    const from = preview.from ?? null;
    const badge =
      from === "library" ? "From your diary"
      : from === "database" ? "From the packet"
      : "AI estimate";
    const note =
      from === "library" ? "The last time you logged this. Change anything that's different."
      : from === "database" ? "Published figures. Set the amount, then log it."
      // An estimate that didn't come back has no figure to be "off".
      : (preview.items ?? []).every((item) => item.kcal == null) ? "No figure came back. Put one in, or log it and fill it in later."
      : "Change anything that's off, then log it.";

    closeLogSheet();
    // Nothing is in the diary yet — the sheet is where it gets saved, and it
    // carries the "log to last week" choice with it so the form can reset.
    openConfirmSheet({
      items: preview.items,
      imageUrl: preview.imageUrl,
      rawInput: preview.rawInput,
      source: preview.source ?? "ai",
      lastWeek: logToLastWeek,
      // Captured when the form was submitted, not when the sheet is saved:
      // the day on screen is what the user meant, and they could step to
      // another one while the sheet is open.
      date: loggingDate(),
      mealType: chosenMealTag(),
      sourceLabel: badge,
      note,
    });

    logToLastWeek = false;
    logWeekCurrentBtn.classList.add("log-week-btn--active");
    logWeekLastBtn.classList.remove("log-week-btn--active");
  } catch (error) {
    formError.textContent = error.message;
    formError.hidden = false;
  } finally {
    submitBtn.disabled = false;
    // Not a hardcoded "Log it": on an earlier day the button names that day.
    submitBtn.textContent = submitLabel();
  }
});

/** The sign-in card's own heading, for whichever of its jobs it's doing. */
function setAuthHeading(title, sub) {
  authHeading.textContent = title;
  authSubheading.textContent = sub ?? "";
  authSubheading.hidden = !sub;
}

function setAuthMode(mode) {
  authMode = mode;
  setAuthHeading(
    mode === "login" ? "Welcome back" : "Create your account",
    mode === "login" ? "Log in to your diary." : "Start a diary. It's free.",
  );
  authSubmit.textContent = mode === "login" ? "Log in" : "Sign up";
  authToggleText.textContent = mode === "login" ? "Don't have an account?" : "Already have an account?";
  authToggleBtn.textContent = mode === "login" ? "Sign up" : "Log in";
  authError.hidden = true;
  // So a password manager offers to make one on sign-up and to fill one on
  // log-in, and the rule is on screen before it is broken rather than after.
  authPassword.autocomplete = mode === "login" ? "current-password" : "new-password";
  authPassword.minLength = mode === "login" ? 0 : 8;
  document.getElementById("auth-password-hint").hidden = mode === "login";
}

// Show/hide on every password box: typing one blind on a phone keyboard is
// most of why sign-ups fail on the first go.
for (const toggle of document.querySelectorAll(".password-toggle")) {
  toggle.addEventListener("click", () => {
    const input = toggle.parentElement.querySelector("input");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.classList.toggle("password-toggle--on", show);
    input.focus();
  });
}

authToggleBtn.addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "signup" : "login");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authError.hidden = true;

  const username = authUsername.value.trim();
  const password = authPassword.value;

  authSubmit.disabled = true;
  try {
    const res = await fetch(`/api/auth/${authMode === "login" ? "login" : "signup"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // The code goes with the sign-up only. Attaching it to a login would
      // mean an existing account could be re-pointed at a referrer by opening
      // one link, which is a referral that can be bought after the fact.
      body: JSON.stringify({
        username,
        password,
        ...(authMode === "signup"
          ? {
              ref: storedReferral() ?? undefined,
              // Same rule as the referral code: sign-up only. Attaching it to
              // a login would re-attribute an existing account to whichever
              // link they most recently followed.
              attribution: window.quickcalsAttribution?.() ?? undefined,
            }
          : {}),
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(typeof body.error === "string" ? body.error : "Something went wrong. Try again.");
    }
    authForm.reset();
    const isNewAccount = res.status === 201;
    // Spent, whether or not the server could use it. Keeping it would attach
    // the same invite to the next account created on this device.
    if (isNewAccount) {
      clearStoredReferral();
      window.quickcalsClearAttribution?.();
    }
    await showApp(body, { firstRun: isNewAccount });
  } catch (error) {
    authError.textContent = error.message;
    authError.hidden = false;
  } finally {
    authSubmit.disabled = false;
  }
});

function markGsiLoaded() {
  gsiLoaded = true;
  tryInitGoogleSignIn();
}

// The Google script's onload may have already fired (and set this flag)
// before this same-origin script finished loading and got here.
if (window.__gsiReady) {
  markGsiLoaded();
} else {
  window.__onGsiLoad = markGsiLoaded;
}

function tryInitGoogleSignIn() {
  if (!googleClientId || !gsiLoaded || !window.google) return;
  window.google.accounts.id.initialize({ client_id: googleClientId, callback: handleGoogleCredential });
  window.google.accounts.id.renderButton(googleSigninBtn, { theme: "outline", size: "large", width: 300 });
  googleSigninBtn.hidden = false;
  // Recorded so the forgotten-password view can hide and restore the button
  // without having to re-derive whether it was ever rendered.
  googleSigninBtn.dataset.ready = "1";
  authDivider.hidden = false;

  // The same credential flow, but pointed at /link-google so an existing
  // account gains Google as a way back in rather than a second account being
  // created. Linking is never inferred from a matching email address.
  const linkTarget = document.getElementById("google-link-btn");
  if (linkTarget) {
    window.google.accounts.id.renderButton(linkTarget, {
      theme: "outline",
      size: "large",
      width: 300,
      click_listener: () => {
        pendingGoogleAction = "link";
      },
    });
  }
}

// Which endpoint the next Google credential should go to. Google's button
// gives one shared callback, so the two uses have to be told apart here.
let pendingGoogleAction = "signin";

async function loadGoogleConfig() {
  try {
    const res = await fetch("/api/auth/google/config");
    const body = await res.json();
    googleClientId = body.clientId ?? null;
    tryInitGoogleSignIn();
  } catch {
    // Sign-in still works via username/password if this fails.
  }
}

async function handleGoogleCredential(response) {
  if (pendingGoogleAction === "link") {
    pendingGoogleAction = "signin";
    try {
      const res = await fetch("/api/auth/link-google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Couldn't link that Google account.");
      currentUser = data;
      renderSecuritySection(data);
      showSecurityMessage("Google linked. You can now sign in that way if you forget your password.");
    } catch (error) {
      showSecurityMessage(error.message ?? "Couldn't link that Google account.", true);
    }
    return;
  }

  authError.hidden = true;
  try {
    const res = await fetch("/api/auth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Sent on every Google request because this one endpoint is both the
      // sign-in and the sign-up; the server only reads it when it is about to
      // create an account.
      body: JSON.stringify({
        credential: response.credential,
        ref: storedReferral() ?? undefined,
        attribution: window.quickcalsAttribution?.() ?? undefined,
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(typeof body.error === "string" ? body.error : "Google sign-in failed.");
    }
    if (res.status === 201) {
      clearStoredReferral();
      window.quickcalsClearAttribution?.();
    }
    showApp(body);
  } catch (error) {
    authError.textContent = error.message;
    authError.hidden = false;
  }
}

/**
 * Picks up a profile changed somewhere else: Claude, or another device.
 *
 * Save sends the whole form, so one filled in before the change would put the
 * old target straight back. Anything half typed is left alone.
 */
async function freshenProfile() {
  const before = currentUser;
  if (!before || settingsBaseline === null || settingsSave.disabled) return;
  const res = await fetch("/api/auth/me").catch(() => null);
  if (!res?.ok) return;
  const user = await res.json();
  // Saved, signed out or typed in while that was on its way.
  if (currentUser !== before || settingsSave.disabled || settingsSnapshot() !== settingsBaseline) return;
  if (JSON.stringify(user) === JSON.stringify(before)) return;
  populateSettings(user);
  if (currentTab === "today") loadToday();
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) freshenProfile();
});

function loadSettingsScreen() {
  freshenProfile();
  loadClaudeConnections();
  buildSettingsNav();
  refreshPushUi();
  loadRecoveryOptions();
  loadDiagnostics();
}

/* ── Settings navigation ────────────────────────────────────────────────────
 *
 * Settings was one column of thirteen identical collapsed rows. Every item
 * looked the same weight, so "units" and "delete my account" had equal
 * prominence and finding anything meant reading all of it. Widening the
 * column on a desktop made that worse, not better: the same list, further
 * apart.
 *
 * So it becomes panes. One group at a time, chosen from a list — the shape
 * every settings screen worth using has, on both a phone and a laptop.
 *
 * Built by reading the markup rather than rewriting it. The groups are
 * already there as <h2 class="settings-group"> markers with their sections
 * following; this walks that structure and wraps each run in a pane. Nothing
 * is re-parented out of the form, no ids move, and every input stays in the
 * document — hidden panes are display:none, which still submits and still
 * answers getElementById, so saving and every existing handler are untouched.
 *
 * Adding a settings section later needs no change here: put it after the
 * heading it belongs under and it joins that pane.
 */
const SETTINGS_FIRST_GROUP = "Your plan";

/**
 * A shape per section, keyed by the heading already in the markup.
 *
 * Matched on the group's own name rather than an index, so reordering the
 * sections in index.html reorders the list here without breaking the pairing.
 * A group with no entry gets the fallback, which is a legible outcome rather
 * than a missing box.
 */
const SETTINGS_ICONS = {
  "Your plan":
    '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/>',
  "Your week":
    '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/>',
  "You and your targets":
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  "The app":
    '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>',
  "Your data":
    '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  Account:
    '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
};

const SETTINGS_ICON_FALLBACK = '<circle cx="12" cy="12" r="8.5"/>';

function buildSettingsNav() {
  const card = document.getElementById("settings-card");
  if (!card || card.dataset.paned === "1") return;

  // The always-on tail: saving, signing out and the privacy link belong to
  // Settings as a whole rather than to any one group, so they stay put below
  // whichever pane is open.
  const tailIds = new Set(["settings-save", "settings-error", "logout-btn"]);
  const isTail = (el) => tailIds.has(el.id) || el.classList.contains("settings-legal");

  const children = [...card.children];
  const groups = [];
  let current = { name: SETTINGS_FIRST_GROUP, items: [] };
  const tail = [];

  for (const el of children) {
    if (isTail(el)) {
      tail.push(el);
      continue;
    }
    if (el.tagName === "H2" && el.classList.contains("settings-group")) {
      if (current.items.length > 0) groups.push(current);
      current = { name: el.textContent.trim(), items: [] };
      // The heading becomes the pane's name and the nav's label, so the
      // original has to go — left in place it stacks up as a list of orphan
      // labels above the navigation that replaced it.
      el.remove();
      continue;
    }
    current.items.push(el);
  }
  if (current.items.length > 0) groups.push(current);
  if (groups.length < 2) return; // nothing to navigate

  const wrap = document.createElement("div");
  wrap.className = "settings-panes";

  const nav = document.createElement("nav");
  nav.className = "settings-nav";
  nav.setAttribute("aria-label", "Settings sections");

  const paneHost = document.createElement("div");
  paneHost.className = "settings-pane-host";

  for (const [index, group] of groups.entries()) {
    const pane = document.createElement("section");
    pane.className = "settings-pane";
    pane.dataset.pane = String(index);
    pane.setAttribute("aria-label", group.name);

    // A heading inside the pane as well as in the nav: on a phone the nav is
    // not on screen once a pane is open, and a pane with no title is a screen
    // you have arrived at without being told where you are.
    const head = document.createElement("div");
    head.className = "settings-pane-head";
    const back = document.createElement("button");
    back.type = "button";
    back.className = "settings-pane-back";
    back.setAttribute("aria-label", "Back to all settings");
    back.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    back.addEventListener("click", () => selectSettingsPane(null));
    const title = document.createElement("h2");
    title.className = "settings-pane-title";
    title.textContent = group.name;
    head.append(back, title);
    pane.appendChild(head);

    for (const el of group.items) pane.appendChild(el);
    paneHost.appendChild(pane);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "settings-nav-item";
    button.dataset.pane = String(index);
    button.insertAdjacentHTML(
      "afterbegin",
      '<span class="settings-nav-icon"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'
        + (SETTINGS_ICONS[group.name] ?? SETTINGS_ICON_FALLBACK)
        + "</svg></span>",
    );
    const label = document.createElement("span");
    label.textContent = group.name;
    button.append(label);
    button.insertAdjacentHTML(
      "beforeend",
      '<svg class="icon settings-nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    );
    button.setAttribute("aria-label", group.name);
    button.addEventListener("click", () => selectSettingsPane(index));
    nav.appendChild(button);
  }

  // Saving, signing out and the privacy link go inside the grid rather than
  // under it, so they line up with the pane instead of running the full width
  // of the screen beneath a 244px list.
  const tailBox = document.createElement("div");
  tailBox.className = "settings-tail";
  for (const el of tail) tailBox.appendChild(el);

  wrap.append(nav, paneHost, tailBox);
  card.appendChild(wrap);
  card.dataset.paned = "1";

  // Desktop opens on the first group, because both columns are visible and an
  // empty right-hand side is just a hole. A phone opens on the list, because
  // the list is the thing you came to choose from.
  selectSettingsPane(window.matchMedia("(min-width: 1024px)").matches ? 0 : null);
}

/**
 * Go to Settings with the section holding `el` open and on screen.
 *
 * For buttons elsewhere in the app that stand in for a setting — "Connect
 * WHOOP" on the Recovery tab — so they land on the thing itself rather than
 * on the top of a list you then have to search.
 */
function openSettingsSection(el) {
  navTo("settings");
  buildSettingsNav();
  const pane = el.closest(".settings-pane");
  if (pane) selectSettingsPane(Number(pane.dataset.pane));
  const section = el.closest("[data-settings-section]");
  const head = section?.querySelector(":scope > .settings-section-head");
  if (head && head.getAttribute("aria-expanded") !== "true") head.click();
  requestAnimationFrame(() => {
    (section ?? el).scrollIntoView({ block: "start", behavior: prefersLessMotion() ? "auto" : "smooth" });
  });
}

/** Show one settings group, or null for the list of them. */
function selectSettingsPane(index) {
  const card = document.getElementById("settings-card");
  if (!card) return;
  const wrap = card.querySelector(".settings-panes");
  if (!wrap) return;

  wrap.dataset.open = index === null ? "" : String(index);
  for (const pane of wrap.querySelectorAll(".settings-pane")) {
    pane.hidden = pane.dataset.pane !== String(index);
    // Which group is open, by name, so the stylesheet can keep Log out to
    // the list and the Account group.
    if (!pane.hidden) wrap.dataset.openName = pane.getAttribute("aria-label") ?? "";
  }
  if (index === null) wrap.dataset.openName = "";
  // In from the right going deeper, back from the left coming out: the same
  // sense of place a phone's own settings have.
  if (window.matchMedia("(max-width: 1023px)").matches) {
    const showing = index === null ? wrap.querySelector(".settings-nav") : wrap.querySelector(".settings-pane:not([hidden])");
    playStep([showing], index === null ? "back" : "forward");
  }
  window.scrollTo(0, 0);
  for (const item of wrap.querySelectorAll(".settings-nav-item")) {
    item.classList.toggle("settings-nav-item--active", item.dataset.pane === String(index));
    item.setAttribute("aria-current", item.dataset.pane === String(index) ? "true" : "false");
  }
}


settingsBack.addEventListener("click", () => navTo("today"));

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  showAuthScreen();
});

/** Everything the Save button sends, read off the form as it stands. */
function settingsPayload() {
  const rawWeight = settingsWeight.value ? Number(settingsWeight.value) : null;
  const weightVal = rawWeight === null ? null : useImperial ? +(rawWeight / 2.20462).toFixed(2) : rawWeight;
  let heightVal = null;
  if (useImperial) {
    const ft = Number(settingsHeightFt.value) || 0;
    const inches = Number(settingsHeightIn.value) || 0;
    if (ft || inches) heightVal = +((ft * 12 + inches) * 2.54).toFixed(1);
  } else {
    heightVal = settingsHeight.value ? Number(settingsHeight.value) : null;
  }
  const ageVal = settingsAge.value ? Number(settingsAge.value) : null;
  // Blank is a real answer, not a missing one — it means "prefer not to say".
  const sexVal = settingsSex.value || null;
  const activityVal = settingsActivity.value || null;
  const rawGoal = settingsGoal.value ? Number(settingsGoal.value) : null;
  const goalVal = rawGoal === null ? null : useImperial ? +(rawGoal / 2.20462).toFixed(3) : rawGoal;
  const rawGoalWeight = settingsGoalWeight.value ? Number(settingsGoalWeight.value) : null;
  const goalWeightVal = rawGoalWeight === null ? null : useImperial ? +(rawGoalWeight / 2.20462).toFixed(2) : rawGoalWeight;
  return {
    weekStartWeekday: Number(settingsWeekday.value),
    ...weekStartTimePayload(),
    weightKg: weightVal,
    heightCm: heightVal,
    ageYears: ageVal,
    sex: sexVal,
    activityLevel: activityVal,
    weeklyGoalKg: goalVal,
    goalWeightKg: goalWeightVal,
    // Always kcal, never converted — a calorie is a calorie in either
    // unit system, unlike every other figure on this form.
    dailyCalorieTarget: settingsCalorieTarget.value === "" ? null : Number(settingsCalorieTarget.value),
    ...macroSettingsPayload(),
    ...nutrientSettingsPayload(),
    reminderHour: settingsReminderHour.value === "" ? null : Number(settingsReminderHour.value),
    mealReminders: mealRemindersPayload(),
    eatingWindowHours: settingsEatingWindow.value === "" ? null : Number(settingsEatingWindow.value),
  };
}

/**
 * Save shows up when there is something to save, and not before.
 *
 * It used to sit under every group — including Your plan and Your data,
 * where nothing on screen was saved by it — and nobody could tell whether a
 * toggle they had just flipped needed it. Now the form as last loaded is
 * remembered, and the bar floats up the moment the form differs from it.
 */
let settingsBaseline = null;

function settingsSnapshot() {
  try {
    return JSON.stringify(settingsPayload());
  } catch {
    return null;
  }
}

function markSettingsClean() {
  settingsBaseline = settingsSnapshot();
  settingsSave.classList.remove("settings-save--dirty");
}

function checkSettingsDirty() {
  if (settingsBaseline === null) return;
  settingsSave.classList.toggle("settings-save--dirty", settingsSnapshot() !== settingsBaseline);
}

{
  const card = document.getElementById("settings-card");
  // After the handlers that react to the same event have updated the form.
  const later = () => setTimeout(checkSettingsDirty, 0);
  card.addEventListener("input", later);
  card.addEventListener("change", later);
  card.addEventListener("click", later);
}

settingsSave.addEventListener("click", async () => {
  settingsError.hidden = true;

  settingsSave.disabled = true;
  try {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsPayload()),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't save settings.");
    }
    populateSettings(body);
    weeksAgo = 0;
    // Stay where you are: being thrown back to Today after every change made
    // a second change a trip back through the list.
    markSettingsClean();
    showToast("Settings saved");
  } catch (error) {
    settingsError.textContent = error.message;
    settingsError.hidden = false;
  } finally {
    settingsSave.disabled = false;
  }
});

function populateSettings(user) {
  currentUser = user;
  // The saved arrangement rides in with the rest of the profile, so the cards
  // are in the right order before the first screen is looked at.
  loadLayout();
  renderLayoutEditor();
  loadBackfillStatus();
  currentBurnChoice = user.burnSource ?? "measured";
  renderBurnChoices();
  renderMealTagSettings(user);
  renderBufferSettings(user);
  renderMealTagRow();
  settingsUsername.textContent = user.username;
  settingsReminderHour.value = user.reminderHour === null ? "" : String(user.reminderHour);
  populateMealReminders(user);
  settingsEatingWindow.value = user.eatingWindowHours ?? "";
  settingsWeekday.value = String(user.weekStartWeekday);
  settingsTime.value = `${String(user.weekStartHour).padStart(2, "0")}:${String(user.weekStartMinute).padStart(2, "0")}`;
  userWeekStartWeekday = user.weekStartWeekday;
  userWeekStartHour = user.weekStartHour;
  userWeekStartMinute = user.weekStartMinute;
  // A whole-day week is just a rollover at midnight — no separate stored
  // flag to drift out of step with the boundary it describes.
  setWeekStyle(user.weekStartHour === 0 && user.weekStartMinute === 0 ? "whole" : "time");
  applyUnitPreference();
  if (user.weightKg) {
    settingsWeight.value = useImperial ? +(user.weightKg * 2.20462).toFixed(1) : user.weightKg;
  } else {
    settingsWeight.value = "";
  }
  if (user.heightCm) {
    if (useImperial) {
      const totalIn = user.heightCm / 2.54;
      settingsHeightFt.value = Math.floor(totalIn / 12);
      settingsHeightIn.value = Math.round(totalIn % 12);
    } else {
      settingsHeight.value = user.heightCm;
    }
  } else {
    settingsHeight.value = "";
    settingsHeightFt.value = "";
    settingsHeightIn.value = "";
  }
  if (user.ageYears) settingsAge.value = user.ageYears;
  settingsSex.value = user.sex ?? "";
  settingsActivity.value = user.activityLevel ?? "";
  if (user.weeklyGoalKg) {
    settingsGoal.value = useImperial ? +(user.weeklyGoalKg * 2.20462).toFixed(2) : user.weeklyGoalKg;
  } else {
    settingsGoal.value = "";
  }
  if (user.goalWeightKg) {
    settingsGoalWeight.value = useImperial ? +(user.goalWeightKg * 2.20462).toFixed(1) : user.goalWeightKg;
  } else {
    settingsGoalWeight.value = "";
  }
  settingsCalorieTarget.value = user.dailyCalorieTarget ?? "";
  populateMacroSettings(user);
  populateNutrientSettings(user);
  renderLogMethodSettings(user);
  applyLogMethods();
  settingTeams.checked = Boolean(user.teamsEnabled);
  settingsEmail.value = user.email ?? "";
  renderSecuritySection(user);
  deleteConfirmInput.value = "";
  deletePasswordWrap.hidden = !user.hasPassword;
  // The form now matches what is stored, so there is nothing to save.
  setTimeout(markSettingsClean, 0);
}

async function showApp(user, { firstRun = false } = {}) {
  populateSettings(user);
  settingsScreen.hidden = true;
  authScreen.hidden = true;

  // A fresh sign-up gets the wizard once. The flag is per-device rather than
  // per-account on purpose: it's a UI nicety, not data worth a column.
  if (firstRun && !localStorage.getItem(ONBOARDED_KEY)) {
    openOnboarding();
  } else {
    localStorage.setItem(ONBOARDED_KEY, "1");
    navTo("today");
  }
  // Awaited so a redirect error set below isn't silently overwritten by the
  // status fetch's own (less specific) message resolving afterward.
  await loadWhoopStatus();
  handleWhoopRedirect();
  handleLaunchParams();
  refreshOfflineBanner();
  flushQueue();
  loadWater();
  loadPlan();
  loadReferrals();
  // The tab appears at sign-in; the figures behind it load when it is opened,
  // rather than on every boot for a screen most sessions never visit.
  syncAdminTab();
  handleBillingRedirect();
  // Last, and only once there is a diary to add to: someone who followed a
  // shared link straight into a sign-up lands on the sheet rather than losing
  // the link to the redirect.
  openPendingShare();
}

// WHOOP's OAuth callback redirects back to "/" with a query param — surface
// the result once, then strip it so a page refresh doesn't repeat it.
function handleWhoopRedirect() {
  const params = new URLSearchParams(window.location.search);
  const whoopResult = params.get("whoop");
  if (!whoopResult) return;

  if (whoopResult === "connected") {
    navTo("settings");
  } else if (whoopResult === "error") {
    navTo("settings");
    const reason = params.get("reason");
    whoopStatusText.textContent = reason ? `Couldn't connect WHOOP: ${reason}` : "Couldn't connect WHOOP — please try again.";
  }

  const url = new URL(window.location.href);
  url.searchParams.delete("whoop");
  url.searchParams.delete("reason");
  window.history.replaceState({}, "", url.pathname + url.search);
}

async function loadWhoopStatus() {
  try {
    const res = await fetch("/api/whoop/status");
    if (!res.ok) throw new Error();
    const status = await res.json();

    whoopUnconfiguredNote.hidden = status.configured;
    whoopConnectBtn.hidden = !status.configured || status.connected;
    whoopSyncBtn.hidden = !status.configured || !status.connected;
    whoopDisconnectBtn.hidden = !status.configured || !status.connected;

    applyTrackerAwareSettings(status.connected === true);

    if (!status.configured) {
      whoopStatusText.textContent = "Not connected";
    } else if (status.connected) {
      const synced = status.lastSyncedAt
        ? new Date(status.lastSyncedAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
        : "not yet";
      whoopStatusText.textContent = `Connected · last synced ${synced}`;
    } else {
      whoopStatusText.textContent = "Not connected";
    }
  } catch {
    whoopStatusText.textContent = "Couldn't check WHOOP status";
  }
}

whoopConnectBtn.addEventListener("click", () => {
  window.location.href = "/api/whoop/connect";
});

whoopSyncBtn.addEventListener("click", async () => {
  whoopSyncBtn.disabled = true;
  whoopSyncBtn.textContent = "Syncing…";
  try {
    const res = await fetch("/api/whoop/sync", { method: "POST" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(typeof body.error === "string" ? body.error : "Sync failed — please try again.");
    }
    await loadWhoopStatus();
    await loadWeek();
  } catch (error) {
    whoopStatusText.textContent = error.message;
  } finally {
    whoopSyncBtn.disabled = false;
    whoopSyncBtn.textContent = "Sync now";
  }
});

whoopDisconnectBtn.addEventListener("click", async () => {
  whoopDisconnectBtn.disabled = true;
  try {
    await fetch("/api/whoop/disconnect", { method: "POST" });
    await loadWhoopStatus();
    await loadWeek();
  } finally {
    whoopDisconnectBtn.disabled = false;
  }
});

/**
 * The sign-in form, and nothing else on the page.
 *
 * This used to hide three of the screens by name — the week, Today, and the
 * tab bar — which was every screen the app had when it was written. Signing
 * out from Settings, or Stats, or Food therefore left that screen sitting
 * under the sign-in card, so the page scrolled and the diary of the person
 * who had just signed out was still there to scroll to.
 *
 * Every screen goes now, from the same list navTo uses, so a screen added
 * later cannot be forgotten here. The onboarding and review screens are named
 * separately because they are detail views rather than tabs.
 */
function showAuthScreen() {
  for (const screenFor of Object.values(TAB_SCREENS)) screenFor().hidden = true;
  onboardingScreen.hidden = true;
  reviewScreen.hidden = true;
  showTabBar(false);

  // Anything still open over the top of a screen goes with it: a sheet left
  // hanging over the sign-in form belongs to a session that has ended.
  closeAllSheets();

  authScreen.hidden = false;
  setAuthMode("login");
  authForm.reset();
  // After setAuthMode, which resets the form to "log in" — showInviteBanner
  // switches it to sign-up when there is an invite to honour.
  authInviteEl.hidden = true;
  showInviteBanner();

  // "Start free" on the landing page means sign up, not log in. Arriving on
  // a log-in form after pressing a button that said "create an account" is a
  // small thing that costs real sign-ups. An invite takes precedence, but it
  // already lands on sign-up anyway, so the two agree.
  if (new URLSearchParams(window.location.search).has("signup")) setAuthMode("signup");

  // Back to the top, so the form is where it should be rather than wherever
  // the last screen happened to be scrolled to.
  window.scrollTo(0, 0);
}

/** Every modal and sheet the app can leave open. */
function closeAllSheets() {
  for (const el of document.querySelectorAll(".sheet, .share-modal, .photo-modal, .scan-modal")) {
    el.hidden = true;
  }
  document.body.classList.remove("sheet-open", "search-open");
  const search = document.getElementById("food-search-card");
  if (search) search.hidden = true;
}

async function checkAuth() {
  // A reset link lands on "/" with the token in the query. That view wins
  // over both the app and the sign-in form: someone following it is here to
  // set a password, whatever session the browser still has.
  const resetToken = new URLSearchParams(window.location.search).get("reset");
  if (resetToken) {
    // Same clean sweep as signing out: whatever was on screen belongs to a
    // session that is about to be replaced.
    showAuthScreen();
    setAuthHeading("Set a new password");
    authForm.hidden = true;
    authToggleBtn.parentElement.hidden = true;
    authForgotBtn.parentElement.hidden = true;
    googleSigninBtn.hidden = true;
    authDivider.hidden = true;
    resetForm.hidden = false;
    return;
  }

  const res = await fetch("/api/auth/me");
  if (res.ok) {
    showApp(await res.json());
  } else {
    showAuthScreen();
  }
}

// Bootstrap moved to the bottom of this file: checkAuth() now touches
// elements whose consts are declared further down (the reset-password view),
// and a const referenced before its declaration is evaluated is a
// ReferenceError, not a hoisted undefined.

// ── Exercise photo status ──────────────────────────────────────────────────
exercisePhotoInput.addEventListener("change", () => {
  exercisePhotoStatus.textContent = exercisePhotoInput.files[0]
    ? exercisePhotoInput.files[0].name
    : "Add a screenshot (optional)";
});

// ── Exercise form toggle ───────────────────────────────────────────────────
exerciseToggle.addEventListener("click", () => openLogSheet({ mode: "exercise", focus: true }));

// ── Exercise form submit ───────────────────────────────────────────────────
exerciseForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  exerciseError.hidden = true;

  const formData = new FormData();
  const text = exerciseText.value.trim();
  if (text) formData.append("text", text);
  if (exercisePhotoInput.files[0]) formData.append("photo", exercisePhotoInput.files[0]);

  if (!text && !exercisePhotoInput.files[0]) {
    exerciseError.textContent = "Describe the exercise or add a screenshot.";
    exerciseError.hidden = false;
    return;
  }

  exerciseSubmit.disabled = true;
  exerciseSubmit.textContent = "Estimating…";
  try {
    const res = await fetch("/api/exercises", { method: "POST", body: formData });
    if (!res.ok) throw new Error("Failed to log exercise.");
    exerciseForm.reset();
    exercisePhotoStatus.textContent = "Add a screenshot (optional)";
    closeLogSheet();
    haptic();
    showToast("Exercise logged");
    await refreshCurrentView();
  } catch (error) {
    exerciseError.textContent = error.message;
    exerciseError.hidden = false;
  } finally {
    exerciseSubmit.disabled = false;
    exerciseSubmit.textContent = "Log exercise";
  }
});

// ── Render exercises ───────────────────────────────────────────────────────
/**
 * One row per exercise, into whichever list asked for them.
 *
 * Two screens show the same rows now — My Week for the whole week, Today for
 * the day you are looking at — so the container and the reload are arguments
 * rather than the two globals they used to be. Editing or deleting from Today
 * has to reload Today: calling loadWeek() from there would leave the row you
 * just changed on screen, unchanged, which reads as the edit having failed.
 */
function renderExerciseRows(container, exercises, refresh) {
  container.innerHTML = "";
  for (const ex of exercises) {
    const row = document.createElement("div");
    row.className = "exercise-entry";

    const icon = document.createElement("span");
    icon.className = "exercise-icon";
    icon.innerHTML = ex.fromWhoop ? ICONS.watch : ICONS.activity;

    const label = document.createElement("span");
    label.className = "exercise-label";
    label.textContent = ex.description;
    const timeLine = document.createElement("span");
    timeLine.className = "exercise-time";
    const exDate = new Date(ex.timestamp);
    const isToday = exDate.toDateString() === new Date().toDateString();
    timeLine.textContent = isToday ? timeFmt.format(exDate) : `${dateFmt.format(exDate)}, ${timeFmt.format(exDate)}`;
    label.appendChild(document.createElement("br"));
    label.appendChild(timeLine);

    const kcal = document.createElement("span");
    kcal.className = "exercise-kcal";
    kcal.textContent = ex.kcalBurned !== null ? `−${ex.kcalBurned} kcal` : "kcal unknown";

    const editBtn = document.createElement("button");
    editBtn.className = "exercise-del";
    editBtn.innerHTML = ICONS.pencil;
    editBtn.type = "button";
    editBtn.title = "Edit";
    editBtn.setAttribute("aria-label", "Edit exercise");
    editBtn.addEventListener("click", () => enterExerciseEditMode(row, ex, refresh));

    const delBtn = document.createElement("button");
    delBtn.className = "exercise-del exercise-del--danger";
    delBtn.innerHTML = ICONS.x;
    delBtn.type = "button";
    delBtn.setAttribute("aria-label", "Delete exercise");
    // Auto-imported entries reappear on the next WHOOP sync since they're
    // matched by the workout's own id, not tracked as user-deleted.
    if (ex.fromWhoop) delBtn.title = "Auto-imported from WHOOP — will reappear on next sync";
    delBtn.addEventListener("click", () => deleteExercise(ex.id, refresh, row));

    row.append(icon, label, kcal, editBtn, delBtn);
    container.appendChild(row);
  }
}

/** My Week's list, which is every exercise in the week. */
function renderExercises(exercises) {
  renderExerciseRows(exerciseListEl, exercises, loadWeek);
}

/**
 * Today's list, which is the day on screen rather than today specifically —
 * the day nav steps back through earlier ones and the heading follows.
 *
 * Hidden when the day has none. A rest day showing an empty box under a
 * heading is worse than the section not being there, and Today is already the
 * longest screen in the app.
 */
function renderTodayExercise(exercises, isToday) {
  const list = exercises ?? [];
  todayExerciseSection.hidden = list.length === 0;
  if (list.length === 0) return;

  todayExerciseHeading.textContent = isToday ? "Exercise today" : "Exercise that day";

  // Only what was actually scored. An exercise with no kcal on it is still
  // worth showing as a row, but adding it in as a zero would quietly
  // understate the total rather than admit it is incomplete.
  const scored = list.filter((ex) => ex.kcalBurned !== null && ex.kcalBurned !== undefined);
  const burned = scored.reduce((sum, ex) => sum + ex.kcalBurned, 0);
  todayExerciseTotal.textContent = scored.length === 0
    ? ""
    : scored.length === list.length
      ? `${burned} kcal`
      : `${burned} kcal from ${scored.length} of ${list.length}`;

  renderExerciseRows(todayExerciseListEl, list, loadToday);
}

function deleteExercise(id, refresh, row) {
  deleteWithUndo({ url: `/api/exercises/${id}`, rows: row ? [row] : [], message: "Exercise deleted", refresh });
}

// ── Calorie balance widget ──────────────────────────────────────────────────
// TDEE (Mifflin-St Jeor) — used as the "calories out" estimate only when
// WHOOP isn't connected and there's no measured burn to use instead.
/**
 * What to measure a day's eating against when there's no tracker.
 *
 * The manual target wins over the body-stats estimate: a figure someone typed
 * in is a statement of what they're aiming at, and quietly showing them a
 * Mifflin-St Jeor guess instead ignores the thing they told us. Only a real
 * measurement (WHOOP) beats it, and that's handled per-day by the callers,
 * which have the burn data this doesn't.
 *
 * Returns the kind as well as the number, because the two aren't
 * interchangeable: a burn estimate supports "deficit" and a projected weight
 * change, a target only supports "under" and "over".
 */
function dailyReference() {
  const target = currentUser?.dailyCalorieTarget ?? null;
  if (target) return { kcal: target, kind: "target" };
  const tdee = calculateTdee(currentUser);
  if (tdee) return { kcal: tdee, kind: "estimate" };
  return null;
}

// Mifflin-St Jeor's final term depends on sex: +5 for men, -161 for women.
// Kept in step with sexConstant() in src/routes/stats.ts, which is the source
// of truth — an unset value takes the midpoint, wrong by 83 for everyone
// rather than wrong by 166 for half of them.
const SEX_CONSTANTS = { male: 5, female: -161 };
const SEX_CONSTANT_UNKNOWN = (SEX_CONSTANTS.male + SEX_CONSTANTS.female) / 2;

function sexConstant(sex) {
  return sex && sex in SEX_CONSTANTS ? SEX_CONSTANTS[sex] : SEX_CONSTANT_UNKNOWN;
}

function calculateTdee(user) {
  const { weightKg, heightCm, ageYears, activityLevel, sex } = user ?? {};
  if (!weightKg || !heightCm || !ageYears || !activityLevel) return null;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + sexConstant(sex);
  const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 };
  return bmr * (multipliers[activityLevel] ?? 1.2);
}

function renderBudgetWidget(week) {
  const whoop = week.whoop;

  const caloriesIn = week.totalKcal ?? 0;

  let caloriesOut = null;
  let sourceLabel = "";
  // A measured burn supports "deficit" and a projected weight change; a
  // target only supports "under" and "over". Tracked so the labels below can
  // say what the number actually is rather than calling a target a burn.
  let comparedAgainst = "burn";

  if (whoop?.connected && whoop.dailyBurn) {
    caloriesOut = 0;
    for (const d of whoop.dailyBurn) {
      if (d.future || d.kcalWeighted == null) continue;
      caloriesOut += d.kcalWeighted;
    }
    sourceLabel = "WHOOP";
  } else {
    const reference = dailyReference();
    if (reference && week.daysLogged > 0) {
      caloriesOut = Math.round(reference.kcal * week.daysLogged);
      sourceLabel = reference.kind === "target" ? "your target" : "estimated";
      comparedAgainst = reference.kind === "target" ? "target" : "burn";
    }
  }

  if (caloriesOut === null) {
    budgetWidget.hidden = true;
    return;
  }
  budgetWidget.hidden = false;

  budgetSourceLabel.textContent = sourceLabel
    ? `vs ${sourceLabel === "WHOOP" ? "WHOOP burn" : sourceLabel === "estimated" ? "estimated burn" : sourceLabel}`
    : "";
  balanceInTotal.textContent = caloriesIn.toLocaleString();
  balanceOutTotal.textContent = caloriesOut.toLocaleString();
  balanceOutCaption.textContent = comparedAgainst === "target" ? "target so far" : "kcal out";

  // Direct so-far numbers — no projection to the rest of the week.
  const net = caloriesIn - caloriesOut; // positive = surplus, negative = deficit
  const kgChange = -net / 7700; // positive = lost, negative = gained

  balanceDiffCell.className = "balance-cell";
  balanceKgCell.className = "balance-cell";

  if (net <= 0) {
    balanceDiffCell.classList.add("balance-cell--loss");
    balanceDiff.textContent = `−${Math.abs(net).toLocaleString()}`;
    balanceDiffCaption.textContent = comparedAgainst === "target" ? "under target" : "kcal deficit";
  } else {
    balanceDiffCell.classList.add("balance-cell--gain");
    balanceDiff.textContent = `+${net.toLocaleString()}`;
    balanceDiffCaption.textContent = comparedAgainst === "target" ? "over target" : "kcal surplus";
  }

  // A weight projection needs a burn figure. Against a target it would be
  // predicting the scale from what you meant to eat, which it can't do — so
  // the cell goes rather than showing a number with no basis.
  balanceKgCell.hidden = comparedAgainst === "target";
  if (comparedAgainst === "target") return;

  if (kgChange >= 0) {
    balanceKgCell.classList.add("balance-cell--loss");
    balanceKg.textContent = kgChange.toFixed(2);
    balanceKgCaption.textContent = "kg lost";
  } else {
    balanceKgCell.classList.add("balance-cell--gain");
    balanceKg.textContent = Math.abs(kgChange).toFixed(2);
    balanceKgCaption.textContent = "kg gained";
  }
}

// ── Unit preference ────────────────────────────────────────────────────────
function applyUnitPreference() {
  if (useImperial) {
    unitsImperialBtn.classList.add("units-btn--active");
    unitsMetricBtn.classList.remove("units-btn--active");
    weightLabel.textContent = "Weight (lbs)";
    settingsWeight.placeholder = "e.g. 210";
    settingsWeight.min = "66";
    settingsWeight.max = "660";
    goalLabel.textContent = "Target loss (lbs/week)";
    settingsGoal.placeholder = "e.g. 1.0";
    settingsGoal.max = "6";
    goalWeightLabel.textContent = "Goal weight (lbs)";
    settingsGoalWeight.placeholder = "e.g. 187";
    settingsGoalWeight.min = "66";
    settingsGoalWeight.max = "1540";
    heightCmWrap.hidden = true;
    heightFtWrap.hidden = false;
  } else {
    unitsMetricBtn.classList.add("units-btn--active");
    unitsImperialBtn.classList.remove("units-btn--active");
    weightLabel.textContent = "Weight (kg)";
    settingsWeight.placeholder = "e.g. 95";
    settingsWeight.min = "30";
    settingsWeight.max = "300";
    goalLabel.textContent = "Target loss (kg/week)";
    settingsGoal.placeholder = "e.g. 0.5";
    settingsGoal.max = "3";
    goalWeightLabel.textContent = "Goal weight (kg)";
    settingsGoalWeight.placeholder = "e.g. 85";
    settingsGoalWeight.min = "30";
    settingsGoalWeight.max = "700";
    heightCmWrap.hidden = false;
    heightFtWrap.hidden = true;
  }
}

function switchUnits(imperial) {
  // Measurements follow the same unit preference as weight — a screen that
  // showed a waist in inches and a weight in kilos would be worse than either.
  setTimeout(() => {
    if (measurements.length > 0) renderMeasurements();
  }, 0);
  // Read current field values and convert them before switching display
  if (currentUser) {
    const oldWeightKg = currentUser.weightKg;
    const oldHeightCm = currentUser.heightCm;
    const oldGoalKg = currentUser.weeklyGoalKg;

    useImperial = imperial;
    localStorage.setItem("units", imperial ? "imperial" : "metric");
    applyUnitPreference();

    if (oldWeightKg) {
      settingsWeight.value = imperial ? +(oldWeightKg * 2.20462).toFixed(1) : oldWeightKg;
    }
    if (oldHeightCm) {
      if (imperial) {
        const totalIn = oldHeightCm / 2.54;
        settingsHeightFt.value = Math.floor(totalIn / 12);
        settingsHeightIn.value = Math.round(totalIn % 12);
      } else {
        settingsHeight.value = oldHeightCm;
      }
    }
    if (oldGoalKg) {
      settingsGoal.value = imperial ? +(oldGoalKg * 2.20462).toFixed(2) : oldGoalKg;
    }
  } else {
    useImperial = imperial;
    localStorage.setItem("units", imperial ? "imperial" : "metric");
    applyUnitPreference();
  }
  if (!statsScreen.hidden) renderStats();
}

// Switching units rewrites the same figures in another unit, and the round
// trip can move a decimal. That is not a change anybody made, so a form that
// was clean before the switch is clean after it.
function switchUnitsKeepingClean(imperial) {
  const wasDirty = settingsSave.classList.contains("settings-save--dirty");
  switchUnits(imperial);
  if (!wasDirty) setTimeout(markSettingsClean, 0);
}
unitsMetricBtn.addEventListener("click", () => switchUnitsKeepingClean(false));
unitsImperialBtn.addEventListener("click", () => switchUnitsKeepingClean(true));

// Apply on page load
applyUnitPreference();

// ── Barcode scanner ────────────────────────────────────────────────────────

let scanStream = null;
let scanRafId = null;
let quaggaLoopActive = false;
// Whether the scanner UI is up. Kept apart from scanStream because the stream
// now outlives a close (see below), so the detector loops can't use the
// stream's existence to decide whether to keep going.
let scannerActive = false;
let cameraReleaseTimer = null;

// How long a camera stream is held after the scanner closes. Safari asks for
// permission on every getUserMedia call, so a stream that dies between scans
// means a fresh prompt for every single scan. Holding it across a scanning
// burst turns that into one prompt. It is still released afterwards — and
// shortly after the app is backgrounded — so the camera indicator never stays
// lit on an idle app.
const CAMERA_HOLD_MS = 300_000;
// Grace before a backgrounded app gives the camera up. Glancing at a message
// between two scans used to end the stream the moment the app lost focus, and
// the next scan had to ask for permission all over again — which is most of
// what "it asks every time" actually was. The tracks are disabled throughout,
// so no frames are captured while the app is away.
const CAMERA_BACKGROUND_GRACE_MS = 90_000;

async function acquireCameraStream() {
  clearTimeout(cameraReleaseTimer);
  const live = scanStream?.getVideoTracks().some((t) => t.readyState === "live");
  if (live) {
    // Held streams are left attached but muted between scans; wake it back up.
    scanStream.getVideoTracks().forEach((t) => { t.enabled = true; });
    return scanStream;
  }
  releaseCameraStream();
  scanStream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: "environment",
      // Asked for, not demanded — every one of these is a hint the browser is
      // free to ignore. A barcode needs resolution to survive being scaled
      // down for the decoder, and continuous focus is what lets someone move
      // the phone towards the packet until it locks rather than having one go
      // at whatever the camera happened to be focused on when it opened.
      width: { ideal: 1280 },
      height: { ideal: 720 },
      focusMode: "continuous",
    },
  });
  // iOS can end a track on its own — a phone call, another app taking the
  // camera. Forgetting it here means the next open asks for a fresh one
  // instead of handing the detector a dead stream.
  for (const track of scanStream.getVideoTracks()) {
    track.addEventListener("ended", () => {
      if (scanStream && scanStream.getVideoTracks().includes(track)) scanStream = null;
    });
  }
  return scanStream;
}

function releaseCameraStream() {
  clearTimeout(cameraReleaseTimer);
  if (!scanStream) return;
  scanStream.getTracks().forEach((t) => t.stop());
  scanStream = null;
  scanVideo.srcObject = null;
}

// What the status line says, and when. Scanning a barcode is a physical skill
// — distance, steadiness, light — and the difference between "this is broken"
// and "move a bit closer" is usually one sentence at the right moment.
const SCAN_HINTS = [
  { after: 0, text: "Line the barcode up inside the box." },
  { after: 6000, text: "Still looking — hold steady, about 15cm away, and keep the barcode flat." },
  { after: 15000, text: "No luck yet. More light usually does it, or type the numbers under the barcode in below." },
];
let scanHintTimers = [];
let scanStartedAt = 0;

function startScanHints() {
  stopScanHints();
  scanStartedAt = Date.now();
  scanManualRow.hidden = true;
  for (const hint of SCAN_HINTS) {
    if (hint.after === 0) {
      scanStatusEl.textContent = hint.text;
      continue;
    }
    scanHintTimers.push(
      setTimeout(() => {
        if (!scannerActive) return;
        scanStatusEl.textContent = hint.text;
        // The typed fallback appears with the hint that mentions it, rather
        // than sitting there from the start suggesting the scan won't work.
        if (hint.after >= 15000) scanManualRow.hidden = false;
      }, hint.after),
    );
  }
}

function stopScanHints() {
  for (const timer of scanHintTimers) clearTimeout(timer);
  scanHintTimers = [];
}

function openScanner() {
  setModalOpen(scanModal, true);
  scannerActive = true;
  scanStatusEl.textContent = "Starting the camera…";
  scanManualRow.hidden = true;
  scanManualInput.value = "";

  acquireCameraStream()
    .then((stream) => {
      if (!scannerActive) return;
      // Re-attached only when it isn't already the same stream, so reopening
      // within the hold window doesn't restart the capture session.
      if (scanVideo.srcObject !== stream) scanVideo.srcObject = stream;
      // Closing the scanner pauses the video, which rejects a play() that is
      // still starting up. Nothing has gone wrong when that happens, so it is
      // swallowed rather than left as an unhandled rejection.
      scanVideo.play().catch(() => {});
      startScanHints();
      if (typeof BarcodeDetector !== "undefined") {
        runBarcodeDetectorLoop();
      } else {
        // Safari and Firefox have no BarcodeDetector, so the decoder comes off
        // a CDN. If that fetch fails the scanner would otherwise sit on
        // "Searching for barcode…" for ever with nothing running behind it.
        loadQuagga2().then(runQuaggaLoop).catch(() => {
          stopScanHints();
          scanStatusEl.textContent =
            "Couldn't load the barcode reader — check your connection, or type the numbers in below.";
          scanManualRow.hidden = false;
        });
      }
    })
    .catch(() => {
      stopScanHints();
      scanStatusEl.textContent =
        "Camera access denied — allow camera use for this site and try again, or type the numbers in below.";
      scanManualRow.hidden = false;
    });
}

function stopScanner() {
  scannerActive = false;
  stopScanHints();
  if (scanRafId) {
    cancelAnimationFrame(scanRafId);
    scanRafId = null;
  }
  clearTimeout(scanTickTimer);
  quaggaLoopActive = false;

  // The stream stays attached to the video element. Detaching it (srcObject =
  // null) tears the capture session down on iOS: the track ends, the hold
  // below has nothing left to hold, and the next scan asks for permission
  // again — which is exactly what the hold was added to stop. Pausing and
  // muting the track keeps the session alive with no frames flowing.
  scanVideo.pause();
  scanStream?.getVideoTracks().forEach((t) => { t.enabled = false; });
  setModalOpen(scanModal, false);

  clearTimeout(cameraReleaseTimer);
  cameraReleaseTimer = setTimeout(releaseCameraStream, CAMERA_HOLD_MS);
}

// Backgrounding the app stops the frames immediately but keeps the capture
// session for a short while, so a quick switch to another app doesn't cost a
// permission prompt on the way back. Coming back puts the normal hold back.
document.addEventListener("visibilitychange", () => {
  if (scannerActive || !scanStream) return;
  clearTimeout(cameraReleaseTimer);
  if (document.hidden) {
    scanStream.getVideoTracks().forEach((t) => { t.enabled = false; });
    cameraReleaseTimer = setTimeout(releaseCameraStream, CAMERA_BACKGROUND_GRACE_MS);
  } else {
    cameraReleaseTimer = setTimeout(releaseCameraStream, CAMERA_HOLD_MS);
  }
});

// Typing the numbers under the barcode. Not every packet scans — a crumpled
// wrapper, a curved tin, a dark kitchen — and the numbers are printed right
// there.
scanManualForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = scanManualInput.value.replace(/\D/g, "");
  if (code.length < 6) {
    scanStatusEl.textContent = "That doesn't look like a barcode — it's usually 8 or 13 digits.";
    return;
  }
  handleBarcode(code);
});

// Native BarcodeDetector (Chrome, Edge, Android WebView)
function runBarcodeDetectorLoop() {
  const detector = new BarcodeDetector({
    formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "itf", "qr_code"],
  });

  async function tick() {
    if (!scannerActive) return;
    try {
      const results = await detector.detect(scanVideo);
      if (results.length > 0) {
        handleBarcode(results[0].rawValue);
        return;
      }
    } catch {
      // video not ready yet — keep looping
    }
    scanRafId = requestAnimationFrame(tick);
  }

  scanRafId = requestAnimationFrame(tick);
}

// Quagga2 fallback (Firefox, iOS Safari)
let quagga2Promise = null;
function loadQuagga2() {
  if (quagga2Promise) return quagga2Promise;
  quagga2Promise = new Promise((resolve, reject) => {
    if (window.Quagga) { resolve(); return; }
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@ericblade/quagga2@1.7.4/dist/quagga.min.js";
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return quagga2Promise;
}

// Quagga has to be handed a still image, and producing one costs real time on
// a phone. Two things made this feel like it took a single shot the moment the
// camera opened and then gave up: a full-resolution PNG encoded for every
// animation frame, which pinned the main thread so the preview stopped
// updating and there was no way to aim; and no gap between attempts, so each
// encode started before the last had been decoded.
//
// So: a fixed cadence rather than every frame, a downscaled JPEG rather than a
// full-size PNG, and attempts that alternate between the area inside the
// reticle and the whole frame — the crop is faster and ignores the clutter
// around the packet, the full frame catches someone aiming slightly off.
const SCAN_INTERVAL_MS = 120;
const SCAN_FRAME_WIDTH = 720;
// Matches .scan-reticle's inset of 25% top/bottom and 10% left/right.
const RETICLE = { x: 0.1, y: 0.25, w: 0.8, h: 0.5 };
let scanTickTimer = null;

function runQuaggaLoop() {
  quaggaLoopActive = true;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let useReticle = true;

  function schedule() {
    clearTimeout(scanTickTimer);
    scanTickTimer = setTimeout(tick, SCAN_INTERVAL_MS);
  }

  function tick() {
    if (!quaggaLoopActive || !scannerActive) return;
    if (scanVideo.readyState < 2 || !scanVideo.videoWidth) { schedule(); return; }

    const vw = scanVideo.videoWidth;
    const vh = scanVideo.videoHeight;
    const crop = useReticle
      ? { sx: vw * RETICLE.x, sy: vh * RETICLE.y, sw: vw * RETICLE.w, sh: vh * RETICLE.h }
      : { sx: 0, sy: 0, sw: vw, sh: vh };
    useReticle = !useReticle;

    const scale = Math.min(1, SCAN_FRAME_WIDTH / crop.sw);
    canvas.width = Math.round(crop.sw * scale);
    canvas.height = Math.round(crop.sh * scale);
    ctx.drawImage(scanVideo, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.7);

    window.Quagga.decodeSingle(
      {
        src: dataUrl,
        numOfWorkers: 0,
        locate: true,
        inputStream: { size: SCAN_FRAME_WIDTH },
        // halfSample trades a little sensitivity for a lot of speed, which is
        // the right way round when there are eight attempts a second.
        locator: { patchSize: "medium", halfSample: true },
        decoder: { readers: ["ean_reader", "ean_8_reader", "upc_reader", "upc_e_reader", "code_128_reader"] },
      },
      (result) => {
        if (!quaggaLoopActive || !scannerActive) return;
        if (result?.codeResult?.code) handleBarcode(result.codeResult.code);
        else schedule();
      },
    );
  }

  schedule();
}

async function handleBarcode(code) {
  stopScanHints();
  scanStatusEl.textContent = "Looking up product…";
  const product = await lookupBarcode(code);
  stopScanner();
  openProductSheet(product);
}

/**
 * A scanned barcode, answered from the phone first.
 *
 * A product's calories don't change between one shop and the next, so a
 * barcode that has been scanned before is answered from the phone's own store
 * straight away — instantly, and with no signal at all. The lookup still runs
 * behind that to keep the figures current, but nobody waits for it.
 *
 * The lookup itself goes through this app's server rather than straight to
 * Open Food Facts: the server can identify itself the way Open Food Facts asks
 * callers to, it can fall back to a second database for the barcodes Open Food
 * Facts has never been shown, and its answer is cached once for everybody.
 */
async function lookupBarcode(barcode) {
  const cached = await readCachedBarcode(barcode);
  if (cached) {
    // Refreshed behind the answer, not in front of it.
    fetchBarcode(barcode).then((fresh) => {
      if (fresh) cacheBarcode(barcode, fresh);
    }).catch(() => {});
    return cached;
  }

  const fresh = await fetchBarcode(barcode);
  if (fresh) {
    cacheBarcode(barcode, fresh);
    return fresh;
  }
  return emptyProduct(barcode);
}

/** Turns a search result from the server into what the product sheet wants. */
async function fetchBarcode(barcode) {
  try {
    const res = await fetch(`/api/food-search/barcode/${encodeURIComponent(barcode)}`);
    if (!res.ok) return null;
    const { product } = await res.json();
    if (!product) return null;
    return {
      barcode,
      name: product.name ?? null,
      brand: product.brand ?? null,
      kcalPer100g: product.per100g?.kcal ?? null,
      macrosPer100g: {
        protein: product.per100g?.protein ?? null,
        carbs: product.per100g?.carbs ?? null,
        fat: product.per100g?.fat ?? null,
        fibre: product.per100g?.fibre ?? null,
        sugar: product.per100g?.sugar ?? null,
        satFat: product.per100g?.satFat ?? null,
        salt: product.per100g?.salt ?? null,
      },
      defaultServing: product.servingGrams ?? null,
    };
  } catch {
    return null;
  }
}

// Enough for a shop's worth of regulars several times over. Beyond it the
// least recently scanned go, so the store can't grow without limit on a phone.
const BARCODE_CACHE_MAX = 400;

async function readCachedBarcode(barcode) {
  try {
    const store = await barcodeTx("readonly");
    const row = await requestToPromise(store.get(barcode));
    return row?.product ?? null;
  } catch {
    // IndexedDB blocked, as it is in some private-browsing modes. No cache is
    // a slower scan, not a broken one.
    return null;
  }
}

async function cacheBarcode(barcode, product) {
  try {
    const store = await barcodeTx("readwrite");
    await requestToPromise(store.put({ barcode, product, at: Date.now() }));
    const all = await requestToPromise(store.getAll());
    if (all.length <= BARCODE_CACHE_MAX) return;
    const surplus = all.sort((a, b) => a.at - b.at).slice(0, all.length - BARCODE_CACHE_MAX);
    for (const row of surplus) await requestToPromise(store.delete(row.barcode));
  } catch {
    // Same again: a cache that won't write is not worth failing a scan over.
  }
}

function emptyProduct(barcode) {
  return {
    barcode,
    name: null,
    brand: null,
    kcalPer100g: null,
    macrosPer100g: { protein: null, carbs: null, fat: null },
    defaultServing: null,
  };
}

// ── Confirm sheet ───────────────────────────────────────────────────────────
// One rule, everywhere: the app never puts its own guess in the diary without
// you seeing it first. Anything estimated or looked up lands here, editable,
// and only reaches the diary when "Save" is pressed. Things you approved
// earlier (a saved meal, a favourite, a repeat) still save on one tap — but
// they say so, with an undo. Before this, a photo estimate saved itself and
// then offered "Save corrections", while a scan waited for a second tap; that
// inconsistency is what this replaces.

const confirmSheet = document.getElementById("confirm-sheet");
const confirmTitleEl = document.getElementById("confirm-title");
const confirmSourceEl = document.getElementById("confirm-source");
const confirmNoteEl = document.getElementById("confirm-note");
const confirmWarningEl = document.getElementById("confirm-warning");
const confirmItemsEl = document.getElementById("confirm-items");
const confirmTotalEl = document.getElementById("confirm-total");
const confirmErrorEl = document.getElementById("confirm-error");
const confirmSaveBtn = document.getElementById("confirm-save");
const confirmDiscardBtn = document.getElementById("confirm-discard");
const confirmAltBtn = document.getElementById("confirm-alt");

// Null whenever the sheet is closed, so a stale save can't fire after it.
let confirmState = null;

/**
 * @param {object} opts
 * @param {Array} opts.items      rows to show, in the API's item shape
 * @param {string} opts.sourceLabel  badge text: where these figures came from
 * @param {string} [opts.note]    one line under the title
 * @param {string} [opts.warning] shown in red — a missing figure, say
 * @param {{label: string, run: Function}} [opts.alt]  optional third button
 */

// The meal on the confirm sheet. The log form's choice arrives here, and this
// is the screen where the figures get checked before anything is saved — so it
// is the natural place to notice the meal is wrong and fix it, rather than
// saving and then editing the entry.
const confirmMealRow = document.getElementById("confirm-meal-row");
const confirmMealBtns = document.getElementById("confirm-meal-btns");

function renderConfirmMealRow() {
  confirmMealRow.hidden = !mealTagsOn();
  if (!mealTagsOn()) return;

  confirmMealBtns.innerHTML = "";
  const options = [
    { key: null, label: "\u2014" },
    ...MEAL_TAG_SLOTS.map((slot) => ({ key: slot, label: mealTagName(slot) })),
  ];
  // undefined would mean "nobody was asked", which is not true once this row
  // is on the screen — the sheet always sends an answer, even if it is none.
  const current = confirmState.mealType ?? null;
  for (const option of options) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "log-week-btn";
    btn.classList.toggle("log-week-btn--active", option.key === current);
    btn.textContent = option.label;
    if (option.key === null) btn.setAttribute("aria-label", "No meal tag");
    btn.addEventListener("click", () => {
      confirmState.mealType = option.key;
      haptic();
      renderConfirmMealRow();
    });
    confirmMealBtns.appendChild(btn);
  }
}

function openConfirmSheet({
  items,
  imageUrl = null,
  rawInput = null,
  source = "ai",
  lastWeek = false,
  // The day the entry belongs to, and the meal it was tagged with, captured
  // when the form was submitted. Both were being accepted by the caller and
  // then dropped on the floor here — the sheet only carried the five fields
  // below — so a meal tagged Breakfast saved as whatever the clock said, and
  // logging while looking at an earlier day wrote to today.
  date = null,
  mealType = undefined,
  sourceLabel = "Estimate",
  note = "",
  warning = "",
  alt = null,
}) {
  confirmState = {
    items: items.map((item) => {
      const normalised = normaliseConfirmItem(item);
      captureConfirmBase(normalised);
      return normalised;
    }),
    imageUrl,
    rawInput,
    source,
    lastWeek,
    date,
    mealType,
  };

  renderConfirmMealRow();
  confirmSourceEl.textContent = sourceLabel;
  confirmNoteEl.textContent = note;
  confirmNoteEl.hidden = !note;
  const missingKcal = confirmState.items.some((i) => i.kcal === null);
  const effectiveWarning =
    warning
    || (missingKcal
      ? "That one couldn't be estimated — type the calories in yourself before saving."
      : "");
  confirmWarningEl.textContent = effectiveWarning;
  confirmWarningEl.hidden = !effectiveWarning;
  confirmErrorEl.hidden = true;

  confirmState.alt = alt;
  confirmAltBtn.hidden = !alt;
  if (alt) confirmAltBtn.textContent = alt.label;

  renderConfirmItems();
  confirmSheet.hidden = false;
  document.body.classList.add("sheet-open");
}

function normaliseConfirmItem(item) {
  return {
    label: item.label ?? "",
    kcal: item.kcal ?? null,
    protein: item.proteinG ?? item.protein ?? null,
    carbs: item.carbsG ?? item.carbs ?? null,
    fat: item.fatG ?? item.fat ?? null,
    // Carried rather than shown: the sheet only offers the three macros to
    // edit, but the rest of the label came back with the estimate and has to
    // reach the diary. Dropping them here is exactly how the meal tag and the
    // logging date were once lost.
    fibre: item.fibreG ?? item.fibre ?? null,
    sugar: item.sugarG ?? item.sugar ?? null,
    satFat: item.satFatG ?? item.satFat ?? null,
    salt: item.saltG ?? item.salt ?? null,
    quantity: item.quantity ?? 1,
    // What one of them is — "g" off a packet, "slice" or "biscuit" off a
    // database's own serving. Null leaves the row a plain multiple, which is
    // what an estimate always is.
    unitLabel: item.unitLabel ?? null,
    // Set only for packet items: per-100g figures plus the serving size, so
    // changing the grams rescales calories and macros off the real label
    // rather than an estimate.
    per100: item.per100 ?? null,
    grams: item.grams ?? null,
  };
}

/** The figures the sheet rescales: everything that is a total for the row. */
const CONFIRM_FIGURES = ["kcal", "protein", "carbs", "fat", "fibre", "sugar", "satFat", "salt"];

/**
 * Remembers what one of something is, so the quantity box can rescale.
 *
 * Taken once when the row is built rather than divided out on every keystroke:
 * repeatedly dividing and re-multiplying a rounded figure walks it away from
 * where it started, and "2 then back to 1" should give back the number the
 * estimate actually produced.
 */
function captureConfirmBase(item) {
  const qty = item.quantity > 0 ? item.quantity : 1;
  item.base = {};
  for (const key of CONFIRM_FIGURES) {
    item.base[key] = item[key] === null || item[key] === undefined ? null : item[key] / qty;
  }
}

/** Recalculates a row's figures from its quantity. */
function applyConfirmQuantity(item) {
  if (!item.base) return;
  const qty = item.quantity > 0 ? item.quantity : 1;
  for (const key of CONFIRM_FIGURES) {
    const base = item.base[key];
    if (base === null) continue;
    item[key] = key === "kcal" ? Math.round(base * qty) : Math.round(base * qty * 10) / 10;
  }
}

function closeConfirmSheet() {
  confirmState = null;
  confirmSheet.hidden = true;
  confirmItemsEl.innerHTML = "";
  document.body.classList.remove("sheet-open");
}

/**
 * Recalculates one packet row's figures from its serving size.
 *
 * A packet row has no quantity box — its grams box is the same question in the
 * unit the row is actually measured in — so `item.base` is never applied to it
 * and doesn't need refreshing here.
 */
function applyPer100(item) {
  if (!item.per100 || item.grams === null) return;
  const scale = (value) => (value === null || value === undefined ? null : Math.round((value * item.grams) / 100 * 10) / 10);
  item.kcal = item.per100.kcal === null ? null : Math.round((item.per100.kcal * item.grams) / 100);
  item.protein = scale(item.per100.protein);
  item.carbs = scale(item.per100.carbs);
  item.fat = scale(item.per100.fat);
  // The rest of the label rescales with everything else — a packet's fibre is
  // per 100g the same way its protein is.
  item.fibre = scale(item.per100.fibre ?? null);
  item.sugar = scale(item.per100.sugar ?? null);
  item.satFat = scale(item.per100.satFat ?? null);
  item.salt = scale(item.per100.salt ?? null);
}

function renderConfirmItems() {
  confirmItemsEl.innerHTML = "";
  // Macro fields would be pure clutter for someone tracking calories alone,
  // so they appear when macros are on or when there are figures to show.
  const anyMacros = confirmState.items.some((i) => i.protein !== null || i.carbs !== null || i.fat !== null);
  const showMacros = showsFigures() || anyMacros;

  confirmState.items.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "confirm-item";

    // The inputs a serving-size change has to update in place. Populated as
    // they are built below; syncDerivedFields writes today's figures back
    // into them without touching the DOM the user is typing in.
    const derived = { kcal: null, protein: null, carbs: null, fat: null };
    function syncDerivedFields() {
      if (derived.kcal) derived.kcal.value = item.kcal ?? "";
      for (const key of ["protein", "carbs", "fat"]) {
        if (derived[key]) derived[key].value = item[key] ?? "";
      }
      renderConfirmTotal();
    }

    const top = document.createElement("div");
    top.className = "confirm-item-top";

    const labelField = document.createElement("label");
    labelField.className = "confirm-label-field";
    const labelCaption = document.createElement("span");
    labelCaption.textContent = "Item";
    const labelInput = document.createElement("input");
    labelInput.type = "text";
    labelInput.className = "confirm-label";
    labelInput.value = item.label;
    labelInput.addEventListener("input", () => {
      item.label = labelInput.value;
    });
    labelField.append(labelCaption, labelInput);

    const kcalField = document.createElement("label");
    kcalField.className = "confirm-kcal-field";
    const kcalCaption = document.createElement("span");
    kcalCaption.textContent = "kcal";
    const kcalInput = document.createElement("input");
    kcalInput.type = "number";
    kcalInput.min = "0";
    kcalInput.className = "confirm-kcal";
    kcalInput.value = item.kcal ?? "";
    kcalInput.addEventListener("input", () => {
      item.kcal = kcalInput.value === "" ? null : Number(kcalInput.value);
      renderConfirmTotal();
    });
    kcalField.append(kcalCaption, kcalInput);
    derived.kcal = kcalInput;

    top.append(labelField, kcalField);

    if (confirmState.items.length > 1) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "confirm-remove";
      remove.setAttribute("aria-label", `Remove ${item.label || "this item"}`);
      remove.innerHTML = ICONS.x;
      remove.addEventListener("click", () => {
        confirmState.items.splice(index, 1);
        renderConfirmItems();
      });
      top.appendChild(remove);
    }

    row.appendChild(top);

    if (item.per100) {
      const servingRow = document.createElement("label");
      servingRow.className = "confirm-serving";
      const caption = document.createElement("span");
      caption.textContent = "Serving (g)";
      const gramsInput = document.createElement("input");
      gramsInput.type = "number";
      gramsInput.min = "1";
      gramsInput.step = "1";
      gramsInput.value = item.grams ?? "";
      // Writes into the sibling fields rather than re-rendering the list.
      // Rebuilding replaced the very input being typed into, so iOS closed
      // the keyboard after every digit — 250g took five attempts.
      gramsInput.addEventListener("input", () => {
        item.grams = gramsInput.value === "" ? null : Number(gramsInput.value);
        applyPer100(item);
        syncDerivedFields();
      });
      servingRow.append(caption, gramsInput);
      row.appendChild(servingRow);
    } else {
      // The sheet's note has long said "change the quantity if you had more
      // than one" about a control that wasn't there. This is it. A packet row
      // already has the grams box above, which is the same question asked in
      // the unit that row is measured in.
      const qtyRow = document.createElement("label");
      qtyRow.className = "confirm-serving";
      const qtyCaption = document.createElement("span");
      let rowUnit = typeof item.unitLabel === "string" ? item.unitLabel.trim().toLowerCase() : "";
      qtyCaption.textContent = amountCaption(rowUnit);
      const qtyInput = document.createElement("input");
      qtyInput.type = "number";
      Object.assign(qtyInput, unitStep(rowUnit));
      qtyInput.value = item.quantity ?? 1;

      // Re-logging the same food in a different unit is the whole reason the
      // picker is here: 40g of oats one morning and 60g the next is one entry
      // at two amounts. Same rule as the edit form — changing the unit holds
      // every figure still and the next keystroke says what the amount was.
      let restating = false;

      // Writes into the sibling fields rather than re-rendering, for the same
      // reason the grams box does: rebuilding replaces the input being typed
      // into, and iOS shuts the keyboard every time it happens.
      qtyInput.addEventListener("input", () => {
        const value = Number(qtyInput.value);
        item.quantity = Number.isFinite(value) && value > 0 ? value : 1;
        if (restating) {
          // Re-derive what one of them costs from the totals as they stand,
          // rather than multiplying those totals by the new number.
          if (item.base) {
            for (const key of CONFIRM_FIGURES) {
              item.base[key] = item[key] === null || item[key] === undefined
                ? null
                : item[key] / item.quantity;
            }
          }
        } else {
          applyConfirmQuantity(item);
        }
        syncDerivedFields();
      });
      qtyInput.addEventListener("blur", () => {
        restating = false;
        qtyHint.hidden = true;
      });

      const unitSelect = buildUnitSelect(
        () => item.label,
        rowUnit,
        (unit) => {
          rowUnit = unit ?? "";
          item.unitLabel = unit;
          Object.assign(qtyInput, unitStep(rowUnit));
          qtyCaption.textContent = amountCaption(rowUnit);
          restating = true;
          qtyHint.hidden = false;
          qtyInput.focus();
          qtyInput.select();
        },
      );

      const amountRow = document.createElement("div");
      amountRow.className = "amount-row";
      amountRow.append(qtyInput, unitSelect);

      const qtyHint = document.createElement("span");
      qtyHint.className = "amount-hint";
      qtyHint.textContent = "Set how much this was — the calories stay as they are.";
      qtyHint.hidden = true;

      qtyRow.append(qtyCaption, amountRow, qtyHint);
      row.appendChild(qtyRow);
    }

    if (showMacros) {
      const macroRow = document.createElement("div");
      macroRow.className = "confirm-macros";
      for (const key of ["protein", "carbs", "fat"]) {
        const field = document.createElement("label");
        field.className = "confirm-macro-field";
        const caption = document.createElement("span");
        caption.textContent = MACRO_LABELS[key];
        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.step = "1";
        input.placeholder = "g";
        input.value = item[key] ?? "";
        input.setAttribute("aria-label", `${MACRO_LABELS[key]} in grams`);
        input.addEventListener("input", () => {
          item[key] = input.value === "" ? null : Number(input.value);
          renderConfirmTotal();
        });
        derived[key] = input;
        field.append(caption, input);
        macroRow.appendChild(field);
      }
      row.appendChild(macroRow);
    }

    confirmItemsEl.appendChild(row);
  });

  renderConfirmTotal();
}

function renderConfirmTotal() {
  const items = confirmState?.items ?? [];
  // No multiplying by quantity here: a row's figures are the total for that
  // row, rescaled as the quantity changes, which is also how they are stored.
  // Multiplying again counted a doubled item twice, and the sheet's total
  // would have disagreed with the diary the moment a quantity box existed.
  const kcal = items.reduce((sum, i) => sum + (i.kcal ?? 0), 0);
  const parts = [`${Math.round(kcal)} kcal`];
  if (currentUser?.macroTargets) {
    for (const key of ["protein", "carbs", "fat"]) {
      const total = items.reduce((sum, i) => sum + (i[key] ?? 0), 0);
      if (total > 0) parts.push(`${MACRO_LABELS[key]} ${Math.round(total)}g`);
    }
  }
  const missing = items.some((i) => i.kcal === null);
  confirmTotalEl.textContent = `${items.length === 1 ? "Total" : `${items.length} items`}: ${parts.join(" · ")}` +
    (missing ? " — one item has no calories yet" : "");
}

confirmDiscardBtn.addEventListener("click", () => {
  closeConfirmSheet();
});

confirmAltBtn.addEventListener("click", () => {
  const alt = confirmState?.alt;
  closeConfirmSheet();
  alt?.run();
});

// Tapping the backdrop is the same as Discard — nothing was saved, so there's
// nothing to lose by closing it.
confirmSheet.addEventListener("click", (event) => {
  if (event.target === confirmSheet) closeConfirmSheet();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !confirmSheet.hidden) closeConfirmSheet();
});

confirmSaveBtn.addEventListener("click", async () => {
  if (!confirmState) return;
  const items = confirmState.items.filter((i) => i.label.trim().length > 0);
  if (items.length === 0) {
    confirmErrorEl.textContent = "Give at least one item a name, or discard this.";
    confirmErrorEl.hidden = false;
    return;
  }

  confirmSaveBtn.disabled = true;
  confirmSaveBtn.textContent = "Saving…";
  try {
    const res = await fetch("/api/entries/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({
          label: i.label.trim(),
          kcal: i.kcal === null ? null : Math.round(i.kcal),
          proteinG: i.protein,
          carbsG: i.carbs,
          fatG: i.fat,
          fibreG: i.fibre,
          sugarG: i.sugar,
          satFatG: i.satFat,
          saltG: i.salt,
          // A packet row's amount IS its serving size: kcal is already the
          // total for those grams, so the grams are what the quantity has to
          // be for the edit form to rescale from later.
          quantity: i.per100 && i.grams ? i.grams : i.quantity,
          unitLabel: i.per100 && i.grams ? "g" : i.unitLabel,
        })),
        imageUrl: confirmState.imageUrl,
        rawInput: confirmState.rawInput,
        source: confirmState.source,
        lastWeek: confirmState.lastWeek,
        date: confirmState.date ?? undefined,
        mealType: confirmState.mealType,
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that — please try again.");
    }
    const created = await res.json();
    haptic();
    closeConfirmSheet();
    selectedMealTag = null;
    renderMealTagRow();
    showToast(
      created.length === 1 ? "Saved to your diary" : `${created.length} items saved`,
      { actionLabel: "Undo", onAction: () => undoEntries(created.map((e) => e.id)) },
    );
    await refreshCurrentView();
  } catch (error) {
    confirmErrorEl.textContent = error.message;
    confirmErrorEl.hidden = false;
  } finally {
    confirmSaveBtn.disabled = false;
    confirmSaveBtn.textContent = "Log it";
  }
});

/** Opens the sheet for a scanned or searched packet. */
function openProductSheet(product) {
  const name = [product.brand, product.name].filter(Boolean).join(" ");

  // No calorie data on the packet means there is nothing to confirm yet —
  // send the name through the estimator so the sheet has real figures in it.
  if (product.kcalPer100g === null || product.kcalPer100g === undefined) {
    if (!name) {
      showToast("That barcode isn't in the food database — describe it instead.");
      return;
    }
    textInput.value = name;
    openLogSheet({ focus: true });
    showToast("Not in the food database — check the description and tap Log it.");
    return;
  }

  const grams = product.defaultServing ?? 100;
  const item = normaliseConfirmItem({
    label: name || "Scanned item",
    per100: {
      kcal: product.kcalPer100g,
      protein: product.macrosPer100g?.protein ?? null,
      carbs: product.macrosPer100g?.carbs ?? null,
      fat: product.macrosPer100g?.fat ?? null,
      fibre: product.macrosPer100g?.fibre ?? null,
      sugar: product.macrosPer100g?.sugar ?? null,
      satFat: product.macrosPer100g?.satFat ?? null,
      salt: product.macrosPer100g?.salt ?? null,
    },
    grams,
  });
  applyPer100(item);

  openConfirmSheet({
    items: [item],
    source: "database",
    // Same as the typed path: a scan made while looking at an earlier day
    // belongs to that day, and takes whatever meal tag is selected.
    date: loggingDate(),
    mealType: chosenMealTag(),
    sourceLabel: "From the packet",
    note: "Set the serving size — the figures follow it.",
    alt: product.barcode ? { label: "Scan again", run: openScanner } : null,
  });
}

// ── Toast ───────────────────────────────────────────────────────────────────
// Every save says so. The one-tap paths (a favourite, a saved meal, a repeat)
// don't get a confirm sheet — they were approved once already — so they get
// this instead, with an undo for the taps that were a mistake.

const toastEl = document.getElementById("toast");
const toastTextEl = document.getElementById("toast-text");
const toastActionBtn = document.getElementById("toast-action");
let toastTimer = null;
let toastAction = null;

function showToast(message, { actionLabel = null, onAction = null, duration = 5000 } = {}) {
  clearTimeout(toastTimer);
  toastTextEl.textContent = message;
  toastAction = onAction;
  toastActionBtn.hidden = !actionLabel;
  if (actionLabel) toastActionBtn.textContent = actionLabel;
  toastEl.hidden = false;
  // Next frame, so the transition runs from the hidden state rather than
  // being skipped because both states were set in one paint.
  requestAnimationFrame(() => toastEl.classList.add("toast--shown"));
  toastTimer = setTimeout(hideToast, duration);
}

function hideToast() {
  clearTimeout(toastTimer);
  toastEl.classList.remove("toast--shown");
  toastAction = null;
  setTimeout(() => {
    if (!toastEl.classList.contains("toast--shown")) toastEl.hidden = true;
  }, 200);
}

toastActionBtn.addEventListener("click", async () => {
  const run = toastAction;
  hideToast();
  if (run) await run();
});

async function undoEntries(ids) {
  await Promise.all(ids.map((id) => fetch(`/api/entries/${id}`, { method: "DELETE" })));
  await refreshCurrentView();
}



// ── Food library ────────────────────────────────────────────────────────────
let foodSearchTimer = null;

function loadFoodLibraryScreen() {
  foodSearchInput.value = "";
  foodLibraryError.hidden = true;
  closeMealEditor();
  // Both lists start at their first page on arrival. Coming back to a screen
  // scrolled two hundred rows deep is not where anyone left off.
  foodPagesShown = 1;
  mealPagesShown = 1;
  loadFoods("");
  loadMeals();
}

// The library's back arrow returns to Today, where the quick-add strip is —
// and meals or favourites may have changed while it was open, so that strip
// is rebuilt rather than showing a meal saved a moment ago as missing.
function leaveFoodLibrary() {
  loadQuickAdd();
  navTo("today");
}

async function loadFoods(query) {
  try {
    const res = await fetch(`/api/foods?q=${encodeURIComponent(query ?? "")}`);
    if (!res.ok) throw new Error();
    const foods = await res.json();
    renderFoodLibrary(foods);
  } catch {
    clearSkeletons(foodAllList);
    foodLibraryError.textContent = "Couldn't load your foods — please try again.";
    foodLibraryError.hidden = false;
  }
}

// Favourites are listed first, and someone who stars twenty things pushes
// "All foods" off the bottom of the screen. Only the first few are shown, with
// the rest a tap away — the list is still complete, it just isn't in the way of
// the list underneath it.
const FAVOURITES_SHOWN = 5;
let favouritesExpanded = false;

/**
 * How much of a long list arrives at once.
 *
 * The Food screen stacks three lists — favourites, meals, every food ever
 * logged — and the last of those grows without limit. After a few months it is
 * hundreds of rows, which buries the two above it, costs a scroll to get past,
 * and builds hundreds of DOM nodes nobody looks at. A page at a time, with the
 * rest one tap away: the list is still complete, it just doesn't arrive all at
 * once.
 *
 * Deliberately client-side. The whole library is one small JSON payload the
 * screen already had, and paging it on the server would trade a scrolling
 * problem for a round trip on every tap.
 */
const FOOD_PAGE = 25;
let foodPagesShown = 1;

function renderFoodLibrary(foods) {
  const favorites = foods.filter((f) => f.favorite);
  foodFavoritesSection.hidden = favorites.length === 0;
  foodFavoritesList.innerHTML = "";

  const hidden = Math.max(0, favorites.length - FAVOURITES_SHOWN);
  const shown = favouritesExpanded ? favorites : favorites.slice(0, FAVOURITES_SHOWN);
  for (const food of shown) {
    foodFavoritesList.appendChild(renderFoodRow(food));
  }

  foodFavoritesToggle.hidden = hidden === 0;
  foodFavoritesToggle.textContent = favouritesExpanded ? "Show fewer" : `Show all ${favorites.length}`;

  foodAllList.innerHTML = "";
  foodAllCount.textContent = foods.length === 0 ? "" : `${foods.length}`;
  if (foods.length === 0) {
    // An empty library and a search with no hits are different things to be
    // told: one needs explaining, the other just needs saying.
    if (foodSearchInput.value.trim()) {
      foodAllList.innerHTML = '<p class="empty-state">Nothing in your library matches that.</p>';
    } else {
      foodAllList.appendChild(emptyState(
        ICONS.utensils,
        "Your foods collect here",
        "Everything you log is remembered with its figures, so the second time is one tap.",
      ));
    }
    foodAllMore.hidden = true;
    return;
  }

  // Ordered by the server: most-often eaten first, most-recent breaking the
  // ties. See GET /api/foods.
  const shownCount = Math.min(foods.length, FOOD_PAGE * foodPagesShown);
  for (const food of foods.slice(0, shownCount)) {
    foodAllList.appendChild(renderFoodRow(food));
  }

  const remaining = foods.length - shownCount;
  foodAllMore.hidden = remaining <= 0;
  // Says how many are left and how many the tap brings, so it isn't a button
  // whose cost is unknown.
  foodAllMore.textContent = remaining > FOOD_PAGE
    ? `Show ${FOOD_PAGE} more — ${remaining} to go`
    : `Show the last ${remaining}`;
  // The count in the header now describes a list that isn't all on screen, so
  // it says how much of it is.
  foodAllCount.textContent = remaining > 0 ? `${shownCount} of ${foods.length}` : `${foods.length}`;
}

foodAllMore.addEventListener("click", () => {
  foodPagesShown += 1;
  haptic();
  loadFoods(foodSearchInput.value);
});

foodFavoritesToggle.addEventListener("click", () => {
  favouritesExpanded = !favouritesExpanded;
  haptic();
  loadFoods(foodSearchInput.value);
});

function renderFoodRow(food) {
  const row = document.createElement("div");
  row.className = "food-row";

  const starBtn = document.createElement("button");
  starBtn.type = "button";
  starBtn.className = food.favorite ? "food-star food-star--on" : "food-star";
  starBtn.innerHTML = food.favorite ? ICONS.starFilled : ICONS.starOutline;
  starBtn.setAttribute("aria-label", food.favorite ? "Remove from favourites" : "Add to favourites");
  starBtn.addEventListener("click", () => toggleFavorite(food));

  const info = document.createElement("div");
  info.className = "food-info";

  const labelEl = document.createElement("div");
  labelEl.className = "food-label";
  labelEl.textContent = food.label;

  const metaEl = document.createElement("div");
  metaEl.className = "food-meta";
  const lastDate = new Date(food.lastLoggedAt);
  const isToday = lastDate.toDateString() === new Date().toDateString();
  const countLabel = food.count === 1 ? "Logged once" : `Logged ${food.count}×`;
  const lastLabel = isToday ? "today" : dateFmt.format(lastDate);
  // What the figure is FOR, not just what it is. A row reading "180 kcal" is
  // only half an answer when the last logging of it was two rashers, and it
  // is the half that decides whether re-logging it is right.
  const amount = describeAmount(food.quantity ?? 1, food.unitLabel);
  // The figure first: it is what you are deciding on, and at the end of the
  // line it was the part that wrapped onto a line of its own.
  const kcalLabel = food.kcal === null ? "" : `${amount ? `${amount}, ` : ""}${food.kcal} kcal · `;
  metaEl.textContent = `${kcalLabel}${countLabel} · last ${lastLabel}`;

  const tagsEl = document.createElement("div");
  tagsEl.className = "food-tags";
  for (const tag of food.tags) {
    const pill = document.createElement("span");
    pill.className = "food-tag-pill";
    pill.textContent = tag;
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Remove tag ${tag}`);
    removeBtn.addEventListener("click", () => removeTag(food, tag));
    pill.appendChild(removeBtn);
    tagsEl.appendChild(pill);
  }
  const addTagBtn = document.createElement("button");
  addTagBtn.type = "button";
  addTagBtn.className = "food-tag-add";
  addTagBtn.textContent = "+ tag";
  addTagBtn.addEventListener("click", () => {
    if (tagsEl.querySelector(".food-tag-input")) return;
    const input = document.createElement("input");
    input.type = "text";
    input.className = "food-tag-input";
    input.placeholder = "tag";
    input.maxLength = 30;
    let settled = false;
    const commit = async () => {
      if (settled) return;
      settled = true;
      const value = input.value.trim();
      if (value) await addTag(food, value);
      else loadFoods(foodSearchInput.value);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
      }
      if (e.key === "Escape") {
        settled = true;
        loadFoods(foodSearchInput.value);
      }
    });
    input.addEventListener("blur", commit);
    tagsEl.appendChild(input);
    input.focus();
  });
  tagsEl.appendChild(addTagBtn);

  info.append(labelEl, metaEl, tagsEl);

  // Says the figures were corrected by hand rather than estimated, which is
  // the difference between a number to trust and one to check.
  if (food.edited) {
    const badge = document.createElement("span");
    badge.className = "food-edited";
    badge.textContent = "edited";
    badge.title = "You corrected this food's figures";
    metaEl.after(badge);
  }

  const actions = document.createElement("div");
  actions.className = "food-actions";

  // The same pencil as a diary row, and the one action worth a filled
  // button — logging it — as a compact pill that says where it goes.
  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "food-edit-btn";
  editBtn.innerHTML = ICONS.pencil;
  editBtn.title = "Edit";
  editBtn.setAttribute("aria-label", `Edit ${food.label}`);
  editBtn.addEventListener("click", () => openFoodEditor(row, food));

  const logBtn = document.createElement("button");
  logBtn.type = "button";
  logBtn.className = "food-log-btn";
  logBtn.innerHTML = `${ICONS.plus}<span>Today</span>`;
  logBtn.setAttribute("aria-label", `Add ${food.label} to today`);
  logBtn.addEventListener("click", () => logFood(food));

  actions.append(editBtn, logBtn);
  row.append(starBtn, info, actions);
  return row;
}

/**
 * Corrects a food's name and figures in place, under the row it belongs to.
 *
 * What gets saved applies to every future one-tap log of this food, not to
 * entries already in the diary — a bad estimate you are fixing today should
 * not quietly move last week's totals.
 */
function openFoodEditor(row, food) {
  const existing = row.parentElement?.querySelector(".food-editor");
  if (existing) existing.remove();
  if (existing && existing.dataset.key === food.labelKey) return;

  const editor = document.createElement("form");
  editor.className = "food-editor card";
  editor.dataset.key = food.labelKey;

  const field = (labelText, value, opts = {}) => {
    const wrap = document.createElement("label");
    wrap.className = opts.wide ? "food-editor-field food-editor-field--wide" : "food-editor-field";
    const caption = document.createElement("span");
    caption.textContent = labelText;
    const input = document.createElement("input");
    input.type = opts.type ?? "number";
    if (input.type === "number") {
      input.min = "0";
      input.step = opts.step ?? "1";
      input.inputMode = "decimal";
    }
    input.value = value ?? "";
    if (opts.maxLength) input.maxLength = opts.maxLength;
    wrap.append(caption, input);
    editor.appendChild(wrap);
    return input;
  };

  const nameInput = field("Name", food.label, { type: "text", wide: true, maxLength: 200 });
  const kcalInput = field("kcal", food.kcal);
  const proteinInput = field("Protein (g)", food.proteinG, { step: "0.1" });
  const carbsInput = field("Carbs (g)", food.carbsG, { step: "0.1" });
  const fatInput = field("Fat (g)", food.fatG, { step: "0.1" });
  // Only offered for the figures being shown: someone tracking calories and
  // protein has no use for four more boxes, and the correction form is
  // already the longest thing on this screen.
  const shown = shownFields();
  const fibreInput = shown.includes("fibre") || shown.includes("netCarbs")
    ? field("Fibre (g)", food.fibreG, { step: "0.1" })
    : null;
  const sugarInput = shown.includes("sugar") ? field("Sugar (g)", food.sugarG, { step: "0.1" }) : null;
  const satFatInput = shown.includes("satFat") ? field("Sat fat (g)", food.satFatG, { step: "0.1" }) : null;
  const saltInput = shown.includes("salt") ? field("Salt (g)", food.saltG, { step: "0.01" }) : null;

  const note = document.createElement("p");
  note.className = "muted food-editor-note";
  // Which amount these figures are for, where the food has one. Without it the
  // kcal box is a number with no denominator: correcting bacon to 90 means one
  // thing if the row is a rasher and quite another if it is a pack of eight,
  // and the form gave no way to tell which it was asking about.
  const editedAmount = describeAmount(food.quantity ?? 1, food.unitLabel);
  note.textContent = [
    editedAmount ? `These figures are for ${editedAmount}, the amount you last logged.` : "",
    "Applies from now on. Entries already in your diary stay as they are.",
  ].filter(Boolean).join(" ");
  editor.appendChild(note);

  const errorEl = document.createElement("p");
  errorEl.className = "error";
  errorEl.hidden = true;
  editor.appendChild(errorEl);

  const actions = document.createElement("div");
  actions.className = "food-editor-actions";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.textContent = "Save";
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "ghost-sm";
  cancelBtn.textContent = "Cancel";
  actions.append(saveBtn, cancelBtn);
  // Only offered once there is something to undo.
  if (food.edited) {
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "ghost-sm";
    resetBtn.textContent = "Reset";
    resetBtn.title = "Go back to whatever was last logged";
    resetBtn.addEventListener("click", async () => {
      resetBtn.disabled = true;
      const ok = await foodLibraryRequest("/api/foods/edit/reset", { labelKey: food.labelKey });
      if (ok) {
        showToast(`${food.label} reset`);
        await loadFoods(foodSearchInput.value);
        loadQuickAdd();
      } else {
        resetBtn.disabled = false;
      }
    });
    actions.appendChild(resetBtn);
  }
  editor.appendChild(actions);

  const number = (input) => (input.value.trim() === "" ? null : Number(input.value));

  editor.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    const label = nameInput.value.trim();
    if (!label) {
      errorEl.textContent = "Give it a name.";
      errorEl.hidden = false;
      return;
    }
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving…";
    try {
      const res = await fetch("/api/foods/edit", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          labelKey: food.labelKey,
          label,
          kcal: number(kcalInput) === null ? null : Math.round(number(kcalInput)),
          proteinG: number(proteinInput),
          carbsG: number(carbsInput),
          fatG: number(fatInput),
          // A field that wasn't offered sends undefined rather than null, so
          // hiding it can't wipe a figure the food already had.
          fibreG: fibreInput ? number(fibreInput) : undefined,
          sugarG: sugarInput ? number(sugarInput) : undefined,
          satFatG: satFatInput ? number(satFatInput) : undefined,
          saltG: saltInput ? number(saltInput) : undefined,
        }),
      });
      if (!res.ok) throw new Error();
      haptic();
      flashSaved(saveBtn);
      showToast(`${label} updated`);
      await loadFoods(foodSearchInput.value);
      // The quick-add strip shows the same foods, so it would otherwise keep
      // offering the old name until something else rebuilt it.
      loadQuickAdd();
    } catch {
      errorEl.textContent = "Couldn't save that — please try again.";
      errorEl.hidden = false;
      saveBtn.disabled = false;
      saveBtn.textContent = "Save";
    }
  });

  cancelBtn.addEventListener("click", () => editor.remove());

  row.after(editor);
  nameInput.focus();
  nameInput.select();
}

async function foodLibraryRequest(url, body) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      foodLibraryError.textContent = typeof err.error === "string" ? err.error : "Something went wrong — please try again.";
      foodLibraryError.hidden = false;
      return false;
    }
    foodLibraryError.hidden = true;
    return true;
  } catch {
    foodLibraryError.textContent = "Network error — please try again.";
    foodLibraryError.hidden = false;
    return false;
  }
}

async function toggleFavorite(food) {
  const ok = await foodLibraryRequest("/api/foods/favorite", { labelKey: food.labelKey, favorite: !food.favorite });
  if (ok) loadFoods(foodSearchInput.value);
}

async function addTag(food, tag) {
  const ok = await foodLibraryRequest("/api/foods/tags", { labelKey: food.labelKey, tag });
  if (ok) loadFoods(foodSearchInput.value);
}

async function removeTag(food, tag) {
  const ok = await foodLibraryRequest("/api/foods/tags/remove", { labelKey: food.labelKey, tag });
  if (ok) loadFoods(foodSearchInput.value);
}

/**
 * A food from the library, onto today.
 *
 * Through the sheet for the same reason a repeated entry is: the library row
 * holds the figures from the last time it was logged, and "the last time" is
 * not always the same amount as this time.
 */
function logFood(food) {
  haptic();
  openRepeatSheet([food], {
    title: "From your foods",
    note: "Change the amount if it's different this time, then log it.",
  });
}


foodLibraryBack.addEventListener("click", leaveFoodLibrary);
foodSearchInput.addEventListener("input", () => {
  clearTimeout(foodSearchTimer);
  // A new search is a new list, so it starts at the top of it — carrying an
  // expanded page count across would show "75 of 3". Both lists, because both
  // of them answer this box.
  foodPagesShown = 1;
  mealPagesShown = 1;
  // Redrawn together on the same tick. The meals are already in memory and
  // could filter instantly, but updating one list 250ms before the other
  // makes the screen look like it is struggling rather than responsive.
  foodSearchTimer = setTimeout(() => {
    renderMeals(lastMeals);
    loadFoods(foodSearchInput.value);
  }, 250);
});


scanBarcodeBtn.addEventListener("click", openScanner);
scanCloseBtn.addEventListener("click", stopScanner);

// ── Stats / weigh-ins ───────────────────────────────────────────────────────
let weighIns = [];

function todayDateValue() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function kgToDisplay(kg) {
  return useImperial ? +(kg * 2.20462).toFixed(1) : +kg.toFixed(1);
}

function displayToKg(value) {
  return useImperial ? +(value / 2.20462).toFixed(2) : +value;
}

function weightUnit() {
  return useImperial ? "lbs" : "kg";
}

function applyWeighinUnitFields() {
  weighinWeightLabel.textContent = `Weight (${weightUnit()})`;
  if (useImperial) {
    weighinWeight.min = "66";
    weighinWeight.max = "1540";
    weighinWeight.placeholder = "e.g. 210";
  } else {
    weighinWeight.min = "30";
    weighinWeight.max = "700";
    weighinWeight.placeholder = "e.g. 95";
  }
}

function switchStatsTab(name) {
  for (const [key, panel] of Object.entries(statsTabPanels)) panel.hidden = key !== name;
  statsTabBtns.forEach((btn) => btn.classList.toggle("stats-tab-btn--active", btn.dataset.statsTab === name));

  // A chart in a tab that was hidden has a 0×0 box and can't size or
  // animate itself correctly — re-render whichever chart just became
  // visible now that it actually has real layout dimensions.
  if (name === "weight") renderWeighinChart();
  if (name === "calories" && balanceTrendRaw) renderBalanceTrend(balanceTrendRaw);
}

statsTabBtns.forEach((btn) => btn.addEventListener("click", () => switchStatsTab(btn.dataset.statsTab)));

function loadStatsScreen() {
  weighinError.hidden = true;
  weighinDate.max = todayDateValue();
  weighinDate.value = todayDateValue();
  weighinWeight.value = "";
  applyWeighinUnitFields();
  switchStatsTab("weight");
  loadWeighIns();
  loadWhoopRecent();
  loadStatsSummary();
  loadInsights();
  loadBalanceTrend();
  loadWeeklyBreakdown();
  loadShowingUp();
  loadTdee();
  loadMeasurements();
  loadProgressPhotos();
  loadEatingWindow();
  loadMealBreakdown();
  loadMacroStats();
}


async function loadWeighIns() {
  try {
    const res = await fetch("/api/weigh-ins");
    if (!res.ok) throw new Error();
    weighIns = await res.json();
    renderStats();
    // The goal bar is measured from the first weigh-in. The summary that
    // draws it is a separate request, and when that one landed first the bar
    // sat at nought for good.
    if (lastGoalProjection !== undefined) renderGoalProgress(lastGoalProjection);
  } catch {
    weighinError.textContent = "Couldn't load your weigh-ins — please try again.";
    weighinError.hidden = false;
  }
}

function renderStats() {
  applyWeighinUnitFields();
  renderWeighinSummary();
  renderWeighinChart();
  renderWeighinList();
}

function renderWeighinSummary() {
  if (weighIns.length === 0) {
    weighinSummary.hidden = true;
    return;
  }
  weighinSummary.hidden = false;

  const starting = weighIns[0].weightKg;
  const current = weighIns[weighIns.length - 1].weightKg;
  const changeKg = current - starting;

  weighinCurrent.textContent = `${kgToDisplay(current)} ${weightUnit()}`;
  weighinStart.textContent = `${kgToDisplay(starting)} ${weightUnit()}`;

  weighinChangeCell.classList.remove("balance-cell--loss", "balance-cell--gain");
  if (changeKg <= 0) {
    weighinChangeCell.classList.add("balance-cell--loss");
    weighinChange.textContent = `-${kgToDisplay(Math.abs(changeKg))} ${weightUnit()}`;
    weighinChangeCaption.textContent = "lost";
  } else {
    weighinChangeCell.classList.add("balance-cell--gain");
    weighinChange.textContent = `+${kgToDisplay(changeKg)} ${weightUnit()}`;
    weighinChangeCaption.textContent = "gained";
  }

  if (currentUser?.heightCm) {
    const heightM = currentUser.heightCm / 100;
    weighinBmiCell.hidden = false;
    weighinBmi.textContent = (current / (heightM * heightM)).toFixed(1);
  } else {
    weighinBmiCell.hidden = true;
  }
}

// ── Recovery, sleep & other stats ───────────────────────────────────────────
function formatSleepDuration(minutes) {
  if (minutes === null || minutes === undefined) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

async function loadWhoopRecent() {
  try {
    const res = await fetch("/api/whoop/recent?days=30");
    if (!res.ok) throw new Error();
    renderWhoopStats(await res.json());
  } catch {
    whoopStatsCard.hidden = true;
    whoopStatsPrompt.hidden = true;
  }
}

/**
 * The Recovery tab with nothing in it yet.
 *
 * Says what would be here and gives the one button that gets it there,
 * rather than a sentence telling you to go and find a setting. Connected but
 * empty is a different state — the first sync hasn't landed — and asking
 * somebody to connect what they already have would send them in a circle.
 */
function renderWhoopPrompt(connected) {
  const block = connected
    ? emptyState(
        ICONS.heartPulse,
        "Waiting on the first sync",
        "WHOOP is connected. Recovery and sleep show up here once the first sync comes through.",
      )
    : emptyState(
        ICONS.heartPulse,
        "Recovery and sleep live here",
        "Connect WHOOP and each morning's recovery and last night's sleep sit beside what you ate.",
      );
  const action = document.createElement("button");
  action.type = "button";
  action.className = "ghost-sm empty-block-action";
  action.textContent = connected ? "Tracker settings" : "Connect WHOOP";
  action.addEventListener("click", () => openSettingsSection(whoopConnectBtn));
  block.appendChild(action);
  whoopStatsPrompt.replaceChildren(block);
}

function renderWhoopStats(data) {
  const days = data.connected ? (data.days ?? []) : [];
  if (days.length === 0) {
    whoopStatsCard.hidden = true;
    renderWhoopPrompt(Boolean(data.connected));
    whoopStatsPrompt.hidden = false;
    return;
  }
  whoopStatsPrompt.hidden = true;
  whoopStatsCard.hidden = false;

  const latestRecovery = [...days].reverse().find((d) => d.recoveryScore !== null);
  const latestSleep = [...days].reverse().find((d) => d.sleepMinutes !== null);

  statRecoveryHero.classList.remove("stat-hero--good", "stat-hero--fair", "stat-hero--poor");
  if (latestRecovery) {
    statRecovery.textContent = `${latestRecovery.recoveryScore}%`;
    const score = latestRecovery.recoveryScore;
    statRecoveryHero.classList.add(score >= 67 ? "stat-hero--good" : score >= 34 ? "stat-hero--fair" : "stat-hero--poor");
  } else {
    statRecovery.textContent = "—";
  }
  statSleep.textContent = latestSleep ? formatSleepDuration(latestSleep.sleepMinutes) : "—";

  const last7 = days.slice(-7);
  const recoveryValues = last7.filter((d) => d.recoveryScore !== null).map((d) => d.recoveryScore);
  const sleepValues = last7.filter((d) => d.sleepMinutes !== null).map((d) => d.sleepMinutes);
  if (recoveryValues.length && sleepValues.length) {
    const avgRecovery = Math.round(recoveryValues.reduce((a, b) => a + b, 0) / recoveryValues.length);
    const avgSleep = Math.round(sleepValues.reduce((a, b) => a + b, 0) / sleepValues.length);
    whoopStatsAvg.textContent = `7-day avg: ${avgRecovery}% recovery · ${formatSleepDuration(avgSleep)} sleep`;
  } else {
    whoopStatsAvg.textContent = "";
  }
}

async function loadStatsSummary() {
  try {
    const res = await fetch("/api/stats/summary");
    if (!res.ok) throw new Error();
    renderStatsSummary(await res.json());
  } catch {
    statAvgKcal.textContent = "—";
    weighinPaceCell.hidden = true;
  }
}

/**
 * The Averages card. Every figure is a real number — nothing is filled in
 * with a zero that would read as a measurement. A figure there's no data for
 * takes its tile with it: four dashes in a grid read as a broken screen, not
 * as "connect a tracker for this", and the Recovery tab already says that.
 */
function renderAverages(averages, avgKcalPerDay) {
  const set = (el, value) => {
    el.textContent = value ?? "—";
    const cell = el.closest(".balance-cell");
    if (cell) cell.hidden = value === null || value === undefined;
  };
  const num = (value) => (value === null || value === undefined ? null : value.toLocaleString());

  averagesWindow.textContent = averages.windowDays ? `last ${averages.windowDays} days` : "";

  set(statAvgKcal, num(averages.kcalInPerDay7 ?? avgKcalPerDay));
  set(statAvgKcal28, num(averages.kcalInPerDay28));

  /**
   * Say what the average is actually over.
   *
   * A missed day isn't a zero-calorie day, so the server averages across the
   * days that were logged rather than across the window. That makes the
   * figure honest and the caption a lie: "kcal in/day (7d)" over five logged
   * days reads as a seven-day average. So the caption follows the data —
   * "over 5 days" — and only says 7d when it really was seven.
   */
  const overDays = (caption, logged, window) => {
    if (!caption) return;
    if (logged === undefined || logged === null) return;
    caption.textContent = logged >= window
      ? `kcal in/day (${window}d)`
      : `kcal in/day (over ${logged} ${logged === 1 ? "day" : "days"})`;
  };
  overDays(statAvgKcal?.nextElementSibling, averages.daysLogged7, averages.windowDays7 ?? 7);
  overDays(statAvgKcal28?.nextElementSibling, averages.daysLogged28, averages.windowDays ?? 28);
  set(statAvgBurn, num(averages.kcalBurnedPerDay));

  if (averages.netKcalPerDay === null || averages.netKcalPerDay === undefined) {
    set(statAvgNet, null);
    statAvgNetCaption.textContent = "daily balance";
    statAvgNetCell.classList.remove("balance-cell--loss", "balance-cell--gain");
  } else {
    const net = averages.netKcalPerDay;
    // A deficit is the goal here, so it gets the positive colour.
    statAvgNet.textContent = `${net <= 0 ? "-" : "+"}${Math.abs(net).toLocaleString()}`;
    statAvgNetCaption.textContent = net <= 0 ? "deficit/day" : "surplus/day";
    statAvgNetCell.classList.toggle("balance-cell--loss", net <= 0);
    statAvgNetCell.classList.toggle("balance-cell--gain", net > 0);
  }

  if (averages.kgPerWeek === null || averages.kgPerWeek === undefined) {
    set(statAvgWeeklyChange, null);
    statAvgWeeklyChangeCaption.textContent = "per week";
  } else {
    const sign = averages.kgPerWeek <= 0 ? "-" : "+";
    statAvgWeeklyChange.textContent = `${sign}${kgToDisplay(Math.abs(averages.kgPerWeek))}`;
    statAvgWeeklyChangeCaption.textContent = `${weightUnit()}/week ${averages.kgPerWeek <= 0 ? "lost" : "gained"}`;
  }

  set(statAvgWorkouts, averages.workoutsPerWeek === null || averages.workoutsPerWeek === undefined ? null : String(averages.workoutsPerWeek));
  set(statAvgRecovery, averages.recovery === null || averages.recovery === undefined ? null : `${averages.recovery}%`);
  set(statAvgSleep, averages.sleepMinutes === null || averages.sleepMinutes === undefined ? null : formatSleep(averages.sleepMinutes));

  // A grid with every tile gone goes too, and the card with it when there's
  // nothing to average yet.
  const grids = [...averagesCard.querySelectorAll(".balance-grid")];
  for (const grid of grids) grid.hidden = [...grid.children].every((cell) => cell.hidden);
  averagesCard.hidden = grids.every((grid) => grid.hidden);
}

function renderStatsSummary(data) {
  renderAverages(data.averages ?? {}, data.avgKcalPerDay);

  if (data.weightPace) {
    const { kgPerWeek, onTrack } = data.weightPace;
    weighinPaceCell.hidden = false;
    weighinPaceCell.classList.remove("balance-cell--loss", "balance-cell--gain");
    weighinPaceCell.classList.add(onTrack ? "balance-cell--loss" : "balance-cell--gain");
    const sign = kgPerWeek <= 0 ? "-" : "+";
    weighinPace.textContent = `${sign}${kgToDisplay(Math.abs(kgPerWeek))} ${weightUnit()}`;
    weighinPaceCaption.textContent = onTrack ? "on pace/wk" : "off pace/wk";
  } else {
    weighinPaceCell.hidden = true;
  }

  if (data.weightTrend) {
    const { kgPerWeek, projectedWeightKg4wk, currentWeightKg } = data.weightTrend;
    const verb = kgPerWeek <= 0 ? "losing" : "gaining";
    weighinTrendCaption.textContent =
      `At this pace (${verb} ${kgToDisplay(Math.abs(kgPerWeek))} ${weightUnit()}/wk), ` +
      `you'd be around ${kgToDisplay(projectedWeightKg4wk)} ${weightUnit()} in 4 weeks.`;

    weightHero.hidden = false;
    weightHeroValue.textContent = `${kgToDisplay(currentWeightKg)} ${weightUnit()}`;
    const last = weighIns.length ? weighIns[weighIns.length - 1] : null;
    weightHeroNote.textContent = last
      ? `Last weighed ${dateFmt.format(new Date(`${last.date}T00:00:00`))}`
      : "";
  } else {
    weighinTrendCaption.textContent = "";
    weightHero.hidden = true;
  }

  renderGoalProgress(data.goalProjection);
}

let lastGoalProjection;

function renderGoalProgress(projection) {
  lastGoalProjection = projection;
  if (!projection) {
    goalProgress.hidden = true;
    return;
  }
  goalProgress.hidden = false;

  const { goalWeightKg, remainingKg, projectedDate, movingTowardGoal } = projection;
  const startKg = weighIns.length ? weighIns[0].weightKg : null;

  if (Math.abs(remainingKg) <= 0.05 || remainingKg <= 0) {
    goalProgressLabel.textContent = `Goal reached — ${kgToDisplay(goalWeightKg)} ${weightUnit()}`;
    goalProgressEta.textContent = "";
    goalProgressFill.style.width = "100%";
    return;
  }

  goalProgressLabel.textContent = `${kgToDisplay(remainingKg)} ${weightUnit()} to go`;
  goalProgressEta.textContent = movingTowardGoal && projectedDate
    ? dateFmt.format(new Date(`${projectedDate}T00:00:00`))
    : "no ETA at current pace";

  // Progress is measured from the first weigh-in on record to the goal, so
  // the bar reflects the whole journey rather than just the recent window.
  const totalKg = startKg !== null ? startKg - goalWeightKg : null;
  const pct = totalKg && totalKg > 0 ? Math.max(0, Math.min(100, ((totalKg - remainingKg) / totalKg) * 100)) : 0;
  goalProgressFill.style.width = `${pct.toFixed(1)}%`;
}

// ── Data import ──────────────────────────────────────────────────────────
importFile?.addEventListener("change", async () => {
  const file = importFile.files?.[0];
  if (!file) return;
  importStatus.hidden = false;
  importStatus.textContent = "Restoring…";
  try {
    const payload = JSON.parse(await file.text());
    const res = await fetch("/api/data/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Import failed.");
    const c = body.imported;
    importStatus.textContent =
      `Restored ${c.entries} food ${c.entries === 1 ? "entry" : "entries"}, ${c.weighIns} weigh-ins, ` +
      `${c.favorites} favourites.` + (c.skipped ? ` ${c.skipped} already present, skipped.` : "");
    await checkAuth();
    loadWeek();
  } catch (error) {
    importStatus.textContent = error instanceof Error ? error.message : "Couldn't read that file.";
  } finally {
    importFile.value = "";
  }
});

// ── Adaptive TDEE ────────────────────────────────────────────────────────
const TDEE_PENDING_COPY = {
  "no-weigh-ins": "Log a few weigh-ins and keep your food diary going — after about two weeks this works out what you actually burn each day.",
  "too-few-weigh-ins": "Nearly there — a couple more weigh-ins and this can work out what you actually burn each day.",
  "too-short-a-span": "Your weigh-ins don't span enough time yet. About two weeks between your first and latest lets this measure your real burn rate.",
  "not-enough-logging": "There are too many unlogged days in this stretch to work this out reliably. Keep logging and it'll appear.",
  "no-intake": "No food logged in this period yet — that's the other half of the sum.",
};

async function loadTdee() {
  try {
    const res = await fetch("/api/stats/tdee");
    if (!res.ok) throw new Error();
    renderTdee(await res.json());
  } catch {
    tdeeCard.hidden = true;
    tdeePendingCard.hidden = true;
  }
}

function renderTdee(data) {
  if (data.kcalPerDay === null) {
    tdeeCard.hidden = true;
    tdeePendingCard.hidden = false;
    tdeePendingText.textContent = TDEE_PENDING_COPY[data.reason] ?? TDEE_PENDING_COPY["no-weigh-ins"];
    return;
  }

  tdeePendingCard.hidden = true;
  tdeeCard.hidden = false;
  tdeeValue.textContent = data.kcalPerDay.toLocaleString();

  tdeeConfidence.textContent = `${data.confidence} confidence`;
  tdeeConfidence.className = `confidence-pill confidence-pill--${data.confidence}`;

  const pct = Math.round(data.completeness * 100);
  const direction = data.weightChangeKg <= 0 ? "lost" : "gained";
  tdeeExplain.textContent =
    `Worked out from what you actually ate and the ${kgToDisplay(Math.abs(data.weightChangeKg))} ${weightUnit()} you ` +
    `${direction} over ${data.windowDays} days (${pct}% of days logged). This is your real burn rate, not a formula.`;

  if (data.underLoggingKcalPerDay) {
    tdeeUnderlogging.hidden = false;
    tdeeUnderlogging.textContent =
      `WHOOP measures about ${data.whoopKcalPerDay.toLocaleString()} kcal/day burned — ` +
      `${data.underLoggingKcalPerDay.toLocaleString()} more than your food and weight change imply. ` +
      `That usually means some food isn't making it into the diary.`;
  } else {
    tdeeUnderlogging.hidden = true;
  }
}

// ── Modals ───────────────────────────────────────────────────────────────
//
// A modal covers the screen, so nothing behind it should move. Fixing the body
// is the only thing that reliably stops a phone scrolling the page under an
// overlay; the scroll position is stashed and put back, because `position:
// fixed` on the body otherwise jumps you to the top the moment a modal opens.
let scrollLockY = 0;
let openModalCount = 0;

function setModalOpen(modal, open) {
  if (!modal) return;
  const wasOpen = !modal.hidden;
  if (wasOpen === open) return;
  modal.hidden = !open;

  if (open) {
    if (openModalCount === 0) {
      scrollLockY = window.scrollY;
      document.body.style.top = `-${scrollLockY}px`;
      document.body.classList.add("modal-open");
    }
    openModalCount += 1;
    return;
  }

  openModalCount = Math.max(0, openModalCount - 1);
  if (openModalCount === 0) {
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    window.scrollTo(0, scrollLockY);
  }
}

// ── Dialogs ─────────────────────────────────────────────────────────────────
//
// Every question the app asks — delete this? leave the team? how many
// portions? — used to be the browser's own confirm() or prompt(). On an
// installed iPhone app those are grey system alerts headed with the site's
// address, with buttons that say OK; on a desktop they freeze the whole tab.
// They were the least finished-looking thing in the app, at exactly the
// moments it was asking somebody to be careful.
//
// This is one dialog, built once and reused, in the same language as the
// app's own sheets: a title that names the thing, a line of consequence, and
// buttons that say what they do ("Delete", not "OK"). It returns a promise, so
// a call site reads the way it did with confirm():
//
//   if (!(await appConfirm({ title: "Delete it?", confirmLabel: "Delete", danger: true }))) return;
//
// Escape, the backdrop and Cancel all mean no. Focus goes into the dialog and
// comes back to whatever opened it, and Tab stays inside while it is open.
const appDialogEl = document.createElement("div");
appDialogEl.className = "app-dialog";
appDialogEl.hidden = true;
appDialogEl.innerHTML = `
  <div class="app-dialog-panel" role="alertdialog" aria-modal="true" aria-labelledby="app-dialog-title" aria-describedby="app-dialog-body">
    <h2 id="app-dialog-title" class="app-dialog-title"></h2>
    <p id="app-dialog-body" class="app-dialog-body"></p>
    <input id="app-dialog-input" class="app-dialog-input" type="text" autocomplete="off" hidden />
    <div class="app-dialog-actions">
      <button type="button" class="app-dialog-confirm"></button>
      <button type="button" class="ghost app-dialog-cancel"></button>
    </div>
  </div>`;
document.body.appendChild(appDialogEl);
const appDialogTitle = appDialogEl.querySelector(".app-dialog-title");
const appDialogBody = appDialogEl.querySelector(".app-dialog-body");
const appDialogInput = appDialogEl.querySelector(".app-dialog-input");
const appDialogConfirm = appDialogEl.querySelector(".app-dialog-confirm");
const appDialogCancel = appDialogEl.querySelector(".app-dialog-cancel");
let appDialogSettle = null;
let appDialogReturnFocus = null;

function closeAppDialog(confirmed) {
  if (!appDialogSettle) return;
  const settle = appDialogSettle;
  appDialogSettle = null;
  const value = appDialogInput.hidden ? null : appDialogInput.value;
  setModalOpen(appDialogEl, false);
  if (appDialogReturnFocus && typeof appDialogReturnFocus.focus === "function" && appDialogReturnFocus.isConnected) {
    appDialogReturnFocus.focus({ preventScroll: true });
  }
  appDialogReturnFocus = null;
  settle({ confirmed, value });
}

/**
 * Opens the dialog. Resolves to { confirmed, value } — value is the text
 * typed, when there is a field. A second call while one is open answers the
 * first with "no" rather than stacking two dialogs.
 */
function openAppDialog({
  title,
  body = "",
  confirmLabel = "OK",
  cancelLabel = "Cancel",
  danger = false,
  input = null,
}) {
  if (appDialogSettle) closeAppDialog(false);
  appDialogReturnFocus = document.activeElement;
  appDialogTitle.textContent = title;
  appDialogBody.textContent = body;
  appDialogBody.hidden = !body;
  appDialogConfirm.textContent = confirmLabel;
  appDialogConfirm.classList.toggle("danger-btn", danger);
  appDialogCancel.textContent = cancelLabel ?? "";
  appDialogCancel.hidden = cancelLabel === null;
  appDialogInput.hidden = !input;
  if (input) {
    appDialogInput.value = input.value ?? "";
    appDialogInput.placeholder = input.placeholder ?? "";
    appDialogInput.inputMode = input.inputMode ?? "text";
    appDialogInput.readOnly = Boolean(input.readOnly);
    appDialogInput.setAttribute("aria-label", input.label ?? title);
  }
  setModalOpen(appDialogEl, true);
  haptic(8);
  return new Promise((resolve) => {
    appDialogSettle = resolve;
    requestAnimationFrame(() => {
      if (input) {
        appDialogInput.focus();
        appDialogInput.select();
      } else if (danger && cancelLabel !== null) {
        // A stray Enter on a destructive question should be the safe answer.
        appDialogCancel.focus();
      } else {
        appDialogConfirm.focus();
      }
    });
  });
}

/** confirm(), in the app's own voice. Resolves to true or false. */
async function appConfirm(options) {
  const { confirmed } = await openAppDialog(options);
  return confirmed;
}

/** prompt(), in the app's own voice. Resolves to the text, or null if cancelled. */
async function appPrompt({ value = "", placeholder = "", inputMode = "text", label, ...options }) {
  const { confirmed, value: typed } = await openAppDialog({ ...options, input: { value, placeholder, inputMode, label } });
  return confirmed ? typed : null;
}

appDialogConfirm.addEventListener("click", () => closeAppDialog(true));
appDialogCancel.addEventListener("click", () => closeAppDialog(false));
appDialogEl.addEventListener("click", (event) => {
  if (event.target === appDialogEl) closeAppDialog(false);
});
appDialogInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    closeAppDialog(true);
  }
});
appDialogEl.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    closeAppDialog(false);
    return;
  }
  if (event.key !== "Tab") return;
  const focusables = [appDialogInput, appDialogConfirm, appDialogCancel].filter((el) => !el.hidden);
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

// ── Jumping to a date ───────────────────────────────────────────────────────
//
// The arrows are fine for "yesterday" and useless for "the Tuesday before
// last". Both screens get a calendar that goes straight there — the Today tab
// to a day, the diary to whichever week contains the day picked.

const dayJumpInput = document.getElementById("day-jump");
const weekJumpInput = document.getElementById("week-jump");

/**
 * The most recent week boundary at or before a moment, in the device's local
 * time — which is the app's timezone for everyone this diary is built for.
 *
 * The user's week can start on any weekday at any time (Monday 17:00 by
 * default), so this is not "the previous Monday": it is the last time the
 * chosen weekday and clock time went past.
 */
function weekStartAtOrBefore(date) {
  // weekStartWeekday counts from Monday; getDay() counts from Sunday.
  const targetJsDay = (userWeekStartWeekday + 1) % 7;
  const boundary = new Date(date);
  boundary.setHours(userWeekStartHour, userWeekStartMinute, 0, 0);
  boundary.setDate(boundary.getDate() - ((boundary.getDay() - targetJsDay + 7) % 7));
  // Landing after the moment asked about means this week's boundary hasn't
  // happened yet, so the one that governs it is a week earlier.
  if (boundary > date) boundary.setDate(boundary.getDate() - 7);
  return boundary;
}

/** How many whole weeks back the week containing `date` is from this one. */
function weeksAgoFor(date) {
  const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;
  const diff = weekStartAtOrBefore(new Date()) - weekStartAtOrBefore(date);
  // Rounded, not floored: a clock change makes one of these weeks 23 or 25
  // hours short of a round seven days.
  return Math.max(0, Math.round(diff / MS_PER_WEEK));
}

function todayDateKey() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

dayJumpInput.addEventListener("change", () => {
  const value = dayJumpInput.value;
  if (!value) return;
  // Picking today goes back to live-today rather than to a fixed key, so the
  // screen keeps updating as the day goes on.
  todayViewDate = value === todayDateKey() ? null : value;
  if (currentTodayDate && value !== currentTodayDate) pendingDayStep = value < currentTodayDate ? "back" : "forward";
  ringIntroPending = true;
  haptic();
  loadToday();
});

weekJumpInput.addEventListener("change", () => {
  const value = weekJumpInput.value;
  if (!value) return;
  // Midday, so the date lands unambiguously inside the day picked whichever
  // side of a clock change it falls.
  const [y, m, d] = value.split("-").map(Number);
  const target = weeksAgoFor(new Date(y, m - 1, d, 12, 0, 0, 0));
  if (target !== weeksAgo) pendingWeekStep = target > weeksAgo ? "back" : "forward";
  weeksAgo = target;
  haptic();
  loadWeek();
});

// Neither picker can be pointed at the future: there is nothing logged there,
// and the day screen would only bounce back to today.
function capDateJumps() {
  const max = todayDateKey();
  dayJumpInput.max = max;
  weekJumpInput.max = max;
}
capDateJumps();

// ── Meal tags, and the two diary display preferences ────────────────────────
//
// The four slots are fixed — they are the values already stored on every entry
// — and only their labels move, so renaming one re-labels the back catalogue
// rather than orphaning it. The whole feature is off by default: the diary has
// always worked the meal out from the clock, and most people never want to be
// asked.
const MEAL_TAG_SLOTS = ["breakfast", "lunch", "dinner", "snack"];
const MEAL_TAG_FALLBACK = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };

// Null means the blank tag, which is a real choice rather than "not answered":
// someone who logs a coffee at 4pm may not want it filed as anything.
let selectedMealTag = null;

const mealTagRow = document.getElementById("meal-tag-row");
const mealTagBtns = document.getElementById("meal-tag-btns");

/**
 * The tag an entry actually has.
 *
 * Every entry carries a slot inferred from its time of day, and always has —
 * harmless while nothing displayed it, and badly misleading the moment meal
 * tags switched on, because years of guesses appeared as though they had been
 * categorised. Only a slot the person chose counts.
 */
function entryMealType(entry) {
  return entry.mealTypeSet ? (entry.mealType ?? null) : null;
}

function mealTagName(slot) {
  return currentUser?.mealTagNames?.[slot] || MEAL_TAG_FALLBACK[slot];
}

function mealTagsOn() {
  return Boolean(currentUser?.mealTagsEnabled);
}

/**
 * What the form should send.
 *
 * Three states on the wire, and they mean different things: undefined for
 * "nobody was asked, let the clock decide", null for "asked, and the answer
 * was none", or a slot. Sending undefined for the blank tag is what made the
 * blank option do nothing at all.
 */
function chosenMealTag() {
  if (!mealTagsOn()) return undefined;
  return selectedMealTag ?? null;
}

function renderMealTagRow() {
  mealTagRow.hidden = !mealTagsOn();
  if (!mealTagsOn()) return;

  mealTagBtns.innerHTML = "";
  // The blank option first, and selected by default, so the row never forces a
  // choice on someone who just wants to log something.
  const options = [{ key: null, label: "—" }, ...MEAL_TAG_SLOTS.map((slot) => ({ key: slot, label: mealTagName(slot) }))];
  for (const option of options) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "log-week-btn";
    btn.classList.toggle("log-week-btn--active", option.key === selectedMealTag);
    btn.textContent = option.label;
    if (option.key === null) btn.setAttribute("aria-label", "No meal tag");
    btn.addEventListener("click", () => {
      selectedMealTag = option.key;
      haptic();
      renderMealTagRow();
    });
    mealTagBtns.appendChild(btn);
  }
}

/** The log button names the day it is about to write to, when that isn't today. */
function submitLabel() {
  return viewingToday ? "Log it" : `Log it on ${todayShortLabel || "that day"}`;
}

// Whether entry rows show the time they were logged at. A display preference
// in the same mould as units and theme, so it lives beside them in the
// browser rather than on the account.
const SHOW_TIMES_KEY = "showEntryTimes";
let showEntryTimes = localStorage.getItem(SHOW_TIMES_KEY) !== "0";

function applyShowTimes(on) {
  showEntryTimes = on;
  localStorage.setItem(SHOW_TIMES_KEY, on ? "1" : "0");
  document.body.classList.toggle("hide-entry-times", !on);
}

// ── Tooltips ─────────────────────────────────────────────────────────────
// Tap/click-driven (not hover-only) so this works on the phone this app is
// mostly used on, not just with a mouse. Any element with data-tooltip and
// the has-tooltip class becomes a trigger.
let activeTooltipEl = null;
let activeTooltipTarget = null;

function hideTooltip() {
  if (activeTooltipEl) activeTooltipEl.remove();
  if (activeTooltipTarget) activeTooltipTarget.classList.remove("tooltip-active");
  activeTooltipEl = null;
  activeTooltipTarget = null;
}

/** Places an open tooltip against its target. Called on open and on scroll. */
function positionTooltip(tip, target) {
  const rect = target.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const anchorX = rect.left + rect.width / 2;

  // Prefer sitting above the point (so the tooltip never covers the data
  // you just tapped), flipping below only when there isn't room.
  let top = rect.top - tipRect.height - 10;
  let placement = "top";
  if (top < 8) {
    top = rect.bottom + 10;
    placement = "bottom";
  }
  tip.classList.toggle("app-tooltip--top", placement === "top");
  tip.classList.toggle("app-tooltip--bottom", placement === "bottom");
  tip.style.top = `${top}px`;

  // Keep the box on screen, then slide the caret back the other way by
  // however far the box had to move, so it still points at the point.
  const half = tipRect.width / 2;
  const clampedX = Math.min(Math.max(anchorX, half + 8), window.innerWidth - half - 8);
  tip.style.left = `${clampedX}px`;
  tip.style.setProperty("--caret-offset", `${anchorX - clampedX}px`);
}

function showTooltip(target) {
  const tip = document.createElement("div");
  tip.className = "app-tooltip";
  tip.textContent = target.dataset.tooltip;
  document.body.appendChild(tip);

  positionTooltip(tip, target);

  target.classList.add("tooltip-active");
  activeTooltipEl = tip;
  activeTooltipTarget = target;
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(".has-tooltip");
  if (trigger) {
    e.stopPropagation();
    if (trigger === activeTooltipTarget) hideTooltip();
    else {
      hideTooltip();
      showTooltip(trigger);
    }
  } else {
    hideTooltip();
  }
});
// Scrolling used to dismiss the tooltip outright, which made it almost
// unusable on a phone: tapping a row near the bottom of the screen scrolls it
// into view, and the tooltip vanished before it could be read. It now follows
// its target instead, and only closes once that target has left the screen.
let tooltipFollowQueued = false;
window.addEventListener(
  "scroll",
  () => {
    if (!activeTooltipEl || !activeTooltipTarget || tooltipFollowQueued) return;
    tooltipFollowQueued = true;
    requestAnimationFrame(() => {
      tooltipFollowQueued = false;
      if (!activeTooltipEl || !activeTooltipTarget) return;
      const rect = activeTooltipTarget.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        hideTooltip();
        return;
      }
      positionTooltip(activeTooltipEl, activeTooltipTarget);
    });
  },
  true,
);

// ── Insights ─────────────────────────────────────────────────────────────
//
// They accumulate: every new thing the app learns to notice adds a paragraph,
// and the card had grown into a wall of text at the top of Stats — the part of
// the screen someone scrolls past to reach the charts. Three show, the rest
// are a tap away.

/** Kept so the show-more toggle can redraw without a re-fetch. */
let lastInsights = null;
let insightsExpanded = false;

async function loadInsights() {
  try {
    const res = await fetch("/api/stats/insights");
    if (!res.ok) throw new Error();
    const data = await res.json();
    lastInsights = data;
    // A fresh load starts collapsed, whatever was open last time: the card is
    // read on arrival, not returned to.
    insightsExpanded = false;
    renderInsights(data);
  } catch {
    insightsCard.hidden = true;
  }
}

/** Enough to be worth reading, short enough to scroll past. */
const INSIGHTS_SHOWN = 2;

function renderInsights(data) {
  const insights = data.insights ?? [];
  if (insights.length === 0) {
    insightsCard.hidden = true;
    insightsMore.hidden = true;
    return;
  }
  insightsCard.hidden = false;
  insightsList.innerHTML = "";

  const shown = insightsExpanded ? insights : insights.slice(0, INSIGHTS_SHOWN);
  for (const insight of shown) {
    const li = document.createElement("li");
    li.textContent = insight.text;
    insightsList.appendChild(li);
  }

  // Nothing to open when everything is already on screen, and no button for a
  // single hidden line — "Show 1 more" costs the same tap as reading it.
  const hidden = insights.length - INSIGHTS_SHOWN;
  insightsMore.hidden = hidden < 1;
  insightsMore.textContent = insightsExpanded ? "Show fewer" : `Show ${hidden} more`;
  insightsMore.setAttribute("aria-expanded", String(insightsExpanded));
}

insightsMore.addEventListener("click", () => {
  insightsExpanded = !insightsExpanded;
  haptic();
  // Re-rendered from what is already in hand: opening a list is not a reason
  // to ask the server the same question again.
  renderInsights(lastInsights ?? { insights: [] });
});

// ── Calorie balance trend ───────────────────────────────────────────────
let balanceTrendRaw = null;
let balanceGranularity = "daily";

granularityBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    balanceGranularity = btn.dataset.granularity;
    granularityBtns.forEach((b) => b.classList.toggle("granularity-btn--active", b === btn));
    if (balanceTrendRaw) renderBalanceTrend(balanceTrendRaw);
  }),
);

async function loadBalanceTrend() {
  try {
    const res = await fetch("/api/stats/balance?days=90");
    if (!res.ok) throw new Error();
    balanceTrendRaw = await res.json();
    renderBalanceTrend(balanceTrendRaw);
  } catch {
    balanceTrendCard.hidden = true;
  }
}

// Groups a chronological daily array into consecutive 7-day buckets,
// averaging each field across whatever days in the bucket have data. The
// final bucket may hold fewer than 7 days if the range isn't a multiple of 7.
function bucketWeekly(days) {
  const buckets = [];
  for (let i = 0; i < days.length; i += 7) buckets.push(days.slice(i, i + 7));
  return buckets.map((chunk) => {
    const ins = chunk.map((d) => d.kcalIn).filter((v) => v !== null);
    const outs = chunk.map((d) => d.kcalOut).filter((v) => v !== null);
    const kcalIn = ins.length ? Math.round(ins.reduce((a, b) => a + b, 0) / ins.length) : null;
    const kcalOut = outs.length ? Math.round(outs.reduce((a, b) => a + b, 0) / outs.length) : null;
    return {
      date: chunk[0].date,
      endDate: chunk[chunk.length - 1].date,
      kcalIn,
      kcalOut,
      kcalOutSource: chunk.some((d) => d.kcalOutSource === "estimated") ? "estimated" : outs.length ? "whoop" : null,
      balance: kcalIn !== null && kcalOut !== null ? kcalIn - kcalOut : null,
    };
  });
}

function escapeAttr(str) {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function balancePointTooltip(d) {
  const label =
    d.endDate && d.endDate !== d.date
      ? `${dateFmt.format(new Date(`${d.date}T00:00:00`))} – ${dateFmt.format(new Date(`${d.endDate}T00:00:00`))}`
      : dateFmt.format(new Date(`${d.date}T00:00:00`));
  const inText = d.kcalIn !== null ? `${d.kcalIn.toLocaleString()} in` : "no food logged";
  const outText =
    d.kcalOut !== null ? `${d.kcalOut.toLocaleString()} out${d.kcalOutSource === "estimated" ? " (estimated)" : ""}` : "no burn data";
  return `${label}: ${inText} · ${outText}`;
}

function renderBalanceTrend(data, animate = true) {
  const fullDays = data.days ?? [];
  const plotDays = (balanceGranularity === "weekly" ? bucketWeekly(fullDays) : fullDays.slice(-30)).filter(
    (d) => d.kcalIn !== null || d.kcalOut !== null,
  );
  if (plotDays.length < 2) {
    balanceTrendCard.hidden = true;
    balanceTrendChart.innerHTML = "";
    return;
  }
  balanceTrendCard.hidden = false;

  const box = measureChart(balanceTrendChart);
  if (!box) return; // hidden (e.g. a background Stats tab) — re-rendered when it becomes visible
  const { w, h: fullH } = box;
  const h = fullH - 14; // the dates have the strip underneath

  const allValues = plotDays.flatMap((d) => [d.kcalIn, d.kcalOut]).filter((v) => v !== null);
  const min = Math.min(...allValues);
  const max = Math.max(...allValues, min + 1);
  const range = max - min || 1;
  const padLeft = 42;
  // Room for the last dot and no more: the gridlines run on to the edge, so
  // the chart ends where the card's other content does.
  const padRight = 5;
  const padY = 16;

  const xFor = (i) => padLeft + (i / (plotDays.length - 1)) * (w - padLeft - padRight);
  const yFor = (v) => h - padY - ((v - min) / range) * (h - padY * 2);

  const animateCls = animate ? " chart-animate" : "";

  function seriesPoints(field) {
    const pts = [];
    plotDays.forEach((d, i) => {
      if (d[field] === null) return;
      pts.push({ x: xFor(i), y: yFor(d[field]), day: d });
    });
    return pts;
  }
  const inPoints = seriesPoints("kcalIn");
  const outPoints = seriesPoints("kcalOut");

  const midValue = (min + max) / 2;
  const gridlines = [max, midValue, min]
    .map(
      (v) =>
        `<line x1="${padLeft}" y1="${yFor(v).toFixed(1)}" x2="${w}" y2="${yFor(v).toFixed(1)}" class="weighin-chart-grid" />`,
    )
    .join("");
  const labels = [max, midValue, min]
    .map(
      (v) =>
        `<text x="0" y="${(yFor(v) + 3).toFixed(1)}" class="weighin-chart-label">${Math.round(v).toLocaleString()}</text>`,
    )
    .join("");

  const dots = (pts, cls) => {
    const spec = dotSpecFor(pts.length);
    return pts
      .map(
        (p, i) =>
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${spec.r}" class="chart-dot ${cls}${spec.cls}${animateCls}"` +
          ` style="animation-delay:${(i * 10).toFixed(0)}ms" />`,
      )
      .join("");
  };

  // Tap targets sit on each real data point (not, as before, at the
  // midpoint between the two lines — which put the marker in empty space
  // between them and made the tooltip look unrelated to either value).
  // Both series show the same combined figures, so tapping either line's
  // dot for a given day reads the same, anchored where you actually tapped.
  const hitTargets = [...inPoints, ...outPoints]
    .map(
      (p) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="9" class="chart-hit has-tooltip"` +
        ` tabindex="0" data-tooltip="${escapeAttr(balancePointTooltip(p.day))}" />`,
    )
    .join("");

  const lastIndex = plotDays.length - 1;
  const dates = chartDateLabels(
    [0, ...(lastIndex >= 4 ? [Math.round(lastIndex / 2)] : []), lastIndex].map((i) => ({ x: xFor(i), date: plotDays[i].date })),
    w,
    fullH - 3,
  );

  balanceTrendChart.innerHTML =
    `${gridlines}${labels}${dates}` +
    `<path d="${smoothPathD(inPoints)}" class="balance-trend-line balance-trend-line--in chart-draw" />` +
    `<path d="${smoothPathD(outPoints)}" class="balance-trend-line balance-trend-line--out chart-draw" />` +
    dots(inPoints, "chart-dot--in") +
    dots(outPoints, "chart-dot--out") +
    hitTargets;

  if (animate) animateChartIn(balanceTrendChart);
  // Reads the latest cached data at resize time (not the `data` this
  // particular render was called with) — watchChartResize only attaches
  // its observer once, so this closure must stay valid across every later
  // re-render, including ones triggered by a fresh fetch. animate is
  // false here: a resize (window resize, orientation change, even a
  // fullscreen-screenshot tool briefly resizing the viewport) should just
  // redraw the geometry at its new size, not replay the whole draw-in —
  // hiding a settled chart and redrawing it from scratch mid-resize would
  // be a jarring flash, not the animation this was meant to add.
  watchChartResize(balanceTrendChart, () => balanceTrendRaw && renderBalanceTrend(balanceTrendRaw, false));

  const recent = fullDays.filter((d) => d.balance !== null).slice(-7);
  if (recent.length) {
    const avgBalance = Math.round(recent.reduce((sum, d) => sum + d.balance, 0) / recent.length);
    const usedEstimate = recent.some((d) => d.kcalOutSource === "estimated");
    const verb = avgBalance <= 0 ? "deficit" : "surplus";
    balanceTrendCaption.textContent =
      `Averaging a ${Math.abs(avgBalance).toLocaleString()} kcal/day ${verb} over the last 7 days` +
      (usedEstimate ? " (partly estimated where WHOOP data wasn't available)." : ".");
  } else {
    balanceTrendCaption.textContent = "";
  }
}

// ── Weekly breakdown ─────────────────────────────────────────────────────
async function loadWeeklyBreakdown() {
  try {
    const res = await fetch("/api/stats/weekly-breakdown?weeks=12");
    if (!res.ok) throw new Error();
    renderWeeklyBreakdown(await res.json());
  } catch {
    breakdownWeightCard.hidden = true;
    breakdownCaloriesCard.hidden = true;
    breakdownRecoveryCard.hidden = true;
  }
}

function weekRangeLabel(week) {
  const start = dateFmt.format(new Date(`${week.weekStart}T00:00:00`));
  const end = dateFmt.format(new Date(`${week.weekEnd}T00:00:00`));
  return `${start} – ${end}`;
}

function weekOfCell(week) {
  const td = document.createElement("td");
  td.textContent = dateFmt.format(new Date(`${week.weekStart}T00:00:00`));
  return td;
}

// Applies the tooltip trigger to the whole row rather than just the date
// cell, so tapping anywhere on a row — not just its first column — shows
// the detail. Rows are otherwise inert (no click action), so this doesn't
// compete with anything else the row might do.
function makeRowTappable(row, week, extraDetail) {
  row.className = "has-tooltip";
  row.tabIndex = 0;
  row.dataset.tooltip = extraDetail ? `${weekRangeLabel(week)} · ${extraDetail}` : weekRangeLabel(week);
}

function renderWeeklyBreakdown(data) {
  const weeks = data.weeks ?? [];
  const hasAny = (field) => weeks.some((w) => w[field] !== null && w[field] !== undefined && w[field] !== 0);

  breakdownWeightCard.hidden = !hasAny("weightChangeKg");
  breakdownCaloriesCard.hidden = !(hasAny("avgKcalPerDay") || hasAny("workoutCount"));
  breakdownRecoveryCard.hidden = !(hasAny("avgRecovery") || hasAny("avgSleepMinutes"));

  breakdownWeightBody.innerHTML = "";
  breakdownCaloriesBody.innerHTML = "";
  breakdownRecoveryBody.innerHTML = "";

  // The weeks before anything was ever logged aren't empty weeks, they're
  // weeks before you started — a dozen rows of dashes under the real ones.
  // Each table starts from its own first week with data; a gap after that
  // stays, stepped back, because a week off is worth seeing.
  const firstWith = (has) => {
    const i = weeks.findIndex(has);
    return i === -1 ? weeks.length : i;
  };
  const firstCalories = firstWith((w) => w.avgKcalPerDay !== null || w.workoutCount > 0);
  const firstRecovery = firstWith((w) => w.avgRecovery !== null || w.avgSleepMinutes !== null);

  for (let i = weeks.length - 1; i >= 0; i--) {
    const week = weeks[i];

    // ── Weight ──
    // A week nobody weighed in during has no change to report. The backend
    // sends null rather than 0 for exactly this reason, so the row is left
    // out entirely instead of claiming a confident 0.0kg.
    if (week.weightChangeKg !== null) {
      const weight = document.createElement("td");
      const sign = week.weightChangeKg <= 0 ? "-" : "+";
      weight.textContent = `${sign}${kgToDisplay(Math.abs(week.weightChangeKg))} ${weightUnit()}`;
      weight.className = week.weightChangeKg <= 0 ? "breakdown-loss" : "breakdown-gain";
      appendBreakdownRow(breakdownWeightBody, week, [weight], "weight");
    }

    // ── Calories ──
    const kcal = document.createElement("td");
    kcal.textContent = week.avgKcalPerDay !== null ? week.avgKcalPerDay.toLocaleString() : "—";
    const workouts = document.createElement("td");
    workouts.textContent = String(week.workoutCount);
    const kcalDetail =
      week.avgKcalPerDay !== null ? `Logged on ${formatDaysLogged(week.daysWithEntries)} of 7 days` : undefined;
    if (i >= firstCalories) {
      const row = appendBreakdownRow(breakdownCaloriesBody, week, [kcal, workouts], "calories", kcalDetail);
      if (week.avgKcalPerDay === null && !week.workoutCount) row.classList.add("breakdown-row--empty");
    }

    // ── Recovery ──
    const recovery = document.createElement("td");
    recovery.textContent = week.avgRecovery !== null ? `${week.avgRecovery}%` : "—";
    const sleep = document.createElement("td");
    sleep.textContent = week.avgSleepMinutes !== null ? formatSleep(week.avgSleepMinutes) : "—";
    if (i >= firstRecovery) {
      const row = appendBreakdownRow(breakdownRecoveryBody, week, [recovery, sleep], "recovery");
      if (week.avgRecovery === null && week.avgSleepMinutes === null) row.classList.add("breakdown-row--empty");
    }
  }
}

/** "7h 12m" from a count of minutes. */
function formatSleep(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${String(mins).padStart(2, "0")}m`;
}

/**
 * A match week's two boundary days count half each, so the total is often
 * fractional — 6.5, not 7. Shown to one decimal only when it needs one.
 */
function formatDaysLogged(days) {
  return Number.isInteger(days) ? String(days) : days.toFixed(1);
}

/**
 * One weekly row, with a disclosure button that pulls in the individual days
 * behind it. The days are fetched on first open and kept, so collapsing and
 * reopening doesn't re-request them.
 */
function appendBreakdownRow(tbody, week, cells, kind, extraDetail) {
  const row = document.createElement("tr");
  makeRowTappable(row, week, extraDetail);

  const toggleCell = document.createElement("td");
  toggleCell.className = "breakdown-toggle-cell";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "breakdown-toggle";
  toggle.innerHTML = ICONS.plus;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", `Show the days in the week of ${week.weekStart}`);
  toggleCell.appendChild(toggle);
  row.appendChild(toggleCell);

  row.appendChild(weekOfCell(week));
  for (const cell of cells) row.appendChild(cell);
  tbody.appendChild(row);

  // The detail lives in its own row spanning the full table, so the weekly
  // columns keep their alignment.
  const detailRow = document.createElement("tr");
  detailRow.className = "breakdown-detail-row";
  detailRow.hidden = true;
  const detailCell = document.createElement("td");
  detailCell.colSpan = cells.length + 2;
  detailRow.appendChild(detailCell);
  tbody.appendChild(detailRow);

  let loaded = false;
  toggle.addEventListener("click", async (event) => {
    // Otherwise the row's own tooltip fires on the same tap.
    event.stopPropagation();
    const opening = detailRow.hidden;
    detailRow.hidden = !opening;
    toggle.setAttribute("aria-expanded", String(opening));
    toggle.innerHTML = opening ? ICONS.minus : ICONS.plus;
    if (!opening || loaded) return;

    detailCell.innerHTML = '<p class="muted breakdown-detail-loading">Loading…</p>';
    try {
      const res = await fetch(`/api/stats/week-days?weekStart=${encodeURIComponent(week.weekStart)}`);
      if (!res.ok) throw new Error();
      const body = await res.json();
      renderWeekDays(detailCell, body.days ?? [], kind);
      loaded = true;
    } catch {
      detailCell.innerHTML = '<p class="muted breakdown-detail-loading">Couldn’t load those days.</p>';
    }
  });
  return row;
}

/** Which column each table's drill-down shows, and how to render it. */
const WEEK_DAY_COLUMNS = {
  weight: {
    heading: "Weight",
    value: (day) => (day.weightKg !== null ? `${kgToDisplay(day.weightKg)} ${weightUnit()}` : null),
  },
  calories: {
    heading: "In / out",
    value: (day) => {
      if (day.kcalIn === null && day.kcalOut === null) return null;
      const inPart = day.kcalIn !== null ? `${day.kcalIn.toLocaleString()} in` : "— in";
      const outPart = day.kcalOut !== null ? `${day.kcalOut.toLocaleString()} out` : "— out";
      return `${inPart} · ${outPart}`;
    },
  },
  recovery: {
    heading: "Recovery / sleep",
    value: (day) => {
      if (day.recoveryScore === null && day.sleepMinutes === null) return null;
      const parts = [];
      if (day.recoveryScore !== null) parts.push(`${day.recoveryScore}%`);
      if (day.sleepMinutes !== null) parts.push(formatSleep(day.sleepMinutes));
      return parts.join(" · ");
    },
  },
};

function renderWeekDays(container, days, kind) {
  container.innerHTML = "";
  if (days.length === 0) {
    container.innerHTML = '<p class="muted breakdown-detail-loading">Nothing recorded for this week.</p>';
    return;
  }

  const column = WEEK_DAY_COLUMNS[kind] ?? WEEK_DAY_COLUMNS.calories;
  const list = document.createElement("div");
  list.className = "week-days";

  for (const day of days) {
    const rowEl = document.createElement("div");
    rowEl.className = "week-day";

    const label = document.createElement("span");
    label.className = "week-day-label";
    label.textContent = dayFmt.format(new Date(`${day.date}T12:00:00`));
    // The first and last days of a match week are shared with the weeks
    // either side of them, which is why they only count as half.
    if (day.partial) {
      const half = document.createElement("span");
      half.className = "week-day-half";
      half.textContent = "½";
      half.title = "The week starts and ends part-way through this day";
      label.appendChild(half);
    }

    const value = document.createElement("span");
    value.className = "week-day-value";
    const text = column.value(day);
    value.textContent = text ?? "—";
    if (text === null) value.classList.add("week-day-value--empty");

    rowEl.append(label, value);
    list.appendChild(rowEl);
  }

  container.appendChild(list);
}

// ── Shared line-chart rendering ─────────────────────────────────────────
// Used by both the weight trend and calorie balance charts. Two things
// separate a hand-rolled debug chart from one that reads as a native part
// of a considered app: the coordinate space actually matching the pixels
// it's drawn into (rather than a fixed viewBox stretched — and its text
// and stroke widths distorted — to fill whatever width the card happens
// to be), and curves instead of straight polyline segments between points.

const chartResizeObservers = new WeakMap();

/** The chart's real rendered size in CSS pixels, or null while hidden (e.g. a background Stats tab — 0×0 until it's shown). */
function measureChart(svgEl) {
  const rect = svgEl.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return null;
  const w = Math.round(rect.width);
  const h = Math.round(rect.height);
  svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
  return { w, h };
}

/** Re-runs `render` when the chart's container is resized (window resize, breakpoint change, orientation change) — debounced to one call per animation frame. */
function watchChartResize(svgEl, render) {
  let existing = chartResizeObservers.get(svgEl);
  if (existing) return; // already watching this element
  let pending = false;
  const ro = new ResizeObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      render();
    });
  });
  ro.observe(svgEl);
  chartResizeObservers.set(svgEl, ro);
}

/**
 * A smooth curve through every point, as an SVG path `d` string, using
 * monotone cubic interpolation (Fritsch–Carlson).
 *
 * The obvious choice here is a Catmull-Rom spline, but its control points
 * are derived from the *neighbouring* points, so around a peak or trough
 * the curve bulges past the data — a line whose highest value is the top
 * gridline visibly arcs above that gridline, and past its own axis label.
 * That reads as the chart being misaligned with its own labels. Monotone
 * interpolation damps the tangent at every local extreme instead, so the
 * curve is guaranteed to stay within the data's own min/max.
 */
function smoothPathD(points) {
  const n = points.length;
  if (n === 0) return "";
  if (n < 3) {
    return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  }

  // Secant slope of each segment.
  const dx = [];
  const slope = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = points[i + 1].x - points[i].x;
    slope[i] = dx[i] === 0 ? 0 : (points[i + 1].y - points[i].y) / dx[i];
  }

  // Tangent at each point: the average of its two neighbouring slopes,
  // but flattened to 0 wherever the direction reverses (a local peak or
  // trough) — that flattening is what prevents the overshoot.
  const m = [slope[0]];
  for (let i = 1; i < n - 1; i++) {
    m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
  }
  m[n - 1] = slope[n - 2];

  // Fritsch–Carlson damping: keeps each segment monotone even where the
  // averaged tangent above would still be too steep for the segment.
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / slope[i];
    const b = m[i + 1] / slope[i];
    const s = a * a + b * b;
    if (s > 9) {
      const tau = 3 / Math.sqrt(s);
      m[i] = tau * a * slope[i];
      m[i + 1] = tau * b * slope[i];
    }
  }

  let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const c1x = points[i].x + dx[i] / 3;
    const c1y = points[i].y + (m[i] * dx[i]) / 3;
    const c2x = points[i + 1].x - dx[i] / 3;
    const c2y = points[i + 1].y - (m[i + 1] * dx[i]) / 3;
    d +=
      ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)}` +
      ` ${points[i + 1].x.toFixed(1)},${points[i + 1].y.toFixed(1)}`;
  }
  return d;
}

/** Marker radius/treatment for a series of `count` points — see .chart-dot--dense. */
function dotSpecFor(count) {
  return count > 16 ? { r: 2, cls: " chart-dot--dense" } : { r: 3, cls: "" };
}

/** Draws every `.chart-draw` path on in, left to right, instead of popping in fully formed. */
function animateChartIn(svgEl) {
  svgEl.querySelectorAll(".chart-draw").forEach((path) => {
    const len = path.getTotalLength();
    if (!len) return;
    path.style.transition = "none";
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    path.getBoundingClientRect(); // flush the styles above before re-enabling the transition, so it actually animates
    path.style.transition = "stroke-dashoffset 0.65s cubic-bezier(0.4, 0, 0.2, 1)";
    requestAnimationFrame(() => {
      path.style.strokeDashoffset = "0";
    });
  });
}

function weighinPointTooltip(entry) {
  const index = weighIns.indexOf(entry);
  const prev = index > 0 ? weighIns[index - 1] : null;
  const label = `${dateFmt.format(new Date(`${entry.date}T00:00:00`))}: ${kgToDisplay(entry.weightKg)} ${weightUnit()}`;
  if (!prev) return label;
  const deltaKg = entry.weightKg - prev.weightKg;
  const sign = deltaKg <= 0 ? "−" : "+";
  return `${label} · ${sign}${kgToDisplay(Math.abs(deltaKg))} ${weightUnit()}`;
}

/**
 * The dates under a line chart: both ends, and the middle when there's room.
 * A trend with no dates on it is a shape, not a trend.
 */
function chartDateLabels(ticks, w, y) {
  return ticks
    .map(({ x, date }, i) => {
      const anchor = i === ticks.length - 1 ? "end" : i === 0 ? "start" : "middle";
      const at = anchor === "end" ? w : x;
      const text = dateFmt.format(new Date(`${date}T00:00:00`));
      return `<text x="${at.toFixed(1)}" y="${y}" text-anchor="${anchor}" class="weighin-chart-label">${escapeAttr(text)}</text>`;
    })
    .join("");
}

// How far back the weight line goes. 0 is all of it.
let weighinRangeDays = 90;
const weighinRangeBtns = document.querySelectorAll("[data-weighin-range]");
weighinRangeBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    weighinRangeDays = Number(btn.dataset.weighinRange);
    haptic();
    renderWeighinChart();
  }),
);

/** The weigh-ins inside the chosen range, or all of them if too few are. */
function weighinsInRange() {
  const since = toDateInputValue(new Date(Date.now() - weighinRangeDays * 24 * 60 * 60 * 1000));
  const recent = weighinRangeDays === 0 ? weighIns : weighIns.filter((entry) => entry.date >= since);
  return recent.length < 2 ? null : recent;
}

// How far either side of a point its neighbours count for much.
const TREND_SPAN_MS = 10 * 24 * 60 * 60 * 1000;

function renderWeighinChart(animate = true) {
  for (const btn of weighinRangeBtns) {
    const active = Number(btn.dataset.weighinRange) === weighinRangeDays;
    btn.classList.toggle("granularity-btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  if (weighIns.length < 2) {
    weighinChartCard.hidden = true;
    weighinChart.innerHTML = "";
    return;
  }
  weighinChartCard.hidden = false;

  const box = measureChart(weighinChart);
  if (!box) return; // hidden (e.g. a background Stats tab) — re-rendered when it becomes visible

  const { w, h: fullH } = box;
  const shown = weighinsInRange();
  if (!shown) {
    weighinChart.innerHTML =
      `<text x="${w / 2}" y="${fullH / 2}" text-anchor="middle" class="weighin-chart-label weighin-chart-empty">Not enough weigh-ins in the last ${weighinRangeDays} days</text>`;
    return;
  }
  const h = fullH - 14; // the dates have the strip underneath
  const weights = shown.map((entry) => entry.weightKg);
  const min = Math.min(...weights);
  const max = Math.max(...weights);
  const range = max - min || 1;
  const padLeft = 42;
  // Room for the last dot and no more: the gridlines run on to the edge, so
  // the chart ends where the card's other content does.
  const padRight = 5;
  const padY = 18;

  const yFor = (kg) => h - padY - ((kg - min) / range) * (h - padY * 2);
  // Placed by date rather than by turn, so a fortnight without the scales
  // looks like a fortnight.
  const times = shown.map((entry) => new Date(`${entry.date}T00:00:00`).getTime());
  const span = times[times.length - 1] - times[0] || 1;
  const xFor = (i) => padLeft + ((times[i] - times[0]) / span) * (w - padLeft - padRight);

  const points = shown.map((entry, i) => ({ x: xFor(i), y: yFor(entry.weightKg) }));
  // The line is the trend and the dots are the scale. A body moves a kilo or
  // two on salt and sleep alone, and joining the dots made every one of those
  // look like news.
  //
  // Each point is a straight line fitted through the readings around it, near
  // ones counting most. An ordinary running average would be simpler and runs
  // late: on the way down it sits above every reading, telling somebody who is
  // losing weight that they have lost less than they have.
  const trend = shown.map((_, i) => {
    let w = 0, wt = 0, wk = 0, wtt = 0, wtk = 0;
    for (let j = 0; j < shown.length; j += 1) {
      const t = (times[j] - times[i]) / TREND_SPAN_MS;
      const near = Math.exp(-t * t / 2);
      const kg = shown[j].weightKg;
      w += near; wt += near * t; wk += near * kg; wtt += near * t * t; wtk += near * t * kg;
    }
    const spread = w * wtt - wt * wt;
    // One reading on its own has no slope to fit; it is its own trend.
    const kg = spread > 1e-6 ? (wk * wtt - wt * wtk) / spread : wk / w;
    return { x: xFor(i), y: yFor(Math.max(min, Math.min(max, kg))) };
  });

  const animateCls = animate ? " chart-animate" : "";
  const gradientId = "weighin-area-gradient";
  const areaD = `${smoothPathD(trend)} L${points[points.length - 1].x.toFixed(1)},${(h - padY).toFixed(1)} L${points[0].x.toFixed(1)},${(h - padY).toFixed(1)} Z`;
  const dotSpec = dotSpecFor(points.length);
  const circles = points
    .map(
      (p, i) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dotSpec.r}" class="chart-dot chart-dot--weight${dotSpec.cls}${animateCls}" style="animation-delay:${(i * 10).toFixed(0)}ms" />`,
    )
    .join("");
  const hitTargets = points
    .map(
      (p, i) =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="9" class="chart-hit has-tooltip"` +
        ` tabindex="0" data-tooltip="${escapeAttr(weighinPointTooltip(shown[i]))}" />`,
    )
    .join("");

  const midKg = (min + max) / 2;
  const gridlines = [max, midKg, min]
    .map(
      (v) =>
        `<line x1="${padLeft}" y1="${yFor(v).toFixed(1)}" x2="${w}" y2="${yFor(v).toFixed(1)}" class="weighin-chart-grid" />`,
    )
    .join("");
  const labels = [max, midKg, min]
    .map(
      (v) => `<text x="0" y="${(yFor(v) + 3).toFixed(1)}" class="weighin-chart-label">${kgToDisplay(v)}${weightUnit()}</text>`,
    )
    .join("");

  const middle = toDateInputValue(new Date(times[0] + span / 2));
  const dates = chartDateLabels(
    [
      { x: padLeft, date: shown[0].date },
      ...(span > 6 * 24 * 60 * 60 * 1000 ? [{ x: padLeft + (w - padLeft - padRight) / 2, date: middle }] : []),
      { x: w, date: shown[shown.length - 1].date },
    ],
    w,
    fullH - 3,
  );

  weighinChart.innerHTML =
    `<defs><linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0%" stop-color="var(--pitch)" stop-opacity="0.22" />` +
    `<stop offset="100%" stop-color="var(--pitch)" stop-opacity="0" /></linearGradient></defs>` +
    `${gridlines}${labels}${dates}` +
    `<path d="${areaD}" fill="url(#${gradientId})" class="chart-area${animateCls}" />` +
    `<path d="${smoothPathD(trend)}" class="weighin-chart-line chart-draw" />` +
    circles +
    hitTargets;

  if (animate) animateChartIn(weighinChart);
  // animate:false — see the matching comment in renderBalanceTrend.
  watchChartResize(weighinChart, () => renderWeighinChart(false));
}

function renderWeighinList() {
  weighinList.innerHTML = "";
  if (weighIns.length === 0) {
    weighinList.innerHTML = '<p class="empty-state">No weigh-ins logged yet.</p>';
    return;
  }

  for (let ascIndex = weighIns.length - 1; ascIndex >= 0; ascIndex--) {
    const entry = weighIns[ascIndex];
    const prev = ascIndex > 0 ? weighIns[ascIndex - 1] : null;
    weighinList.appendChild(renderWeighinRow(entry, prev));
  }
}

function renderWeighinRow(entry, prev) {
  const row = document.createElement("div");
  row.className = "food-row weighin-row";

  const info = document.createElement("div");
  info.className = "food-info";

  const dateEl = document.createElement("div");
  dateEl.className = "food-label";
  dateEl.textContent = dateFmt.format(new Date(`${entry.date}T00:00:00`));

  const metaEl = document.createElement("div");
  metaEl.className = "food-meta";
  let metaText = `${kgToDisplay(entry.weightKg)} ${weightUnit()}`;
  if (prev) {
    const deltaKg = entry.weightKg - prev.weightKg;
    const sign = deltaKg <= 0 ? "-" : "+";
    metaText += ` · ${sign}${kgToDisplay(Math.abs(deltaKg))} ${weightUnit()}`;
  }
  metaEl.textContent = metaText;

  info.append(dateEl, metaEl);

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "exercise-del";
  editBtn.innerHTML = ICONS.pencil;
  editBtn.title = "Edit";
  editBtn.setAttribute("aria-label", `Edit the weigh-in for ${dateEl.textContent}`);
  editBtn.addEventListener("click", () => {
    weighinDate.value = entry.date;
    weighinWeight.value = kgToDisplay(entry.weightKg);
    weighinWeight.focus();
  });

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "exercise-del exercise-del--danger weighin-del";
  delBtn.innerHTML = ICONS.x;
  delBtn.title = "Delete";
  delBtn.setAttribute("aria-label", `Delete the weigh-in for ${dateEl.textContent}`);
  // Asked first, like a diary entry: it was a word before, and a word is
  // harder to hit by accident than a cross.
  delBtn.addEventListener("click", async () => {
    const ok = await appConfirm({
      title: `Delete the weigh-in for ${dateEl.textContent}?`,
      body: `${metaEl.textContent.split(" · ")[0]} comes off the trend line.`,
      confirmLabel: "Delete",
      danger: true,
    });
    if (!ok) return;
    deleteWeighIn(entry.date);
  });

  row.append(info, editBtn, delBtn);
  return row;
}

async function deleteWeighIn(date) {
  try {
    const res = await fetch(`/api/weigh-ins/${encodeURIComponent(date)}`, { method: "DELETE" });
    if (!res.ok) throw new Error();
    await loadWeighIns();
    await loadStatsSummary();
  } catch {
    weighinError.textContent = "Couldn't delete that entry — please try again.";
    weighinError.hidden = false;
  }
}

weighinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  weighinError.hidden = true;

  const date = weighinDate.value;
  const rawWeight = weighinWeight.value === "" ? null : Number(weighinWeight.value);
  if (!date || rawWeight === null || Number.isNaN(rawWeight)) {
    weighinError.textContent = "Enter a date and weight.";
    weighinError.hidden = false;
    return;
  }

  weighinSave.disabled = true;
  try {
    const { queued, milestone } = await saveWeighIn({ date, weightKg: displayToKg(rawWeight) });
    weighinDate.value = todayDateValue();
    weighinWeight.value = "";
    if (queued) return;
    if (milestone) showMilestone(milestone);
    await loadWeighIns();
    // Pace-vs-goal depends on weigh-in data too, so it needs refreshing
    // alongside the list rather than only once when the screen opens.
    await loadStatsSummary();
  } catch (error) {
    weighinError.textContent = error.message;
    weighinError.hidden = false;
  } finally {
    weighinSave.disabled = false;
  }
});

statsBack.addEventListener("click", () => navTo("today"));

/** Saves a weigh-in. True when there was no signal and it is queued instead. */
async function saveWeighIn(payload) {
  let res;
  try {
    res = await fetch("/api/weigh-ins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    // Scales live in bathrooms, which is where signal goes to die.
    if (!isNetworkFailure(error)) throw error;
    await enqueue({ kind: "weighIn", payload });
    return { queued: true, milestone: null };
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that weigh-in.");
  return { queued: false, milestone: body.milestone ?? null };
}

// ── Bottom tab bar ──────────────────────────────────────────────────────────
// One function owns which screen is showing, rather than each screen's own
// open/close pair deciding independently. With five destinations that's the
// difference between "hide the other four" written once and written five
// times — and it's what stopped the screens ever being visible at once.
/**
 * Show or hide the main navigation, and tell the page which it is.
 *
 * Above 1024px the nav is a fixed rail down the left, so the body carries
 * left padding to sit beside it. That padding must not exist when the nav
 * doesn't — the sign-in card would be shoved off-centre by a rail that isn't
 * there. Setting both from one place is what stops the two drifting apart the
 * next time a screen decides to hide the nav.
 */
function showTabBar(visible) {
  tabBar.hidden = !visible;
  document.body.classList.toggle("has-rail", visible);
}

/* ── Filling the holes in the two-column layouts ─────────────────────────
 *
 * Two grids on this page have a card count that isn't known until the page
 * has rendered: Today's card grid (which of fasting, keto, insights,
 * recovery, water and the day note are on screen depends on the day and on
 * what's switched on) and the weigh-in summary tiles (between two and five,
 * depending on what you've told it about yourself).
 *
 * Both are two columns wide, so an odd number of items leaves the last one
 * sitting in the left column with an item-shaped hole beside it. CSS can't
 * fix that, because :nth-last-child counts the children that are hidden as
 * well as the ones that aren't. So the last one is given a class that makes
 * it span the row, and this is what works out when to give it.
 *
 * It runs off a MutationObserver rather than being called from each of the
 * dozen places that toggle a card, so a card added later is covered without
 * anyone remembering to come back here.
 */
const todayGrid = document.querySelector("#today-screen main");

function onScreen(el) {
  return !el.hidden && el.offsetParent !== null;
}

function balanceTodayGrid() {
  if (!todayGrid) return;
  const cards = [...todayGrid.children].filter(onScreen);
  // Cleared before anything is measured, because a card still carrying the
  // class from the last run reads back as full width and would keep it
  // forever.
  for (const el of cards) el.classList.remove("card--wide");

  // Walk the cards in order, tracking which column the next one lands in.
  // A half-width card is only ever a problem when the card after it can't
  // sit beside it — because it's full width, or because there isn't one.
  // Counting how many half-width cards there are in total isn't enough: they
  // are interleaved with full-width ones, so three of them can leave three
  // holes rather than one.
  let waiting = null;
  for (const el of cards) {
    const full = getComputedStyle(el).gridColumnStart === "1";
    if (full) {
      if (waiting) waiting.classList.add("card--wide");
      waiting = null;
    } else if (waiting) {
      waiting = null; // a pair — both keep their half of the row
    } else {
      waiting = el;
    }
  }
  if (waiting) waiting.classList.add("card--wide");
}

function balanceGrids(root) {
  const grids = root.querySelectorAll(
    ".balance-grid:not(.balance-grid--three):not(.balance-grid--single)",
  );
  for (const grid of grids) {
    const cells = [...grid.children].filter((el) => !el.hidden);
    for (const cell of cells) cell.classList.remove("balance-cell--wide");
    if (cells.length % 2 === 1) {
      cells[cells.length - 1].classList.add("balance-cell--wide");
    }
  }
}

let layoutQueued = false;
function settleLayout() {
  if (layoutQueued) return;
  layoutQueued = true;
  requestAnimationFrame(() => {
    layoutQueued = false;
    balanceTodayGrid();
    balanceGrids(document);
  });
}

if (typeof MutationObserver === "function") {
  // `hidden` is how every card and tile on this page appears and disappears,
  // so watching that one attribute catches all of it. The class filter is
  // there to stop the observer firing on its own writes.
  const layoutObserver = new MutationObserver((records) => {
    for (const r of records) {
      if (r.attributeName === "hidden") {
        settleLayout();
        return;
      }
    }
  });
  layoutObserver.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden"],
  });
  window.addEventListener("resize", settleLayout);
  settleLayout();
}

const TAB_SCREENS = {
  today: () => todayScreen,
  week: () => appShell,
  "food-library": () => foodLibraryScreen,
  stats: () => statsScreen,
  settings: () => settingsScreen,
  // The operator's own screen, and a tab only they can see. It used to be a
  // card buried in a Settings pane, which is the wrong shape for the thing you
  // open to find out how the business is doing.
  admin: () => adminScreen,
};

let currentTab = "today";

/** `date` is for the Today tab only: the earlier day to arrive on. */
function navTo(target, { date = null } = {}) {
  if (!TAB_SCREENS[target]) return;

  // A selection belongs to the list it was made in. Carrying it to another
  // screen would leave a bar counting rows that aren't on it any more.
  if (selectMode) exitSelectMode();

  // The weekly review is a detail view of the week rather than a tab of its
  // own, so navigating anywhere closes it.
  reviewScreen.hidden = true;

  for (const [name, screenFor] of Object.entries(TAB_SCREENS)) {
    screenFor().hidden = name !== target;
  }
  for (const btn of document.querySelectorAll(".tab-btn")) {
    const active = btn.dataset.nav === target;
    btn.classList.toggle("tab-btn--active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  }

  const previous = currentTab;
  currentTab = target;
  showTabBar(true);

  // Now that this screen is actually visible, its ad unit can be measured.
  // Nothing happens on a paid account, or on a tab already filled, or on
  // Settings — see fillAdFor.
  fillAdFor(target);

  // Each tab refreshes as you arrive. Cheap at this size, and it means food
  // logged on Today shows in the week the moment you switch rather than
  // leaving a stale total behind.
  // Arriving at the tab always lands on today; the arrows are for stepping
  // back from there, not a place you get stuck after switching tabs.
  if (target === "today") {
    if (previous !== "today") {
      todayViewDate = date;
      ringIntroPending = true;
    }
    loadToday();
  } else if (target === "week") loadWeek();
  else if (target === "food-library") loadFoodLibraryScreen();
  else if (target === "stats") loadStatsScreen();
  else if (target === "settings") loadSettingsScreen();
  else if (target === "admin") loadAdmin();

  // A tab arrived at halfway down reads as a broken page.
  window.scrollTo({ top: 0, behavior: "auto" });
}

for (const btn of document.querySelectorAll(".tab-btn")) {
  btn.addEventListener("click", () => {
    haptic();
    navTo(btn.dataset.nav);
  });
}

// ── Where a calorie figure came from ────────────────────────────────────────
// Entry.source (see prisma/schema.prisma) records whether a number was
// estimated, looked up, or typed. Only a database-backed figure is marked:
// almost everything here is AI-estimated, so badging that said nothing while
// putting a label on nearly every row.
const SOURCE_BADGES = {
  database: { text: "✓", cls: "entry-source--verified", title: "From Open Food Facts nutrition data" },
};

function sourceBadgeFor(entry) {
  const spec = SOURCE_BADGES[entry.source];
  if (!spec || entry.kcal === null) return null;
  const badge = document.createElement("span");
  badge.className = `entry-source ${spec.cls}`;
  badge.textContent = spec.text;
  badge.title = spec.title;
  return badge;
}

// ── Quick add ───────────────────────────────────────────────────────────────
// The fastest path to a logged meal: saved meals and the foods logged most
// often, one tap each, above the form rather than two screens away.
const quickAddCard = document.getElementById("quick-add");
const quickAddChips = document.getElementById("quick-add-chips");
const quickAddError = document.getElementById("quick-add-error");
const quickAddManage = document.getElementById("quick-add-manage");
const quickAddTitle = document.getElementById("quick-add-title");
const quickAddLogBtn = document.getElementById("quick-add-log");
const quickAddHint = document.getElementById("quick-add-hint");

// What's been picked but not yet logged, keyed so the same chip can't be
// selected twice. Tapping a chip used to save it there and then, which left
// no way to tell an added item from an un-added one — and made it easy to add
// something twice by tapping again, then reach for the Log button underneath
// and add it a third time. Selecting is now free; only the button writes.
const quickAddSelection = new Map();

const QUICK_ADD_FOODS = 6;

// Logging refreshes the Today screen, which rebuilds this strip — and a chip
// that gets replaced mid-animation never shows its tick. So while a flash is
// playing the rebuild waits, then runs once. (It also stops the chips
// reshuffling into their new most-used order under the user's finger.)
let quickAddFlashUntil = 0;
let quickAddRebuildTimer = null;

async function loadQuickAdd() {
  const wait = quickAddFlashUntil - Date.now();
  if (wait > 0) {
    clearTimeout(quickAddRebuildTimer);
    quickAddRebuildTimer = setTimeout(loadQuickAdd, wait + 50);
    return;
  }
  try {
    const [mealsRes, foodsRes] = await Promise.all([fetch("/api/meals"), fetch("/api/foods")]);
    if (!mealsRes.ok || !foodsRes.ok) throw new Error();
    const meals = await mealsRes.json();
    const foods = await foodsRes.json();
    renderQuickAdd(meals, foods);
  } catch {
    // A failed quick-add strip shouldn't shout — the form above still works.
    quickAddCard.hidden = true;
    logLauncherUsual.hidden = true;
  }
}

function renderQuickAdd(meals, foods) {
  quickAddChips.innerHTML = "";
  quickAddError.hidden = true;
  // The old chips are gone, so anything selected on them is too.
  quickAddSelection.clear();
  renderQuickAddLogButton();

  // What's usually eaten at about this time first — at seven in the evening
  // the porridge you have every morning is no help. Then favourites, then
  // whatever has been logged most, which is all there is to go on for someone
  // who hasn't logged at this hour before.
  const habit = (f) => (f.usualNow >= 2 ? f.usualNow : 0);
  const byUse = [...foods].sort(
    (a, b) => habit(b) - habit(a) || Number(b.favorite) - Number(a.favorite) || b.count - a.count,
  );
  const topFoods = byUse.slice(0, QUICK_ADD_FOODS);
  quickAddTitle.textContent = topFoods.some((f) => habit(f) > 0) ? "Usual around now" : "Your usuals";

  for (const food of topFoods) {
    quickAddChips.appendChild(
      quickChip({
        key: `food:${food.labelKey}`,
        label: food.label,
        sub: food.kcal !== null ? `${food.kcal} kcal` : null,
        kind: "food",
        favorite: food.favorite,
        log: () => quickLogFood(food),
      }),
    );
  }

  for (const meal of meals) {
    quickAddChips.appendChild(
      quickChip({
        key: `meal:${meal.id}`,
        label: meal.name,
        sub: meal.kind === "recipe" ? portionSubtitle(meal) : `${meal.items.length} items`,
        kind: "meal",
        log: () => logSavedMeal(meal),
      }),
    );
  }

  quickAddCard.hidden = quickAddChips.childElementCount === 0;
  renderLauncherUsual(topFoods);
}

function portionSubtitle(meal) {
  return meal.kcalPerServing !== null ? `${meal.kcalPerServing} kcal / portion` : "recipe";
}

function quickChip({ key, label, sub, kind, favorite, log }) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `quick-chip quick-chip--${kind}`;
  chip.dataset.key = key;
  chip.setAttribute("aria-pressed", "false");

  if (favorite) {
    const star = document.createElement("span");
    star.className = "quick-chip-star";
    star.innerHTML = ICONS.starFilled;
    chip.appendChild(star);
  }

  const text = document.createElement("span");
  text.className = "quick-chip-text";
  const main = document.createElement("span");
  main.className = "quick-chip-label";
  main.textContent = label;
  text.appendChild(main);
  if (sub) {
    const meta = document.createElement("span");
    meta.className = "quick-chip-sub";
    meta.textContent = sub;
    text.appendChild(meta);
  }
  chip.appendChild(text);

  chip.addEventListener("click", () => {
    if (chip.disabled) return;
    if (quickAddSelection.has(key)) {
      quickAddSelection.delete(key);
      chip.classList.remove("quick-chip--selected");
      chip.setAttribute("aria-pressed", "false");
    } else {
      quickAddSelection.set(key, { label, log, chip });
      chip.classList.add("quick-chip--selected");
      chip.setAttribute("aria-pressed", "true");
      haptic();
    }
    renderQuickAddLogButton();
  });
  return chip;
}

function renderQuickAddLogButton() {
  const count = quickAddSelection.size;
  quickAddLogBtn.hidden = count === 0;
  quickAddHint.hidden = count > 0;
  quickAddLogBtn.textContent = count === 1 ? "Log 1 item" : `Log ${count} items`;
}

function clearQuickAddSelection() {
  for (const { chip } of quickAddSelection.values()) {
    chip.classList.remove("quick-chip--selected");
    chip.setAttribute("aria-pressed", "false");
  }
  quickAddSelection.clear();
  renderQuickAddLogButton();
}

/**
 * Plays a green sweep-and-tick over a button that has just saved something.
 * The confirmation happens on the control you pressed, so there's no hunting
 * around the screen for whether the tap did anything.
 */
function flashSaved(el) {
  if (!el.querySelector(".saved-tick")) {
    const tick = document.createElement("span");
    tick.className = "saved-tick";
    tick.setAttribute("aria-hidden", "true");
    tick.innerHTML = ICONS.check;
    el.appendChild(tick);
  }
  el.classList.remove("is-saved");
  // Forces a reflow so replaying the flash on the same element restarts the
  // animation instead of being ignored as "already in that state".
  void el.offsetWidth;
  el.classList.add("is-saved");
  setTimeout(() => el.classList.remove("is-saved"), 1100);
}

quickAddLogBtn.addEventListener("click", async () => {
  const picked = [...quickAddSelection.values()];
  if (picked.length === 0) return;

  quickAddLogBtn.disabled = true;
  quickAddLogBtn.textContent = "Logging…";
  quickAddError.hidden = true;

  const savedIds = [];
  const failed = [];
  for (const item of picked) {
    try {
      const ids = await item.log();
      // A cancelled portions prompt returns null — not a failure, just a
      // change of mind, so it leaves the chip selected and says nothing.
      if (ids === null) continue;
      savedIds.push(...ids);
      quickAddFlashUntil = Date.now() + 1100;
      flashSaved(item.chip);
      item.chip.classList.remove("quick-chip--selected");
      item.chip.setAttribute("aria-pressed", "false");
      quickAddSelection.delete([...quickAddSelection.keys()].find((k) => quickAddSelection.get(k) === item));
    } catch {
      failed.push(item.label);
    }
  }

  quickAddLogBtn.disabled = false;
  renderQuickAddLogButton();

  // Nothing left picked and nothing failed: the sheet has done its job.
  if (failed.length === 0 && quickAddSelection.size === 0) closeLogSheet();
  if (failed.length > 0) {
    showQuickAddError(`Couldn't log ${listToSentence(failed)} — please try again.`);
  }
  if (savedIds.length > 0) {
    haptic();
    showToast(savedIds.length === 1 ? "Logged" : `${savedIds.length} items logged`, {
      actionLabel: "Undo",
      onAction: () => undoEntries(savedIds),
    });
    await refreshCurrentView();
  }
});

function showQuickAddError(message) {
  quickAddError.textContent = message;
  quickAddError.hidden = false;
}

/** Writes one repeat food. Returns the new entry's id so it can be undone. */
async function quickLogFood(food) {
  const res = await fetch("/api/foods/log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ labelKey: food.labelKey, date: loggingDate() ?? undefined, mealType: chosenMealTag() }),
  });
  if (!res.ok) throw new Error("log failed");
  const entry = await res.json();
  return [entry.id];
}

// A recipe needs to know how much was eaten before it can be logged; a
// template is the whole thing by definition, so it goes straight in.
async function logSavedMeal(meal) {
  let servings = 1;
  if (meal.kind === "recipe") {
    const answer = await appPrompt({
      title: `How many portions of ${meal.name}?`,
      body: "Halves are fine — 0.5 for half a portion.",
      value: "1",
      inputMode: "decimal",
      label: "Portions",
      confirmLabel: "Log it",
    });
    if (answer === null) return null;
    servings = Number(answer);
    if (!Number.isFinite(servings) || servings <= 0) {
      showQuickAddError("Enter a number of portions greater than zero.");
      return null;
    }
  }
  const res = await fetch(`/api/meals/${meal.id}/log`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ servings, date: loggingDate() ?? undefined, mealType: chosenMealTag() }),
  });
  if (!res.ok) throw new Error("log failed");
  const created = await res.json();
  return created.map((e) => e.id);
}

quickAddManage.addEventListener("click", () => {
  closeLogSheet();
  navTo("food-library");
});

// ── Saved meals & recipes (Food Library screen) ─────────────────────────────
const mealsSection = document.getElementById("meals-section");
const mealListEl = document.getElementById("meal-list");
const mealListMore = document.getElementById("meal-list-more");
/** Kept so the show-more button can redraw without a re-fetch. */
let lastMeals = [];
/** Same page size as the food list, so the screen reads as one thing. */
let mealPagesShown = 1;
const mealNewBtn = document.getElementById("meal-new-btn");
const mealEditor = document.getElementById("meal-editor");
const mealNameInput = document.getElementById("meal-name");
const mealKindTemplateBtn = document.getElementById("meal-kind-template");
const mealKindRecipeBtn = document.getElementById("meal-kind-recipe");
const mealKindNote = document.getElementById("meal-kind-note");
const mealServingsRow = document.getElementById("meal-servings-row");
const mealServingsInput = document.getElementById("meal-servings");
const mealItemsEl = document.getElementById("meal-items");
const mealAddItemBtn = document.getElementById("meal-add-item");
const mealCancelBtn = document.getElementById("meal-cancel");
const mealSaveBtn = document.getElementById("meal-save");
const mealEditorError = document.getElementById("meal-editor-error");

// null while creating, the meal's id while editing an existing one.
let editingMealId = null;
let editorKind = "template";

async function loadMeals() {
  try {
    const res = await fetch("/api/meals");
    if (!res.ok) throw new Error();
    lastMeals = await res.json();
    renderMeals(lastMeals);
  } catch {
    mealListEl.innerHTML = '<p class="empty-state">Couldn’t load your meals.</p>';
    mealListMore.hidden = true;
  }
}

/**
 * The meals matching what is in the search box.
 *
 * Matched on the name *and* on what is in it, because both are things people
 * search for: "usual breakfast" is how you find it by name, and "chicken" is
 * how you find out which of your meals have chicken in them. The second is
 * the more useful of the two and the one a name-only match would miss.
 *
 * Same matching as the foods list uses server-side (src/routes/foods.ts) —
 * case-insensitive substring — so one query means one thing on this screen
 * rather than two lists disagreeing about what counts as a match.
 */
function mealsMatching(meals, query) {
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return meals;
  return meals.filter(
    (meal) =>
      meal.name.toLowerCase().includes(q) ||
      (meal.items ?? []).some((item) => (item.label ?? "").toLowerCase().includes(q)),
  );
}

/**
 * Both lists on this screen answer the same search box.
 *
 * The box said "Search foods or tags" and filtered only the foods underneath,
 * so searching "chicken" left three meals on screen that had no chicken in
 * them — which reads as the search being broken rather than as the meals
 * being exempt from it.
 *
 * Filtered here rather than on the server: the whole meal list is already in
 * hand (see mealListMore, which pages it without another request), so asking
 * for it again on every keystroke would spend a round trip to learn something
 * the client already knows.
 */
function renderMeals(allMeals) {
  const meals = mealsMatching(allMeals ?? [], foodSearchInput.value);
  const searching = foodSearchInput.value.trim() !== "";

  mealListEl.innerHTML = "";
  if (meals.length === 0) {
    // "None saved yet" and "none match" are different facts, and telling
    // somebody mid-search that they have no saved meals — when they have
    // twenty — is the kind of wrong that makes people stop trusting a screen.
    if (searching) mealListEl.innerHTML = '<p class="empty-state">No meals or recipes match that.</p>';
    else {
      mealListEl.appendChild(emptyState(
        ICONS.bookmark,
        "No saved meals yet",
        "Save something you have often — a usual breakfast, a batch of chilli — and it logs in one tap.",
      ));
    }
    mealListMore.hidden = true;
    return;
  }

  const shownCount = Math.min(meals.length, FOOD_PAGE * mealPagesShown);
  for (const meal of meals.slice(0, shownCount)) mealListEl.appendChild(renderMealRow(meal));

  const remaining = meals.length - shownCount;
  mealListMore.hidden = remaining <= 0;
  mealListMore.textContent = remaining > FOOD_PAGE
    ? `Show ${FOOD_PAGE} more — ${remaining} to go`
    : `Show the last ${remaining}`;
}

mealListMore.addEventListener("click", () => {
  mealPagesShown += 1;
  haptic();
  // Redrawn from what is already in hand: opening a page is not a reason to
  // ask the server for the same list again.
  renderMeals(lastMeals);
});

function renderMealRow(meal) {
  const row = document.createElement("div");
  row.className = "meal-row";

  const info = document.createElement("div");
  info.className = "meal-info";

  const name = document.createElement("div");
  name.className = "meal-name";
  name.textContent = meal.name;
  const kindPill = document.createElement("span");
  kindPill.className = `meal-kind-pill meal-kind-pill--${meal.kind}`;
  kindPill.textContent = meal.kind === "recipe" ? "Recipe" : "Meal";
  name.appendChild(kindPill);

  const meta = document.createElement("div");
  meta.className = "meal-meta";
  const itemLabel = meal.items.length === 1 ? "1 item" : `${meal.items.length} items`;
  const kcalLabel =
    meal.kind === "recipe"
      ? meal.kcalPerServing !== null
        ? ` · ${meal.kcalPerServing} kcal per portion · makes ${meal.servings}`
        : ` · makes ${meal.servings}`
      : meal.totalKcal !== null
        ? ` · ${meal.totalKcal} kcal`
        : "";
  meta.textContent = itemLabel + kcalLabel;

  const itemsLine = document.createElement("div");
  itemsLine.className = "meal-items-line";
  itemsLine.textContent = meal.items.map((i) => i.label).join(", ");

  info.append(name, meta, itemsLine);

  const actions = document.createElement("div");
  // The same pill and icons as a food's row: it is the same list of the same
  // actions, and it was four words in four boxes.
  actions.className = "food-actions";
  const logBtn = document.createElement("button");
  logBtn.type = "button";
  logBtn.className = "food-log-btn";
  logBtn.innerHTML = `${ICONS.plus}<span>Today</span>`;
  logBtn.setAttribute("aria-label", `Add ${meal.name} to today`);
  logBtn.addEventListener("click", async () => {
    logBtn.disabled = true;
    try {
      const ids = await logSavedMeal(meal);
      if (ids) {
        haptic();
        flashSaved(logBtn);
        showToast(`${meal.name} logged`, { actionLabel: "Undo", onAction: () => undoEntries(ids) });
        await refreshCurrentView();
      }
    } catch {
      foodLibraryError.textContent = `Couldn't log ${meal.name} — please try again.`;
      foodLibraryError.hidden = false;
    } finally {
      logBtn.disabled = false;
    }
  });
  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "food-edit-btn";
  editBtn.innerHTML = ICONS.pencil;
  editBtn.title = "Edit";
  editBtn.setAttribute("aria-label", `Edit ${meal.name}`);
  editBtn.addEventListener("click", () => openMealEditor(meal));
  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "food-edit-btn";
  shareBtn.innerHTML = ICONS.share;
  shareBtn.title = "Share";
  shareBtn.setAttribute("aria-label", `Share ${meal.name}`);
  shareBtn.addEventListener("click", async () => {
    shareBtn.disabled = true;
    try {
      await shareSavedMeal(meal);
    } catch {
      showToast("Couldn't make that link — please try again.");
    } finally {
      shareBtn.disabled = false;
    }
  });
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "food-edit-btn";
  delBtn.innerHTML = ICONS.x;
  delBtn.title = "Delete";
  delBtn.setAttribute("aria-label", `Delete ${meal.name}`);
  delBtn.addEventListener("click", () => deleteMeal(meal));
  actions.append(editBtn, shareBtn, delBtn, logBtn);

  row.append(info, actions);
  return row;
}

async function deleteMeal(meal) {
  const ok = await appConfirm({
    title: `Delete “${meal.name}”?`,
    body: "Entries already logged from it stay in your diary.",
    confirmLabel: "Delete meal",
    danger: true,
  });
  if (!ok) return;
  try {
    const res = await fetch(`/api/meals/${meal.id}`, { method: "DELETE" });
    if (!res.ok) throw new Error();
    await loadMeals();
  } catch {
    mealEditorError.textContent = "Couldn't delete that meal.";
    mealEditorError.hidden = false;
  }
}

function setEditorKind(kind) {
  editorKind = kind;
  const isRecipe = kind === "recipe";
  mealKindRecipeBtn.classList.toggle("meal-kind-btn--active", isRecipe);
  mealKindTemplateBtn.classList.toggle("meal-kind-btn--active", !isRecipe);
  mealServingsRow.hidden = !isRecipe;
  mealKindNote.textContent = isRecipe
    ? "A recipe is cooked once and eaten over several portions — log just the portion you ate."
    : "A meal is eaten in one go and logs each item separately.";
}

function addMealItemRow(item = { label: "", kcal: null }) {
  const row = document.createElement("div");
  row.className = "meal-item-row";

  // The row shows a name and a calorie figure, but an item can carry macros —
  // from a scanned recipe, or from the meal as it was saved. They ride along
  // on the row so the submit below can send them back: rebuilding items from
  // the visible fields alone silently wiped the macros off every meal that
  // was ever edited.
  const carry = (value) => (value === null || value === undefined ? "" : String(value));
  row.dataset.protein = carry(item.proteinG);
  row.dataset.carbs = carry(item.carbsG);
  row.dataset.fat = carry(item.fatG);
  row.dataset.fibre = carry(item.fibreG);
  row.dataset.sugar = carry(item.sugarG);
  row.dataset.satfat = carry(item.satFatG);
  row.dataset.salt = carry(item.saltG);

  const label = document.createElement("input");
  label.type = "text";
  label.className = "meal-item-label";
  label.placeholder = "e.g. Porridge with banana";
  label.maxLength = 200;
  label.value = item.label;

  const kcal = document.createElement("input");
  kcal.type = "number";
  kcal.className = "meal-item-kcal";
  kcal.placeholder = "kcal";
  kcal.min = "0";
  kcal.value = item.kcal ?? "";

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "meal-item-remove";
  remove.innerHTML = ICONS.x;
  remove.setAttribute("aria-label", "Remove item");
  remove.addEventListener("click", () => {
    row.remove();
    // Always leave one row so the editor never looks broken.
    if (mealItemsEl.childElementCount === 0) addMealItemRow();
  });

  row.append(label, kcal, remove);
  mealItemsEl.appendChild(row);
  return label;
}

// ── Reading a recipe off a photo ────────────────────────────────────────────
//
// Typing a recipe in is the reason most people never save one: a dozen
// ingredients, each with a figure to look up. A photo of the page is the whole
// thing in one tap.
//
// What comes back opens the editor already filled in rather than saving
// anything — it is a draft to check, the same rule the diary applies to every
// other guess the app makes.
const mealScanPhoto = document.getElementById("meal-scan-photo");
const mealScanLabel = document.getElementById("meal-scan-label");
const mealScanStatus = document.getElementById("meal-scan-status");
const mealScanError = document.getElementById("meal-scan-error");

mealScanPhoto.addEventListener("change", async () => {
  const file = mealScanPhoto.files?.[0];
  if (!file) return;

  mealScanError.hidden = true;
  mealScanStatus.textContent = "Reading the recipe…";
  mealScanStatus.hidden = false;
  mealScanLabel.classList.add("is-busy");

  try {
    const body = new FormData();
    body.append("photo", file, file.name || "recipe.jpg");
    const res = await fetch("/api/meals/scan", { method: "POST", body });
    if (!res.ok) {
      const payload = await res.json().catch(() => ({}));
      throw new Error(typeof payload.error === "string" ? payload.error : "Couldn't read that photo.");
    }
    const draft = await res.json();

    // Opened as a recipe, because that is what a page of ingredients making
    // several portions is — the kind can still be changed in the editor.
    openMealEditor({
      name: draft.name,
      kind: "recipe",
      servings: draft.servings,
      items: draft.items,
    });
    haptic();
    showToast(`Read ${draft.items.length} ingredients — check them before saving`);
  } catch (error) {
    mealScanError.textContent = error.message;
    mealScanError.hidden = false;
  } finally {
    mealScanStatus.hidden = true;
    mealScanLabel.classList.remove("is-busy");
    // Cleared so picking the same photo twice fires the change event again.
    mealScanPhoto.value = "";
  }
});

function openMealEditor(meal = null) {
  editingMealId = meal?.id ?? null;
  mealEditor.hidden = false;
  mealEditorError.hidden = true;
  mealNameInput.value = meal?.name ?? "";
  mealServingsInput.value = meal?.servings ?? 4;
  setEditorKind(meal?.kind ?? "template");

  mealItemsEl.innerHTML = "";
  const items = meal?.items?.length ? meal.items : [{ label: "", kcal: null }];
  for (const item of items) addMealItemRow(item);

  mealSaveBtn.textContent = meal ? "Save changes" : "Save meal";
  mealNameInput.focus();
  mealEditor.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeMealEditor() {
  mealEditor.hidden = true;
  editingMealId = null;
  mealEditorError.hidden = true;
}

mealNewBtn.addEventListener("click", () => {
  if (mealEditor.hidden) openMealEditor();
  else closeMealEditor();
});
mealCancelBtn.addEventListener("click", closeMealEditor);
mealAddItemBtn.addEventListener("click", () => addMealItemRow().focus());
mealKindTemplateBtn.addEventListener("click", () => setEditorKind("template"));
mealKindRecipeBtn.addEventListener("click", () => setEditorKind("recipe"));

mealEditor.addEventListener("submit", async (event) => {
  event.preventDefault();
  mealEditorError.hidden = true;

  const name = mealNameInput.value.trim();
  if (!name) {
    mealEditorError.textContent = "Give the meal a name.";
    mealEditorError.hidden = false;
    return;
  }

  const items = [];
  for (const row of mealItemsEl.querySelectorAll(".meal-item-row")) {
    const label = row.querySelector(".meal-item-label").value.trim();
    if (!label) continue;
    const raw = row.querySelector(".meal-item-kcal").value.trim();
    const macro = (value) => (value === "" || value === undefined ? null : Number(value));
    items.push({
      label,
      kcal: raw === "" ? null : Math.round(Number(raw)),
      proteinG: macro(row.dataset.protein),
      carbsG: macro(row.dataset.carbs),
      fatG: macro(row.dataset.fat),
      fibreG: macro(row.dataset.fibre),
      sugarG: macro(row.dataset.sugar),
      satFatG: macro(row.dataset.satfat),
      saltG: macro(row.dataset.salt),
    });
  }
  if (items.length === 0) {
    mealEditorError.textContent = "Add at least one item.";
    mealEditorError.hidden = false;
    return;
  }
  if (items.some((i) => i.kcal !== null && (!Number.isFinite(i.kcal) || i.kcal < 0))) {
    mealEditorError.textContent = "Calories must be a positive number, or left blank.";
    mealEditorError.hidden = false;
    return;
  }

  const servings = editorKind === "recipe" ? Number(mealServingsInput.value) : 1;
  if (editorKind === "recipe" && (!Number.isFinite(servings) || servings <= 0)) {
    mealEditorError.textContent = "A recipe has to make at least one portion.";
    mealEditorError.hidden = false;
    return;
  }

  const payload = { name, kind: editorKind, servings, items };
  mealSaveBtn.disabled = true;
  try {
    const res = await fetch(editingMealId ? `/api/meals/${editingMealId}` : "/api/meals", {
      method: editingMealId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that meal.");
    }
    closeMealEditor();
    await loadMeals();
  } catch (error) {
    mealEditorError.textContent = error.message;
    mealEditorError.hidden = false;
  } finally {
    mealSaveBtn.disabled = false;
  }
});

// ── Food search ─────────────────────────────────────────────────────────────
// Goes through this app's own server rather than straight to one database, so
// one search covers the user's own diary, packaged groceries, restaurant and
// pub menus, and plain ingredients at once — and so the results can be sorted
// by something better than the order they happened to come back in. See
// src/foodSearch.ts for what each source covers and why.
const foodSearchBtn = document.getElementById("food-search-btn");
const foodSearchCard = document.getElementById("food-search-card");
const foodSearchClose = document.getElementById("food-search-close");
const foodSearchQuery = document.getElementById("food-search-query");
const foodSearchStatus = document.getElementById("food-search-status");
const foodSearchResults = document.getElementById("food-search-results");
const foodSearchEstimate = document.getElementById("food-search-estimate");

const foodSearchModes = document.getElementById("food-search-modes");
const foodModeAll = document.getElementById("food-mode-all");
const foodModeMenu = document.getElementById("food-mode-menu");
const foodMenuBack = document.getElementById("food-menu-back");
const foodMenuChains = document.getElementById("food-menu-chains");

let dbSearchTimer = null;
// Bumped on every keystroke so a slow earlier response can't overwrite the
// results for what's actually in the box now.
let foodSearchSeq = 0;
let foodSearchLastQuery = "";

// ── Eating out ──────────────────────────────────────────────────────────────
//
// Restaurant meals are the acknowledged black hole of calorie tracking, and
// free-texting "half a chicken and chips" at an estimator is a worse answer
// than the chain's own published figures. Those figures have been reachable
// all along — Nutritionix returns restaurant rows, the parser already marks
// them kind "restaurant", and the search route already accepts a kind filter.
// Nothing ever offered a way in.
//
// The way in is brand first, because that is the order the question arrives
// in: you are in a Nando's, and then you decide what to have. Searching food
// first buries one chain's menu among five others'.

let foodSearchMode = "all";
/** The chain being read, or null while the list of chains is showing. */
let menuBrand = null;

/**
 * Whether a menu database is configured, remembered across opens.
 *
 * This used to be read only off a search response, which meant the "Eating
 * out" tab did not exist until you had already typed a query and got results
 * back — you had to do the thing the tab replaces before the tab appeared.
 * Unsurprisingly, nobody found it.
 *
 * null means not yet asked. The search route answers a query shorter than two
 * characters with the capability flags and an empty result list, so asking
 * costs one cheap request that hits no food database at all.
 */
let menusAvailable = null;

async function ensureFoodCapabilities() {
  if (menusAvailable !== null) return;
  try {
    const res = await fetch("/api/food-search?q=", { headers: { Accept: "application/json" } });
    const data = await res.json();
    menusAvailable = Boolean(data?.sources?.menus);
  } catch {
    // Offline, most likely. Left as null so the next open asks again rather
    // than the tab staying gone for the rest of the session.
    return;
  }
  foodSearchModes.hidden = !menusAvailable;
}

/**
 * Somewhere to start. These are prefilled searches, not data — tapping one
 * types its name into the box — because an empty search field under a tab
 * called "Eating out" is a dead end, and nobody's first instinct is to guess
 * which chains a database happens to carry.
 */
const MENU_SUGGESTIONS = [
  "Nando's",
  "Greggs",
  "McDonald's",
  "Pret",
  "Subway",
  "Costa",
  "Wagamama",
  "Domino's",
  "KFC",
  "Pizza Express",
];

function setFoodSearchMode(mode) {
  foodSearchMode = mode;
  menuBrand = null;
  foodModeAll.classList.toggle("meal-kind-btn--active", mode === "all");
  foodModeMenu.classList.toggle("meal-kind-btn--active", mode === "menu");
  foodSearchQuery.placeholder = mode === "menu"
    ? "Which place? e.g. Nando's, Greggs"
    : "e.g. hobnobs, chicken breast, big mac…";
  foodMenuBack.hidden = true;
  foodSearchResults.innerHTML = "";
  foodSearchEstimate.hidden = true;
  foodSearchStatus.hidden = true;
  renderMenuSuggestions();

  const q = foodSearchQuery.value.trim();
  if (q.length >= 2) runFoodSearch(q);
}

function renderMenuSuggestions() {
  // Only worth showing while there is nothing else on screen — once results
  // are up, a row of other places to look is in the way.
  const show = foodSearchMode === "menu" && foodSearchQuery.value.trim().length < 2;
  foodMenuChains.hidden = !show;
  if (!show) return;

  foodMenuChains.innerHTML = "";
  for (const name of MENU_SUGGESTIONS) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "food-menu-chain";
    chip.textContent = name;
    chip.addEventListener("click", () => {
      foodSearchQuery.value = name;
      renderMenuSuggestions();
      runFoodSearch(name);
    });
    foodMenuChains.appendChild(chip);
  }
}

foodModeAll.addEventListener("click", () => setFoodSearchMode("all"));
foodModeMenu.addEventListener("click", () => setFoodSearchMode("menu"));

foodMenuBack.addEventListener("click", () => {
  menuBrand = null;
  foodMenuBack.hidden = true;
  // Re-rendered from what is already in hand rather than re-fetched: stepping
  // back out of a menu should not cost another round trip to three databases.
  renderFoodResults(lastMenuResults, foodSearchLastQuery);
});

/** Kept so the back button can redraw the chain list without a re-fetch. */
let lastMenuResults = [];

/**
 * Groups menu rows by the chain they belong to.
 *
 * Ordered by how well the chain matched what was typed rather than by how many
 * items it has: someone who typed "nandos" wants Nando's first, not whichever
 * chain the database happens to carry most rows for.
 */
function groupByBrand(results, query) {
  const q = query.trim().toLowerCase();
  const byBrand = new Map();

  for (const result of results) {
    const brand = result.brand?.trim();
    // A menu item with no restaurant on it can't be filed under one; it drops
    // through to the flat list below rather than inventing a chain for it.
    if (!brand) continue;
    const group = byBrand.get(brand) ?? { brand, items: [] };
    group.items.push(result);
    byBrand.set(brand, group);
  }

  return [...byBrand.values()].sort((a, b) => {
    const aMatch = a.brand.toLowerCase().includes(q) ? 1 : 0;
    const bMatch = b.brand.toLowerCase().includes(q) ? 1 : 0;
    if (aMatch !== bMatch) return bMatch - aMatch;
    return b.items.length - a.items.length;
  });
}

function foodBrandRow(group) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "food-brand-row";

  const info = document.createElement("span");
  const name = document.createElement("span");
  name.className = "food-brand-name";
  name.textContent = group.brand;
  const meta = document.createElement("span");
  meta.className = "food-brand-meta";
  const cheapest = group.items
    .map((item) => item.portion?.kcal ?? item.per100g?.kcal ?? null)
    .filter((kcal) => kcal !== null);
  meta.textContent = cheapest.length > 0
    ? `${group.items.length} ${group.items.length === 1 ? "item" : "items"} · from ${Math.round(Math.min(...cheapest))} kcal`
    : `${group.items.length} ${group.items.length === 1 ? "item" : "items"}`;
  info.append(name, meta);

  const chevron = document.createElement("span");
  chevron.className = "food-brand-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "›";

  row.append(info, chevron);
  row.addEventListener("click", () => {
    menuBrand = group.brand;
    foodMenuBack.hidden = false;
    foodMenuBack.textContent = `‹ All places`;
    haptic();
    renderFoodResults(lastMenuResults, foodSearchLastQuery);
  });
  return row;
}

/**
 * Opens the search card on a query and runs it.
 *
 * The card is a fixed panel over the screen while it is open (see the CSS), so
 * nothing here has to scroll it anywhere: it covers the phone and floats as a
 * dialog on anything wider. focus() still gets preventScroll so that taking
 * the caret can't shift the page behind it.
 */
function openSearchFor(query) {
  foodSearchCard.hidden = false;
  foodSearchQuery.value = query;
  foodSearchResults.innerHTML = "";
  foodSearchStatus.hidden = true;
  foodSearchEstimate.hidden = true;
  foodMenuBack.hidden = true;
  menuBrand = null;
  renderMenuSuggestions();
  // Before anything is typed, so "Eating out" is on screen at the moment
  // somebody is deciding how to log the meal they just ate.
  if (menusAvailable !== null) foodSearchModes.hidden = !menusAvailable;
  ensureFoodCapabilities();
  // The class is what the CSS keys the backdrop off; the panel itself goes
  // fixed as soon as it stops being hidden.
  document.body.classList.add("search-open");
  foodSearchResults.scrollTop = 0;
  foodSearchQuery.focus({ preventScroll: true });
  if (query) runFoodSearch(query);
}

function closeFoodSearch() {
  foodSearchCard.hidden = true;
  document.body.classList.remove("search-open");
}

foodSearchBtn.addEventListener("click", () => {
  if (foodSearchCard.hidden) openSearchFor(textInput.value.trim());
  else closeFoodSearch();
});

foodSearchClose.addEventListener("click", closeFoodSearch);

// A panel covering the screen needs a way out that isn't hunting for a button.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !foodSearchCard.hidden) {
    closeFoodSearch();
    textInput.focus();
  }
});

// On a wide screen the panel floats over a dimmed page, and the dimming is a
// body::before — so a click that lands on the backdrop reports body as its
// target. Tapping outside a dialog to dismiss it is what everyone expects.
document.addEventListener("click", (e) => {
  if (e.target === document.body && !foodSearchCard.hidden) closeFoodSearch();
});

foodSearchQuery.addEventListener("input", () => {
  clearTimeout(dbSearchTimer);
  const q = foodSearchQuery.value.trim();
  if (q.length < 2) {
    foodSearchResults.innerHTML = "";
    foodSearchStatus.hidden = true;
    foodSearchEstimate.hidden = true;
    foodMenuBack.hidden = true;
    menuBrand = null;
    renderMenuSuggestions();
    return;
  }
  foodMenuChains.hidden = true;
  // Several databases are being asked at once behind this, so it waits for a
  // pause in typing rather than firing per keystroke.
  dbSearchTimer = setTimeout(() => runFoodSearch(q), 350);
});

async function runFoodSearch(query) {
  const seq = ++foodSearchSeq;
  foodSearchLastQuery = query;
  // A new search is a new question, so it starts back at the list of places
  // rather than inside whichever chain was last open.
  menuBrand = null;
  foodMenuBack.hidden = true;
  foodSearchStatus.textContent = "Searching…";
  foodSearchStatus.hidden = false;
  try {
    // Restaurant rows only, and more of them: a chain's menu is longer than a
    // page of search results, and the route caps what it will hand over.
    const params = new URLSearchParams({ q: query });
    if (foodSearchMode === "menu") {
      params.set("kind", "restaurant");
      params.set("limit", "80");
    }
    const res = await fetch(`/api/food-search?${params}`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (seq !== foodSearchSeq) return;
    // The provider layer says whether a menu database is configured at all.
    // Without one the tab would be a promise the server can't keep.
    if (data.sources) {
      menusAvailable = Boolean(data.sources.menus);
      foodSearchModes.hidden = !menusAvailable;
    }
    renderFoodResults(data.results, query);
  } catch {
    if (seq !== foodSearchSeq) return;
    foodSearchStatus.textContent = "Couldn't reach the food databases — describe it instead and it'll be estimated.";
    foodSearchStatus.hidden = false;
    foodSearchResults.innerHTML = "";
    showEstimateFallback(query);
  }
}

// Only the two labels that tell someone something they'd act on. "Packet" and
// "Ingredient" were the app describing its own plumbing — nobody searching for
// hobnobs needs to be told which database they came out of, and four filter
// chips above a list of five results was noise on top of that.
const FOOD_KIND_BADGES = {
  yours: { text: "Yours", cls: "food-badge--yours" },
  restaurant: { text: "Menu", cls: "food-badge--menu" },
};

function renderFoodResults(results, query) {
  foodSearchResults.innerHTML = "";
  foodMenuChains.hidden = true;

  if (results.length === 0) {
    foodSearchStatus.textContent = foodSearchMode === "menu"
      ? `No menus found for "${query}". Not every place publishes its figures — describe the meal instead and it'll be estimated.`
      : `Nothing found for "${query}".`;
    foodSearchStatus.hidden = false;
    showEstimateFallback(query);
    return;
  }
  foodSearchStatus.hidden = true;
  // Always offered, not only when the search comes up empty: a database can
  // have a "chicken salad" in it and still not have the one they made.
  showEstimateFallback(query);

  if (foodSearchMode === "menu") {
    lastMenuResults = results;
    renderMenuResults(results, query);
    return;
  }

  for (const result of results) {
    foodSearchResults.appendChild(foodResultRow(result));
  }
}

/** Either the list of chains, or the one chain that's open. */
function renderMenuResults(results, query) {
  if (menuBrand) {
    const items = results.filter((r) => r.brand?.trim() === menuBrand);
    foodMenuBack.hidden = false;
    foodMenuBack.textContent = "‹ All places";
    const heading = document.createElement("p");
    heading.className = "muted";
    heading.textContent = `${menuBrand} — ${items.length} ${items.length === 1 ? "item" : "items"}`;
    foodSearchResults.appendChild(heading);
    for (const item of items) foodSearchResults.appendChild(foodResultRow(item));
    return;
  }

  const groups = groupByBrand(results, query);
  for (const group of groups) foodSearchResults.appendChild(foodBrandRow(group));

  // Anything the database gave no restaurant for still gets shown, rather than
  // being dropped for not fitting the grouping.
  const unbranded = results.filter((r) => !r.brand?.trim());
  for (const result of unbranded) foodSearchResults.appendChild(foodResultRow(result));
}

function foodResultRow(result) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "food-search-result";

  const badge = FOOD_KIND_BADGES[result.kind];
  if (badge) {
    const chip = document.createElement("span");
    chip.className = `food-badge ${badge.cls}`;
    chip.textContent = badge.text;
    row.appendChild(chip);
  }

  const info = document.createElement("span");
  info.className = "food-search-result-info";

  const name = document.createElement("span");
  name.className = "food-search-result-name";
  name.textContent = result.name;
  info.appendChild(name);

  const meta = document.createElement("span");
  meta.className = "food-search-result-meta";
  // The brand is dropped inside an open menu: the heading above already says
  // whose it is, and repeating it on every row is the same word four times.
  const showBrand = menuBrand !== result.brand?.trim();
  meta.textContent = [showBrand ? result.brand : null, foodResultFigures(result)]
    .filter(Boolean)
    .join(" · ");
  info.appendChild(meta);

  row.appendChild(info);
  row.addEventListener("click", () => {
    closeFoodSearch();
    openFoodResult(result);
  });
  return row;
}

function foodResultFigures(result) {
  if (result.per100g) return `${Math.round(result.per100g.kcal)} kcal / 100g`;
  if (result.portion) return `${Math.round(result.portion.kcal)} kcal · ${result.portion.label}`;
  return "";
}

/**
 * Two shapes of answer, two sheets. Anything with per-100g figures gets the
 * packet sheet, where the serving size is in grams and the figures follow it.
 * A menu item or one of their own meals is a portion, not a weight — a pint
 * has no meaningful grams — so that goes to the ordinary confirm sheet, where
 * the quantity is how many of them.
 *
 * Both still have to be approved before anything is written. Nothing here
 * logs on a tap.
 */
function openFoodResult(result) {
  if (result.per100g) {
    openProductSheet({
      barcode: result.barcode,
      name: result.name,
      brand: result.brand,
      kcalPer100g: result.per100g.kcal,
      macrosPer100g: {
        protein: result.per100g.protein,
        carbs: result.per100g.carbs,
        fat: result.per100g.fat,
        fibre: result.per100g.fibre ?? null,
        sugar: result.per100g.sugar ?? null,
        satFat: result.per100g.satFat ?? null,
        salt: result.per100g.salt ?? null,
      },
      defaultServing: result.servingGrams,
    });
    return;
  }

  if (!result.portion) {
    showToast("No figures for that one — describe it instead and it'll be estimated.");
    return;
  }

  openConfirmSheet({
    items: [
      normaliseConfirmItem({
        label: [result.brand, result.name].filter(Boolean).join(" "),
        kcal: result.portion.kcal,
        protein: result.portion.protein,
        carbs: result.portion.carbs,
        fat: result.portion.fat,
        // The database's own word for one of them, so a row can read
        // "2 biscuits" rather than "x2".
        unitLabel: result.servingUnit ?? null,
        fibre: result.portion.fibre ?? null,
        sugar: result.portion.sugar ?? null,
        satFat: result.portion.satFat ?? null,
        salt: result.portion.salt ?? null,
      }),
    ],
    // Their own past entry is theirs; anything else came off a database.
    source: result.kind === "yours" ? "manual" : "database",
    date: loggingDate(),
    mealType: chosenMealTag(),
    sourceLabel: result.kind === "yours" ? "From your diary" : `Per ${result.portion.label}`,
    note: "Change the quantity if you had more than one.",
  });
}

// The estimator is the answer to "the database doesn't have it" — a home-made
// chilli was never going to be in one. Offered alongside the results rather
// than only when there are none.
function showEstimateFallback(query) {
  foodSearchEstimate.hidden = false;
  foodSearchEstimate.textContent = `Estimate "${query}" instead`;
  foodSearchEstimate.onclick = () => {
    closeFoodSearch();
    textInput.value = query;
    openLogSheet();
    // Estimates, rather than putting the words back in the box and leaving
    // the person to press log. Handing it back was the bug: log read the same
    // words as a lookup and reopened this panel, so the one button offering a
    // way out of search led straight back into it.
    form.requestSubmit();
  };
}

// ── Voice capture ───────────────────────────────────────────────────────────
// Web Speech dictation straight into the description box. Chrome/Edge/Safari
// only; the button stays hidden where the API doesn't exist rather than
// offering something that would do nothing.
const voiceBtn = document.getElementById("voice-btn");
const voiceBtnLabel = document.getElementById("voice-btn-label");
const SpeechRecognitionCtor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
/**
 * Whether this browser can dictate at all. The Ways to log setting asks: a
 * device with no speech recognition keeps the button hidden however the
 * setting reads, so turning it on can't produce a button that does nothing.
 */
const speechSupported = Boolean(SpeechRecognitionCtor);

let recognition = null;

if (SpeechRecognitionCtor) {
  // applyLogMethods has the final say once a profile is loaded; this is the
  // pre-profile state, matching the default (voice on).
  voiceBtn.hidden = false;
  voiceBtn.addEventListener("click", () => {
    if (recognition) {
      recognition.stop();
      return;
    }
    recognition = new SpeechRecognitionCtor();
    recognition.lang = navigator.language || "en-GB";
    recognition.interimResults = true;
    recognition.continuous = false;

    // Dictation appends rather than replaces, so speaking twice adds to what's
    // already there instead of wiping it.
    const base = textInput.value.trim();

    recognition.addEventListener("start", () => {
      voiceBtn.classList.add("capture-btn--listening");
      voiceBtnLabel.textContent = "Listening";
    });
    recognition.addEventListener("result", (event) => {
      let heard = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        heard += event.results[i][0].transcript;
      }
      textInput.value = base ? `${base} ${heard.trim()}` : heard.trim();
    });
    recognition.addEventListener("error", () => {
      formError.textContent = "Couldn't hear that — try again, or type it instead.";
      formError.hidden = false;
    });
    recognition.addEventListener("end", () => {
      voiceBtn.classList.remove("capture-btn--listening");
      voiceBtnLabel.textContent = "Speak";
      recognition = null;
    });

    recognition.start();
  });
}

// ── Launch parameters ───────────────────────────────────────────────────────
// Home-screen shortcuts (manifest "shortcuts") arrive as ?action=…, and text
// shared into the app from elsewhere (manifest "share_target") as ?text=… /
// ?title=…. Both are consumed once and stripped, so a refresh doesn't repeat
// them.
//
// A meal sent from another app with its figures already worked out arrives as
// ?log=<name>&kcal=… (the Ours couples app's "Log in QuickCals"). It opens the
// confirm sheet with them filled in, so it's one tap and no estimate. Such a
// link also carries ?text=, which is what a QuickCals from before this read,
// so an old tab still gets the words.

/** Reads a meal from ?log=…; null unless it has a name and a sensible kcal. */
function launchedMeal(params) {
  const label = (params.get("log") ?? "").trim().slice(0, 200);
  const kcal = Number(params.get("kcal"));
  if (!label || !Number.isFinite(kcal) || kcal < 0 || kcal > 20000) return null;
  const grams = (key, max = 1000) => {
    const raw = params.get(key);
    if (raw === null || raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 10) / 10 : null;
  };
  const qty = Number(params.get("qty"));
  const meal = params.get("meal");
  return {
    item: normaliseConfirmItem({
      label,
      kcal: Math.round(kcal),
      protein: grams("protein"),
      carbs: grams("carbs"),
      fat: grams("fat"),
      fibre: grams("fibre"),
      sugar: grams("sugar"),
      satFat: grams("satfat"),
      salt: grams("salt", 100),
      quantity: Number.isFinite(qty) && qty > 0 && qty <= 50 ? qty : 1,
      unitLabel: (params.get("unit") ?? "").trim().slice(0, 20) || null,
    }),
    from: (params.get("from") ?? "").trim().slice(0, 30),
    // Given: figures the recipe stated. Anything else was worked out, so it stays an estimate.
    given: params.get("src") === "given",
    meal: MEAL_TAG_SLOTS.includes(meal) ? meal : null,
  };
}

const LAUNCH_KEYS = ["action", "title", "text", "url", "log", "kcal", "protein", "carbs", "fat", "fibre", "sugar", "satfat", "salt", "qty", "unit", "meal", "from", "src"];

function handleLaunchParams() {
  const params = new URLSearchParams(window.location.search);
  const sent = launchedMeal(params);
  if (sent) {
    openConfirmSheet({
      items: [sent.item],
      rawInput: sent.item.label,
      source: sent.given ? "manual" : "ai",
      sourceLabel: sent.from ? `From ${sent.from}` : "Sent here",
      note: sent.given ? "Figures from the recipe" : "Worked out from the recipe",
      date: loggingDate(),
      // The meal they picked there, if this diary uses meal tags; otherwise the clock decides
      mealType: mealTagsOn() ? (sent.meal ?? chosenMealTag()) : undefined,
    });
    for (const key of LAUNCH_KEYS) params.delete(key);
    const rest = params.toString();
    window.history.replaceState({}, "", rest ? `${window.location.pathname}?${rest}` : window.location.pathname);
    return;
  }
  const action = params.get("action");
  const shared = [params.get("title"), params.get("text"), params.get("url")]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (!action && !shared) return;

  if (shared) textInput.value = shared;

  if (action === "scan") openScanner();
  else if (action === "weigh") {
    openLogSheet({ mode: "weight", focus: true });
  } else if (action === "log" || shared) {
    openLogSheet({ focus: true });
  }

  for (const key of ["action", "title", "text", "url"]) params.delete(key);
  const query = params.toString();
  window.history.replaceState({}, "", query ? `${window.location.pathname}?${query}` : window.location.pathname);
}

// ── Share card ──────────────────────────────────────────────────────────────
//
// An image of the week, drawn here rather than on the server: the phone
// already has the brand, the fonts and a retina screen, and generating a PNG
// server-side would mean an image pipeline in a food diary.
//
// Nothing identifying goes on it — no name, no username, no photographs. A
// card gets posted to other people, and what belongs on it is the week.

const shareWeekBtn = document.getElementById("share-week-btn");
const shareModal = document.getElementById("share-modal");
const shareCloseBtn = document.getElementById("share-close-btn");
const shareCanvas = document.getElementById("share-canvas");
const shareStatus = document.getElementById("share-status");
const shareSendBtn = document.getElementById("share-send-btn");
const shareSaveBtn = document.getElementById("share-save-btn");

// Portrait, and the aspect a phone gallery and every social app expect.
const SHARE_W = 1080;
const SHARE_H = 1350;
const PAD = 96;
const BLOCK_GAP = 70;
const TILE_GAP = 40;
// The app's own faces, so the image people post looks like the app they'll
// open. Bricolage for headings and figures, Plus Jakarta for the words.
const HEADING_STACK = '"Bricolage Grotesque", "Arial Narrow", sans-serif';
const BODY_STACK = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';

/**
 * Fetches the two faces the card is drawn in, and waits for them.
 *
 * document.fonts.ready only covers fonts something on the page has already
 * asked for, and a canvas that draws before its font has arrived falls back
 * silently — a bug that only shows in the exported image, after it's posted.
 * load() asks for the exact weights the card uses, so they are fetched even
 * if nothing on screen happens to be set in them yet.
 */
async function loadShareFonts() {
  if (!document.fonts?.load) return;
  await Promise.all([
    document.fonts.load(`700 72px ${HEADING_STACK}`),
    document.fonts.load(`500 32px ${BODY_STACK}`),
  ]).catch(() => {});
}

let shareBlob = null;

shareWeekBtn.addEventListener("click", openShareCard);
shareCloseBtn.addEventListener("click", closeShareCard);
shareModal.addEventListener("click", (event) => {
  if (event.target === shareModal) closeShareCard();
});

function closeShareCard() {
  setModalOpen(shareModal, false);
  shareBlob = null;
}

async function openShareCard() {
  setModalOpen(shareModal, true);
  shareStatus.hidden = false;
  shareStatus.textContent = "Building your card…";
  shareSendBtn.disabled = true;
  shareSaveBtn.disabled = true;

  try {
    const res = await fetch(`/api/stats/share-card?weeksAgo=${weeksAgo}`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    await loadShareFonts();
    drawShareCard(shareCanvas.getContext("2d"), data);
    shareBlob = await new Promise((resolve) => shareCanvas.toBlob(resolve, "image/png"));
    shareStatus.hidden = true;
    shareSendBtn.disabled = false;
    shareSaveBtn.disabled = false;
  } catch {
    shareStatus.textContent = "Couldn't build the card — check your connection and try again.";
    shareStatus.hidden = false;
  }
}

const SHARE_COLOURS = {
  ink: "#0f1417",
  pitchDeep: "#0b3a22",
  pitch: "#1f9d52",
  pitchLight: "#35c46f",
  amber: "#b06f05",
  paper: "#f7f7f5",
  faint: "rgba(255, 255, 255, 0.62)",
};

function drawShareCard(ctx, data) {
  ctx.clearRect(0, 0, SHARE_W, SHARE_H);

  // The pitch, top to bottom, with the goalmouth arc the app's icon uses.
  const sky = ctx.createLinearGradient(0, 0, 0, SHARE_H);
  sky.addColorStop(0, SHARE_COLOURS.pitchDeep);
  sky.addColorStop(1, "#072a18");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, SHARE_W, SHARE_H);

  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.07)";
  ctx.lineWidth = 6;
  for (let y = 220; y < SHARE_H; y += 150) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SHARE_W, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(SHARE_W / 2, SHARE_H + 60, 320, Math.PI, 2 * Math.PI);
  ctx.stroke();
  ctx.restore();

  // "MY WEEK", not "MATCH WEEK". This is the most public string in the app —
  // it is printed across an image people post into feeds — and it was the last
  // place the football-league heritage was still visible to anybody.
  heading(ctx, "MY WEEK", 64, PAD, 128, SHARE_COLOURS.pitchLight, 0.16);
  body(ctx, data.label, 36, PAD, 186, SHARE_COLOURS.faint);
  body(ctx, "Tracked with QuicKcals", 30, PAD, SHARE_H - PAD, SHARE_COLOURS.faint);

  // Laid out as blocks with their heights known up front, so the middle of the
  // card is centred between the header and the footer whether or not there is
  // a weight row. Flowing top-down instead left a card with no weigh-ins
  // looking like something had failed to load.
  const blocks = [
    { height: 250, draw: (y) => drawHero(ctx, data, y) },
    { height: 230, draw: (y) => drawTiles(ctx, data, y) },
  ];
  if (data.weightChangeKg !== null) {
    blocks.push({ height: 150, draw: (y) => drawWeight(ctx, data, y) });
  }

  const top = 240;
  const bottom = SHARE_H - 160;
  const total = blocks.reduce((sum, block) => sum + block.height, 0) + BLOCK_GAP * (blocks.length - 1);
  let y = top + Math.max(0, (bottom - top - total) / 2);
  for (const block of blocks) {
    block.draw(y);
    y += block.height + BLOCK_GAP;
  }
}

function drawHero(ctx, data, y) {
  heading(ctx, data.kcalTotal.toLocaleString(), 190, PAD, y + 160, "#ffffff", 0);
  body(ctx, "kcal logged this week", 40, PAD, y + 222, SHARE_COLOURS.faint);
}

function drawTiles(ctx, data, y) {
  const tiles = [
    { value: data.avgKcal.toLocaleString(), caption: "kcal a day" },
    { value: `${data.daysLogged}/${data.daysSoFar}`, caption: "days logged" },
  ];
  // Net beats exercise for the third tile: it is the whole week's in-vs-out,
  // and exercise on its own says nothing about the balance.
  if (data.netKcal !== null) {
    tiles.push({
      value: `${data.netKcal > 0 ? "+" : data.netKcal < 0 ? "−" : ""}${Math.abs(data.netKcal).toLocaleString()}`,
      caption: "kcal net",
      colour: data.netKcal < 0 ? SHARE_COLOURS.pitchLight : SHARE_COLOURS.amber,
    });
  } else if (data.exerciseKcal > 0) {
    tiles.push({ value: data.exerciseKcal.toLocaleString(), caption: "kcal exercise" });
  }

  const width = (SHARE_W - PAD * 2 - TILE_GAP * (tiles.length - 1)) / tiles.length;
  tiles.forEach((tile, index) => {
    const x = PAD + index * (width + TILE_GAP);
    roundedRect(ctx, x, y, width, 230, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    ctx.fill();
    heading(ctx, tile.value, 76, x + 32, y + 118, tile.colour ?? "#ffffff", 0);
    body(ctx, tile.caption, 30, x + 32, y + 168, SHARE_COLOURS.faint);
  });
}

/**
 * Only drawn when two weigh-ins in the week make it a change. One reading says
 * nothing about a direction, and a card is not the place to imply one.
 */
function drawWeight(ctx, data, y) {
  const down = data.weightChangeKg < 0;
  const figure = `${down ? "−" : "+"}${Math.abs(data.weightChangeKg).toFixed(1)} kg`;

  roundedRect(ctx, PAD, y, SHARE_W - PAD * 2, 150, 28);
  ctx.fillStyle = down ? "rgba(53, 196, 111, 0.16)" : "rgba(255, 255, 255, 0.07)";
  ctx.fill();

  const x = PAD + 32;
  heading(ctx, figure, 72, x, y + 96, down ? SHARE_COLOURS.pitchLight : "#ffffff", 0);
  // Measured with the heading's own font set, not whatever the canvas was last
  // left on — otherwise the caption lands somewhere arbitrary.
  body(ctx, "on the scale this week", 32, x + headingWidth(ctx, figure, 72) + 28, y + 92, SHARE_COLOURS.faint);
}

function headingWidth(ctx, textValue, size) {
  ctx.save();
  ctx.font = `700 ${size}px ${HEADING_STACK}`;
  const width = ctx.measureText(textValue).width;
  ctx.restore();
  return width;
}

function heading(ctx, textValue, size, x, baseline, colour, tracking) {
  ctx.save();
  ctx.font = `700 ${size}px ${HEADING_STACK}`;
  ctx.fillStyle = colour;
  ctx.textBaseline = "alphabetic";
  // Canvas has no letter-spacing everywhere yet, so tracked headings are drawn
  // a character at a time where it isn't supported.
  if (tracking && "letterSpacing" in ctx) {
    ctx.letterSpacing = `${Math.round(size * tracking)}px`;
    ctx.fillText(textValue, x, baseline);
  } else if (tracking) {
    let cursor = x;
    for (const char of textValue) {
      ctx.fillText(char, cursor, baseline);
      cursor += ctx.measureText(char).width + size * tracking;
    }
  } else {
    ctx.fillText(textValue, x, baseline);
  }
  ctx.restore();
}

function body(ctx, textValue, size, x, baseline, colour) {
  ctx.save();
  ctx.font = `500 ${size}px ${BODY_STACK}`;
  ctx.fillStyle = colour;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(textValue, x, baseline);
  ctx.restore();
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

shareSendBtn.addEventListener("click", async () => {
  if (!shareBlob) return;
  const file = new File([shareBlob], "my-week.png", { type: "image/png" });

  // The share sheet is the point on a phone — it puts the card straight into
  // whatever they were going to post it to. Where there isn't one (most
  // desktops), saving the file is the same outcome by a longer route.
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "My week" });
      return;
    } catch (error) {
      // A cancelled share sheet is a change of mind, not a failure.
      if (error?.name === "AbortError") return;
    }
  }
  saveShareImage();
});

shareSaveBtn.addEventListener("click", saveShareImage);

function saveShareImage() {
  if (!shareBlob) return;
  const url = URL.createObjectURL(shareBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "my-week.png";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Saved to your downloads.");
}

// ── Filling in missing macros ───────────────────────────────────────────────
// A one-off over the diary's history. Runs a batch at a time with the count
// going down in front of the user, rather than one long request that either
// finishes or doesn't: years of diary is a lot of estimating, and a progress
// number that moves is the difference between waiting and wondering.
const backfillStatusEl = document.getElementById("backfill-status");
const backfillRunBtn = document.getElementById("backfill-run");
let backfillRunning = false;

async function loadBackfillStatus() {
  if (!backfillStatusEl) return;
  try {
    const res = await fetch("/api/entries/macro-backfill");
    if (!res.ok) throw new Error();
    renderBackfillStatus(await res.json());
  } catch {
    backfillStatusEl.textContent = "Couldn't check just now.";
    backfillRunBtn.hidden = true;
  }
}

function renderBackfillStatus({ entries, foods }) {
  if (entries === 0) {
    backfillStatusEl.textContent = "Every entry has a macro breakdown.";
    backfillRunBtn.hidden = true;
    return;
  }
  backfillStatusEl.textContent =
    `${entries.toLocaleString()} ${entries === 1 ? "entry has" : "entries have"} calories but no macro breakdown, ` +
    `across ${foods.toLocaleString()} ${foods === 1 ? "food" : "different foods"}. ` +
    "Filling them in works each food out once and applies it to every entry of it, keeping the calories you already logged.";
  backfillRunBtn.hidden = false;
}

backfillRunBtn?.addEventListener("click", async () => {
  if (backfillRunning) return;
  backfillRunning = true;
  backfillRunBtn.disabled = true;

  let filled = 0;
  const couldNot = new Set();
  try {
    // Batch after batch until the server says there is nothing left it can
    // move. Foods the estimator can't answer for stay in the count for ever,
    // so "no progress" is the stopping condition, not "the count hit zero".
    for (;;) {
      const res = await fetch("/api/entries/macro-backfill", { method: "POST" });
      if (res.status === 429) {
        backfillStatusEl.textContent = `${filled.toLocaleString()} filled in so far — pausing for a minute, then carrying on.`;
        await new Promise((resolve) => setTimeout(resolve, 60_000));
        continue;
      }
      if (!res.ok) throw new Error();
      const result = await res.json();
      filled += result.updated;
      for (const label of result.failed) couldNot.add(label);
      backfillStatusEl.textContent =
        `${filled.toLocaleString()} filled in, ${result.entries.toLocaleString()} to go…`;
      if (result.done) break;
    }

    const note = couldNot.size > 0
      ? ` ${couldNot.size} ${couldNot.size === 1 ? "food" : "foods"} couldn't be worked out — you can add those by hand in the food library.`
      : "";
    showToast(`${filled.toLocaleString()} ${filled === 1 ? "entry" : "entries"} filled in.`);
    await loadBackfillStatus();
    if (note) backfillStatusEl.textContent += note;
    refreshCurrentView();
  } catch {
    backfillStatusEl.textContent = `Stopped after ${filled.toLocaleString()} — try again in a moment.`;
  }
  backfillRunning = false;
  backfillRunBtn.disabled = false;
});

// ── Settings sections ───────────────────────────────────────────────────────
// Settings was thirteen panels stacked into a page you scroll for a minute to
// find the one you wanted. They are the same thirteen panels, closed, under
// five headings — so the whole of Settings is one screen of headings, and
// opening one is a tap rather than a hunt.
function initSettingsSections() {
  for (const section of document.querySelectorAll("[data-settings-section]")) {
    const head = section.querySelector(".settings-section-head");
    const body = section.querySelector(".settings-section-body");
    const chevron = section.querySelector(".settings-section-chevron");
    if (!head || !body) continue;
    chevron.innerHTML = ICONS.chevronDown;

    head.addEventListener("click", () => {
      const open = body.hidden;
      body.hidden = !open;
      head.setAttribute("aria-expanded", String(open));
      section.classList.toggle("settings-section--open", open);
      if (open) haptic();
      // Fetched the first time somebody opens it, not on every app start:
      // most sessions never look at this, and the board is two requests.
      if (open && section.contains(roadmapBoard)) loadRoadmapBoard();
    });
  }
}


// ── What we build next ──────────────────────────────────────────────────────
//
// The same board the landing page carries, for people who already signed up.
// They are the ones worth hearing from most — somebody using the diary daily
// knows which missing connector actually bothers them — and they would never
// see it otherwise, because a signed-in visitor is served the app rather than
// the marketing page.
//
// Two differences from the landing page version. The items are fetched instead
// of being written into the HTML, because nothing crawls this shell and one
// list is better than two. And there is no email field: we have the account,
// so asking for an address would be asking for something we already hold.

const roadmapBoard = document.getElementById("roadmap-board");
const roadmapError = document.getElementById("roadmap-error");

/** Loaded once per session — the list doesn't change while somebody reads it. */
let roadmapLoaded = false;

const ROADMAP_GROUPS = [
  { key: "connect", label: "Things to connect" },
  { key: "feature", label: "Things to build" },
];

async function loadRoadmapBoard() {
  if (roadmapLoaded) return;
  try {
    // Their existing votes come from the server rather than this browser's
    // storage, so something voted for on a phone shows as voted on a laptop.
    const [itemsRes, mineRes] = await Promise.all([
      fetch("/api/roadmap"),
      fetch("/api/roadmap/mine"),
    ]);
    if (!itemsRes.ok || !mineRes.ok) throw new Error();
    const { items } = await itemsRes.json();
    const { voted } = await mineRes.json();
    renderRoadmapBoard(items ?? [], new Set(voted ?? []));
    roadmapLoaded = true;
  } catch {
    roadmapError.textContent = "Couldn't load that just now.";
    roadmapError.hidden = false;
  }
}

function renderRoadmapBoard(items, voted) {
  roadmapBoard.innerHTML = "";
  roadmapError.hidden = true;

  for (const group of ROADMAP_GROUPS) {
    const rows = items.filter((item) => item.group === group.key);
    if (!rows.length) continue;

    const heading = document.createElement("h4");
    heading.className = "roadmap-group";
    heading.textContent = group.label;
    roadmapBoard.appendChild(heading);

    for (const item of rows) {
      roadmapBoard.appendChild(roadmapRow(item, voted.has(item.id)));
    }
  }
}

function roadmapRow(item, alreadyVoted) {
  const row = document.createElement("div");
  row.className = "roadmap-item";
  row.dataset.roadmapId = item.id;

  const text = document.createElement("div");
  text.className = "roadmap-item-text";

  const title = document.createElement("span");
  title.className = "roadmap-item-title";
  // textContent throughout — the same care as everywhere else, even though
  // this particular list comes from our own code.
  title.textContent = item.title;

  const blurb = document.createElement("span");
  blurb.className = "roadmap-item-blurb";
  blurb.textContent = item.blurb;

  text.append(title, blurb);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "roadmap-vote";

  function markVoted() {
    row.classList.add("roadmap-item--voted");
    button.textContent = "Noted \u2713";
    button.disabled = true;
    button.setAttribute("aria-label", `${item.title}: noted`);
  }

  if (alreadyVoted) {
    markVoted();
  } else {
    button.textContent = "I'd use this";
    button.setAttribute("aria-label", `I'd use ${item.title}`);
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        // No browser key from in here. Signed in, the account is the identity
        // that matters, and sending a key that already voted anonymously would
        // have this bounce as a duplicate instead of being recorded as theirs.
        const res = await fetch("/api/roadmap/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId: item.id }),
        });
        if (!res.ok) throw new Error();
      } catch {
        // Said plainly rather than shown a tick for something never recorded.
        button.textContent = "Didn't save — tap again";
        button.disabled = false;
        return;
      }
      markVoted();
      haptic();
    });
  }

  row.append(text, button);
  return row;
}

// ── The estimate buffer ─────────────────────────────────────────────────────
//
// A guessed estimate gets a percentage added on top, because descriptions of
// food run low. It was 12% for everyone; how far anyone's own logging misses
// is a thing only they can know, so it is theirs to set — including varying it
// per item, which is closer to how the error actually behaves.
const bufferModeFixed = document.getElementById("buffer-mode-fixed");
const bufferModeRandom = document.getElementById("buffer-mode-random");
const bufferFixedRow = document.getElementById("buffer-fixed-row");
const bufferRandomRow = document.getElementById("buffer-random-row");
const bufferPct = document.getElementById("buffer-pct");
const bufferMinPct = document.getElementById("buffer-min-pct");
const bufferMaxPct = document.getElementById("buffer-max-pct");
const bufferNote = document.getElementById("buffer-note");
const bufferError = document.getElementById("buffer-error");

let bufferMode = "fixed";

function renderBufferSettings(user) {
  const buffer = user.kcalBuffer ?? { mode: "fixed", pct: 12, minPct: 0, maxPct: 15 };
  bufferMode = buffer.mode === "random" ? "random" : "fixed";
  bufferPct.value = String(buffer.pct);
  bufferMinPct.value = String(buffer.minPct);
  bufferMaxPct.value = String(buffer.maxPct);
  paintBufferMode();
}

function paintBufferMode() {
  bufferModeFixed.classList.toggle("units-btn--active", bufferMode === "fixed");
  bufferModeRandom.classList.toggle("units-btn--active", bufferMode === "random");
  bufferFixedRow.hidden = bufferMode !== "fixed";
  bufferRandomRow.hidden = bufferMode !== "random";

  // Worked as an example rather than described, because "12%" means nothing
  // until you see what it does to a number you recognise.
  const example = 500;
  if (bufferMode === "random") {
    const lo = Math.round(example * (1 + Number(bufferMinPct.value || 0) / 100));
    const hi = Math.round(example * (1 + Number(bufferMaxPct.value || 0) / 100));
    bufferNote.textContent = `A 500 kcal guess would be logged as somewhere between ${lo} and ${hi}.`;
  } else {
    const pct = Number(bufferPct.value || 0);
    bufferNote.textContent = pct === 0
      ? "A 500 kcal guess would be logged as 500 — the buffer is off."
      : `A 500 kcal guess would be logged as ${Math.round(example * (1 + pct / 100))}.`;
  }
}

async function saveBufferSettings() {
  bufferError.hidden = true;
  const patch = {
    kcalBufferMode: bufferMode,
    kcalBufferPct: clampBufferInput(bufferPct, 12),
    kcalBufferMinPct: clampBufferInput(bufferMinPct, 0),
    kcalBufferMaxPct: clampBufferInput(bufferMaxPct, 15),
  };
  try {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error();
    currentUser = await res.json();
    renderBufferSettings(currentUser);
  } catch {
    bufferError.textContent = "Couldn't save that — please try again.";
    bufferError.hidden = false;
  }
}

/** Keeps a typo out of the diary: blank, negative and 900 all become sane. */
function clampBufferInput(input, fallback) {
  const value = Number(input.value);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(50, Math.max(0, Math.round(value)));
}

for (const [btn, mode] of [[bufferModeFixed, "fixed"], [bufferModeRandom, "random"]]) {
  btn.addEventListener("click", () => {
    bufferMode = mode;
    paintBufferMode();
    haptic();
    saveBufferSettings();
  });
}

for (const input of [bufferPct, bufferMinPct, bufferMaxPct]) {
  // The worked example follows every keystroke; the save waits for blur, so
  // typing "15" isn't three saves.
  input.addEventListener("input", paintBufferMode);
  input.addEventListener("blur", saveBufferSettings);
}

// ── Ways to log ─────────────────────────────────────────────────────────────
//
// The log form grew a button at a time — a scanner, a search, a voice button,
// a plain number — and four across a phone is a row of choices where most
// people only ever use one. Mirrors src/logMethods.ts, which is the source of
// truth for the list and the defaults.

const LOG_METHODS = ["photo", "scan", "search", "speak", "number"];
const LOG_METHOD_NAMES = {
  photo: "Photo",
  scan: "Barcode",
  search: "Search",
  speak: "Voice",
  number: "Number",
};
const LOG_METHOD_NOTES = {
  photo: "Attach a picture of the meal, or estimate from one.",
  scan: "Read a packet's barcode and take its published figures.",
  search: "Look a food up in the databases, including restaurant menus.",
  speak: "Dictate instead of typing. Hidden anyway where the browser can't.",
  number: "Log a calorie figure you already know, with no estimate at all.",
};

const logMethodToggles = document.getElementById("log-method-toggles");
const logMethodInputs = {};
// The field, not one of the two labels inside it — hiding only the first left
// "Choose a photo" on screen for someone who had turned photo logging off.
const photoLabelEl = document.querySelector(".photo-field");

function enabledLogMethods() {
  const chosen = currentUser?.logMethods;
  return Array.isArray(chosen) ? chosen : ["photo", "scan", "search", "speak"];
}

/** Shows and hides the buttons on the log form to match the setting. */
function applyLogMethods() {
  const on = new Set(enabledLogMethods());
  if (photoLabelEl) {
    // Recorded as well as applied, because the plan gate reads it back —
    // whichever of the two runs last must not undo the other.
    if (on.has("photo")) delete photoLabelEl.dataset.methodOff;
    else photoLabelEl.dataset.methodOff = "1";
    photoLabelEl.hidden = !on.has("photo") || currentPlan?.plan?.photo === false;
  }
  scanBarcodeBtn.hidden = !on.has("scan");
  foodSearchBtn.hidden = !on.has("search");
  quickKcalBtn.hidden = !on.has("number");
  // Voice is the one the browser also gets a say in: a device with no speech
  // recognition keeps it hidden however the setting reads, so turning it on
  // can't produce a button that does nothing.
  voiceBtn.hidden = !on.has("speak") || !speechSupported;
  // A row with nothing in it would otherwise leave a gap above the log button.
  captureRowEl.hidden = !["scan", "search", "speak", "number"].some((m) => on.has(m));
  // Closing a panel whose button has just gone would otherwise strand it open.
  if (!on.has("search")) closeFoodSearch();
}

function renderLogMethodSettings(user) {
  const on = new Set(Array.isArray(user.logMethods) ? user.logMethods : ["photo", "scan", "search", "speak"]);
  logMethodToggles.innerHTML = "";

  for (const method of LOG_METHODS) {
    const wrap = document.createElement("label");
    wrap.className = "setting-toggle";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = on.has(method);
    input.addEventListener("change", () => {
      const chosen = LOG_METHODS.filter((m) => logMethodInputs[m].checked);
      haptic();
      saveMealTagSettings({ logMethods: chosen });
    });
    logMethodInputs[method] = input;

    const text = document.createElement("span");
    text.className = "setting-toggle-text";
    const label = document.createElement("span");
    label.className = "setting-toggle-label";
    label.textContent = LOG_METHOD_NAMES[method];
    const note = document.createElement("span");
    note.className = "setting-toggle-note";
    note.textContent = LOG_METHOD_NOTES[method];
    text.append(label, note);

    wrap.append(input, text);
    logMethodToggles.appendChild(wrap);
  }
}


// ── The diary display settings ──────────────────────────────────────────────
const settingShowTimes = document.getElementById("setting-show-times");
const settingTeams = document.getElementById("setting-teams");
const settingMealTags = document.getElementById("setting-meal-tags");
const mealTagNamesBox = document.getElementById("meal-tag-names");
const mealTagErrorEl = document.getElementById("meal-tag-error");
const mealNameInputs = {
  breakfast: document.getElementById("meal-name-breakfast"),
  lunch: document.getElementById("meal-name-lunch"),
  dinner: document.getElementById("meal-name-dinner"),
  snack: document.getElementById("meal-name-snack"),
};

function renderMealTagSettings(user) {
  settingMealTags.checked = Boolean(user.mealTagsEnabled);
  mealTagNamesBox.hidden = !user.mealTagsEnabled;
  for (const slot of MEAL_TAG_SLOTS) {
    // The placeholder already carries the default, so a slot nobody has
    // renamed shows an empty box rather than a word to delete first.
    const name = user.mealTagNames?.[slot] ?? "";
    mealNameInputs[slot].value = name === MEAL_TAG_FALLBACK[slot] ? "" : name;
  }
}

async function saveMealTagSettings(patch) {
  mealTagErrorEl.hidden = true;
  try {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) throw new Error();
    // The response is the resolved profile, so the names on the log form and
    // the ones in the boxes can't drift apart.
    currentUser = await res.json();
    renderMealTagSettings(currentUser);
    renderMealTagRow();
    renderLogMethodSettings(currentUser);
    applyLogMethods();
    refreshCurrentView();
  } catch {
    mealTagErrorEl.textContent = "Couldn't save that — please try again.";
    mealTagErrorEl.hidden = false;
  }
}

settingMealTags.addEventListener("change", () => {
  mealTagNamesBox.hidden = !settingMealTags.checked;
  haptic();
  saveMealTagSettings({ mealTagsEnabled: settingMealTags.checked });
});

for (const slot of MEAL_TAG_SLOTS) {
  // On blur rather than on every keystroke: one save per rename, not one per
  // letter typed.
  mealNameInputs[slot].addEventListener("blur", () => {
    const names = {};
    for (const key of MEAL_TAG_SLOTS) names[key] = mealNameInputs[key].value.trim();
    saveMealTagSettings({ mealTagNames: names });
  });
}

settingTeams.addEventListener("change", () => {
  haptic();
  saveMealTagSettings({ teamsEnabled: settingTeams.checked });
});

settingShowTimes.addEventListener("change", () => {
  applyShowTimes(settingShowTimes.checked);
  haptic();
});

// Applied before anything is drawn, so entry rows never flash their times on
// for someone who has turned them off.
applyShowTimes(showEntryTimes);
settingShowTimes.checked = showEntryTimes;

// ── Page layout ─────────────────────────────────────────────────────────────
//
// Which cards a screen shows, and in what order. Every movable card carries a
// data-module in the markup, so the list of them is driven by the page rather
// than by a second copy kept in step by hand.
//
// Stored as an order and a set of hidden cards, rather than as a list of the
// ones that are on. That distinction matters: a card added in a later version
// is in neither list, so it appears for everybody in its markup position —
// where "the ones that are on" would have silently left it off for anyone who
// had ever touched their layout.
//
// Turning a card off never deletes anything. It stops being on the screen and
// the data behind it is exactly where it was, which is worth saying in the UI
// because "hide" and "delete" are easy to confuse when it's your food diary.
const LAYOUT_SCREENS = [
  { key: "today", label: "Today" },
  { key: "week", label: "My Week" },
  // Stats is three tabs, and a card can only be moved within the tab it lives
  // in — so each tab is its own list rather than one list whose arrows would
  // do nothing across a boundary.
  { key: "stats-weight", label: "Stats · Weight" },
  { key: "stats-calories", label: "Stats · Calories" },
  { key: "stats-recovery", label: "Stats · Recovery" },
];

/** screen → [{ key, name }], in the order the markup declares them. */
let defaultLayout = new Map();
/** screen → { order: string[], hidden: string[] }, as the user arranged it. */
let layoutChoice = {};
/**
 * Where each card that is NOT movable belongs, relative to the ones that are.
 *
 * The offline banner, the fasting and target-review cards and the "you're
 * looking at an earlier day" note carry no data-module, because nobody should
 * be able to hide them. But they share a parent with cards that do, and
 * applying a layout rebuilds that parent's order by moving the modules to the
 * front one after another — which quietly pushed every one of these to the
 * bottom of the screen. The banner saying you are offline was under the
 * exercise list; so was the note that stands in for the log form on a past
 * day, a whole screen away from where the form had been.
 *
 * So each is pinned either to the start of its parent (if it came before any
 * module in the markup) or to the module that follows it, and put back there
 * after every arrangement. Anything after the last module stays at the end.
 */
let layoutAnchors = [];

/**
 * The order the markup declares, read once and kept.
 *
 * Applying a layout physically moves the cards, so after the first arrangement
 * the DOM is no longer the default — re-reading it would make "reset to the
 * default layout" mean "keep whatever order you last chose", which is what it
 * did until this was pinned.
 */
function readDefaultLayout() {
  if (defaultLayout.size > 0) return;
  const parents = new Set();
  for (const el of document.querySelectorAll("[data-module]")) {
    const [screen] = el.dataset.module.split(":");
    if (!defaultLayout.has(screen)) defaultLayout.set(screen, []);
    defaultLayout.get(screen).push({ key: el.dataset.module, name: el.dataset.moduleName ?? el.dataset.module });
    parents.add(el.parentElement);
  }
  for (const parent of parents) {
    let pending = [];
    let seenModule = false;
    for (const child of parent.children) {
      if (child.matches("[data-module]")) {
        for (const el of pending) layoutAnchors.push(seenModule ? { el, before: child } : { el, start: parent });
        pending = [];
        seenModule = true;
      } else {
        pending.push(child);
      }
    }
    for (const el of pending) layoutAnchors.push({ el, end: parent });
  }
}

function restoreLayoutAnchors() {
  // Pinned-to-the-start cards go in reverse so they keep their own order.
  for (const anchor of [...layoutAnchors].reverse()) {
    if (anchor.start) anchor.start.prepend(anchor.el);
  }
  for (const anchor of layoutAnchors) {
    if (anchor.before) anchor.before.before(anchor.el);
    else if (anchor.end) anchor.end.append(anchor.el);
  }
}

/** The saved order, with anything it doesn't mention kept in its markup place. */
function orderFor(screen, modules) {
  const saved = layoutChoice[screen]?.order ?? [];
  const keys = modules.map((m) => m.key);
  const known = new Set(saved.filter((key) => keys.includes(key)));
  return [...saved.filter((key) => keys.includes(key)), ...keys.filter((key) => !known.has(key))];
}

function hiddenFor(screen) {
  return new Set(layoutChoice[screen]?.hidden ?? []);
}

function applyLayout() {
  for (const [screen, modules] of defaultLayout) {
    const hidden = hiddenFor(screen);
    let previous = null;
    for (const key of orderFor(screen, modules)) {
      const el = document.querySelector(`[data-module="${key}"]`);
      if (!el) continue;
      el.classList.toggle("module--off", hidden.has(key));
      // Moved rather than re-created, so nothing inside loses its state.
      if (previous) previous.after(el);
      else el.parentElement.prepend(el);
      previous = el;
    }
  }
  restoreLayoutAnchors();
}

function loadLayout() {
  readDefaultLayout();
  layoutChoice = currentUser?.layout ?? {};
  applyLayout();
}

const layoutScreensEl = document.getElementById("layout-screens");
const layoutResetBtn = document.getElementById("layout-reset");

function renderLayoutEditor() {
  if (!layoutScreensEl) return;
  layoutScreensEl.innerHTML = "";
  readDefaultLayout();

  for (const screen of LAYOUT_SCREENS) {
    const modules = defaultLayout.get(screen.key) ?? [];
    if (modules.length === 0) continue;

    const group = document.createElement("div");
    group.className = "layout-screen";

    const heading = document.createElement("h3");
    heading.className = "layout-screen-title";
    heading.textContent = screen.label;
    group.appendChild(heading);

    const list = document.createElement("ul");
    list.className = "layout-list";
    const order = orderFor(screen.key, modules);
    const hidden = hiddenFor(screen.key);
    const byKey = new Map(modules.map((m) => [m.key, m]));

    order.forEach((key, index) => {
      const module = byKey.get(key);
      if (module) list.appendChild(layoutRow(screen.key, module, order, index, !hidden.has(key)));
    });

    group.appendChild(list);
    layoutScreensEl.appendChild(group);
  }
}

function layoutRow(screenKey, module, order, index, on) {
  const row = document.createElement("li");
  row.className = "layout-row";

  const toggle = document.createElement("label");
  toggle.className = "layout-toggle";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = on;
  checkbox.addEventListener("change", () => {
    const hidden = hiddenFor(screenKey);
    if (checkbox.checked) hidden.delete(module.key);
    else hidden.add(module.key);
    saveLayout(screenKey, order, [...hidden]);
  });

  const name = document.createElement("span");
  name.textContent = module.name;
  toggle.append(checkbox, name);
  row.appendChild(toggle);

  const moves = document.createElement("div");
  moves.className = "layout-moves";
  moves.append(
    moveButton("Move up", ICONS.chevronUp, index === 0, () => moveModule(screenKey, order, index, index - 1)),
    moveButton("Move down", ICONS.chevronDown, index === order.length - 1, () => moveModule(screenKey, order, index, index + 1)),
  );
  row.appendChild(moves);

  return row;
}

function moveButton(label, iconMarkup, disabled, run) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "layout-move";
  button.innerHTML = iconMarkup;
  button.setAttribute("aria-label", label);
  button.disabled = disabled;
  button.addEventListener("click", run);
  return button;
}

function moveModule(screenKey, order, from, to) {
  const next = [...order];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  saveLayout(screenKey, next, [...hiddenFor(screenKey)]);
}

async function saveLayout(screenKey, order, hidden) {
  layoutChoice = { ...layoutChoice, [screenKey]: { order, hidden } };
  applyLayout();
  renderLayoutEditor();
  haptic();
  await persistLayout(layoutChoice);
}

layoutResetBtn?.addEventListener("click", async () => {
  layoutChoice = {};
  applyLayout();
  renderLayoutEditor();
  await persistLayout(null);
  showToast("Back to the default layout.");
});

async function persistLayout(layout) {
  try {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ layout }),
    });
    if (!res.ok) throw new Error();
    if (currentUser) currentUser.layout = layout ?? {};
  } catch {
    showToast("Couldn't save that layout — please try again.");
  }
}

// ── Offline ─────────────────────────────────────────────────────────────────
// Logging happens in kitchens, gyms and pub gardens, which is exactly where
// signal isn't. Anything the user writes while offline goes into IndexedDB
// and is replayed when the connection comes back, so nothing typed is ever
// lost to a spinner.
//
// This lives in the page rather than the service worker on purpose:
// Background Sync is Chrome-only, and half the point is that it works on an
// iPhone.
const DB_NAME = "food-diary-offline";
const DB_VERSION = 2;
const QUEUE_STORE = "pending";
// Scanned products, kept so a shelf with no signal still scans and a repeat
// scan of the weekly shop is instant. Same database as the queue because it
// is the same problem: kitchens, gyms and the back of a supermarket are where
// the signal isn't.
const BARCODE_STORE = "barcodes";

let dbPromise = null;

function openQueueDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(QUEUE_STORE)) {
        db.createObjectStore(QUEUE_STORE, { keyPath: "id", autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(BARCODE_STORE)) {
        db.createObjectStore(BARCODE_STORE, { keyPath: "barcode" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

function queueTx(mode) {
  return openQueueDb().then((db) => db.transaction(QUEUE_STORE, mode).objectStore(QUEUE_STORE));
}

function barcodeTx(mode) {
  return openQueueDb().then((db) => db.transaction(BARCODE_STORE, mode).objectStore(BARCODE_STORE));
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function enqueue(item) {
  const store = await queueTx("readwrite");
  await requestToPromise(store.add({ ...item, queuedAt: Date.now() }));
  await refreshOfflineBanner();
}

async function queuedItems() {
  try {
    const store = await queueTx("readonly");
    return await requestToPromise(store.getAll());
  } catch {
    // A browser with IndexedDB blocked (private mode on some platforms) just
    // doesn't get the queue — better than the app refusing to start.
    return [];
  }
}

async function dequeue(id) {
  const store = await queueTx("readwrite");
  await requestToPromise(store.delete(id));
}

/** True when a fetch failed because the network is gone, rather than because
 *  the server said no — only the former is worth queuing. */
function isNetworkFailure(error) {
  return error instanceof TypeError || !navigator.onLine;
}

const offlineBanners = [
  { banner: document.getElementById("offline-banner"), text: document.getElementById("offline-banner-text") },
  { banner: document.getElementById("today-offline-banner"), text: document.getElementById("today-offline-text") },
];

async function refreshOfflineBanner() {
  const items = await queuedItems();
  const offline = !navigator.onLine;
  const waiting = items.length > 0;

  let message = "";
  if (waiting) {
    const noun = items.length === 1 ? "entry" : "entries";
    message = offline
      ? `Offline — ${items.length} ${noun} saved on this device, and will sync when you're back.`
      : `Syncing ${items.length} ${noun} saved while you were offline…`;
  } else if (offline) {
    message = "Offline — anything you log now is saved here and synced later.";
  }

  // Both Today and the week carry one, and you can be on either when the
  // connection drops — so the state goes to both rather than to whichever
  // happens to be in front.
  for (const { banner, text } of offlineBanners) {
    if (!banner || !text) continue;
    banner.hidden = !offline && !waiting;
    banner.classList.toggle("offline-banner--waiting", waiting);
    text.textContent = message;
  }
}

let flushing = false;

/** Replays everything queued, oldest first, stopping at the first item that
 *  fails for a network reason so the order is preserved. */
async function flushQueue() {
  if (flushing || !navigator.onLine) return;
  flushing = true;
  try {
    const items = (await queuedItems()).sort((a, b) => a.queuedAt - b.queuedAt);
    if (items.length === 0) return;
    await refreshOfflineBanner();

    let sent = 0;
    for (const item of items) {
      try {
        const ok = await replayQueued(item);
        // A request the server rejected outright (a 400 on malformed data)
        // will never succeed on a retry, so it's dropped rather than left to
        // block everything behind it forever.
        await dequeue(item.id);
        if (ok) sent += 1;
      } catch (error) {
        if (isNetworkFailure(error)) break;
        await dequeue(item.id);
      }
    }

    await refreshOfflineBanner();
    if (sent > 0) {
      await refreshCurrentView();
      if (!statsScreen.hidden) await loadWeighIns();
    }
  } finally {
    flushing = false;
  }
}

async function replayQueued(item) {
  if (item.kind === "weighIn") {
    const res = await fetch("/api/weigh-ins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item.payload),
    });
    return res.ok;
  }

  // Queued entries are the one thing that still goes through the old
  // estimate-and-save endpoint rather than preview-then-confirm: they flush
  // when the network returns, which may be minutes later with the app in a
  // pocket. There is nobody there to confirm a sheet, and holding food
  // hostage until someone reopens the app would be worse than saving an
  // estimate they can edit in the diary.
  // Entries carry an optional photo Blob, so they go back out as FormData.
  const body = new FormData();
  if (item.payload.text) body.append("text", item.payload.text);
  if (item.payload.photo) body.append("photo", item.payload.photo, item.payload.photoName || "photo.jpg");
  if (item.payload.lastWeek) body.append("lastWeek", "true");
  // The day and meal are the ones from when it was queued: a log made on
  // Tuesday that syncs on Thursday still belongs to Tuesday.
  if (item.payload.date) body.append("date", item.payload.date);
  if (item.payload.mealType !== undefined) body.append("mealType", item.payload.mealType ?? "");
  const res = await fetch("/api/entries", { method: "POST", body });
  return res.ok;
}

window.addEventListener("online", () => {
  refreshOfflineBanner();
  flushQueue();
  loadWater();
});
window.addEventListener("offline", refreshOfflineBanner);

// ── Service worker ──────────────────────────────────────────────────────────
// The worker caches a new deploy correctly, but that only changes what the
// NEXT page load gets. An app added to the home screen is resumed rather than
// reloaded, so without the code below it can sit on a months-old shell
// indefinitely — which is exactly what happened: three deploys shipped and the
// phone still showed the version from before the first of them.

let swUpdateHandled = false;

// Whether a worker was already in charge when this page loaded. On a first
// ever visit there isn't one, and the worker that installs then claims the
// page — which fires controllerchange for a version that is already the one
// running. Reloading on that would bounce every new user for nothing.
const hadServiceWorker = "serviceWorker" in navigator && Boolean(navigator.serviceWorker.controller);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then(watchForUpdates)
      .catch((error) => {
        // Not fatal: without a worker the app simply needs a connection.
        console.warn("Service worker registration failed:", error);
      });
  });

  // A new worker taking over means the cache now holds a newer build than the
  // page currently running.
  navigator.serviceWorker.addEventListener("controllerchange", onNewVersionReady);
}

function watchForUpdates(registration) {
  // Resuming the app is the moment worth checking on: a home-screen app may go
  // days between cold starts, and nothing else would ask. Throttled so
  // flicking in and out doesn't hammer it.
  let lastCheck = 0;
  const check = () => {
    if (document.hidden) return;
    if (Date.now() - lastCheck < 60_000) return;
    lastCheck = Date.now();
    registration.update().catch(() => {});
  };
  document.addEventListener("visibilitychange", check);
  window.addEventListener("focus", check);

  // Already waiting when the page loaded — an update that arrived and had
  // nowhere to announce itself.
  if (registration.waiting && navigator.serviceWorker.controller) onNewVersionReady();
}

function onNewVersionReady() {
  if (!hadServiceWorker || swUpdateHandled) return;
  swUpdateHandled = true;

  // Reloading under someone's fingers would throw away what they were typing,
  // so anything in progress gets asked rather than interrupted.
  const busy =
    (typeof confirmSheet !== "undefined" && confirmSheet && !confirmSheet.hidden)
    || (typeof textInput !== "undefined" && textInput && textInput.value.trim() !== "")
    || document.activeElement?.tagName === "INPUT"
    || document.activeElement?.tagName === "TEXTAREA";

  if (!busy) {
    window.location.reload();
    return;
  }

  showToast("A new version is ready", {
    actionLabel: "Reload",
    onAction: () => window.location.reload(),
    duration: 30_000,
  });
}

// ── Reminders (web push) ────────────────────────────────────────────────────
const pushControls = document.getElementById("push-controls");
const pushUnsupported = document.getElementById("push-unsupported");
const pushStatusEl = document.getElementById("push-status");
const pushEnableBtn = document.getElementById("push-enable-btn");
const pushTestBtn = document.getElementById("push-test-btn");
const pushErrorEl = document.getElementById("push-error");
const settingsReminderHour = document.getElementById("settings-reminder-hour");
const settingsEatingWindow = document.getElementById("settings-eating-window");

const pushSupported =
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

// Populated once; the hour a reminder fires is whole-hour by design, matching
// the scheduler's hourly tick.
for (let hour = 0; hour < 24; hour++) {
  const option = document.createElement("option");
  option.value = String(hour);
  option.textContent = `${String(hour).padStart(2, "0")}:00`;
  settingsReminderHour.appendChild(option);
}

// ── Per-meal nudges ────────────────────────────────────────────────────────
//
// Four independent hours, one per slot. Built rather than declared because
// the slots are renameable, so the labels come from the user's own names.

const mealReminderRows = document.getElementById("meal-reminder-rows");
const mealReminderSelects = {};

function buildMealReminderRows() {
  mealReminderRows.innerHTML = "";
  for (const slot of MEAL_TAG_SLOTS) {
    const row = document.createElement("div");
    row.className = "macro-target-row";

    const label = document.createElement("label");
    label.className = "macro-target-name";
    label.htmlFor = `meal-reminder-${slot}`;
    label.textContent = mealTagName(slot);

    const select = document.createElement("select");
    select.id = `meal-reminder-${slot}`;
    select.setAttribute("aria-label", `Nudge me about ${mealTagName(slot).toLowerCase()} at`);
    const never = document.createElement("option");
    never.value = "";
    never.textContent = "Never";
    select.appendChild(never);
    for (let hour = 0; hour < 24; hour++) {
      const option = document.createElement("option");
      option.value = String(hour);
      option.textContent = `${String(hour).padStart(2, "0")}:00`;
      select.appendChild(option);
    }
    mealReminderSelects[slot] = select;

    // The third grid column is a value box elsewhere on this row shape; here
    // the select is the value, so the cell is left empty rather than filled
    // with something to keep it company.
    row.append(label, select, document.createElement("span"));
    mealReminderRows.appendChild(row);
  }
}

function populateMealReminders(user) {
  buildMealReminderRows();
  const hours = user.mealReminders ?? {};
  for (const slot of MEAL_TAG_SLOTS) {
    const value = hours[slot];
    mealReminderSelects[slot].value = value === null || value === undefined ? "" : String(value);
  }
}

function mealRemindersPayload() {
  const out = {};
  for (const slot of MEAL_TAG_SLOTS) {
    const raw = mealReminderSelects[slot]?.value ?? "";
    out[slot] = raw === "" ? null : Number(raw);
  }
  return out;
}

function showPushError(message) {
  pushErrorEl.textContent = message;
  pushErrorEl.hidden = false;
}

/** The VAPID public key arrives base64url; PushManager wants raw bytes. */
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

async function currentPushSubscription() {
  if (!pushSupported) return null;
  const registration = await navigator.serviceWorker.getRegistration();
  if (!registration) return null;
  return registration.pushManager.getSubscription();
}

async function refreshPushUi() {
  pushUnsupported.hidden = pushSupported;
  pushControls.hidden = !pushSupported;
  if (!pushSupported) return;

  pushErrorEl.hidden = true;
  const subscription = await currentPushSubscription();
  const subscribedHere = subscription !== null;

  pushEnableBtn.hidden = subscribedHere;
  pushTestBtn.hidden = !subscribedHere;

  if (Notification.permission === "denied") {
    pushStatusEl.textContent =
      "Notifications are blocked for this site — you'll need to allow them in your browser settings.";
    pushEnableBtn.hidden = true;
    return;
  }

  try {
    const res = await fetch("/api/push/status");
    if (!res.ok) throw new Error();
    const { deviceCount } = await res.json();
    if (subscribedHere) {
      const others = deviceCount - 1;
      pushStatusEl.textContent =
        others > 0
          ? `On for this device, and ${others} other${others === 1 ? "" : "s"}.`
          : "On for this device.";
    } else {
      pushStatusEl.textContent =
        deviceCount > 0
          ? `Not on for this device (on for ${deviceCount} other${deviceCount === 1 ? "" : "s"}).`
          : "Not on yet.";
    }
  } catch {
    pushStatusEl.textContent = subscribedHere ? "On for this device." : "Not on yet.";
  }
}

pushEnableBtn.addEventListener("click", async () => {
  pushErrorEl.hidden = true;
  pushEnableBtn.disabled = true;
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      showPushError("Notifications need permission — nothing was changed.");
      return;
    }

    const registration = await navigator.serviceWorker.ready;
    const keyRes = await fetch("/api/push/public-key");
    if (!keyRes.ok) throw new Error("Couldn't fetch the notification key.");
    const { publicKey } = await keyRes.json();

    const subscription = await registration.pushManager.subscribe({
      // Web push requires this to be true: every message must be shown to the
      // user, no silent background pings.
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicKey),
    });

    const res = await fetch("/api/push/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subscription.toJSON()),
    });
    if (!res.ok) throw new Error("Couldn't register this device.");

    await refreshPushUi();
  } catch (error) {
    showPushError(error.message || "Couldn't turn notifications on.");
  } finally {
    pushEnableBtn.disabled = false;
  }
});

pushTestBtn.addEventListener("click", async () => {
  pushErrorEl.hidden = true;
  pushTestBtn.disabled = true;
  try {
    const res = await fetch("/api/push/test", { method: "POST" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't send a test.");
    }
    pushStatusEl.textContent = "Test sent — it should arrive in a moment.";
  } catch (error) {
    showPushError(error.message);
  } finally {
    pushTestBtn.disabled = false;
  }
});

// ── First-run wizard ────────────────────────────────────────────────────────
// Shown once, after the first sign-up. It only collects what materially
// changes the app's output: units (everything is displayed in them), the week
// boundary (the whole app is organised around it), and body stats (they feed
// the fallback burn estimate). Everything else waits until it's needed.
const ONBOARDED_KEY = "onboarded";
const onboardingScreen = document.getElementById("onboarding-screen");
const onboardingNext = document.getElementById("onboarding-next");
const onboardingSkip = document.getElementById("onboarding-skip");
const onboardingError = document.getElementById("onboarding-error");
const onboardingWeekday = document.getElementById("onboarding-weekday");
const onboardingWeight = document.getElementById("onboarding-weight");
const onboardingGoalWeight = document.getElementById("onboarding-goal-weight");
const onboardingHeight = document.getElementById("onboarding-height");
const onboardingAge = document.getElementById("onboarding-age");
const onboardingSex = document.getElementById("onboarding-sex");
const onboardingUnitsMetric = document.getElementById("onboarding-units-metric");
const onboardingUnitsImperial = document.getElementById("onboarding-units-imperial");
const onboardingWeightLabel = document.getElementById("onboarding-weight-label");
const onboardingGoalWeightLabel = document.getElementById("onboarding-goal-weight-label");

const ONBOARDING_LAST_STEP = 2;
let onboardingStep = 0;

function applyOnboardingUnits() {
  onboardingUnitsMetric.classList.toggle("meal-kind-btn--active", !useImperial);
  onboardingUnitsImperial.classList.toggle("meal-kind-btn--active", useImperial);
  onboardingWeightLabel.textContent = useImperial ? "Current weight (lbs)" : "Current weight (kg)";
  onboardingGoalWeightLabel.textContent = useImperial ? "Goal weight (lbs)" : "Goal weight (kg)";
  onboardingWeight.placeholder = useImperial ? "e.g. 210" : "e.g. 95";
  onboardingGoalWeight.placeholder = useImperial ? "e.g. 187" : "e.g. 85";
}

function setOnboardingUnits(imperial) {
  useImperial = imperial;
  localStorage.setItem("units", imperial ? "imperial" : "metric");
  applyUnitPreference();
  applyOnboardingUnits();
}

onboardingUnitsMetric.addEventListener("click", () => setOnboardingUnits(false));
onboardingUnitsImperial.addEventListener("click", () => setOnboardingUnits(true));

function showOnboardingStep(step) {
  onboardingStep = step;
  for (const section of onboardingScreen.querySelectorAll(".onboarding-step")) {
    section.hidden = Number(section.dataset.step) !== step;
  }
  for (const dot of onboardingScreen.querySelectorAll(".onboarding-dot")) {
    dot.classList.toggle("onboarding-dot--active", Number(dot.dataset.step) <= step);
  }
  const last = step === ONBOARDING_LAST_STEP;
  onboardingNext.textContent = !last ? "Next" : firstTarget ? "Use this and start" : "Start logging";
  document.getElementById("onboarding-own-target").hidden = !last || !firstTarget;
  onboardingSkip.hidden = step === ONBOARDING_LAST_STEP;
  onboardingBack.hidden = step === 0;
  window.scrollTo(0, 0);
}

const onboardingBack = document.getElementById("onboarding-back");
onboardingBack.addEventListener("click", () => {
  onboardingError.hidden = true;
  if (onboardingStep > 0) showOnboardingStep(onboardingStep - 1);
});

function openOnboarding() {
  showTabBar(false);
  authScreen.hidden = true;
  appShell.hidden = true;
  onboardingScreen.hidden = false;
  onboardingError.hidden = true;
  applyOnboardingUnits();
  showOnboardingStep(0);
}

function finishOnboarding() {
  localStorage.setItem(ONBOARDED_KEY, "1");
  onboardingScreen.hidden = true;
  navTo("today");
}

/** Sends only the fields the user actually filled in, so a skipped question
 *  stays unset rather than being written as a zero. */
async function saveOnboarding() {
  const lbsToKg = (v) => +(v / 2.20462).toFixed(2);
  const payload = { weekStartWeekday: Number(onboardingWeekday.value) };

  const weight = onboardingWeight.value ? Number(onboardingWeight.value) : null;
  if (weight) payload.weightKg = useImperial ? lbsToKg(weight) : weight;
  const goalWeight = onboardingGoalWeight.value ? Number(onboardingGoalWeight.value) : null;
  if (goalWeight) payload.goalWeightKg = useImperial ? lbsToKg(goalWeight) : goalWeight;
  const height = onboardingHeight.value ? Number(onboardingHeight.value) : null;
  if (height) payload.heightCm = height;
  const age = onboardingAge.value ? Number(onboardingAge.value) : null;
  if (age) payload.ageYears = age;
  if (onboardingSex.value) payload.sex = onboardingSex.value;
  // Asked with an answer already in it, so only worth keeping beside the
  // figures it is used with.
  if (weight && height && age) payload.activityLevel = document.getElementById("onboarding-activity").value;

  const res = await fetch("/api/auth/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Couldn't save that — you can set it in Settings instead.");
  populateSettings(await res.json());
  // The weight somebody starts with is the start of the line, and the only day
  // it can be recorded is this one.
  if (payload.weightKg) await saveWeighIn({ date: todayDateValue(), weightKg: payload.weightKg }).catch(() => {});
  await offerFirstTarget(payload);
}

// ── A first target ──────────────────────────────────────────────────────────
// Somebody who has just typed in their weight, height and goal was told they
// were set and then asked by the next screen to come up with a number. Half a
// kilo a week, never more than a quarter off what they burn, and no cut at all
// for anyone under 18 or aiming below a healthy weight.
const onboardingTarget = document.getElementById("onboarding-target");
const onboardingOwnTarget = document.getElementById("onboarding-own-target");
let firstTarget = null;

async function offerFirstTarget({ weightKg, goalWeightKg, heightCm, ageYears }) {
  firstTarget = null;
  try {
    const day = await (await fetch("/api/stats/today")).json();
    const burn = Math.round(day.kcal?.reference ?? 0);
    if (burn && day.kcal.referenceSource === "estimate" && weightKg && heightCm && ageYears) {
      const goalBmi = (goalWeightKg ?? weightKg) / (heightCm / 100) ** 2;
      const lose = goalWeightKg && goalWeightKg < weightKg && ageYears >= 18 && goalBmi >= 18.5;
      const kcal = lose ? Math.max(1200, burn * 0.75, burn - 550) : burn;
      firstTarget = { kcal: Math.round(kcal / 10) * 10, lose };
      document.getElementById("onboarding-target-why").textContent = lose
        ? `You burn about ${burn.toLocaleString()} a day. This is enough under that to lose weight steadily and still eat properly. It's a middle to aim for, not a limit to beat.`
        : `That's about what you burn in a day. You can change it whenever you like.`;
      document.getElementById("onboarding-target-kcal").textContent = firstTarget.kcal.toLocaleString();
    }
  } catch {
    // No figure to offer; Today asks instead, as it always has.
  }
  onboardingTarget.hidden = !firstTarget;
  document.getElementById("onboarding-set-title").textContent = firstTarget ? "Here's your target" : "You're set";
}

async function keepFirstTarget() {
  const res = await fetch("/api/auth/me", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dailyCalorieTarget: firstTarget.kcal, ...(firstTarget.lose ? { weeklyGoalKg: 0.5 } : {}) }),
  });
  if (!res.ok) throw new Error("Couldn't save that target. You can set it in Settings.");
  populateSettings(await res.json());
}
onboardingOwnTarget.addEventListener("click", () => {
  finishOnboarding();
  openSettingsSection(settingsCalorieTarget);
});

onboardingNext.addEventListener("click", async () => {
  onboardingError.hidden = true;

  // Everything collected is saved at the end of the stats step, so closing
  // the app on the last screen doesn't lose it.
  if (onboardingStep === 1) {
    onboardingNext.disabled = true;
    try {
      await saveOnboarding();
    } catch (error) {
      onboardingError.textContent = error.message;
      onboardingError.hidden = false;
      return;
    } finally {
      onboardingNext.disabled = false;
    }
  }

  if (onboardingStep === ONBOARDING_LAST_STEP) {
    if (firstTarget) {
      try {
        await keepFirstTarget();
      } catch (error) {
        onboardingError.textContent = error.message;
        onboardingError.hidden = false;
        firstTarget = null;
        return;
      }
    }
    finishOnboarding();
    await loadWeek();
    return;
  }
  showOnboardingStep(onboardingStep + 1);
});

onboardingSkip.addEventListener("click", () => {
  finishOnboarding();
  loadWeek();
});

// ── Weekly review ───────────────────────────────────────────────────────────
// The same four-section review the PDF carries, readable without downloading
// a file, plus the week's own shape and how it compares to the last one.
const reviewScreen = document.getElementById("review-screen");
const reviewBack = document.getElementById("review-back");
const openReviewBtn = document.getElementById("open-review-btn");
const reviewRange = document.getElementById("review-range");
const reviewTotal = document.getElementById("review-total");
const reviewAverage = document.getElementById("review-average");
const reviewDays = document.getElementById("review-days");
const reviewExercise = document.getElementById("review-exercise");
const reviewComparison = document.getElementById("review-comparison");
const reviewHighlightsCard = document.getElementById("review-highlights-card");
const reviewHighlights = document.getElementById("review-highlights");
const reviewInsightsCard = document.getElementById("review-insights-card");
const reviewInsights = document.getElementById("review-insights");
const reviewGenerateCard = document.getElementById("review-generate-card");
const reviewGenerateNote = document.getElementById("review-generate-note");
const reviewGenerateBtn = document.getElementById("review-generate-btn");
const reviewError = document.getElementById("review-error");
const reviewPdfLink = document.getElementById("review-pdf-link");

const INSIGHT_SECTIONS = [
  { key: "wentWell", title: "Went well", cls: "review-section--good" },
  { key: "couldImprove", title: "Could have gone better", cls: "review-section--warn" },
  { key: "noticed", title: "Things you might not have noticed", cls: "review-section--note" },
  { key: "easyWins", title: "Easy wins", cls: "review-section--win" },
];

function openReview() {
  appShell.hidden = true;
  reviewScreen.hidden = false;
  loadReview();
}

function closeReview() {
  reviewScreen.hidden = true;
  appShell.hidden = false;
}

openReviewBtn.addEventListener("click", openReview);
reviewBack.addEventListener("click", closeReview);

async function loadReview({ refresh = false } = {}) {
  reviewError.hidden = true;
  const query = `weeksAgo=${weeksAgo}${refresh ? "&refresh=1" : ""}`;
  reviewPdfLink.href = `/api/match-weeks/current/report.pdf?weeksAgo=${weeksAgo}`;

  try {
    const res = await fetch(`/api/match-weeks/current/review?${query}`);
    if (!res.ok) throw new Error("Couldn't load this week's review.");
    renderReview(await res.json());
  } catch (error) {
    reviewError.textContent = error.message;
    reviewError.hidden = false;
  }
}

function renderReview(data) {
  reviewRange.textContent = `${dateFmt.format(new Date(data.startsAt))} – ${dateFmt.format(
    new Date(new Date(data.endsAt).getTime() - 1000),
  )}`;

  reviewTotal.textContent = data.totalKcal.toLocaleString();
  reviewAverage.textContent = data.dailyAverage.toLocaleString();
  reviewDays.textContent = data.daysLogged;
  reviewExercise.textContent = data.exerciseTotalKcal.toLocaleString();

  renderReviewComparison(data.previousWeek, data.dailyAverage);
  renderReviewHighlights(data);
  renderReviewInsights(data);
}

function renderReviewComparison(previous, dailyAverage) {
  if (!previous || previous.dailyAverage === null || dailyAverage === 0) {
    reviewComparison.hidden = true;
    return;
  }
  const delta = dailyAverage - previous.dailyAverage;
  // Within 25 kcal/day is noise, not a change worth reporting as one.
  if (Math.abs(delta) < 25) {
    reviewComparison.textContent = `About the same daily average as last week (${previous.dailyAverage.toLocaleString()} kcal/day).`;
  } else {
    const direction = delta < 0 ? "below" : "above";
    reviewComparison.textContent = `${Math.abs(delta).toLocaleString()} kcal/day ${direction} last week's average of ${previous.dailyAverage.toLocaleString()}.`;
  }
  reviewComparison.hidden = false;
}

function renderReviewHighlights(data) {
  reviewHighlights.innerHTML = "";
  const rows = [];

  if (data.busiestDay) {
    const date = new Date(`${data.busiestDay.date}T12:00:00`);
    rows.push({
      label: "Heaviest day",
      value: `${dayFmt.format(date)} · ${data.busiestDay.kcal.toLocaleString()} kcal`,
    });
  }
  for (const food of data.topFoods ?? []) {
    rows.push({
      label: food.count === 1 ? "Logged once" : `Logged ${food.count}×`,
      value: food.totalKcal > 0 ? `${food.label} · ${food.totalKcal.toLocaleString()} kcal` : food.label,
    });
  }

  if (rows.length === 0) {
    reviewHighlightsCard.hidden = true;
    return;
  }
  for (const row of rows) {
    const el = document.createElement("div");
    el.className = "review-highlight";
    const label = document.createElement("span");
    label.className = "review-highlight-label";
    label.textContent = row.label;
    const value = document.createElement("span");
    value.className = "review-highlight-value";
    value.textContent = row.value;
    el.append(label, value);
    reviewHighlights.appendChild(el);
  }
  reviewHighlightsCard.hidden = false;
}

function renderReviewInsights(data) {
  reviewInsights.innerHTML = "";
  const insights = data.insights;
  const hasAny =
    insights && INSIGHT_SECTIONS.some(({ key }) => (insights[key] ?? []).length > 0);

  if (!hasAny) {
    reviewInsightsCard.hidden = true;
    reviewGenerateCard.hidden = false;
    reviewGenerateNote.textContent =
      data.daysLogged === 0
        ? "Log a few meals and there'll be something here to review."
        : "A written review of the week — what went well, what slipped, and what you probably didn't notice — read from what you actually logged.";
    reviewGenerateBtn.hidden = data.daysLogged === 0;
    reviewGenerateBtn.textContent = "Write my review";
    return;
  }

  for (const { key, title, cls } of INSIGHT_SECTIONS) {
    const points = insights[key] ?? [];
    if (points.length === 0) continue;

    const section = document.createElement("div");
    section.className = `review-section ${cls}`;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const list = document.createElement("ul");
    for (const point of points) {
      const li = document.createElement("li");
      li.textContent = point;
      list.appendChild(li);
    }
    section.append(heading, list);
    reviewInsights.appendChild(section);
  }
  reviewInsightsCard.hidden = false;

  // A finished week can't change, so there's nothing to refresh; one still
  // running can be re-read once more has been logged.
  reviewGenerateCard.hidden = data.weekIsOver;
  reviewGenerateNote.textContent = "Logged more since? Read the week again.";
  reviewGenerateBtn.textContent = "Refresh the review";
  reviewGenerateBtn.hidden = false;
}

reviewGenerateBtn.addEventListener("click", async () => {
  reviewGenerateBtn.disabled = true;
  const original = reviewGenerateBtn.textContent;
  reviewGenerateBtn.textContent = "Reading your week…";
  try {
    await loadReview({ refresh: true });
    // The endpoint answers 200 with insights: null when the model call
    // failed. Without this the button would just settle back and look like
    // nothing had been asked of it.
    if (reviewInsightsCard.hidden && reviewError.hidden) {
      reviewError.textContent = "Couldn't write the review just now — try again in a moment.";
      reviewError.hidden = false;
    }
  } finally {
    reviewGenerateBtn.disabled = false;
    if (reviewGenerateBtn.textContent === "Reading your week…") reviewGenerateBtn.textContent = original;
  }
});

// ── Theme ───────────────────────────────────────────────────────────────────
// Three states, not two: "system" follows the device, which is what most
// people actually want, and is the default.
const THEME_KEY = "theme";
const themeButtons = {
  system: document.getElementById("theme-system"),
  light: document.getElementById("theme-light"),
  dark: document.getElementById("theme-dark"),
};

// The two theme-color metas follow the device's setting by media query. An
// explicit choice in Settings has to pin both to the same colour, or a phone
// set to dark with the app set to light shows a dark status bar over a light
// header.
// The canvas in each theme — see the theme-color metas in index.html.
const THEME_COLOURS = { light: "#f6f4ef", dark: "#0c110e" };
const themeColourMetas = [...document.querySelectorAll('meta[name="theme-color"]')];

function applyTheme(theme) {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
  for (const meta of themeColourMetas) {
    const own = meta.media.includes("dark") ? THEME_COLOURS.dark : THEME_COLOURS.light;
    meta.content = theme === "system" ? own : THEME_COLOURS[theme];
  }
  for (const [name, button] of Object.entries(themeButtons)) {
    button.classList.toggle("meal-kind-btn--active", name === theme);
  }
}

function setTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
}

for (const [name, button] of Object.entries(themeButtons)) {
  button.addEventListener("click", () => setTheme(name));
}

applyTheme(localStorage.getItem(THEME_KEY) ?? "system");

// ── Haptics ─────────────────────────────────────────────────────────────────
// A short buzz to confirm something landed, on the handful of actions where
// the user is looking away from the screen. Android only in practice — iOS
// Safari has no Vibration API — and silently absent everywhere else.
/**
 * A figure that has just changed because of something the user did gives a
 * small pulse, so the eye finds what moved without having to compare it with
 * what was there before. Restarted rather than queued: two quick taps on
 * "+ Glass" should pulse twice, not once late. The CSS turns it off entirely
 * for anyone who has asked for less motion.
 */
function bumpValue(el) {
  if (!el) return;
  el.classList.remove("value-bump");
  // Reading layout here is what lets the same class restart the animation.
  void el.offsetWidth;
  el.classList.add("value-bump");
}

function prefersLessMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * A thumb that slides to the chosen option in a segmented control — the Stats
 * tabs, daily/weekly, the units switches.
 *
 * The chosen option used to light up in place, which says what is selected
 * but not that it just changed; the thumb travelling from one to the other is
 * the change. It is one element per control, positioned from the chosen
 * button's own box, so it fits whatever widths the labels give the buttons.
 * The code that picks an option still only toggles its class — a
 * MutationObserver notices, so none of the three controls' handlers had to
 * learn about this. A ResizeObserver covers the control appearing for the
 * first time (it measures zero while its screen is hidden) and the window
 * changing width.
 */
const SEGMENTED_CONTROLS = [
  [".stats-tabs", ".stats-tab-btn--active"],
  [".granularity-toggle", ".granularity-btn--active"],
  [".units-toggle", ".units-btn--active"],
];

function syncSegmentThumb(track, activeSelector) {
  const thumb = track.querySelector(":scope > .seg-thumb");
  const active = track.querySelector(activeSelector);
  if (!thumb || !active || track.offsetWidth === 0) return;
  thumb.style.width = `${active.offsetWidth}px`;
  thumb.style.height = `${active.offsetHeight}px`;
  thumb.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  thumb.hidden = false;
  // Placed without travelling the first time, so it doesn't fly in from the
  // left edge every time a screen opens.
  if (!track.classList.contains("seg-track--ready")) {
    requestAnimationFrame(() => track.classList.add("seg-track--ready"));
  }
}

function initSegmentedControls() {
  // Runs once, below; the controls are all in the static markup.
  for (const [trackSelector, activeSelector] of SEGMENTED_CONTROLS) {
    for (const track of document.querySelectorAll(trackSelector)) {
      if (track.querySelector(":scope > .seg-thumb")) continue;
      const thumb = document.createElement("span");
      thumb.className = "seg-thumb";
      thumb.setAttribute("aria-hidden", "true");
      thumb.hidden = true;
      track.prepend(thumb);
      track.classList.add("seg-track");
      const sync = () => syncSegmentThumb(track, activeSelector);
      if (typeof MutationObserver === "function") {
        new MutationObserver(sync).observe(track, { subtree: true, attributes: true, attributeFilter: ["class"] });
      }
      if (typeof ResizeObserver === "function") new ResizeObserver(sync).observe(track);
      sync();
    }
  }
}
initSegmentedControls();

/**
 * Stepping to the day or week before slides the new one in from the left, and
 * the one after from the right — the header's date and the figures and list
 * under it, which are the parts that change. It is the only cue that the
 * arrows went the way you meant: two weeks of similar-looking days otherwise
 * swap in place, and a mis-tap is indistinguishable from a tap.
 *
 * The class comes off again when the animation ends, because the Today cards
 * also have an entrance of their own for when the screen is opened, and a
 * leftover step class would stand in for it next time.
 */
function playStep(elements, dir) {
  if (!dir || prefersLessMotion()) return;
  for (const el of elements) {
    if (!el || el.hidden) continue;
    el.classList.remove("step-in--back", "step-in--forward");
    void el.offsetWidth;
    el.classList.add(`step-in--${dir}`);
    el.addEventListener("animationend", () => el.classList.remove(`step-in--${dir}`), { once: true });
  }
}

/**
 * A deleted row folds away before the list is rebuilt without it, so the rows
 * below close up over the gap rather than jumping. Resolves once the fold has
 * played; the caller rebuilds the list after, which is what actually removes
 * it (and puts it back, if the delete didn't go through).
 */
function collapseRows(rows) {
  const list = [...rows].filter((row) => row.isConnected);
  if (list.length === 0 || prefersLessMotion()) return Promise.resolve();
  for (const row of list) {
    row.style.height = `${row.offsetHeight}px`;
  }
  void document.body.offsetHeight;
  for (const row of list) row.classList.add("row--leaving");
  return new Promise((resolve) => setTimeout(resolve, 260));
}

function haptic(pattern = 12) {
  if (typeof navigator.vibrate !== "function") return;
  // Respect a system-level preference for less motion/feedback.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Some browsers throw if the page hasn't been interacted with yet.
  }
}

// ── Weight history from a phone's health app ────────────────────────────────
// No web API exists for HealthKit or Health Connect, so this reads the export
// file instead — see the note in src/healthImport.ts.
const healthFileInput = document.getElementById("health-file");
const healthStatus = document.getElementById("health-status");

healthFileInput.addEventListener("change", async () => {
  const file = healthFileInput.files?.[0];
  if (!file) return;

  healthStatus.hidden = false;
  healthStatus.classList.remove("error");
  // An Apple export is big enough that the upload alone takes a while, so it
  // says what it's doing rather than sitting silent.
  healthStatus.textContent =
    file.size > 20 * 1024 * 1024 ? "Uploading — a big export can take a minute…" : "Reading…";

  try {
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/data/import/health", { method: "POST", body });
    const result = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(typeof result.error === "string" ? result.error : "Couldn't read that file.");
    }

    const range =
      result.firstDate && result.lastDate && result.firstDate !== result.lastDate
        ? ` (${result.firstDate} to ${result.lastDate})`
        : "";
    const ignored = result.skipped > 0 ? ` ${result.skipped} row${result.skipped === 1 ? "" : "s"} skipped.` : "";
    healthStatus.textContent = `Imported ${result.imported} weigh-in${result.imported === 1 ? "" : "s"}${range}.${ignored}`;

    await loadWeighIns();
    await loadStatsSummary();
  } catch (error) {
    healthStatus.textContent = error.message;
    healthStatus.classList.add("error");
  } finally {
    healthFileInput.value = "";
  }
});

// ── Info buttons ────────────────────────────────────────────────────────────
// The screen carries a few figures that aren't self-explanatory — an adaptive
// TDEE, a weighted day count, a recovery score. Rather than crowd every card
// with a paragraph, each gets an (i) that explains it on demand, through the
// tooltip mechanism already used by the charts and tables.
const INFO_TEXT = {
  tdee:
    "What you actually burn per day, worked backwards from what you ate and how your weight " +
    "moved — not a height-and-age formula. Confidence reflects how many days you logged and " +
    "how long the window is.",
  averages:
    "Trailing averages. Calories in comes from your diary; calories out from your tracker, " +
    "averaged only over days it actually recorded. Today is left out, since it's still going.",
  "weekly-calories":
    "Your week runs Monday evening to Monday evening, so it touches 8 calendar days — the " +
    "first and last count as half each. That's why days logged can be 6.5 rather than a whole " +
    "number. Tap + to see the individual days.",
  "weekly-weight":
    "The change from the previous week's last weigh-in. A week you didn't weigh in during is " +
    "left out entirely rather than shown as no change. Tap + to see each day's reading.",
  "weekly-recovery":
    "WHOOP's recovery score is how ready your body is that day, from heart-rate variability " +
    "and resting heart rate. Sleep is time actually asleep, not time in bed. Tap + for the days.",
  recovery:
    "Recovery is WHOOP's 0–100% readiness score for today, from your overnight heart-rate " +
    "variability and resting heart rate. Green is rested, red means take it easy.",
};

for (const button of document.querySelectorAll(".info-btn")) {
  button.innerHTML = ICONS.info;
  const text = INFO_TEXT[button.dataset.info];
  if (!text) continue;
  button.dataset.tooltip = text;
  button.classList.add("has-tooltip");
}


// ── Body stats, once a tracker is doing the measuring ───────────────────────
// Height, age and activity exist only to feed the Mifflin-St Jeor fallback
// used on days with no tracker data. With WHOOP connected that's a rare
// backstop rather than the main event, so the fields fold away instead of
// sitting at the top of Settings implying they still drive the numbers.
const bodyStatsNote = document.getElementById("body-stats-note");
const estimateFields = document.getElementById("estimate-fields");
const estimateFieldsSummary = document.getElementById("estimate-fields-summary");
const estimateFieldsNote = document.getElementById("estimate-fields-note");

function applyTrackerAwareSettings(trackerConnected) {
  if (trackerConnected) {
    bodyStatsNote.textContent =
      "Your goal weight drives the projection on the Stats screen. With WHOOP connected, your " +
      "burn is measured rather than estimated, so the rest is only a fallback.";
    estimateFieldsSummary.textContent = "Burn estimate fallback";
    estimateFieldsNote.textContent =
      "Only used on days WHOOP has no data for. Everything else comes from the watch.";
    // Left closed: it's a backstop, not something to maintain.
    estimateFields.open = false;
  } else {
    bodyStatsNote.textContent =
      "Your goal weight drives the projection on the Stats screen. Height, age and activity " +
      "estimate what you burn until a tracker can measure it.";
    estimateFieldsSummary.textContent = "Burn estimate details";
    estimateFieldsNote.textContent =
      "Used to estimate what you burn each day. Connect WHOOP under Fitness tracker to measure it instead.";
    estimateFields.open = true;
  }
}


// ── Showing up ──────────────────────────────────────────────────────────────
// This was a run of days under target, which one birthday or one forgotten
// Tuesday put back to nought. Days turned up for can only be missed one at a
// time.
async function loadShowingUp() {
  try {
    const journey = await fetchJourney();
    streakCard.hidden = journey.daysLoggedEver === 0;
    streakCurrent.textContent = String(journey.daysLogged7);
    streakBest.textContent = String(journey.daysLogged28);
    streakNote.textContent = `${journey.daysLoggedEver.toLocaleString()} ${journey.daysLoggedEver === 1 ? "day" : "days"} logged in all.`;
  } catch {
    streakCard.hidden = true;
  }
}


// ── Photo lightbox ─────────────────────────────────────────────────────────
// Meal photos were stored but never rendered. A thumbnail in the row plus a
// full-size view is the whole feature — no gallery, no editing.
const photoModal = document.getElementById("photo-modal");
const photoModalImg = document.getElementById("photo-modal-img");
const photoModalCaption = document.getElementById("photo-modal-caption");
const photoModalClose = document.getElementById("photo-modal-close");

function openPhotoModal(url, caption) {
  photoModalImg.src = url;
  photoModalImg.alt = caption ?? "";
  photoModalCaption.textContent = caption ?? "";
  setModalOpen(photoModal, true);
  photoModalClose.focus();
}

function closePhotoModal() {
  setModalOpen(photoModal, false);
  // Dropped so a large photo isn't held in memory behind a hidden dialog.
  photoModalImg.src = "";
}

photoModalClose.addEventListener("click", closePhotoModal);
photoModal.addEventListener("click", (event) => {
  if (event.target === photoModal) closePhotoModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !photoModal.hidden) closePhotoModal();
});

// ── What a row says about a food ────────────────────────────────────────────
//
// Mirrors src/nutrients.ts. Every figure the diary can show goes through here,
// so the entry row, a collapsed meal's header, the confirm sheet, the meal
// editor and the Today card all agree about which ones are on and what each
// one is called — there is one list, not five.

/** Every field, in the order a label reads. Mirrors DIARY_FIELDS. */
const DIARY_FIELDS = ["protein", "carbs", "netCarbs", "fat", "satFat", "fibre", "sugar", "salt"];

/** The column each field lives in. netCarbs has none — it's worked out. */
const FIELD_COLUMNS = {
  protein: "proteinG",
  carbs: "carbsG",
  fat: "fatG",
  satFat: "satFatG",
  fibre: "fibreG",
  sugar: "sugarG",
  salt: "saltG",
};

/** Short, for a row where space is scarce. */
const FIELD_LABELS = {
  protein: "P",
  carbs: "C",
  netCarbs: "Net C",
  fat: "F",
  satFat: "Sat",
  fibre: "Fib",
  sugar: "Sug",
  salt: "Salt",
};

const FIELD_NAMES = {
  protein: "Protein",
  carbs: "Carbs",
  netCarbs: "Net carbs",
  fat: "Fat",
  satFat: "Saturated fat",
  fibre: "Fibre",
  sugar: "Sugar",
  salt: "Salt",
};

/**
 * Whether entry rows carry a figures line at all.
 *
 * Macro targets used to be the only switch: turn them on and every row grew a
 * "P 6g · C 0g · F 2g" line. Choosing which figures to show is now its own
 * setting, so picking any of them turns the line on too — otherwise the only
 * way to watch fibre would be to invent a macro target you don't want.
 */
function showsFigures() {
  if (currentUser?.macroTargets) return true;
  const chosen = currentUser?.nutrientsShown;
  return Array.isArray(chosen) && chosen.length > 0 && !isDefaultFields(chosen);
}

function isDefaultFields(fields) {
  return fields.length === 3
    && fields.includes("protein")
    && fields.includes("carbs")
    && fields.includes("fat");
}

/** Which figures this account has asked to see. */
function shownFields() {
  const chosen = currentUser?.nutrientsShown;
  if (!Array.isArray(chosen) || chosen.length === 0) return ["protein", "carbs", "fat"];
  return DIARY_FIELDS.filter((field) => chosen.includes(field));
}

/**
 * One field's figure for an entry.
 *
 * Net carbs is derived rather than stored, and abstains where fibre is
 * unknown rather than assuming zero — see netCarbsOf in src/nutrients.ts for
 * why that matters more than it looks.
 */
function fieldValue(entry, field) {
  if (field === "netCarbs") {
    const carbs = entry.carbsG;
    if (carbs === null || carbs === undefined) return null;
    const fibre = entry.fibreG;
    if (fibre === null || fibre === undefined) return carbs;
    return Math.max(0, carbs - fibre);
  }
  const value = entry[FIELD_COLUMNS[field]];
  return value === null || value === undefined ? null : value;
}

/** True when this entry has any of the figures currently being shown. */
function hasMacros(entry) {
  return shownFields().some((field) => fieldValue(entry, field) !== null);
}

function gramsOrDash(value, field) {
  if (value === null || value === undefined) return "—";
  // Salt is measured in single figures, so whole grams would round a slice of
  // bread's 0.4g to nothing. Everything else reads better rounded.
  if (field === "salt") return `${Math.round(value * 10) / 10}g`;
  return `${Math.round(value)}g`;
}

function macroLine(entry) {
  return shownFields()
    .map((field) => `${FIELD_LABELS[field]} ${gramsOrDash(fieldValue(entry, field), field)}`)
    .join(" · ");
}

/**
 * Adds several entries' figures into one, for a collapsed meal's header.
 *
 * A figure nobody recorded stays null so it prints as a dash: zero would be
 * a claim that the meal had none of it, which is a different thing from not
 * knowing.
 */
function sumMacros(entries) {
  const total = (key) => {
    const figures = entries.map((entry) => entry[key]).filter((g) => g !== null && g !== undefined);
    return figures.length ? figures.reduce((sum, g) => sum + g, 0) : null;
  };
  const summed = {};
  for (const column of Object.values(FIELD_COLUMNS)) summed[column] = total(column);
  return summed;
}

function formatQuantity(quantity) {
  // 2 rather than 2.0, but 1.5 keeps its half and 32.5g keeps its point.
  return Number.isInteger(quantity) ? String(quantity) : String(+quantity.toFixed(2));
}

// ── How much of it ──────────────────────────────────────────────────────────
//
// Mirrors src/servingUnit.ts, which is the source of truth and carries the
// reasoning. A quantity on its own is a multiplier; with a unit it is an
// amount, which is the difference between "x2" and "40 g".

const MASS_UNITS = new Set(["g", "kg", "ml", "l", "oz", "fl oz"]);

function pluralizeUnit(unit) {
  if (unit.endsWith("s") || unit.endsWith("ch") || unit.endsWith("sh")) return `${unit}es`;
  if (unit.endsWith("y") && !"aeiou".includes(unit[unit.length - 2] ?? "")) {
    return `${unit.slice(0, -1)}ies`;
  }
  return `${unit}s`;
}

/** How an entry's amount reads on a row, or null when there's nothing to say. */
function describeAmount(quantity, unitLabel) {
  const unit = typeof unitLabel === "string" ? unitLabel.trim().toLowerCase() : "";
  if (!unit || unit === "serving" || unit === "servings") {
    return quantity === 1 ? null : `×${formatQuantity(quantity)}`;
  }
  const amount = formatQuantity(quantity);
  if (MASS_UNITS.has(unit)) return `${amount}${unit === "fl oz" ? " " : ""}${unit}`;
  return `${amount} ${quantity === 1 ? unit : pluralizeUnit(unit)}`;
}

// ── Which units to offer ───────────────────────────────────────────────────
//
// Mirrors suggestUnits in src/servingUnit.ts, which carries the reasoning and
// is covered by tests/servingUnit.test.ts. Kept in step by hand, as the two
// halves of describeAmount above already are: there is no bundler here, and a
// build step to share nine lines would cost more than it saves.
//
// The short version: a fixed list is the wrong list, because nobody measures
// pizza in millilitres. The food's own name picks the units, so slices lead
// for pizza and millilitres for milk. Keyword matching rather than a model
// call — this has to be instant, free, and work with no signal.

const UNIVERSAL_UNITS = ["g", "ml", "serving", "portion"];

const UNIT_HINTS = [
  { pattern: /\b(pizza|garlic bread)\b/, units: ["slice", "piece"] },
  {
    pattern: /\b(bread|toast|loaf|sourdough|baguette|bap|bagel|cake|pie|flan|quiche|lasagne|melon|pineapple)\b/,
    units: ["slice", "piece"],
  },
  {
    pattern: /\b(milk|juice|squash|smoothie|shake|coffee|tea|water|cola|lemonade|beer|lager|cider|wine|soup|broth|stock)\b/,
    units: ["ml", "glass", "mug", "can", "bottle", "pint"],
  },
  { pattern: /\b(biscuit|cookie|cracker|oatcake|digestive)\b/, units: ["biscuit", "pack"] },
  { pattern: /\b(chocolate|choc)\b/, units: ["square", "bar", "piece"] },
  { pattern: /\b(crisps|chips|nuts|popcorn|raisins|seeds|granola|cereal|oats|porridge|rice|pasta|couscous|quinoa|flour|sugar)\b/, units: ["g", "handful", "bowl", "pack"] },
  { pattern: /\b(banana|apple|orange|pear|peach|plum|kiwi|egg|sausage|burger|patty|fillet|steak|chop|wing|drumstick|scallop|prawn|meatball|samosa|spring roll|nugget)\b/, units: ["piece"] },
  { pattern: /\b(oil|butter|ghee|mayo|mayonnaise|ketchup|sauce|dressing|syrup|honey|jam|peanut butter|hummus|cream|yoghurt|yogurt)\b/, units: ["tbsp", "tsp", "g"] },
  { pattern: /\b(salad|veg|vegetables|greens|broccoli|spinach|beans|peas|lentils|chickpeas)\b/, units: ["g", "handful", "bowl", "portion"] },
  { pattern: /\b(sandwich|wrap|roll|burrito|taco|pasty|pastie|croissant|muffin|scone|doughnut|donut|bar|pot|tub|packet|bag)\b/, units: ["piece", "pack"] },
  { pattern: /\b(curry|stew|chilli|casserole|risotto|stir fry|stirfry)\b/, units: ["portion", "bowl", "g"] },
];

function suggestUnits(label, current) {
  const out = [];
  const push = (unit) => {
    const clean = String(unit ?? "").trim().toLowerCase();
    if (clean && !out.includes(clean)) out.push(clean);
  };
  // Whatever the entry already carries leads the list. A picker with no option
  // matching its own value silently changes that value the moment it renders.
  if (typeof current === "string" && current.trim()) push(current);
  const text = typeof label === "string" ? label.trim().toLowerCase() : "";
  if (text.length >= 2) {
    for (const hint of UNIT_HINTS) {
      if (hint.pattern.test(text)) for (const unit of hint.units) push(unit);
    }
  }
  for (const unit of UNIVERSAL_UNITS) push(unit);
  return out;
}

/** How the quantity box should behave for a given unit. */
function unitStep(unit) {
  // Grams run into the hundreds and step by one; a count of slices rarely
  // passes ten and wants quarters.
  return MASS_UNITS.has(unit) ? { min: "1", step: "1" } : { min: "0.25", step: "0.25" };
}

/** The caption above the quantity box, which has to say what the number means. */
function amountCaption(unit) {
  if (!unit) return "How many";
  return MASS_UNITS.has(unit) ? `How much (${unit})` : `How many (${unit})`;
}

/**
 * The unit picker: a select of plausible units for this food, plus a way to
 * type one that isn't there.
 *
 * Free text is not a fallback here, it is the point. The units this app reads
 * out of food databases are written in their own words — Open Food Facts says
 * "2 biscuits (30 g)", Nutritionix says "1 medium" — and Entry.unitLabel is a
 * free label precisely so none of that has to be forced into an enum. A picker
 * that could only ever set one of eleven words would be the enum arriving by
 * the back door.
 *
 * `onChange` receives the new unit, or null for a bare multiplier.
 */
const CUSTOM_UNIT_VALUE = "__custom__";

function buildUnitSelect(label, current, onChange) {
  const select = document.createElement("select");
  select.className = "unit-select";
  select.setAttribute("aria-label", "Unit");

  let custom = null;

  function render(selected) {
    select.innerHTML = "";
    const none = document.createElement("option");
    none.value = "";
    // "×" is what an entry with no unit already reads as on its row, so the
    // option that produces that reads the same. Short, because the picker is
    // half a row wide and "(just a number)" was cut off at "(just a n".
    none.textContent = "× no unit";
    select.appendChild(none);

    for (const unit of suggestUnits(label(), selected ?? custom)) {
      const opt = document.createElement("option");
      opt.value = unit;
      opt.textContent = unit;
      select.appendChild(opt);
    }

    const other = document.createElement("option");
    other.value = CUSTOM_UNIT_VALUE;
    other.textContent = "Something else…";
    select.appendChild(other);

    select.value = selected ?? "";
  }

  render(typeof current === "string" && current.trim() ? current.trim().toLowerCase() : null);

  select.addEventListener("change", async () => {
    if (select.value === CUSTOM_UNIT_VALUE) {
      const typed = await appPrompt({
        title: "What is one of these?",
        body: "A word for one of them — wedge, scoop, jar.",
        value: custom ?? "",
        placeholder: "e.g. scoop",
        label: "Unit",
        confirmLabel: "Use it",
      });
      const clean = typeof typed === "string" ? typed.trim().toLowerCase().slice(0, 20) : "";
      // Cancelled or blank leaves the unit exactly as it was, rather than
      // quietly clearing it because a dialog was dismissed.
      if (!clean) {
        render(custom);
        return;
      }
      custom = clean;
      render(clean);
      onChange(clean);
      return;
    }
    custom = select.value || null;
    onChange(select.value || null);
  });

  return select;
}


// ── Exercise editing ───────────────────────────────────────────────────────
// Food entries have always been editable; exercise wasn't, so a typo meant
// deleting and re-logging — which for a WHOOP-imported workout also broke the
// link back to that workout.
function enterExerciseEditMode(row, exercise, refresh) {
  row.innerHTML = "";
  const editRow = document.createElement("div");
  editRow.className = "entry-edit-grid";

  const descInput = document.createElement("input");
  descInput.type = "text";
  descInput.value = exercise.description;

  const kcalInput = document.createElement("input");
  kcalInput.type = "number";
  kcalInput.min = "0";
  kcalInput.value = exercise.kcalBurned ?? "";
  kcalInput.placeholder = "kcal";

  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.value = toDateInputValue(exercise.timestamp);

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.textContent = "Save";
  saveBtn.addEventListener("click", async () => {
    await fetch(`/api/exercises/${exercise.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description: descInput.value.trim(),
        kcalBurned: kcalInput.value === "" ? null : Number(kcalInput.value),
        date: dateInput.value,
      }),
    });
    refresh();
  });

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "ghost-sm";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => refresh());

  editRow.append(
    editField("What you did", descInput, "full"),
    editField("Calories burned", kcalInput),
    editField("Date", dateInput),
  );

  const actions = document.createElement("div");
  actions.className = "entry-edit-actions";
  actions.append(cancelBtn, saveBtn);

  const wrap = document.createElement("div");
  wrap.className = "entry-edit";
  wrap.append(editRow, actions);
  row.appendChild(wrap);
}


// ── Daily calorie target ───────────────────────────────────────────────────
// The diary could say what you ate but never what you were aiming at. The
// target is the user's own number rather than a derived one: the adaptive
// TDEE can propose it, but it doesn't move on its own when a wearable syncs.
// ── Daily calorie target (Settings) ────────────────────────────────────────
const settingsCalorieTarget = document.getElementById("settings-calorie-target");
const suggestTargetBtn = document.getElementById("suggest-target-btn");
const suggestTargetNote = document.getElementById("suggest-target-note");

// ── Macros: today's remaining ──────────────────────────────────────────────
// Deliberately on the diary screen rather than a tab of their own: "how much
// protein have I got left?" is a question asked while deciding what to eat,
// and a separate tab would only ever be seen afterwards.
const macroToday = document.getElementById("macro-today");
const macroTodayNote = document.getElementById("macro-today-note");
const nutrientTodayRows = document.getElementById("nutrient-today-rows");

const MACRO_LABELS = { protein: "Protein", carbs: "Carbs", fat: "Fat" };
const MACRO_OP_WORDS = { min: "at least", max: "at most", eq: "about" };

// Mirrors macroProgress() in src/macros.ts so the Today card can render
// without a round trip. If the rules there change, change them here too —
// that file is the source of truth and carries the reasoning.
const EQ_TOLERANCE = 0.05;

function macroProgress(target, eaten) {
  const remaining = Math.round((target.grams - eaten) * 10) / 10;
  const percentOfTarget = target.grams === 0 ? 0 : Math.max(0, Math.min(100, (eaten / target.grams) * 100));

  let verdict;
  let isGood;
  if (target.op === "min") {
    verdict = eaten >= target.grams ? "met" : "under";
    isGood = verdict === "met";
  } else if (target.op === "max") {
    verdict = eaten > target.grams ? "over" : "under";
    isGood = verdict === "under";
  } else {
    const margin = target.grams * EQ_TOLERANCE;
    if (eaten > target.grams + margin) verdict = "over";
    else if (eaten < target.grams - margin) verdict = "under";
    else verdict = "met";
    isGood = verdict === "met";
  }

  return { verdict, isGood, remaining, percentOfTarget };
}

/**
 * The gap between where the day is and where the target is, as a short
 * phrase. Shown in brackets under the running total, so it answers "how far
 * off am I" without having to subtract two numbers in your head.
 */
function macroDeltaText(progress, op) {
  const short = Math.abs(Math.round(progress.remaining));
  if (progress.verdict === "met") {
    // A cleared floor says so rather than counting up past it — the number
    // stops being the point once you're over the line.
    return progress.remaining <= 0 ? "hit" : `${short}g to go`;
  }
  if (progress.verdict === "over") return `${short}g over`;
  // Headroom under a ceiling is not a thing you still have to eat: "to go"
  // on a carb limit reads as an instruction to go and eat 116g of carbs.
  return op === "max" ? `${short}g left` : `${short}g to go`;
}

/** Where the day stands, in the same eaten/target shape as the calorie row. */
function macroTotalText(eaten, target, field) {
  // Salt is single figures, so whole grams would round most days to nothing
  // useful. Everything else reads better without a decimal.
  const value = field === "salt" ? Math.round(eaten * 10) / 10 : Math.round(eaten);
  return `${value} / ${target.grams}g`;
}

function describeTarget(key, target) {
  return `${MACRO_OP_WORDS[target.op] ?? "about"} ${target.grams}g`;
}

/**
 * The macro bars, which live under the ring rather than in a card of their
 * own. They were a second "Against target" panel repeating the calorie bar the
 * ring already draws — one card, one answer to "where is today".
 */
function renderMacroToday(today) {
  const targets = currentUser?.macroTargets ?? null;
  const nutrientTargets = currentUser?.nutrientTargets ?? null;
  const anyNutrient = nutrientTargets && Object.values(nutrientTargets).some((t) => t !== null);
  if ((!targets && !anyNutrient) || !today) {
    macroToday.hidden = true;
    return;
  }
  macroToday.hidden = false;

  const eaten = today.macros ?? { protein: 0, carbs: 0, fat: 0, unknownEntries: 0 };

  for (const key of ["protein", "carbs", "fat"]) {
    const row = macroToday.querySelector(`[data-macro="${key}"]`);
    if (!row) continue;

    const target = targets?.targets?.[key] ?? null;
    const fill = row.querySelector(".macro-fill");
    const figures = row.querySelector(".macro-figures");
    const totalEl = row.querySelector(".macro-total");
    const deltaEl = row.querySelector(".macro-delta");

    // A blank target isn't tracked, so its row doesn't appear at all.
    row.hidden = target === null;
    if (target === null) continue;

    if (key === "carbs") {
      row.querySelector(".macro-name").textContent =
        today.nutrients?.netCarbMode ? FIELD_NAMES.netCarbs : FIELD_NAMES.carbs;
    }

    // In net-carb mode the carbs bar counts carbohydrate minus fibre, which is
    // the figure that mode exists to track. No separate row for it: two bars
    // both labelled carbs, disagreeing, would be worse than one.
    const value = key === "carbs" && today.nutrients?.netCarbMode && today.nutrients?.eaten?.netCarbs !== null
      ? today.nutrients.eaten.netCarbs ?? 0
      : eaten[key] ?? 0;
    const progress = macroProgress(target, value);

    fill.style.width = `${progress.percentOfTarget}%`;
    // The colour says whether the day is on the right side of the target,
    // which is not the same as whether the bar is full: clearing a floor is
    // good, passing a ceiling is not.
    fill.classList.toggle("macro-fill--good", progress.isGood);
    fill.classList.toggle("macro-fill--over", progress.verdict === "over");

    // The running total leads, because "how much have I had" is the question
    // being asked most of the time; the gap to the target follows it in
    // brackets rather than replacing it.
    totalEl.textContent = macroTotalText(value, target);
    deltaEl.textContent = macroDeltaText(progress, target.op);
    deltaEl.classList.toggle("macro-delta--good", progress.isGood);
    deltaEl.classList.toggle("macro-delta--over", progress.verdict === "over");
    figures.title = `${Math.round(value)}g eaten · target ${describeTarget(key, target)}`;
  }

  renderNutrientToday(today);

  // The honest caveat: entries logged before macros existed have none, so a
  // day mixing old and new rows can't claim a complete total.
  if (eaten.unknownEntries > 0) {
    const n = eaten.unknownEntries;
    macroTodayNote.textContent = `${n} ${n === 1 ? "entry has" : "entries have"} no macro breakdown, so these totals are short by whatever was in ${n === 1 ? "it" : "them"}.`;
    macroTodayNote.hidden = false;
  } else {
    macroTodayNote.hidden = true;
  }
}

/**
 * A bar per nutrient with a target, drawn the same way the macro bars are.
 *
 * Built rather than declared in the markup because most accounts track none of
 * these and one tracks only salt — four permanently hidden rows in the HTML
 * would be four things to keep in step for no one's benefit.
 *
 * Carbs get a second reading here rather than a row of their own: in net-carb
 * mode the macro bar above already counts carbohydrate minus fibre, so a
 * separate "net carbs" bar would be the same figure twice.
 */
function renderNutrientToday(today) {
  nutrientTodayRows.innerHTML = "";
  const targets = currentUser?.nutrientTargets ?? null;
  if (!targets) return;

  const eaten = today?.nutrients?.eaten ?? {};

  for (const key of ["fibre", "sugar", "satFat", "salt"]) {
    const target = targets[key];
    if (!target) continue;

    const value = eaten[key] ?? 0;
    const progress = macroProgress(target, value);

    const row = document.createElement("div");
    row.className = "macro-row";
    row.dataset.macro = key;

    const name = document.createElement("span");
    name.className = "macro-name";
    name.textContent = FIELD_NAMES[key];

    const track = document.createElement("div");
    track.className = "macro-track";
    const fill = document.createElement("div");
    fill.className = "macro-fill";
    fill.style.width = `${progress.percentOfTarget}%`;
    // Same rule as the macros: the colour says which side of the target the
    // day is on, which is not the same as whether the bar is full.
    fill.classList.toggle("macro-fill--good", progress.isGood);
    fill.classList.toggle("macro-fill--over", progress.verdict === "over");
    track.appendChild(fill);

    const figures = document.createElement("span");
    figures.className = "macro-figures";
    const total = document.createElement("span");
    total.className = "macro-total";
    total.textContent = macroTotalText(value, target, key);
    const delta = document.createElement("span");
    delta.className = "macro-delta";
    delta.textContent = macroDeltaText(progress, target.op);
    delta.classList.toggle("macro-delta--good", progress.isGood);
    delta.classList.toggle("macro-delta--over", progress.verdict === "over");
    figures.append(total, delta);

    row.append(name, track, figures);
    nutrientTodayRows.appendChild(row);
  }
}

// ── The eating window ──────────────────────────────────────────────────────
//
// Stats already reports the window that happened — first meal to last meal,
// worked out from timestamps with nothing extra logged. This is the forward
// half of the same idea, and it runs both ways round the clock: how long is
// left to eat while the window is open, and how long the fast has run once it
// has closed. An 8-hour window IS a 16-hour fast, so one setting drives both.
//
// The window opens at the first thing logged rather than at a clock time,
// because that is how time-restricted eating is actually practised. A target
// that started at 12:00 whether or not you had eaten would be wrong on every
// morning that ran late. The fast is measured from the last thing eaten
// rather than from when the window closed, so eating late restarts it.
//
// The instants all come from the server (see src/fasting.ts) and only the
// comparison against the clock happens here, which is what lets the card tick
// without asking again and keeps the rules in one place.

const fastingCard = document.getElementById("fasting-card");
const fastingState = document.getElementById("fasting-state");
const fastingDetail = document.getElementById("fasting-detail");
const fastingFill = document.getElementById("fasting-fill");

/** "3h 20m", or "18m" once there's less than an hour in it. */
function durationText(minutes) {
  const total = Math.max(0, Math.round(minutes));
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (hours === 0) return `${mins}m`;
  return mins === 0 ? `${hours}h` : `${hours}h ${mins}m`;
}

// ── Net carbs, under keto ───────────────────────────────────────────────────
//
// Keto has one rule, and it is a ceiling on net carbs. The macro row already
// carries carbs as one of three equal bars, which is the right weight for a
// macro split and the wrong weight for the only number that decides whether
// the day worked. So under keto it gets a card of its own — see src/keto.ts
// for why the flag is stored rather than read off the settings it sets.

const ketoCard = document.getElementById("keto-card");
const ketoEatenEl = document.getElementById("keto-eaten");
const ketoLimitEl = document.getElementById("keto-limit");
const ketoNoteEl = document.getElementById("keto-note");
const ketoFillEl = document.getElementById("keto-fill");

function renderKeto(keto) {
  ketoCard.hidden = !keto;
  if (!keto) return;

  const eaten = keto.eatenG;
  ketoEatenEl.textContent = eaten === null ? "—" : `${round1(eaten)}g`;
  ketoLimitEl.textContent = keto.limitG === null ? "no ceiling set" : `of ${keto.limitG}g`;

  // Said plainly, and once. Nothing here tells anyone what to think about it.
  ketoNoteEl.textContent = keto.unknownEntries > 0
    ? `${keto.unknownEntries} without carbs`
    : keto.over
      ? "over"
      : keto.remainingG === null
        ? ""
        : `${round1(keto.remainingG)}g left`;

  ketoFillEl.className = `keto-fill${keto.over ? " keto-fill--over" : ""}`;
  ketoFillEl.style.width =
    keto.limitG === null || eaten === null ? "0%" : `${Math.min(100, (eaten / keto.limitG) * 100)}%`;
}

/** Grams read better without a trailing ".0" on a whole number. */
function round1(value) {
  return Math.round(value * 10) / 10;
}

/** The instants from the last Today payload, or null when the card is off. */
let fastingAnchors = null;
let fastingTicker = null;

function renderFasting(today) {
  // Off by default, and only ever about today — a countdown on a day that
  // finished last Tuesday is nonsense.
  fastingAnchors = today?.isToday ? today.fasting ?? null : null;
  fastingCard.hidden = !fastingAnchors;
  if (!fastingAnchors) return;

  paintFasting();
  // A timer nobody can see is a timer nobody believes. One tick a minute is
  // enough for a figure written in whole minutes, and costs nothing.
  if (!fastingTicker) fastingTicker = setInterval(paintFasting, 60_000);
}

// Coming back to a backgrounded tab, the clock has moved further than the
// interval noticed — a phone that slept for three hours would otherwise show
// a three-hour-old figure until the next tick.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) paintFasting();
});

function paintFasting() {
  const anchors = fastingAnchors;
  if (!anchors || fastingCard.hidden) return;
  const now = Date.now();

  if (anchors.lastMealAt === null) {
    fastingState.textContent = "Window hasn't opened";
    fastingDetail.textContent = `${durationText(anchors.windowHours * 60)} once you start`;
    fastingFill.style.width = "0%";
    fastingFill.className = "fasting-fill fasting-fill--waiting";
    return;
  }

  if (anchors.closesAt !== null && now < anchors.closesAt) {
    const opened = anchors.openedAt;
    fastingState.textContent = `${durationText((anchors.closesAt - now) / 60000)} left to eat`;
    fastingDetail.textContent =
      `Opened ${timeFmt.format(new Date(opened))} · closes ${timeFmt.format(new Date(anchors.closesAt))}`;
    fastingFill.className = "fasting-fill";
    fastingFill.style.width = `${Math.min(100, ((now - opened) / (anchors.closesAt - opened)) * 100)}%`;
    return;
  }

  // The window has closed, so the clock now runs the other way.
  const elapsedMin = Math.max(0, (now - anchors.lastMealAt) / 60000);
  const targetMin = anchors.fastTargetMin;
  const since = `since ${timeFmt.format(new Date(anchors.lastMealAt))}`;

  if (elapsedMin >= targetMin) {
    // Said once and left there. The app reports what happened rather than
    // congratulating anyone, same stance as everything else that judges a day.
    fastingState.textContent = `${durationText(targetMin)} fast done`;
    fastingDetail.textContent = `Fasting ${durationText(elapsedMin)} · ${since}`;
    fastingFill.className = "fasting-fill fasting-fill--done";
    fastingFill.style.width = "100%";
    return;
  }

  fastingState.textContent = `Fasting ${durationText(elapsedMin)}`;
  fastingDetail.textContent = `${durationText(targetMin - elapsedMin)} to ${durationText(targetMin)} · ${since}`;
  fastingFill.className = "fasting-fill fasting-fill--fasting";
  fastingFill.style.width = `${(elapsedMin / targetMin) * 100}%`;
}


// ── Quick add ──────────────────────────────────────────────────────────────
//
// Every other way into the diary goes through an estimate or a lookup, which
// is the right default and the wrong one for a figure you already know. This
// writes straight through the confirm endpoint with source "manual": no model
// call, no waiting, nothing to approve, and it still works when the estimator
// is rate-limited or the network is slow.

const quickKcalBtn = document.getElementById("quick-kcal-btn");
const quickKcalSheet = document.getElementById("quick-kcal-sheet");
const quickKcalValue = document.getElementById("quick-kcal-value");
const quickKcalLabel = document.getElementById("quick-kcal-label");
const quickKcalSave = document.getElementById("quick-kcal-save");
const quickKcalCancel = document.getElementById("quick-kcal-cancel");
const quickKcalError = document.getElementById("quick-kcal-error");

function openQuickKcal() {
  quickKcalError.hidden = true;
  quickKcalValue.value = "";
  // Whatever is already in the log box is very often what this is: someone
  // types "sandwich", realises they know the number, and taps Number.
  quickKcalLabel.value = textInput.value.trim();
  setModalOpen(quickKcalSheet, true);
  quickKcalValue.focus();
}

quickKcalBtn.addEventListener("click", openQuickKcal);
quickKcalCancel.addEventListener("click", () => setModalOpen(quickKcalSheet, false));
quickKcalSheet.addEventListener("click", (event) => {
  if (event.target === quickKcalSheet) setModalOpen(quickKcalSheet, false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !quickKcalSheet.hidden) setModalOpen(quickKcalSheet, false);
});
quickKcalValue.addEventListener("keydown", (event) => {
  if (event.key === "Enter") saveQuickKcal();
});

async function saveQuickKcal() {
  const kcal = Number(quickKcalValue.value);
  if (!Number.isFinite(kcal) || kcal < 0) {
    quickKcalError.textContent = "Put a number of calories in.";
    quickKcalError.hidden = false;
    return;
  }

  quickKcalSave.disabled = true;
  try {
    const res = await fetch("/api/entries/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ label: quickKcalLabel.value.trim() || `${Math.round(kcal)} kcal`, kcal: Math.round(kcal) }],
        // Typed by the person whose diary it is, so it is never an estimate
        // and never carries the under-reporting buffer.
        source: "manual",
        date: loggingDate(),
        mealType: chosenMealTag(),
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that.");

    setModalOpen(quickKcalSheet, false);
    closeLogSheet();
    textInput.value = "";
    selectedMealTag = null;
    renderMealTagRow();
    haptic();
    showToast("Saved to your diary", {
      actionLabel: "Undo",
      onAction: () => undoEntries(body.map((entry) => entry.id)),
    });
    await refreshCurrentView();
  } catch (error) {
    quickKcalError.textContent = error.message;
    quickKcalError.hidden = false;
  } finally {
    quickKcalSave.disabled = false;
  }
}

quickKcalSave.addEventListener("click", saveQuickKcal);


// ── The target proposal ────────────────────────────────────────────────────
//
// The adaptive burn figure has always been computed from this person's own
// intake and weigh-ins, and has never done anything but sit on a card. This is
// the loop closed: once a week, if the learned figure has moved far enough to
// matter, the app offers a new target and the user takes it or doesn't. The
// rules about when it speaks up live in src/targetReview.ts; nothing here
// decides anything.

const targetReviewCard = document.getElementById("target-review-card");
const targetReviewBody = document.getElementById("target-review-body");
const targetReviewAccept = document.getElementById("target-review-accept");
const targetReviewDecline = document.getElementById("target-review-decline");
const targetReviewError = document.getElementById("target-review-error");

let targetReview = null;

async function loadTargetReview() {
  try {
    const res = await fetch("/api/stats/target-review");
    if (!res.ok) throw new Error();
    const review = await res.json();
    targetReview = review?.available ? review : null;
  } catch {
    // A failed look is not worth an error on the Today screen — the card is
    // an offer, and an offer that doesn't arrive costs nobody anything.
    targetReview = null;
  }
  renderTargetReview();
}

function renderTargetReview() {
  if (!targetReview) {
    targetReviewCard.hidden = true;
    return;
  }
  targetReviewCard.hidden = false;
  targetReviewError.hidden = true;

  const { proposed, current, tdee, windowDays, weightChangeKg, weeklyGoalKg } = targetReview;
  const lost = weightChangeKg < 0;
  const kg = Math.abs(weightChangeKg).toFixed(1);

  // Says where the figure came from, in the order someone would ask: what you
  // did, what that implies you burn, and what target that makes.
  const evidence =
    `Over the last ${windowDays} days you ${lost ? "lost" : "gained"} ${kg}kg on what you logged, `
    + `which puts your actual burn at <strong>${tdee.toLocaleString()} kcal a day</strong>. `;
  const goal = `To keep losing ${weeklyGoalKg}kg a week, that's <strong>${proposed.toLocaleString()} kcal</strong>`;
  const versus = current === null
    ? " — you haven't set a target yet."
    : `, against the ${current.toLocaleString()} you're on now.`;

  targetReviewBody.innerHTML = evidence + goal + versus;
  targetReviewAccept.textContent = `Use ${proposed.toLocaleString()}`;
  targetReviewDecline.textContent = current === null ? "Not now" : `Keep ${current.toLocaleString()}`;
}

async function answerTargetReview(accept) {
  targetReviewAccept.disabled = true;
  targetReviewDecline.disabled = true;
  targetReviewError.hidden = true;
  try {
    const res = await fetch("/api/stats/target-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accept }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that.");

    targetReview = null;
    renderTargetReview();
    haptic();
    if (accept) {
      // The profile carries the target, so it has to be reloaded before the
      // ring redraws against it — otherwise the bar keeps measuring the day
      // against the number the user just replaced. Just the profile, not the
      // whole sign-in path: nobody is being signed in here.
      const me = await fetch("/api/auth/me");
      if (me.ok) populateSettings(await me.json());
      showToast(`Target set to ${body.dailyCalorieTarget?.toLocaleString()} kcal`);
      await refreshCurrentView();
    } else {
      showToast("Left as it was — it'll ask again next week.");
    }
  } catch (error) {
    targetReviewError.textContent = error.message;
    targetReviewError.hidden = false;
  } finally {
    targetReviewAccept.disabled = false;
    targetReviewDecline.disabled = false;
  }
}

targetReviewAccept.addEventListener("click", () => answerTargetReview(true));
targetReviewDecline.addEventListener("click", () => answerTargetReview(false));

suggestTargetBtn.addEventListener("click", async () => {
  suggestTargetNote.hidden = true;
  try {
    const res = await fetch("/api/stats/tdee");
    const data = await res.json();
    if (!data?.available) {
      suggestTargetNote.textContent =
        "Not enough weigh-ins and logged days yet to work one out — keep logging for a couple of weeks.";
      suggestTargetNote.hidden = false;
      return;
    }
    // A target is a burn figure minus a deficit: the weekly goal in kg
    // converted to a daily kcal gap at 7,700 kcal per kg.
    const weeklyGoalKg = currentUser?.weeklyGoalKg ?? 0.5;
    const dailyDeficit = Math.round((weeklyGoalKg * 7700) / 7);
    const suggestion = Math.max(1200, Math.round((data.tdee - dailyDeficit) / 10) * 10);
    settingsCalorieTarget.value = suggestion;
    suggestTargetNote.textContent = `${suggestion.toLocaleString()} kcal — your measured burn of ${Math.round(
      data.tdee,
    ).toLocaleString()} less the ${dailyDeficit.toLocaleString()} a day that ${weeklyGoalKg}kg a week needs. Save to keep it.`;
    suggestTargetNote.hidden = false;
  } catch {
    suggestTargetNote.textContent = "Couldn't work one out just now — try again in a moment.";
    suggestTargetNote.hidden = false;
  }
});


// ── Water ──────────────────────────────────────────────────────────────────
// One running total per day rather than a row per glass: the only question
// anyone asks of this data is "how much today".
const waterCard = document.getElementById("water-card");
const waterTotalEl = document.getElementById("water-total");
const waterUndoBtn = document.getElementById("water-undo");
let lastWaterMl = null;

function renderWater(ml) {
  const litres = ml / 1000;
  waterTotalEl.textContent = ml >= 1000 ? `${litres.toFixed(litres >= 10 ? 0 : 1)} L` : `${ml} ml`;
  // Nothing to take back from an empty day.
  waterUndoBtn.disabled = ml <= 0;
  // Only a change the user just made moves; the figure arriving on load
  // doesn't.
  if (lastWaterMl !== null && ml !== lastWaterMl) bumpValue(waterTotalEl);
  lastWaterMl = ml;
}

async function loadWater() {
  try {
    const res = await fetch("/api/days/water");
    if (!res.ok) throw new Error();
    const logs = await res.json();
    const todayIso = toDateInputValue(new Date());
    renderWater(logs.find((log) => log.date === todayIso)?.ml ?? 0);
  } catch {
    renderWater(0);
  }
}

for (const button of document.querySelectorAll(".water-btn")) {
  button.addEventListener("click", async () => {
    haptic();
    try {
      const res = await fetch("/api/days/water", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deltaMl: Number(button.dataset.water) }),
      });
      if (!res.ok) throw new Error();
      renderWater((await res.json()).ml);
    } catch {
      // Water is the lowest-stakes thing in the app; a failed tap just
      // doesn't move the number rather than raising an error banner.
    }
  });
}


// ── Day notes ──────────────────────────────────────────────────────────────
// "Food poisoning", "stag do", "first week back running" — the context that
// explains an odd week, which the weekly review could previously only guess at.
let dayNotes = new Map();

async function loadDayNotes() {
  try {
    const res = await fetch("/api/days/notes");
    if (!res.ok) throw new Error();
    dayNotes = new Map((await res.json()).map((note) => [note.date, note.note]));
  } catch {
    dayNotes = new Map();
  }
  for (const el of document.querySelectorAll("[data-day-note]")) {
    applyDayNote(el.parentElement, el.dataset.dayNote);
  }
}

function applyDayNote(group, dayIso) {
  if (!group) return;
  const el = group.querySelector(`[data-day-note="${dayIso}"]`);
  if (!el) return;
  const note = dayNotes.get(dayIso);
  el.textContent = note ?? "";
  el.hidden = !note;
  const button = group.querySelector(".day-note-btn");
  if (button) button.classList.toggle("day-note-btn--set", Boolean(note));
}

function toggleDayNoteEditor(group, dayIso, button) {
  const existing = group.querySelector(".day-note-editor");
  if (existing) {
    existing.remove();
    return;
  }

  const editor = document.createElement("div");
  editor.className = "day-note-editor";

  const textarea = document.createElement("textarea");
  textarea.rows = 2;
  textarea.maxLength = 500;
  textarea.placeholder = "What was going on? e.g. away with work, first week back running";
  textarea.value = dayNotes.get(dayIso) ?? "";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "ghost-sm";
  saveBtn.textContent = "Save note";
  saveBtn.addEventListener("click", async () => {
    const note = textarea.value.trim();
    await fetch("/api/days/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: dayIso, note }),
    });
    if (note) dayNotes.set(dayIso, note);
    else dayNotes.delete(dayIso);
    editor.remove();
    applyDayNote(group, dayIso);
    button.focus();
  });

  editor.append(textarea, saveBtn);
  // Under the heading it belongs to, above the day's rows.
  const rows = group.querySelector(".entry-rows");
  if (rows) group.insertBefore(editor, rows);
  else group.appendChild(editor);
  textarea.focus();
}


// ── Copy a day ─────────────────────────────────────────────────────────────
const copyDayToggle = document.getElementById("copy-day-toggle");
const copyDayForm = document.getElementById("copy-day-form");
const copyDayFrom = document.getElementById("copy-day-from");
const copyDayTo = document.getElementById("copy-day-to");
const copyDayCancel = document.getElementById("copy-day-cancel");
const copyDayError = document.getElementById("copy-day-error");

copyDayToggle.addEventListener("click", () => {
  copyDayForm.hidden = !copyDayForm.hidden;
  if (copyDayForm.hidden) return;
  copyDayError.hidden = true;
  const today = new Date();
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  // Defaults to the overwhelmingly common case, so the usual action is
  // "open, Copy" rather than two date pickers.
  copyDayFrom.value = toDateInputValue(yesterday);
  copyDayTo.value = toDateInputValue(today);
  copyDayFrom.max = toDateInputValue(today);
});

copyDayCancel.addEventListener("click", () => {
  copyDayForm.hidden = true;
});

copyDayForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  copyDayError.hidden = true;
  try {
    const res = await fetch("/api/entries/copy-day", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from: copyDayFrom.value, to: copyDayTo.value }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error ?? "Couldn't copy that day.");
    }
    copyDayForm.hidden = true;
    haptic();
    weeksAgo = 0;
    loadWeek();
  } catch (error) {
    copyDayError.textContent = error.message ?? "Couldn't copy that day.";
    copyDayError.hidden = false;
  }
});


// ── Body measurements ──────────────────────────────────────────────────────
// Weight stalls for weeks on a training programme while the waist keeps
// moving, so this is the measurement the card leads with; the rest are
// optional and folded away.
const measurementsCard = document.getElementById("measurements-card");
const measurementToggle = document.getElementById("measurement-toggle");
const measurementForm = document.getElementById("measurement-form");
const measurementCancel = document.getElementById("measurement-cancel");
const measurementDate = document.getElementById("measurement-date");
const measurementError = document.getElementById("measurement-error");
const measurementSummary = document.getElementById("measurement-summary");
const measurementList = document.getElementById("measurement-list");

const MEASUREMENT_FIELDS = [
  { key: "waistCm", id: "measurement-waist", label: "Waist" },
  { key: "chestCm", id: "measurement-chest", label: "Chest" },
  { key: "hipsCm", id: "measurement-hips", label: "Hips" },
  { key: "thighCm", id: "measurement-thigh", label: "Thigh" },
  { key: "armCm", id: "measurement-arm", label: "Arm" },
];

let measurements = [];

// Imperial users measure a waist in inches, so the same unit switch that
// governs weight governs this too rather than mixing systems on one screen.
function cmToDisplay(cm) {
  return useImperial ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}

function displayToCm(value) {
  return useImperial ? value * 2.54 : value;
}

function lengthUnit() {
  return useImperial ? "in" : "cm";
}

function applyMeasurementUnits() {
  for (const field of MEASUREMENT_FIELDS) {
    const label = document.getElementById(`${field.id}-label`);
    if (label) label.textContent = `${field.label} (${lengthUnit()})`;
  }
}

async function loadMeasurements() {
  try {
    const res = await fetch("/api/body/measurements");
    if (!res.ok) throw new Error();
    measurements = await res.json();
  } catch {
    measurements = [];
  }
  renderMeasurements();
}

function renderMeasurements() {
  applyMeasurementUnits();
  measurementList.innerHTML = "";

  const withWaist = measurements.filter((row) => row.waistCm !== null);
  if (withWaist.length >= 2) {
    const first = withWaist[0];
    const last = withWaist[withWaist.length - 1];
    const change = last.waistCm - first.waistCm;
    const direction = change <= 0 ? "off" : "on";
    measurementSummary.textContent = `${Math.abs(cmToDisplay(Math.abs(change))).toFixed(1)}${lengthUnit()} ${direction} the waist since ${formatStreakRange(first.date, first.date)}.`;
    measurementSummary.hidden = false;
  } else {
    measurementSummary.hidden = true;
  }

  for (const row of [...measurements].reverse()) {
    const item = document.createElement("div");
    item.className = "measurement-row";

    const date = document.createElement("span");
    date.className = "measurement-date";
    date.textContent = formatStreakRange(row.date, row.date);

    const values = document.createElement("span");
    values.className = "measurement-values";
    values.textContent = MEASUREMENT_FIELDS.filter((field) => row[field.key] !== null)
      .map((field) => `${field.label} ${cmToDisplay(row[field.key])}${lengthUnit()}`)
      .join(" · ");

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    // Its own class rather than .entry-action-icon: that one is only styled
    // under .entry-actions, so borrowing it here gave a full-width green
    // button where a 32px icon was wanted.
    delBtn.className = "measurement-del";
    delBtn.innerHTML = ICONS.x;
    delBtn.title = "Delete";
    delBtn.setAttribute("aria-label", `Delete measurements for ${row.date}`);
    delBtn.addEventListener("click", async () => {
      await fetch(`/api/body/measurements/${row.date}`, { method: "DELETE" });
      loadMeasurements();
    });

    item.append(date, values, delBtn);
    measurementList.appendChild(item);
  }
}

measurementToggle.addEventListener("click", () => {
  measurementForm.hidden = !measurementForm.hidden;
  if (measurementForm.hidden) return;
  measurementError.hidden = true;
  measurementDate.max = todayDateValue();
  measurementDate.value = todayDateValue();
  applyMeasurementUnits();
});

measurementCancel.addEventListener("click", () => {
  measurementForm.hidden = true;
});

measurementForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  measurementError.hidden = true;

  const body = { date: measurementDate.value };
  let any = false;
  for (const field of MEASUREMENT_FIELDS) {
    const input = document.getElementById(field.id);
    if (input.value === "") continue;
    body[field.key] = displayToCm(Number(input.value));
    any = true;
  }

  if (!any) {
    measurementError.textContent = "Enter at least one measurement.";
    measurementError.hidden = false;
    return;
  }

  try {
    const res = await fetch("/api/body/measurements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error ?? "Couldn't save that.");
    }
    for (const field of MEASUREMENT_FIELDS) document.getElementById(field.id).value = "";
    measurementForm.hidden = true;
    loadMeasurements();
  } catch (error) {
    measurementError.textContent = error.message ?? "Couldn't save that.";
    measurementError.hidden = false;
  }
});


// ── Progress photos ────────────────────────────────────────────────────────
const progressPhotoInput = document.getElementById("progress-photo-input");
const progressPhotoStatus = document.getElementById("progress-photo-status");
const progressPhotoError = document.getElementById("progress-photo-error");
const progressPhotoGrid = document.getElementById("progress-photo-grid");

async function loadProgressPhotos() {
  try {
    const res = await fetch("/api/body/photos");
    if (!res.ok) throw new Error();
    renderProgressPhotos(await res.json());
  } catch {
    renderProgressPhotos([]);
  }
}

function renderProgressPhotos(photos) {
  progressPhotoGrid.innerHTML = "";
  for (const photo of photos) {
    const figure = document.createElement("figure");
    figure.className = "progress-photo";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "progress-photo-btn";
    button.setAttribute("aria-label", `View photo from ${photo.date}`);
    const img = document.createElement("img");
    img.src = photo.imageUrl;
    img.alt = "";
    img.loading = "lazy";
    button.appendChild(img);
    button.addEventListener("click", () => openPhotoModal(photo.imageUrl, formatStreakRange(photo.date, photo.date)));

    const caption = document.createElement("figcaption");
    caption.textContent = formatStreakRange(photo.date, photo.date);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "progress-photo-del";
    delBtn.innerHTML = ICONS.x;
    delBtn.title = "Delete";
    delBtn.setAttribute("aria-label", `Delete photo from ${photo.date}`);
    delBtn.addEventListener("click", async () => {
      await fetch(`/api/body/photos/${photo.id}`, { method: "DELETE" });
      loadProgressPhotos();
    });

    figure.append(button, caption, delBtn);
    progressPhotoGrid.appendChild(figure);
  }
}

progressPhotoInput.addEventListener("change", async () => {
  const file = progressPhotoInput.files?.[0];
  if (!file) return;
  progressPhotoError.hidden = true;
  progressPhotoStatus.textContent = "Uploading…";

  const data = new FormData();
  data.append("photo", file);
  data.append("date", todayDateValue());

  try {
    const res = await fetch("/api/body/photos", { method: "POST", body: data });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error ?? "Couldn't save that photo.");
    }
    loadProgressPhotos();
  } catch (error) {
    progressPhotoError.textContent = error.message ?? "Couldn't save that photo.";
    progressPhotoError.hidden = false;
  } finally {
    progressPhotoInput.value = "";
    progressPhotoStatus.textContent = "Add a photo";
  }
});


// ── Eating window ──────────────────────────────────────────────────────────
// First meal to last meal. Every entry already carried a timestamp, so this
// needs nothing extra logged — it's a different reading of what's there.
const eatingWindowCard = document.getElementById("eating-window-card");
const windowAverage = document.getElementById("window-average");
const windowFirst = document.getElementById("window-first");
const windowLast = document.getElementById("window-last");
const windowNote = document.getElementById("window-note");

function minutesToClock(minutes) {
  if (minutes === null || minutes === undefined) return "—";
  const hours = Math.floor(minutes / 60) % 24;
  const mins = Math.round(minutes % 60);
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function minutesToDuration(minutes) {
  if (minutes === null || minutes === undefined) return "—";
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return mins === 0 ? `${hours}h` : `${hours}h ${mins}m`;
}

// ── Clumping logged items into a meal ───────────────────────────────────────
//
// Four things logged separately this morning are, between them, "usual
// breakfast". The server has been able to build a saved meal out of existing
// entries all along (POST /api/meals/from-entries) — nothing ever called it,
// so the only way to get a re-loggable meal was to type it out again from
// scratch.
//
// One selection mode, shared by the Today list and the diary, because they
// render the same rows from the same function.
let selectMode = false;
const selectedEntryIds = new Set();

const selectBar = document.getElementById("select-bar");
const selectCountEl = document.getElementById("select-count");
const selectCancelBtn = document.getElementById("select-cancel");
const selectSaveMealBtn = document.getElementById("select-save-meal");
const todaySelectToggle = document.getElementById("today-select-toggle");
const weekSelectToggle = document.getElementById("week-select-toggle");

function setSelectMode(on) {
  exitSelectMode(on);
  // Re-rendered rather than patched, so a row drawn while selecting gets its
  // checkbox and one drawn afterwards loses it, with no third state.
  refreshCurrentView();
}

/**
 * The state half of leaving (or entering) selection, without the re-render —
 * for callers like navTo that are about to redraw everything anyway.
 */
function exitSelectMode(on = false) {
  selectMode = on;
  selectedEntryIds.clear();
  document.body.classList.toggle("selecting", on);
  for (const toggle of [todaySelectToggle, weekSelectToggle]) {
    toggle.textContent = on ? "Done" : "Select";
  }
  renderSelectBar();
}

function toggleEntrySelected(id) {
  if (selectedEntryIds.has(id)) selectedEntryIds.delete(id);
  else selectedEntryIds.add(id);
  haptic();
  renderSelectBar();
  const row = document.querySelector(`.entry-row[data-id="${id}"]`);
  if (row) row.classList.toggle("entry-row--picked", selectedEntryIds.has(id));
}

function renderSelectBar() {
  const count = selectedEntryIds.size;
  selectBar.hidden = !selectMode || count === 0;
  selectCountEl.textContent = `${count} selected`;
  // One item is a favourite, not a meal — the food library already covers
  // re-logging a single thing in one tap.
  selectSaveMealBtn.disabled = count < 2;
  selectSaveMealBtn.title = count < 2 ? "Pick at least two items" : "";
  // Sharing one thing is a perfectly ordinary thing to want to do, though.
  selectShareBtn.disabled = count < 1;
}

todaySelectToggle.addEventListener("click", () => setSelectMode(!selectMode));
weekSelectToggle.addEventListener("click", () => setSelectMode(!selectMode));
selectCancelBtn.addEventListener("click", () => setSelectMode(false));

// ── Naming it ──
const saveMealSheet = document.getElementById("save-meal-sheet");
const saveMealSummary = document.getElementById("save-meal-summary");
const saveMealName = document.getElementById("save-meal-name");
const saveMealKindTemplate = document.getElementById("save-meal-kind-template");
const saveMealKindRecipe = document.getElementById("save-meal-kind-recipe");
const saveMealKindNote = document.getElementById("save-meal-kind-note");
const saveMealServingsRow = document.getElementById("save-meal-servings-row");
const saveMealServings = document.getElementById("save-meal-servings");
const saveMealError = document.getElementById("save-meal-error");
const saveMealConfirm = document.getElementById("save-meal-confirm");
const saveMealCancel = document.getElementById("save-meal-cancel");

let saveMealKind = "template";

function setSaveMealKind(kind) {
  saveMealKind = kind;
  saveMealKindTemplate.classList.toggle("meal-kind-btn--active", kind === "template");
  saveMealKindRecipe.classList.toggle("meal-kind-btn--active", kind === "recipe");
  saveMealKindNote.textContent = kind === "recipe"
    ? "A recipe makes several portions, and logs one portion at a time."
    : "A meal is eaten in one go and logs each item separately.";
  saveMealServingsRow.hidden = kind !== "recipe";
}

saveMealKindTemplate.addEventListener("click", () => setSaveMealKind("template"));
saveMealKindRecipe.addEventListener("click", () => setSaveMealKind("recipe"));
saveMealCancel.addEventListener("click", () => setModalOpen(saveMealSheet, false));

selectSaveMealBtn.addEventListener("click", () => {
  if (selectedEntryIds.size < 2) return;
  const rows = [...selectedEntryIds].map((id) => document.querySelector(`.entry-row[data-id="${id}"]`));
  const names = rows
    .map((row) => row?.querySelector(".entry-label")?.textContent?.trim())
    .filter(Boolean);

  saveMealError.hidden = true;
  saveMealName.value = "";
  setSaveMealKind("template");
  saveMealSummary.textContent = names.length
    ? `${selectedEntryIds.size} items: ${names.join(", ")}`
    : `${selectedEntryIds.size} items`;
  setModalOpen(saveMealSheet, true);
  saveMealName.focus();
});

saveMealConfirm.addEventListener("click", async () => {
  const name = saveMealName.value.trim();
  if (!name) {
    saveMealError.textContent = "Give it a name so you can find it later.";
    saveMealError.hidden = false;
    return;
  }

  saveMealConfirm.disabled = true;
  try {
    const res = await fetch("/api/meals/from-entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        kind: saveMealKind,
        servings: saveMealKind === "recipe" ? Number(saveMealServings.value) || 1 : 1,
        // Sorted, so the saved meal's items read in the order they were eaten
        // rather than the order they were tapped.
        entryIds: [...selectedEntryIds].sort((a, b) => a - b),
      }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that — please try again.");
    }
    setModalOpen(saveMealSheet, false);
    haptic();
    // Nothing was logged and nothing was removed — the entries stay exactly
    // where they are, and a re-loggable copy now exists alongside them.
    showToast(`Saved "${name}" — find it under Quick add`);
    setSelectMode(false);
    // Both, so the meal is there in the strip on Today and in the list under
    // Food without waiting for a reload.
    loadQuickAdd();
    loadMeals();
  } catch (error) {
    saveMealError.textContent = error.message;
    saveMealError.hidden = false;
  } finally {
    saveMealConfirm.disabled = false;
  }
});

// ── Sharing what you ate ────────────────────────────────────────────────────
//
// "Here's what I had, add it to yours" over WhatsApp used to mean typing it
// out at the other end. Picking a few rows and sharing them makes a link;
// whoever opens it sees the items and adds the lot to their own day in a tap.
//
// Only labels and figures cross — no photos, no notes, no times, no username.
const selectShareBtn = document.getElementById("select-share");

/**
 * Makes a link and hands it to the OS share sheet.
 *
 * One function for both ways in — a handful of diary rows, or a saved meal —
 * because everything after "what goes in it" is the same: make the share, try
 * the sheet, fall back to the clipboard. `body` is whichever shape the shares
 * endpoint wants; see src/routes/shares.ts.
 */
async function shareFood(body, { subject, message }) {
  const res = await fetch("/api/shares", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error();
  const share = await res.json();

  const text = `${message} ${share.url}`;
  // The OS share sheet is the whole point on a phone: it puts WhatsApp,
  // Messages and the rest one tap away. Copying is the fallback for a
  // desktop browser, or for someone who dismisses the sheet.
  if (navigator.share) {
    try {
      await navigator.share({ title: subject, text });
      return;
    } catch {
      // Dismissing the OS sheet is a normal thing to do, not a failure — the
      // link exists either way, so it goes to the clipboard instead.
    }
  }
  await copyShareLink(share.url);
}

selectShareBtn.addEventListener("click", async () => {
  if (selectedEntryIds.size === 0) return;
  selectShareBtn.disabled = true;
  try {
    await shareFood(
      { entryIds: [...selectedEntryIds].sort((a, b) => a - b) },
      { subject: "Food from my diary", message: "Here's what I had — tap to add it to your day:" },
    );
    setSelectMode(false);
  } catch {
    showToast("Couldn't make that link — please try again.");
  } finally {
    selectShareBtn.disabled = false;
  }
});

/**
 * Sends a saved meal, as its owner would log it.
 *
 * A recipe crosses as one portion rather than as the batch: "here's my chilli"
 * means the plate, and handing over an ingredient list at batch quantities
 * would be a different meal. The server decides that from the meal's own kind
 * (see src/savedMealRows.ts), so nothing about it is worked out twice.
 */
async function shareSavedMeal(meal) {
  await shareFood(
    { mealId: meal.id, servings: 1 },
    {
      subject: meal.name,
      message: `Here's my "${meal.name}" — tap to add it to your day:`,
    },
  );
}

async function copyShareLink(url) {
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link copied — it works for 14 days");
  } catch {
    // Clipboard access is refused often enough (an insecure origin, a locked
    // down browser) that failing silently would look like nothing happened.
    await appPrompt({
      title: "Copy this link",
      body: "Your browser wouldn't let the app copy it, so here it is to copy yourself. It works for 14 days.",
      value: url,
      label: "Link",
      confirmLabel: "Done",
      cancelLabel: null,
    });
  }
}

// ── Opening a link someone sent you ─────────────────────────────────────────
const shareItemsSheet = document.getElementById("share-items-sheet");
const shareItemsNote = document.getElementById("share-items-note");
const shareItemsList = document.getElementById("share-items-list");
const shareItemsTotal = document.getElementById("share-items-total");
const shareItemsError = document.getElementById("share-items-error");
const shareItemsAccept = document.getElementById("share-items-accept");
const shareItemsDismiss = document.getElementById("share-items-dismiss");

// Read once at startup: the token stays in hand across a sign-in, so someone
// who follows a link without an account can sign up and still land on it.
let pendingShareToken = shareTokenFromUrl();

function shareTokenFromUrl() {
  const match = window.location.pathname.match(/^\/s\/([A-Za-z0-9_-]+)$/);
  return match ? match[1] : null;
}

/**
 * Shows a received share, once there is somebody to show it to.
 *
 * Called after sign-in rather than on load, because accepting writes to the
 * recipient's own diary and there is no diary to write to until then.
 */
async function openPendingShare() {
  if (!pendingShareToken) return;
  const token = pendingShareToken;

  try {
    const res = await fetch(`/api/shares/${encodeURIComponent(token)}`);
    if (!res.ok) throw new Error("That link has expired or doesn't exist.");
    const share = await res.json();
    if (!share.items?.length) throw new Error("There's nothing in that link.");

    shareItemsError.hidden = true;
    shareItemsNote.textContent = share.title
      ? `${share.title} — ${share.items.length} ${share.items.length === 1 ? "item" : "items"}`
      : `${share.items.length} ${share.items.length === 1 ? "item" : "items"} someone shared with you.`;

    shareItemsList.innerHTML = "";
    let total = 0;
    for (const item of share.items) {
      total += item.kcal ?? 0;
      const row = document.createElement("div");
      row.className = "entry-row";
      const main = document.createElement("div");
      main.className = "entry-main";
      const label = document.createElement("div");
      label.className = "entry-label";
      label.textContent = item.label;
      main.appendChild(label);
      if (hasMacros(item)) {
        const macros = document.createElement("div");
        macros.className = "entry-macros";
        macros.textContent = macroLine(item);
        main.appendChild(macros);
      }
      const kcal = document.createElement("div");
      kcal.className = "entry-kcal";
      kcal.textContent = item.kcal === null ? "—" : `${item.kcal} kcal`;
      row.append(main, kcal);
      shareItemsList.appendChild(row);
    }
    shareItemsTotal.textContent = `Total: ${total.toLocaleString()} kcal`;
    setModalOpen(shareItemsSheet, true);
  } catch (error) {
    showToast(error.message || "Couldn't open that link.");
    clearPendingShare();
  }
}

/** Takes the token out of the URL so a refresh doesn't reopen a sheet that
 *  has already been answered. */
function clearPendingShare() {
  pendingShareToken = null;
  if (window.location.pathname.startsWith("/s/")) {
    window.history.replaceState({}, "", "/");
  }
}

shareItemsDismiss.addEventListener("click", () => {
  setModalOpen(shareItemsSheet, false);
  clearPendingShare();
});

shareItemsAccept.addEventListener("click", async () => {
  if (!pendingShareToken) return;
  shareItemsAccept.disabled = true;
  shareItemsError.hidden = true;
  try {
    const res = await fetch(`/api/shares/${encodeURIComponent(pendingShareToken)}/accept`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Their day and their tag choice, not the sender's — this is their
      // diary now.
      body: JSON.stringify({ date: loggingDate() ?? undefined, mealType: chosenMealTag() }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(typeof body.error === "string" ? body.error : "Couldn't add those — please try again.");
    }
    const created = await res.json();
    setModalOpen(shareItemsSheet, false);
    clearPendingShare();
    haptic();
    showToast(
      created.length === 1 ? "Added to your diary" : `${created.length} items added`,
      { actionLabel: "Undo", onAction: () => undoEntries(created.map((e) => e.id)) },
    );
    refreshCurrentView();
  } catch (error) {
    shareItemsError.textContent = error.message;
    shareItemsError.hidden = false;
  } finally {
    shareItemsAccept.disabled = false;
  }
});

// ── Where the calories go ───────────────────────────────────────────────────
//
// Tagging meals only earns its taps if it answers something. A day that lands
// 400 over is rarely 400 over everywhere — it is one meal that ran away — and
// this is the card that says which.
const mealBreakdownCard = document.getElementById("meal-breakdown-card");
const mealBreakdownRows = document.getElementById("meal-breakdown-rows");
const mealBreakdownNote = document.getElementById("meal-breakdown-note");

async function loadMealBreakdown() {
  try {
    const res = await fetch("/api/stats/meal-breakdown?days=30");
    if (!res.ok) throw new Error();
    renderMealBreakdown(await res.json());
  } catch {
    mealBreakdownCard.hidden = true;
  }
}

function renderMealBreakdown(data) {
  // One meal on its own is not a breakdown of anything.
  if (!data || data.meals.length < 2 || data.loggedDays < 3) {
    mealBreakdownCard.hidden = true;
    return;
  }
  mealBreakdownCard.hidden = false;
  mealBreakdownRows.innerHTML = "";

  // Bars are drawn against the biggest meal rather than the total, so the
  // shape of the comparison is visible even when one meal dominates.
  const biggest = Math.max(...data.meals.map((meal) => meal.avgKcalPerDayEaten));

  for (const meal of data.meals) {
    const row = document.createElement("div");
    row.className = "meal-breakdown-row";

    const head = document.createElement("div");
    head.className = "meal-breakdown-head";
    const name = document.createElement("span");
    name.className = "meal-breakdown-name";
    name.textContent = meal.label;
    const value = document.createElement("span");
    value.className = "meal-breakdown-value";
    value.textContent = `${meal.avgKcalPerDayEaten.toLocaleString()} kcal`;
    head.append(name, value);

    const track = document.createElement("div");
    track.className = "meal-breakdown-track";
    const fill = document.createElement("div");
    fill.className = "meal-breakdown-fill";
    fill.style.width = `${biggest === 0 ? 0 : Math.round((meal.avgKcalPerDayEaten / biggest) * 100)}%`;
    track.appendChild(fill);

    const sub = document.createElement("span");
    sub.className = "meal-breakdown-sub";
    // "on the days you had it" is the point of the figure above — an evening
    // averaging 900 across the days it happens is a different thing from one
    // averaging 900 across every day.
    sub.textContent = `${meal.share}% of everything logged · ${pluralDays(meal.daysEaten)}`;

    row.append(head, track, sub);
    mealBreakdownRows.appendChild(row);
  }

  mealBreakdownNote.textContent = data.tagged
    ? `Average per day you had it, over the last 30 days. ${pluralDays(data.loggedDays)} logged.`
    : `Average per day you had it, over the last 30 days — meals worked out from the time of day, since meal tags are off. ${pluralDays(data.loggedDays)} logged.`;
}

async function loadEatingWindow() {
  try {
    const res = await fetch("/api/stats/eating-window?days=30");
    if (!res.ok) throw new Error();
    renderEatingWindow(await res.json());
  } catch {
    eatingWindowCard.hidden = true;
  }
}

function renderEatingWindow(data) {
  // A window needs two meals to span; days with one entry are excluded
  // server-side, so a low count here means there's nothing to average yet.
  if (!data || data.daysMeasured < 3) {
    eatingWindowCard.hidden = true;
    return;
  }
  eatingWindowCard.hidden = false;
  windowAverage.textContent = minutesToDuration(data.avgWindowMin);
  windowFirst.textContent = minutesToClock(data.avgFirstMealMin);
  windowLast.textContent = minutesToClock(data.avgLastMealMin);
  windowNote.textContent = `Averaged over the ${pluralDays(data.daysMeasured)} in the last 30 with more than one entry.`;
}


// ── Sign-in & security ─────────────────────────────────────────────────────
// Everything here exists to answer one question the app previously couldn't:
// what do you do when you're locked out, or when a device with a live session
// is no longer yours?
const settingsEmail = document.getElementById("settings-email");
const settingsEmailNote = document.getElementById("settings-email-note");
const settingsEmailSave = document.getElementById("settings-email-save");
const settingsCurrentPassword = document.getElementById("settings-current-password");
const currentPasswordWrap = document.getElementById("current-password-wrap");
const settingsNewPassword = document.getElementById("settings-new-password");
const settingsPasswordSave = document.getElementById("settings-password-save");
const passwordSummary = document.getElementById("password-summary");
const googleLinkStatus = document.getElementById("google-link-status");
const googleLinkBtn = document.getElementById("google-link-btn");
const logoutEverywhereBtn = document.getElementById("logout-everywhere-btn");
const securityStatus = document.getElementById("security-status");
const securityError = document.getElementById("security-error");

let recoveryOptions = { email: false, google: false };

function showSecurityMessage(text, isError = false) {
  const target = isError ? securityError : securityStatus;
  const other = isError ? securityStatus : securityError;
  other.hidden = true;
  target.textContent = text;
  target.hidden = false;
}

function renderSecuritySection(user) {
  // A Google-only account has no current password to prove, so the field is
  // hidden and the action reads "Set a password" rather than "Change".
  currentPasswordWrap.hidden = !user.hasPassword;
  passwordSummary.textContent = user.hasPassword ? "Change password" : "Set a password";
  settingsPasswordSave.textContent = user.hasPassword ? "Update password" : "Set password";

  if (user.hasGoogle) {
    googleLinkStatus.textContent = "Google is linked to this account — you can always sign in that way.";
    googleLinkBtn.hidden = true;
  } else if (recoveryOptions.google) {
    googleLinkStatus.textContent = "Link a Google account so you can still get in without your password.";
    googleLinkBtn.hidden = false;
  } else {
    googleLinkStatus.textContent = "Google sign-in isn't set up on this server.";
    googleLinkBtn.hidden = true;
  }

  settingsEmailNote.textContent = recoveryOptions.email
    ? "Used only to send you a reset link if you forget your password."
    : "Email reset isn't set up on this server yet, so an address here is stored but unused.";
}

async function loadRecoveryOptions() {
  try {
    const res = await fetch("/api/auth/recovery-options");
    if (res.ok) recoveryOptions = await res.json();
  } catch {
    // Leave the defaults: both off, which reads as "no recovery configured"
    // — the honest answer when the server can't be reached.
  }
  if (currentUser) renderSecuritySection(currentUser);
}

settingsEmailSave.addEventListener("click", async () => {
  try {
    const res = await fetch("/api/auth/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: settingsEmail.value.trim() || null }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "Couldn't save that address.");
    currentUser = data;
    showSecurityMessage(settingsEmail.value.trim() ? "Recovery email saved." : "Recovery email removed.");
  } catch (error) {
    showSecurityMessage(error.message ?? "Couldn't save that address.", true);
  }
});

settingsPasswordSave.addEventListener("click", async () => {
  const newPassword = settingsNewPassword.value;
  if (newPassword.length < 8) {
    showSecurityMessage("Choose a password of at least 8 characters.", true);
    return;
  }
  try {
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPassword: settingsCurrentPassword.value || undefined,
        newPassword,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "Couldn't change your password.");
    settingsCurrentPassword.value = "";
    settingsNewPassword.value = "";
    // Changing a password signs every other device out, which is the point —
    // say so rather than letting it be a surprise.
    showSecurityMessage("Password updated. Any other device is now signed out.");
    if (currentUser) {
      currentUser = { ...currentUser, hasPassword: true };
      renderSecuritySection(currentUser);
    }
  } catch (error) {
    showSecurityMessage(error.message ?? "Couldn't change your password.", true);
  }
});

logoutEverywhereBtn.addEventListener("click", async () => {
  const ok = await appConfirm({
    title: "Sign out everywhere?",
    body: "Every device signed in to this account is signed out, including this one.",
    confirmLabel: "Sign out everywhere",
    danger: true,
  });
  if (!ok) return;
  await fetch("/api/auth/logout-everywhere", { method: "POST" });
  window.location.reload();
});


// ── Delete account ─────────────────────────────────────────────────────────
const deleteConfirmInput = document.getElementById("delete-confirm");
const deletePasswordWrap = document.getElementById("delete-password-wrap");
const deletePassword = document.getElementById("delete-password");
const deleteAccountBtn = document.getElementById("delete-account-btn");
const deleteError = document.getElementById("delete-error");

deleteAccountBtn.addEventListener("click", async () => {
  deleteError.hidden = true;
  if (deleteConfirmInput.value !== currentUser?.username) {
    deleteError.textContent = "Type your username exactly to confirm.";
    deleteError.hidden = false;
    return;
  }
  const ok = await appConfirm({
    title: "Delete your account?",
    body: "Every entry, weigh-in, measurement and photo goes with it. There is no undo.",
    confirmLabel: "Delete everything",
    danger: true,
  });
  if (!ok) return;

  try {
    const res = await fetch("/api/auth/me", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ confirm: deleteConfirmInput.value, password: deletePassword.value || undefined }),
    });
    if (!res.ok && res.status !== 204) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error ?? "Couldn't delete the account.");
    }
    window.location.href = "/";
  } catch (error) {
    deleteError.textContent = error.message ?? "Couldn't delete the account.";
    deleteError.hidden = false;
  }
});


// ── Diagnostics ────────────────────────────────────────────────────────────
// Errors used to go to stdout only, which on Fly rolls away — a WHOOP sync
// that started failing overnight left nothing to find in the morning.
const diagnosticsBackup = document.getElementById("diagnostics-backup");
const diagnosticsBackupBtn = document.getElementById("diagnostics-backup-btn");
const diagnosticsClearBtn = document.getElementById("diagnostics-clear-btn");
const diagnosticsErrors = document.getElementById("diagnostics-errors");
const diagnosticsError = document.getElementById("diagnostics-error");

const diagnosticsTimeFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

async function loadDiagnostics() {
  diagnosticsError.hidden = true;
  try {
    const res = await fetch("/api/diagnostics");
    if (!res.ok) throw new Error();
    renderDiagnostics(await res.json());
  } catch {
    diagnosticsBackup.textContent = "Couldn't read the diagnostics just now.";
    diagnosticsErrors.innerHTML = "";
  }
}

function renderDiagnostics(data) {
  const backup = data.backup ?? {};
  if (!backup.latest) {
    diagnosticsBackup.textContent = "No backup has run yet. One runs nightly at 03:30.";
  } else {
    const when = backup.latestAt ? diagnosticsTimeFmt.format(new Date(backup.latestAt)) : "an unknown time";
    const offsite = backup.offsite ? "copied to Google Drive" : "on this machine only — connect Drive for an off-box copy";
    diagnosticsBackup.textContent = `Last backup ${when} · ${backup.count} kept · ${offsite}.`;
  }

  diagnosticsErrors.innerHTML = "";
  if (!data.errors || data.errors.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No errors recorded.";
    diagnosticsErrors.appendChild(empty);
    return;
  }

  const heading = document.createElement("p");
  heading.className = "muted";
  heading.textContent = `${data.errorCount} recorded, most recent first:`;
  diagnosticsErrors.appendChild(heading);

  for (const error of data.errors) {
    const row = document.createElement("div");
    row.className = "diagnostics-row";

    const when = document.createElement("span");
    when.className = "diagnostics-when";
    when.textContent = diagnosticsTimeFmt.format(new Date(error.createdAt));

    const context = document.createElement("span");
    context.className = "diagnostics-context";
    context.textContent = error.context;

    const message = document.createElement("span");
    message.className = "diagnostics-message";
    message.textContent = error.message;

    row.append(when, context, message);
    diagnosticsErrors.appendChild(row);
  }
}

diagnosticsBackupBtn.addEventListener("click", async () => {
  diagnosticsError.hidden = true;
  diagnosticsBackupBtn.disabled = true;
  diagnosticsBackupBtn.textContent = "Backing up…";
  try {
    const res = await fetch("/api/diagnostics/backup", { method: "POST" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error ?? "The backup failed.");
    }
    await loadDiagnostics();
  } catch (error) {
    diagnosticsError.textContent = error.message ?? "The backup failed.";
    diagnosticsError.hidden = false;
  } finally {
    diagnosticsBackupBtn.disabled = false;
    diagnosticsBackupBtn.textContent = "Back up now";
  }
});

diagnosticsClearBtn.addEventListener("click", async () => {
  await fetch("/api/diagnostics/errors", { method: "DELETE" });
  loadDiagnostics();
});


// ── Forgotten password ─────────────────────────────────────────────────────
const authForgotBtn = document.getElementById("auth-forgot-btn");
const forgotForm = document.getElementById("forgot-form");
const forgotUsername = document.getElementById("forgot-username");
const forgotStatus = document.getElementById("forgot-status");
const forgotError = document.getElementById("forgot-error");
const forgotCancel = document.getElementById("forgot-cancel");
const resetForm = document.getElementById("reset-form");
const resetPassword = document.getElementById("reset-password");
const resetError = document.getElementById("reset-error");

function showForgotForm(show) {
  if (show) setAuthHeading("Reset your password", "We'll email you a link to set a new one.");
  else setAuthMode(authMode);
  forgotForm.hidden = !show;
  authForm.hidden = show;
  authForgotBtn.parentElement.hidden = show;
  authToggleBtn.parentElement.hidden = show;
  googleSigninBtn.hidden = show || !googleSigninBtn.dataset.ready;
  authDivider.hidden = show || !googleSigninBtn.dataset.ready;
  forgotStatus.hidden = true;
  forgotError.hidden = true;
}

authForgotBtn.addEventListener("click", () => showForgotForm(true));
forgotCancel.addEventListener("click", () => showForgotForm(false));

forgotForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  forgotError.hidden = true;
  forgotStatus.hidden = true;

  try {
    const res = await fetch("/api/auth/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: forgotUsername.value.trim() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "Couldn't send a reset link.");
    // Deliberately non-committal: the server answers the same way whether or
    // not the account exists, so the page mustn't claim more than it knows.
    forgotStatus.textContent =
      "If that account has a recovery email on file, a reset link is on its way. It's good for an hour.";
    forgotStatus.hidden = false;
  } catch (error) {
    forgotError.textContent = error.message ?? "Couldn't send a reset link.";
    forgotError.hidden = false;
  }
});

resetForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  resetError.hidden = true;

  const token = new URLSearchParams(window.location.search).get("reset");
  try {
    const res = await fetch("/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password: resetPassword.value }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "That reset link didn't work.");
    window.history.replaceState({}, "", "/");
    resetForm.hidden = true;
    showApp(data);
  } catch (error) {
    resetError.textContent = error.message ?? "That reset link didn't work.";
    resetError.hidden = false;
  }
});


// ── Bootstrap ──────────────────────────────────────────────────────────────
// Last, so every const above it is initialised before anything runs.
// Before checkAuth, so the code is off the URL and in hand whichever way
// the session resolves.
captureReferral();
checkAuth();
loadGoogleConfig();


// ── Week style ─────────────────────────────────────────────────────────────
// A whole-day week and a mid-day one are the same stored setting — the
// rollover time — so this is a presentation choice over one field rather than
// a second source of truth that could contradict the first.
const WEEKDAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function setWeekStyle(style) {
  weekStyle = style;
  weekStyleWhole.classList.toggle("meal-kind-btn--active", style === "whole");
  weekStyleTime.classList.toggle("meal-kind-btn--active", style === "time");
  weekTimeRow.hidden = style === "whole";
  refreshWeekStyleNote();
}

function refreshWeekStyleNote() {
  const startDay = WEEKDAY_NAMES[Number(settingsWeekday.value) || 0] ?? "Monday";
  const endDay = WEEKDAY_NAMES[(Number(settingsWeekday.value) + 6) % 7] ?? "Sunday";

  if (weekStyle === "whole") {
    weekStyleNote.textContent =
      `Your week runs ${startDay} to ${endDay} — seven whole days, and every day counts once.`;
    return;
  }
  const time = settingsTime.value || "17:00";
  weekStyleNote.textContent =
    `Your week runs ${startDay} ${time} to the following ${startDay} ${time}. It touches eight dates, `
    + `so both ${startDay}s count as half a day and a full week still totals seven.`;
}

weekStyleWhole.addEventListener("click", () => setWeekStyle("whole"));
weekStyleTime.addEventListener("click", () => {
  setWeekStyle("time");
  // Midnight in the time field would silently be a whole-day week, which is
  // the other option — nudge it to the original default instead.
  if (settingsTime.value === "00:00" || !settingsTime.value) settingsTime.value = "17:00";
  refreshWeekStyleNote();
});
settingsWeekday.addEventListener("change", refreshWeekStyleNote);
settingsTime.addEventListener("input", refreshWeekStyleNote);

/** The rollover time to save, which is what encodes the choice. */
function weekStartTimePayload() {
  if (weekStyle === "whole") return { weekStartHour: 0, weekStartMinute: 0 };
  const [hour, minute] = (settingsTime.value || "17:00").split(":").map(Number);
  return { weekStartHour: hour, weekStartMinute: minute };
}


// ── Macro target settings ──────────────────────────────────────────────────
// Two ways of expressing the same thing, because people genuinely think both
// ways: "180g of protein" is a fixed figure whatever the day looks like,
// while "30% protein" moves with the calorie target. Both are stored as
// given rather than converted to one canonical form — see src/macros.ts.
const macroModeOff = document.getElementById("macro-mode-off");
const macroModeGrams = document.getElementById("macro-mode-grams");
const macroModePercent = document.getElementById("macro-mode-percent");
const macroTargetsGrams = document.getElementById("macro-targets-grams");
const macroTargetsPercent = document.getElementById("macro-targets-percent");
const macroSummary = document.getElementById("macro-summary");
const macroWarning = document.getElementById("macro-warning");

const macroGramInputs = {
  protein: document.getElementById("macro-protein-g"),
  carbs: document.getElementById("macro-carbs-g"),
  fat: document.getElementById("macro-fat-g"),
};
const macroOpInputs = {
  protein: document.getElementById("macro-protein-op"),
  carbs: document.getElementById("macro-carbs-op"),
  fat: document.getElementById("macro-fat-op"),
};
const macroPctInputs = {
  protein: document.getElementById("macro-protein-pct"),
  carbs: document.getElementById("macro-carbs-pct"),
  fat: document.getElementById("macro-fat-pct"),
};

const KCAL_PER_GRAM = { protein: 4, carbs: 4, fat: 9 };

let macroMode = null;

function setMacroMode(mode) {
  macroMode = mode;
  macroModeOff.classList.toggle("meal-kind-btn--active", mode === null);
  macroModeGrams.classList.toggle("meal-kind-btn--active", mode === "grams");
  macroModePercent.classList.toggle("meal-kind-btn--active", mode === "percent");
  macroTargetsGrams.hidden = mode !== "grams";
  macroTargetsPercent.hidden = mode !== "percent";
  refreshMacroSummary();
}

function readMacroInputs(inputs) {
  const out = {};
  for (const key of ["protein", "carbs", "fat"]) {
    out[key] = inputs[key].value === "" ? null : Number(inputs[key].value);
  }
  return out;
}

/**
 * Live arithmetic under the fields, so you can see what a split actually
 * comes to before saving rather than finding out on the diary screen.
 */
function refreshMacroSummary() {
  macroWarning.hidden = true;

  if (macroMode === null) {
    macroSummary.textContent = "Macros are off — the diary tracks calories only.";
    macroSummary.hidden = false;
    return;
  }

  if (macroMode === "percent") {
    const pct = readMacroInputs(macroPctInputs);
    const total = (pct.protein ?? 0) + (pct.carbs ?? 0) + (pct.fat ?? 0);
    const calorieTarget = settingsCalorieTarget.value === "" ? null : Number(settingsCalorieTarget.value);

    if (!calorieTarget) {
      macroWarning.textContent = "Percentages need a daily calorie target to divide up — set one above first.";
      macroWarning.hidden = false;
      macroSummary.hidden = true;
      return;
    }
    if (total !== 100) {
      macroWarning.textContent = `Your percentages add up to ${total}%. They need to make 100%.`;
      macroWarning.hidden = false;
      macroSummary.hidden = true;
      return;
    }

    const grams = {
      protein: Math.round((calorieTarget * (pct.protein ?? 0)) / 100 / KCAL_PER_GRAM.protein),
      carbs: Math.round((calorieTarget * (pct.carbs ?? 0)) / 100 / KCAL_PER_GRAM.carbs),
      fat: Math.round((calorieTarget * (pct.fat ?? 0)) / 100 / KCAL_PER_GRAM.fat),
    };
    macroSummary.textContent = `That's ${grams.protein}g protein, ${grams.carbs}g carbs and ${grams.fat}g fat a day.`;
    macroSummary.hidden = false;
    return;
  }

  const grams = readMacroInputs(macroGramInputs);
  const tracked = ["protein", "carbs", "fat"].filter((key) => (grams[key] ?? 0) > 0);

  if (tracked.length === 0) {
    macroWarning.textContent = "Set at least one macro target, or switch macros off.";
    macroWarning.hidden = false;
    macroSummary.hidden = true;
    return;
  }

  // Read back as a sentence rather than as a kcal total: once the three can
  // be floors and ceilings, "these come to 2,060 kcal" describes a day that
  // may not exist. "Protein at least 180g, carbs at most 200g" is both true
  // and the thing worth checking before saving.
  const phrases = tracked.map(
    (key) => `${MACRO_LABELS[key].toLowerCase()} ${MACRO_OP_WORDS[macroOpInputs[key].value]} ${grams[key]}g`,
  );
  let text = `Tracking ${listToSentence(phrases)}.`;

  const untracked = ["protein", "carbs", "fat"].filter((key) => !tracked.includes(key));
  if (untracked.length > 0) {
    text += ` ${listToSentence(untracked.map((key) => MACRO_LABELS[key]))} won't be tracked.`;
  }

  // The kcal figure is only a real total when every target is an "about"
  // figure — a floor plus a ceiling doesn't describe one.
  const allAbout = tracked.every((key) => macroOpInputs[key].value === "eq");
  if (allAbout && untracked.length === 0) {
    const kcal = tracked.reduce((sum, key) => sum + (grams[key] ?? 0) * KCAL_PER_GRAM[key], 0);
    text += ` That's ${kcal.toLocaleString()} kcal.`;
    const calorieTarget = settingsCalorieTarget.value === "" ? null : Number(settingsCalorieTarget.value);
    if (calorieTarget && Math.abs(kcal - calorieTarget) >= 100) {
      const diff = kcal - calorieTarget;
      // Not an error — plenty of people set targets that don't reconcile with
      // their calorie goal on purpose. Worth pointing out, not blocking.
      text += diff > 0
        ? ` ${diff.toLocaleString()} more than your calorie target.`
        : ` ${Math.abs(diff).toLocaleString()} kcal of your target left unallocated.`;
    }
  }

  macroSummary.textContent = text;
  macroSummary.hidden = false;
}

function listToSentence(items) {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

macroModeOff.addEventListener("click", () => setMacroMode(null));
macroModeGrams.addEventListener("click", () => setMacroMode("grams"));
macroModePercent.addEventListener("click", () => setMacroMode("percent"));

for (const input of [...Object.values(macroGramInputs), ...Object.values(macroPctInputs)]) {
  input.addEventListener("input", refreshMacroSummary);
}
for (const select of Object.values(macroOpInputs)) {
  select.addEventListener("change", refreshMacroSummary);
}
settingsCalorieTarget.addEventListener("input", refreshMacroSummary);

document.getElementById("macro-preset-balanced").addEventListener("click", () => {
  macroPctInputs.protein.value = 30;
  macroPctInputs.carbs.value = 40;
  macroPctInputs.fat.value = 30;
  refreshMacroSummary();
});
document.getElementById("macro-preset-high-protein").addEventListener("click", () => {
  macroPctInputs.protein.value = 40;
  macroPctInputs.carbs.value = 35;
  macroPctInputs.fat.value = 25;
  refreshMacroSummary();
});

function populateMacroSettings(user) {
  // A stored 0 means the same as blank — untracked — so it shows as blank
  // rather than as a target of nothing.
  macroGramInputs.protein.value = user.proteinTargetG || "";
  macroGramInputs.carbs.value = user.carbsTargetG || "";
  macroGramInputs.fat.value = user.fatTargetG || "";
  // Sensible defaults for anyone who had targets before operators existed,
  // and for a first visit: protein is nearly always a floor, fat a ceiling.
  macroOpInputs.protein.value = user.proteinOp ?? "min";
  macroOpInputs.carbs.value = user.carbsOp ?? "max";
  macroOpInputs.fat.value = user.fatOp ?? "max";
  macroPctInputs.protein.value = user.proteinPct ?? "";
  macroPctInputs.carbs.value = user.carbsPct ?? "";
  macroPctInputs.fat.value = user.fatPct ?? "";
  setMacroMode(user.macroMode ?? null);
}

/** The macro fields of the settings PATCH body. */
function macroSettingsPayload() {
  if (macroMode === null) return { macroMode: null };
  if (macroMode === "percent") {
    const pct = readMacroInputs(macroPctInputs);
    return {
      macroMode: "percent",
      proteinPct: pct.protein ?? 0,
      carbsPct: pct.carbs ?? 0,
      fatPct: pct.fat ?? 0,
    };
  }
  const grams = readMacroInputs(macroGramInputs);
  return {
    macroMode: "grams",
    // Null, not 0: a blank field means "don't track this one", and the diary
    // leaves it off entirely rather than showing a target of nothing.
    proteinTargetG: grams.protein || null,
    carbsTargetG: grams.carbs || null,
    fatTargetG: grams.fat || null,
    proteinOp: macroOpInputs.protein.value,
    carbsOp: macroOpInputs.carbs.value,
    fatOp: macroOpInputs.fat.value,
  };
}


// ── The rest of the label ──────────────────────────────────────────────────
//
// Three settings that belong together: which figures a row shows, whether a
// carb figure means total or net, and targets for the four nutrients that
// aren't energy macros. See src/nutrients.ts for why those four can't just
// join the macros.

const nutrientShowRow = document.getElementById("nutrient-show-row");
const carbModeTotalBtn = document.getElementById("carb-mode-total");
const carbModeNetBtn = document.getElementById("carb-mode-net");

const nutrientGramInputs = {
  fibre: document.getElementById("nutrient-fibre-g"),
  sugar: document.getElementById("nutrient-sugar-g"),
  satFat: document.getElementById("nutrient-satfat-g"),
  salt: document.getElementById("nutrient-salt-g"),
};
const nutrientOpInputs = {
  fibre: document.getElementById("nutrient-fibre-op"),
  sugar: document.getElementById("nutrient-sugar-op"),
  satFat: document.getElementById("nutrient-satfat-op"),
  salt: document.getElementById("nutrient-salt-op"),
};

const ketoOffBtn = document.getElementById("keto-off");
const ketoOnBtn = document.getElementById("keto-on");

/** The starting ceiling, matching DEFAULT_KETO_NET_CARB_LIMIT_G on the server. */
const KETO_DEFAULT_LIMIT_G = 20;

let chosenShowFields = ["protein", "carbs", "fat"];
let carbMode = "total";
let ketoMode = false;

function setCarbMode(mode) {
  carbMode = mode === "net" ? "net" : "total";
  carbModeTotalBtn.classList.toggle("meal-kind-btn--active", carbMode === "total");
  carbModeNetBtn.classList.toggle("meal-kind-btn--active", carbMode === "net");
  renderNutrientShowRow();
}

carbModeTotalBtn.addEventListener("click", () => setCarbMode("total"));
carbModeNetBtn.addEventListener("click", () => setCarbMode("net"));

/**
 * The keto switch, which is four settings at once.
 *
 * The same changes the server makes when it sees ketoMode go true (see
 * src/keto.ts) are made to the form here as well, so the controls below show
 * what is about to be saved rather than their stale values. Turning it off
 * changes nothing else, on either side.
 */
function setKetoMode(on, { applySettings = true } = {}) {
  ketoMode = Boolean(on);
  ketoOffBtn.classList.toggle("meal-kind-btn--active", !ketoMode);
  ketoOnBtn.classList.toggle("meal-kind-btn--active", ketoMode);
  if (!ketoMode || !applySettings) return;

  setMacroMode("grams");
  macroOpInputs.carbs.value = "max";
  if (!macroGramInputs.carbs.value) macroGramInputs.carbs.value = String(KETO_DEFAULT_LIMIT_G);
  setCarbMode("net");
  for (const field of ["netCarbs", "fibre"]) {
    if (!chosenShowFields.includes(field)) {
      chosenShowFields = DIARY_FIELDS.filter((f) => f === field || chosenShowFields.includes(f));
    }
  }
  renderNutrientShowRow();
  // Setting an input's value in script fires no input event, so the sentence
  // under the fields would otherwise still be complaining about the targets
  // this just filled in.
  refreshMacroSummary();
}

ketoOffBtn.addEventListener("click", () => setKetoMode(false));
ketoOnBtn.addEventListener("click", () => setKetoMode(true));

/**
 * The toggles for what a row shows.
 *
 * Turning the last one off is refused rather than allowed: a row with no
 * figures under it is what "off" already looks like, and an empty diary line
 * would read as a bug. Net carbs is only offered in net mode — outside it the
 * figure would be a column nobody asked to count.
 */
function renderNutrientShowRow() {
  nutrientShowRow.innerHTML = "";
  const offered = DIARY_FIELDS.filter((field) => field !== "netCarbs" || carbMode === "net");

  for (const field of offered) {
    const on = chosenShowFields.includes(field);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nutrient-show-btn${on ? " nutrient-show-btn--on" : ""}`;
    btn.textContent = FIELD_NAMES[field];
    btn.setAttribute("aria-pressed", String(on));
    btn.addEventListener("click", () => {
      if (on) {
        if (chosenShowFields.length === 1) {
          showToast("Keep at least one — that's what turning them all off would look like.");
          return;
        }
        chosenShowFields = chosenShowFields.filter((f) => f !== field);
      } else {
        chosenShowFields = DIARY_FIELDS.filter((f) => f === field || chosenShowFields.includes(f));
      }
      renderNutrientShowRow();
    });
    nutrientShowRow.appendChild(btn);
  }
}

function populateNutrientSettings(user) {
  chosenShowFields = Array.isArray(user.nutrientsShown) && user.nutrientsShown.length > 0
    ? DIARY_FIELDS.filter((field) => user.nutrientsShown.includes(field))
    : ["protein", "carbs", "fat"];
  setCarbMode(user.carbMode ?? "total");
  // Reflecting what is stored, not switching anything on — the settings keto
  // implies are already in the values this form was just populated with.
  setKetoMode(user.ketoMode === true, { applySettings: false });

  // A stored 0 means untracked, same as the macro targets, so it shows blank.
  nutrientGramInputs.fibre.value = user.fibreTargetG || "";
  nutrientGramInputs.sugar.value = user.sugarTargetG || "";
  nutrientGramInputs.satFat.value = user.satFatTargetG || "";
  nutrientGramInputs.salt.value = user.saltTargetG || "";
  // Fibre is the only one of the four anybody is trying to reach.
  nutrientOpInputs.fibre.value = user.fibreOp ?? "min";
  nutrientOpInputs.sugar.value = user.sugarOp ?? "max";
  nutrientOpInputs.satFat.value = user.satFatOp ?? "max";
  nutrientOpInputs.salt.value = user.saltOp ?? "max";
}

/** The nutrient fields of the settings PATCH body. */
function nutrientSettingsPayload() {
  const grams = (key) =>
    nutrientGramInputs[key].value === "" ? null : Number(nutrientGramInputs[key].value) || null;

  return {
    nutrientsShown: chosenShowFields,
    carbMode,
    ketoMode,
    fibreTargetG: grams("fibre"),
    sugarTargetG: grams("sugar"),
    satFatTargetG: grams("satFat"),
    saltTargetG: grams("salt"),
    fibreOp: nutrientOpInputs.fibre.value,
    sugarOp: nutrientOpInputs.sugar.value,
    satFatOp: nutrientOpInputs.satFat.value,
    saltOp: nutrientOpInputs.salt.value,
  };
}


// ── Macro averages on the Stats screen ─────────────────────────────────────
const macroStatsCard = document.getElementById("macro-stats-card");
const macroStatsWindow = document.getElementById("macro-stats-window");
const macroStatsNote = document.getElementById("macro-stats-note");
const macroAvgProtein = document.getElementById("macro-avg-protein");
const macroAvgCarbs = document.getElementById("macro-avg-carbs");
const macroAvgFat = document.getElementById("macro-avg-fat");

async function loadMacroStats() {
  try {
    const res = await fetch("/api/stats/macros?days=7");
    if (!res.ok) throw new Error();
    renderMacroStats(await res.json());
  } catch {
    macroStatsCard.hidden = true;
  }
}

function renderMacroStats(data) {
  if (!data?.targets || data.daysComplete === 0) {
    macroStatsCard.hidden = true;
    return;
  }
  macroStatsCard.hidden = false;
  macroStatsWindow.textContent = "last 7 days";

  macroAvgProtein.textContent = data.averages.protein === null ? "—" : `${Math.round(data.averages.protein)}g`;
  macroAvgCarbs.textContent = data.averages.carbs === null ? "—" : `${Math.round(data.averages.carbs)}g`;
  macroAvgFat.textContent = data.averages.fat === null ? "—" : `${Math.round(data.averages.fat)}g`;

  const described = ["protein", "carbs", "fat"]
    .map((key) => (data.targets.targets?.[key] ? `${MACRO_LABELS[key].toLowerCase()} ${MACRO_OP_WORDS[data.targets.targets[key].op]} ${data.targets.targets[key].grams}g` : null))
    .filter(Boolean);
  const parts = described.length > 0 ? [`Against ${listToSentence(described)}.`] : [];
  // Says which days the average is actually over, since days with a
  // pre-macro entry on them are excluded rather than counted as low.
  parts.push(
    data.daysComplete === data.daysLogged
      ? `Averaged over ${pluralDays(data.daysComplete)}.`
      : `Averaged over the ${pluralDays(data.daysComplete)} where every entry had a breakdown, of ${data.daysLogged} logged.`,
  );
  macroStatsNote.textContent = parts.join(" ");
}


// ── Today ──────────────────────────────────────────────────────────────────
// The screen the app opens on: what today looks like so far, and the fastest
// route to adding to it. Everything here comes from one call — this is the
// first thing anyone sees, and five round trips means five chances to render
// half a page.
const todayDateEl = document.getElementById("today-date");
const todayKcalEl = document.getElementById("today-kcal");
const todayRemaining = document.getElementById("today-remaining");
const todayRemainingCaption = document.getElementById("today-remaining-caption");
const todayBurn = document.getElementById("today-burn");
const todayBurnCaption = document.getElementById("today-burn-caption");
const todayNet = document.getElementById("today-net");
const todayNetCaption = document.getElementById("today-net-caption");
const todayPending = document.getElementById("today-pending");
const todayInsightsCard = document.getElementById("today-insights-card");
const todayInsightsList = document.getElementById("today-insights");
const todayBodyCard = document.getElementById("today-body-card");
const todayBodyGrid = document.getElementById("today-body-grid");
const todayRecoveryCell = document.getElementById("today-recovery-cell");
const todayRecovery = document.getElementById("today-recovery");
const todaySleepCell = document.getElementById("today-sleep-cell");
const todaySleep = document.getElementById("today-sleep");
const todayEntryList = document.getElementById("today-entry-list");
const todayEntryCount = document.getElementById("today-entry-count");

// ── The day's number ────────────────────────────────────────────────────────
// Arriving at the screen counts to the figure. Updating in place — you just logged something and are watching — gets
// a short tween from where it was instead: replaying the whole count every
// time food is saved would put a second and a half between the tap and the
// number, several times a day.
const RING_INTRO_MS = 900;
const RING_UPDATE_MS = 450;
// The easing from the reference component, which is a slow-in/slow-out with a
// long tail — it lands rather than stops.
const RING_EASE = [0.43, 0.13, 0.23, 0.96];

let ringIntroPending = true;
let ringShownKcal = 0;
let ringAnimId = null;

/** cubic-bezier(x1, y1, x2, y2) as CSS defines it, solved for y at time t. */
function cubicBezier([x1, y1, x2, y2]) {
  const curve = (a, b, t) => {
    const u = 1 - t;
    return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t;
  };
  return (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    // Newton-Raphson for the parameter that puts the curve at time t, then
    // read its y. Eight passes is well past converged at this precision.
    let guess = t;
    for (let i = 0; i < 8; i += 1) {
      const x = curve(x1, x2, guess) - t;
      const u = 1 - guess;
      const dx = 3 * u * u * x1 + 6 * u * guess * (x2 - x1) + 3 * guess * guess * (1 - x2);
      if (Math.abs(dx) < 1e-6) break;
      guess -= x / dx;
    }
    return curve(y1, y2, guess);
  };
}

const easeRing = cubicBezier(RING_EASE);

function paintDayNumber(kcal) {
  todayKcalEl.textContent = Math.round(kcal).toLocaleString();
}

/** `from` is where to start on arrival: what the day allowed, so it counts down. */
function countTo(to, from) {
  if (ringAnimId) cancelAnimationFrame(ringAnimId);
  const intro = ringIntroPending;
  ringIntroPending = false;
  const start = intro ? from : ringShownKcal;
  ringShownKcal = to;
  if (prefersLessMotion() || start === to) {
    paintDayNumber(to);
    return;
  }
  const duration = intro ? RING_INTRO_MS : RING_UPDATE_MS;
  const started = performance.now();
  const step = (now) => {
    const t = Math.min(1, Math.max(0, (now - started) / duration));
    paintDayNumber(start + (to - start) * easeRing(t));
    ringAnimId = t < 1 ? requestAnimationFrame(step) : null;
  };
  paintDayNumber(start);
  ringAnimId = requestAnimationFrame(step);
}

async function loadToday() {
  try {
    await flushPendingDelete();
    const query = todayViewDate ? `?date=${encodeURIComponent(todayViewDate)}` : "";
    const res = await fetch(`/api/stats/today${query}`);
    if (!res.ok) throw new Error();
    renderToday(await res.json());
    if (pendingDayStep) {
      playStep([todayDateEl, document.querySelector("#today-screen .today-hero"), document.getElementById("today-entries-section"), todayExerciseSection], pendingDayStep);
    }
  } catch {
    // Offline or a failed call: the banner already says so, and blanking the
    // screen would throw away the last good numbers for no gain.
  }
  settleFirstLoad(todayScreen);
  pendingDayStep = null;
  loadQuickAdd();
  loadWhatNow();
}

// "Wednesday 10 September" as the server sends it, split so the weekday can
// lead and the date can step back behind it — one line, two levels, rather
// than a single tracked-out run of capitals where nothing is the headline.
// The day you are actually on gets named rather than dated, because "Today"
// is what you'd call it and it's the answer to the only question the header
// is being asked.
function renderDayLabel(label, isToday) {
  todayDateEl.textContent = "";
  todayDateEl.classList.toggle("today-date--today", isToday === true);

  const space = label.indexOf(" ");
  const day = document.createElement("span");
  day.className = "today-date-day";
  const rest = document.createElement("span");
  rest.className = "today-date-rest";

  if (space === -1) {
    day.textContent = label;
  } else if (isToday === true) {
    // "Today" over the whole date, weekday included: the header has a second
    // line now, and the weekday is what "today" is usually checked against.
    day.textContent = "Today";
    rest.textContent = ` ${label}`;
  } else {
    day.textContent = label.slice(0, space);
    rest.textContent = ` ${label.slice(space + 1)}`;
  }
  todayDateEl.append(day, rest);
}

// Today's date is known before the server answers, so the header says it
// from the start instead of sitting blank. Same shape as the server's label;
// the server's own replaces it the moment it lands.
renderDayLabel(
  new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date()),
  true,
);

function renderToday(data) {
  renderDayLabel(data.label, data.isToday !== false);
  currentTodayDate = data.date;
  viewingToday = data.isToday !== false;
  renderDayNav(data);

  todayEntriesHeading.textContent = viewingToday ? "Logged today" : "Logged that day";

  const eaten = data.kcal.eaten ?? 0;

  renderDayHero(data, eaten);

  // Always what was logged, never "kcal left". The three lines are a sum now —
  // what the day is measured against, what went in, and the difference — and a
  // middle line showing the answer to the third would make the other two look
  // like they didn't add up. What's left leads the card above them.
  todayRemaining.textContent = eaten.toLocaleString();
  todayRemainingCaption.textContent = viewingToday ? "logged today" : "logged";

  // The burn figure is whichever of the three the user picked — measured by a
  // tracker, their daily target, or the height-and-weight estimate — and the
  // caption underneath always names the one actually used. A whole-day
  // estimate is never labelled "burned so far".
  const burn = data.kcal.burn ?? { kcal: data.kcal.measuredBurn, source: "measured", caption: "burned so far", netCaption: "net so far" };
  todayBurn.textContent = burn.kcal === null ? "—" : burn.kcal.toLocaleString();
  todayBurnCaption.textContent = burn.caption;
  currentBurnChoice = burn.chosen ?? "measured";

  if (burn.kcal === null) {
    todayNet.textContent = "—";
    todayNetCaption.textContent = "net";
  } else {
    const net = eaten - burn.kcal;
    todayNet.textContent = `${net > 0 ? "+" : net < 0 ? "−" : ""}${Math.abs(Math.round(net)).toLocaleString()}`;
    todayNetCaption.textContent = burn.netCaption;
  }
  // Nothing to measure against at all: swap the dashes for the way to fix it.
  const noTarget = burn.kcal === null && burn.source === "none";
  document.getElementById("today-no-target").hidden = !noTarget;
  document.querySelector("#today-screen .today-hero").classList.toggle("today-hero--no-target", noTarget);
  // Green is for a finished day that went well. Being 2,200 under at breakfast
  // isn't doing well, it's breakfast.
  const wentWell = !viewingToday && burn.kcal !== null && eaten <= burn.kcal && !isLightDay(eaten, burn.kcal);
  todayNet.className = `today-stat-value${burn.kcal !== null && eaten > burn.kcal ? " today-stat-value--over" : wentWell ? " today-stat-value--under" : ""}`;

  if (data.kcal.pendingEntries > 0) {
    const n = data.kcal.pendingEntries;
    todayPending.textContent = `${n} ${n === 1 ? "entry" : "entries"} couldn't be estimated and ${n === 1 ? "isn't" : "aren't"} counted — tap the pencil on ${n === 1 ? "its" : "each"} row to add kcal.`;
    todayPending.hidden = false;
  } else {
    todayPending.hidden = true;
  }

  // The target bar and macro rows are the same component the week summary
  // used to carry; they live here now, where today's numbers belong.
  renderMacroToday({ kcal: eaten, macros: data.macros.eaten, nutrients: data.nutrients });

  // What comes next (see loadJourney) decides whether the target card may show.
  if (!data.isToday) targetReviewCard.hidden = true;
  void loadJourney(data);

  renderKeto(data.keto ?? null);
  renderFasting(data);

  renderTodayBody(data.whoop);
  renderTodayInsights(data.insights);
  renderTodayEntries(data.entries);
  renderTodayExercise(data.exercises, viewingToday);
  renderWater(data.waterMl ?? 0);
  renderTodayNote(data.note);
}

// ── The day, as a bar ───────────────────────────────────────────────────────
const dayBar = document.getElementById("day-bar");
const dayBarMark = document.getElementById("day-bar-mark");
const dayCaption = document.getElementById("day-caption");
const dayFootText = document.getElementById("day-foot-text");
const dayNote = document.getElementById("day-note");
const dayDetails = document.getElementById("day-details");
const dayDetailsToggle = document.getElementById("day-details-toggle");
// Today's figures as last drawn, for what is said underneath them.
let dayBasis = null;
let dayEaten = 0;

/** Mirrors isLightDay() in src/journey.ts, which carries the reasoning. */
const LIGHT_SHARE = 0.6;
const isLightDay = (kcal, against) => against !== null && kcal > 0 && kcal < Math.min(against * LIGHT_SHARE, 1500);

/**
 * The number is what's left, because that is the question somebody opens this
 * with. A target first; then for a finished day the burn a tracker measured;
 * then the estimate. Never "burned so far" for a day still going, which would
 * have had the figure for breakfast say you were already over.
 */
function renderDayHero(data, eaten) {
  const k = data.kcal;
  const against = k.target ?? (viewingToday ? null : k.measuredBurn) ?? k.reference ?? null;
  const basis = against === null ? null : Math.round(against);
  dayBasis = basis;
  dayEaten = eaten;
  const gap = basis === null ? eaten : Math.abs(basis - eaten);
  const over = basis !== null && eaten > basis;
  const light = !viewingToday && isLightDay(eaten, basis);

  countTo(light ? eaten : gap, basis ?? 0);
  todayKcalEl.classList.toggle("day-number--over", over);
  dayCaption.textContent =
    basis === null || light ? (viewingToday ? "kcal logged today" : "kcal logged")
    : over ? (viewingToday ? "kcal over today" : "kcal over")
    : viewingToday ? "kcal left today" : eaten === 0 ? "kcal, nothing logged" : "kcal under";
  dayFootText.textContent = basis === null ? "" : `${eaten.toLocaleString()} eaten of ${basis.toLocaleString()}`;

  dayNote.hidden = !light;
  if (light) dayNote.textContent = "A light day. If something's missing, it's never too late to add it.";
  renderDayBar(data.entries ?? [], basis);
}

/**
 * A piece for each thing eaten, as wide as its calories. Pieces are kept
 * between draws, so logging something drops one new piece in and the rest
 * shuffle up, rather than the whole bar being redrawn.
 */
function renderDayBar(entries, basis) {
  dayBar.hidden = basis === null;
  if (basis === null) return;
  const eaten = entries.reduce((sum, e) => sum + (e.kcal ?? 0), 0);
  const scale = Math.max(basis, eaten) || 1;
  const old = new Map([...dayBar.querySelectorAll(".day-piece")].map((el) => [el.dataset.id, el]));
  const sameDay = dayBar.dataset.date === String(currentTodayDate);
  dayBar.dataset.date = String(currentTodayDate);
  let at = 0;
  let fresh = 0;
  for (const entry of entries) {
    if (!entry.kcal) continue;
    const id = String(entry.id);
    let piece = old.get(id);
    old.delete(id);
    if (!piece) {
      piece = document.createElement("span");
      piece.dataset.id = id;
      piece.className = "day-piece day-piece--new";
      piece.style.setProperty("--i", String(sameDay ? 0 : fresh));
      fresh += 1;
      piece.addEventListener("animationend", () => piece.classList.remove("day-piece--new"), { once: true });
      dayBar.appendChild(piece);
    }
    piece.style.left = `${(at / scale) * 100}%`;
    piece.style.width = `${(entry.kcal / scale) * 100}%`;
    // The part of this piece that is past the target, if any of it is.
    const cross = Math.max(0, Math.min(1, (basis - at) / entry.kcal));
    piece.style.setProperty("--cross", `${(cross * 100).toFixed(1)}%`);
    at += entry.kcal;
  }
  for (const piece of old.values()) piece.remove();
  dayBarMark.hidden = eaten <= basis;
  dayBarMark.style.left = `${(basis / scale) * 100}%`;
}

function setDayDetails(open) {
  dayDetails.classList.toggle("day-details--open", open);
  dayDetails.inert = !open;
  dayDetailsToggle.setAttribute("aria-expanded", String(open));
}
dayDetailsToggle.addEventListener("click", () => {
  const open = dayDetailsToggle.getAttribute("aria-expanded") !== "true";
  haptic();
  setDayDetails(open);
  try { localStorage.setItem("dayDetails", open ? "1" : "0"); } catch { /* just not remembered */ }
});
setDayDetails((() => { try { return localStorage.getItem("dayDetails") === "1"; } catch { return false; } })());

// ── The long view, and one thing to do next ─────────────────────────────────
// See src/journey.ts for what is counted and why.
const journeyEl = document.getElementById("journey");
const journeyLead = document.getElementById("journey-lead");
const journeySub = document.getElementById("journey-sub");
const journeyDays = document.getElementById("journey-days");
const journeyCount = document.getElementById("journey-count");
const nextStepEl = document.getElementById("next-step");
const nextStepGo = document.getElementById("next-step-go");
const nextStepSkip = document.getElementById("next-step-skip");
const WEIGH_SKIP_KEY = "weighInSkippedOn";
let journeyRequest = 0;

const dayMonth = (key) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" }).format(new Date(`${key}T12:00:00`));

async function fetchJourney() {
  const res = await fetch("/api/stats/journey");
  if (!res.ok) throw new Error();
  return res.json();
}

async function loadJourney(day) {
  const request = (journeyRequest += 1);
  let journey = null;
  try {
    if (day.isToday) journey = await fetchJourney();
  } catch {
    // Offline, or it failed: the day itself is already on the screen.
  }
  if (request !== journeyRequest) return;
  journeyEl.hidden = !journey || (!journey.weight && journey.daysLoggedEver === 0);
  if (!journey) {
    nextStepEl.hidden = true;
    return;
  }
  renderJourney(journey);
  renderDayNote(journey);
  const step = renderNextStep(journey);
  // An invitation to eat less has no business on a day that went over, or
  // beside a welcome back. It keeps until a day it can be thought about.
  if (step || journey.returning || (dayBasis !== null && dayEaten > dayBasis)) targetReviewCard.hidden = true;
  else loadTargetReview();
}

function renderJourney(journey) {
  const { weight, lastWeek, daysLogged7 } = journey;
  if (weight && weight.lostKg > 0) {
    journeyLead.textContent = `${kgToDisplay(weight.lostKg)} ${weightUnit()} down`;
    journeySub.textContent = weight.toGoal >= 1
      ? "You reached your goal"
      : `since ${dayMonth(weight.startDate)}${weight.toGoal ? `, ${Math.round(weight.toGoal * 100)}% there` : ""}`;
  } else if (weight) {
    journeyLead.textContent = `${kgToDisplay(weight.latestKg)} ${weightUnit()}`;
    journeySub.textContent = `weighed ${dayMonth(weight.latestDate)}`;
  } else {
    journeyLead.textContent = `${journey.daysLoggedEver} ${journey.daysLoggedEver === 1 ? "day" : "days"} logged`;
    journeySub.textContent = "Add your weight to see how far you've come";
  }

  const had = new Set([...journeyDays.children].filter((el) => el.classList.contains("journey-day--on")).map((el) => el.dataset.date));
  const first = journeyDays.childElementCount === 0;
  journeyDays.replaceChildren(...lastWeek.map(({ date, logged }) => {
    const dot = document.createElement("span");
    dot.className = "journey-day";
    dot.dataset.date = date;
    dot.classList.toggle("journey-day--on", logged);
    // Only the day just earned moves.
    dot.classList.toggle("journey-day--new", logged && !first && !had.has(date));
    return dot;
  }));
  journeyCount.textContent = `${daysLogged7} of 7 days`;
  journeyEl.setAttribute("aria-label", `${journeyLead.textContent}, ${journeySub.textContent}. Logged ${daysLogged7} of the last 7 days. Open Stats.`);
}
journeyEl.addEventListener("click", () => {
  haptic();
  navTo("stats");
});

/** After a big day, the week it belongs to: what is actually true, and enough. */
function renderDayNote({ balance }) {
  const over = dayBasis !== null && dayEaten > dayBasis;
  dayNote.hidden = !over;
  if (!over) return;
  dayNote.textContent = balance && balance.kcal <= 0
    ? `Your last ${balance.days} days are still ${Math.abs(balance.kcal).toLocaleString()} under overall. Tomorrow's a normal day.`
    : "One day doesn't undo the others. Tomorrow's a normal day, nothing to make up.";
}

function renderNextStep(journey) {
  const { weight } = journey;
  let skipped = null;
  try { skipped = localStorage.getItem(WEIGH_SKIP_KEY); } catch { /* ask again */ }
  const askWeight = journey.weighInDue
    && !(skipped && Date.now() - new Date(`${skipped}T00:00:00`).getTime() < 7 * 24 * 60 * 60 * 1000);

  let step = null;
  if (journey.returning) {
    step = {
      title: "Welcome back",
      body: `${weight && weight.lostKg > 0
        ? `You were ${kgToDisplay(weight.lostKg)} ${weightUnit()} down when you last weighed in, and that work still counts. `
        : ""}There's nothing to catch up on. Just pick up from today.`,
      go: "Log something",
      run: () => openLogSheet(),
      skip: journey.weighInDue ? "Weigh in" : null,
      runSkip: () => openLogSheet({ mode: "weight", focus: true }),
    };
  } else if (askWeight) {
    step = {
      title: "Time for a weigh-in",
      body: `Last one was ${kgToDisplay(weight.latestKg)} ${weightUnit()} on ${dayMonth(weight.latestDate)}. Whatever it says, it's one point on a line.`,
      go: "Weigh in",
      run: () => openLogSheet({ mode: "weight", focus: true }),
      skip: "Not this week",
      runSkip: () => {
        try { localStorage.setItem(WEIGH_SKIP_KEY, todayDateKey()); } catch { /* asks again next time */ }
        leaveRow(nextStepEl);
      },
    };
  }

  nextStepEl.hidden = !step;
  if (!step) return false;
  document.getElementById("next-step-title").textContent = step.title;
  document.getElementById("next-step-body").textContent = step.body;
  nextStepGo.textContent = step.go;
  nextStepGo.onclick = () => { haptic(); step.run(); };
  nextStepSkip.hidden = !step.skip;
  nextStepSkip.textContent = step.skip ?? "";
  nextStepSkip.onclick = () => { haptic(); step.runSkip(); };
  return true;
}

function leaveRow(el) {
  if (prefersLessMotion()) {
    el.hidden = true;
    return;
  }
  el.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 180, easing: "ease-in" })
    .finished.then(() => { el.hidden = true; }, () => { el.hidden = true; });
}

// ── A milestone ─────────────────────────────────────────────────────────────
const milestoneEl = document.getElementById("milestone");

/** Which one is the server's business (milestoneFor in src/journey.ts). */
function showMilestone({ kind, value }) {
  document.getElementById("milestone-title").textContent = kind === "percent"
    ? `${value}% of you, gone`
    : `${kgToDisplay(value)} ${weightUnit()} down`;
  document.getElementById("milestone-body").textContent = kind === "percent"
    ? `You've lost ${value}% of the weight you started with. That's enough to make a real difference.`
    : "That's not luck. That's all the ordinary days adding up.";
  const burst = milestoneEl.querySelector(".milestone-burst");
  burst.replaceChildren(...Array.from({ length: 14 }, (_, i) => {
    const bit = document.createElement("i");
    bit.style.setProperty("--a", `${(i / 14) * 360}deg`);
    bit.style.setProperty("--d", `${84 + (i % 3) * 18}px`);
    return bit;
  }));
  setModalOpen(milestoneEl, true);
  haptic([18, 60, 28]);
  document.getElementById("milestone-close").focus({ preventScroll: true });
}
const closeMilestone = () => setModalOpen(milestoneEl, false);
document.getElementById("milestone-close").addEventListener("click", closeMilestone);
milestoneEl.addEventListener("click", (event) => { if (event.target === milestoneEl) closeMilestone(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !milestoneEl.hidden) closeMilestone(); });

// ── Roughly ─────────────────────────────────────────────────────────────────
// The gap in a diary is rarely the meal somebody couldn't look up. It is the
// one they couldn't face describing. A share of the day's target by meal, so a
// "normal dinner" is a normal one for this person.
const ROUGH_MEALS = { breakfast: 0.22, lunch: 0.3, dinner: 0.37, snack: 0.1 };
const ROUGH_SIZES = { light: 0.65, normal: 1, big: 1.5 };
const roughButtons = [...document.querySelectorAll("[data-rough]")];

function roughMeal() {
  const chosen = chosenMealTag();
  if (chosen) return chosen;
  const hour = new Date().getHours();
  // The same hours as inferMealType() in src/mealType.ts, which files it.
  return hour >= 4 && hour < 11 ? "breakfast" : hour >= 11 && hour < 15 ? "lunch" : hour >= 17 && hour < 22 ? "dinner" : "snack";
}
const roughKcal = (size) =>
  Math.round(((currentUser?.dailyCalorieTarget ?? dayBasis ?? 2000) * ROUGH_MEALS[roughMeal()] * ROUGH_SIZES[size]) / 10) * 10;

function renderRough() {
  const meal = roughMeal();
  document.getElementById("rough-meal").textContent = `a ${mealTagName(meal).toLowerCase()}`;
  for (const btn of roughButtons) btn.querySelector("small").textContent = `${roughKcal(btn.dataset.rough).toLocaleString()} kcal`;
}
for (const btn of roughButtons) {
  btn.addEventListener("click", async () => {
    const size = btn.dataset.rough;
    const meal = roughMeal();
    const names = { light: "Light", normal: "Normal", big: "Big" };
    formError.hidden = true;
    for (const b of roughButtons) b.disabled = true;
    try {
      const res = await fetch("/api/entries/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ label: `${names[size]} ${mealTagName(meal).toLowerCase()} (roughly)`, kcal: roughKcal(size) }],
          source: "manual",
          date: loggingDate(),
          mealType: chosenMealTag(),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof body.error === "string" ? body.error : "Couldn't save that.");
      closeLogSheet();
      haptic();
      showToast("Close enough. Saved.", { actionLabel: "Undo", onAction: () => undoEntries(body.map((entry) => entry.id)) });
      await refreshCurrentView();
    } catch (error) {
      formError.textContent = isNetworkFailure(error) ? "You're offline. Type it instead and it'll be saved for later." : error.message;
      formError.hidden = false;
    } finally {
      for (const b of roughButtons) b.disabled = false;
    }
  });
}

let currentTodayDate = null;

// ── Stepping through days ───────────────────────────────────────────────────
// Null means today. Set to a YYYY-MM-DD key while looking back at an earlier
// day; the arrows mirror the week nav on the diary so the two read the same.
let todayViewDate = null;
// Which way the last step through the days went; see playStep().
let pendingDayStep = null;
// Whether the screen is showing today, which several captions depend on.
let viewingToday = true;
// "Tue 2 Sep" for the day on screen, for the log button to name it.
let todayShortLabel = "";

const todayEntriesHeading = document.getElementById("today-entries-heading");

const dayPrevBtn = document.getElementById("day-prev");
const dayNextBtn = document.getElementById("day-next");
const dayPastNote = document.getElementById("day-past-note");
const dayBackToTodayBtn = document.getElementById("day-back-to-today");

/**
 * Whether to offer "Count toward: this week / last week", and reset it if not.
 *
 * It is only a real question when logging onto today, on the one day of the
 * week where today could belong to either side of the rollover, on a week that
 * doesn't start at midnight. A day you are looking back at falls in exactly
 * one week, so the choice means nothing there — but the row was only ever set
 * by the week screen's render, so it sat there on past days showing a choice
 * that did nothing. Leaving "last week" selected under a hidden row would be
 * worse than showing it: the next entry would file itself into the wrong week.
 */
function updateLogWeekRow() {
  const todayJsDay = new Date().getDay();
  const hide =
    !viewingToday
    || todayJsDay !== (userWeekStartWeekday + 1) % 7
    || (userWeekStartHour === 0 && userWeekStartMinute === 0);
  logWeekRow.hidden = hide;
  if (hide && logToLastWeek) {
    logToLastWeek = false;
    logWeekCurrentBtn.classList.add("log-week-btn--active");
    logWeekLastBtn.classList.remove("log-week-btn--active");
  }
}

function renderDayNav(data) {
  // The server decides how far forward you can go, so the day can never be
  // stepped into the future even if the device clock disagrees.
  dayNextBtn.disabled = !data.nextDate;
  dayPrevBtn.dataset.date = data.previousDate ?? "";
  dayNextBtn.dataset.date = data.nextDate ?? "";

  // Logging used to always write to now, so on an earlier day the form said
  // one thing and did another and was hidden rather than fixed. It writes to
  // the day on screen now, so it stays — with the note above it saying which
  // day that is, and the button saying so too.
  const past = !data.isToday;
  todayShortLabel = data.shortLabel ?? "";
  dayPastNote.hidden = !past;
  form.hidden = false;
  submitBtn.textContent = submitLabel();
  logLauncherLabel.textContent = past ? `What did you eat on ${todayShortLabel || "that day"}?` : "What did you eat?";
  renderMealTagRow();
  // Water is still today-only: it is a running count for the current day
  // rather than a timestamped entry, so there is nothing to write it onto.
  waterCard.hidden = past;
  updateLogWeekRow();
}

/**
 * The day any new entry should land on: null for today, a YYYY-MM-DD key while
 * looking back. Every log path sends this, so what the screen is showing and
 * what a tap writes to can't come apart.
 */
function loggingDate() {
  return viewingToday ? null : currentTodayDate;
}

function goToDay(key) {
  if (!key) return;
  // Keys are YYYY-MM-DD, so they compare as dates.
  if (currentTodayDate) pendingDayStep = key < currentTodayDate ? "back" : "forward";
  todayViewDate = key;
  ringIntroPending = true;
  haptic();
  loadToday();
}

dayPrevBtn.addEventListener("click", () => goToDay(dayPrevBtn.dataset.date));
dayNextBtn.addEventListener("click", () => goToDay(dayNextBtn.dataset.date));
dayBackToTodayBtn.addEventListener("click", () => {
  todayViewDate = null;
  pendingDayStep = "forward";
  ringIntroPending = true;
  haptic();
  loadToday();
});

function renderTodayBody(whoop) {
  const hasRecovery = whoop?.recoveryScore != null;
  const hasSleep = whoop?.sleepMinutes != null;
  todayBodyCard.hidden = !hasRecovery && !hasSleep;

  // One tile takes the whole row rather than half of it. A lone figure with an
  // equal-sized hole beside it reads as something that failed to load.
  todayBodyGrid.classList.toggle("balance-grid--single", hasRecovery !== hasSleep);

  todayRecoveryCell.hidden = !hasRecovery;
  if (hasRecovery) {
    todayRecovery.textContent = `${whoop.recoveryScore}%`;
    // WHOOP's own bands, so the colour means the same here as it does in
    // their app rather than being a second opinion.
    todayRecovery.className =
      whoop.recoveryScore >= 67 ? "balance-number recovery--high"
      : whoop.recoveryScore >= 34 ? "balance-number recovery--mid"
      : "balance-number recovery--low";
  }

  todaySleepCell.hidden = !hasSleep;
  if (hasSleep) todaySleep.textContent = formatSleepDuration(whoop.sleepMinutes);

  // The server has just gone back to WHOOP for a figure that wasn't there yet.
  // One look back a few seconds later picks it up, rather than the card sitting
  // on "nothing" until the next scheduled sync hours later. Once only — if it
  // still isn't scored, it isn't scored.
  if (whoop?.refreshing) {
    clearTimeout(whoopRecheckTimer);
    whoopRecheckTimer = setTimeout(() => {
      if (!todayViewDate) loadToday();
    }, WHOOP_RECHECK_MS);
  }
}

const WHOOP_RECHECK_MS = 9000;
let whoopRecheckTimer = null;

// ── What still fits ─────────────────────────────────────────────────────────
//
// The card that answers "I've got 640 kcal and 48g of protein left — what can
// I have?" from the user's own library. Fetched separately from /api/stats/today
// rather than folded into it: it reads the whole entry history and every saved
// meal, and the screen shouldn't wait on that to paint the ring.
//
// Only ever about today. Paged back to an earlier day the question doesn't
// mean anything, so the card comes off the screen entirely.

const whatNowCard = document.getElementById("what-now-card");
const whatNowToggle = document.getElementById("what-now-toggle");
const whatNowChevron = document.getElementById("what-now-chevron");
const whatNowBody = document.getElementById("what-now-body");
const whatNowRoom = document.getElementById("what-now-room");
const whatNowBasis = document.getElementById("what-now-basis");
const whatNowNote = document.getElementById("what-now-note");
const whatNowList = document.getElementById("what-now-list");
const whatNowSkipped = document.getElementById("what-now-skipped");

whatNowChevron.innerHTML = ICONS.chevronDown;

// Shut on arrival, opened on a tap — the Today screen has enough on it, and
// this is a question you ask rather than an answer you always want in the way.
// Answering it reads the whole diary and every saved meal, so nothing is
// fetched until it's actually asked for; once open it refreshes with the rest
// of the screen.
let whatNowOpen = false;

function setWhatNowOpen(open) {
  whatNowOpen = open;
  whatNowBody.hidden = !open;
  whatNowToggle.setAttribute("aria-expanded", String(open));
  whatNowCard.classList.toggle("what-now-card--open", open);
  if (open) loadWhatNow();
  else whatNowRoom.textContent = "Tap to see what's left of today";
}

whatNowToggle.addEventListener("click", () => {
  haptic();
  setWhatNowOpen(!whatNowOpen);
});

async function loadWhatNow() {
  if (todayViewDate) {
    whatNowCard.hidden = true;
    return;
  }
  whatNowCard.hidden = false;
  if (!whatNowOpen) return;
  try {
    const res = await fetch("/api/stats/what-now");
    if (!res.ok) throw new Error();
    renderWhatNow(await res.json());
  } catch {
    // Offline or a failed call. This card is an extra, so it just stays as it
    // was rather than replacing good numbers with an error.
  }
}

function renderWhatNow(data) {
  whatNowList.innerHTML = "";
  whatNowSkipped.hidden = true;

  whatNowCard.hidden = false;

  whatNowRoom.textContent = data.remainingKcal === null
    ? "Nothing to measure against yet"
    : data.remainingKcal > 0
      ? `${data.remainingKcal.toLocaleString()} kcal left`
      : `${Math.abs(data.remainingKcal).toLocaleString()} kcal over`;

  renderWhatNowBasis(data);

  if (!data.available) {
    whatNowNote.hidden = false;
    whatNowNote.textContent = whatNowEmptyText(data);
    return;
  }

  // A ceiling that's already been passed can't be respected by anything, so
  // the list changes meaning — say so rather than letting it look like these
  // still fit.
  if (data.breachedCeilings.length > 0) {
    const names = listToSentence(data.breachedCeilings.map((key) => (MACRO_LABELS[key] ?? key).toLowerCase()));
    whatNowNote.hidden = false;
    whatNowNote.textContent = `You're already past your ${names} target for today, so these are the ones with the least ${names} that fit the calories left.`;
  } else {
    whatNowNote.hidden = true;
  }

  for (const suggestion of data.suggestions) {
    whatNowList.appendChild(whatNowRow(suggestion));
  }

  if (data.skippedForMissingMacros > 0) {
    const n = data.skippedForMissingMacros;
    whatNowSkipped.hidden = false;
    whatNowSkipped.textContent = `${n} ${n === 1 ? "food has" : "foods have"} no macro breakdown, so ${n === 1 ? "it isn't" : "they aren't"} included. Add the figures in the food library to bring ${n === 1 ? "it" : "them"} in.`;
  }
}

/**
 * Shows the working. The room left is measured against what the whole day is
 * expected to burn, not against what a tracker has recorded so far — you go on
 * burning calories until you go to bed, and a part-day figure would make the
 * evening look hundreds of calories tighter than it is. Saying where the
 * number came from is what stops it looking arbitrary.
 */
const BURN_SOURCE_WORDS = {
  "measured-average": "your measured average",
  adaptive: "your learned burn",
  formula: "estimated",
  target: "your target",
};

function renderWhatNowBasis(data) {
  const burn = data.expectedBurn;
  if (!burn) {
    whatNowBasis.hidden = true;
    return;
  }
  const source = BURN_SOURCE_WORDS[burn.baseSource] ?? "daily burn";
  const exercise = burn.exerciseKcal > 0 ? ` + ${burn.exerciseKcal.toLocaleString()} exercise` : "";

  whatNowBasis.hidden = false;
  whatNowBasis.textContent =
    `${data.eatenKcal.toLocaleString()} eaten of ${burn.kcal.toLocaleString()} expected to burn today ` +
    `(${source}${exercise}).`;
}

function whatNowEmptyText(data) {
  switch (data.reason) {
    case "no-reference":
      // Vanishing would leave someone tapping a card that disappears. Saying
      // what is missing is a thing they can act on.
      return "Add your height, weight and age — or a daily calorie target — in Settings, and this can work out what still fits.";
    case "no-room":
      return "You've already eaten what today is expected to burn, so there's nothing left to fit anything into.";
    case "empty-library":
      return "Nothing to suggest yet — log a few meals and they'll start showing up here.";
    case "macros-unknown":
      return "None of your foods have a macro breakdown yet, so there's nothing to measure against today's macro targets. Add the figures in the food library and they'll show up here.";
    default:
      return data.skippedForMissingMacros > 0
        ? "Nothing in your library fits what's left of today's calories and macros. Some foods are missing their macro breakdown, so they weren't considered."
        : "Nothing in your library fits what's left of today's calories and macros.";
  }
}

/**
 * One suggestion, two lines.
 *
 * It was three: name, a full macro breakdown, then a sentence. Six of those
 * stacked is a wall of text on a card whose whole job is to be glanced at, and
 * the breakdown is a line nobody reads here — it's in the sheet the Log button
 * opens, where it matters. So the calories move up beside the name, and what's
 * left underneath is the one clause that answers "why this one".
 */
function whatNowRow(suggestion) {
  const row = document.createElement("li");
  row.className = "what-now-row";

  const main = document.createElement("div");
  main.className = "what-now-main";

  const top = document.createElement("span");
  top.className = "what-now-top";

  const label = document.createElement("span");
  label.className = "what-now-label";
  label.textContent = suggestion.label;

  const kcal = document.createElement("span");
  kcal.className = "what-now-kcal";
  kcal.textContent = `${suggestion.kcal.toLocaleString()} kcal`;

  top.append(label, kcal);
  main.appendChild(top);

  const why = document.createElement("span");
  why.className = "what-now-why";
  why.textContent = suggestion.why;
  // The full breakdown is one long-press away for anyone who wants it, without
  // taking a line on every row for everyone who doesn't.
  if (hasMacros(suggestion)) why.title = macroLine(suggestion);
  main.appendChild(why);

  row.appendChild(main);

  const log = document.createElement("button");
  log.type = "button";
  log.className = "what-now-log";
  log.textContent = "Log";
  log.addEventListener("click", () => logSuggestion(suggestion, log));
  row.appendChild(log);

  return row;
}

/**
 * Writes every part of a suggestion, then offers the same Undo the quick-add
 * strip does — a pair logged in one tap has to come back out in one tap too.
 */
async function logSuggestion(suggestion, button) {
  if (button.disabled) return;
  button.disabled = true;

  const savedIds = [];
  try {
    for (const part of suggestion.parts) {
      const res = part.kind === "meal"
        ? await fetch(`/api/meals/${part.mealId}/log`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            // The card costs a meal per serving, so one serving is what it
            // offered and one serving is what it logs.
            body: JSON.stringify({ servings: 1, date: loggingDate() ?? undefined, mealType: chosenMealTag() }),
          })
        : await fetch("/api/foods/log", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ labelKey: part.labelKey, date: loggingDate() ?? undefined, mealType: chosenMealTag() }),
          });
      if (!res.ok) throw new Error("log failed");
      const created = await res.json();
      savedIds.push(...(Array.isArray(created) ? created.map((e) => e.id) : [created.id]));
    }
  } catch {
    button.disabled = false;
    showToast("Couldn't log that — please try again.");
    return;
  }

  flashSaved(button);
  haptic();
  showToast(savedIds.length === 1 ? "Logged" : `${savedIds.length} items logged`, {
    actionLabel: "Undo",
    onAction: () => undoEntries(savedIds),
  });
  await refreshCurrentView();
}

// ── What the day is measured against ────────────────────────────────────────
//
// Three figures have a claim on the top slot of the Today card, and which one
// is right depends on the person: a tracker's measured burn, the daily calorie
// target, or the height-and-weight estimate. The choice lives on the account
// (see src/burnSource.ts, which also decides what each is honestly called).
//
// Offered in two places on purpose — a cog beside the figures, for the moment
// you are looking at them and wondering, and in Settings, where someone who
// remembers the option exists will go looking for it.
//
// Each label is a noun phrase naming the figure itself, so the three read as
// three versions of the same slot rather than three sentences to compare.
const BURN_CHOICES = [
  {
    key: "measured",
    label: "My tracker's burn",
    note: "Total calories burned, according to your fitness tracker — building throughout the day.",
  },
  {
    key: "target",
    label: "My calorie target",
    note: "Your calorie target as set by you in your settings.",
  },
  {
    key: "estimate",
    label: "My estimated burn",
    note: "Your estimated calories burned based on your height, weight and age. This is the default setting if no tracker connected or target set.",
  },
];

let currentBurnChoice = "measured";

const burnSettingsBtn = document.getElementById("burn-settings-btn");
document.getElementById("today-set-target").addEventListener("click", () => openSettingsSection(settingsCalorieTarget));
const burnModal = document.getElementById("burn-modal");
const burnCloseBtn = document.getElementById("burn-close-btn");
const burnChoicesEl = document.getElementById("burn-choices");
const settingsBurnChoicesEl = document.getElementById("settings-burn-choices");

burnSettingsBtn.innerHTML = ICONS.cog;
burnSettingsBtn.addEventListener("click", () => {
  renderBurnChoices();
  setModalOpen(burnModal, true);
});
burnCloseBtn.addEventListener("click", () => { setModalOpen(burnModal, false); });
burnModal.addEventListener("click", (event) => {
  if (event.target === burnModal) setModalOpen(burnModal, false);
});

function renderBurnChoices() {
  for (const container of [burnChoicesEl, settingsBurnChoicesEl]) {
    if (!container) continue;
    container.innerHTML = "";
    for (const choice of BURN_CHOICES) {
      container.appendChild(burnChoiceRow(choice, container === burnChoicesEl));
    }
  }
}

function burnChoiceRow(choice, closeAfter) {
  const on = choice.key === currentBurnChoice;

  const row = document.createElement("button");
  row.type = "button";
  row.className = "burn-choice";
  row.classList.toggle("burn-choice--on", on);
  row.setAttribute("aria-pressed", String(on));

  const text = document.createElement("span");
  text.className = "burn-choice-text";

  const label = document.createElement("span");
  label.className = "burn-choice-label";
  label.textContent = choice.label;

  const note = document.createElement("span");
  note.className = "burn-choice-note";
  note.textContent = choice.note;

  text.append(label, note);

  // A tick, not just a tinted border: which one is on has to survive being read
  // quickly, on a phone, in daylight.
  const mark = document.createElement("span");
  mark.className = "burn-choice-mark";
  mark.setAttribute("aria-hidden", "true");
  if (on) mark.innerHTML = ICONS.check;

  row.append(text, mark);
  row.addEventListener("click", () => chooseBurnSource(choice.key, closeAfter));
  return row;
}

async function chooseBurnSource(key, closeAfter) {
  currentBurnChoice = key;
  renderBurnChoices();
  haptic();
  try {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ burnSource: key }),
    });
    if (!res.ok) throw new Error();
    if (currentUser) currentUser.burnSource = key;
    if (closeAfter) setModalOpen(burnModal, false);
    loadToday();
  } catch {
    showToast("Couldn't save that — please try again.");
  }
}

// ── The day's note ──────────────────────────────────────────────────────────
// The same note the diary has always carried per day, on the day it is about.
// Context like "away with work" or "first week back running" is written on the
// day it happens, not hunted down in a list afterwards.
const todayNoteCard = document.getElementById("today-note-card");
const todayNoteInput = document.getElementById("today-note-input");
const todayNoteSave = document.getElementById("today-note-save");
const todayNoteStatus = document.getElementById("today-note-status");

// What the server has, so the Save button only appears once there is something
// to save — a button that does nothing is worse than no button.
let savedNote = "";

function renderTodayNote(note) {
  savedNote = note ?? "";
  // Never overwrite something half-typed with the value from a background
  // refresh.
  if (document.activeElement !== todayNoteInput) todayNoteInput.value = savedNote;
  todayNoteSave.hidden = todayNoteInput.value.trim() === savedNote;
  todayNoteStatus.hidden = !savedNote;
  todayNoteStatus.textContent = savedNote ? "Saved" : "";
}

todayNoteInput.addEventListener("input", () => {
  todayNoteSave.hidden = todayNoteInput.value.trim() === savedNote;
  todayNoteStatus.hidden = true;
});

todayNoteSave.addEventListener("click", async () => {
  const note = todayNoteInput.value.trim();
  todayNoteSave.disabled = true;
  try {
    const res = await fetch("/api/days/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: currentTodayDate, note }),
    });
    if (!res.ok) throw new Error();
    savedNote = note;
    flashSaved(todayNoteSave);
    haptic();
    // The diary screen shows the same notes, so its copy has to move too.
    if (note) dayNotes.set(currentTodayDate, note);
    else dayNotes.delete(currentTodayDate);
    setTimeout(() => renderTodayNote(note), 1100);
  } catch {
    showToast("Couldn't save that note — please try again.");
  }
  todayNoteSave.disabled = false;
});

function renderTodayInsights(insights) {
  todayInsightsList.innerHTML = "";
  if (!insights || insights.length === 0) {
    todayInsightsCard.hidden = true;
    return;
  }
  todayInsightsCard.hidden = false;
  for (const insight of insights) {
    const li = document.createElement("li");
    li.textContent = insight.text;
    todayInsightsList.appendChild(li);
  }
}

function renderTodayEntries(entries) {
  todayEntryList.innerHTML = "";
  todayEntryCount.textContent = entries.length === 0
    ? ""
    : `${entries.length} ${entries.length === 1 ? "item" : "items"}`;
  // One item is enough to be worth sharing, even though it takes two to make
  // a meal.
  todaySelectToggle.hidden = entries.length === 0;

  if (entries.length === 0) {
    todayEntryList.appendChild(emptyState(
      ICONS.utensils,
      viewingToday ? "Nothing logged yet today" : "Nothing was logged that day",
      viewingToday ? "Type what you ate above and it lands here." : "Anything you log now goes on this day.",
    ));
    return;
  }
  // Reuses the diary's own row, so editing, repeating, deleting and the
  // photo thumbnail all behave identically in both places.
  //
  // With meal tags on the day reads as meals rather than as one flat list,
  // which is the point of tagging in the first place. Untagged items go last,
  // under their own heading, so nothing is hidden by not having a tag.
  if (!mealTagsOn()) {
    todayEntryList.classList.remove("meal-grouped");
    appendEntries(entries, todayEntryList);
    return;
  }
  // Grouped, so each row's own tag would only repeat the heading above it.
  // The chip earns its place on the diary screen, where the day is one flat
  // list and nothing else says which meal a row belongs to.
  todayEntryList.classList.add("meal-grouped");

  for (const slot of [...MEAL_TAG_SLOTS, null]) {
    const inSlot = entries.filter((entry) => entryMealType(entry) === slot);
    if (inSlot.length === 0) continue;

    const heading = document.createElement("div");
    heading.className = "meal-group-heading";
    const name = document.createElement("span");
    name.textContent = slot ? mealTagName(slot) : "Untagged";
    const total = document.createElement("span");
    total.className = "meal-group-total";
    // Only the items that have a figure, so a group holding one unestimated
    // entry doesn't quietly report a total that leaves it out.
    const kcal = inSlot.reduce((sum, entry) => sum + (entry.kcal ?? 0), 0);
    total.textContent = `${kcal.toLocaleString()} kcal`;
    heading.append(name, total);
    todayEntryList.appendChild(heading);

    appendEntries(inSlot, todayEntryList);
  }
}


// ── The log sheet ───────────────────────────────────────────────────────────
//
// Logging is the thing this app is for, and it used to be a form two screens
// down one tab. It is a sheet now, over whichever tab you are on: the + beside
// the tab bar opens it, and so does the box on Today. There is one of each
// form, so a half-typed meal is still there if you close it and come back.

const logSheet = document.getElementById("log-sheet");
const logSheetTitle = document.getElementById("log-sheet-title");
const logFab = document.getElementById("log-fab");
const logLauncherLabel = document.getElementById("log-launcher-label");
const logLauncherUsual = document.getElementById("log-launcher-usual");
const logModeButtons = [...document.querySelectorAll("[data-log-mode]")];
const logWeightForm = document.getElementById("log-weight-form");
const logWeightInput = document.getElementById("log-weight");
const logWeightLast = document.getElementById("log-weight-last");
const logWeightSave = document.getElementById("log-weight-save");
const logWeightError = document.getElementById("log-weight-error");
const LOG_FORMS = { food: form, exercise: exerciseForm, weight: logWeightForm };
const LOG_FIELDS = { food: textInput, exercise: exerciseText, weight: logWeightInput };
let logMode = "food";
// Settles when the usuals on the sheet are the current ones.
let quickAddReady = Promise.resolve();

function setLogMode(mode) {
  logMode = mode;
  for (const [name, el] of Object.entries(LOG_FORMS)) el.hidden = name !== mode;
  for (const btn of logModeButtons) {
    const active = btn.dataset.logMode === mode;
    btn.classList.toggle("stats-tab-btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  // Only food can be written onto an earlier day; the other two are about now,
  // so the title doesn't promise a day they won't use.
  const past = mode === "food" && !viewingToday;
  logSheetTitle.textContent = past ? `Log to ${todayShortLabel || "that day"}` : "Log to today";
  if (mode === "weight") void prepareWeightForm();
  if (mode === "food") renderRough();
}

async function prepareWeightForm() {
  document.getElementById("log-weight-unit").textContent = weightUnit();
  logWeightError.hidden = true;
  if (weighIns.length === 0) await loadWeighIns();
  const last = weighIns[weighIns.length - 1];
  logWeightLast.hidden = !last;
  if (!last) return;
  logWeightLast.textContent = `Last time: ${kgToDisplay(last.weightKg)} ${weightUnit()} on ${dateFmt.format(new Date(`${last.date}T00:00:00`))}`;
  logWeightInput.placeholder = String(kgToDisplay(last.weightKg));
}

/**
 * Opens it on one of the three. `focus` brings the keyboard up as well, for
 * the ways in that mean "I'm about to type"; the + doesn't, because on a phone
 * the keyboard would cover the usuals, which are the faster half of the sheet.
 */
function openLogSheet({ mode = "food", focus = false } = {}) {
  // From any other tab "now" is what's meant. The day Today was last left on
  // is a leftover, and writing to it would lose the meal down a hole.
  if (currentTab !== "today" && !viewingToday) {
    viewingToday = true;
    submitBtn.textContent = submitLabel();
    updateLogWeekRow();
  }
  formError.hidden = true;
  exerciseError.hidden = true;
  setLogMode(mode);
  if (logSheet.hidden) {
    setModalOpen(logSheet, true);
    logSheet.querySelector(".sheet-panel").scrollTop = 0;
    // What's usual depends on the clock, and the app may have been open since
    // breakfast.
    quickAddReady = loadQuickAdd();
  }
  if (focus) LOG_FIELDS[mode].focus({ preventScroll: true });
}

function closeLogSheet() {
  hideTextSuggestions();
  setModalOpen(logSheet, false);
}

for (const btn of logModeButtons) {
  btn.addEventListener("click", () => {
    haptic();
    setLogMode(btn.dataset.logMode);
  });
}
logFab.addEventListener("click", () => {
  haptic();
  openLogSheet();
});
document.getElementById("log-sheet-close").addEventListener("click", closeLogSheet);
logSheet.addEventListener("click", (event) => {
  if (event.target === logSheet) closeLogSheet();
});
document.addEventListener("keydown", (event) => {
  // Whatever is open over the sheet takes the key first.
  if (event.key !== "Escape" || logSheet.hidden || event.defaultPrevented) return;
  if (!quickKcalSheet.hidden || !foodSearchCard.hidden || !appDialogEl.hidden) return;
  closeLogSheet();
});

document.getElementById("log-launcher-text").addEventListener("click", () => openLogSheet({ focus: true }));
document.getElementById("log-launcher-scan").addEventListener("click", () => openScanner());
// The camera button is a label for the form's own camera input, so choosing a
// picture has to bring up the form it has just filled in.
photoCameraInput?.addEventListener("change", () => {
  if (photoInput.files?.length) openLogSheet();
});

/** The first few usuals, on Today itself: one tap opens the sheet with it picked. */
function renderLauncherUsual(foods) {
  logLauncherUsual.innerHTML = "";
  for (const food of foods.slice(0, 3)) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "log-usual";
    const name = document.createElement("span");
    name.className = "log-usual-name";
    name.textContent = food.label;
    chip.insertAdjacentHTML("afterbegin", ICONS.plus);
    chip.append(name);
    chip.setAttribute("aria-label", `Pick ${food.label} to log`);
    chip.addEventListener("click", async () => {
      haptic();
      openLogSheet();
      await quickAddReady;
      const pick = quickAddChips.querySelector(`[data-key="${CSS.escape(`food:${food.labelKey}`)}"]`);
      if (pick && pick.getAttribute("aria-pressed") !== "true") pick.click();
      quickAddLogBtn.scrollIntoView({ block: "nearest" });
    });
    logLauncherUsual.appendChild(chip);
  }
  logLauncherUsual.hidden = logLauncherUsual.childElementCount === 0;
}

logWeightForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  logWeightError.hidden = true;
  const raw = Number(logWeightInput.value);
  if (!Number.isFinite(raw) || raw <= 0) {
    logWeightError.textContent = "Put your weight in first.";
    logWeightError.hidden = false;
    return;
  }
  logWeightSave.disabled = true;
  try {
    const { queued, milestone } = await saveWeighIn({ date: todayDateValue(), weightKg: displayToKg(raw) });
    logWeightInput.value = "";
    closeLogSheet();
    haptic();
    if (milestone) showMilestone(milestone);
    else showToast(queued ? "Saved. It'll be logged when you're back online." : "Weight saved");
    if (!queued) {
      weighIns = [];
      await refreshCurrentView();
    }
  } catch (error) {
    logWeightError.textContent = error.message;
    logWeightError.hidden = false;
  } finally {
    logWeightSave.disabled = false;
  }
});

// ── Claude ────────────────────────────────────────────────────────────────
// The address to paste into Claude, and what is connected already. See
// src/routes/oauth.ts for the other end.
const claudeUrl = document.getElementById("claude-url");
const claudeCopyBtn = document.getElementById("claude-copy");
const claudeConnections = document.getElementById("claude-connections");
const claudeError = document.getElementById("claude-error");

async function loadClaudeConnections() {
  claudeError.hidden = true;
  try {
    const res = await fetch("/api/connections");
    if (!res.ok) throw new Error();
    const { url, connections } = await res.json();
    claudeUrl.textContent = url;
    claudeConnections.replaceChildren(...connections.map(claudeConnectionRow));
  } catch {
    // The address is this one either way; only the list needs the server.
    claudeUrl.textContent ||= `${location.origin}/mcp`;
  }
}

function claudeConnectionRow(connection) {
  const row = document.createElement("div");
  row.className = "claude-connection";
  const text = document.createElement("div");
  text.className = "claude-connection-text";
  const name = document.createElement("span");
  name.className = "claude-connection-name";
  name.textContent = `${connection.name} is connected`;
  const when = document.createElement("span");
  when.className = "muted";
  when.textContent = connection.lastUsedAt
    ? `Last used ${dateFmt.format(new Date(connection.lastUsedAt))}`
    : `Since ${dateFmt.format(new Date(connection.createdAt))}`;
  text.append(name, when);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ghost-sm";
  button.textContent = "Disconnect";
  button.addEventListener("click", async () => {
    const ok = await appConfirm({
      title: "Disconnect Claude?",
      body: "It stops being able to see or change your diary straight away. Everything it logged stays.",
      confirmLabel: "Disconnect",
      danger: true,
    });
    if (!ok) return;
    button.disabled = true;
    const res = await fetch(`/api/connections/${connection.id}`, { method: "DELETE" }).catch(() => null);
    // Already gone is what was asked for.
    if (res && (res.ok || res.status === 404)) {
      await loadClaudeConnections();
      return;
    }
    claudeError.textContent = "Couldn't disconnect it. Please try again.";
    claudeError.hidden = false;
    button.disabled = false;
  });
  row.append(text, button);
  return row;
}

claudeCopyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(claudeUrl.textContent);
    haptic();
    showToast("Address copied");
  } catch {
    // No clipboard here: select it, so a long press or Ctrl+C will do.
    getSelection().selectAllChildren(claudeUrl);
  }
});

// Startup. These run last because the constants they reach for are declared
// throughout this file, and a const is not usable before its own declaration
// has been evaluated.
initSettingsSections();
