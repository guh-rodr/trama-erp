import { Button } from '@/components/Button';
import { useDialog } from '@/contexts/dialog/dialog-context';
import type { ContactRow } from '@/features/contacts/types/contact.types';
import { SaleFormOverviewTab } from '@/features/sales/components/SaleForm/SaleFormOverviewTab';
import { SalePaymentTab } from '@/features/sales/components/SaleForm/SalePaymentTab';
import { SaleSummary } from '@/features/sales/components/SaleForm/SaleSummary';
import { useCreateSale } from '@/features/sales/hooks/useCreateSale';
import type { SaleForm } from '@/features/sales/types/sale.types';
import { calcSaleSummary } from '@/functions/calcSaleSummary';
import { getTodayDate } from '@/lib/date';
import { Fragment, useCallback, useRef, useState } from 'react';
import { FormProvider, useForm, type SubmitHandler } from 'react-hook-form';
import toast from 'react-hot-toast';

interface Props {
  defaultCustomer?: Pick<ContactRow, 'id' | 'name'>;
  onCreate?: () => void;
}

const currentDate = getTodayDate();

const steps = [
  { id: 'customer', label: 'Cliente' },
  { id: 'products', label: 'Produtos' },
  { id: 'payment', label: 'Pagamento' },
] as const;

type SaleStep = (typeof steps)[number]['id'];

export function SaleFormDrawer({ onCreate, defaultCustomer }: Props) {
  const form = useForm<SaleForm>({
    defaultValues: {
      customerId: defaultCustomer?.id,
      purchasedAt: currentDate,
      items: [{}],
      receivables: [],
      payments: [],
    },
  });

  const onError = useCallback(() => {
    toast.error('Existem campos vazios ou inválidos.', { id: 'form-error' });
  }, []);

  const { mutate, isPending } = useCreateSale();
  const { closeDialog } = useDialog();
  const [step, setStep] = useState<SaleStep>('customer');
  const contentRef = useRef<HTMLDivElement>(null);

  const hasErrors = Object.keys(form.formState.errors).length > 0;

  const onSubmit: SubmitHandler<SaleForm> = (data) => {
    const { total, received } = calcSaleSummary({
      entry: data.entry,
      items: data.items,
      payments: data.payments,
      receivables: data.receivables,
    });

    if (received > total || hasErrors) return;

    mutate(data, {
      onSuccess: () => {
        closeDialog();
        onCreate?.();
      },
    });
  };

  const currentStepIndex = steps.findIndex((item) => item.id === step);

  const navigateTo = (nextStep: SaleStep) => {
    setStep(nextStep);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const handleContinue = async () => {
    if (step === 'customer') {
      const isDateValid = await form.trigger('purchasedAt', { shouldFocus: true });
      if (!isDateValid) {
        toast.error('Informe uma data válida para a venda.');
        return;
      }

      navigateTo('products');
      return;
    }

    const areItemsValid = await form.trigger('items', { shouldFocus: true });
    if (!areItemsValid) {
      toast.error('Complete os produtos, variantes e preços antes de continuar.');
      return;
    }

    navigateTo('payment');
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onError)} className="flex h-full min-h-0 flex-col">
        <nav aria-label="Etapas da venda" className="flex items-center gap-3 border-b border-neutral-300 pb-3 pt-2">
          {steps.map((item, index) => {
            const isCurrent = item.id === step;
            const isComplete = index < currentStepIndex;

            return (
              <Fragment key={item.id}>
                <button
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  disabled={!isComplete && !isCurrent}
                  onClick={() => isComplete && navigateTo(item.id)}
                  className="flex shrink-0 items-center gap-2 rounded-md text-left disabled:cursor-default"
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold ${
                      isCurrent || isComplete
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-neutral-300 bg-white text-neutral-500'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`whitespace-nowrap text-sm ${isCurrent ? 'font-semibold text-neutral-900' : 'text-neutral-500'}`}
                  >
                    {item.label}
                    {item.id === 'customer' && <span className="ml-1 text-xs font-normal">(opcional)</span>}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <span className="h-px min-w-28 flex-1 bg-neutral-300" aria-hidden="true" />
                )}
              </Fragment>
            );
          })}
        </nav>

        <div ref={contentRef} className="min-h-0 flex-1 py-4">
          <div className={`h-full ${step === 'customer' || step === 'products' ? '' : 'hidden'}`}>
            <SaleFormOverviewTab step={step === 'products' ? 'products' : 'customer'} />
          </div>
          <div className={`h-full ${step === 'payment' ? '' : 'hidden'}`}>
            <SalePaymentTab />
          </div>
        </div>

        <div className="mt-auto border-t border-neutral-300 pt-3">
          <SaleSummary />
          <div className="mt-4 flex justify-between gap-3">
            {currentStepIndex > 0 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => navigateTo(steps[currentStepIndex - 1].id)}
                className="min-w-28"
              >
                Voltar
              </Button>
            ) : (
              <span />
            )}

            {step === 'payment' ? (
              <Button type="submit" isLoading={isPending} className="min-w-40 text-center">
                Finalizar venda
              </Button>
            ) : (
              <Button type="button" onClick={handleContinue} className="min-w-32">
                Continuar
              </Button>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
