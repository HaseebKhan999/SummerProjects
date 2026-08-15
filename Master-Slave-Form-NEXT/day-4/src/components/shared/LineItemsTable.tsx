import { LineItemsTableProps } from '@/types';

const formatAmount = (amount: number, currency: string) =>
  `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

export const LineItemsTable = ({
  items,
  totalLabel = 'Total',
  currency = 'Rs. ',
}: LineItemsTableProps) => {
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <table className="line-items-table">
      <thead>
        <tr>
          <th className="line-items-table__header">Item</th>
          <th className="line-items-table__header line-items-table__header--right">Amount</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="line-items-table__row">
            <td className="line-items-table__cell">{item.label}</td>
            <td className="line-items-table__cell line-items-table__cell--right">
              {formatAmount(item.amount, currency)}
            </td>
          </tr>
        ))}
        <tr className="line-items-table__row line-items-table__row--total">
          <td className="line-items-table__cell">{totalLabel}</td>
          <td className="line-items-table__cell line-items-table__cell--right">
            {formatAmount(total, currency)}
          </td>
        </tr>
      </tbody>
    </table>
  );
};