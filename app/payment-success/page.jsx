import PaymentSuccessClient from './PaymentSuccessClient';
import { getServerConfig } from '../lib/config';

export default async function PaymentSuccess() {
  // Fetch configuration server-side
  const config = await getServerConfig();

  return <PaymentSuccessClient config={config} />;
}