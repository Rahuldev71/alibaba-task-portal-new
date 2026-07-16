export enum ActiveTab {
  APPLICATION_MANAGEMENT = "APPLICATION_MANAGEMENT",
  BANK_ACCOUNT = "BANK_ACCOUNT",
  HOME_BACKGROUND = "HOME_BACKGROUND",
  PARTNER_PROFILE = "PARTNER_PROFILE",
  PRODUCT_TEMPLATE = "PRODUCT_TEMPLATE",
  SPECIAL_ITEM = "SPECIAL_ITEM",
  TASK_CONTRACT = "TASK_CONTRACT",
  TIME = "TIME",
  SHOPPING_CART = "SHOPPING_CART",
  WITHDRAWAL = "WITHDRAWAL",
  SETTINGS = "SETTINGS",
  AUTH = "AUTH",
  LOGOUT = "LOGOUT",
}

export interface Product {
  id: string;
  name: string;
  capital: number;
  commission: number; // e.g. 0.20 for 20% or 0.50 for 50%
  imageUrl: string;
}

export interface TaskState {
  id: string;
  label: string;
  scenarioType:
    | "FUND_ANALYSIS_FREEZING"
    | "KEY_RECOVERY"
    | "SYSTEM_DETECTION_BANK_ERROR"
    | "SYSTEM_DETECTION_WITHDRAWAL_VIOLATION"
    | "SYSTEM_ACTIVATED_COUNTDOWN"
    | "TASK_RESERVATION_CONTRACT"
    | "SUSPENDED_WITHDRAWALS_ERROR";
  details: any;
}

export interface SuccessOverlayState {
  isOpen: boolean;
  type: "WITHDRAWAL_SUCCESS" | "WITHDRAWAL_FAILED" | "REGISTRATION_SUCCESS" | "TRANSACTION_SUCCESS";
  accountName: string;
  amount: number;
  commissionRange: string;
}

export interface WithdrawalRequest {
  id: string;
  method: string;
  number: string;
  amount: number;
  status: "PENDING" | "APPROVED" | "FAILED";
  timestamp: string;
}

export interface SaleRecord {
  id: string;
  productName: string;
  capital: number;
  commission: number;
  profit: number;
  timestamp: string;
}

export interface UserProfile {
  username: string;
  fullName: string;
  balance: number;
  creditValue: number;
  isAccountLocked: boolean;
  withdrawals: WithdrawalRequest[];
  salesHistory: SaleRecord[];
  phone?: string;
  nid?: string;
  gender?: "MALE" | "FEMALE" | "";
}

