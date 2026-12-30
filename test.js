const assert = require('node:assert');
const { summarise } = require('./app.js');

const s = summarise([
  { plan: 3000, checkIns: 10 },
  { plan: 8000, checkIns: 20 },
]);
assert.deepStrictEqual(s, { totalMembers: 2, revenue: 11000, totalCheckIns: 30, avgCheckIns: 15 });
assert.deepStrictEqual(summarise([]), { totalMembers: 0, revenue: 0, totalCheckIns: 0, avgCheckIns: 0 });

console.log('All Gym Genesis dashboard tests passed.');
