import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
  /** Shown instead of `children` after a render error. */
  fallback?: ReactNode
}

type ErrorBoundaryState = {
  failed: boolean
}

/**
 * Catches render errors below it so one broken section does not blank the page.
 * Error boundaries are the one thing React still requires a class for.
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error caught by ErrorBoundary:', error, info.componentStack)
  }

  override render() {
    if (!this.state.failed) return this.props.children
    return (
      this.props.fallback ?? (
        <section role="alert">
          <div className="wrap">
            <p>Something went wrong showing this page. Please reload, or try again later.</p>
            <p lang="es">Algo salió mal al mostrar esta página. Recárgala o inténtalo más tarde.</p>
          </div>
        </section>
      )
    )
  }
}
