import { MercadoPagoConfig, Payment } from "mercadopago";
import { config } from "dotenv";

config();

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_TOKEN!,
  options: { timeout: 1200000 },
});

const payment = new Payment(client);

export default async (paymentId: string) => {
  try {
    const response = await payment.get({ id: paymentId });
    return response.status; // Status do pagamento (e.g., "pending", "approved", "rejected")
  } catch (error) {
    console.error("Erro ao buscar pagamento:", error);
    return null;
  }
};
