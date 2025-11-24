'use client';

import { useState, useEffect } from 'react';
import Layout from '../../src/components/Layout';
import { EventListPageContainer, initWhiteLabel } from '@toutix/whitelabel';

export default function EventsClient({ config }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    initWhiteLabel({
      baseUrl: config.baseUrl,
      whiteLabelToken: config.whiteLabelToken,
      stripePublicKey: config.stripePublicKey,
      googleMapsApiKey: config.googleMapsApiKey
    });

    setIsLoaded(true);
  }, [config]);

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <Layout>
        <style dangerouslySetInnerHTML={{
        __html: `
          [role="dialog"] {
            z-index: 3000 !important;
          }
        `
      }} />
      <div className="container" style={{ padding: '100px 20px' }}>
        <EventListPageContainer/>
      </div>
    </Layout>
  );
}

