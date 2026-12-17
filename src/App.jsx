import './App.css'
import NotPaneli from './components/NotPaneli'
import GorevPaneli from './components/GorevPaneli'

function App() {
  return (
    <div className="uygulama">
      <header className="ust-baslik">
        <h1>Internet Programlama Vize Projesi</h1>
        <p>Öğrenci Not Takip Paneli ve Yapılacak İşler Uygulaması</p>
      </header>

      <main className="icerik">
        {/* Soru 1 */}
        <NotPaneli />

        {/* Soru 2 */}
        <GorevPaneli />
      </main>
    </div>
  )
}

export default App
