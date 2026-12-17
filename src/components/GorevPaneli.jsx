import { useState } from 'react'
import GorevFormu from './GorevFormu'
import GorevListesi from './GorevListesi'

// Yapılacak İşler Paneli (Soru 2)
// Görev listesini ve seçili filtreyi bu bileşen tutar.
// Öğrenci panelinden tamamen bağımsızdır.
function GorevPaneli() {
  const [gorevler, setGorevler] = useState([])     // ASIL görev dizisi
  const [filtre, setFiltre] = useState('tumu')     // 'tumu' | 'aktif' | 'tamamlanan'

  // Yeni görev ekle (başlangıçta tamamlanmamış)
  function gorevEkle(baslik) {
    const yeniGorev = {
      id: crypto.randomUUID(),
      baslik: baslik,
      tamamlandi: false,
    }
    setGorevler([...gorevler, yeniGorev])
  }

  // Checkbox: ilgili görevin tamamlandi değerini tersine çevir
  function gorevDegistir(id) {
    setGorevler(
      gorevler.map((gorev) =>
        gorev.id === id
          ? { ...gorev, tamamlandi: !gorev.tamamlandi } // kopyası, değeri değişmiş
          : gorev                                       // diğerleri aynen kalır
      )
    )
  }

  // id'si verilen görevi sil
  function gorevSil(id) {
    setGorevler(gorevler.filter((gorev) => gorev.id !== id))
  }

  // --- Filtreleme: yalnızca EKRANDA gösterilecek listeyi hesaplar ---
  // Asıl "gorevler" state'i burada değiştirilmez.
  let gosterilenGorevler = gorevler
  if (filtre === 'aktif') {
    gosterilenGorevler = gorevler.filter((gorev) => !gorev.tamamlandi)
  } else if (filtre === 'tamamlanan') {
    gosterilenGorevler = gorevler.filter((gorev) => gorev.tamamlandi)
  }

  // --- Sayaçlar: filtreden bağımsız, asıl diziden hesaplanır ---
  const toplamSayi = gorevler.length
  const tamamlananSayi = gorevler.filter((gorev) => gorev.tamamlandi).length
  const aktifSayi = toplamSayi - tamamlananSayi

  return (
    <section className="panel">
      <h2>Yapılacak İşler</h2>

      <GorevFormu gorevEkle={gorevEkle} />

      <div className="istatistikler">
        <div className="istatistik">
          <span>Toplam</span>
          <strong>{toplamSayi}</strong>
        </div>
        <div className="istatistik">
          <span>Aktif</span>
          <strong>{aktifSayi}</strong>
        </div>
        <div className="istatistik">
          <span>Tamamlanan</span>
          <strong>{tamamlananSayi}</strong>
        </div>
      </div>

      <div className="filtreler">
        <button
          className={filtre === 'tumu' ? 'btn btn-filtre aktif' : 'btn btn-filtre'}
          onClick={() => setFiltre('tumu')}
        >
          Tümü
        </button>
        <button
          className={filtre === 'aktif' ? 'btn btn-filtre aktif' : 'btn btn-filtre'}
          onClick={() => setFiltre('aktif')}
        >
          Aktif
        </button>
        <button
          className={filtre === 'tamamlanan' ? 'btn btn-filtre aktif' : 'btn btn-filtre'}
          onClick={() => setFiltre('tamamlanan')}
        >
          Tamamlanan
        </button>
      </div>

      {/* Boş durum mesajları */}
      {toplamSayi === 0 ? (
        <p className="bos-mesaj">Henüz görev yok</p>
      ) : gosterilenGorevler.length === 0 ? (
        <p className="bos-mesaj">Bu filtrede görev yok</p>
      ) : (
        <GorevListesi
          gorevler={gosterilenGorevler}
          gorevDegistir={gorevDegistir}
          gorevSil={gorevSil}
        />
      )}
    </section>
  )
}

export default GorevPaneli
