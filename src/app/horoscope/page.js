import HoroscopeSection from '@/components/HoroscopeSection/HoroscopeSection';

export const metadata = {
    title: 'Daily Horoscope - Weekly & Monthly Predictions | AstroVerse',
    description: 'Read your free daily, weekly and monthly horoscope for all 12 zodiac signs. Get predictions for love, career and health.',
};

export default function HoroscopeHub() {
    return (
        <div style={{ padding: '20px 0' }}>
            <HoroscopeSection />
        </div>
    );
}
