import { useForm } from 'react-hook-form';
import css from './ProductModal.module.css';
import { useEffect } from 'react';

interface ProductModalProps {
  onClose: () => void;
}

interface ModalForm {
  name: string;
  category: string;
  stock: number;
  suppliers: string;
  price: string;
}

const CATEGORIES = [
  'Medicine',
  'Head',
  'Hand',
  'Dental Care',
  'Skin Care',
  'Eye Care',
  'Vitamins & Supplements',
  'Orthopedic Products',
  'Baby Care',
];

const ProductModal = ({ onClose }: ProductModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ModalForm>();

  const onSubmit = (data: ModalForm) => {
    console.log(data);
    reset();
    onClose();
  };
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={css.backdrop} onClick={handleBackdropClick}>
      <div className={css.modalContainer}>
        {/* <div className={css.modalContainer} onClick={(e) => e.stopPropagation()}> */}
        <h4 className={css.title}>Add a new product</h4>
        <button type="button" onClick={onClose} className={css.closeButton}>
          <svg className={css.CloseIcon} width="26" height="26">
            <use href="/symbol-defs.svg#icon-close" />
          </svg>
        </button>

        <form onSubmit={handleSubmit(onSubmit)} className={css.form}>
          <div className={css.fieldWrapper}>
            <div className={css.fieldGroup}>
              <input
                {...register('name', {
                  required: 'Product Info is required',
                })}
                placeholder="Product Info"
                className={css.input}
              />
              <p className={css.errorText}>{errors.name?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <select
                {...register('category', {
                  required: 'Category is required',
                })}
                className={css.select}
                defaultValue=""
              >
                <option value="" disabled>
                  Category
                </option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <p className={css.errorText}>{errors.category?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                type="number"
                {...register('stock', {
                  required: 'Stock is required',
                  valueAsNumber: true,
                })}
                placeholder="Stock"
                className={css.input}
              />
              <p className={css.errorText}>{errors.stock?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                {...register('price', {
                  required: 'Price is required',
                })}
                placeholder="Price"
                className={css.input}
              />
              <p className={css.errorText}>{errors.price?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                {...register('suppliers', {
                  required: 'Suppliers is required',
                })}
                placeholder="Suppliers"
                className={css.input}
              />
              <p className={css.errorText}>{errors.suppliers?.message}</p>
            </div>
          </div>

          <div className={css.buttonsWrapper}>
            <button type="submit" className={css.mainButton}>
              Add
            </button>
            <button
              type="button"
              onClick={onClose}
              className={css.cancelButton}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
