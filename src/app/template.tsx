/**
 * Sayfa geçişi: CSS animasyonu (JS beklemez, ilk boyamayı geciktirmez).
 * Her rota değişiminde yeniden bağlandığı için animasyon tekrar oynar.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
