// Port de src/app/utils/date.ts
function getDaysDelta(date1, date2) {
  const delta = date2 - date1;
  const days = delta / (1000 * 60 * 60 * 24);
  return Math.floor(days);
}

export { getDaysDelta };
