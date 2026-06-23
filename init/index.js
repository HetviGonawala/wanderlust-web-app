//logic of initialize db

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

require("dotenv").config({ path: "../.env" });

const MONGO_URL = process.env.ATLASDB_URL;

main()
.then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

async function initDB() {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "6a39080764ec5c4dd6ed0d5d"}));
    await Listing.insertMany(initData.data);
    console.log("all data is saved");
}

initDB();