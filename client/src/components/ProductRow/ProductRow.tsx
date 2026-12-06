import type { Product } from '../../types/product';
import css from './ProductRow.module.css';

export interface ProductRowProps {
  id: number;
  name: string;
  category: string;
  stock: number;
  suppliers: string;
  price: string;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductRow = ({
  id,
  name,
  category,
  stock,
  suppliers,
  price,
  onEdit,
  onDelete,
}: ProductRowProps) => {
  const handleEditClick = () => {
    onEdit({ id, name, category, stock, suppliers, price });
  };

  return (
    <tr className={css.row}>
      <td>{name}</td>
      <td>{category}</td>
      <td>{stock}</td>
      <td>{suppliers}</td>
      <td>{price}</td>
      <td>
        <div className={css.buttonContainer}>
          <button
            onClick={handleEditClick}
            type="button"
            className={css.editButton}
          >
            <svg className={css.editIcon} width="16" height="16">
              <use href="/symbol-defs.svg#icon-edit" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(id)}
            type="button"
            className={css.deleteButton}
          >
            <svg className={css.deleteIcon} width="16" height="16">
              <use href="/symbol-defs.svg#icon-delete" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProductRow;
