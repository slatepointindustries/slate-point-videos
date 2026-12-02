#!/usr/bin/env bash
# Run at the start of each session: installs Remotion (pinned 4.0.450).
set -e
cd "$(dirname "$0")"
npm ci
echo "Render with: npx remotion render src/index.jsx <CompId> out/<name>.mp4 --browser-executable=/usr/bin/google-chrome"
