// Mock data for StockMaster inventory system

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  supplier: string;
  price: number;
  quantity: number;
  minStock: number;
  barcode: string;
  description: string;
  image?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  company: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  totalAmount: number;
  date: string;
}

export interface Purchase {
  id: string;
  productId: string;
  productName: string;
  supplierId: string;
  supplierName: string;
  quantity: number;
  purchasePrice: number;
  date: string;
}

export interface StockActivity {
  id: string;
  productName: string;
  type: "Stock In" | "Stock Out" | "Adjustment";
  quantity: number;
  date: string;
  user: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Staff";
  status: "Active" | "Inactive";
  createdAt: string;
}

export const mockProducts: Product[] = [
  { id: "PRD-001", name: "MacBook Pro 16\"", category: "Electronics", brand: "Apple", supplier: "TechWorld Supplies", price: 2499.99, quantity: 15, minStock: 5, barcode: "1234567890123", description: "M3 Pro chip laptop", createdAt: "2026-02-15" },
  { id: "PRD-002", name: "Wireless Mouse MX3", category: "Electronics", brand: "Logitech", supplier: "TechWorld Supplies", price: 99.99, quantity: 42, minStock: 10, barcode: "1234567890124", description: "Ergonomic wireless mouse", createdAt: "2026-02-18" },
  { id: "PRD-003", name: "Office Chair Pro", category: "Home Appliances", brand: "Herman Miller", supplier: "FurniPro Ltd", price: 899.00, quantity: 8, minStock: 3, barcode: "1234567890125", description: "Ergonomic office chair", createdAt: "2026-02-20" },
  { id: "PRD-004", name: "A4 Paper Pack 500", category: "Stationery", brand: "PaperOne", supplier: "OfficeHub", price: 12.99, quantity: 3, minStock: 20, barcode: "1234567890126", description: "Premium A4 paper", createdAt: "2026-02-22" },
  { id: "PRD-005", name: "Samsung 27\" Monitor", category: "Electronics", brand: "Samsung", supplier: "TechWorld Supplies", price: 449.99, quantity: 22, minStock: 5, barcode: "1234567890127", description: "4K UHD monitor", createdAt: "2026-02-25" },
  { id: "PRD-006", name: "Organic Green Tea", category: "Groceries", brand: "TeaVita", supplier: "FreshMart Wholesale", price: 8.99, quantity: 0, minStock: 15, barcode: "1234567890128", description: "100 tea bags organic", createdAt: "2026-03-01" },
  { id: "PRD-007", name: "USB-C Hub 7-in-1", category: "Electronics", brand: "Anker", supplier: "TechWorld Supplies", price: 59.99, quantity: 35, minStock: 10, barcode: "1234567890129", description: "Multi-port USB hub", createdAt: "2026-03-02" },
  { id: "PRD-008", name: "Standing Desk", category: "Home Appliances", brand: "FlexiSpot", supplier: "FurniPro Ltd", price: 599.00, quantity: 4, minStock: 5, barcode: "1234567890130", description: "Electric standing desk", createdAt: "2026-03-03" },
];

export const mockCategories: Category[] = [
  { id: "CAT-001", name: "Electronics", description: "Electronic devices and accessories", productCount: 4 },
  { id: "CAT-002", name: "Groceries", description: "Food and beverage items", productCount: 1 },
  { id: "CAT-003", name: "Fashion", description: "Clothing and accessories", productCount: 0 },
  { id: "CAT-004", name: "Stationery", description: "Office supplies and stationery", productCount: 1 },
  { id: "CAT-005", name: "Home Appliances", description: "Furniture and home equipment", productCount: 2 },
];

export const mockSuppliers: Supplier[] = [
  { id: "SUP-001", name: "John Carter", phone: "+1-555-0101", email: "john@techworld.com", address: "123 Tech Ave, San Francisco, CA", company: "TechWorld Supplies" },
  { id: "SUP-002", name: "Sarah Miller", phone: "+1-555-0102", email: "sarah@furnipro.com", address: "456 Furniture Blvd, Austin, TX", company: "FurniPro Ltd" },
  { id: "SUP-003", name: "Mike Chen", phone: "+1-555-0103", email: "mike@officehub.com", address: "789 Office Park, Denver, CO", company: "OfficeHub" },
  { id: "SUP-004", name: "Lisa Park", phone: "+1-555-0104", email: "lisa@freshmart.com", address: "321 Market St, Portland, OR", company: "FreshMart Wholesale" },
];

