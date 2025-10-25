"use client";

import { useTheme } from "@/lib/theme-context";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="min-h-screen w-11/12 mx-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1
            className={`text-4xl font-bold ${
              theme === "github-dark"
                ? "text-github-dark-fg-default"
                : "text-github-light-fg-default"
            }`}
          >
            GitHub Theme Demo
          </h1>
          <button
            onClick={toggleTheme}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              theme === "github-dark"
                ? "bg-github-dark-accent-emphasis text-white hover:bg-github-dark-accent-muted"
                : "bg-github-light-accent-emphasis text-white hover:bg-github-light-accent-muted"
            }`}
          >
            Switch to {theme === "github-dark" ? "Light" : "Dark"} Theme
          </button>
        </div>

        {/* Color Palette Demo */}
        <div
          className={`p-6 rounded-lg border ${
            theme === "github-dark"
              ? "bg-github-dark-canvas-subtle border-github-dark-border-default"
              : "bg-github-light-canvas-subtle border-github-light-border-default"
          }`}
        >
          <h2
            className={`text-2xl font-semibold mb-6 ${
              theme === "github-dark"
                ? "text-github-dark-fg-default"
                : "text-github-light-fg-default"
            }`}
          >
            Color Palette
          </h2>

          {/* Text Colors */}
          <div className="mb-8">
            <h3
              className={`text-lg font-medium mb-4 ${
                theme === "github-dark"
                  ? "text-github-dark-fg-default"
                  : "text-github-light-fg-default"
              }`}
            >
              Text Colors
            </h3>
            <div className="space-y-3">
              <div
                className={`p-3 rounded ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-inset"
                    : "bg-github-light-canvas-inset"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-default"
                      : "text-github-light-fg-default"
                  }
                >
                  Default text color - Primary content
                </p>
              </div>
              <div
                className={`p-3 rounded ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-inset"
                    : "bg-github-light-canvas-inset"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-muted"
                      : "text-github-light-fg-muted"
                  }
                >
                  Muted text color - Secondary content
                </p>
              </div>
              <div
                className={`p-3 rounded ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-inset"
                    : "bg-github-light-canvas-inset"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-subtle"
                      : "text-github-light-fg-subtle"
                  }
                >
                  Subtle text color - Placeholder, metadata
                </p>
              </div>
            </div>
          </div>

          {/* Accent Colors */}
          <div className="mb-8">
            <h3
              className={`text-lg font-medium mb-4 ${
                theme === "github-dark"
                  ? "text-github-dark-fg-default"
                  : "text-github-light-fg-default"
              }`}
            >
              Accent Colors
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div
                className={`p-4 rounded-lg text-center ${
                  theme === "github-dark"
                    ? "bg-github-dark-accent-emphasis"
                    : "bg-github-light-accent-emphasis"
                }`}
              >
                <div className="text-white font-medium">Accent</div>
              </div>
              <div
                className={`p-4 rounded-lg text-center ${
                  theme === "github-dark"
                    ? "bg-github-dark-success-emphasis"
                    : "bg-github-light-success-emphasis"
                }`}
              >
                <div className="text-white font-medium">Success</div>
              </div>
              <div
                className={`p-4 rounded-lg text-center ${
                  theme === "github-dark"
                    ? "bg-github-dark-attention-emphasis"
                    : "bg-github-light-attention-emphasis"
                }`}
              >
                <div className="text-white font-medium">Attention</div>
              </div>
              <div
                className={`p-4 rounded-lg text-center ${
                  theme === "github-dark"
                    ? "bg-github-dark-danger-emphasis"
                    : "bg-github-light-danger-emphasis"
                }`}
              >
                <div className="text-white font-medium">Danger</div>
              </div>
            </div>
          </div>

          {/* Background Colors */}
          <div>
            <h3
              className={`text-lg font-medium mb-4 ${
                theme === "github-dark"
                  ? "text-github-dark-fg-default"
                  : "text-github-light-fg-default"
              }`}
            >
              Background Colors
            </h3>
            <div className="space-y-3">
              <div
                className={`p-4 rounded border ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-default border-github-dark-border-default"
                    : "bg-github-light-canvas-default border-github-light-border-default"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-default"
                      : "text-github-light-fg-default"
                  }
                >
                  Default canvas background
                </p>
              </div>
              <div
                className={`p-4 rounded border ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-subtle border-github-dark-border-default"
                    : "bg-github-light-canvas-subtle border-github-light-border-default"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-default"
                      : "text-github-light-fg-default"
                  }
                >
                  Subtle canvas background
                </p>
              </div>
              <div
                className={`p-4 rounded border ${
                  theme === "github-dark"
                    ? "bg-github-dark-canvas-inset border-github-dark-border-muted"
                    : "bg-github-light-canvas-inset border-github-light-border-muted"
                }`}
              >
                <p
                  className={
                    theme === "github-dark"
                      ? "text-github-dark-fg-default"
                      : "text-github-light-fg-default"
                  }
                >
                  Inset canvas background
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

