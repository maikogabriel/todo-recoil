import { atom } from "recoil";

/*
  Armazena o filtro atual:
  "all" | "completed" | "pending"
*/
export const todoFilterState = atom({
  key: "todoFilterState",
  default: "all",
});
