import { useEffect, useState } from 'react';
import css from './SuppliersPage.module.css';
import FilterForm from '../../components/FilterForm/FilterForm';
import AllSuppliers from '../../components/AllSuppliers/AllSuppliers';
import AddNewSupplier from '../../components/AddNewSupplier/AddNewSupplier';
import AddSupplierModal from '../../components/SupplierModalAdd/AddSupplierModal';
import type { Supplier } from '../../types/supplier';
import EditSupplierModal from '../../components/SupplierModalEdit/EditSupplierModal';

const STORAGE_KEY = 'pharmacy_suppliers';

const INITIAL_SUPP: Supplier[] = [
  {
    id: 1,
    name: 'Mirko Fisuk',
    address: 'Medicine',
    amount: '11',
    company: 'Beximco',
    deliveryDate: 'August 1, 2023',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Mirko Fisuk',
    address: 'Medicine',
    amount: '8527.58',
    company: 'Beximco',
    deliveryDate: 'August 1, 2023',
    status: 'Deactive',
  },
  {
    id: 3,
    name: 'Mirko Fisuk',
    address: 'Medicine',
    amount: '11',
    company: 'Beximco',
    deliveryDate: 'August 11, 2023',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Mirko Fisuk',
    address: 'Medicine',
    amount: '8527.58',
    company: 'Beximco',
    deliveryDate: 'August 1, 2003',
    status: 'Deactive',
  },
];

const SuppliersPage = () => {
  const [supplier, setSupplier] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_SUPP;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(supplier));
  }, [supplier]);

  const [filterQuery, setFilterQuery] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null
  );

  const handleAddSupplier = (newSupplierData: Omit<Supplier, 'id'>) => {
    const newSupplier: Supplier = {
      id: Date.now(),
      ...newSupplierData,
    };

    setSupplier((prev) => [...prev, newSupplier]);
  };

  const handleSaveEdit = (updatedSupplier: Supplier) => {
    setSupplier((prev) =>
      prev.map((item) =>
        item.id === updatedSupplier.id ? updatedSupplier : item
      )
    );
  };

  return (
    <div className={css.container}>
      <div className={css.subContainer}>
        <FilterForm placeholder="User Name" onFilter={setFilterQuery} />
        <AddNewSupplier onOpen={handleOpenModal} />
      </div>

      <AllSuppliers
        supplier={supplier}
        filterQuery={filterQuery}
        onEdit={(item) => setSelectedSupplier(item)}
      />

      {isModalOpen && (
        <AddSupplierModal
          onAdd={handleAddSupplier}
          onClose={handleCloseModal}
        />
      )}

      {selectedSupplier && (
        <EditSupplierModal
          supplier={selectedSupplier}
          onSave={handleSaveEdit}
          onClose={() => setSelectedSupplier(null)}
        />
      )}
    </div>
  );
};
export default SuppliersPage;
