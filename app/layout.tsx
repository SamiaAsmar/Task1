import { Poppins } from 'next/font/google';
import AppThemeProvider from './providers/ThemeProvider';

const poppins = Poppins({ subsets: ['latin'], weight: ['400','700'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="antialiased">
        <AppThemeProvider>
          {children}
        </AppThemeProvider>
      </body>
    </html>
  );
}
