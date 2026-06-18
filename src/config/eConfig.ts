import { config as envConfig } from "dotenv";

envConfig();

export default {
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
