import { useState } from 'react'

// Görev ekleme formu.
// gorevEkle fonksiyonunu üst bileşenden (GorevPaneli) props ile alır.
function GorevFormu({ gorevEkle }) {
  const [metin, setMetin] = useState('')
  const [hata, setHata] = useState('')

  function formGonder(event) {
    event.preventDefault() // sayfanın yenilenmesini engelle

    // trim(): baştaki ve sondaki boşlukları siler
    const temizMetin = metin.trim()

    // Boş veya yalnızca boşluktan oluşan görev reddedilir
    if (temizMetin === '') {
      setHata('Görev boş olamaz.')
      return
    }

    gorevEkle(temizMetin)

    // Giriş alanını ve hata mesajını temizle
    setMetin('')
    setHata('')
  }

  return (
    <div>
      <form className="form" onSubmit={formGonder}>
        <input
          type="text"
          placeholder="Yeni görev yazın"
          value={metin}
          onChange={(event) => setMetin(event.target.value)}
        />
        <button type="submit" className="btn btn-ekle">
          Ekle
        </button>
      </form>

      {hata !== '' && <p className="hata-mesaji">{hata}</p>}
    </div>
  )
}

export default GorevFormu
