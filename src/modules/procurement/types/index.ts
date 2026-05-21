export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendor: string;
  items: PurchaseItem[];
  totalAmount: number;
  currency: string;
  status: 'draft' | 'submitted' | 'approved' | 'received' | 'cancelled';
  createdDate: string;
  expectedDelivery: string;
}

export interface PurchaseItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  status: 'active' | 'inactive' | 'blacklisted';
}

export interface ProcurementRequest {
  id: string;
  requestedBy: string;
  department: string;
  items: string[];
  estimatedCost: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'rejected' | 'fulfilled';
  requestDate: string;
}
