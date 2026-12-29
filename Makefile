.PHONY: up tokens check check-all lint-check lint

# PORT=8001 serves on another port, when 8000 is taken
PORT ?= 8000

up:
	python3 -m http.server $(PORT)

tokens:
	node scripts/build-tokens.mjs

# After every change: generated tokens, contrast, structure of the site
check:
	@scripts/check.sh

# Before the PR: the same, plus the production image (needs Docker)
check-all:
	@scripts/check.sh image

# There is no linter or formatter here: both names run the same checks and change nothing
lint-check lint: check
