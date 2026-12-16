import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";

const Ctx = createContext(null);

// A marker that lives only while the browser tab is open.
// If it is missing, the website was closed and opened again.
const SESSION_FLAG = "devdash-active-session";

// The "Remember my email" value must survive a logout
const REMEMBER_KEY = "devdash-remember-email";

const hasSessionFlag = () => {
  try {
    return !!sessionStorage.getItem(SESSION_FLAG);
  } catch {
    return false;
  }
};

const setSessionFlag = () => {
  try {
    sessionStorage.setItem(SESSION_FLAG, "1");
  } catch {}
};

const clearSessionFlag = () => {
  try {
    sessionStorage.removeItem(SESSION_FLAG);
  } catch {}
};

// Removes the saved lesson progress of the previous user from this browser
const clearLocalProgress = () => {
  Object.keys(localStorage)
    .filter((k) => k.startsWith("devdash-") && k !== REMEMBER_KEY)
    .forEach((k) => localStorage.removeItem(k));
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // No saved login: nothing to check
    if (!token) {
      setReady(true);
      return;
    }

    // A token exists but this is a new browser session:
    // the website was closed and opened again, so ask for login once more
    if (!hasSessionFlag()) {
      localStorage.removeItem("token");
      clearLocalProgress();
      setReady(true);
      return;
    }

    // Same session (for example a page refresh): keep the user logged in
    api("/auth/me")
      .then((d) => setUser(d.user))
      .catch(() => {
        localStorage.removeItem("token");
        clearSessionFlag();
      })
      .finally(() => setReady(true));
  }, []);

  const setSession = (token, u) => {
    localStorage.setItem("token", token);
    setSessionFlag();
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("token");
    clearSessionFlag();
    clearLocalProgress();
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, ready, setSession, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
