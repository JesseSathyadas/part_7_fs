import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error, info) {
    console.error('Bloglist rendering error:', error, info)
  }
  render() {
    if (this.state.hasError) {
      return (
        <section role="alert" className="error-boundary">
          <h2>Something went wrong</h2>
          <p>We could not display this page. Please use the navigation to return to your blogs.</p>
        </section>
      )
    }
    return this.props.children
  }
}
export default ErrorBoundary
