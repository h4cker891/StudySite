import './globals.css';

export const metadata = {
  title: 'Playport — Tiny games, big fun',
  description: 'A bright little game hub for quick breaks.'
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
