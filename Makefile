.PHONY: up tokens check

up:
	python3 -m http.server 8000

tokens:
	node scripts/build-tokens.mjs

check:
	node scripts/build-tokens.mjs --check
	node scripts/check-contrast.mjs
	node scripts/check-docs.mjs
