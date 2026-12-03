"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { APP_VERSION, MAX_DEVICES, ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";

export interface RegisteredDevice {
  id: string;
  deviceName: string;
  os: string;
  lastActive: string;
  locationLabel: string;
}

export interface EmailDeliveryLog {
  id: string;
  email: string;
  subject: string;
  version: string;
  sentAt: string;
  kind: "purchase" | "update";
}

export interface UserSession {
  firstName: string;
  lastName: string;
  email: string;
  authMethod: "google" | "email";
  hasPaidLicense: boolean;
  licenseKey: string | null;
  purchasedAt: string | null;
  devices: RegisteredDevice[];
  emailHistory: EmailDeliveryLog[];
}

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface AuthContextValue {
  user: UserSession | null;
  hydrated: boolean;
  registerWithEmail: (input: RegisterInput) => { ok: boolean; error?: string };
  signInWithEmail: (email: string, password: string) => { ok: boolean; error?: string };
  signInWithGoogle: (email?: string, firstName?: string, lastName?: string) => void;
  signOut: () => void;
  completeOneTimePurchase: () => EmailDeliveryLog | null;
  sendUpdateToEmail: (version?: string) => EmailDeliveryLog | null;
  removeDevice: (deviceId: string) => void;
  simulateDeviceLogin: (deviceName: string) => { ok: boolean; error?: string };
}

const SESSION_KEY = "ipresenter_active_session_v2";
const ACCOUNTS_KEY = "ipresenter_accounts_db_v2";
const storageListeners = new Set<() => void>();

interface StoredAccount extends UserSession {
  password?: string;
}

function subscribeStorage(callback: () => void) {
  storageListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SESSION_KEY || e.key === ACCOUNTS_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    storageListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getStorageSnapshot(): string | null {
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

const emptySubscribe = () => () => {};

function emitStorageChange() {
  storageListeners.forEach((cb) => cb());
}

function readAccountsDb(): Record<string, StoredAccount> {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredAccount>) : {};
  } catch {
    return {};
  }
}

function writeAccountsDb(db: Record<string, StoredAccount>) {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage write errors
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

function makeLicenseKey(email: string) {
  const hash = Array.from(email).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9999, 1042);
  return `IPRS-${APP_VERSION.replaceAll(".", "")}-${String(hash).padStart(4, "0")}-WIN`;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const rawUser = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getServerSnapshot,
  );

  const user = useMemo<UserSession | null>(() => {
    if (!rawUser) return null;
    try {
      return JSON.parse(rawUser) as UserSession;
    } catch {
      return null;
    }
  }, [rawUser]);

  const persistSession = (next: UserSession | null, passwordToSave?: string) => {
    try {
      if (next) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
        const db = readAccountsDb();
        const existingPassword = db[next.email]?.password;
        db[next.email] = {
          ...next,
          password: passwordToSave ?? existingPassword,
        };
        writeAccountsDb(db);
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
    emitStorageChange();
  };

  const registerWithEmail = ({ firstName, lastName, email, password }: RegisterInput) => {
    const normalized = email.trim().toLowerCase();
    const db = readAccountsDb();
    if (db[normalized]) {
      return {
        ok: false,
        error: "An account with this email already exists. Please sign in instead.",
      };
    }

    const session: UserSession = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalized,
      authMethod: "email",
      hasPaidLicense: false,
      licenseKey: null,
      purchasedAt: null,
      devices: [],
      emailHistory: [],
    };
    persistSession(session, password);
    return { ok: true };
  };

  const signInWithEmail = (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const db = readAccountsDb();
    const account = db[normalized];

    if (!account) {
      return {
        ok: false,
        error: "No account found with that email. Please register first.",
      };
    }

    if (account.authMethod === "email" && account.password && account.password !== password) {
      return {
        ok: false,
        error: "Incorrect password. Use the password you registered with.",
      };
    }

    const { password: _pw, ...session } = account;
    void _pw;
    persistSession(session);
    return { ok: true };
  };

  const signInWithGoogle = (
    email = "media@gracechapel.org",
    firstName = "Grace",
    lastName = "Media",
  ) => {
    const normalized = email.trim().toLowerCase();
    const db = readAccountsDb();
    const existing = db[normalized];
    if (existing) {
      const { password: _pw, ...session } = existing;
      void _pw;
      persistSession({ ...session, authMethod: "google" });
      return;
    }

    const session: UserSession = {
      firstName: firstName.trim() || "Google",
      lastName: lastName.trim() || "User",
      email: normalized,
      authMethod: "google",
      hasPaidLicense: false,
      licenseKey: null,
      purchasedAt: null,
      devices: [],
      emailHistory: [],
    };
    persistSession(session);
  };

  const signOut = () => {
    persistSession(null);
  };

  const completeOneTimePurchase = () => {
    if (!user) return null;

    const delivery: EmailDeliveryLog = {
      id: `mail-${Date.now()}`,
      email: user.email,
      subject: `iPresenter Full Package ($${ONE_TIME_PRICE_USD} One-Time License) & Installer`,
      version: APP_VERSION,
      sentAt: "Just now",
      kind: "purchase",
    };

    const nextUser: UserSession = {
      ...user,
      hasPaidLicense: true,
      licenseKey: user.licenseKey ?? makeLicenseKey(user.email),
      purchasedAt: user.purchasedAt ?? "Today",
      emailHistory: [delivery, ...user.emailHistory],
    };

    persistSession(nextUser);
    return delivery;
  };

  const sendUpdateToEmail = (version = APP_VERSION) => {
    if (!user || !user.hasPaidLicense) return null;
    const delivery: EmailDeliveryLog = {
      id: `mail-${Date.now()}`,
      email: user.email,
      subject: `iPresenter Update Installer Sent`,
      version,
      sentAt: "Just now",
      kind: "update",
    };
    persistSession({
      ...user,
      emailHistory: [delivery, ...user.emailHistory],
    });
    return delivery;
  };

  const removeDevice = (deviceId: string) => {
    if (!user) return;
    persistSession({
      ...user,
      devices: user.devices.filter((d) => d.id !== deviceId),
    });
  };

  const simulateDeviceLogin = (deviceName: string) => {
    if (!user) {
      return { ok: false, error: "Sign in with a paid email account first." };
    }
    if (!user.hasPaidLicense) {
      return {
        ok: false,
        error: `Complete your $${ONE_TIME_PRICE_USD} one-time purchase to unlock the software and authenticate devices.`,
      };
    }
    if (user.devices.length >= MAX_DEVICES) {
      return {
        ok: false,
        error: `Cannot authenticate on more than ${MAX_DEVICES} devices. "${user.email}" is already active on ${MAX_DEVICES} systems. Deactivate one device below before signing in on ${deviceName}.`,
      };
    }

    const newDevice: RegisteredDevice = {
      id: `dev-${Date.now()}`,
      deviceName: deviceName.trim() || "CHURCH-PC",
      os: "Windows 11 (64-bit)",
      lastActive: "Authenticated just now",
      locationLabel: "Authorized System",
    };

    persistSession({
      ...user,
      devices: [...user.devices, newDevice],
    });
    return { ok: true };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        hydrated,
        registerWithEmail,
        signInWithEmail,
        signInWithGoogle,
        signOut,
        completeOneTimePurchase,
        sendUpdateToEmail,
        removeDevice,
        simulateDeviceLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
