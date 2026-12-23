import { Tabs } from '@/components/Tabs';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { DashboardLayout } from '../../components/DashboardLayout';
import { usePageTitle } from '../../hooks/usePageTitle';

const STATS_TABS = [
  { label: 'Visão geral', value: '.' },
  { label: 'Produtos e estoque', value: 'products-stock' },
  { label: 'Clientes', value: 'customers' },
];

export function StatsPage() {
  usePageTitle('Estatísticas');

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const activeTab = STATS_TABS.find((tab) => tab.value !== '.' && pathname.endsWith(`/${tab.value}`))?.value ?? '.';

  return (
    <DashboardLayout title="Estatísticas">
      <div className="pb-2">
        <Tabs variant="line" value={activeTab} onChange={(value) => navigate(value)} tabs={STATS_TABS} />
      </div>

      <Outlet />
    </DashboardLayout>
  );
}
