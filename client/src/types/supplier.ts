export type SupplierStatus = 'Active' | 'Deactive';

export interface Supplier {
  id?: number;
  name: string;
  address: string;
  amount: string;
  company: string;
  deliveryDate: string;
  status: SupplierStatus;
}
