import { StatCard } from '@/features/stats/components/StatCard';
import type { FetchStatsParams, StatsResponse } from '@/features/stats/types/stats.types';
import { formatToReal } from '@/functions/currency';
import { getTodayDate } from '@/lib/date';
import { ChartLineUpIcon, CurrencyDollarIcon, HandArrowDownIcon, StackIcon, TicketIcon } from '@phosphor-icons/react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useSearchParams } from 'react-router';

interface Props {
  cards: StatsResponse['cards'];
  method: FetchStatsParams['method'];
}

export function CardsStats({ cards, method }: Props) {
  const [searchParams] = useSearchParams();
  const endDate = searchParams.get('endDate') || getTodayDate();

  const formattedEndAt = format(parseISO(endDate), "dd 'de' MMM, yyyy", {
    locale: ptBR,
  });

  if (method === 'accrual_basis') {
    return (
      <>
        <StatCard icon={StackIcon} label="Vendas realizadas" value={cards.saleCount || 0} />

        <StatCard icon={TicketIcon} label="Ticket médio" value={formatToReal(cards.avgTicket || 0)} />

        <StatCard icon={CurrencyDollarIcon} label="Faturamento" value={formatToReal(cards.invoicing || 0)} />

        <StatCard icon={ChartLineUpIcon} label="Lucro bruto" value={formatToReal(cards.grossProfit || 0)} />

        <StatCard icon={HandArrowDownIcon} label="Lucro líquido" value={formatToReal(cards.netProfit || 0)} />
      </>
    );
  }

  if (method === 'cash_basis') {
    return (
      <>
        <StatCard icon={HandArrowDownIcon} label="Recebimento" value={formatToReal(cards.receipt || 0)} />

        <StatCard icon={TicketIcon} label="Total em Entradas" value={formatToReal(cards.inflow || 0)} />

        <StatCard icon={CurrencyDollarIcon} label="Total em Saídas" value={formatToReal(cards.outflow || 0)} />

        <StatCard icon={ChartLineUpIcon} label="Resultado do Período" value={formatToReal(cards.periodResult || 0)} />

        <StatCard
          icon={ChartLineUpIcon}
          label={`Saldo até ${formattedEndAt}`}
          value={formatToReal(cards.balance || 0)}
        />
      </>
    );
  }
}
