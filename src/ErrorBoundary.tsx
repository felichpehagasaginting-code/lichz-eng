import { Component, type ErrorInfo, type ReactNode } from "react";
import { data } from "./store";

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error is already captured by the fallback UI without leaking details.
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    const isID = document.documentElement.lang === "id";
    return (
      <main className="error-fallback" role="alert">
        <div className="kicker">Felich Ginting / Error</div>
        <h1>
          {isID
            ? "Terjadi kendala saat memuat halaman"
            : "Something went wrong"}
        </h1>
        <p>
          {isID
            ? "Silakan muat ulang halaman atau buka versi HTML statis tanpa JavaScript."
            : "Try reloading the page, or open the static HTML version without JavaScript."}
        </p>
        <div className="bar">
          <button
            className="pill"
            type="button"
            onClick={() => location.reload()}
          >
            {isID ? "Muat ulang" : "Reload page"}
          </button>
          <a href="/work.html">
            {isID ? "Versi HTML statis" : "Static HTML version"}
          </a>
          <a href={"mailto:" + data.contact.email}>Email</a>
        </div>
      </main>
    );
  }
}
