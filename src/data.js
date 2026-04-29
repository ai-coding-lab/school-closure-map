// School data for Japan's school closure visualization
// Source: MEXT 学校基本調査 (actual 2010-2023) + 社人研 将来推計 (projection 2024-2050)
// NOTE: Per-prefecture historical values are approximate estimates derived from national totals
// and prefecture-level demographic data. Treat as SAMPLE DATA.

const PREFECTURES = [
  { code:  1, name: "北海道", lat: 43.5, lng: 142.9 },
  { code:  2, name: "青森",   lat: 40.8, lng: 140.7 },
  { code:  3, name: "岩手",   lat: 39.7, lng: 141.1 },
  { code:  4, name: "宮城",   lat: 38.3, lng: 140.9 },
  { code:  5, name: "秋田",   lat: 39.7, lng: 140.1 },
  { code:  6, name: "山形",   lat: 38.2, lng: 140.4 },
  { code:  7, name: "福島",   lat: 37.4, lng: 140.5 },
  { code:  8, name: "茨城",   lat: 36.3, lng: 140.4 },
  { code:  9, name: "栃木",   lat: 36.6, lng: 139.9 },
  { code: 10, name: "群馬",   lat: 36.4, lng: 139.1 },
  { code: 11, name: "埼玉",   lat: 35.9, lng: 139.6 },
  { code: 12, name: "千葉",   lat: 35.6, lng: 140.1 },
  { code: 13, name: "東京",   lat: 35.7, lng: 139.7 },
  { code: 14, name: "神奈川", lat: 35.4, lng: 139.4 },
  { code: 15, name: "新潟",   lat: 37.9, lng: 139.0 },
  { code: 16, name: "富山",   lat: 36.7, lng: 137.2 },
  { code: 17, name: "石川",   lat: 36.6, lng: 136.6 },
  { code: 18, name: "福井",   lat: 36.1, lng: 136.2 },
  { code: 19, name: "山梨",   lat: 35.7, lng: 138.6 },
  { code: 20, name: "長野",   lat: 36.2, lng: 137.9 },
  { code: 21, name: "岐阜",   lat: 35.4, lng: 137.0 },
  { code: 22, name: "静岡",   lat: 34.9, lng: 138.4 },
  { code: 23, name: "愛知",   lat: 35.2, lng: 137.1 },
  { code: 24, name: "三重",   lat: 34.7, lng: 136.5 },
  { code: 25, name: "滋賀",   lat: 35.0, lng: 136.0 },
  { code: 26, name: "京都",   lat: 35.0, lng: 135.8 },
  { code: 27, name: "大阪",   lat: 34.7, lng: 135.5 },
  { code: 28, name: "兵庫",   lat: 34.7, lng: 135.2 },
  { code: 29, name: "奈良",   lat: 34.7, lng: 135.8 },
  { code: 30, name: "和歌山", lat: 34.2, lng: 135.2 },
  { code: 31, name: "鳥取",   lat: 35.5, lng: 134.2 },
  { code: 32, name: "島根",   lat: 35.5, lng: 132.9 },
  { code: 33, name: "岡山",   lat: 34.7, lng: 133.9 },
  { code: 34, name: "広島",   lat: 34.4, lng: 132.5 },
  { code: 35, name: "山口",   lat: 34.2, lng: 131.5 },
  { code: 36, name: "徳島",   lat: 34.1, lng: 134.6 },
  { code: 37, name: "香川",   lat: 34.3, lng: 134.0 },
  { code: 38, name: "愛媛",   lat: 33.8, lng: 132.8 },
  { code: 39, name: "高知",   lat: 33.6, lng: 133.5 },
  { code: 40, name: "福岡",   lat: 33.6, lng: 130.4 },
  { code: 41, name: "佐賀",   lat: 33.2, lng: 130.3 },
  { code: 42, name: "長崎",   lat: 32.7, lng: 129.9 },
  { code: 43, name: "熊本",   lat: 32.8, lng: 130.7 },
  { code: 44, name: "大分",   lat: 33.2, lng: 131.6 },
  { code: 45, name: "宮崎",   lat: 31.9, lng: 131.4 },
  { code: 46, name: "鹿児島", lat: 31.6, lng: 130.6 },
  { code: 47, name: "沖縄",   lat: 26.2, lng: 127.7 },
];

