<div align="center">

# ExceptStore Bot Assistant

**A fully-featured Discord bot for managing a Minecraft build commission store.**  
Handles the entire flow — from product listing and ticket creation to payment processing and customer ranking.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Discord.js](https://img.shields.io/badge/Discord.js-v14-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.js.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![Mercado Pago](https://img.shields.io/badge/Mercado%20Pago-Payment-009EE3?style=flat-square)](https://www.mercadopago.com.br/)
[![Deployed on Discloud](https://img.shields.io/badge/Hosted-Discloud-7289DA?style=flat-square)](https://discloud.app/)

</div>

---

## Features

### Store System
- Register and manage Minecraft map products with name, price (BRL/USD), dimensions, builder, image, and download link
- Product delivery and purchase tracking per customer

### Ticket System
- Open support, purchase, or commission tickets directly from Discord
- Commission requests with minimum order value enforcement
- Auto-generated welcome embeds and modal-based intake forms

### Payment Processing
- **Mercado Pago** integration with PIX support
- Webhook listeners for real-time payment status updates
- Coupon system with percentage discounts and expiration control

### Customer Management
- Full customer profile with purchase history and total invested
- Automatic rank progression: `Customer → Bronze → Silver → Gold → Diamond`
- `/ranking` leaderboard with the top investors

### Moderation
- `/ban`, `/kick`, `/mute`, `/unmute`, `/unban`, `/clear`
- Suggestion system with dedicated channel forwarding
- Terms of Service management (`/tos`)

### Utilities
- `/ping` — bot latency
- `/profile` — view your or another member's profile
- `/raffle` — raffle/giveaway integration
- Auto-welcome message for new members

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | TypeScript 5 |
| Discord Framework | Discord.js v14 |
| Database | MongoDB + Mongoose |
| HTTP Server | Express |
| Payment Gateway | Mercado Pago SDK |
| Runtime | Node.js 20 |
| Hosting | Discloud |

---

## Project Structure

```
src/
├── index.ts               # Entry point — dynamic handler loader
├── classes/client.ts      # Extended Discord.js Client
├── config/                # Environment and JSON config loaders
├── models/                # Mongoose schemas (Products, Customers, Payments, Coupons...)
├── commands/              # Slash commands grouped by category
│   ├── store/
│   ├── ticket/
│   ├── coupon/
│   ├── moderation/
│   ├── dashboard/
│   └── utility/
├── buttons/               # Button interaction handlers
├── menus/                 # Select menu handlers
├── modals/                # Modal submission handlers
├── events/                # Discord.js event handlers
├── handlers/              # Business logic (payments, tickets, products, coupons)
├── listeners/             # Webhook listeners for payment status
└── utils/                 # Shared utilities
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB database (Atlas or local)
- A Discord application with a bot token
- A [Mercado Pago](https://www.mercadopago.com.br/) account with an access token

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/exceptstore-bot.git
cd exceptstore-bot

# 2. Install dependencies
npm install

# 3. Copy the environment file and fill in your values
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root with the following:

```env
TOKEN=your_discord_bot_token
CLIENT_ID=your_discord_application_id
GUILD_ID=your_discord_server_id
URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
MP_TOKEN=your_mercadopago_access_token
MP_EMAIL=your_mercadopago_email
```

### Running

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
```

---

## Commands Overview

| Command | Description |
|---|---|
| `/store` | Manage store products |
| `/ticket` | Open a commission or support ticket |
| `/profile` | View customer profile and purchase history |
| `/ranking` | Display the top customer leaderboard |
| `/coupon` | Create and manage discount coupons |
| `/dashboard` | Bot configuration panel |
| `/ban` `/kick` `/mute` | Moderation actions |
| `/clear` | Bulk delete messages |
| `/suggestion` | Send a suggestion to the suggestions channel |
| `/tos` | View or update the Terms of Service |
| `/ping` | Check bot latency |
| `/raffle` | Manage raffles and giveaways |

---

## License

This project is for private/educational use. All rights reserved © ExceptStore.
