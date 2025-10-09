import { RefObject } from "react";

export interface Section {
  index: number;
  id: string;
  title: string;
  description: string;
  image?: string;
  video?: string;
  ref: RefObject<HTMLDivElement | null>;
}