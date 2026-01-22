# Notes — 001-autoplay-playlist

Performance check (basic smoke test):

- Build artifacts located at `extension/dist/`.
- Directory sizes (quick check):
  - extension/dist/ : ~8.0K
  - extension/dist/assets : ~4.0K
  - extension/dist/src : ~4.0K

Conclusion: current build artifacts are very small; the MVP is ultra-light. For a more thorough performance audit, run memory profiling during long playback sessions and measure CPU usage across typical user scenarios.
