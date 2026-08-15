import { KeyValueRowProps } from '@/types';

export const KeyValueRow = ({ label, value, emphasize = false }: KeyValueRowProps) => (
  <div className={`key-value-row ${emphasize ? 'key-value-row--emphasize' : ''}`}>
    <span className="key-value-row__label">{label}</span>
    <span className="key-value-row__value">{value}</span>
  </div>
);