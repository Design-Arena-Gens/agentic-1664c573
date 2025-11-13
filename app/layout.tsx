import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Improving Navigation & Usability - Slides',
  description: 'Curated slide deck with PPTX export',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
