import mongoose from "mongoose";
const Schema = mongoose.Schema;

const BotConfigSchema = new Schema({
    key:   { type: String, required: true, unique: true },
    value: { type: String, required: true }
});

mongoose.model("botconfigkingbuilds", BotConfigSchema);
