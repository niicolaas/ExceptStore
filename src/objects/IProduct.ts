import { Document } from "mongoose";

export interface IProduct extends Document {
  _id: string;
  name: string;
  description: string;
  builder: string;
  isunique: Boolean;
  pricereal: string;
  pricedollar: string;
  dimensions: string;
  download: string;
  color: string;
  image: string;
  messageid: string;
}
