import {
  GuildMember,
} from "discord.js";
import Client from "../classes/client";
import jConfig from "../config/jConfig";

export default async (_client: Client, guildMember: GuildMember) => {
  try {
    const autoRoleId = jConfig.json.roles.autorole;
    await guildMember.roles.add(autoRoleId);
  } catch (err) {
    console.error(err);
  }
};
