import "server-only";
import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function must(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export function getAdminDb() {
  const projectId = must("FIREBASE_PROJECT_ID");
  const clientEmail = must("FIREBASE_CLIENT_EMAIL");
  const privateKey = must("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n");

  const appName = "opv-admin";

  // ✅ Always use a dedicated named app so we never inherit a bad default app
  const app =
    getApps().some((a) => a.name === appName)
      ? getApp(appName)
      : initializeApp(
          {
            credential: cert({ projectId, clientEmail, privateKey }),
          },
          appName
        );

  return getFirestore(app);
}
