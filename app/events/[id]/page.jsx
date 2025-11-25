import SingleEventClient from './SingleEventClient';
import { getServerConfig } from '../../lib/config';

export default async function SingleEvent({ params }) {
  // Fetch configuration server-side
  const config = await getServerConfig();
  const eventId = params?.id ?? '';

  return <SingleEventClient config={config} eventId={eventId} />;
}