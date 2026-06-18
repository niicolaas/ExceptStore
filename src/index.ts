import Client from "./classes/client";
import { config } from "dotenv";
import { readdirSync } from "fs";
import { Partials } from "discord.js";
import path from "path";
import eConfig from "./config/eConfig";

config();

const client = new Client({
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
    Partials.Channel,
    Partials.Message,
    Partials.User,
    Partials.GuildMember,
    Partials.Reaction,
  ],
});

// Adjusted paths
const eventsPath = path.join(__dirname, "events");
const commandsPath = path.join(__dirname, "commands");
const buttonsPath = path.join(__dirname, "buttons");
const menusPath = path.join(__dirname, "menus");
const modalsPath = path.join(__dirname, "modals");

// Event handler
readdirSync(eventsPath).forEach((file) =>
  client.on(file.split(".")[0], async (...args) => {
    (await import(path.join(eventsPath, file))).default(client, ...args);
  })
);

// Setting commands
readdirSync(commandsPath).forEach((commandCategory) => {
  const categoryPath = path.join(commandsPath, commandCategory);
  readdirSync(categoryPath).forEach(async (file) => {
    const command = (await import(path.join(categoryPath, file))).default;
    if (!command || !command?.data?.name) return;
    client.commands.set(command.data.name, command);
  });
});

// Setting buttons
readdirSync(buttonsPath).forEach((buttonCategory) => {
  const categoryPath = path.join(buttonsPath, buttonCategory);
  readdirSync(categoryPath).forEach(async (file) => {
    try {
      const button = (await import(path.join(categoryPath, file))).default;
      if (!button || !button?.data?.id) return;
      client.buttons.set(button.data.id, button);
    } catch (err) {
      console.log(err);
    }
  });
});

// Setting menus
readdirSync(menusPath).forEach((menuCategory) => {
  const categoryPath = path.join(menusPath, menuCategory);
  readdirSync(categoryPath).forEach(async (file) => {
    try {
      const menu = (await import(path.join(categoryPath, file))).default;
      if (!menu || !menu?.data?.id) return;
      client.menus.set(menu.data.id, menu);
    } catch (err) {
      console.log(err);
    }
  });
});

// Setting Modals
readdirSync(modalsPath).forEach((buttonCategory) => {
  const categoryPath = path.join(modalsPath, buttonCategory);
  readdirSync(categoryPath).forEach(async (file) => {
    try {
      const modal = (await import(path.join(categoryPath, file))).default;
      if (!modal || !modal?.data?.id) return;
      client.modals.set(modal.data.id, modal);
    } catch (err) {
      console.log(err);
    }
  });
});

client.login(eConfig.env.clientToken);