// Historical data: elementary + middle schools, combined (public+private)
// Actual years: 2010, 2015, 2020, 2023 (approx. estimates from MEXT 学校基本調査)
// [schools, students]
const HISTORICAL = {
   1: { 2010:[2050,380000], 2015:[1890,335000], 2020:[1720,300000], 2023:[1650,285000] },
   2: { 2010:[ 560, 95000], 2015:[ 515, 84000], 2020:[ 468, 74000], 2023:[ 430, 70000] },
   3: { 2010:[ 590, 90000], 2015:[ 540, 78000], 2020:[ 490, 70000], 2023:[ 450, 65000] },
   4: { 2010:[ 540,175000], 2015:[ 510,162000], 2020:[ 478,151000], 2023:[ 460,145000] },
   5: { 2010:[ 420, 67000], 2015:[ 375, 57000], 2020:[ 335, 50000], 2023:[ 310, 47000] },
   6: { 2010:[ 480, 92000], 2015:[ 440, 81000], 2020:[ 405, 73000], 2023:[ 380, 68000] },
   7: { 2010:[ 780,148000], 2015:[ 720,133000], 2020:[ 665,122000], 2023:[ 620,115000] },
   8: { 2010:[ 770,210000], 2015:[ 725,198000], 2020:[ 690,185000], 2023:[ 660,175000] },
   9: { 2010:[ 510,137000], 2015:[ 480,128000], 2020:[ 458,120000], 2023:[ 440,115000] },
  10: { 2010:[ 510,138000], 2015:[ 482,129000], 2020:[ 458,122000], 2023:[ 440,115000] },
  11: { 2010:[1090,430000], 2015:[1060,415000], 2020:[1038,397000], 2023:[1020,380000] },
  12: { 2010:[ 980,400000], 2015:[ 955,384000], 2020:[ 938,369000], 2023:[ 920,355000] },
  13: { 2010:[1380,660000], 2015:[1355,645000], 2020:[1328,625000], 2023:[1310,600000] },
  14: { 2010:[1095,520000], 2015:[1070,503000], 2020:[1050,488000], 2023:[1030,470000] },
  15: { 2010:[ 740,153000], 2015:[ 695,140000], 2020:[ 652,129000], 2023:[ 620,120000] },
  16: { 2010:[ 310, 68000], 2015:[ 293, 63000], 2020:[ 280, 58000], 2023:[ 270, 55000] },
  17: { 2010:[ 305, 72000], 2015:[ 289, 67000], 2020:[ 278, 63000], 2023:[ 270, 60000] },
  18: { 2010:[ 272, 54000], 2015:[ 256, 49000], 2020:[ 241, 46000], 2023:[ 230, 43000] },
  19: { 2010:[ 297, 60000], 2015:[ 278, 55000], 2020:[ 261, 51000], 2023:[ 250, 48000] },
  20: { 2010:[ 740,140000], 2015:[ 693,130000], 2020:[ 654,122000], 2023:[ 620,115000] },
  21: { 2010:[ 610,150000], 2015:[ 572,140000], 2020:[ 542,133000], 2023:[ 520,125000] },
  22: { 2010:[ 720,248000], 2015:[ 690,235000], 2020:[ 662,225000], 2023:[ 640,215000] },
  23: { 2010:[1120,492000], 2015:[1100,473000], 2020:[1090,458000], 2023:[1080,440000] },
  24: { 2010:[ 448,112000], 2015:[ 422,104000], 2020:[ 405, 99000], 2023:[ 390, 95000] },
  25: { 2010:[ 338, 98000], 2015:[ 325, 94000], 2020:[ 318, 91000], 2023:[ 310, 88000] },
  26: { 2010:[ 527,170000], 2015:[ 507,162000], 2020:[ 492,156000], 2023:[ 480,150000] },
  27: { 2010:[1138,512000], 2015:[1115,494000], 2020:[1098,478000], 2023:[1080,460000] },
  28: { 2010:[ 950,338000], 2015:[ 916,320000], 2020:[ 890,307000], 2023:[ 870,295000] },
  29: { 2010:[ 328, 95000], 2015:[ 311, 89000], 2020:[ 299, 84000], 2023:[ 290, 80000] },
  30: { 2010:[ 340, 66000], 2015:[ 315, 59000], 2020:[ 296, 55000], 2023:[ 280, 52000] },
  31: { 2010:[ 255, 42000], 2015:[ 232, 36000], 2020:[ 213, 33000], 2023:[ 200, 31000] },
  32: { 2010:[ 355, 50000], 2015:[ 323, 44000], 2020:[ 298, 40000], 2023:[ 280, 37000] },
  33: { 2010:[ 548,131000], 2015:[ 524,124000], 2020:[ 507,119000], 2023:[ 490,115000] },
  34: { 2010:[ 630,192000], 2015:[ 605,181000], 2020:[ 585,173000], 2023:[ 570,165000] },
  35: { 2010:[ 445, 91000], 2015:[ 413, 82000], 2020:[ 382, 75000], 2023:[ 360, 70000] },
  36: { 2010:[ 310, 53000], 2015:[ 285, 47000], 2020:[ 263, 43000], 2023:[ 250, 40000] },
  37: { 2010:[ 278, 68000], 2015:[ 263, 63000], 2020:[ 250, 60000], 2023:[ 240, 57000] },
  38: { 2010:[ 435, 86000], 2015:[ 408, 79000], 2020:[ 385, 74000], 2023:[ 370, 70000] },
  39: { 2010:[ 367, 51000], 2015:[ 335, 44000], 2020:[ 308, 40000], 2023:[ 290, 37000] },
  40: { 2010:[ 995,334000], 2015:[ 966,318000], 2020:[ 946,306000], 2023:[ 930,295000] },
  41: { 2010:[ 248, 57000], 2015:[ 232, 53000], 2020:[ 220, 50000], 2023:[ 210, 48000] },
  42: { 2010:[ 490, 91000], 2015:[ 450, 82000], 2020:[ 415, 75000], 2023:[ 390, 70000] },
  43: { 2010:[ 578,122000], 2015:[ 553,115000], 2020:[ 533,109000], 2023:[ 520,105000] },
  44: { 2010:[ 417, 79000], 2015:[ 392, 73000], 2020:[ 373, 68000], 2023:[ 360, 65000] },
  45: { 2010:[ 420, 74000], 2015:[ 398, 68000], 2020:[ 381, 63000], 2023:[ 370, 60000] },
  46: { 2010:[ 660,112000], 2015:[ 633,104000], 2020:[ 610, 97000], 2023:[ 590, 90000] },
  47: { 2010:[ 418,122000], 2015:[ 423,119000], 2020:[ 428,117000], 2023:[ 430,115000] },
};

