import { useContext } from "react";
import { StoreContext, type StoreState } from "./StoreContext";

export const useStore = function(): StoreState {
  const store = useContext(StoreContext);

  if (null === store) {
    throw new Error('Missing Store context');
  }

  return store;
}