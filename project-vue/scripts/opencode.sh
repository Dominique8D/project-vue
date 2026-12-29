#!/usr/bin/env bash

set -e

if command -v opencode >/dev/null 2>&1; then
  OPENCODE=opencode
elif [ -x "$HOME/.opencode/bin/opencode" ]; then
  OPENCODE="$HOME/.opencode/bin/opencode"
else
  curl -fsSL https://opencode.ai/v2/install | bash
  OPENCODE="$HOME/.opencode/bin/opencode"
fi

"$OPENCODE" "$@"
