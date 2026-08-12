export type Screen =
  | "splash"
  | "onboarding"
  | "login"
  | "register"
  | "home"
  | "menu"
  | "orders"
  | "rewards"
  | "profile"
  | "product"
  | "cart"
  | "checkout"
  | "success"
  | "tracking"
  | "store"
  | "orderDetail"
  | "search"
  | "personalInfo"
  | "savedAddresses"
  | "paymentMethods"
  | "notifications"
  | "helpSupport";

export type Product = {
  id: string | number;
  name: string;
  category: string;
  type: "beverage" | "food";
  price: number;
  desc: string;
  gradient: [string, string];
  bestseller?: boolean;
  isNew?: boolean;
  rating: number;
  ratingCount: number;
};

export type CartItem = {
  cartId: string;
  productId: string | number;
  product?: Product;
  qty: number;
  size?: string;
  temperature?: string;
  sugar?: string;
  ice?: string;
  addOns: string[];
  unitPrice: number;
};

export type PastOrder = {
  id: string;
  date: string;
  store: string;
  items: string;
  total: number;
  status: "Completed" | "Cancelled" | string;
};

export type VoucherPack = {
  id: string | number;
  title: string;
  description: string;
  originalValue: number;
  price: number;
  savePercent: number;
  voucherCount: number;
  purchased?: boolean;
};

export type Outlet = {
  id: string | number;
  name: string;
  address: string;
  distance: string;
  open: boolean;
  hours: string;
  latitude?: number;
  longitude?: number;
};

export type Reward = {
  id: string | number;
  name: string;
  pointCost: number;
  description: string;
};

export type SavedAddress = {
  id: string | number;
  label: string;
  recipient: string;
  address: string;
  isDefault: boolean;
};

export type PaymentMethodItem = {
  id: string | number;
  type: string;
  name: string;
  detail: string;
  isDefault: boolean;
};

export type NotifSettings = {
  orderUpdates: boolean;
  promotions: boolean;
  rewards: boolean;
  appUpdates: boolean;
};

export type NotificationItem = {
  id: string | number;
  title: string;
  body: string;
  time: string;
  read: boolean;
};

export type ActiveOrder = {
  id: string;
  store: string;
  items: string;
  total: number;
  eta: string;
};

export type PendingAction =
  | { type: "checkout" }
  | { type: "favorite"; productId: string | number }
  | { type: "redeem"; rewardId: string | number }
  | { type: "buyVoucherPack"; packId: string | number }
  | null;
