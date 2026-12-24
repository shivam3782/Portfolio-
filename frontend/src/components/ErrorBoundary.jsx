import { Component } from "react";
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <main id="main-content" className="folio lost">
          <p className="eyebrow">Shivam Sharma</p>
          <h1>Something went wrong.</h1>
          <p>Please reload the page to try again.</p>
          <button
            className="button primary"
            onClick={() => window.location.reload()}
          >
            Reload portfolio
          </button>
          <a className="button secondary" href="/">
            Return home
          </a>
        </main>
      );
    return this.props.children;
  }
}
