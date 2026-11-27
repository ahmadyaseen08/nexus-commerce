import { Component } from 'react';
import { resetDemoData } from '../../services/storage';

// Catches crashes while rendering so the user sees a recovery screen, not a blank page.
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleReset = () => {
    resetDemoData(); // restores demo data in case saved data was damaged
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="error-screen" role="alert">
        <h1>Something went wrong</h1>
        <p>Reload the page to try again. If it keeps happening, reset the demo data to clear any damaged saved data.</p>
        <div className="error-screen__actions">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
          <button type="button" className="btn btn-outline" onClick={this.handleReset}>Reset demo data</button>
        </div>
      </div>
    );
  }
}
