# 📱 Guide de Publication sur le Play Store — Watch Tycoon

## 🏗️ Architecture : React → App Mobile (Capacitor)

Votre jeu est écrit en React/TypeScript avec Vite. Pour le publier sur le Play Store, 
la méthode la plus directe est d'utiliser **Capacitor** (par Ionic), qui enveloppe votre 
app web dans un conteneur natif Android.

---

## Étape 1 : Préparer le projet

### 1.1 — Installer Capacitor

```bash
cd votre-projet/
npm install @capacitor/core @capacitor/cli
npx cap init "Watch Tycoon" "com.votreentreprise.watchtycoon"
```

Cela crée un fichier `capacitor.config.ts` à la racine.

### 1.2 — Configurer Capacitor

Éditez `capacitor.config.ts` :

```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.votreentreprise.watchtycoon',
  appName: 'Watch Tycoon',
  webDir: 'dist',  // Le dossier de build Vite
  server: {
    androidScheme: 'https'
  }
};

export default config;
```

### 1.3 — Builder l'app web

```bash
npm run build
```

Cela génère le dossier `dist/` avec votre app compilée.

### 1.4 — Ajouter Android

```bash
npx cap add android
npx cap sync
```

Cela crée un dossier `android/` avec un projet Android Studio complet.

---

## Étape 2 : Personnaliser l'app Android

### 2.1 — Icône de l'app

Créez votre icône (512x512 PNG) et placez-la dans :
- `android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`
- Utilisez un générateur d'icônes Android : https://icon.kitchen/

Vous pouvez aussi utiliser le plugin Capacitor :

```bash
npm install @capacitor/assets
npx capacitor-assets generate --android
```

### 2.2 — Splash Screen

```bash
npm install @capacitor/splash-screen
```

Ajoutez une image `splash.png` (2732x2732) et configurez dans `capacitor.config.ts` :

```typescript
plugins: {
  SplashScreen: {
    launchShowDuration: 2000,
    backgroundColor: "#0f172a",
    showSpinner: false,
  }
}
```

### 2.3 — Couleurs et thème

Éditez `android/app/src/main/res/values/styles.xml` pour personnaliser 
la barre de navigation et le thème.

### 2.4 — Mode plein écran (immersif)

Dans `capacitor.config.ts`, ajoutez :

```typescript
android: {
  backgroundColor: '#0f172a',
}
```

---

## Étape 3 : Tester

### 3.1 — Ouvrir dans Android Studio

```bash
npx cap open android
```

Cela ouvre le projet dans Android Studio.

### 3.2 — Tester sur émulateur

Dans Android Studio : Run > Run 'app' sur un émulateur (Pixel 6, API 33+).

### 3.3 — Tester sur téléphone réel

1. Activez le "Mode développeur" sur votre téléphone Android
2. Activez le "Débogage USB"
3. Branchez le téléphone en USB
4. Run > Run 'app' en sélectionnant votre appareil

---

## Étape 4 : Préparer la publication

### 4.1 — Générer une clé de signature

```bash
keytool -genkey -v -keystore watch-tycoon-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias watch-tycoon
```

**IMPORTANT** : Gardez ce fichier `.jks` et le mot de passe en lieu sûr. 
Sans eux, vous ne pourrez plus mettre à jour votre app !

### 4.2 — Configurer la signature dans Gradle

Éditez `android/app/build.gradle` et ajoutez :

```gradle
android {
    signingConfigs {
        release {
            storeFile file('watch-tycoon-key.jks')
            storePassword 'VOTRE_MOT_DE_PASSE'
            keyAlias 'watch-tycoon'
            keyPassword 'VOTRE_MOT_DE_PASSE'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
        }
    }
}
```

### 4.3 — Générer l'AAB (Android App Bundle)

```bash
cd android
./gradlew bundleRelease
```

Le fichier AAB sera dans : `android/app/build/outputs/bundle/release/app-release.aab`

---

## Étape 5 : Créer un compte Google Play Console

### 5.1 — Inscription

1. Allez sur https://play.google.com/console
2. Créez un compte développeur (frais uniques de **25$**)
3. Remplissez vos informations (identité, adresse)

### 5.2 — Créer l'application

1. Google Play Console > "Créer une application"
2. Nom : **Watch Tycoon — Simulateur Horloger**
3. Langue : Français
4. Type : Jeu
5. Catégorie : Simulation

