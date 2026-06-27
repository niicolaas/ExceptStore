import config from "../config.json";

export default {
  json: {
    logs: {
      activated:    config.logs.activated    || false,
      log_channel_id: config.logs.log_channel_id || "",
    },
    channels: {
      ticketChannel:      config.channels.ticketChannel      || "",
      parentTicket:       config.channels.parentTicket       || "",
      parentPurchase:     config.channels.parentPurchase     || "",
      storeChannel:       config.channels.storeChannel       || "",
      givewayChannel:     config.channels.givewayChannel     || "",
      suggestionsChannel: config.channels.suggestionsChannel || "",
      welcomeChannel:     config.channels.welcomeChannel     || "",
      rankAlertsChannel:  config.channels.rankAlertsChannel || "",
      ticketsLogChannel: config.channels.ticketsLogChannel || "",
    },
    roles: {
      customer: (config.roles as any).customer || "",
      bronze:   (config.roles as any).bronze   || "",
      silver:   (config.roles as any).silver   || "",
      gold:     (config.roles as any).gold     || "",
      diamond:  (config.roles as any).diamond  || "",
      autorole: (config.roles as any).autorole || "1517153574210113638",
      staff: (config.roles as any).staff || "1517149263174439093"
    },
    messages: {
      termsInEnglish:       config.messages.termsInEnglish       || "",
      termsInPortuguese:    config.messages.termsInPortuguese    || "",
      suggestionDescription: config.messages.suggestionDescription || "",
      ticketDescription:    config.messages.ticketDescription    || "",
      commissionsTicket:    config.messages.commissionsTicket    || "",
      supportTicket:        config.messages.supportTicket        || "",
      mentionBotMessage: config.messages.mentionBotMessage || "",
    },
  },
};
