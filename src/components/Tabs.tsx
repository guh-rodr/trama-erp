export interface TabOption {
  label: string;
  value: string | null;
}

interface Props {
  value: string | null;
  onChange: (value: string | null) => void;
  tabs: TabOption[];
}

export function Tabs({ value, onChange, tabs }: Props) {
  return (
    <div className="flex w-fit items-center shadow-xs p-1 bg-white rounded-lg text-sm border border-neutral-200 text-neutral-500">
      {tabs.map((tab) => (
        <button
          key={tab.value ?? ''}
          type="button"
          aria-pressed={tab.value === value}
          onClick={() => onChange(tab.value)}
          className={`rounded-lg p-1 h-full ${tab.value === value ? 'bg-emerald-300/10 text-emerald-500 border-emerald-100' : 'hover:text-black border-transparent'} border transition-colors`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