### 5.3 — Fiche Play Store

Préparez ces éléments :

| Élément | Spécifications |
|---------|----------------|
| Icône | 512x512 PNG, fond transparent |
| Feature Graphic | 1024x500 PNG (bannière en haut de la fiche) |
| Screenshots | Min 2, max 8 (1080x1920 ou 1920x1080) |
| Description courte | Max 80 caractères |
| Description longue | Max 4000 caractères |
| Politique de confidentialité | URL obligatoire |

**Exemple de description courte :**
> Créez votre empire horloger de 1950 à aujourd'hui ! ⌚

**Exemple de description longue :**
> Watch Tycoon est un simulateur de gestion horlogère complet. 
> Démarrez en 1950 avec 10 000€ et construisez votre marque de montres de luxe.
>
> 🎯 CARACTÉRISTIQUES :
> • Créez des montres uniques avec 100+ composants
> • Gérez votre atelier, vos employés et vos finances
> • Traversez 70+ ans d'histoire horlogère
> • Système de marché boursier et trading
> • 20+ missions et défis
> • Événements historiques réels
> • Système de fans et marketing
> • Sauvegarde/Chargement de partie
>
> De l'apprenti au Maître Horloger, votre destin est entre vos mains !

### 5.4 — Classification du contenu

1. Remplissez le questionnaire IARC
2. Votre jeu sera probablement classé "Tout public" (PEGI 3)
3. Pas de violence, pas de contenu sensible

### 5.5 — Politique de confidentialité

Créez une page simple (GitHub Pages, Google Sites...) qui indique :
- Votre app ne collecte aucune donnée personnelle
- Les sauvegardes sont stockées localement
- Contact : votre email

---

## Étape 6 : Publier

### 6.1 — Uploader l'AAB

1. Google Play Console > Production > "Créer une release"
2. Uploadez votre fichier `.aab`
3. Ajoutez des notes de version

### 6.2 — Revue

Google vérifie votre app (généralement 1 à 7 jours pour la première fois).

### 6.3 — Publication

Une fois approuvée, votre app est en ligne !

---

## 🔄 Mises à jour futures

Pour chaque mise à jour :

```bash
# 1. Modifier le code
# 2. Incrémenter la version dans android/app/build.gradle
#    versionCode 2  (incrémenter de 1)
#    versionName "1.1"

# 3. Rebuilder
npm run build
npx cap sync

# 4. Générer l'AAB
cd android && ./gradlew bundleRelease

# 5. Uploader sur Play Console
```

---

## 💡 Améliorations recommandées pour le Play Store

1. **Mode hors-ligne** : Déjà supporté ! L'app fonctionne sans internet.

2. **Responsive** : Vérifiez que l'UI fonctionne bien en portrait sur mobile.
   Ajoutez dans `index.html` :
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
   ```

3. **Notifications** : Ajoutez des notifications push pour rappeler les joueurs.
   ```bash
   npm install @capacitor/push-notifications
   ```

4. **Monétisation** (optionnel) :
   - AdMob pour les publicités
   - Achats in-app pour des bonus
   ```bash
   npm install @capgo/capacitor-purchases
   ```

5. **Analytics** :
   ```bash
   npm install @capacitor-firebase/analytics
   ```

---

## 📋 Checklist avant publication

- [ ] L'app fonctionne sur émulateur Android
- [ ] L'app fonctionne sur un vrai téléphone
- [ ] L'icône est belle et reconnaissable
- [ ] Le splash screen s'affiche
- [ ] Les screenshots sont prêts
- [ ] La description est rédigée
- [ ] La politique de confidentialité est en ligne
- [ ] Le questionnaire IARC est rempli
- [ ] La clé de signature est sauvegardée en sécurité
- [ ] Le fichier AAB est généré et uploadé
- [ ] Les notes de version sont rédigées

---

## 🆘 Problèmes courants

| Problème | Solution |
|----------|----------|
| Écran blanc au lancement | Vérifiez que `webDir` pointe vers `dist` |
| App trop lente | Activez `minifyEnabled true` dans Gradle |
| Clavier qui cache l'input | Ajoutez `android:windowSoftInputMode="adjustResize"` |
| Pas de son | Installez `@capacitor/haptics` pour le retour tactile |
| Crash au démarrage | Vérifiez les logs dans Android Studio (Logcat) |

---

Bonne chance pour la publication ! 🚀⌚
