#!/bin/sh
# Makes the screens for the fair test. See README.md. Each one is a new AI session in an empty folder, with no
# personal settings, project instructions or other tools, so the only difference is whether it has Parley.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
model=${MODEL:-claude-opus-5-6}
at_once=${AT_ONCE:-3}
work=$(mktemp -d)
if ! claude auth status >/dev/null 2>&1; then
  echo "Sign in first: claude auth login" >&2
  exit 1
fi
common='Write the screen in Screen.tsx as a default export, and any CSS in Screen.css, which Screen.tsx imports. Use React 19. Do not use any other packages, pictures or web requests. Do not ask questions: decide, and finish the files.'

make_one() {
  way=$1 brief=$2 n=$3
  out="$here/runs/$way/$brief-$n"
  [ -f "$out/Screen.tsx" ] && return 0
  dir="$work/$way-$brief-$n"
  mkdir -p "$dir" "$out"
  if [ "$way" = with ]; then
    how="Build it with the Parley design system. Look it up with the parley tools, and import its components from 'parley'. Its stylesheet is already loaded."
    mcp='{"mcpServers":{"parley":{"type":"http","url":"https://parley.johncowen.co.uk/mcp"}}}'
    allowed='Write,Edit,Read,mcp__parley'
  else
    how='Build it with React and your own CSS.'
    mcp='{"mcpServers":{}}'
    allowed='Write,Edit,Read'
  fi
  cd "$dir"
  printf '%s\n\n%s\n\n%s\n' "$(cat "$here/briefs/$brief.md")" "$how" "$common" |
    claude -p --model "$model" --setting-sources '' --strict-mcp-config --mcp-config "$mcp" \
      --tools 'Write,Edit,Read' --allowedTools "$allowed" --no-session-persistence \
      --output-format json >"$out/session.json" 2>"$out/errors.txt" || true
  cp Screen.tsx Screen.css "$out/" 2>/dev/null || true
  [ -f "$out/Screen.tsx" ] && echo "made $way/$brief-$n" || echo "FAILED $way/$brief-$n"
}

running=0
for n in 1 2 3; do
  for brief in bookings expenses requests; do
    for way in with without; do
      make_one "$way" "$brief" "$n" &
      running=$((running + 1))
      if [ "$running" -ge "$at_once" ]; then wait; running=0; fi
    done
  done
done
wait
