import mongoose from "mongoose";
import { IPayment } from "../objects/IPayment";
const Schema = mongoose.Schema;

const Payments = new Schema<IPayment>({
  userid: {
    type: String,
    required: true,
  },
  paymentid: {
    type: String,
    required: true,
  },
  ticketchannelid: {
    type: String,
    required: true,
  },
  productid: {
    type: String,
    required: true,
  },
});

mongoose.model("kingbuildspayments", Payments);
