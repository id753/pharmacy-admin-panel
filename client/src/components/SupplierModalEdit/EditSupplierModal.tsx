import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import css from './EditSupplierModal.module.css';
import { useEffect } from 'react';
import type { Supplier, SupplierStatus } from '../../types/supplier';

interface SupplierModalProps {
  supplier: Supplier;
  onSave: (updatedProduct: Supplier) => void;
  onClose: () => void;
}

interface ModalForm {
  name: string;
  address: string;
  amount: string;
  company: string;
  deliveryDate: string;
  status: SupplierStatus;
}

const STATUS: SupplierStatus[] = ['Active', 'Deactive'];

const schema = yup.object().shape({
  name: yup.string().trim().required('Name is required'),

  address: yup.string().trim().required('Address is required'),

  status: yup
    .mixed<SupplierStatus>()
    .oneOf(STATUS, 'Invalid status')
    .required('Status is required'),

  company: yup.string().trim().required('Company is required'),

  amount: yup
    .string()
    .required('Amount is required')
    .test('is-valid-amount', 'Amount must be a valid number', (value) => {
      if (!value) return false;
      const normalized = value.trim().replace(',', '.');
      const num = Number(normalized);
      return !isNaN(num) && num >= 0;
    }),

  deliveryDate: yup
    .string()
    .required('Date is required')
    .test('is-valid-date', 'Invalid date', (value) => {
      if (!value) return false;
      return !Number.isNaN(Date.parse(value));
    }),
});

const EditSupplierModal = ({
  supplier,
  onSave,
  onClose,
}: SupplierModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ModalForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: supplier.name,
      address: supplier.address,
      amount: supplier.amount,
      company: supplier.company,
      deliveryDate: supplier.deliveryDate,
      status: supplier.status,
    },
  });

  useEffect(() => {
    reset({
      name: supplier.name,
      address: supplier.address,
      amount: supplier.amount,
      company: supplier.company,
      deliveryDate: supplier.deliveryDate,
      status: supplier.status,
    });
  }, [supplier, reset]);

  const onSubmit = (data: ModalForm) => {
    onSave({
      id: supplier.id,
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
        <h4 className={css.title}>Add a new supplier</h4>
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
                placeholder="Supplier Info"
                className={css.input}
              />
              <p className={css.errorText}>{errors.name?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                {...register('address')}
                placeholder="Address"
                className={css.input}
              />
              <p className={css.errorText}>{errors.address?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                {...register('company')}
                placeholder="Company"
                className={css.input}
              />
              <p className={css.errorText}>{errors.company?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                type="date"
                {...register('deliveryDate')}
                placeholder="Delivery date"
                className={css.input}
              />
              <p className={css.errorText}>{errors.deliveryDate?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <input
                type="text"
                inputMode="decimal"
                {...register('amount')}
                placeholder="Amount"
                className={css.input}
              />
              <p className={css.errorText}>{errors.amount?.message}</p>
            </div>

            <div className={css.fieldGroup}>
              <select {...register('status')} className={css.select}>
                <option value="" disabled>
                  Status
                </option>
                {STATUS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <p className={css.errorText}>{errors.status?.message}</p>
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

export default EditSupplierModal;
