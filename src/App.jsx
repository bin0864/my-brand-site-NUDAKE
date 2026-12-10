import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Dessert from './components/sections/Dessert'
import Campaign from './components/sections/Campaign'
import Teahouse from './components/sections/Teahouse'
import Space from './components/sections/Space'
import Projects from './components/sections/Projects'
import { useTranslation } from 'react-i18next'

function App() {
  const { t } = useTranslation()
  return <>
    <a className="skip-link" href="#main">{t('common.skip')}</a>
    <Header />
    <main id="main">
      <Hero />
      <About />
      {/* <Dessert />
      <Campaign />
      <Teahouse />
      <Space />
      <Projects /> */}
    </main>
    <Footer />
  </>
}
export default App
