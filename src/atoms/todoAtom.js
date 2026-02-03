import { atom } from "recoil";

/*
  Átomo responsável por armazenar
  a lista de tarefas
*/
export const todoListState = atom({
  key: "todoListState", // chave única
  default: [], // lista vazia inicialmente
});
