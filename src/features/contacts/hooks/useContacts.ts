import { useTableParams } from '@/hooks/useTableParams';
import { useQuery } from '@tanstack/react-query';
import { contactApi } from '../api/contact.api';
import { contactKeys } from '../api/contact.keys';
import type { ContactResponse } from '../types/contact.types';

export function useContacts() {
  const { params } = useTableParams();

  return useQuery<ContactResponse>({
    queryKey: contactKeys.list(params),
    queryFn: () => contactApi.list(params),
  });
}
