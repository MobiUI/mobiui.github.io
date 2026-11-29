# Site vitrine MobUI

Site statique autonome, exclu de la repo du launcher par `/website/` dans le `.gitignore` racine.

## Lancer

```powershell
cd website
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/`. Les URL propres (`/produits/`, `/contact/`) supposent ce serveur local. Le serveur est aussi nécessaire pour que l’API Presse-papiers fonctionne ; le bouton « Copier » a tout de même un repli.

## Pages

| URL | Rôle |
|---|---|
| `index.html` | Accueil de la **marque MobUI**. MobOS Launcher y est présenté comme un produit parmi d’autres à venir. |
| `produits/index.html` | Catalogue des produits MobUI, prêt à accueillir de nouvelles entrées. |
| `produits/mobos-launcher/index.html` | Fiche du produit MobOS Launcher : installation, interface, gestes, fiche technique et limites. |
| `contact/index.html` | Contact direct : `devffin@proton.me`, avec copie de l’adresse. Aucun formulaire fictif. |

## Fichiers partagés

- `css/tokens.css` — palette Hum en OKLCH, polices, échelle 4 pt, couleurs réelles des fonds et palettes du launcher.
- `css/styles.css` — mise en page commune, états interactifs, responsive 320 / 375 / 414 / 768 px et au-delà.
- `js/site.js` — bannière N12 rétractable, copie générique de `[data-copy]`, célébration unique sur `[data-celebrate]`.
- `assets/MobOS-launcher.apk` — copie de l’APK construit, pour que le site soit autonome.
- `.hallmark/` — relevé Hallmark (pré-vol et journal de diversification).

## Faits et version

MobUI est la **marque**. MobOS (Launcher) est un **produit**, en version `dev-a3 (b0026)`. Les chiffres affichés (palettes, fonds, styles d’heure, API minimale, taille de l’APK) viennent de `android/README.md`, `strings.xml`, `colors.xml`, `styles.xml` et `app/build.gradle` du dépôt d’origine. Les valeurs de build `versionName 1.0` / `versionCode 1` ne sont pas affichées : la version produit retenue est `dev-a3 (b0026)`.
