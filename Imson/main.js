import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
  { name: "Pothos", daysSinceWater: 3, every: 7 },
];

plants.forEach((p) => {
  console.log(`${p.name}: ${daysLeft(p)} day(s) left before watering`);
});
