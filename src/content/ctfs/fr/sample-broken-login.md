---
title: 'Connexion cassée (challenge d’exemple)'
description: 'Challenge brouillon d’exemple montrant les catégories, la difficulté, les indices derrière des spoilers et la solution.'
lang: fr
event: 'SampleCTF 2026'
date: 2026-11-20
category: web
difficulty: easy
eventStatus: ended
draft: true
featured: true
translationKey: sample-broken-login
hints:
  - 'Regardez comment le cookie de session est construit.'
  - 'Comparez le cookie avant et après la connexion.'
---

## Solution

C’est ici que se trouverait la solution. Elle reste masquée derrière le spoiler « Afficher la solution » sur la page du challenge.

1. Inspectez la requête de connexion.
2. Remarquez que le cookie de session est un nom d’utilisateur encodé en base64.
3. Modifiez le nom d’utilisateur encodé puis rechargez la page de profil.
