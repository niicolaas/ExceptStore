"use strict";
const mongoose = require("mongoose");
const dns = require("dns");
const { default: eConfig } = require("../config/eConfig");
dns.setDefaultResultOrder("ipv4first");
module.exports = () => {
    // Mongoose
    mongoose.Promise = global.Promise;
    mongoose
        .connect(`${eConfig.env.devDbURI}`, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        family: 4,
    })
        .then(() => {
        console.log("MongoDB connected with success.");
    })
        .catch((err) => {
        console.log("Error on load MongoDB database.");
        console.log(err);
    });
};
