import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/customers/1100');
}