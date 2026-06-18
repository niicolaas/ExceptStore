import { Document } from "mongoose";

export interface IClient extends Document {
  customeri: string;
  boughts: number;
  moneyInvested: number;
  rank: string;
}
