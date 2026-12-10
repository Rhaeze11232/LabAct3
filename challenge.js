import { plants } from "./data.js";
import { daysLeft } from "./careUtils.js";

const sorted = [...plants].sort((a, b) => daysLeft(a) - daysLeft(b));
const soonest = sorted.find((p) => daysLeft(p) >= 0);

console.log("Sorted by days left:", sorted.map((p) => `${p.name} (${daysLeft(p)})`));
console.log(`Water next: ${soonest.name} in ${daysLeft(soonest)} day(s).`);