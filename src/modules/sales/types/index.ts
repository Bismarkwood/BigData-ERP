export interface SalesOrder {
  id: string;
  orderNumber: string;
  customer: string;
  items: SalesItem[];
  totalAmount: number;
  currency: string;
  status: 'draft' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate: string;
}

export interface SalesItem {
  id: string;
  product: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  amount: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  segment: 'enterprise' | 'sme' | 'individual';
  totalRevenue: number;
  status: 'active' | 'inactive';
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  customer: string;
  items: SalesItem[];
  totalAmount: number;
  validUntil: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
}
