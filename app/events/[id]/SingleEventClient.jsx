'use client';

import React, { useEffect, useState } from 'react';
import { SingleEventPageContainer, initWhiteLabel } from '@toutix/whitelabel';
import Layout from '../../../src/components/Layout';

export default function SingleEventClient({ config, eventId }) {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    initWhiteLabel({
      baseUrl: config.baseUrl,
      whiteLabelToken: config.whiteLabelToken,
      stripePublicKey: config.stripePublicKey,
      googleMapsApiKey: config.googleMapsApiKey
    });
    setIsLoading(true);
  }, [config]);


  return (
    <Layout>
       <style dangerouslySetInnerHTML={{
        __html: `
          [role="dialog"] {
            z-index: 3000 !important;
          }
        `
      }} />
      {isLoading ? (
        <div className="container" style={{ padding: '300px 20px' }}>
          <SingleEventPageContainer eventId={eventId} />
        </div>
      ) : (
        <div>Loading event...</div>
      )}
    </Layout>
  );
}

