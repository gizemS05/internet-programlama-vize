// Öğrencileri listeleyen bileşen.
// ogrenciler dizisini ve ogrenciSil fonksiyonunu props ile alır.
function OgrenciListesi({ ogrenciler, ogrenciSil }) {
  // Hiç öğrenci yoksa liste yerine bilgi mesajı göster
  if (ogrenciler.length === 0) {
    return <p className="bos-mesaj">Henüz öğrenci eklenmedi</p>
  }

  return (
    <ul className="liste">
      {/* map(): dizideki her öğrenci için bir <li> oluşturur */}
      {ogrenciler.map((ogrenci) => (
        <li key={ogrenci.id} className="liste-ogesi">
          <span className="ogrenci-ad">{ogrenci.ad}</span>
          <span className="not-rozeti">{ogrenci.not}</span>
          <button
            className="btn btn-sil"
            onClick={() => ogrenciSil(ogrenci.id)}
          >
            Sil
          </button>
        </li>
      ))}
    </ul>
  )
}

export default OgrenciListesi
