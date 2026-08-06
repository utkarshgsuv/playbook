import type { FieldSource } from '../../types/playbook';
import FieldTag from '../badges/FieldTag';

interface FormFieldProps {
  label: string;
  source: FieldSource;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  readOnly?: boolean;
}

export default function FormField({ label, source, value, onChange, placeholder, multiline, readOnly }: FormFieldProps) {
  const isReadOnly = readOnly ?? source === 'auto';
  const baseClasses =
    'w-full border bg-bg-0 px-3 py-2 text-sm text-text-0 placeholder:text-text-2 focus:outline-none transition-fast';
  const stateClasses = isReadOnly
    ? 'border-border-1 text-text-1 cursor-default'
    : 'border-border-2 focus:border-accent';

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label className="font-mono text-[11px] uppercase tracking-wide text-text-2">{label}</label>
        <FieldTag source={source} />
      </div>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          readOnly={isReadOnly}
          rows={3}
          className={`${baseClasses} ${stateClasses} resize-none`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          readOnly={isReadOnly}
          className={`${baseClasses} ${stateClasses}`}
        />
      )}
    </div>
  );
}
