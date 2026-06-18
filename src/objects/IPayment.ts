import { Document } from "mongoose";

export interface IPayment extends Document {
  userid: string;
  paymentid: string;
  ticketchannelid: string;
  productid: string;
}
