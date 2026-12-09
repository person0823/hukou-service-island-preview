// Official facts and schedule rules retained in v0.46.
// Notice monitoring is deliberately not represented as live: static GitHub Pages
// cannot reliably read the office site/Facebook cross-origin.
export const officeData = {
  name: "臺中市太平區戶政事務所",
  address: "411020 臺中市太平區大源路 2 之 18 號",
  telephone: "04-2393-6767",
  mobileTelephone: "0972-263412",
  website: "https://www.htaiping.taichung.gov.tw/",
  officialFacebookPageUrl: "https://www.facebook.com/tchg018",
  announcementUrl: "https://www.htaiping.taichung.gov.tw/1520715/1520716/1520717",
  facebookDirectoryUrl: "https://www.taichung.gov.tw/10179/10239?Page=2&PageSize=30&type=8",
  hoursUrl: "https://www.htaiping.taichung.gov.tw/1520715/1520736/1520744/1578228/post",
  parkingUrl: "https://www.htaiping.taichung.gov.tw/1520715/1520736/1520745/1578231",
  queueUrl: "https://www.civil.taichung.gov.tw/call-systems/call-datas",
  queueEndpoint: "https://www.civil.taichung.gov.tw/call-systems/call-datas",
  calendarUrl: "https://www.dgpa.gov.tw/informationlist?uid=30",
  scheduleNotice: "本頁無法即時確認太平戶政網站及 Facebook 的最新臨時公告；以下為依官方固定服務時間與政府辦公日曆推算的時段，出發前請查官方公告或致電確認。",
  serviceHours: [
    { id: "regular-am", label: "一般受理中", short: "至 12:00", days: "週一至週五（不含國定假日）", time: "08:00–12:00、13:30–17:30", start: 480, end: 720, kind: "regular" },
    { id: "lunch", label: "午間彈性服務", short: "至 13:30", days: "週一至週五（不含國定假日）", time: "12:00–13:30", start: 720, end: 810, kind: "special", note: "午間彈性上班不受理交通卡綁卡業務。" },
    { id: "regular-pm", label: "一般受理中", short: "至 17:30", days: "週一至週五（不含國定假日）", time: "13:30–17:30", start: 810, end: 1050, kind: "regular" },
    { id: "evening", label: "夜間延長服務", short: "至 18:30", days: "週一至週五（不含國定假日）", time: "17:30–18:30", start: 1050, end: 1110, kind: "special", note: "夜間延長服務不受理首次申辦護照、交通卡綁卡及領取花博卡；另暫停夜間延長服務期間首次申辦護照一站式服務（含單辦人別確認）。" }
  ],
  // Dates below are taken from the published 2026 and 2027 government calendars.
  // No weekday holiday or make-up workday occurs during the preview's initial
  // 7-day window (2026-11-30 through 2026-12-06).
  calendar: {
    verifiedYears: [2026, 2027],
    holidays: {
      "2026-01-01": "元旦",
      "2026-02-16": "春節休假",
      "2026-02-17": "春節休假",
      "2026-02-18": "春節休假",
      "2026-02-19": "春節休假",
      "2026-02-20": "春節休假",
      "2026-02-27": "和平紀念日補假",
      "2026-04-03": "兒童節補假",
      "2026-04-06": "民族掃墓節補假",
      "2026-05-01": "勞動節",
      "2026-06-19": "端午節",
      "2026-09-25": "中秋節",
      "2026-09-28": "孔子誕辰紀念日／教師節",
      "2026-10-09": "國慶日補假",
      "2026-10-26": "臺灣光復暨金門古寧頭大捷紀念日補假",
      "2026-12-25": "行憲紀念日",
      "2027-01-01": "元旦",
      "2027-02-04": "春節休假",
      "2027-02-05": "春節休假",
      "2027-02-06": "春節休假",
      "2027-02-07": "春節休假",
      "2027-02-08": "春節休假",
      "2027-02-09": "春節休假",
      "2027-02-10": "春節休假",
      "2027-03-01": "和平紀念日補假",
      "2027-04-02": "兒童節補假",
      "2027-04-05": "民族掃墓節補假",
      "2027-04-30": "勞動節補假",
      "2027-06-09": "端午節",
      "2027-09-15": "中秋節",
      "2027-09-28": "孔子誕辰紀念日／教師節",
      "2027-10-11": "國慶日補假",
      "2027-10-25": "臺灣光復暨金門古寧頭大捷紀念日",
      "2027-12-24": "行憲紀念日補假",
      "2027-12-31": "117年元旦補假"
    },
    makeUpWorkdays: []
  },
  // An expired item is retained for provenance but never affects current status.
  notices: [
    {
      id: "election-2026-11-28",
      title: "11 月 28 日投票日暫停各項戶籍登記服務",
      cause: "臺中市第 5 屆市長、市議員暨里長等選舉及全國性公民投票投票日。",
      affected: "當日暫停各項戶籍登記服務，不受理國民身分證申請，也不核發臨時證明書。",
      validFrom: "2026-11-28T00:00:00+08:00",
      validUntil: "2026-11-29T00:00:00+08:00",
      publishedAt: "2026-11-05",
      url: "https://www.htaiping.taichung.gov.tw/4090101/post",
      checkedAt: "2026-11-28",
      scope: "全日／戶籍登記業務"
    }
  ],
  queue: {
    status: "unavailable",
    unavailableLabel: "暫時無法取得完整等待資訊",
    freshnessMinutes: 5,
    checkedAt: null,
    reason: "來源為臺中市政府民政局官方叫號進度頁；需同時讀取太平區『綜合類』與『戶籍謄本』兩類，任一類無法辨識時不計算合計。"
  },
  parking: {
    name: "臺中市太平區戶政事務所共享停車場",
    location: "戶政事務所廳舍側邊。",
    carRates: ["第 1 小時：20 元。", "第 2 小時起：每小時 40 元。", "採半時計費。", "至本所洽公民眾可折抵 1 小時。"],
    motorcycle: "免費停車。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=24.146803%2C120.725691"
  },
  checkedAt: "2026-11-30"
};

