import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Header } from './Header'
import { Footer } from './Footer'
import { RouteFocusManager } from './RouteFocusManager'

export function MainLayout() {
  const { t } = useTranslation('a11y')

  return (
    <div className="flex min-h-screen flex-col">
      <RouteFocusManager />
      <Header />
      <main id="main-content" className="flex-1" aria-label={t('mainContent')} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}