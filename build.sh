#!/usr/bin/env sh
set -eu

zola build
npx pagefind --site public