export const mockSales: Sale[] = [
  { id: "INV-001", productId: "PRD-001", productName: "MacBook Pro 16\"", quantity: 2, price: 2499.99, totalAmount: 4999.98, date: "2026-03-05" },
  { id: "INV-002", productId: "PRD-002", productName: "Wireless Mouse MX3", quantity: 5, price: 99.99, totalAmount: 499.95, date: "2026-03-05" },
  { id: "INV-003", productId: "PRD-005", productName: "Samsung 27\" Monitor", quantity: 1, price: 449.99, totalAmount: 449.99, date: "2026-03-04" },
  { id: "INV-004", productId: "PRD-007", productName: "USB-C Hub 7-in-1", quantity: 3, price: 59.99, totalAmount: 179.97, date: "2026-03-04" },
  { id: "INV-005", productId: "PRD-003", productName: "Office Chair Pro", quantity: 1, price: 899.00, totalAmount: 899.00, date: "2026-03-03" },
];

export const mockPurchases: Purchase[] = [
  { id: "PO-001", productId: "PRD-001", productName: "MacBook Pro 16\"", supplierId: "SUP-001", supplierName: "TechWorld Supplies", quantity: 10, purchasePrice: 2100.00, date: "2026-02-28" },
  { id: "PO-002", productId: "PRD-004", productName: "A4 Paper Pack 500", supplierId: "SUP-003", supplierName: "OfficeHub", quantity: 50, purchasePrice: 9.50, date: "2026-03-01" },
  { id: "PO-003", productId: "PRD-006", productName: "Organic Green Tea", supplierId: "SUP-004", supplierName: "FreshMart Wholesale", quantity: 30, purchasePrice: 6.00, date: "2026-03-02" },
];

export const mockStockActivities: StockActivity[] = [
  { id: "SA-001", productName: "MacBook Pro 16\"", type: "Stock Out", quantity: 2, date: "2026-03-05 14:30", user: "Admin" },
  { id: "SA-002", productName: "Wireless Mouse MX3", type: "Stock Out", quantity: 5, date: "2026-03-05 13:15", user: "Staff" },
  { id: "SA-003", productName: "A4 Paper Pack 500", type: "Stock In", quantity: 50, date: "2026-03-04 10:00", user: "Manager" },
  { id: "SA-004", productName: "Samsung 27\" Monitor", type: "Stock Out", quantity: 1, date: "2026-03-04 09:45", user: "Admin" },
  { id: "SA-005", productName: "Standing Desk", type: "Adjustment", quantity: -2, date: "2026-03-03 16:20", user: "Manager" },
];

export const mockUsers: User[] = [
  { id: "USR-001", name: "Alex Johnson", email: "alex@stockmaster.com", role: "Admin", status: "Active", createdAt: "2026-01-01" },
  { id: "USR-002", name: "Maria Garcia", email: "maria@stockmaster.com", role: "Manager", status: "Active", createdAt: "2026-01-15" },
  { id: "USR-003", name: "James Wilson", email: "james@stockmaster.com", role: "Staff", status: "Active", createdAt: "2026-02-01" },
  { id: "USR-004", name: "Emma Brown", email: "emma@stockmaster.com", role: "Staff", status: "Inactive", createdAt: "2026-02-10" },
];

export const dashboardStats = {
  totalProducts: mockProducts.length,
  lowStockProducts: mockProducts.filter(p => p.quantity > 0 && p.quantity <= p.minStock).length,
  outOfStockProducts: mockProducts.filter(p => p.quantity === 0).length,
  totalSales: mockSales.reduce((sum, s) => sum + s.totalAmount, 0),
};

export const salesChartData = [
  { month: "Oct", sales: 12400, purchases: 9800 },
  { month: "Nov", sales: 18200, purchases: 14500 },
  { month: "Dec", sales: 22100, purchases: 11200 },
  { month: "Jan", sales: 15800, purchases: 13600 },
  { month: "Feb", sales: 19500, purchases: 16200 },
  { month: "Mar", sales: 7028, purchases: 21475 },
];

export const stockLevelData = [
  { name: "MacBook Pro", stock: 15, min: 5 },
  { name: "Mouse MX3", stock: 42, min: 10 },
  { name: "Office Chair", stock: 8, min: 3 },
  { name: "A4 Paper", stock: 3, min: 20 },
  { name: "Monitor 27\"", stock: 22, min: 5 },
  { name: "Green Tea", stock: 0, min: 15 },
  { name: "USB-C Hub", stock: 35, min: 10 },
  { name: "Standing Desk", stock: 4, min: 5 },
];
