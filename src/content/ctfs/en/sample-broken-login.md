---
title: 'Broken login (sample challenge)'
description: 'Sample draft challenge showing categories, difficulty, hints behind spoilers and a solution write-up.'
lang: en
event: 'SampleCTF 2026'
date: 2026-11-20
category: web
difficulty: easy
eventStatus: ended
draft: true
featured: true
translationKey: sample-broken-login
hints:
  - 'Look at how the session cookie is built.'
  - 'Compare the cookie before and after logging in.'
---

## Solution

This is where the solution write-up goes. It stays hidden behind the solution spoiler on the challenge page.

1. Inspect the login request.
2. Notice that the session cookie is a base64-encoded username.
3. Change the encoded username and reload the profile page.
