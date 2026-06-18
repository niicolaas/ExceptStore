"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.default = {
    env: {
        clientToken: process.env.TOKEN || "", // Bot token
        clientID: process.env.CLIENT_ID || "",
        guildID: process.env.GUILD_ID || "",
        devDbURI: process.env.URI || "", // Development database URI
        nodeEnv: process.env.NODE_ENV || "development",
        paypalEmail: process.env.PAYPAL_EMAIL || "arthurgiribola@gmail.com",
        mpEmail: process.env.MP_EMAIL || "arthurgiribola@gmail.com",
        mpToken: process.env.MP_TOKEN || "",
    },
};
