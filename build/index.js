"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = __importDefault(require("./classes/client"));
const dotenv_1 = require("dotenv");
const fs_1 = require("fs");
const discord_js_1 = require("discord.js");
const path_1 = __importDefault(require("path"));
const eConfig_1 = __importDefault(require("./config/eConfig"));
(0, dotenv_1.config)();
const client = new client_1.default({
    intents: [
        "Guilds",
        "GuildMessages",
        "GuildMessageReactions",
        "GuildMembers",
        "DirectMessages",
        "GuildPresences",
        "MessageContent",
    ],
    partials: [
        discord_js_1.Partials.Channel,
        discord_js_1.Partials.Message,
        discord_js_1.Partials.User,
        discord_js_1.Partials.GuildMember,
        discord_js_1.Partials.Reaction,
    ],
});
// Adjusted paths
const eventsPath = path_1.default.join(__dirname, "events");
const commandsPath = path_1.default.join(__dirname, "commands");
const buttonsPath = path_1.default.join(__dirname, "buttons");
const menusPath = path_1.default.join(__dirname, "menus");
const modalsPath = path_1.default.join(__dirname, "modals");
// Event handler
(0, fs_1.readdirSync)(eventsPath).forEach((file) => client.on(file.split(".")[0], (...args) => __awaiter(void 0, void 0, void 0, function* () {
    (yield Promise.resolve(`${path_1.default.join(eventsPath, file)}`).then(s => __importStar(require(s)))).default(client, ...args);
})));
// Setting commands
(0, fs_1.readdirSync)(commandsPath).forEach((commandCategory) => {
    const categoryPath = path_1.default.join(commandsPath, commandCategory);
    (0, fs_1.readdirSync)(categoryPath).forEach((file) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        const command = (yield Promise.resolve(`${path_1.default.join(categoryPath, file)}`).then(s => __importStar(require(s)))).default;
        if (!command || !((_a = command === null || command === void 0 ? void 0 : command.data) === null || _a === void 0 ? void 0 : _a.name))
            return;
        client.commands.set(command.data.name, command);
    }));
});
// Setting buttons
(0, fs_1.readdirSync)(buttonsPath).forEach((buttonCategory) => {
    const categoryPath = path_1.default.join(buttonsPath, buttonCategory);
    (0, fs_1.readdirSync)(categoryPath).forEach((file) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        try {
            const button = (yield Promise.resolve(`${path_1.default.join(categoryPath, file)}`).then(s => __importStar(require(s)))).default;
            if (!button || !((_a = button === null || button === void 0 ? void 0 : button.data) === null || _a === void 0 ? void 0 : _a.id))
                return;
            client.buttons.set(button.data.id, button);
        }
        catch (err) {
            console.log(err);
        }
    }));
});
// Setting menus
(0, fs_1.readdirSync)(menusPath).forEach((menuCategory) => {
    const categoryPath = path_1.default.join(menusPath, menuCategory);
    (0, fs_1.readdirSync)(categoryPath).forEach((file) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        try {
            const menu = (yield Promise.resolve(`${path_1.default.join(categoryPath, file)}`).then(s => __importStar(require(s)))).default;
            if (!menu || !((_a = menu === null || menu === void 0 ? void 0 : menu.data) === null || _a === void 0 ? void 0 : _a.id))
                return;
            client.menus.set(menu.data.id, menu);
        }
        catch (err) {
            console.log(err);
        }
    }));
});
// Setting Modals
(0, fs_1.readdirSync)(modalsPath).forEach((buttonCategory) => {
    const categoryPath = path_1.default.join(modalsPath, buttonCategory);
    (0, fs_1.readdirSync)(categoryPath).forEach((file) => __awaiter(void 0, void 0, void 0, function* () {
        var _a;
        try {
            const modal = (yield Promise.resolve(`${path_1.default.join(categoryPath, file)}`).then(s => __importStar(require(s)))).default;
            if (!modal || !((_a = modal === null || modal === void 0 ? void 0 : modal.data) === null || _a === void 0 ? void 0 : _a.id))
                return;
            client.modals.set(modal.data.id, modal);
        }
        catch (err) {
            console.log(err);
        }
    }));
});
client.login(eConfig_1.default.env.clientToken);
