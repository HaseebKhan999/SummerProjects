import type { CustomerTabProps } from "@/types";

const DUMMY_RESERVATIONS = [
  { id: "r1", asset: "Vehicle #204", date: "2026-06-01" },
  { id: "r2", asset: "Room #12", date: "2026-06-15" },
];

export function CustomerReservationsTab({ customerId }: CustomerTabProps) {
  return (
    <ul className="customer-reservations-tab">
      {DUMMY_RESERVATIONS.map((res) => (
        <li key={res.id} className="customer-reservation-item">
          <span>{res.asset}</span>
          <span>{res.date}</span>
        </li>
      ))}
    </ul>
  );
}