"use strict";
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
const discord_js_1 = require("discord.js");
const actual_1 = __importDefault(require("../../subcommands/dashboard/actual"));
exports.default = {
    data: {
        name: "dashboard",
        description: "See the store money informations",
        type: discord_js_1.ApplicationCommandType.ChatInput,
        options: [
            {
                name: "actual",
                type: 1,
                description: 'See the infos of this month',
                options: []
            }
        ]
    },
    permission: ['Administrator'],
    run: (_client, interaction) => __awaiter(void 0, void 0, void 0, function* () {
        switch (interaction.options.getSubcommand()) {
            case 'actual':
                (0, actual_1.default)(interaction);
                return;
        }
    })
};
