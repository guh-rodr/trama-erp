import { useQueryParams } from '../hooks/useQueryParams';
import { Tabs, type TabOption } from './Tabs';

interface Props {
  prop: string;
  defaultValue: string;
  tabs: TabOption<string>[];
}

export function QueryTabs({ prop, defaultValue, tabs }: Props) {
  const { queryParams, setQueryParams } = useQueryParams();
  const current = queryParams[prop];

  return (
    <Tabs
      value={typeof current === 'string' && current ? current : defaultValue}
      onChange={(value) => setQueryParams({ ...queryParams, [prop]: value })}
      tabs={tabs}
    />
  );
}
