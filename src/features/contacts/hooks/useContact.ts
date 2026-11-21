import type { ContactForm } from '@/features/contacts/types/contact.types';
import { useQuery } from '@tanstack/react-query';
import { contactApi } from '../api/contact.api';
import { contactKeys } from '../api/contact.keys';

export function useContact({ id }: { id: string }) {
  return useQuery<ContactForm>({
    queryKey: contactKeys.detail(id),
    queryFn: () => contactApi.getById(id),
    enabled: !!id,
  });
}
