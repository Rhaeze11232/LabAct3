// Challenge 4: Mini report with console.table and one computed column
const plants = [
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Basil",       daysSinceWater: 2,  every: 2 },
  { name: "Pothos",      daysSinceWater: 3,  every: 7 },
  { name: "Aloe Vera",   daysSinceWater: 20, every: 21 },
  { name: "Peace Lily",  daysSinceWater: 5,  every: 5 },
];

const report = plants.map((p) => ({
  ...p,
  daysLeft: p.every - p.daysSinceWater, // computed column
}));

console.table(report);
