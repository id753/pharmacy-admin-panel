import { useEffect, useState } from 'react';
import css from './ProductsPage.module.css';
import FilterForm from '../../components/FilterForm/FilterForm';
import AllProducts from '../../components/AllProducts/AllProducts';
import AddNewProduct from '../../components/AddNewProduct/AddNewProduct';
import type { Product } from '../../types/product';
import AddProductModal from '../../components/ProductModal/AddProductModal';
import EditProductModal from '../../components/ProductModalEdit/EditProductModal';

const STORAGE_KEY = 'pharmacy_products';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Antibiotic 250 mg',
    category: 'Medicine',
    stock: 11,
    suppliers: 'Beximco',
    price: '890.66',
  },
  {
    id: 2,
    name: 'Antibiotic 1250 mg',
    category: 'Medicine',
    stock: 111,
    suppliers: 'Bexco',
    price: '1890.66',
  },
  {
    id: 3,
    name: 'Antibiotic 250 mg',
    category: 'Medicine',
    stock: 11,
    suppliers: 'Beximco',
    price: '8910.66',
  },
  {
    id: 9,
    name: 'Antibiotic 1250 mg',
    category: 'Medicine',
    stock: 111,
    suppliers: 'Bexco',
    price: '1890.66',
  },
  {
    id: 8,
    name: 'Antibiotic 250 mg',
    category: 'Medicine',
    stock: 11,
    suppliers: 'Beximco',
    price: '8910.66',
  },
  {
    id: 7,
    name: 'Antibiotic 1250 mg',
    category: 'Medicine',
    stock: 111,
    suppliers: 'Bexco',
    price: '1890.66',
  },
  {
    id: 5,
    name: 'Antibiotic 250 mg',
    category: 'Medicine',
    stock: 11,
    suppliers: 'Beximco',
    price: '8910.66',
  },
];

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const [filterQuery, setFilterQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      id: Date.now(),
      ...newProductData,
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const handleSaveEdit = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id ? updatedProduct : item
      )
    );
  };

  const handleDeleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className={css.container}>
      <div className={css.subContainer}>
        <FilterForm
          placeholder="Product Name"
          onFilter={(query) => setFilterQuery(query)}
        />
        <AddNewProduct onOpen={() => setIsAddModalOpen(true)} />
      </div>

      <AllProducts
        products={products}
        filterQuery={filterQuery}
        onEdit={(product) => setSelectedProduct(product)}
        onDelete={handleDeleteProduct}
      />

      {isAddModalOpen && (
        <AddProductModal
          onAdd={handleAddProduct}
          onClose={() => setIsAddModalOpen(false)}
        />
      )}

      {selectedProduct && (
        <EditProductModal
          product={selectedProduct}
          onSave={handleSaveEdit}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductsPage;
