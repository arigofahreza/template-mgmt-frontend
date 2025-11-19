import './globals.css';

export const metadata = {
  title: 'Template Management System',
  description: 'Manage notification templates',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
