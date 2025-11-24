import { LanguageProvider } from '../src/context/LanguageContext';
import '../src/index.css';
import '@toutix/whitelabel/dist/toutix-whitelabel.css';

export const metadata = {
  title: 'FC Nord',
  description: 'FC Nord Fan Engagement Platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

