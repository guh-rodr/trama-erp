import { Autocomplete } from '@/components/Autocomplete/Autocomplete';
import { Input } from '@/components/Input';
import { Label } from '@/components/Label';
import { useDialog } from '@/contexts/dialog/dialog-context';
import { ContactFormModal } from '@/features/contacts/components/ContactFormModal';
import type { ContactRow } from '@/features/contacts/types/contact.types';
import { SaleItemsTable } from '@/features/sales/components/SaleForm/SaleItemsTable';
import type { SaleForm } from '@/features/sales/types/sale.types';
import { useCustomersOptions } from '@/hooks/useCustomers';
import { getTodayDate } from '@/lib/date';
import { PlusIcon, UserIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

interface Props {
  step: 'customer' | 'products';
  defaultCustomer?: Pick<ContactRow, 'id' | 'name'>;
}

const currentDate = getTodayDate();

export function SaleFormOverviewTab({ step, defaultCustomer }: Props) {
  const [customer, setCustomer] = useState({ id: '', query: '' });
  const { control, setValue, register } = useFormContext<SaleForm>();
  const { openDialog } = useDialog();

  const { data: customers, status, enableFetch } = useCustomersOptions({ search: customer.query });

  const mappedCustomers = customers
    ? customers.map((customer) => ({
        label: customer.name,
        value: customer.id,
      }))
    : [];

  const options = [
    ...(defaultCustomer && !mappedCustomers.some((c) => c.value === defaultCustomer.id)
      ? [{ label: defaultCustomer.name, value: defaultCustomer.id }]
      : []),
    ...mappedCustomers,
  ];

  const handleAddCustomer = () => {
    openDialog({
      type: 'modal',
      title: 'Adicionar novo cliente',
      content: <ContactFormModal onCreate={(newId) => setValue('customerId', newId)} />,
    });
  };

  const handleChangeInput = (value: string) => {
    setCustomer((state) => ({ ...state, query: value }));
  };

  return (
    <div className="h-full overflow-y-auto">
      <section className={`space-y-4 ${step === 'customer' ? '' : 'hidden'}`} aria-label="Cliente e data">
        <div className="flex gap-3 [&>div]:flex-1">
          <div>
            <Label>Cliente</Label>
            <Controller
              name="customerId"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  placeholder="Cliente (opcional)"
                  value={field.value}
                  status={status}
                  onOpen={enableFetch}
                  onChangeInput={handleChangeInput}
                  onChangeOption={field.onChange}
                  options={options}
                  renderOption={(option) => (
                    <span>
                      <UserIcon weight="bold" className="inline mr-2" />
                      {option.label}
                    </span>
                  )}
                >
                  <Autocomplete.Action onClick={handleAddCustomer}>
                    <PlusIcon weight="bold" />
                    Novo cliente
                  </Autocomplete.Action>
                </Autocomplete>
              )}
            />
          </div>

          <div>
            <Label>Data da venda</Label>
            <Input type="date" defaultValue={currentDate} {...register('purchasedAt', { required: true })} />
          </div>
        </div>
      </section>

      <section className={`${step === 'products' ? '' : 'hidden'}`} aria-label="Produtos">
        <Label>Produtos da venda</Label>
        <SaleItemsTable />
      </section>
    </div>
  );
}
