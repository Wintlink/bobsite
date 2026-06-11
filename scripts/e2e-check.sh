#!/usr/bin/env bash
# ProLodges — end-to-end API/auth smoke test (run against a started server)
# Usage: bash scripts/e2e-check.sh [port]
set -u
PORT="${1:-3000}"
BASE="http://localhost:$PORT"
JAR_ADMIN=$(mktemp); JAR_USER=$(mktemp); JAR_NEW=$(mktemp)
PASS=0; FAIL=0

ok()   { PASS=$((PASS+1)); echo "  ✔ $1"; }
ko()   { FAIL=$((FAIL+1)); echo "  ✘ $1"; }
code() { curl -s -o /dev/null -w "%{http_code}" "$@"; }

echo "== 1. Pages publiques =="
for r in / /espaces /connexion /inscription /faq /contact /cgu-professionnels; do
  c=$(code "$BASE$r")
  [ "$c" = "200" ] && ok "GET $r → 200" || ko "GET $r → $c"
done

echo "== 2. Gardes (déconnecté) =="
c=$(code "$BASE/admin");  [ "$c" = "307" ] || [ "$c" = "302" ] || [ "$c" = "303" ] && ok "/admin redirige ($c)" || ko "/admin → $c (attendu 30x)"
c=$(code "$BASE/dashboard/pro"); [ "$c" = "307" ] || [ "$c" = "302" ] && ok "/dashboard/pro redirige ($c)" || ko "/dashboard/pro → $c"
c=$(code -X POST -H "Content-Type: application/json" -d '{"spaceSlug":"studio-yoga-lumineux","mode":"heure","date":"2026-07-01","slot":"Matin"}' "$BASE/api/bookings")
[ "$c" = "401" ] && ok "POST /api/bookings sans session → 401" || ko "POST /api/bookings → $c (attendu 401)"
c=$(code -X POST -H "Content-Type: application/json" -d '{"name":"X","category":"Coaching","city":"Y","lat":45,"lng":3,"surface":10,"capacity":2,"priceHour":1,"priceDay":2,"priceMonth":3}' "$BASE/api/spaces")
[ "$c" = "401" ] && ok "POST /api/spaces sans session → 401" || ko "POST /api/spaces → $c (attendu 401)"

echo "== 3. Login refusé (mauvais mot de passe) =="
c=$(code -X POST -H "Content-Type: application/json" -d '{"email":"admin@prolodges.fr","password":"mauvais"}' "$BASE/api/auth/login")
[ "$c" = "401" ] && ok "login mauvais mdp → 401" || ko "login mauvais mdp → $c"

echo "== 4. Login admin + back office =="
c=$(code -c "$JAR_ADMIN" -X POST -H "Content-Type: application/json" -d '{"email":"admin@prolodges.fr","password":"Admin123!"}' "$BASE/api/auth/login")
[ "$c" = "200" ] && ok "login admin → 200" || ko "login admin → $c"
me=$(curl -s -b "$JAR_ADMIN" "$BASE/api/auth/me")
echo "$me" | grep -q '"role":"admin"' && ok "/api/auth/me → role admin" || ko "/api/auth/me admin: $me"
c=$(code -b "$JAR_ADMIN" "$BASE/admin"); [ "$c" = "200" ] && ok "/admin avec session admin → 200" || ko "/admin admin → $c"
c=$(code -b "$JAR_ADMIN" "$BASE/api/users"); [ "$c" = "200" ] && ok "GET /api/users (admin) → 200" || ko "/api/users → $c"

echo "== 5. CRUD point (admin) =="
res=$(curl -s -b "$JAR_ADMIN" -X POST -H "Content-Type: application/json" -d '{"name":"Espace E2E","category":"Coaching","city":"Lille","district":"Centre","lat":50.63,"lng":3.06,"surface":25,"capacity":3,"priceHour":20,"priceDay":80,"priceMonth":900}' "$BASE/api/spaces")
sid=$(echo "$res" | sed -n 's/.*"id":"\([0-9a-f]\{24\}\)".*/\1/p')
[ -n "$sid" ] && ok "création point (id $sid)" || ko "création point: $res"
c=$(code -b "$JAR_ADMIN" -X PATCH -H "Content-Type: application/json" -d '{"priceHour":25}' "$BASE/api/spaces/$sid")
[ "$c" = "200" ] && ok "PATCH point → 200" || ko "PATCH point → $c"
c=$(code -b "$JAR_ADMIN" -X DELETE "$BASE/api/spaces/$sid")
[ "$c" = "200" ] && ok "DELETE point → 200" || ko "DELETE point → $c"

