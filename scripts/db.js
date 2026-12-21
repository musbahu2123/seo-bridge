// scripts/db.js — one-off Mongo query helper (dev only, no mongosh needed)
// Usage:
//   node --env-file=.env.local scripts/db.js 'db.sites.find({}).limit(1)'
//   node --env-file=.env.local scripts/db.js 'db.sites.updateOne({domain:"resumetailorapp.com"},{$set:{gscSiteUrl:"https://www.resumetailorapp.com/"}})'
//   node --env-file=.env.local scripts/db.js 'db.contentindexes.countDocuments()'
const mongoose = require("mongoose");

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI not set. Run with: node --env-file=.env.local scripts/db.js '...'");
    process.exit(1);
  }
  const query = process.argv[2];
  if (!query) {
    console.error("Usage: node --env-file=.env.local scripts/db.js '<js expression starting with db.>'");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;
  // eslint-disable-next-line no-eval
  const result = await eval(`(async () => { return ${query}; })()`);
  console.log(JSON.stringify(result, null, 2));
  await mongoose.connection.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});