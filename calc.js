// 주휴수당·시급·월급 계산 (브라우저와 node 공용)
var MIN_WAGE = { 2026: 10320, 2027: 10700 };

function holidayHours(weekHours) {
  return weekHours < 15 ? 0 : Math.min(weekHours, 40) / 40 * 8;
}

function monthHours(weekHours) {
  return Math.round((weekHours + holidayHours(weekHours)) * 365 / 7 / 12);
}

function calcPay(wage, weekHours) {
  var hol = holidayHours(weekHours);
  var mh = monthHours(weekHours);
  return {
    holidayHours: hol,
    holidayPay: Math.round(hol * wage),
    weekPay: Math.round((weekHours + hol) * wage),
    monthHours: mh,
    monthPay: mh * wage
  };
}

function after33(pay) {
  var income = Math.floor(pay * 0.03 / 10) * 10;
  var local = Math.floor(income * 0.1 / 10) * 10;
  return { income: income, local: local, net: pay - income - local };
}

function hourlyFromMonth(monthPay, weekHours) {
  return monthPay / monthHours(weekHours);
}

if (typeof module !== 'undefined') module.exports = { MIN_WAGE: MIN_WAGE, holidayHours: holidayHours, monthHours: monthHours, calcPay: calcPay, after33: after33, hourlyFromMonth: hourlyFromMonth };
