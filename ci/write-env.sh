#!/usr/bin/env bash
# CI only: writes frontend/.env from the job's secrets (never logged). Called by the generated
# .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# Model is openai:gpt-6-luna only, so no other provider keys.
set -eu
: > frontend/.env
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env
  # ADDED: Voice page. Its runtime's transcription service reads OPENAI_TRANSCRIPTION_API_KEY (the page's own
  # variable); the same OpenAI key serves for Whisper.
  printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env
else
  echo "::warning::secret OPENAI_API_KEY is not set; the servers start, but every BuiltInAgent call fails"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Threads pages fail"
fi
