import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import css from './EditProductModal.module.css';
import { useEffect } from 'react';
import type { Product } from '../../types/product';

interface ProductModalProps {
  product: Product;
  onSave: (updatedProduct: Product) => void;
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

const schema = yup.object().shape({
  name: yup.string().trim().required('Product Info is required'),
  category: yup.string().required('Category is required'),
  stock: yup
    .number()
    .typeError('Stock must be a number')
    .min(0, 'Stock cannot be negative')
    .required('Stock is required'),
  price: yup
    .string()
    .required('Price is required')
    .test('is-valid-price', 'Price must be a valid number', (value) => {
      if (!value) return false;
      const normalized = value.trim().replace(',', '.');
      const num = Number(normalized);
      return !isNaN(num) && num >= 0;
    }),
  suppliers: yup.string().trim().required('Suppliers is required'),
});

const EditProductModal = ({ product, onSave, onClose }: ProductModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ModalForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: product.name,
      category: product.category,
      stock: product.stock,
      suppliers: product.suppliers,
      price: product.price,
    },
  });

  useEffect(() => {
    reset({
      name: product.name,
      category: product.category,
      stock: product.stock,
      suppliers: product.suppliers,
      price: product.price,
    });
  }, [product, reset]);

  const onSubmit = (data: ModalForm) => {
    onSave({
      id: product.id,
      ...data,
    });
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
        <h4 className={css.title}>Edit product</h4>
        <button type="button" onClick={onClose} className={css.closeButton}>
          <svg className={css.CloseIcon} width="26" height="26">
            <use href="/symbol-defs.svg#icon-close" />
          </svg>
        </button>

        <form onSubmit={handleSubmit(onSubmit)} className={css.form}>
          <div className={css.fieldWrapper}>
            <div className={css.fieldGroup}>
              <input
                {...register('name')}
                placeholder="Product Info"
                className={css.input}
              />
              <p className={css.errorText}>{errors.name?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <select {...register('category')} className={css.select}>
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
                min="0"
                {...register('stock')}
                placeholder="Stock"
                className={css.input}
              />
              <p className={css.errorText}>{errors.stock?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                type="text"
                inputMode="decimal"
                {...register('price')}
                placeholder="Price"
                className={css.input}
              />
              <p className={css.errorText}>{errors.price?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                {...register('suppliers')}
                placeholder="Suppliers"
                className={css.input}
              />
              <p className={css.errorText}>{errors.suppliers?.message}</p>
            </div>
          </div>

          <div className={css.buttonsWrapper}>
            <button type="submit" className={css.mainButton}>
              Save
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

export default EditProductModal;
