import mongoose from "mongoose";
import dns from "dns";
import eConfig from "../config/eConfig";

dns.setDefaultResultOrder("ipv4first");

export default async () => {
  try {
    await mongoose.connect(eConfig.env.devDbURI, { family: 4 });
    console.log("MongoDB connected with success.");
  } catch (err) {
    console.error("Error on load MongoDB database.", err);
  }
};