function taipeiParts(date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
    weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(date);
  return Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type, p.value]));
}

function dateKey(y, m, d) { return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; }

export function calendarDay(date) {
  const p = taipeiParts(date);
  const key = `${p.year}-${p.month}-${p.day}`;
  const holiday = officeData.calendar.holidays[key];
  const covered = officeData.calendar.verifiedYears.includes(Number(p.year));
  const weekday = p.weekday;
  const makeUp = officeData.calendar.makeUpWorkdays.includes(key);
  const weekend = weekday === "Sat" || weekday === "Sun";
  return {
    key, weekday, covered,
    working: covered && (makeUp || (!weekend && !holiday)),
    holiday: holiday || null,
    weekend: weekend && !makeUp
  };
}

function isLastCalendarDayWorking(date) {
  const p = taipeiParts(date);
  const lastDay = new Date(Date.UTC(Number(p.year), Number(p.month), 0)).getUTCDate();
  if (Number(p.day) !== lastDay) return false;
  return calendarDay(date).working;
}

export function getDaySchedule(date) {
  const p = taipeiParts(date);
  const day = calendarDay(date);
  if (!day.covered) return { dateKey: day.key, weekday: day.weekday, confirmed: false, label: "辦公日曆待確認", short: "待確認", tone: "unknown", note: "目前資料未涵蓋此年度的正式辦公日曆。" };
  if (!day.working) {
    const closedLabel = day.holiday ? (day.holiday.includes("休假") ? day.holiday : `${day.holiday}休息`) : day.weekday === "Sat" ? "週六休息" : day.weekday === "Sun" ? "週日休息" : "調整放假";
    return { dateKey: day.key, weekday: day.weekday, confirmed: true, label: closedLabel, short: closedLabel, tone: "closed", note: "依行政院人事行政總處公布的政府行政機關辦公日曆。" };
  }
  if (isLastCalendarDayWorking(date)) return { dateKey: day.key, weekday: day.weekday, confirmed: true, label: "一般受理", short: "至 17:30", tone: "special", note: "本月最後一日為工作日；官方規定暫停夜間延長上班。" };
  return { dateKey: day.key, weekday: day.weekday, confirmed: true, label: "一般及夜間延長", short: "至 18:30", tone: "open", note: "夜間延長服務至 18:30；特殊業務限制請查官方說明。" };
}

