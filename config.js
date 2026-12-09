/* Qadam SAT settings. Fill these in once (see SETUP.md). None of these values are secret. */
window.QADAM_CONFIG = {
  // Firebase console > Project settings > Your apps > Web app > SDK setup and configuration > Config
  firebase: {
    apiKey: "AIzaSyAeddtWbbgvhXJkK8H2ZS4xAUU17THZvTw",
    authDomain: "qadam-sat.firebaseapp.com",
    projectId: "qadam-sat",
    storageBucket: "qadam-sat.firebasestorage.app",
    messagingSenderId: "861385066494",
    appId: "1:861385066494:web:cf0b0f9c6a91fbc481e2af"
  },
  // Optional AI tutor. Leave empty to use only the free built-in tutor.
  // After deploying worker/ (see worker/README.md), paste its URL here, e.g. "https://qadam-tutor.<you>.workers.dev"
  tutorUrl: "https://qadam-tutor.qadam-sat.workers.dev"
};
