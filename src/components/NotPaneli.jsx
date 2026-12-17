import { useState } from 'react'
import OgrenciFormu from './OgrenciFormu'
import OgrenciListesi from './OgrenciListesi'

// Öğrenci Not Takip Paneli (Soru 1)
// Öğrenci listesini (state) bu bileşen tutar ve yönetir.
function NotPaneli() {
  const [ogrenciler, setOgrenciler] = useState([])

  // Yeni öğrenci ekle
  function ogrenciEkle(ad, not) {
    const yeniOgrenci = {
      id: crypto.randomUUID(), // her kayıt için benzersiz id
      ad: ad,
      not: not,
    }
    // Eski diziyi değiştirmeden, sonuna yeni öğrenciyi ekleyerek YENİ dizi oluştur
    setOgrenciler([...ogrenciler, yeniOgrenci])
  }

  // id'si verilen öğrenciyi sil
  function ogrenciSil(id) {
    // filter(): id'si eşleşmeyenleri tutar, YENİ bir dizi döndürür
    setOgrenciler(ogrenciler.filter((ogrenci) => ogrenci.id !== id))
  }

  // --- İstatistikler (her çizimde güncel listeden hesaplanır) ---
  const toplamOgrenci = ogrenciler.length

  let notToplami = 0
  for (const ogrenci of ogrenciler) {
    notToplami = notToplami + ogrenci.not
  }

  // Öğrenci yoksa "—", varsa 2 ondalık basamaklı ortalama
  const ortalama =
    toplamOgrenci === 0 ? '—' : (notToplami / toplamOgrenci).toFixed(2)

  return (
    <section className="panel">
      <h2>Öğrenci Not Takip Paneli</h2>

      <OgrenciFormu ogrenciEkle={ogrenciEkle} />

      <div className="istatistikler">
        <div className="istatistik">
          <span>Öğrenci Sayısı</span>
          <strong>{toplamOgrenci}</strong>
        </div>
        <div className="istatistik">
          <span>Ortalama Not</span>
          <strong>{ortalama}</strong>
        </div>
      </div>

      <OgrenciListesi ogrenciler={ogrenciler} ogrenciSil={ogrenciSil} />
    </section>
  )
}

export default NotPaneli
