import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Навигация',
  description: 'Пример навигации',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <ul>
              <li><Link href="/">Пользователи</Link></li>
              <li><Link href="/calendar">Календарь</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}