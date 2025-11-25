import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { EventListPageContainer, initWhiteLabel } from '@toutix/whitelabel';

const Events = () => {

    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
      initWhiteLabel({
        baseUrl: 'https://stg.api.toutix.com',
        whiteLabelToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJvcmdhbml6YXRpb25JZCI6IjM1MjE1MDNhLTY2NDUtNDhkYy1hOTdkLTEyNGM4ZDhmZjhhOCIsInB1YmxpY0tleSI6InBrX2xpdmVfMDBkZThmMDMyYzFkNDA0NCIsImVudmlyb25tZW50IjoibGl2ZSIsImlhdCI6MTc2NDAwODA0NCwiZXhwIjoxNzY0MDExNjQ0fQ.5jDQYv5dvKITuVdPvMs0EsvWDgpZmgh0-diiU2iFBig',
        stripePublicKey: 'pk_test_51OjNO1L6oeMlaoGU6CjNs3HlOgqKEXnwOmJXQnfraRe5PDL7q3Q7AkrFVezntaCZ8h2NYibYtjjEwEK7BFoVnWkv001eJdfSBQ',
        googleMapsApiKey: 'AIzaSyCidtqaopvT2q-kHiveVPqdl44Yc3eAVVU' 
      });
  
      setIsLoaded(true);
    }, []);
    if (!isLoaded) return <div>Loading...</div>;
    
    return (
        <Layout>
            <div className="container" style={{ padding: '200px 20px' }}>
                <EventListPageContainer/>
            </div>
        </Layout>
    );
};

export default Events;

