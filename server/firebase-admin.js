import { readFile } from "node:fs/promises";
import path from "node:path";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

let adminAuth;

async function getServiceAccount() {
  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
  if (encoded) {
    return JSON.parse(Buffer.from(encoded, "base64").toString("utf8"));
  }

  const accountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  if (accountPath) {
    const absolutePath = path.resolve(process.cwd(), accountPath);
    return JSON.parse(await readFile(absolutePath, "utf8"));
  }

  return null;
}

export async function getFirebaseAdminAuth() {
  if (adminAuth) return adminAuth;

  const serviceAccount = await getServiceAccount();
  const projectId = (
    process.env.FIREBASE_PROJECT_ID
    || process.env.VITE_FIREBASE_PROJECT_ID
    || serviceAccount?.project_id
  )?.trim();
  const app = getApps().find(({ name }) => name === "crest-admin")
    || initializeApp({
      credential: serviceAccount ? cert(serviceAccount) : applicationDefault(),
      projectId,
    }, "crest-admin");
  adminAuth = getAuth(app);
  return adminAuth;
}
