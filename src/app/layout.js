import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import './globals.css';

export const metadata = {
  title: 'AstroVerse | AI Astrology - Free Online Horoscope & Kundli',
  description: 'AstroVerse is your one-stop destination for free astrology services, daily horoscopes, kundli generation, and consultations with top astrologers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
