import { createContext, use } from "react";

/** Returns the address that opens an item. A page that shows items in a panel replaces it, to keep its own address. */
export type GetItemAddress = (key: string) => string;

export const getItemPageAddress: GetItemAddress = (key) => `/items/${encodeURIComponent(key)}`;

export const ItemAddressContext = createContext<GetItemAddress>(getItemPageAddress);

export const useItemAddress = (): GetItemAddress => use(ItemAddressContext);