echo "== 6. Inscription + réservation (nouvel utilisateur) =="
EM="e2e$RANDOM@test.fr"
c=$(code -c "$JAR_NEW" -X POST -H "Content-Type: application/json" -d "{\"name\":\"Test E2E\",\"email\":\"$EM\",\"password\":\"Passw0rd1\",\"role\":\"pro\"}" "$BASE/api/auth/register")
[ "$c" = "201" ] && ok "register → 201 ($EM)" || ko "register → $c"
res=$(curl -s -b "$JAR_NEW" -X POST -H "Content-Type: application/json" -d '{"spaceSlug":"studio-yoga-lumineux","mode":"heure","date":"2026-07-01","slot":"Matin (8h-12h)","message":"Test e2e"}' "$BASE/api/bookings")
bid=$(echo "$res" | sed -n 's/.*"id":"\([0-9a-f]\{24\}\)".*/\1/p')
[ -n "$bid" ] && ok "booking créé (id $bid)" || ko "booking: $res"
echo "$(curl -s -b "$JAR_NEW" "$BASE/api/bookings")" | grep -q "$bid" && ok "le pro voit sa réservation" || ko "réservation absente pour le pro"
c=$(code -b "$JAR_NEW" -X PATCH -H "Content-Type: application/json" -d '{"status":"accepted"}' "$BASE/api/bookings/$bid")
[ "$c" = "401" ] && ok "PATCH booking par un pro → 401" || ko "PATCH booking pro → $c (attendu 401)"
c=$(code -b "$JAR_ADMIN" -X PATCH -H "Content-Type: application/json" -d '{"status":"accepted"}' "$BASE/api/bookings/$bid")
[ "$c" = "200" ] && ok "PATCH booking par admin → 200" || ko "PATCH booking admin → $c"

echo "== 7. Contact + newsletter =="
c=$(code -X POST -H "Content-Type: application/json" -d '{"name":"Visiteur","email":"v@test.fr","subject":"Question","message":"Bonjour, ceci est un message de test."}' "$BASE/api/contact")
[ "$c" = "201" ] && ok "POST /api/contact → 201" || ko "contact → $c"
c=$(code -X POST -H "Content-Type: application/json" -d '{"email":"news@test.fr"}' "$BASE/api/newsletter")
[ "$c" = "200" ] && ok "POST /api/newsletter → 200" || ko "newsletter → $c"
c=$(code "$BASE/api/contact"); [ "$c" = "401" ] && ok "GET /api/contact sans admin → 401" || ko "GET contact public → $c"
c=$(code -b "$JAR_ADMIN" "$BASE/api/contact"); [ "$c" = "200" ] && ok "GET /api/contact admin → 200" || ko "GET contact admin → $c"

echo "== 8. Suppression utilisateur e2e (nettoyage) =="
uid=$(curl -s -b "$JAR_ADMIN" "$BASE/api/users" | sed -n "s/.*{\"id\":\"\([0-9a-f]\{24\}\)\",\"email\":\"$EM\".*/\1/p")
if [ -n "$uid" ]; then
  c=$(code -b "$JAR_ADMIN" -X DELETE "$BASE/api/users/$uid")
  [ "$c" = "200" ] && ok "DELETE user e2e → 200" || ko "DELETE user → $c"
else
  ko "user e2e introuvable dans /api/users"
fi
c=$(code -b "$JAR_ADMIN" -X DELETE "$BASE/api/bookings/$bid")
[ "$c" = "200" ] && ok "DELETE booking e2e → 200" || ko "DELETE booking → $c"

echo "== 9. Logout =="
c=$(code -b "$JAR_ADMIN" -c "$JAR_ADMIN" -X POST "$BASE/api/auth/logout")
[ "$c" = "200" ] && ok "logout → 200" || ko "logout → $c"
me=$(curl -s -b "$JAR_ADMIN" "$BASE/api/auth/me")
echo "$me" | grep -q '"user":null' && ok "session détruite" || ko "session encore active: $me"

rm -f "$JAR_ADMIN" "$JAR_USER" "$JAR_NEW"
echo ""
echo "==================================="
echo "RÉSULTAT : $PASS OK / $FAIL ÉCHEC(S)"
echo "==================================="
[ "$FAIL" = "0" ]
