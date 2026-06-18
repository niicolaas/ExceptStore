"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_json_1 = __importDefault(require("../config.json"));
exports.default = {
    json: {
        logs: {
            activated: config_json_1.default.logs.activated || false,
            log_channel_id: config_json_1.default.logs.log_channel_id || "",
        },
        channels: {
            ticketChannel: config_json_1.default.channels.ticketChannel || "",
            parentTicket: config_json_1.default.channels.parentTicket || "",
            parentPurchase: config_json_1.default.channels.parentPurchase || "",
            storeChannel: config_json_1.default.channels.storeChannel || "",
            givewayChannel: config_json_1.default.channels.givewayChannel || "",
            suggestionsChannel: config_json_1.default.channels.suggestionsChannel || "",
            welcomeChannel: config_json_1.default.channels.welcomeChannel || "",
        },
        roles: {},
        messages: {
            termsInEnglish: config_json_1.default.messages.termsInEnglish || "",
            termsInPortuguese: config_json_1.default.messages.termsInPortuguese || "",
            suggestionDescription: config_json_1.default.messages.suggestionDescription || "",
            ticketDescription: config_json_1.default.messages.ticketDescription || "",
            commissionsTicket: config_json_1.default.messages.commissionsTicket || "",
            supportTicket: config_json_1.default.messages.supportTicket || "",
        },
    },
};
