export interface Asset {
  id: string;
  assetTag: string;
  name: string;
  category: 'hardware' | 'software' | 'network' | 'peripheral';
  assignedTo: string;
  department: string;
  status: 'active' | 'maintenance' | 'retired' | 'disposed';
  purchaseDate: string;
  warrantyExpiry: string;
  value: number;
}

export interface License {
  id: string;
  software: string;
  vendor: string;
  totalSeats: number;
  usedSeats: number;
  expiryDate: string;
  cost: number;
  renewalType: 'annual' | 'perpetual' | 'monthly';
}

export interface MaintenanceTicket {
  id: string;
  assetId: string;
  issue: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  reportedBy: string;
  assignedTo: string;
  createdDate: string;
}
