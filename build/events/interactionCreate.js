"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const buttonInteraction_1 = __importDefault(require("./buttonInteraction"));
const commandInteraction_1 = __importDefault(require("./commandInteraction"));
const menuInteraction_1 = __importDefault(require("./menuInteraction"));
const modalInteraction_1 = __importDefault(require("./modalInteraction"));
exports.default = (client, interaction) => {
    if (interaction.isCommand()) {
        (0, commandInteraction_1.default)(client, interaction);
    }
    else if (interaction.isButton()) {
        (0, buttonInteraction_1.default)(client, interaction);
    }
    else if (interaction.isAnySelectMenu()) {
        (0, menuInteraction_1.default)(client, interaction);
    }
    else if (interaction.isModalSubmit()) {
        (0, modalInteraction_1.default)(client, interaction);
    }
};
