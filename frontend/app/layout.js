import './globals.css';

export const metadata = {
  title: 'Delta Plus Gamification',
  description: 'لوحة إدارة العمل والتحفيز الداخلي - Delta Plus',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
