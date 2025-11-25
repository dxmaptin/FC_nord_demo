/**
 * Server-side configuration utility
 * This function fetches configuration parameters from the server
 * Generates whiteLabelToken dynamically by calling the initialize API
 */
export async function getServerConfig() {
  try {
    // Generate whiteLabelToken by calling the initialize API
    const initializeResponse = await fetch('https://stg.api.toutix.com/whitelabel/api-keys/initialize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        privateKey: 'sk_live_00de8f032c1d4044_a315f657ef8dbcd6ec6898e46732c20ba612c55f9c18a1d8',
        publicKey: 'pk_live_00de8f032c1d4044',
        environment: 'live'
      }),
    });

    if (!initializeResponse.ok) {
      throw new Error(`Failed to initialize API keys: ${initializeResponse.status} ${initializeResponse.statusText}`);
    }

    const initializeData = await initializeResponse.json();
    
    // Extract the token from the response (adjust field name if different)
    const whiteLabelToken = initializeData.token ?? ""
    if (!whiteLabelToken) {
      throw new Error('Token not found in API response');
    }

    return {
      baseUrl: 'https://stg.api.toutix.com',
      whiteLabelToken: whiteLabelToken,
      stripePublicKey: 'pk_test_51OjNO1L6oeMlaoGU6CjNs3HlOgqKEXnwOmJXQnfraRe5PDL7q3Q7AkrFVezntaCZ8h2NYibYtjjEwEK7BFoVnWkv001eJdfSBQ',
      googleMapsApiKey: 'AIzaSyCidtqaopvT2q-kHiveVPqdl44Yc3eAVVU'
    };
  } catch (error) {
    console.error('Error fetching server config:', error);
    // Fallback to prevent app crash - you may want to handle this differently
    throw error;
  }
}

