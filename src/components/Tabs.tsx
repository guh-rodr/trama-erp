export interface TabOption<T extends string | null> {
  label: string;
  value: T;
}

interface Props<T extends string | null> {
  value: T;
  onChange: (value: T) => void;
  tabs: TabOption<T>[];
  variant?: 'pill' | 'line';
}

const styles = {
  pill: {
    list: 'w-fit p-1 bg-white rounded-lg border border-neutral-200 shadow-xs',
    tab: 'rounded-lg p-1 border',
    active: 'bg-emerald-300/10 text-emerald-700 border-emerald-100',
    inactive: 'border-transparent hover:text-black',
  },
  line: {
    list: 'gap-6 items-end my-auto border-b border-neutral-200',
    tab: 'pb-2 border-b-3',
    active: 'border-emerald-600 text-emerald-700',
    inactive: 'border-transparent hover:text-black',
  },
};

export function Tabs<T extends string | null>({ value, onChange, tabs, variant = 'pill' }: Props<T>) {
  const s = styles[variant];

  return (
    <div className={`flex items-center text-sm text-neutral-500 ${s.list}`}>
      {tabs.map((tab) => (
        <button
          key={tab.value ?? ''}
          type="button"
          aria-pressed={tab.value === value}
          onClick={() => onChange(tab.value)}
          className={`transition-colors ${s.tab} ${tab.value === value ? s.active : s.inactive}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
