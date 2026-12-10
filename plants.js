const startPlants = [
  { name: "Monstera", daysSinceWater: 5, every: 7 },
  { name: "Snake Plant", daysSinceWater: 3, every: 14 },
  { name: "Fern", daysSinceWater: 2, every: 3 },
];

// Destructuring on the first plant
const { name, daysSinceWater, every } = startPlants[0];
console.log(`First plant: ${name} (${daysSinceWater}/${every} days)`);

// Spread to add a fourth plant
const plants = [...startPlants, { name: "Cactus", daysSinceWater: 20, every: 21 }];

// map, filter, reduce
const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty:", thirsty);
console.log("Total days:", total);


// Sort and find: Plant that needs water the soonest

const sortedPlants = [...plants].sort((a, b) => {
  const daysA = a.every - a.daysSinceWater;
  const daysB = b.every - b.daysSinceWater;

  return daysA - daysB;
});

const soonest = sortedPlants[0];

console.log("\nSorted Plants:", sortedPlants);
console.log("Plant that needs water the soonest:", soonest.name);
