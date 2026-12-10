import { daysLeft } from "./careUtils.js";

const plant = { name: "Monstera", daysSinceWater: 5, every: 7 };
console.log(`${plant.name} needs water in ${daysLeft(plant)} day(s).`);