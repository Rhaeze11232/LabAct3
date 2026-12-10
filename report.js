import { plants } from "./data.js";

// Q1: What are the names of our plants? (map)
const names = plants.map((p) => p.name);

// Q2: Which plants need water soon? (filter + map)
const needWater = plants
  .filter((p) => p.daysSinceWater >= p.every - 1)
  .map((p) => p.name);

// Q3: What is the total of days since watering? (reduce)
const totalDays = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Plants:", names);
console.log("Need water soon:", needWater);
console.log("Total days since watering:", totalDays);