// Youth population decline rate 2023->2050 (estimated from 社人研 R5 推計)
const DECLINE_TO_2050 = {
   1:-0.48,  2:-0.55,  3:-0.52,  4:-0.36,  5:-0.57,
   6:-0.50,  7:-0.48,  8:-0.36,  9:-0.36, 10:-0.36,
  11:-0.20, 12:-0.20, 13:-0.08, 14:-0.13, 15:-0.48,
  16:-0.45, 17:-0.43, 18:-0.50, 19:-0.46, 20:-0.43,
  21:-0.38, 22:-0.28, 23:-0.16, 24:-0.40, 25:-0.28,
  26:-0.26, 27:-0.18, 28:-0.28, 29:-0.36, 30:-0.46,
  31:-0.53, 32:-0.55, 33:-0.36, 34:-0.30, 35:-0.48,
  36:-0.53, 37:-0.46, 38:-0.48, 39:-0.55, 40:-0.23,
  41:-0.40, 42:-0.50, 43:-0.38, 44:-0.46, 45:-0.43,
  46:-0.43, 47:-0.12,
};

const KNOWN_YEARS = [2010, 2015, 2020, 2023];

function interpolate(a, b, t) {
  return a + (b - a) * t;
}

// Get value for any year 2010-2050 using linear interpolation between known years,
// and linear extrapolation (with acceleration) beyond 2023.
function getPrefData(code, year) {
  const hist = HISTORICAL[code];
  const decline = DECLINE_TO_2050[code];

  if (year <= 2010) {
    return { schools: hist[2010][0], students: hist[2010][1] };
  }

  // Between known years: interpolate
  for (let i = 0; i < KNOWN_YEARS.length - 1; i++) {
    const y0 = KNOWN_YEARS[i];
    const y1 = KNOWN_YEARS[i + 1];
    if (year >= y0 && year <= y1) {
      const t = (year - y0) / (y1 - y0);
      return {
        schools:  Math.round(interpolate(hist[y0][0], hist[y1][0], t)),
        students: Math.round(interpolate(hist[y0][1], hist[y1][1], t)),
      };
    }
  }

  // Beyond 2023: project using decline rate with mild acceleration
  const base = hist[2023];
  const t = (year - 2023) / (2050 - 2023); // 0->1
  const factor = 1 + decline * t * t; // quadratic: decline accelerates over time
  return {
    schools:  Math.max(1, Math.round(base[0] * factor)),
    students: Math.max(100, Math.round(base[1] * factor)),
  };
}

// Compute risk score for a given year (0=safe, 1=critical)
// Uses the same school-count formula for all years so there is no discontinuity
// at the historical/projection boundary.
function getRiskScore(code, year) {
  const base = HISTORICAL[code][2010][0];
  const curr = getPrefData(code, year).schools;
  return Math.min(1, Math.max(0, (base - curr) / base * 1.5));
}

// Generate data snapshot for all prefectures at a given year
function generateYearlyData(year) {
  const result = {};
  for (const pref of PREFECTURES) {
    const d = getPrefData(pref.code, year);
    const baseSchools = HISTORICAL[pref.code][2010][0];
    const riskScore = Math.min(1, getRiskScore(pref.code, year));
    result[pref.code] = {
      schools: d.schools,
      students: d.students,
      riskScore,
      schoolDeclineRate: (d.schools / baseSchools - 1),
    };
  }
  return result;
}

// Precompute all years 2010-2050
const yearCache = {};
for (let y = 2010; y <= 2050; y++) yearCache[y] = generateYearlyData(y);

// National totals
function getNationalTotals(year) {
  const data = yearCache[year];
  let schools = 0, students = 0, highRisk = 0;
  for (const pref of PREFECTURES) {
    const d = data[pref.code];
    schools  += d.schools;
    students += d.students;
    if (d.riskScore > 0.35) highRisk++;
  }
  return { schools, students, highRisk };
}
