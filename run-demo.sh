#!/bin/sh
set -eu

export PORT="${PORT:-3000}"
export HOST="${HOST:-0.0.0.0}"

exec node server.js
