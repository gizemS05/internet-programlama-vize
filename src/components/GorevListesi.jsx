// Görevleri listeleyen bileşen.
// Gösterilecek görevleri ve işlem fonksiyonlarını props ile alır.
function GorevListesi({ gorevler, gorevDegistir, gorevSil }) {
  return (
    <ul className="liste">
      {gorevler.map((gorev) => (
        <li key={gorev.id} className="liste-ogesi">
          <label className="gorev-etiket">
            <input
              type="checkbox"
              checked={gorev.tamamlandi}
              onChange={() => gorevDegistir(gorev.id)}
            />
            {/* Tamamlanan görevin metnine üzeri çizili stil ver */}
            <span className={gorev.tamamlandi ? 'tamamlandi' : ''}>
              {gorev.baslik}
            </span>
          </label>
          <button className="btn btn-sil" onClick={() => gorevSil(gorev.id)}>
            Sil
          </button>
        </li>
      ))}
    </ul>
  )
}

export default GorevListesi
