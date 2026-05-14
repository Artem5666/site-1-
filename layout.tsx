import './globals.css';
import Script from 'next/script';
import GlobalAssistant from '../components/GlobalAssistant'; // ПРАВИЛЬНЫЙ ПУТЬ К АССИСТЕНТУ

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 5.0,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#050505',
};

export const metadata = {
  title: 'Union Alpha — Ecosystem',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Union Alpha',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <Script src="https://unpkg.com/html5-qrcode" strategy="beforeInteractive" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js" strategy="beforeInteractive" />
      </head>
      <body>
        {children}
        <GlobalAssistant />
      </body>
    </html>
  );
}