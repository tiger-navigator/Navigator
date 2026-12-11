import { Meteor } from "meteor/meteor";
import { Tracker } from "meteor/tracker";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = (err) => reject(err);
    document.body.appendChild(script);
  });
}

function mapMeteorUser(user) {
  if (!user) return null;

  const google = user.services?.google || {};
  const email =
    user.profile?.email ||
    user.emails?.[0]?.address ||
    google.email ||
    "";
  const name =
    user.profile?.name ||
    google.name ||
    (email ? email.split("@")[0] : "UHS User");
  const firstName =
    user.profile?.firstName ||
    google.given_name ||
    name.split(/\s+/)[0] ||
    name;
  const role = user.role === "educator" ? "educator" : "student";

  return {
    id: user._id,
    name,
    firstName,
    email,
    picture: user.profile?.picture || google.picture || "",
    role,
  };
}

function setupAuthBridge() {
  const listeners = new Set();
  const publicGoogleAuth = Meteor.settings?.public?.googleAuth || {};

  let state = {
    mode: "meteor",
    loading: true,
    configLoaded: false,
    configured: false,
    allowedDomains: [publicGoogleAuth.allowedDomain || "k12.memphis.edu"],
    loginStyle: publicGoogleAuth.loginStyle || "popup",
    redirectUri: `${window.location.origin}/_oauth/google`,
    user: null,
  };

  function notify() {
    const snapshot = { ...state };
    listeners.forEach((fn) => {
      try {
        fn(snapshot);
      } catch (err) {
        console.error("[AuthBridge] listener error", err);
      }
    });
  }

  const userSub = Meteor.subscribe("auth.currentUser");

  Meteor.callAsync("auth.getConfigStatus")
    .then((status) => {
      state = {
        ...state,
        configLoaded: true,
        configured: Boolean(status?.configured),
        allowedDomains:
          Array.isArray(status?.allowedDomains) && status.allowedDomains.length > 0
            ? status.allowedDomains
            : state.allowedDomains,
        loginStyle: status?.loginStyle || state.loginStyle,
        redirectUri: status?.redirectUri || state.redirectUri,
      };
      notify();
    })
    .catch((err) => {
      console.warn("[AuthBridge] Could not fetch auth config status:", err);
      state = { ...state, configLoaded: true };
      notify();
    });

  Tracker.autorun(() => {
    const userId = Meteor.userId();
    const loggingIn = Meteor.loggingIn();
    const subReady = userSub.ready();
    const rawUser = userId ? Meteor.user() : null;

    state = {
      ...state,
      loading: loggingIn || (Boolean(userId) && !subReady),
      user: mapMeteorUser(rawUser),
    };
    notify();
  });

  window.TigerAuth = {
    getState() {
      return { ...state };
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    loginWithGoogle() {
      return new Promise((resolve, reject) => {
        if (!state.configured) {
          reject(
            new Error(
              "Google OAuth is not configured yet. Add google.clientId and google.secret to settings.json and restart Meteor."
            )
          );
          return;
        }

        const primaryDomain = state.allowedDomains[0] || "k12.memphis.edu";

        Meteor.loginWithGoogle(
          {
            requestPermissions: ["openid", "email", "profile"],
            loginStyle: state.loginStyle || "popup",
            loginUrlParameters: {
              hd: primaryDomain,
              prompt: "select_account",
            },
          },
          (err) => {
            if (err) {
              reject(err);
            } else {
              resolve();
            }
          }
        );
      });
    },
    logout() {
      return new Promise((resolve, reject) => {
        Meteor.logout((err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    },
    async setUserRole(email, role) {
      return Meteor.callAsync("auth.setUserRole", email, role);
    },
  };
}

Meteor.startup(async () => {
  setupAuthBridge();
  await loadScript("/react-shim.js?v=sso2");
  await loadScript("/navigator-app.js?v=sso10");
});
