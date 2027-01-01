import type { Icon } from '@phosphor-icons/react';

interface Props {
  icon: Icon;
  label: string;
  isLoading?: boolean;
  description?: string;
  value: string | number;
}

export function StatCard({ icon: Icon, label, isLoading, description, value }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-sm text-neutral-500 flex flex-col justify-between">
      <span className="flex items-center gap-2 text-sm break-words">
        <Icon size={16} />
        {label}
      </span>

      {isLoading ? (
        <span className="p-3 w-12 rounded-md bg-neutral-200 animate-pulse" />
      ) : (
        <>
          <span
            className={`font-semibold ${value.toString().startsWith('-') ? 'text-red-500' : 'text-neutral-800'} flex-1 text-xl block pt-2 pb-1`}
          >
            {value}
          </span>

          {description && <span className="text-sm">{description}</span>}
        </>
      )}
    </div>
  );
}
