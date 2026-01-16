
export enum OrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED'
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PAID = 'PAID',
  REFUNDED = 'REFUNDED'
}

export enum PaymentMethod {
  PAYME = 'Payme',
  CLICK = 'Click'
}

export enum PubgServer {
  GLOBAL = 'Global',
  KR_JP = 'KR/JP',
  VN = 'Vietnam',
  TW = 'Taiwan'
}

export interface UcPackage {
  id: string;
  ucAmount: number;
  bonusAmount?: number;
  priceUzs: number;
  oldPriceUzs?: number;
  isPopular?: boolean;
  image: string;
}

export interface Order {
  id: string;
  playerId: string;
  server: PubgServer;
  packageId: string;
  packageName: string;
  price: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
  adminNote?: string;
}

export interface AdminUser {
  id: string;
  username: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
}
