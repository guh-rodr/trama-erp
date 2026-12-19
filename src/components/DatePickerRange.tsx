import { CalendarDotsIcon } from '@phosphor-icons/react';
import {
  addDays,
  endOfDay,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isSameDay,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from 'date-fns';
import type { Locale } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useRef, useState } from 'react';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { captalizeFirstLetter } from '../functions/captalizeFirstLetter';
import { useClickOutside } from '../hooks/useClickOutside';

export interface DateRangeValue {
  startDate: string;
  endDate: string;
}

type Preset = 'today' | 'yesterday' | 'week' | 'month' | 'year';

interface Props {
  value: DateRangeValue;
  onChange: (value: DateRangeValue, preset: Preset | null) => void;
}

const locale: Locale = {
  ...ptBR,
  localize: {
    ...ptBR.localize!,
    day: (n) => ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][n],
  },
};

const presets: { label: string; key: Preset; range: (today: Date) => [Date, Date] }[] = [
  { label: 'Hoje', key: 'today', range: (today) => [startOfDay(today), endOfDay(today)] },
  {
    label: 'Ontem',
    key: 'yesterday',
    range: (today) => [startOfDay(addDays(today, -1)), endOfDay(addDays(today, -1))],
  },
  {
    label: 'Esta Semana',
    key: 'week',
    range: (today) => [startOfWeek(today, { locale: ptBR }), endOfWeek(today, { locale: ptBR })],
  },
  { label: 'Este Mês', key: 'month', range: (today) => [startOfMonth(today), endOfMonth(today)] },
  { label: 'Este Ano', key: 'year', range: (today) => [startOfYear(today), endOfYear(today)] },
];

export function DatePickerRange({ value, onChange }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(() => ({
    startDate: parseISO(value.startDate),
    endDate: parseISO(value.endDate),
    key: 'selection',
  }));

  const close = () => setIsOpen(false);
  useClickOutside(containerRef, close);

  const open = () => {
    setDraft({ startDate: parseISO(value.startDate), endDate: parseISO(value.endDate), key: 'selection' });
    setIsOpen(true);
  };

  const matches = (range: [Date, Date]) => isSameDay(range[0], draft.startDate) && isSameDay(range[1], draft.endDate);

  const apply = () => {
    const today = new Date();
    const preset = presets.find((option) => matches(option.range(today)))?.key ?? null;
    onChange(
      { startDate: format(draft.startDate, 'yyyy-MM-dd'), endDate: format(draft.endDate, 'yyyy-MM-dd') },
      preset,
    );
    close();
  };

  const start = parseISO(value.startDate);
  const end = parseISO(value.endDate);
  const display = (date: Date) => captalizeFirstLetter(format(date, "dd 'de' MMM, yyyy", { locale: ptBR }));

  return (
    <div ref={containerRef} className="relative flex">
      <button
        type="button"
        aria-expanded={isOpen}
        className="flex items-center gap-2 font-medium bg-white rounded-[10px] border border-neutral-200 p-2.5 text-sm shadow-xs outline-none hover:bg-neutral-50 transition-colors"
        onClick={open}
      >
        <CalendarDotsIcon weight="duotone" size={16} className="text-neutral-500" />
        {isSameDay(start, end) ? (
          display(start)
        ) : (
          <>
            {display(start)} {' '} – {' '} {display(end)}
          </>
        )}
      </button>
      {isOpen && (
        <div className="absolute mt-12 top-0 rounded-lg shadow-lg overflow-hidden bg-white flex flex-col z-50">
          <div className="flex items-center gap-3 px-2 pb-2 text-sm m-2 z-50 border-b border-neutral-200">
            {presets.map((option) => {
              const range = option.range(new Date());
              return (
                <button
                  type="button"
                  key={option.key}
                  onClick={() => setDraft({ startDate: range[0], endDate: range[1], key: 'selection' })}
                  className={`${matches(range) ? 'text-black border-neutral-300 bg-neutral-100' : 'border-neutral-400 text-neutral-500 hover:text-black'} px-3 py-1 h-fit rounded-2xl border transition-colors`}
                >
                  {option.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={apply}
              className="bg-emerald-300/10 mr-0 ml-auto border border-emerald-100 text-emerald-500 text-sm px-2.5 py-1.5 rounded-lg whitespace-nowrap hover:bg-emerald-100 transition-colors"
            >
              Aplicar
            </button>
          </div>
          <DateRange
            onChange={(item) => {
              if (item.selection.startDate && item.selection.endDate) {
                setDraft({ startDate: item.selection.startDate, endDate: item.selection.endDate, key: 'selection' });
              }
            }}
            moveRangeOnFirstSelection={false}
            months={2}
            ranges={[draft]}
            direction="horizontal"
            locale={locale}
            rangeColors={['#00bc7d']}
            showDateDisplay={false}
            showMonthAndYearPickers={false}
            classNames={{
              monthAndYearPickers: '!hidden',
              monthName: '!text-center !text-neutral-800',
              nextPrevButton: '!mt-22',
              calendarWrapper: '!-mt-17',
              dayNumber: '!font-normal',
            }}
          />
        </div>
      )}
    </div>
  );
}
