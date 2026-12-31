import { DatePickerRange } from '@/components/DatePickerRange';
import { useQueryParams } from '@/hooks/useQueryParams';
import { useStatsParams } from '@/features/stats/hooks/useStatsParams';

export function StatsDatePicker() {
  const { startDate, endDate } = useStatsParams();
  const { queryParams, setQueryParams } = useQueryParams();

  return (
    <DatePickerRange
      value={{ startDate, endDate }}
      onChange={(range, preset) => {
        const period = preset === 'yesterday' ? null : preset;
        setQueryParams({ ...queryParams, ...range, period });
      }}
    />
  );
}
