'use client';

import React, { useEffect, useState } from 'react';
import { PaymentSuccessPageContainer, initWhiteLabel, configureToken } from '@toutix/whitelabel';
import { useSearchParams } from 'next/navigation';
import Layout from '../../src/components/Layout';
import '@toutix/whitelabel/dist/index.css';

const configAccessToken = () => {
  try {
    const accessToken = JSON.parse(localStorage.getItem('accessToken'));
    if (accessToken) {
      configureToken(accessToken);
    }
  } catch (error) {
    console.error('Error configuring access token:', error);
  }
}

export default function PaymentSuccessClient({ config }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    configAccessToken();
    initWhiteLabel({
      baseUrl: config.baseUrl,
      whiteLabelToken: config.whiteLabelToken,
      stripePublicKey: config.stripePublicKey,
      googleMapsApiKey: config.googleMapsApiKey
    });
    setIsLoaded(true);
  }, [config]);

  if (!isLoaded) return <div>Loading payment success...</div>;

  const paymentIntent = searchParams.get('payment_intent') || '';
  const paymentRecordId = searchParams.get('payment_record_id') || '';

  return (
    <Layout>
      <div className="container" style={{ padding: '200px 20px' }}>
        <PaymentSuccessPageContainer
          paymentIntent={paymentIntent}
          paymentRecordId={paymentRecordId}
        />
      </div>
    </Layout>
  );
}

