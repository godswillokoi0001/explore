'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  CartItem,
  DEFAULT_CART_ITEMS,
  OrderRecord,
  PRODUCTS,
  SAMPLE_ORDER,
} from '@/lib/catalog';

const CART_STORAGE_KEY = 'testpoint_cart';
const CART_INITIALIZED_KEY = 'testpoint_cart_initialized';
const LAST_ORDER_KEY = 'testpoint_last_order';
const ORDERS_STORAGE_KEY = 'testpoint_orders';

let cachedCartItems: CartItem[] = DEFAULT_CART_ITEMS;
let cachedLastOrder: OrderRecord = SAMPLE_ORDER;
let storeLoaded = false;
const listeners = new Set<() => void>();

function normalizeCartImages(items: CartItem[]): CartItem[] {
  return items.map((item) => {
    const matched = PRODUCTS.find((p) => p.id === item.id);
    if (matched && (!item.img || item.img.includes('googleusercontent.com'))) {
      return { ...item, img: matched.image };
    }
    return item;
  });
}

function loadFromStorage() {
  if (typeof window === 'undefined' || storeLoaded) return;
  storeLoaded = true;
  try {
    const initialized = localStorage.getItem(CART_INITIALIZED_KEY);
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        cachedCartItems = normalizeCartImages(parsed);
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cachedCartItems));
      }
    } else if (!initialized) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(DEFAULT_CART_ITEMS));
      localStorage.setItem(CART_INITIALIZED_KEY, '1');
      cachedCartItems = DEFAULT_CART_ITEMS;
    }

    const lastRaw = localStorage.getItem(LAST_ORDER_KEY);
    if (lastRaw) {
      const parsedOrder = JSON.parse(lastRaw) as OrderRecord;
      if (parsedOrder && parsedOrder.ref) {
        cachedLastOrder = parsedOrder;
      }
    }
  } catch {
    // Ignore storage unavailability
  }
}

function emitStoreChange() {
  listeners.forEach((cb) => cb());
}

function subscribeStore(cb: () => void) {
  loadFromStorage();
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY || e.key === LAST_ORDER_KEY) {
      storeLoaded = false;
      loadFromStorage();
      emitStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  loadFromStorage();
  return cachedCartItems;
}

function getCartServerSnapshot(): CartItem[] {
  return DEFAULT_CART_ITEMS;
}

function getLastOrderSnapshot(): OrderRecord {
  loadFromStorage();
  return cachedLastOrder;
}

function getLastOrderServerSnapshot(): OrderRecord {
  return SAMPLE_ORDER;
}

function writeCart(next: CartItem[]) {
  cachedCartItems = next;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    localStorage.setItem(CART_INITIALIZED_KEY, '1');
  } catch {
    // Ignore storage quota errors
  }
  emitStoreChange();
}

export interface FlyToCartEvent {
  id: number;
  img: string;
  name: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface CartContextValue {
  items: CartItem[];
  lastOrder: OrderRecord;
  totalCount: number;
  subtotal: number;
  drawerOpen: boolean;
  cartPulseKey: number;
  flyEvent: FlyToCartEvent | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    item: Omit<CartItem, 'qty'>,
    qty?: number,
    originEl?: HTMLElement | null
  ) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  saveOrder: (
    order: Omit<OrderRecord, 'ref' | 'stageIndex' | 'createdAt'>
  ) => OrderRecord;
  findOrder: (ref: string) => OrderRecord | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeStore,
    getCartSnapshot,
    getCartServerSnapshot
  );
  const lastOrder = useSyncExternalStore(
    subscribeStore,
    getLastOrderSnapshot,
    getLastOrderServerSnapshot
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const [flyEvent, setFlyEvent] = useState<FlyToCartEvent | null>(null);
  const flyTimeoutRef = useRef<number | null>(null);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback(
    (item: Omit<CartItem, 'qty'>, qty = 1, originEl?: HTMLElement | null) => {
      const prev = getCartSnapshot();
      const idx = prev.findIndex((entry) => entry.id === item.id);
      const next =
        idx >= 0
          ? prev.map((entry, i) =>
              i === idx ? { ...entry, qty: entry.qty + qty } : entry
            )
          : [...prev, { ...item, qty }];
      writeCart(next);
      setCartPulseKey((k) => k + 1);

      if (typeof window !== 'undefined' && originEl) {
        const targetEl = document.querySelector<HTMLElement>('[data-cart-target="true"]');
        if (targetEl) {
          const originRect = originEl.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();
          const eventId = Date.now();
          setFlyEvent({
            id: eventId,
            img: item.img,
            name: item.name,
            startX: originRect.left + originRect.width / 2,
            startY: originRect.top + originRect.height / 2,
            endX: targetRect.left + targetRect.width / 2,
            endY: targetRect.top + targetRect.height / 2,
          });
          if (flyTimeoutRef.current) {
            window.clearTimeout(flyTimeoutRef.current);
          }
          flyTimeoutRef.current = window.setTimeout(() => {
            setFlyEvent((cur) => (cur?.id === eventId ? null : cur));
          }, 620);
        }
      }
    },
    []
  );

  const updateQty = useCallback((id: string, delta: number) => {
    const prev = getCartSnapshot();
    const next = prev.map((entry) =>
      entry.id === id ? { ...entry, qty: Math.max(1, entry.qty + delta) } : entry
    );
    writeCart(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const prev = getCartSnapshot();
    writeCart(prev.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const saveOrder = useCallback(
    (orderInput: Omit<OrderRecord, 'ref' | 'stageIndex' | 'createdAt'>): OrderRecord => {
      const randomNum = Math.floor(1000 + Math.random() * 8999);
      const ref = `TP-2026-${randomNum}`;
      const record: OrderRecord = {
        ...orderInput,
        ref,
        stageIndex: 0,
        createdAt: new Date().toISOString(),
      };
      cachedLastOrder = record;
      try {
        localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(record));
        const existingRaw = localStorage.getItem(ORDERS_STORAGE_KEY);
        const existing: OrderRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
        const nextOrders = [record, ...(Array.isArray(existing) ? existing : [])];
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
      } catch {
        // Ignore storage errors
      }
      writeCart([]);
      setDrawerOpen(false);
      return record;
    },
    []
  );

  const findOrder = useCallback((ref: string): OrderRecord | null => {
    const clean = ref.trim().toUpperCase();
    if (!clean || clean === SAMPLE_ORDER.ref) {
      return SAMPLE_ORDER;
    }
    const latest = getLastOrderSnapshot();
    if (latest?.ref?.toUpperCase() === clean) return latest;
    try {
      const listRaw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (listRaw) {
        const list = JSON.parse(listRaw) as OrderRecord[];
        const found = list.find((o) => o.ref?.toUpperCase() === clean);
        if (found) return found;
      }
    } catch {
      // Ignore
    }
    return null;
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + (item.qty || 1), 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * (item.qty || 1), 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      lastOrder,
      totalCount,
      subtotal,
      drawerOpen,
      cartPulseKey,
      flyEvent,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      saveOrder,
      findOrder,
    }),
    [
      items,
      lastOrder,
      totalCount,
      subtotal,
      drawerOpen,
      cartPulseKey,
      flyEvent,
      openDrawer,
      closeDrawer,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      saveOrder,
      findOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
