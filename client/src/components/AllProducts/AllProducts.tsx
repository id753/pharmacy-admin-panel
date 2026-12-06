import type { Product } from '../../types/product.ts';
import ProductRow from '../ProductRow/ProductRow.tsx';
import css from './AllProducts.module.css';

interface AllProductsProps {
  products: Product[];
  filterQuery: string;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const AllProducts = ({
  products,
  filterQuery,
  onEdit,
  onDelete,
}: AllProductsProps) => {
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className={css.container}>
      <h2 className={css.title}>All products</h2>
      <table className={css.table}>
        <thead>
          <tr className={css.headerRow}>
            <th>Product Info</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Suppliers</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((item) => {
            return (
              <ProductRow
                onDelete={onDelete}
                onEdit={onEdit}
                key={item.id}
                {...item}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AllProducts;
