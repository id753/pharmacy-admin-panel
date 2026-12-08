import type { Supplier } from '../../types/supplier';
import SupplierRow from '../SupplierRow/SupplierRow';
import css from './AllSuppliers.module.css';

interface AllSuppliersProps {
  supplier: Supplier[];
  filterQuery: string;
  onEdit: (product: Supplier) => void;
}

const AllSuppliers = ({ supplier, onEdit, filterQuery }: AllSuppliersProps) => {
  const filteredSuppliers = supplier.filter((item) =>
    item.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className={css.container}>
      <h2 className={css.title}>All suppliers</h2>
      <table className={css.table}>
        <thead>
          <tr className={css.headerRow}>
            <th>Suppliers Info</th>
            <th>Address</th>
            <th>Company</th>
            <th>Delivery date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredSuppliers.map((item) => (
            <SupplierRow onEdit={onEdit} key={item.id} supplier={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllSuppliers;
