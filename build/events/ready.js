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
const dbConnect_1 = __importDefault(require("./dbConnect"));
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.default = (client) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    console.log(`${(_a = client.user) === null || _a === void 0 ? void 0 : _a.username} is online`);
    (0, dbConnect_1.default)();
    yield ((_b = client.application) === null || _b === void 0 ? void 0 : _b.commands.set(client.commands.map(v => v.data), `${process.env.GUILD_ID}`));
});
