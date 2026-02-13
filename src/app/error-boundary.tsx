import { Component, type ErrorInfo, type PropsWithChildren } from 'react'

type ErrorBoundaryState = {
  hasError: boolean
  message: string
}

export class GlobalErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message,
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Global error boundary captured:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' })
    window.location.assign(import.meta.env.BASE_URL || '/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-screen">
          <h1>Something broke unexpectedly</h1>
          <p>{this.state.message || 'Unknown rendering error.'}</p>
          <button type="button" onClick={this.handleReset}>
            Back to Home
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
