"use client";

import { KeyValueRow } from "@/components/shared/KeyValueRow";
import { LineItemsTable } from "@/components/shared/LineItemsTable";
import { useCompensationQuery } from "../../../hooks/useCompensationQuery";
import { useCustomerDetailStore } from "../../../stores/CustomerDetailStoreProvider";

const sumAmounts = (items: { amount: number }[]) =>
  items.reduce((sum, item) => sum + item.amount, 0);

const formatAmount = (amount: number, currency: string) =>
  `${currency}${amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

export const CompensationSummary = () => {
  const empId = useCustomerDetailStore((s) => s.empId);
  const { compensation, isLoading } = useCompensationQuery(empId);

  if (isLoading) return <p className="ct-loading">Loading compensation...</p>;

  if (!compensation) {
    return <p className="ct-loading">No compensation data available for this customer.</p>;
  }

  const { payPeriod, currency, earnings, deductions } = compensation;

  const grossEarnings = sumAmounts(earnings);
  const totalDeductions = sumAmounts(deductions);
  const netPay = grossEarnings - totalDeductions;

  return (
    <div className="container-compensation">
      <div className="compensation-summary">
        <div className="compensation-summary__header">
          <KeyValueRow label="Pay Period" value={payPeriod} />
        </div>

        <div className="compensation-summary__section">
          <h3 className="compensation-summary__section-title">Earnings</h3>
          <LineItemsTable items={earnings} totalLabel="Gross Earnings" currency={currency} />
        </div>

        <div className="compensation-summary__section">
          <h3 className="compensation-summary__section-title">Deductions</h3>
          <LineItemsTable items={deductions} totalLabel="Total Deductions" currency={currency} />
        </div>

        <div className="compensation-summary__net-pay">
          <KeyValueRow label="Net Pay" value={formatAmount(netPay, currency)} emphasize />
        </div>
      </div>
    </div>
  );
};