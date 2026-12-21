import { Component } from 'react';
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) {
      return <div className="center-screen"><p>Something went wrong / ఏదో తప్పు జరిగింది.</p><button className="btn" onClick={() => window.location.assign('/')}>Reload / రీలోడ్</button></div>;
    }
    return this.props.children;
  }
}
