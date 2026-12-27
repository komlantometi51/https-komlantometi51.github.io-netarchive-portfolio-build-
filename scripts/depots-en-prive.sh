#!/usr/bin/env bash
# Passe en privé les dépôts GitHub publics du compte komlantometi51.
#
# Prérequis : la ligne de commande GitHub, authentifiée.
#   gh auth login
#
# Le portfolio NetArchive est traité en dernier, pour que les onze autres
# soient déjà fermés si quoi que ce soit s'interrompt en route.
#
# Pour revenir en arrière sur un dépôt, remplacer private par public :
#   gh repo edit komlantometi51/<nom> --visibility public \
#     --accept-visibility-change-consequences

set -u

DEPOTS=(
  "Adressage-IP-et-VLSM"
  "TP-Cisco-Configuration-des-VLANs-et-du-Trunking-802.1Q"
  "alumshop-project"
  "duc-platform"
  "ecommerce-alu"
  "ecommerce"
  "-Smart-Library-Manager"
  "ingenerie-civil"
  "DUC"
  "github-webhooks"
  "maurice-picasso-2026"
  "https-komlantometi51.github.io-netarchive-portfolio-build-"
)

echecs=0
for depot in "${DEPOTS[@]}"; do
  printf '%-56s ' "$depot"
  if gh repo edit "komlantometi51/$depot" \
       --visibility private \
       --accept-visibility-change-consequences >/dev/null 2>&1; then
    echo "privé"
  else
    echo "ÉCHEC"
    echecs=$((echecs + 1))
  fi
done

echo
echo "Dépôts encore publics :"
gh api -X GET search/repositories -f q='user:komlantometi51' -f per_page=100 \
  --jq '[.items[] | select(.private == false) | .name] | if length == 0 then "  aucun" else .[] end'

exit "$echecs"
