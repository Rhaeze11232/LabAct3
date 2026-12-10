// Part E: data from our plant-watering app
const plants = [
  { name: "Snake Plant", room: "Bedroom",     daysSinceWater: 10, every: 14, waterMl: 200 },
  { name: "Basil",       room: "Kitchen",     daysSinceWater: 2,  every: 2,  waterMl: 100 },
  { name: "Pothos",      room: "Living Room", daysSinceWater: 3,  every: 7,  waterMl: 150 },
  { name: "Aloe Vera",   room: "Balcony",     daysSinceWater: 20, every: 21, waterMl: 120 },
  { name: "Peace Lily",  room: "Bedroom",     daysSinceWater: 5,  every: 5,  waterMl: 250 },
];

// Q1: Which plants need water today? (filter + map)
const needWater = plants.filter((p) => p.daysSinceWater >= p.every).map((p) => p.name);
console.log("Q1. Plants to water today:", needWater);

// Q2: How much water do I need for one full round? (reduce)
const totalMl = plants.reduce((sum, p) => sum + p.waterMl, 0);
console.log(`Q2. Total water for one round: ${totalMl} ml`);

// Q3: Which plants are in the Bedroom? (filter + map)
const bedroom = plants.filter((p) => p.room === "Bedroom").map((p) => p.name);
console.log("Q3. Bedroom plants:", bedroom);
