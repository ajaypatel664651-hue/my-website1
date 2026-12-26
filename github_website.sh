#!/bin/bash

USERNAME="ajaypatel664651-hue"
REPO="my-website1"
BRANCH="main"

git config --global credential.helper store
git add .
git commit -m "Deploy website to GitHub Pages" || echo "No new changes to commit"
git push -u origin "$BRANCH"

# Read the saved token directly from Git's credential store
TOKEN=$(printf "protocol=https\nhost=github.com\n" | git credential fill | grep "^password=" | cut -d= -f2)

RESPONSE=$(curl -s -w "\n%{http_code}" -X POST \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  "https://github.com" \
  -d "{\"source\":{\"branch\":\"$BRANCH\",\"path\":\"/\"}}")

HTTP_CODE=$(echo "$RESPONSE" | tail -n1)

if [ "$HTTP_CODE" -eq 201 ] || [ "$HTTP_CODE" -eq 409 ]; then
  echo "Success! Your live site will be ready in 1-2 minutes at:"
  echo "https://$USERNAME.github.io/$REPO/"
else
  echo "Error ($HTTP_CODE):"
  echo "$RESPONSE" | sed '$d'
fi
