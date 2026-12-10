const plants = [
  { name: "Snake Plant", daysSinceWater: 10, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
  { name: "Pothos", daysSinceWater: 3, every: 7 },
];

// Destructuring the first plant
const { name, daysSinceWater, every } = plants[0];
console.log(`First plant: ${name} (watered ${daysSinceWater} days ago, every ${every} days)`);

// Spread to add a fourth plant
const allPlants = [...plants, { name: "Aloe Vera", daysSinceWater: 20, every: 21 }];

const names = allPlants.map((p) => p.name);
const thirsty = allPlants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = allPlants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty:", thirsty.map((p) => p.name));
console.log("Total days since water:", total);