export function getOfficeStatus(now = new Date()) {
  const timestamp = now.getTime();
  const notice = officeData.notices.find(item => timestamp >= Date.parse(item.validFrom) && timestamp < Date.parse(item.validUntil));
  const noticeCheck = { state: "not-live-verified", lastManualCheckDate: officeData.checkedAt };
  if (notice) return { status: "suspended", code: "suspended", label: "目前暫停服務", message: notice.title, notice, checkedAt: officeData.checkedAt, noticeCheck, light: "red" };

  const p = taipeiParts(now);
  const day = calendarDay(now);
  if (!day.covered) return { status: "closed", code: "unknown", label: "服務時間待確認", message: "目前無法確認本年度辦公日曆。", notice: null, checkedAt: officeData.checkedAt, noticeCheck, light: "gray" };
  if (!day.working) {
    const holidayText = day.holiday || (day.weekend ? (day.weekday === "Sat" ? "週六休息" : "週日休息") : "調整放假");
    const next = nextWorkingOpen(now);
    return { status: "closed", code: "closed", label: "非服務時間", message: `${holidayText}。${next}`, notice: null, checkedAt: officeData.checkedAt, noticeCheck, light: "gray" };
  }

  const minute = Number(p.hour) * 60 + Number(p.minute);
  let segment = officeData.serviceHours.find(x => minute >= x.start && minute < x.end);
  if (segment?.id === "evening" && isLastCalendarDayWorking(now)) {
    return { status: "suspended", code: "evening-suspended", label: "暫停夜間延長服務", message: "今日受理至 17:30，暫停夜間延長服務。", notice: null, checkedAt: officeData.checkedAt, noticeCheck, light: "red" };
  }
  if (!segment) {
    const message = minute < 480 ? "今日 08:00 開始受理。" : minute >= 1110 ? `今日受理時間已結束。${nextWorkingOpen(now)}` : `今日受理時間已結束。${nextWorkingOpen(now)}`;
    return { status: "closed", code: "closed", label: "非服務時間", message, notice: null, checkedAt: officeData.checkedAt, noticeCheck, light: "gray" };
  }

  let message;
  if (segment.id === "lunch") message = "此時段受理至 13:30，午間彈性服務時段人力較少，無受理交通卡綁卡業務。";
  else if (segment.id === "evening") message = "此時段受理至 18:30，夜間人力較少，無受理首次申辦護照、交通卡綁卡及領取花博卡業務。";
  else if (segment.id === "regular-am") message = `今日受理至 ${latestDailyEnd(now)}；目前時段受理至 12:00，12:00～13:30 為午間彈性服務時段。`;
  else message = `今日受理至 ${latestDailyEnd(now)}。`;
  const special = segment.kind === "special";
  return { status: special ? "special" : "open", code: segment.id, label: segment.label, message, notice: null, checkedAt: officeData.checkedAt, noticeCheck, light: special ? "yellow" : "green" };
}

function latestDailyEnd(date) {
  return isLastCalendarDayWorking(date) ? "17:30" : "18:30";
}

function nextWorkingOpen(now) {
  for (let offset = 1; offset <= 14; offset++) {
    const candidate = addDaysInTaipei(now, offset);
    if (calendarDay(candidate).working) {
      const p = taipeiParts(candidate);
      return offset === 1 ? "明日 08:00 恢復服務。" : `${Number(p.month)} 月 ${Number(p.day)} 日 08:00 恢復服務。`;
    }
  }
  return "下次受理時間請查官方服務時間。";
}

export function addDaysInTaipei(date, amount) {
  const p = taipeiParts(date);
  const utc = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) + amount, 4));
  return new Date(utc);
}
