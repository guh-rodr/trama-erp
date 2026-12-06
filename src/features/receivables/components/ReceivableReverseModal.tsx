import { useDialog } from '@/contexts/dialog/dialog-context';
import { PaymentReversalForm } from '@/features/receivables/components/PaymentReversalForm';
import { useReceivablePayments } from '@/features/receivables/hooks/useReceivablePayments';
import { useReceivableReverse } from '@/features/receivables/hooks/useReverseReceivable';

interface Props {
  receivableId: string;
}

export function ReceivableReverseModal({ receivableId }: Props) {
  const { closeDialog } = useDialog();

  const { data: payments, isFetching } = useReceivablePayments({ id: receivableId });
  const { mutate, isPending } = useReceivableReverse();

  return (
    <PaymentReversalForm
      isFetchingPayments={isFetching}
      isSubmitting={isPending}
      payments={payments}
      onSubmit={(data) => mutate({ id: receivableId, ...data }, { onSuccess: () => closeDialog() })}
    />
  );
}
