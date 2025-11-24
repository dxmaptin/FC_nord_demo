import EventsClient from './EventsClient';
import { getServerConfig } from '../lib/config';

export default async function Events() {
  // Fetch configuration server-side
  const config = await getServerConfig();

  return <EventsClient config={config} />;
}

