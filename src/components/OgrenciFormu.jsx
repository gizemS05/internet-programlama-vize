import { useState } from 'react'

// Öğrenci ekleme formu.
// ogrenciEkle fonksiyonunu üst bileşenden (NotPaneli) props ile alır.
function OgrenciFormu({ ogrenciEkle }) {
  // Kontrollü form: giriş alanlarının değerleri state içinde tutulur
  const [ad, setAd] = useState('')
  const [not, setNot] = useState('')
  const [hata, setHata] = useState('')

  function formGonder(event) {
    // Formun sayfayı yenilemesini engelle
    event.preventDefault()

    const temizAd = ad.trim()

    // --- Doğrulama kuralları ---
    if (temizAd === '') {
      setHata('Öğrenci adı boş bırakılamaz.')
      return
    }

    if (not === '') {
      setHata('Not boş bırakılamaz.')
      return
    }

    const sayiNot = Number(not)

    if (isNaN(sayiNot)) {
      setHata('Not geçerli bir sayı olmalıdır.')
      return
    }

    if (sayiNot < 0 || sayiNot > 100) {
      setHata('Not 0 ile 100 arasında olmalıdır.')
      return
    }

    // Her şey doğruysa: üst bileşene yeni öğrenciyi gönder
    ogrenciEkle(temizAd, sayiNot)

    // Formu ve hata mesajını temizle
    setAd('')
    setNot('')
    setHata('')
  }

  return (
    <div>
      <form className="form" onSubmit={formGonder}>
        <input
          type="text"
          placeholder="Öğrenci adı"
          value={ad}
          onChange={(event) => setAd(event.target.value)}
        />
        <input
          type="number"
          placeholder="Not (0-100)"
          value={not}
          onChange={(event) => setNot(event.target.value)}
        />
        <button type="submit" className="btn btn-ekle">
          Ekle
        </button>
      </form>

      {/* Hata varsa mesajı göster, yoksa hiçbir şey gösterme */}
      {hata !== '' && <p className="hata-mesaji">{hata}</p>}
    </div>
  )
}

export default OgrenciFormu
