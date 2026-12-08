import { useSyncExternalStore } from "react";
import { getProduct } from "./products";

type CartState = {
  lines: Record<string, number>;
  open: boolean;
  hydrated: boolean;
};

const STORAGE_KEY = "chiedza-cart-v1";
const EMPTY: CartState = { lines: {}, open: false, hydrated: false };

let state: CartState = EMPTY;
const listeners = new Set<() => void>();

function update(next: Partial<CartState>, persist = false) {
  state = { ...state, ...next };
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
    } catch {
      // Storage may be unavailable (private mode); cart still works in memory.
    }
  }
  listeners.forEach((l) => l());
}

function hydrate() {
  if (state.hydrated || typeof window === "undefined") return;
  let lines: Record<string, number> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) lines = JSON.parse(raw);
  } catch {
    lines = {};
  }
  update({ lines, hydrated: true });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  hydrate();
  return () => {
    listeners.delete(listener);
  };
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );
}

export function addToCart(id: string, qty = 1) {
  const current = state.lines[id] ?? 0;
  update({ lines: { ...state.lines, [id]: current + qty } }, true);
}

export function setQuantity(id: string, qty: number) {
  const lines = { ...state.lines };
  if (qty <= 0) delete lines[id];
  else lines[id] = qty;
  update({ lines }, true);
}

export function removeFromCart(id: string) {
  const lines = { ...state.lines };
  delete lines[id];
  update({ lines }, true);
}

export function setCartOpen(open: boolean) {
  update({ open });
}

export function getCartDetails(lines: Record<string, number>) {
  const items = Object.entries(lines)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((x): x is { product: NonNullable<ReturnType<typeof getProduct>>; qty: number } =>
      Boolean(x.product),
    );
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
  return { items, count, total };
}
