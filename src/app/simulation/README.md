# Pace Optimizer - Simulation Judge View

This document provides a quick overview for hackathon judges on how to assess the simulation page.

## Judge-Focused Checklist

- [x] **One-Click Demo:** Click the "Run Demo" button to start a pre-seeded, reproducible simulation for the selected series.
- [x] **Exportable Summary:** Use the "Export" button to download a session summary in CSV or JSON format. Click "Judge View" for a screenshot-friendly summary of key events and metrics.
- [x] **Explainable Strategy Panel:** The Strategy/Energy panel on the right shows the model's assumptions (e.g., tyre wear, projected pit windows, battery usage) and confidence levels. For Formula E, this panel becomes an interactive energy management tool.
- [x] **Real-time Leaderboard & Replay:** The leaderboard updates in real-time. The timeline below the circuit allows you to scrub through the replay and see incidents and status changes.
- [ ] **Reproducibility:** The demo mode uses a fixed seed, so the outcome is deterministic and reproducible every time you run it.

## How to Run the Demo

1.  Navigate to the `/simulation` page.
2.  Select a series: **Formula 1**, **Formula E**, or **MotoGP**.
3.  Click **"Run Demo"**.
4.  Observe the live updates in the circuit viewer, leaderboard, and telemetry panels.
5.  Interact with the replay scrubber to review key moments.
6.  Click on an agent (car/bike) on the track to focus its telemetry and highlight it on the leaderboard.
