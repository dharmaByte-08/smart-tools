import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from './ThemeProvider'
import { ToastProvider } from './ToastProvider'

export function AppProviders({ children }) {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <ToastProvider>{children}</ToastProvider>
      </ThemeProvider>
    </HelmetProvider>
  )
}