# 📱 React Native NFC Scanner App

🎯 Objectif
Développer une application mobile capable de :

- Scanner des balises NFC
- Gérer une authentification utilisateur via un backend Node.js + MongoDB

---

### 1️⃣ Création du projet

```bash
npx react-native init ReactNativeNFCTags
```

### 2️⃣Connexion d’un smartphone Android

- Activer Mode développeur + Débogage USB.
- Lancer le projet :

```bash
npx react-native run-android
```

- Si plusieurs appareils sont branchés :

```bash
npx react-native run-android --deviceId={DEVICE_ID}
```

- Obtenir {DEVICE_ID} avec :

```bash
adb devices
```

### 3️⃣ Backend Node.js

📦 Stack : Node.js, MongoDB, Mongoose <br>

🔐 Authentification via JWT <br>

📡 Communication avec le frontend via Axios <br>

📡 Routes disponibles

- POST /signup → inscription utilisateur
- POST /login → connexion et génération de token JWT

🚀 Lancer le projet :

```bash
npm install
npm start
```

### 4️⃣ Frontend React Native

#### 📦 Dépendances installées

##### 📱 NFC

```bash
npm install react-native-nfc-manager
```

##### 🔑 Authentification + stockage local

```bash
npm install @react-native-async-storage/async-storage axios
```

##### 🔄 Navigation

```bash
npm install @react-navigation/native @react-navigation/stack
```

##### 🌍 Variables d’environnement

```bash
npm install --save-dev react-native-dotenv
```

#### 🔐Permission Android

Dans AndroidManifest.xml :

```html
<uses-permission android:name="android.permission.NFC" />
```

#### 🏗 Structure et logique :

- App.js → configuration globale
- AuthProvider → gestion état utilisateur + auth
- PaperProvider → styles Material Design
- NavigationContainer → navigation principale
- RootNavigation → gestion des écrans

📌 Composants NFC :

- CheckSupportNfc.js → vérifie compatibilité NFC
- ScanNfcTag.js → scan des balises NFC
- InfoNfcTag.js & NdefMessage.js → affichage des infos des tags

✅ Une fois connecté, l’utilisateur accède à un onglet dédié pour scanner des balises NFC.

## 🌟 Conclusion

Ce projet m’a permis de :

- 🚀 **Découvrir React Native** et ses différents outils.
- 🛠 **Configurer un émulateur Android** via Android Studio.
- ⚖️ **Découvrir React Native CLI** pour le développement mobile.
- 🔐 **Intégrer un backend Node.js/MongoDB avec authentification JWT**.
- 📲 **Manipuler du hardware NFC** directement depuis un smartphone.

👉 Une expérience **enrichissante**, combinant :

- le **développement mobile frontend**,
- un **backend sécurisé avec Node.js**,
- et l’**interaction matérielle NFC**.-
