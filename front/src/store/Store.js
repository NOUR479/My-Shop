import { proxy } from "valtio";
export const store = proxy({
  panier: [],
  count: 0,
});
