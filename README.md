# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# musubi-landing-page

## Alertes de sortie

1. Dans la feuille Google Sheets Musubi, ouvre **Extensions → Apps Script** et colle le contenu de [Code.gs](google-apps-script/Code.gs).
2. Sélectionne **Déployer → Nouveau déploiement → Application Web**. Exécute le script avec le compte qui peut modifier la feuille et autorise l’accès à **Tout le monde** pour que les visiteurs puissent s’inscrire.
3. Copie l’URL de déploiement qui se termine par /exec dans VITE_LAUNCH_SIGNUP_URL. Pour l’environnement local, utilise .env.local. Pour le site en ligne, ajoute la variable à l’environnement de build, puis reconstruis le site.
4. Fais une inscription de test et vérifie que l’onglet **Alertes de lancement** contient une seule ligne pour l’adresse, même après un second envoi.

L’onglet est créé à la première inscription. Le formulaire ne collecte que l’adresse e-mail. Le script ajoute la date d’inscription. Les e-mails d’annonce sont à envoyer au moment de la sortie.
