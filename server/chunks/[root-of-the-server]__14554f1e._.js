module.exports = [
"[project]/node_modules/@kinde/jwt-decoder/dist/jwt-decoder.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TokenPart",
    ()=>s,
    "jwtDecoder",
    ()=>c
]);
var s = /* @__PURE__ */ ((e)=>(e[e.header = 0] = "header", e[e.body = 1] = "body", e))(s || {});
function c(e, t) {
    if (!e) return null;
    const r = e.split(".");
    if (r.length !== 3) return null;
    const n = r[t ?? 1].replace(/-/g, "+").replace(/_/g, "/"), o = decodeURIComponent(atob(n).split("").map((l)=>"%" + ("00" + l.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(o);
}
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/utils.es.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IssuerRouteTypes",
    ()=>M,
    "LocalStorage",
    ()=>Ce,
    "MemoryStorage",
    ()=>Ae,
    "PortalPage",
    ()=>q,
    "PromptTypes",
    ()=>H,
    "RefreshType",
    ()=>y,
    "SessionBase",
    ()=>J,
    "StorageKeys",
    ()=>i,
    "TimeoutActivityType",
    ()=>F,
    "base64UrlEncode",
    ()=>W,
    "checkAuth",
    ()=>Re,
    "clearActiveStorage",
    ()=>Ve,
    "clearRefreshTimer",
    ()=>O,
    "exchangeAuthCode",
    ()=>Ee,
    "frameworkSettings",
    ()=>$,
    "generateAuthUrl",
    ()=>be,
    "generateKindeSDKHeader",
    ()=>ue,
    "generatePortalUrl",
    ()=>He,
    "generateRandomString",
    ()=>N,
    "getActiveStorage",
    ()=>T,
    "getClaim",
    ()=>A,
    "getClaims",
    ()=>Y,
    "getCurrentOrganization",
    ()=>Ne,
    "getDecodedToken",
    ()=>_,
    "getEntitlements",
    ()=>Me,
    "getFlag",
    ()=>ze,
    "getInsecureStorage",
    ()=>P,
    "getPermission",
    ()=>je,
    "getPermissions",
    ()=>Ue,
    "getRoles",
    ()=>Le,
    "getUserOrganizations",
    ()=>Oe,
    "getUserProfile",
    ()=>Fe,
    "isAuthenticated",
    ()=>De,
    "isClient",
    ()=>R,
    "isCustomDomain",
    ()=>E,
    "isTokenExpired",
    ()=>ee,
    "mapLoginMethodParamsForUrl",
    ()=>ae,
    "navigateToKinde",
    ()=>qe,
    "refreshToken",
    ()=>x,
    "sanitizeUrl",
    ()=>j,
    "sessionManagerActivityProxy",
    ()=>Z,
    "setActiveStorage",
    ()=>We,
    "setInsecureStorage",
    ()=>Ke,
    "setRefreshTimer",
    ()=>B,
    "splitString",
    ()=>G,
    "storageSettings",
    ()=>a,
    "updateActivityTimestamp",
    ()=>he
]);
var ne = Object.defineProperty;
var oe = (e, t, r)=>t in e ? ne(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: r
    }) : e[t] = r;
var v = (e, t, r)=>oe(e, typeof t != "symbol" ? t + "" : t, r);
var H = /* @__PURE__ */ ((e)=>(e.none = "none", e.create = "create", e.login = "login", e))(H || {}), q = /* @__PURE__ */ ((e)=>(e.organizationDetails = "organization_details", e.organizationMembers = "organization_members", e.organizationPlanDetails = "organization_plan_details", e.organizationPaymentDetails = "organization_payment_details", e.organizationPlanSelection = "organization_plan_selection", e.paymentDetails = "payment_details", e.planSelection = "plan_selection", e.planDetails = "plan_details", e.profile = "profile", e))(q || {}), M = /* @__PURE__ */ ((e)=>(e.logout = "logout", e.login = "login", e.register = "registration", e.token = "token", e.profile = "profile", e))(M || {}), y = /* @__PURE__ */ ((e)=>(e[e.refreshToken = 0] = "refreshToken", e[e.cookie = 1] = "cookie", e))(y || {});
const W = (e)=>{
    const t = (o)=>btoa(o).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (e instanceof ArrayBuffer) {
        const o = new Uint8Array(e), s = String.fromCharCode(...o);
        return t(s);
    }
    const r = new TextEncoder().encode(e), n = String.fromCharCode(...r);
    return t(n);
}, N = (e = 28)=>{
    if (crypto) {
        const t = new Uint8Array(e / 2);
        return crypto.getRandomValues(t), Array.from(t, se).join("");
    } else return ie(e);
};
function se(e) {
    return e.toString(16).padStart(2, "0");
}
function ie(e = 28) {
    const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let r = "";
    const n = t.length;
    for(let o = 0; o < e; o++)r += t.charAt(Math.floor(Math.random() * n));
    return r;
}
const j = (e)=>{
    let t = e.replace(/([^:]\/)\/+/g, "$1");
    return t.match(/^\/\/[^/?]+/) && t.includes(".") ? t = t.replace(/^\/\/\/+/, "//") : t.match(/^\/\/+/) && (t = t.replace(/^\/\/+/, "/")), t !== "/" && (t = t.replace(/\/$/, "")), t;
}, ae = (e, t = !1)=>{
    var o, s, l, d;
    const r = Array.isArray(e.audience) ? e.audience.join(" ") : e.audience || "", n = {
        login_hint: e.loginHint,
        is_create_org: (o = e.isCreateOrg) == null ? void 0 : o.toString(),
        connection_id: e.connectionId,
        redirect_uri: e.redirectURL ? t ? e.redirectURL : j(e.redirectURL) : void 0,
        audience: r,
        scope: ((s = e.scope) == null ? void 0 : s.join(" ")) || "email profile openid offline",
        prompt: e.prompt,
        lang: e.lang,
        org_code: e.orgCode,
        org_name: e.orgName,
        has_success_page: (l = e.hasSuccessPage) == null ? void 0 : l.toString(),
        workflow_deployment_id: e.workflowDeploymentId,
        supports_reauth: (d = e.supportsReauth) == null ? void 0 : d.toString(),
        plan_interest: e.planInterest,
        pricing_table_key: e.pricingTableKey,
        pages_mode: e.pagesMode
    };
    return Object.keys(n).forEach((u)=>n[u] === void 0 && delete n[u]), n;
}, z = (e)=>typeof e != "object" || e === null ? e : Array.isArray(e) ? e.map((t)=>z(t)) : Object.fromEntries(Object.entries(e).map(([t, r])=>[
            t.replace(/_([a-z])/g, (n, o)=>o.toUpperCase()),
            z(r)
        ])), ce = [
    // UTM tags
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    // Google Ads smart campaign tracking
    "gclid",
    "click_id",
    "hsa_acc",
    "hsa_cam",
    "hsa_grp",
    "hsa_ad",
    "hsa_src",
    "hsa_tgt",
    "hsa_kw",
    "hsa_mt",
    "hsa_net",
    "hsa_ver",
    // Marketing category
    "match_type",
    "keyword",
    "device",
    "ad_group_id",
    "campaign_id",
    "creative",
    "network",
    "ad_position",
    "fbclid",
    "li_fat_id",
    "msclkid",
    "twclid",
    "ttclid"
], be = async (e, t = M.login, r, n)=>{
    const o = `${e}/oauth2/auth`, s = P();
    if (r.reauthState) try {
        const c = z(JSON.parse(atob(r.reauthState)));
        r = {
            ...r,
            ...c
        }, delete r.reauthState;
    } catch (c) {
        const h = c instanceof Error ? c.message : "Unknown error";
        throw new Error(`Error handing reauth state: ${h}`);
    }
    if (!r.clientId) throw new Error("Error generating auth URL: Client ID missing");
    const l = {
        client_id: r.clientId,
        response_type: r.responseType || "code",
        ...ae(r, n == null ? void 0 : n.disableUrlSanitization)
    };
    r.state || (r.state = N(32)), s && s.setSessionItem(i.state, r.state), l.state = r.state, r.nonce || (r.nonce = N(16)), l.nonce = r.nonce, s && s.setSessionItem(i.nonce, r.nonce);
    let d = "";
    if (r.codeChallenge) l.code_challenge = r.codeChallenge;
    else {
        const { codeVerifier: c, codeChallenge: h } = await le();
        d = c, s && s.setSessionItem(i.codeVerifier, c), l.code_challenge = h;
    }
    l.code_challenge_method = "S256", r.codeChallengeMethod && (l.code_challenge_method = r.codeChallengeMethod), !r.prompt && t === M.register && (l.prompt = H.create), r.properties && Object.keys(r.properties).forEach((c)=>{
        var f;
        if (!ce.includes(c)) {
            console.warn("Unsupported Property for url generation: ", c);
            return;
        }
        const h = (f = r.properties) == null ? void 0 : f[c];
        h !== void 0 && (l[c] = h);
    });
    const u = new URLSearchParams(l).toString();
    return {
        url: new URL(`${o}?${u}`),
        state: l.state,
        nonce: l.nonce,
        codeChallenge: l.code_challenge,
        codeVerifier: d
    };
};
async function le() {
    const e = N(52), t = new TextEncoder().encode(e);
    let r = "";
    if (!crypto) r = W(btoa(e));
    else {
        const n = await crypto.subtle.digest("SHA-256", t);
        r = W(n);
    }
    return {
        codeVerifier: e,
        codeChallenge: r
    };
}
const R = ()=>("TURBOPACK compile-time value", "undefined") < "u";
let b;
function B(e, t) {
    if (O(), !R()) throw new Error("setRefreshTimer requires a browser environment");
    if (e <= 0) throw new Error("Timer duration must be positive");
    b = window.setTimeout(t, Math.min(e * 1e3 - 1e4, 864e5));
}
function O() {
    R() && b !== void 0 && (window.clearTimeout(b), b = void 0);
}
const $ = {
    framework: "",
    frameworkVersion: "",
    sdkVersion: ""
}, V = async ()=>{
    var e;
    await ((e = P()) == null ? void 0 : e.removeItems(i.state, i.nonce, i.codeVerifier));
}, ue = ()=>`${$.framework}/${$.sdkVersion}/${$.frameworkVersion}/Javascript`, Ee = async ({ urlParams: e, domain: t, clientId: r, clientSecret: n, redirectURL: o, autoRefresh: s = !1, onRefresh: l })=>{
    const d = e.get("state"), u = e.get("code");
    if (!d || !u) return console.error("Invalid state or code"), {
        success: !1,
        error: "Invalid state or code"
    };
    const c = P();
    if (!c) return console.error("No active storage found"), {
        success: !1,
        error: "Authentication storage is not initialized"
    };
    (!$.framework || !$.frameworkVersion) && console.warn("Framework and version not set. Please set the framework and version in the config object");
    const h = await c.getSessionItem(i.state);
    if (d !== h) return console.error("Invalid state"), {
        success: !1,
        error: `Invalid state; supplied ${d}, expected ${h}`
    };
    const f = await c.getSessionItem(i.codeVerifier);
    if (f === null) return console.error("Code verifier not found"), {
        success: !1,
        error: "Code verifier not found"
    };
    const g = {
        "Content-type": "application/x-www-form-urlencoded; charset=UTF-8"
    };
    $.framework && (g["Kinde-SDK"] = ue());
    const S = !a.useInsecureForRefreshToken && E(t) ? {
        credentials: "include"
    } : {}, I = new URLSearchParams({
        client_id: r,
        code: u,
        code_verifier: f,
        grant_type: "authorization_code",
        redirect_uri: o
    });
    n && I.append("client_secret", n);
    const te = {
        method: "POST",
        ...S,
        headers: new Headers(g),
        body: I
    };
    let w;
    O();
    try {
        if (w = await fetch(`${t}/oauth2/token`, te), !(w != null && w.ok)) {
            const m = await w.text();
            return console.error("Token exchange failed:", w.status, m), {
                success: !1,
                error: `Token exchange failed: ${w.status} - ${m}`
            };
        }
    } catch (m) {
        return V(), console.error("Token exchange failed:", m), {
            success: !1,
            error: `Token exchange failed: ${m}`
        };
    }
    const p = await w.json(), D = T();
    if (D) try {
        await D.setItems({
            [i.accessToken]: p.access_token,
            [i.idToken]: p.id_token,
            [i.refreshToken]: p.refresh_token
        });
    } catch (m) {
        return console.error("Failed to persist tokens to secure storage:", m), {
            success: !1,
            error: `Failed to persist tokens: ${m}`
        };
    }
    (a.useInsecureForRefreshToken || !E(t)) && c.setSessionItem(i.refreshToken, p.refresh_token), s && B(p.expires_in, async ()=>{
        x({
            domain: t,
            clientId: r,
            onRefresh: l
        });
    }), V();
    const re = (m)=>(m.search = "", m);
    if (R()) {
        const m = re(new URL(window.location.toString()));
        window.history.replaceState(window.history.state, "", m);
    }
    return !p.access_token || !p.id_token || !p.refresh_token ? {
        success: !1,
        error: "No access token received"
    } : {
        success: !0,
        [i.accessToken]: p.access_token,
        [i.idToken]: p.id_token,
        [i.refreshToken]: p.refresh_token
    };
};
function de(e) {
    const t = document.cookie.split("; ").find((r)=>r.startsWith(`${e}=`));
    if (!t) return null;
    try {
        const r = t.split("=")[1];
        return r ? decodeURIComponent(r) : null;
    } catch (r) {
        return console.error(`Error parsing cookie ${e}:`, r), null;
    }
}
const fe = "_kbrte", Re = async ({ domain: e, clientId: t })=>{
    if (!e) return {
        success: !1,
        error: "Domain is required for authentication check"
    };
    if (!t) return {
        success: !1,
        error: "Client ID is required for authentication check"
    };
    const r = T();
    if (r) {
        const { [i.accessToken]: l, [i.idToken]: d, [i.refreshToken]: u } = await r.getItems(i.accessToken, i.idToken, i.refreshToken);
        if (l && d && u) return await ee({
            threshold: 10
        }) ? await x({
            domain: e,
            clientId: t,
            refreshType: y.refreshToken
        }) : {
            success: !0,
            accessToken: l,
            idToken: d,
            refreshToken: u
        };
    }
    const n = E(e), o = a.useInsecureForRefreshToken;
    let s = null;
    return n && !o && (s = de(fe)), await x({
        domain: e,
        clientId: t,
        refreshType: s ? y.cookie : y.refreshToken
    });
}, E = (e)=>!e.match(/^(?:https?:\/\/)?[a-zA-Z0-9][.-a-zA-Z0-9]*\.kinde\.com$/i);
function G(e, t) {
    return t <= 0 ? [] : e.match(new RegExp(`.{1,${t}}`, "g")) || [];
}
var i = /* @__PURE__ */ ((e)=>(e.accessToken = "accessToken", e.idToken = "idToken", e.refreshToken = "refreshToken", e.state = "state", e.nonce = "nonce", e.codeVerifier = "codeVerifier", e))(i || {}), F = /* @__PURE__ */ ((e)=>(e.preWarning = "preWarning", e.timeout = "timeout", e))(F || {});
class J {
    constructor(){
        v(this, "listeners", /* @__PURE__ */ new Set());
        v(this, "notificationScheduled", !1);
    }
    notifyListeners() {
        this.listeners.size !== 0 && this.scheduleNotification();
    }
    async scheduleNotification() {
        this.notificationScheduled || (this.notificationScheduled = !0, await new Promise((t)=>{
            setTimeout(async ()=>{
                await Promise.all(Array.from(this.listeners).map((r)=>r())), this.notificationScheduled = !1, t();
            }, 0);
        }));
    }
    subscribe(t) {
        return this.listeners.add(t), ()=>{
            this.listeners.delete(t);
        };
    }
    async setItems(t) {
        await Promise.all(Object.entries(t).map(([r, n])=>this.setSessionItem(r, n)));
    }
    async getItems(...t) {
        const r = t.map(async (o)=>{
            const s = await this.getSessionItem(o);
            return [
                o,
                s
            ];
        }), n = await Promise.all(r);
        return Object.fromEntries(n);
    }
    async removeItems(...t) {
        await Promise.all(t.map((r)=>this.removeSessionItem(r)));
    }
}
class Ae extends J {
    constructor(){
        super(...arguments);
        v(this, "asyncStore", !1);
        v(this, "memCache", {});
    }
    /**
   * Clears all items from session store.
   * @returns {void}
   */ destroySession() {
        this.memCache = {}, this.notifyListeners();
    }
    /**
   * Sets the provided key-value store to the memory cache.
   * @param {string} itemKey
   * @param {unknown} itemValue
   * @returns {void}
   */ setSessionItem(r, n) {
        if (this.removeSessionItem(r), typeof n == "string") {
            G(n, a.maxLength).forEach((o, s)=>{
                this.memCache[`${a.keyPrefix}${r}${s}`] = o;
            }), this.notifyListeners();
            return;
        }
        this.memCache[`${a.keyPrefix}${String(r)}0`] = n, this.notifyListeners();
    }
    /**
   * Gets the item for the provided key from the memory cache.
   * @param {string} itemKey
   * @returns {unknown | null}
   */ getSessionItem(r) {
        if (this.memCache[`${a.keyPrefix}${String(r)}0`] === void 0) return null;
        let n = "", o = 0, s = `${a.keyPrefix}${String(r)}${o}`;
        for(; this.memCache[s] !== void 0;)n += this.memCache[s], o++, s = `${a.keyPrefix}${String(r)}${o}`;
        return n;
    }
    /**
   * Removes the item for the provided key from the memory cache.
   * @param {string} itemKey
   * @returns {void}
   */ removeSessionItem(r) {
        for(const n in this.memCache)n.startsWith(`${a.keyPrefix}${String(r)}`) && delete this.memCache[n];
        this.notifyListeners();
    }
}
class Ce extends J {
    constructor(){
        super();
        v(this, "asyncStore", !1);
        v(this, "internalItems", /* @__PURE__ */ new Set());
        a.useInsecureForRefreshToken && console.warn("LocalStorage store should not be used in production");
    }
    /**
   * Clears all items from session store.
   * @returns {void}
   */ destroySession() {
        Array.from(this.internalItems).forEach((r)=>this.removeSessionItem(r)), this.notifyListeners();
    }
    /**
   * Sets the provided key-value store to the localStorage cache.
   * @param {V} itemKey
   * @param {unknown} itemValue
   * @returns {void}
   */ setSessionItem(r, n) {
        if (this.removeSessionItem(r), this.internalItems.add(r), typeof n == "string") {
            G(n, a.maxLength).forEach((o, s)=>{
                localStorage.setItem(`${a.keyPrefix}${r}${s}`, o);
            }), this.notifyListeners();
            return;
        }
        localStorage.setItem(`${a.keyPrefix}${r}0`, n), this.notifyListeners();
    }
    /**
   * Gets the item for the provided key from the localStorage cache.
   * @param {string} itemKey
   * @returns {unknown | null}
   */ getSessionItem(r) {
        if (localStorage.getItem(`${a.keyPrefix}${r}0`) === null) return null;
        let n = "", o = 0, s = `${a.keyPrefix}${String(r)}${o}`;
        for(; localStorage.getItem(s) !== null;)n += localStorage.getItem(s), o++, s = `${a.keyPrefix}${String(r)}${o}`;
        return n;
    }
    /**
   * Removes the item for the provided key from the localStorage cache.
   * @param {V} itemKey
   * @returns {void}
   */ removeSessionItem(r) {
        let n = 0;
        for(; localStorage.getItem(`${a.keyPrefix}${String(r)}${n}`) !== null;)localStorage.removeItem(`${a.keyPrefix}${String(r)}${n}`), n++;
        this.internalItems.delete(r), this.notifyListeners();
    }
}
const a = {
    /**
   * The prefix to use for the storage keys.
   */ keyPrefix: "kinde-",
    /**
   * The maximum length of the storage.
   *
   * If the length is exceeded the items will be split into multiple storage items.
   */ maxLength: 2e3,
    /**
   * Use insecure storage for refresh token.
   *
   * Warning: This should only be used when you're not using a custom domain and no backend app to authenticate on.
   */ useInsecureForRefreshToken: !1,
    /**
   * The number of minutes of inactivity before tokens are considered expired.
   *
   * When undefined, activity tracking is disabled.
   */ activityTimeoutMinutes: void 0,
    /**
   * The number of minutes of inactivity before a pre-warning is shown.
   *
   * When undefined, pre-warning is disabled.
   */ activityTimeoutPreWarningMinutes: void 0,
    /**
   * The function to call when the activity timeout is reached.
   *
   * @param timeoutType - The type of timeout that occurred.
   */ onActivityTimeout: void 0
};
let C = null, U = null, L = !1;
const he = ()=>{
    if (L) return;
    const e = T() ?? P();
    if (!e) throw new Error("Session manager not found");
    if (!a.activityTimeoutMinutes) throw new Error("No activity timeout minutes set");
    if (a.activityTimeoutPreWarningMinutes !== void 0 && a.activityTimeoutPreWarningMinutes >= a.activityTimeoutMinutes) throw new Error("activityTimeoutPreWarningMinutes must be less than activityTimeoutMinutes");
    C && clearTimeout(C), U && clearTimeout(U), U = setTimeout(async ()=>{
        var n;
        L = !0;
        const t = {
            accessToken: null,
            idToken: null,
            refreshToken: null
        };
        try {
            const o = await e.getItems(i.accessToken, i.idToken, i.refreshToken);
            t.accessToken = o[i.accessToken] ?? null, t.idToken = o[i.idToken] ?? null, t.refreshToken = o[i.refreshToken] ?? null;
        } catch (o) {
            console.error("Failed to capture tokens:", o);
        }
        const r = P();
        if (r && r !== e) try {
            const o = await r.getItems(i.refreshToken);
            t.refreshToken = o[i.refreshToken] ?? null;
        } catch (o) {
            console.error("Failed to capture refresh token from insecure storage:", o);
        }
        L = !1;
        try {
            await e.destroySession();
        } catch (o) {
            console.error("Failed to destroy secure session:", o);
        }
        if (r && r !== e) try {
            await r.destroySession();
        } catch (o) {
            console.error("Failed to destroy insecure session:", o);
        }
        try {
            (n = a.onActivityTimeout) == null || n.call(a, F.timeout, t);
        } catch (o) {
            console.error("[activityTimeout] onActivityTimeout(timeout) threw:", o);
        }
    }, a.activityTimeoutMinutes * 60 * 1e3), a.activityTimeoutPreWarningMinutes !== void 0 && (C = setTimeout(()=>{
        var t;
        try {
            (t = a.onActivityTimeout) == null || t.call(a, F.preWarning);
        } catch (r) {
            console.error("[activityTimeout] onActivityTimeout(preWarning) threw:", r);
        }
    }, a.activityTimeoutPreWarningMinutes * 60 * 1e3));
}, Z = (e)=>{
    if (!e) throw new Error("Session manager not found");
    if (!a.activityTimeoutMinutes) return e;
    if (a.activityTimeoutPreWarningMinutes !== void 0 && a.activityTimeoutPreWarningMinutes >= a.activityTimeoutMinutes) throw new Error("activityTimeoutPreWarningMinutes must be less than activityTimeoutMinutes");
    const t = {
        get (r, n) {
            const o = r[n];
            return typeof o == "function" ? (n !== "destroySession" && he(), o.bind(r)) : o;
        }
    };
    return new Proxy(e, t);
};
function me(e, t) {
    if (!e) return null;
    const r = e.split(".");
    if (r.length !== 3) return null;
    const n = r[1].replace(/-/g, "+").replace(/_/g, "/"), o = decodeURIComponent(atob(n).split("").map((s)=>"%" + ("00" + s.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(o);
}
const ge = (e)=>{
    if (!e) return null;
    const t = me(e);
    return t || console.warn("No decoded token found"), t;
}, _ = async (e = i.accessToken)=>{
    const t = T();
    if (!t) return null;
    const r = await t.getSessionItem(e === "accessToken" ? i.accessToken : i.idToken);
    return ge(r);
}, Q = (e, t)=>{
    if (Array.isArray(e) && Array.isArray(t)) return Array.from(/* @__PURE__ */ new Set([
        ...e,
        ...t
    ]));
    if (e && typeof e == "object" && t && typeof t == "object") {
        const r = {
            ...e
        };
        for (const n of Object.keys(t))n in r ? r[n] = Q(r[n], t[n]) : r[n] = t[n];
        return r;
    }
    return t;
};
async function K(e) {
    const t = T();
    if (!t) throw new Error("No active storage found.");
    const r = await t.getSessionItem(i.accessToken);
    if (!r) throw new Error("Authentication token not found.");
    const n = await A("iss");
    if (!(n != null && n.value)) throw new Error("Domain (iss claim) not found.");
    let o;
    try {
        o = await fetch(`${n.value}/${e}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${r}`,
                "Content-Type": "application/json"
            }
        });
    } catch (s) {
        throw new Error(`Failed to fetch from ${n.value}/${e}: ${s}`);
    }
    if (!o.ok) throw new Error(`API request failed with status ${o.status}`);
    return await o.json();
}
const X = async ({ url: e })=>{
    var n;
    let t = [], r = await K(e);
    if (t = r.data, (n = r.metadata) == null ? void 0 : n.has_more) {
        let o = r.metadata.next_page_starting_after;
        for(; r.metadata.has_more;)r = await K(`${e}?starting_after=${o}`), t = Q(t, r.data), o = r.metadata.next_page_starting_after;
    }
    return t;
}, pe = (e)=>{
    if (!e) return {
        orgCode: null,
        permissions: []
    };
    const t = e.permissions || e["x-hasura-permissions"] || [];
    return {
        orgCode: e.org_code || e["x-hasura-org-code"],
        permissions: t
    };
}, Ue = async (e)=>{
    const t = await _();
    return pe(t);
}, we = (e)=>e ? !e.roles && !e["x-hasura-roles"] ? (console.warn("No roles found in token, ensure roles have been included in the token customisation within the application settings"), []) : e.roles || e["x-hasura-roles"] : [], Le = async (e)=>{
    var n;
    const t = await A("roles");
    if (!(t != null && t.value)) return ((n = (await X({
        url: "account_api/v1/roles"
    })).roles) == null ? void 0 : n.map((o)=>({
            id: o.id,
            name: o.name,
            key: o.key
        }))) || [];
    const r = await _();
    return we(r);
}, Me = async ()=>{
    var t, r;
    const e = await X({
        url: "account_api/v1/entitlements"
    });
    return {
        orgCode: e.org_code,
        plans: ((t = e.plans) == null ? void 0 : t.map((n)=>({
                key: n.key,
                subscribedOn: n.subscribed_on
            }))) || [],
        entitlements: ((r = e.entitlements) == null ? void 0 : r.map((n)=>({
                id: n.id,
                fixedCharge: n.fixed_charge,
                priceName: n.price_name,
                unitAmount: n.unit_amount,
                featureKey: n.feature_key,
                featureName: n.feature_name,
                entitlementLimitMax: n.entitlement_limit_max,
                entitlementLimitMin: n.entitlement_limit_min
            }))) || []
    };
}, Y = async (e = "accessToken")=>_(e), ye = (e, t)=>e ? {
        name: t,
        value: e[t]
    } : null, A = async (e, t = "accessToken")=>{
    const r = await Y(t);
    return ye(r, e);
}, Ne = async ()=>{
    const e = await _();
    return ke(e);
}, ke = (e)=>e ? e.org_code || e["x-hasura-org-code"] : null, ze = async (e, t)=>{
    const r = await _();
    return Te(r, e);
}, Te = (e, t)=>{
    var n;
    if (!e) return null;
    const r = e.feature_flags || e["x-hasura-feature-flags"];
    return r ? ((n = r[t]) == null ? void 0 : n.v) ?? null : null;
}, _e = (e)=>{
    if (!e) return null;
    const { sub: t } = e;
    return t ? {
        id: e.sub,
        givenName: e.given_name,
        familyName: e.family_name,
        email: e.email,
        picture: e.picture
    } : (console.error("No sub in idToken"), null);
}, Fe = async ()=>{
    const e = await Y("idToken");
    return _e(e);
}, ve = (e, t)=>{
    if (!e) return {
        permissionKey: t,
        orgCode: null,
        isGranted: !1
    };
    const r = e.permissions || e["x-hasura-permissions"] || [], n = e.org_code || e["x-hasura-org-code"] || null;
    return {
        permissionKey: t,
        orgCode: n,
        isGranted: !!r.includes(t)
    };
}, je = async (e, t)=>{
    const r = await _();
    return ve(r, e);
}, Oe = async ()=>{
    const e = await _("idToken");
    return Se(e);
}, Se = (e)=>e ? !e.org_codes && !e["x-hasura-org-codes"] ? (console.warn("Org codes not found in token, ensure org codes have been included in the token customisation within the application settings"), null) : e.org_codes || e["x-hasura-org-codes"] : null, De = async (e)=>{
    try {
        const t = await ee({
            threshold: e == null ? void 0 : e.expiredThreshold
        });
        return t && e != null && e.useRefreshToken ? (await x({
            domain: e.domain,
            clientId: e.clientId
        })).success : !t;
    } catch (t) {
        return console.error("Error checking authentication:", t), !1;
    }
}, ee = async (e)=>{
    try {
        const t = await _("accessToken");
        return t ? t.exp ? t.exp < Math.floor(Date.now() / 1e3) + ((e == null ? void 0 : e.threshold) || 0) : (console.error("Token does not have an expiry"), !0) : !0;
    } catch (t) {
        return console.error("Error checking authentication:", t), !1;
    }
}, x = async ({ domain: e, clientId: t, clientSecret: r, refreshType: n = y.refreshToken, onRefresh: o })=>{
    var h;
    const s = (f)=>(o && o(f), f);
    if (!e) return s({
        success: !1,
        error: "Domain is required for token refresh"
    });
    if (!t) return s({
        success: !1,
        error: "Client ID is required for token refresh"
    });
    let l = "", d;
    if (a.useInsecureForRefreshToken || !E(e) ? d = P() : d = T(), n === y.refreshToken) {
        if (!d) return s({
            success: !1,
            error: "No active storage found"
        });
        if (l = await d.getSessionItem(i.refreshToken), !l) return s({
            success: !1,
            error: "No refresh token found"
        });
    }
    O();
    let u, c;
    try {
        if (a.onRefreshHandler) u = await a.onRefreshHandler(n);
        else {
            const f = new URLSearchParams({
                ...n === y.refreshToken && {
                    refresh_token: l
                },
                grant_type: "refresh_token",
                client_id: t
            });
            r && f.append("client_secret", r);
            const g = await fetch(`${j(e)}/oauth2/token`, {
                method: "POST",
                ...n === y.cookie && {
                    credentials: "include"
                },
                headers: {
                    "Content-type": "application/x-www-form-urlencoded; charset=UTF-8"
                },
                body: f.toString()
            });
            if (!g.ok) return s({
                success: !1,
                error: "Failed to refresh token"
            });
            c = await g.json(), u = {
                success: !0,
                [i.accessToken]: c.access_token,
                [i.idToken]: c.id_token,
                [i.refreshToken]: c.refresh_token
            };
        }
        if (u.accessToken) {
            const f = T();
            if (!f) return s({
                success: !1,
                error: "No active storage found"
            });
            if (await f.setSessionItem(i.accessToken, u.accessToken), u.idToken && await f.setSessionItem(i.idToken, u.idToken), d && u.refreshToken && await d.setSessionItem(i.refreshToken, u.refreshToken), R()) {
                const g = Number((h = await A("exp")) == null ? void 0 : h.value);
                if (Number.isFinite(g) || c != null && c.expires_in) {
                    let S = 0;
                    if (!(c != null && c.expires_in)) {
                        const I = Math.floor(Date.now() / 1e3);
                        S = Math.max(g - I, 1);
                    }
                    B((c == null ? void 0 : c.expires_in) || S, async ()=>{
                        x({
                            domain: e,
                            clientId: t,
                            refreshType: n,
                            onRefresh: o
                        });
                    });
                }
            }
            return s(u);
        }
    } catch (f) {
        return s({
            success: !1,
            error: `No access token received: ${f}`
        });
    }
    return s({
        success: !1,
        error: "No access token received"
    });
}, k = {
    secure: null,
    insecure: null
}, We = (e)=>{
    if (a.activityTimeoutMinutes) {
        k.secure = Z(e);
        return;
    }
    k.secure = e;
}, T = ()=>k.secure || null, Ve = ()=>{
    k.secure = null;
}, Ke = (e)=>{
    if (a.activityTimeoutMinutes) {
        k.insecure = Z(e);
        return;
    }
    k.insecure = e;
}, P = ()=>k.insecure || k.secure || null;
function Ie(e, t = []) {
    try {
        const r = new URL(e);
        return !t.includes(r.protocol) && !!r.host;
    } catch  {
        return !1;
    }
}
const He = async ({ domain: e, returnUrl: t, subNav: r })=>{
    const n = T();
    if (!n) throw new Error("generatePortalUrl: Active storage not found");
    const o = await n.getSessionItem(i.accessToken);
    if (!o) throw new Error("generatePortalUrl: Access Token not found");
    if (!e || typeof e != "string") {
        const u = await A("iss");
        if (!(u != null && u.value) || typeof u.value != "string") throw new Error("generatePortalUrl: Unable to determine domain from access token");
        e = u.value;
    }
    if (!Ie(t, [
        "ftp:",
        "ws:"
    ])) throw new Error("generatePortalUrl: returnUrl must be an absolute URL");
    const s = new URLSearchParams({
        subnav: r || q.profile,
        return_url: t
    }), l = await fetch(`${j(e)}/account_api/v1/portal_link?${s.toString()}`, {
        headers: {
            Authorization: `Bearer ${o}`
        }
    });
    if (!l.ok) throw new Error(`Failed to fetch profile URL: ${l.status} ${l.statusText}`);
    const d = await l.json();
    if (!d.url || typeof d.url != "string") throw new Error("Invalid URL received from API");
    try {
        return {
            url: new URL(d.url)
        };
    } catch (u) {
        throw console.error(u), new Error(`Invalid URL format received from API: ${d.url}`);
    }
}, $e = ()=>window.self !== window.top, qe = async ({ url: e, popupOptions: t = {}, handleResult: r, forcePopup: n = !1 })=>{
    $e() || n ? await Pe({
        url: e,
        popupOptions: t,
        handleResult: r
    }) : document.location = e;
}, Pe = async ({ url: e, popupOptions: t = {}, handleResult: r })=>{
    const { width: n = 500, height: o = 600, left: s = (window.screen.width - n) / 2, top: l = (window.screen.height - o) / 2 } = t, d = window.open(e, "kinde_auth_popup", `width=${n},height=${o},left=${s},top=${l},scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no`);
    if (!d) throw new Error("Popup was blocked by the browser");
    const u = ()=>new Promise((c)=>{
            const h = (f)=>{
                if (f.origin === window.location.origin && f.data && f.data.type === "KINDE_AUTH_RESULT") {
                    window.removeEventListener("message", h);
                    const g = new URLSearchParams();
                    Object.entries(f.data.result).forEach(([S, I])=>{
                        g.append(S, I);
                    }), r == null || r(g).then(()=>c());
                }
            };
            window.addEventListener("message", h);
        });
    try {
        await u();
    } catch (c) {
        throw new Error("Popup authentication failed: " + c);
    }
    return d;
};
;
}),
"[project]/node_modules/destr/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>destr,
    "destr",
    ()=>destr,
    "safeDestr",
    ()=>safeDestr
]);
const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
    if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
        warnKeyDropped(key);
        return;
    }
    return value;
}
function warnKeyDropped(key) {
    console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
    if (typeof value !== "string") {
        return value;
    }
    if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
        return value.slice(1, -1);
    }
    const _value = value.trim();
    if (_value.length <= 9) {
        switch(_value.toLowerCase()){
            case "true":
                {
                    return true;
                }
            case "false":
                {
                    return false;
                }
            case "undefined":
                {
                    return void 0;
                }
            case "null":
                {
                    return null;
                }
            case "nan":
                {
                    return Number.NaN;
                }
            case "infinity":
                {
                    return Number.POSITIVE_INFINITY;
                }
            case "-infinity":
                {
                    return Number.NEGATIVE_INFINITY;
                }
        }
    }
    if (!JsonSigRx.test(value)) {
        if (options.strict) {
            throw new SyntaxError("[destr] Invalid JSON");
        }
        return value;
    }
    try {
        if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
            if (options.strict) {
                throw new Error("[destr] Possible prototype pollution");
            }
            return JSON.parse(value, jsonParseTransform);
        }
        return JSON.parse(value);
    } catch (error) {
        if (options.strict) {
            throw error;
        }
        return value;
    }
}
function safeDestr(value, options = {}) {
    return destr(value, {
        ...options,
        strict: true
    });
}
;
}),
"[project]/node_modules/cookie/dist/index.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.parseCookie = parseCookie;
exports.parse = parseCookie;
exports.stringifyCookie = stringifyCookie;
exports.stringifySetCookie = stringifySetCookie;
exports.serialize = stringifySetCookie;
exports.parseSetCookie = parseSetCookie;
exports.stringifySetCookie = stringifySetCookie;
exports.serialize = stringifySetCookie;
/**
 * RegExp to match cookie-name in RFC 6265 sec 4.1.1
 * This refers out to the obsoleted definition of token in RFC 2616 sec 2.2
 * which has been replaced by the token definition in RFC 7230 appendix B.
 *
 * cookie-name       = token
 * token             = 1*tchar
 * tchar             = "!" / "#" / "$" / "%" / "&" / "'" /
 *                     "*" / "+" / "-" / "." / "^" / "_" /
 *                     "`" / "|" / "~" / DIGIT / ALPHA
 *
 * Note: Allowing more characters - https://github.com/jshttp/cookie/issues/191
 * Allow same range as cookie value, except `=`, which delimits end of name.
 */ const cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
/**
 * RegExp to match cookie-value in RFC 6265 sec 4.1.1
 *
 * cookie-value      = *cookie-octet / ( DQUOTE *cookie-octet DQUOTE )
 * cookie-octet      = %x21 / %x23-2B / %x2D-3A / %x3C-5B / %x5D-7E
 *                     ; US-ASCII characters excluding CTLs,
 *                     ; whitespace DQUOTE, comma, semicolon,
 *                     ; and backslash
 *
 * Allowing more characters: https://github.com/jshttp/cookie/issues/191
 * Comma, backslash, and DQUOTE are not part of the parsing algorithm.
 */ const cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
/**
 * RegExp to match domain-value in RFC 6265 sec 4.1.1
 *
 * domain-value      = <subdomain>
 *                     ; defined in [RFC1034], Section 3.5, as
 *                     ; enhanced by [RFC1123], Section 2.1
 * <subdomain>       = <label> | <subdomain> "." <label>
 * <label>           = <let-dig> [ [ <ldh-str> ] <let-dig> ]
 *                     Labels must be 63 characters or less.
 *                     'let-dig' not 'letter' in the first char, per RFC1123
 * <ldh-str>         = <let-dig-hyp> | <let-dig-hyp> <ldh-str>
 * <let-dig-hyp>     = <let-dig> | "-"
 * <let-dig>         = <letter> | <digit>
 * <letter>          = any one of the 52 alphabetic characters A through Z in
 *                     upper case and a through z in lower case
 * <digit>           = any one of the ten digits 0 through 9
 *
 * Keep support for leading dot: https://github.com/jshttp/cookie/issues/173
 *
 * > (Note that a leading %x2E ("."), if present, is ignored even though that
 * character is not permitted, but a trailing %x2E ("."), if present, will
 * cause the user agent to ignore the attribute.)
 */ const domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
/**
 * RegExp to match path-value in RFC 6265 sec 4.1.1
 *
 * path-value        = <any CHAR except CTLs or ";">
 * CHAR              = %x01-7F
 *                     ; defined in RFC 5234 appendix B.1
 */ const pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
/**
 * RegExp to match max-age-value in RFC 6265 sec 5.6.2
 */ const maxAgeRegExp = /^-?\d+$/;
const __toString = Object.prototype.toString;
const NullObject = /* @__PURE__ */ (()=>{
    const C = function() {};
    C.prototype = Object.create(null);
    return C;
})();
/**
 * Parse a `Cookie` header.
 *
 * Parse the given cookie header string into an object
 * The object has the various cookies as keys(names) => values
 */ function parseCookie(str, options) {
    const obj = new NullObject();
    const len = str.length;
    // RFC 6265 sec 4.1.1, RFC 2616 2.2 defines a cookie name consists of one char minimum, plus '='.
    if (len < 2) return obj;
    const dec = options?.decode || decode;
    let index = 0;
    do {
        const eqIdx = eqIndex(str, index, len);
        if (eqIdx === -1) break; // No more cookie pairs.
        const endIdx = endIndex(str, index, len);
        if (eqIdx > endIdx) {
            // backtrack on prior semicolon
            index = str.lastIndexOf(";", eqIdx - 1) + 1;
            continue;
        }
        const key = valueSlice(str, index, eqIdx);
        // only assign once
        if (obj[key] === undefined) {
            obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
        }
        index = endIdx + 1;
    }while (index < len)
    return obj;
}
/**
 * Stringifies an object into an HTTP `Cookie` header.
 */ function stringifyCookie(cookie, options) {
    const enc = options?.encode || encodeURIComponent;
    const cookieStrings = [];
    for (const name of Object.keys(cookie)){
        const val = cookie[name];
        if (val === undefined) continue;
        if (!cookieNameRegExp.test(name)) {
            throw new TypeError(`cookie name is invalid: ${name}`);
        }
        const value = enc(val);
        if (!cookieValueRegExp.test(value)) {
            throw new TypeError(`cookie val is invalid: ${val}`);
        }
        cookieStrings.push(`${name}=${value}`);
    }
    return cookieStrings.join("; ");
}
function stringifySetCookie(_name, _val, _opts) {
    const cookie = typeof _name === "object" ? _name : {
        ..._opts,
        name: _name,
        value: String(_val)
    };
    const options = typeof _val === "object" ? _val : _opts;
    const enc = options?.encode || encodeURIComponent;
    if (!cookieNameRegExp.test(cookie.name)) {
        throw new TypeError(`argument name is invalid: ${cookie.name}`);
    }
    const value = cookie.value ? enc(cookie.value) : "";
    if (!cookieValueRegExp.test(value)) {
        throw new TypeError(`argument val is invalid: ${cookie.value}`);
    }
    let str = cookie.name + "=" + value;
    if (cookie.maxAge !== undefined) {
        if (!Number.isInteger(cookie.maxAge)) {
            throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
        }
        str += "; Max-Age=" + cookie.maxAge;
    }
    if (cookie.domain) {
        if (!domainValueRegExp.test(cookie.domain)) {
            throw new TypeError(`option domain is invalid: ${cookie.domain}`);
        }
        str += "; Domain=" + cookie.domain;
    }
    if (cookie.path) {
        if (!pathValueRegExp.test(cookie.path)) {
            throw new TypeError(`option path is invalid: ${cookie.path}`);
        }
        str += "; Path=" + cookie.path;
    }
    if (cookie.expires) {
        if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) {
            throw new TypeError(`option expires is invalid: ${cookie.expires}`);
        }
        str += "; Expires=" + cookie.expires.toUTCString();
    }
    if (cookie.httpOnly) {
        str += "; HttpOnly";
    }
    if (cookie.secure) {
        str += "; Secure";
    }
    if (cookie.partitioned) {
        str += "; Partitioned";
    }
    if (cookie.priority) {
        const priority = typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : undefined;
        switch(priority){
            case "low":
                str += "; Priority=Low";
                break;
            case "medium":
                str += "; Priority=Medium";
                break;
            case "high":
                str += "; Priority=High";
                break;
            default:
                throw new TypeError(`option priority is invalid: ${cookie.priority}`);
        }
    }
    if (cookie.sameSite) {
        const sameSite = typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite;
        switch(sameSite){
            case true:
            case "strict":
                str += "; SameSite=Strict";
                break;
            case "lax":
                str += "; SameSite=Lax";
                break;
            case "none":
                str += "; SameSite=None";
                break;
            default:
                throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
        }
    }
    return str;
}
/**
 * Deserialize a `Set-Cookie` header into an object.
 *
 * deserialize('foo=bar; httpOnly')
 *   => { name: 'foo', value: 'bar', httpOnly: true }
 */ function parseSetCookie(str, options) {
    const dec = options?.decode || decode;
    const len = str.length;
    const endIdx = endIndex(str, 0, len);
    const eqIdx = eqIndex(str, 0, endIdx);
    const setCookie = eqIdx === -1 ? {
        name: "",
        value: dec(valueSlice(str, 0, endIdx))
    } : {
        name: valueSlice(str, 0, eqIdx),
        value: dec(valueSlice(str, eqIdx + 1, endIdx))
    };
    let index = endIdx + 1;
    while(index < len){
        const endIdx = endIndex(str, index, len);
        const eqIdx = eqIndex(str, index, endIdx);
        const attr = eqIdx === -1 ? valueSlice(str, index, endIdx) : valueSlice(str, index, eqIdx);
        const val = eqIdx === -1 ? undefined : valueSlice(str, eqIdx + 1, endIdx);
        switch(attr.toLowerCase()){
            case "httponly":
                setCookie.httpOnly = true;
                break;
            case "secure":
                setCookie.secure = true;
                break;
            case "partitioned":
                setCookie.partitioned = true;
                break;
            case "domain":
                setCookie.domain = val;
                break;
            case "path":
                setCookie.path = val;
                break;
            case "max-age":
                if (val && maxAgeRegExp.test(val)) setCookie.maxAge = Number(val);
                break;
            case "expires":
                if (!val) break;
                const date = new Date(val);
                if (Number.isFinite(date.valueOf())) setCookie.expires = date;
                break;
            case "priority":
                if (!val) break;
                const priority = val.toLowerCase();
                if (priority === "low" || priority === "medium" || priority === "high") {
                    setCookie.priority = priority;
                }
                break;
            case "samesite":
                if (!val) break;
                const sameSite = val.toLowerCase();
                if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
                    setCookie.sameSite = sameSite;
                }
                break;
        }
        index = endIdx + 1;
    }
    return setCookie;
}
/**
 * Find the `;` character between `min` and `len` in str.
 */ function endIndex(str, min, len) {
    const index = str.indexOf(";", min);
    return index === -1 ? len : index;
}
/**
 * Find the `=` character between `min` and `max` in str.
 */ function eqIndex(str, min, max) {
    const index = str.indexOf("=", min);
    return index < max ? index : -1;
}
/**
 * Slice out a value between startPod to max.
 */ function valueSlice(str, min, max) {
    let start = min;
    let end = max;
    do {
        const code = str.charCodeAt(start);
        if (code !== 0x20 /*   */  && code !== 0x09 /* \t */ ) break;
    }while (++start < end)
    while(end > start){
        const code = str.charCodeAt(end - 1);
        if (code !== 0x20 /*   */  && code !== 0x09 /* \t */ ) break;
        end--;
    }
    return str.slice(start, end);
}
/**
 * URL-decode string value. Optimized to skip native call when no %.
 */ function decode(str) {
    if (str.indexOf("%") === -1) return str;
    try {
        return decodeURIComponent(str);
    } catch (e) {
        return str;
    }
}
/**
 * Determine if value is a Date.
 */ function isDate(val) {
    return __toString.call(val) === "[object Date]";
} //# sourceMappingURL=index.js.map
}),
"[project]/node_modules/@kinde/jwt-validator/dist/jwt-validator.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "validateToken",
    ()=>v
]);
const d = /* @__PURE__ */ new Map();
function b() {
    return ("TURBOPACK compile-time value", "undefined") < "u" ? window.crypto : globalThis.crypto;
}
async function A(e) {
    let t = 0;
    for(; t < 3;){
        const n = new AbortController(), a = setTimeout(()=>n.abort(), 5e3);
        try {
            const o = await fetch(`${e}/.well-known/jwks.json`, {
                signal: n.signal
            });
            if (clearTimeout(a), !o.ok) throw new Error(`Failed to fetch JWKS: ${o.status} ${o.statusText}`);
            return await o.json();
        } catch (o) {
            t++, console.error(`Attempt ${t} - Error fetching JWKS:`, o);
        }
    }
    throw new Error("Failed to fetch JWKS after multiple retries");
}
async function S(e, r, t) {
    t && d.delete(r);
    let n = d.get(r);
    n || (n = await A(r), d.set(r, n));
    try {
        return await E(e, JSON.stringify(n)), {
            valid: !0,
            message: "Token is valid"
        };
    } catch (a) {
        return t ? {
            valid: !1,
            message: a instanceof Error ? a.message : "Unknown Error"
        } : S(e, r, !0);
    }
}
async function E(e, r) {
    const [t, n, a] = e.split("."), k = JSON.parse(atob(t)).kid, i = J(r, k);
    if (!i || i.kty !== "RSA" || !i.n || !i.e || i.use !== "sig") throw new Error("Invalid JWK RSA key");
    const c = b();
    if (c != null && c.subtle) {
        const l = m(i.n), u = m(i.e), f = {
            name: "RSASSA-PKCS1-v1_5",
            hash: {
                name: "SHA-256"
            }
        };
        try {
            const s = {
                kty: "RSA",
                n: p(l),
                e: p(u),
                alg: "RS256"
            }, w = await c.subtle.importKey("jwk", s, f, !0, [
                "verify"
            ]), h = t + "." + n, g = j(a), y = await c.subtle.verify(f, w, g, new TextEncoder().encode(h));
            if (!y) throw new Error("Signature verification failed");
            return y;
        } catch (s) {
            throw s;
        }
    } else {
        const { KJUR: l, KEYUTIL: u, b64utoutf8: f } = await __turbopack_context__.A("[project]/node_modules/@kinde/jwt-validator/dist/jsrsasign-B2gZIJhY.js [app-route] (ecmascript, async loader)").then((g)=>g.j), s = JSON.parse(f(t));
        if (s.alg !== "RS256") throw new Error("Unsupported signature algorithm: " + s);
        const w = u.getKey(i);
        if (!l.jws.JWS.verifyJWT(e, w, {
            alg: [
                "RS256"
            ]
        })) throw new Error("Signature verification failed");
        return !0;
    }
}
function p(e) {
    let r = e.toString(16);
    r.length % 2 !== 0 && (r = "0" + r);
    const t = new Uint8Array(r.match(/.{1,2}/g).map((a)=>parseInt(a, 16)));
    return btoa(String.fromCharCode.apply(null, Array.from(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function J(e, r) {
    const t = JSON.parse(e);
    for (const n of t.keys)if (n.kid === r) return n;
    throw new Error(`JWK not found${r ? ` for kid ${r}` : ""}`);
}
function m(e) {
    e = e.replace(/[^A-Za-z0-9\-_]/g, ""), e += Array.from({
        length: (4 - e.length % 4) % 4
    }, ()=>"=").join("");
    const r = e.replace(/-/g, "+").replace(/_/g, "/");
    let t;
    try {
        t = atob(r);
    } catch (o) {
        throw new Error("Invalid Base64 string: " + o.message);
    }
    const n = Array.from(t, (o)=>o.charCodeAt(0).toString(16).padStart(2, "0")).join("");
    if (n.toLowerCase() === "ffffffffffffffff" || n.toLowerCase() === "7ff0000000000000") throw new Error("Decoded value represents NaN or Infinity");
    const a = n.replace(/^0+/, "");
    return BigInt("0x" + a || "0");
}
function j(e) {
    return Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (r)=>r.charCodeAt(0));
}
const v = async (e)=>e.token ? e.domain ? e.token.split(".").length !== 3 ? {
        valid: !1,
        message: "Invalid JWT format"
    } : await S(e.token, e.domain) : {
        valid: !1,
        message: "Domain is required"
    } : {
        valid: !1,
        message: "Token is required"
    };
;
}),
"[project]/node_modules/uncrypto/dist/crypto.node.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>_crypto,
    "getRandomValues",
    ()=>getRandomValues,
    "randomUUID",
    ()=>randomUUID,
    "subtle",
    ()=>subtle
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
const subtle = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].webcrypto?.subtle || {};
const randomUUID = ()=>{
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID();
};
const getRandomValues = (array)=>{
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].webcrypto.getRandomValues(array);
};
const _crypto = {
    randomUUID,
    getRandomValues,
    subtle
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "$",
    ()=>K,
    "A",
    ()=>Ne,
    "B",
    ()=>De,
    "C",
    ()=>Ve,
    "D",
    ()=>pe,
    "E",
    ()=>Ye,
    "F",
    ()=>ue,
    "G",
    ()=>We,
    "H",
    ()=>he,
    "I",
    ()=>je,
    "J",
    ()=>C,
    "K",
    ()=>Be,
    "L",
    ()=>y,
    "M",
    ()=>He,
    "N",
    ()=>qe,
    "O",
    ()=>Ge,
    "P",
    ()=>S,
    "Q",
    ()=>Je,
    "R",
    ()=>Ze,
    "S",
    ()=>W,
    "T",
    ()=>Le,
    "U",
    ()=>de,
    "V",
    ()=>ge,
    "W",
    ()=>ye,
    "X",
    ()=>ve,
    "Y",
    ()=>Ue,
    "Z",
    ()=>Re,
    "_",
    ()=>Me,
    "a",
    ()=>c,
    "a0",
    ()=>G,
    "a1",
    ()=>J,
    "a2",
    ()=>ee,
    "a3",
    ()=>R,
    "a4",
    ()=>_,
    "b",
    ()=>a,
    "c",
    ()=>H,
    "d",
    ()=>N,
    "e",
    ()=>Ie,
    "f",
    ()=>Pe,
    "g",
    ()=>M,
    "h",
    ()=>Ee,
    "i",
    ()=>be,
    "j",
    ()=>x,
    "k",
    ()=>Z,
    "l",
    ()=>D,
    "m",
    ()=>ne,
    "n",
    ()=>v,
    "o",
    ()=>Qe,
    "p",
    ()=>$e,
    "q",
    ()=>ae,
    "r",
    ()=>Xe,
    "s",
    ()=>V,
    "t",
    ()=>Q,
    "u",
    ()=>le,
    "v",
    ()=>j,
    "w",
    ()=>Y,
    "x",
    ()=>ze,
    "y",
    ()=>Fe,
    "z",
    ()=>g
]);
var K = /* @__PURE__ */ ((e)=>(e.email = "email", e.profile = "profile", e.openid = "openid", e.offline_access = "offline", e))(K || {}), G = /* @__PURE__ */ ((e)=>(e.none = "none", e.create = "create", e.login = "login", e))(G || {}), J = /* @__PURE__ */ ((e)=>(e.organizationDetails = "organization_details", e.organizationMembers = "organization_members", e.organizationPlanDetails = "organization_plan_details", e.organizationPaymentDetails = "organization_payment_details", e.organizationPlanSelection = "organization_plan_selection", e.paymentDetails = "payment_details", e.planSelection = "plan_selection", e.planDetails = "plan_details", e.profile = "profile", e))(J || {}), ee = /* @__PURE__ */ ((e)=>(e.organizationDetails = "organization_details", e.organizationMembers = "organization_members", e.organizationPlanDetails = "organization_plan_details", e.organizationPaymentDetails = "organization_payment_details", e.organizationPlanSelection = "organization_plan_selection", e.profile = "profile", e))(ee || {}), R = /* @__PURE__ */ ((e)=>(e.logout = "logout", e.login = "login", e.register = "registration", e.token = "token", e.profile = "profile", e))(R || {}), _ = /* @__PURE__ */ ((e)=>(e[e.refreshToken = 0] = "refreshToken", e[e.cookie = 1] = "cookie", e))(_ || {});
const H = (e)=>{
    const r = (i)=>btoa(i).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (e instanceof ArrayBuffer) {
        const i = new Uint8Array(e), s = String.fromCharCode(...i);
        return r(s);
    }
    const o = new TextEncoder().encode(e), n = String.fromCharCode(...o);
    return r(n);
}, M = (e = 28)=>{
    if (crypto) {
        const r = new Uint8Array(e / 2);
        return crypto.getRandomValues(r), Array.from(r, te).join("");
    } else return re(e);
};
function te(e) {
    return e.toString(16).padStart(2, "0");
}
function re(e = 28) {
    const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let t = "";
    const o = r.length;
    for(let n = 0; n < e; n++)t += r.charAt(Math.floor(Math.random() * o));
    return t;
}
const Ie = (e)=>{
    e = e.split("?")[1];
    const r = new URLSearchParams(e);
    return {
        accessToken: r.get("access_token"),
        idToken: r.get("id_token"),
        expiresIn: +(r.get("expires_in") || 0)
    };
}, N = (e)=>e.replace(/\/$/, ""), ne = (e, r = !1)=>{
    const t = Array.isArray(e.audience) ? e.audience.join(" ") : e.audience || "", o = {
        login_hint: e.loginHint,
        is_create_org: e.isCreateOrg?.toString(),
        connection_id: e.connectionId,
        redirect_uri: e.redirectURL ? r ? e.redirectURL : N(e.redirectURL) : void 0,
        audience: t,
        scope: e.scope?.join(" ") || "email profile openid offline",
        prompt: e.prompt,
        lang: e.lang,
        org_code: e.orgCode,
        org_name: e.orgName,
        has_success_page: e.hasSuccessPage?.toString(),
        workflow_deployment_id: e.workflowDeploymentId,
        supports_reauth: e.supportsReauth?.toString(),
        plan_interest: e.planInterest,
        pricing_table_key: e.pricingTableKey,
        pages_mode: e.pagesMode
    };
    return Object.keys(o).forEach((n)=>o[n] === void 0 && delete o[n]), o;
}, L = (e)=>typeof e != "object" || e === null ? e : Array.isArray(e) ? e.map((r)=>L(r)) : Object.fromEntries(Object.entries(e).map(([r, t])=>[
            r.replace(/_([a-z])/g, (o, n)=>n.toUpperCase()),
            L(t)
        ])), oe = [
    // UTM tags
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    // Google Ads smart campaign tracking
    "gclid",
    "click_id",
    "hsa_acc",
    "hsa_cam",
    "hsa_grp",
    "hsa_ad",
    "hsa_src",
    "hsa_tgt",
    "hsa_kw",
    "hsa_mt",
    "hsa_net",
    "hsa_ver",
    // Marketing category
    "match_type",
    "keyword",
    "device",
    "ad_group_id",
    "campaign_id",
    "creative",
    "network",
    "ad_position",
    "fbclid",
    "li_fat_id",
    "msclkid",
    "twclid",
    "ttclid"
], Pe = async (e, r = R.login, t, o)=>{
    const n = `${e}/oauth2/auth`, i = S();
    if (t.reauthState) try {
        const f = L(JSON.parse(atob(t.reauthState)));
        t = {
            ...t,
            ...f
        }, delete t.reauthState;
    } catch (f) {
        const d = f instanceof Error ? f.message : "Unknown error";
        throw new Error(`Error handing reauth state: ${d}`);
    }
    if (!t.clientId) throw new Error("Error generating auth URL: Client ID missing");
    const s = {
        client_id: t.clientId,
        response_type: t.responseType || "code",
        ...ne(t, o?.disableUrlSanitization)
    };
    t.state || (t.state = M(32)), i && i.setSessionItem(c.state, t.state), s.state = t.state, t.nonce || (t.nonce = M(16)), s.nonce = t.nonce, i && i.setSessionItem(c.nonce, t.nonce);
    let l = "";
    if (t.codeChallenge) s.code_challenge = t.codeChallenge;
    else {
        const { codeVerifier: f, codeChallenge: d } = await se();
        l = f, i && i.setSessionItem(c.codeVerifier, f), s.code_challenge = d;
    }
    s.code_challenge_method = "S256", t.codeChallengeMethod && (s.code_challenge_method = t.codeChallengeMethod), !t.prompt && r === R.register && (s.prompt = G.create), t.properties && Object.keys(t.properties).forEach((f)=>{
        if (!oe.includes(f)) {
            console.warn("Unsupported Property for url generation: ", f);
            return;
        }
        const d = t.properties?.[f];
        d !== void 0 && (s[f] = d);
    });
    const u = new URLSearchParams(s).toString();
    return {
        url: new URL(`${n}?${u}`),
        state: s.state,
        nonce: s.nonce,
        codeChallenge: s.code_challenge,
        codeVerifier: l
    };
};
async function se() {
    const e = M(52), r = new TextEncoder().encode(e);
    let t = "";
    if (!crypto) t = H(btoa(e));
    else {
        const o = await crypto.subtle.digest("SHA-256", r);
        t = H(o);
    }
    return {
        codeVerifier: e,
        codeChallenge: t
    };
}
let $;
function Z(e, r) {
    if (D(), ("TURBOPACK compile-time value", "undefined") > "u") throw new Error("setRefreshTimer requires a browser environment");
    if (e <= 0) throw new Error("Timer duration must be positive");
    $ = window.setTimeout(r, Math.min(e * 1e3 - 1e4, 864e5));
}
function D() {
    $ !== void 0 && (window.clearTimeout($), $ = void 0);
}
const v = {
    framework: "",
    frameworkVersion: "",
    sdkVersion: ""
}, q = async ()=>{
    await S()?.removeItems(c.state, c.nonce, c.codeVerifier);
}, ae = ()=>`${v.framework}/${v.sdkVersion}/${v.frameworkVersion}/Javascript`, Ee = async ({ urlParams: e, domain: r, clientId: t, redirectURL: o, autoRefresh: n = !1, onRefresh: i })=>{
    const s = e.get("state"), l = e.get("code");
    if (!s || !l) return console.error("Invalid state or code"), {
        success: !1,
        error: "Invalid state or code"
    };
    const u = S();
    if (!u) return console.error("No active storage found"), {
        success: !1,
        error: "Authentication storage is not initialized"
    };
    (!v.framework || !v.frameworkVersion) && console.warn("Framework and version not set. Please set the framework and version in the config object");
    const f = await u.getSessionItem(c.state);
    if (s !== f) return console.error("Invalid state"), {
        success: !1,
        error: `Invalid state; supplied ${s}, expected ${f}`
    };
    const d = await u.getSessionItem(c.codeVerifier);
    if (d === null) return console.error("Code verifier not found"), {
        success: !1,
        error: "Code verifier not found"
    };
    const p = {
        "Content-type": "application/x-www-form-urlencoded; charset=UTF-8"
    };
    v.framework && (p["Kinde-SDK"] = ae());
    const I = {
        method: "POST",
        ...!a.useInsecureForRefreshToken && x(r) ? {
            credentials: "include"
        } : {},
        headers: new Headers(p),
        body: new URLSearchParams({
            client_id: t,
            code: l,
            code_verifier: d,
            grant_type: "authorization_code",
            redirect_uri: o
        })
    };
    let w;
    D();
    try {
        if (w = await fetch(`${r}/oauth2/token`, I), !w?.ok) {
            const k = await w.text();
            return console.error("Token exchange failed:", w.status, k), {
                success: !1,
                error: `Token exchange failed: ${w.status} - ${k}`
            };
        }
    } catch (k) {
        return q(), console.error("Token exchange failed:", k), {
            success: !1,
            error: `Token exchange failed: ${k}`
        };
    }
    const h = await w.json(), B = y();
    B && B.setItems({
        [c.accessToken]: h.access_token,
        [c.idToken]: h.id_token,
        [c.refreshToken]: h.refresh_token
    }), (a.useInsecureForRefreshToken || !x(r)) && u.setSessionItem(c.refreshToken, h.refresh_token), n && Z(h.expires_in, async ()=>{
        C({
            domain: r,
            clientId: t,
            onRefresh: i
        });
    }), q();
    const O = ((k)=>(k.search = "", k))(new URL(window.location.toString()));
    return window.history.replaceState(window.history.state, "", O), !h.access_token || !h.id_token || !h.refresh_token ? {
        success: !1,
        error: "No access token received"
    } : {
        success: !0,
        [c.accessToken]: h.access_token,
        [c.idToken]: h.id_token,
        [c.refreshToken]: h.refresh_token
    };
};
function ie(e) {
    const t = document.cookie.split("; ").find((o)=>o.startsWith(`${e}=`));
    if (!t) return null;
    try {
        const o = t.split("=")[1];
        return o ? decodeURIComponent(o) : null;
    } catch (o) {
        return console.error(`Error parsing cookie ${e}:`, o), null;
    }
}
const ce = "_kbrte", be = async ({ domain: e, clientId: r })=>{
    if (!e) return {
        success: !1,
        error: "Domain is required for authentication check"
    };
    if (!r) return {
        success: !1,
        error: "Client ID is required for authentication check"
    };
    const t = x(e), o = a.useInsecureForRefreshToken;
    let n = null;
    return t && !o && (n = ie(ce)), await C({
        domain: e,
        clientId: r,
        refreshType: n ? _.cookie : _.refreshToken
    });
}, x = (e)=>!e.match(/^(?:https?:\/\/)?[a-zA-Z0-9][.-a-zA-Z0-9]*\.kinde\.com$/i);
function V(e, r) {
    return r <= 0 ? [] : e.match(new RegExp(`.{1,${r}}`, "g")) || [];
}
var c = /* @__PURE__ */ ((e)=>(e.accessToken = "accessToken", e.idToken = "idToken", e.refreshToken = "refreshToken", e.state = "state", e.nonce = "nonce", e.codeVerifier = "codeVerifier", e))(c || {}), z = /* @__PURE__ */ ((e)=>(e.preWarning = "preWarning", e.timeout = "timeout", e))(z || {});
class W {
    async setItems(r) {
        await Promise.all(Object.entries(r).map(([t, o])=>this.setSessionItem(t, o)));
    }
    async removeItems(...r) {
        await Promise.all(r.map((t)=>this.removeSessionItem(t)));
    }
}
class Ue extends W {
    memCache = {};
    /**
   * Clears all items from session store.
   * @returns {void}
   */ async destroySession() {
        this.memCache = {};
    }
    /**
   * Sets the provided key-value store to the memory cache.
   * @param {string} itemKey
   * @param {unknown} itemValue
   * @returns {void}
   */ async setSessionItem(r, t) {
        if (await this.removeSessionItem(r), typeof t == "string") {
            V(t, a.maxLength).forEach((o, n)=>{
                this.memCache[`${a.keyPrefix}${r}${n}`] = o;
            });
            return;
        }
        this.memCache[`${a.keyPrefix}${String(r)}0`] = t;
    }
    /**
   * Gets the item for the provided key from the memory cache.
   * @param {string} itemKey
   * @returns {unknown | null}
   */ async getSessionItem(r) {
        if (this.memCache[`${a.keyPrefix}${String(r)}0`] === void 0) return null;
        let t = "", o = 0, n = `${a.keyPrefix}${String(r)}${o}`;
        for(; this.memCache[n] !== void 0;)t += this.memCache[n], o++, n = `${a.keyPrefix}${String(r)}${o}`;
        return t;
    }
    /**
   * Removes the item for the provided key from the memory cache.
   * @param {string} itemKey
   * @returns {void}
   */ async removeSessionItem(r) {
        for(const t in this.memCache)t.startsWith(`${a.keyPrefix}${String(r)}`) && delete this.memCache[t];
    }
}
function P(e) {
    return new Promise((r, t)=>{
        chrome.storage.local.get([
            e
        ], function(o) {
            chrome.runtime.lastError ? t(void 0) : r(o[e]);
        });
    });
}
class Re extends W {
    /**
   * Clears all items from session store.
   * @returns {void}
   */ async destroySession() {
        await chrome.storage.local.clear();
    }
    /**
   * Sets the provided key-value store to the chrome.store.local.
   * @param {string} itemKey
   * @param {unknown} itemValue
   * @returns {void}
   */ async setSessionItem(r, t) {
        if (await this.removeSessionItem(r), typeof t == "string") {
            V(t, a.maxLength).forEach(async (o, n)=>{
                await chrome.storage.local.set({
                    [`${a.keyPrefix}${r}${n}`]: o
                });
            });
            return;
        }
        await chrome.storage.local.set({
            [`${a.keyPrefix}${r}0`]: t
        });
    }
    /**
   * Gets the item for the provided key from the chrome.store.local cache.
   * @param {string} itemKey
   * @returns {unknown | null}
   */ async getSessionItem(r) {
        let t = "", o = 0, n = `${a.keyPrefix}${String(r)}${o}`;
        for(; await P(`${a.keyPrefix}${String(r)}${o}`) !== void 0;)t += await P(n), o++, n = `${a.keyPrefix}${String(r)}${o}`;
        return t;
    }
    /**
   * Removes the item for the provided key from the chrome.store.local cache.
   * @param {string} itemKey
   * @returns {void}
   */ async removeSessionItem(r) {
        let t = 0;
        for(; await P(`${a.keyPrefix}${String(r)}${t}`) !== void 0;)await chrome.storage.local.remove(`${a.keyPrefix}${String(r)}${t}`), t++;
    }
}
class Me extends W {
    constructor(){
        super(), a.useInsecureForRefreshToken && console.warn("LocalStorage store should not be used in production");
    }
    internalItems = /* @__PURE__ */ new Set();
    /**
   * Clears all items from session store.
   * @returns {void}
   */ async destroySession() {
        this.internalItems.forEach((r)=>{
            this.removeSessionItem(r);
        });
    }
    /**
   * Sets the provided key-value store to the localStorage cache.
   * @param {V} itemKey
   * @param {unknown} itemValue
   * @returns {void}
   */ async setSessionItem(r, t) {
        if (await this.removeSessionItem(r), this.internalItems.add(r), typeof t == "string") {
            V(t, a.maxLength).forEach((o, n)=>{
                localStorage.setItem(`${a.keyPrefix}${r}${n}`, o);
            });
            return;
        }
        localStorage.setItem(`${a.keyPrefix}${r}0`, t);
    }
    /**
   * Gets the item for the provided key from the localStorage cache.
   * @param {string} itemKey
   * @returns {unknown | null}
   */ async getSessionItem(r) {
        if (localStorage.getItem(`${a.keyPrefix}${r}0`) === null) return null;
        let t = "", o = 0, n = `${a.keyPrefix}${String(r)}${o}`;
        for(; localStorage.getItem(n) !== null;)t += localStorage.getItem(n), o++, n = `${a.keyPrefix}${String(r)}${o}`;
        return t;
    }
    /**
   * Removes the item for the provided key from the localStorage cache.
   * @param {V} itemKey
   * @returns {void}
   */ async removeSessionItem(r) {
        let t = 0;
        for(; localStorage.getItem(`${a.keyPrefix}${String(r)}${t}`) !== null;)localStorage.removeItem(`${a.keyPrefix}${String(r)}${t}`), t++;
        this.internalItems.delete(r);
    }
}
const a = {
    /**
   * The prefix to use for the storage keys.
   */ keyPrefix: "kinde-",
    /**
   * The maximum length of the storage.
   *
   * If the length is exceeded the items will be split into multiple storage items.
   */ maxLength: 2e3,
    /**
   * Use insecure storage for refresh token.
   *
   * Warning: This should only be used when you're not using a custom domain and no backend app to authenticate on.
   */ useInsecureForRefreshToken: !1,
    /**
   * The number of minutes of inactivity before tokens are considered expired.
   *
   * When undefined, activity tracking is disabled.
   */ activityTimeoutMinutes: void 0,
    /**
   * The number of minutes of inactivity before a pre-warning is shown.
   *
   * When undefined, pre-warning is disabled.
   */ activityTimeoutPreWarningMinutes: void 0,
    /**
   * The function to call when the activity timeout is reached.
   *
   * @param timeoutType - The type of timeout that occurred.
   */ onActivityTimeout: void 0
};
let E = null, b = null;
const le = ()=>{
    const e = y() ?? S();
    if (!e) throw new Error("Session manager not found");
    if (!a.activityTimeoutMinutes) throw new Error("No activity timeout minutes set");
    if (a.activityTimeoutPreWarningMinutes !== void 0 && a.activityTimeoutPreWarningMinutes >= a.activityTimeoutMinutes) throw new Error("activityTimeoutPreWarningMinutes must be less than activityTimeoutMinutes");
    E && clearTimeout(E), b && clearTimeout(b), b = setTimeout(async ()=>{
        try {
            await e.destroySession();
        } catch (t) {
            console.error("Failed to destroy secure session:", t);
        }
        const r = S();
        if (r && r !== e) try {
            await r.destroySession();
        } catch (t) {
            console.error("Failed to destroy insecure session:", t);
        }
        a.onActivityTimeout?.(z.timeout);
    }, a.activityTimeoutMinutes * 60 * 1e3), a.activityTimeoutPreWarningMinutes && (E = setTimeout(()=>{
        a.onActivityTimeout?.(z.preWarning);
    }, a.activityTimeoutPreWarningMinutes * 60 * 1e3));
}, Q = (e)=>{
    if (!e) throw new Error("Session manager not found");
    if (!a.activityTimeoutMinutes) return e;
    if (a.activityTimeoutPreWarningMinutes !== void 0 && a.activityTimeoutPreWarningMinutes >= a.activityTimeoutMinutes) throw new Error("activityTimeoutPreWarningMinutes must be less than activityTimeoutMinutes");
    const r = {
        get (t, o) {
            le();
            const n = t[o];
            return typeof n == "function" ? n.bind(t) : n;
        }
    };
    return new Proxy(e, r);
}, X = (e, r)=>{
    if (Array.isArray(e) && Array.isArray(r)) return Array.from(/* @__PURE__ */ new Set([
        ...e,
        ...r
    ]));
    if (e && typeof e == "object" && r && typeof r == "object") {
        const t = {
            ...e
        };
        for (const o of Object.keys(r))o in t ? t[o] = X(t[o], r[o]) : t[o] = r[o];
        return t;
    }
    return r;
};
async function F(e) {
    const r = y();
    if (!r) throw new Error("No active storage found.");
    const t = await r.getSessionItem(c.accessToken);
    if (!t) throw new Error("Authentication token not found.");
    const o = await j("iss");
    if (!o?.value) throw new Error("Domain (iss claim) not found.");
    let n;
    try {
        n = await fetch(`${o.value}/${e}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${t}`,
                "Content-Type": "application/json"
            }
        });
    } catch (s) {
        throw new Error(`Failed to fetch from ${o.value}/${e}: ${s}`);
    }
    if (!n.ok) throw new Error(`API request failed with status ${n.status}`);
    return await n.json();
}
const T = async ({ url: e })=>{
    let r = [], t = await F(e);
    if (r = t.data, t.metadata?.has_more) {
        let o = t.metadata.next_page_starting_after;
        for(; t.metadata.has_more;)t = await F(`${e}?starting_after=${o}`), r = X(r, t.data), o = t.metadata.next_page_starting_after;
    }
    return r;
}, ue = async (e)=>{
    if (e?.forceApi) {
        const n = await T({
            url: "account_api/v1/permissions"
        });
        return {
            orgCode: n.org_code,
            permissions: n.permissions?.map((i)=>i.key) || []
        };
    }
    const r = await g();
    if (!r) return {
        orgCode: null,
        permissions: []
    };
    const t = r.permissions || r["x-hasura-permissions"] || [];
    return {
        orgCode: r.org_code || r["x-hasura-org-code"],
        permissions: t
    };
}, fe = (e)=>typeof e == "object" && e !== null && "permission" in e && "condition" in e, de = async (e)=>{
    if (!e || !e.permissions || e?.permissions?.length === 0) return !0;
    const { permissions: r } = e;
    let t;
    try {
        t = await ue({
            forceApi: e.forceApi
        });
    } catch (n) {
        return console.error("[hasPermissions] Error getting permissions", n), !1;
    }
    return (await Promise.all(r.map(async (n)=>fe(n) ? t.permissions.find((s)=>s === n.permission) ? await n.condition({
            permissionKey: n.permission,
            orgCode: t.orgCode
        }) : !1 : !!t.permissions.find((s)=>s === n)))).every((n)=>n === !0);
}, he = async (e)=>{
    const r = await j("roles");
    if (e?.forceApi || !r?.value) return (await T({
        url: "account_api/v1/roles"
    })).roles?.map((n)=>({
            id: n.id,
            name: n.name,
            key: n.key
        })) || [];
    const t = await g();
    return t ? !t.roles && !t["x-hasura-roles"] ? (console.warn("No roles found in token, ensure roles have been included in the token customisation within the application settings"), []) : t.roles || t["x-hasura-roles"] : [];
}, me = (e)=>typeof e == "object" && e !== null && "role" in e && "condition" in e, ge = async (e)=>{
    if (!e || !e.roles || e?.roles?.length === 0) return !0;
    const { roles: r } = e;
    let t;
    try {
        t = await he({
            forceApi: e.forceApi
        });
    } catch (n) {
        return console.error("[hasRoles] Error getting roles", n), !1;
    }
    return (await Promise.all(r.map(async (n)=>{
        if (me(n)) {
            const i = t.find((l)=>l.key === n.role);
            return i ? await n.condition(i) : !1;
        } else return t.map((s)=>s.key).includes(n);
    }))).every((n)=>n === !0);
}, we = async (e)=>{
    if (e?.forceApi) return (await T({
        url: "account_api/v1/feature_flags"
    })).feature_flags?.map((n)=>({
            key: n.key,
            value: n.value,
            type: n.type
        })) || [];
    const r = await g();
    if (!r) return null;
    const t = r.feature_flags || r["x-hasura-feature-flags"];
    return t ? Object.entries(t).map(([o, n])=>({
            key: o,
            value: n.v,
            type: n.t
        })) : null;
}, ke = (e)=>typeof e == "object" && e !== null && "flag" in e && "value" in e, ye = async (e)=>{
    if (!e || !e.featureFlags || e?.featureFlags?.length === 0) return !0;
    const { featureFlags: r } = e;
    let t;
    try {
        t = await we({
            forceApi: e.forceApi
        });
    } catch (n) {
        return console.error("[hasFeatureFlags] Error getting feature flags", n), !1;
    }
    return r.map((n)=>{
        if (ke(n)) {
            const i = t?.find((s)=>s.key === n.flag);
            return i !== void 0 && i.value === n.value;
        } else return t?.find((s)=>s.key === n) !== void 0;
    }).every((n)=>n === !0);
}, pe = async ()=>{
    const e = await T({
        url: "account_api/v1/entitlements"
    });
    return {
        orgCode: e.org_code,
        plans: e.plans?.map((r)=>({
                key: r.key,
                subscribedOn: r.subscribed_on
            })) || [],
        entitlements: e.entitlements?.map((r)=>({
                id: r.id,
                fixedCharge: r.fixed_charge,
                priceName: r.price_name,
                unitAmount: r.unit_amount,
                featureKey: r.feature_key,
                featureName: r.feature_name,
                entitlementLimitMax: r.entitlement_limit_max,
                entitlementLimitMin: r.entitlement_limit_min
            })) || []
    };
}, _e = (e)=>typeof e == "object" && e !== null && "entitlement" in e && "condition" in e, ve = async (e)=>{
    if (!e || !e.billingEntitlements || e?.billingEntitlements?.length === 0) return !0;
    const { billingEntitlements: r } = e;
    let t;
    try {
        t = await pe();
    } catch (n) {
        return console.error("[hasBillingEntitlements] Error getting entitlements", n), !1;
    }
    return (await Promise.all(r.map(async (n)=>{
        if (_e(n)) {
            const i = t.entitlements.find((s)=>s.priceName === n.entitlement);
            return i ? await n.condition(i) : !1;
        } else return t.entitlements.map((s)=>s.priceName).includes(n);
    }))).every((n)=>n === !0);
}, U = (e)=>e !== void 0 && typeof e == "object", Le = async (e)=>{
    const r = [];
    return e.roles && r.push(ge({
        roles: e.roles,
        forceApi: U(e.forceApi) ? e.forceApi.roles : e.forceApi
    })), e.permissions && r.push(de({
        permissions: e.permissions,
        forceApi: U(e.forceApi) ? e.forceApi.permissions : e.forceApi
    })), e.featureFlags && r.push(ye({
        featureFlags: e.featureFlags,
        forceApi: U(e.forceApi) ? e.forceApi.featureFlags : e.forceApi
    })), e.billingEntitlements && r.push(ve({
        billingEntitlements: e.billingEntitlements
    })), (await Promise.all(r)).every(Boolean);
};
function Se(e, r) {
    if (!e) return null;
    const t = e.split(".");
    if (t.length !== 3) return null;
    const o = t[1].replace(/-/g, "+").replace(/_/g, "/"), n = decodeURIComponent(atob(o).split("").map((i)=>"%" + ("00" + i.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(n);
}
const g = async (e = c.accessToken)=>{
    const r = y();
    if (!r) return null;
    const t = await r.getSessionItem(e === "accessToken" ? c.accessToken : c.idToken);
    if (!t) return null;
    const o = Se(t);
    return o || console.warn("No decoded token found"), o;
}, Y = async (e = "accessToken")=>g(e), j = async (e, r = "accessToken")=>{
    const t = await Y(r);
    return t ? {
        name: e,
        value: t[e]
    } : null;
}, ze = async ()=>{
    const e = await g();
    return e ? e.org_code || e["x-hasura-org-code"] : null;
}, Fe = async (e = c.accessToken)=>{
    const r = y();
    if (!r) return null;
    const t = await r.getSessionItem(e === "accessToken" ? c.accessToken : c.idToken);
    return t || null;
}, Ne = async (e, r)=>{
    if (r?.forceApi) {
        const s = (await T({
            url: "account_api/v1/feature_flags"
        })).feature_flags.find((l)=>l.name === e);
        return s ? s.value : null;
    }
    const t = await g();
    if (!t) return null;
    const o = t.feature_flags || t["x-hasura-feature-flags"];
    return o ? o[e]?.v ?? null : null;
}, De = async ()=>{
    const e = await Y("idToken");
    if (!e) return null;
    const { sub: r } = e;
    return r ? {
        id: e.sub,
        givenName: e.given_name,
        familyName: e.family_name,
        email: e.email,
        picture: e.picture
    } : (console.error("No sub in idToken"), null);
}, Ve = async (e, r)=>{
    if (r?.forceApi) return F(`account_api/v1/permission/${encodeURIComponent(e)}`);
    const t = await g();
    if (!t) return {
        permissionKey: e,
        orgCode: null,
        isGranted: !1
    };
    const o = t.permissions || [];
    return {
        permissionKey: e,
        orgCode: t.org_code,
        isGranted: !!o.includes(e)
    };
}, We = async ()=>{
    const e = await g("idToken");
    return e ? !e.org_codes && !e["x-hasura-org-codes"] ? (console.warn("Org codes not found in token, ensure org codes have been included in the token customisation within the application settings"), null) : e.org_codes || e["x-hasura-org-codes"] : null;
}, je = async (e)=>{
    try {
        const r = await g("accessToken");
        if (!r) return !1;
        if (!r.exp) return console.error("Token does not have an expiry"), !1;
        const t = r.exp < Math.floor(Date.now() / 1e3);
        return t && e?.useRefreshToken ? (await C({
            domain: e.domain,
            clientId: e.clientId
        })).success : !t;
    } catch (r) {
        return console.error("Error checking authentication:", r), !1;
    }
}, C = async ({ domain: e, clientId: r, refreshType: t = _.refreshToken, onRefresh: o })=>{
    const n = (l)=>(o && o(l), l);
    if (!e) return n({
        success: !1,
        error: "Domain is required for token refresh"
    });
    if (!r) return n({
        success: !1,
        error: "Client ID is required for token refresh"
    });
    let i = "", s;
    if (a.useInsecureForRefreshToken || !x(e) ? s = S() : s = y(), t === _.refreshToken) {
        if (!s) return n({
            success: !1,
            error: "No active storage found"
        });
        if (i = await s.getSessionItem(c.refreshToken), !i) return n({
            success: !1,
            error: "No refresh token found"
        });
    }
    D();
    try {
        const l = await fetch(`${N(e)}/oauth2/token`, {
            method: "POST",
            ...t === _.cookie && {
                credentials: "include"
            },
            headers: {
                "Content-type": "application/x-www-form-urlencoded; charset=UTF-8"
            },
            body: new URLSearchParams({
                ...t === _.refreshToken && {
                    refresh_token: i
                },
                grant_type: "refresh_token",
                client_id: r
            }).toString()
        });
        if (!l.ok) return n({
            success: !1,
            error: "Failed to refresh token"
        });
        const u = await l.json();
        if (u.access_token) {
            const f = y();
            return f ? (Z(u.expires_in, async ()=>{
                C({
                    domain: e,
                    clientId: r,
                    refreshType: t,
                    onRefresh: o
                });
            }), s && (await f.setSessionItem(c.accessToken, u.access_token), u.id_token && await f.setSessionItem(c.idToken, u.id_token), u.refresh_token && await s.setSessionItem(c.refreshToken, u.refresh_token)), n({
                success: !0,
                [c.accessToken]: u.access_token,
                [c.idToken]: u.id_token,
                [c.refreshToken]: u.refresh_token
            })) : n({
                success: !1,
                error: "No active storage found"
            });
        }
    } catch (l) {
        return n({
            success: !1,
            error: `No access token received: ${l}`
        });
    }
    return n({
        success: !1,
        error: "No access token received"
    });
}, m = {
    secure: null,
    insecure: null
}, Be = (e)=>{
    if (a.activityTimeoutMinutes) {
        m.secure = Q(e);
        return;
    }
    m.secure = e;
}, y = ()=>m.secure || null, He = ()=>m.secure !== null, qe = ()=>{
    m.secure = null;
}, Ge = (e)=>{
    if (a.activityTimeoutMinutes) {
        m.insecure = Q(e);
        return;
    }
    m.insecure = e;
}, S = ()=>m.insecure || m.secure || null, Je = ()=>m.insecure !== null, Ze = ()=>{
    m.insecure = null;
}, Qe = async (e)=>(console.warn("Warning: generateProfileUrl is deprecated. Please use generatePortalUrl instead."), $e({
        domain: e.domain,
        returnUrl: e.returnUrl,
        subNav: e.subNav
    }));
function Te(e, r = []) {
    try {
        const t = new URL(e);
        return !r.includes(t.protocol) && !!t.host;
    } catch  {
        return !1;
    }
}
const $e = async ({ domain: e, returnUrl: r, subNav: t })=>{
    const o = y();
    if (!o) throw new Error("generatePortalUrl: Active storage not found");
    const n = await o.getSessionItem(c.accessToken);
    if (!n) throw new Error("generatePortalUrl: Access Token not found");
    if (!e || typeof e != "string") {
        const u = await j("iss");
        if (!u?.value || typeof u.value != "string") throw new Error("generatePortalUrl: Unable to determine domain from access token");
        e = u.value;
    }
    if (!Te(r, [
        "ftp:",
        "ws:"
    ])) throw new Error("generatePortalUrl: returnUrl must be an absolute URL");
    const i = new URLSearchParams({
        subnav: t || J.profile,
        return_url: r
    }), s = await fetch(`${N(e)}/account_api/v1/portal_link?${i.toString()}`, {
        headers: {
            Authorization: `Bearer ${n}`
        }
    });
    if (!s.ok) throw new Error(`Failed to fetch profile URL: ${s.status} ${s.statusText}`);
    const l = await s.json();
    if (!l.url || typeof l.url != "string") throw new Error("Invalid URL received from API");
    try {
        return {
            url: new URL(l.url)
        };
    } catch (u) {
        throw console.error(u), new Error(`Invalid URL format received from API: ${l.url}`);
    }
}, xe = ()=>window.self !== window.top, Xe = async ({ url: e, popupOptions: r = {}, handleResult: t, forcePopup: o = !1 })=>{
    xe() || o ? await Ce({
        url: e,
        popupOptions: r,
        handleResult: t
    }) : document.location = e;
}, Ce = async ({ url: e, popupOptions: r = {}, handleResult: t })=>{
    const { width: o = 500, height: n = 600, left: i = (window.screen.width - o) / 2, top: s = (window.screen.height - n) / 2 } = r, l = window.open(e, "kinde_auth_popup", `width=${o},height=${n},left=${i},top=${s},scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no`);
    if (!l) throw new Error("Popup was blocked by the browser");
    const u = ()=>new Promise((f)=>{
            const d = (p)=>{
                if (p.origin === window.location.origin && p.data && p.data.type === "KINDE_AUTH_RESULT") {
                    window.removeEventListener("message", d);
                    const A = new URLSearchParams();
                    Object.entries(p.data.result).forEach(([I, w])=>{
                        A.append(I, w);
                    }), t?.(A).then(()=>f());
                }
            };
            window.addEventListener("message", d);
        });
    try {
        await u();
    } catch (f) {
        throw new Error("Popup authentication failed: " + f);
    }
    return l;
}, Ye = {
    __esModule: !0,
    default: async ()=>(await import(/* webpackIgnore: true */ "./expoSecureStore-BTi2p58Y.js")).ExpoSecureStore
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript) <export p as generatePortalUrl>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generatePortalUrl",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["p"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript) <export Y as MemoryStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemoryStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Y"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript) <export K as setActiveStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "setActiveStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["K"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript) <export a as StorageKeys>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StorageKeys",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["a"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-route] (ecmascript)");
}),
"[project]/node_modules/dotenv/package.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"_from":"dotenv@^17.2.3","_id":"dotenv@17.2.3","_inBundle":false,"_integrity":"sha512-JVUnt+DUIzu87TABbhPmNfVdBDt18BLOWjMUFJMSi/Qqg7NTYtabbvSNJGOJ7afbRuv9D/lngizHtP7QyLQ+9w==","_location":"/dotenv","_phantomChildren":{},"_requested":{"type":"range","registry":true,"raw":"dotenv@^17.2.3","name":"dotenv","escapedName":"dotenv","rawSpec":"^17.2.3","saveSpec":null,"fetchSpec":"^17.2.3"},"_requiredBy":["#USER","/"],"_resolved":"https://registry.npmjs.org/dotenv/-/dotenv-17.2.3.tgz","_shasum":"ad995d6997f639b11065f419a22fabf567cdb9a2","_spec":"dotenv@^17.2.3","_where":"D:\\Next js project\\document-chat-box","browser":{"fs":false},"bugs":{"url":"https://github.com/motdotla/dotenv/issues"},"bundleDependencies":false,"deprecated":false,"description":"Loads environment variables from .env file","devDependencies":{"@types/node":"^18.11.3","decache":"^4.6.2","sinon":"^14.0.1","standard":"^17.0.0","standard-version":"^9.5.0","tap":"^19.2.0","typescript":"^4.8.4"},"engines":{"node":">=12"},"exports":{".":{"types":"./lib/main.d.ts","require":"./lib/main.js","default":"./lib/main.js"},"./config":"./config.js","./config.js":"./config.js","./lib/env-options":"./lib/env-options.js","./lib/env-options.js":"./lib/env-options.js","./lib/cli-options":"./lib/cli-options.js","./lib/cli-options.js":"./lib/cli-options.js","./package.json":"./package.json"},"funding":"https://dotenvx.com","homepage":"https://github.com/motdotla/dotenv#readme","keywords":["dotenv","env",".env","environment","variables","config","settings"],"license":"BSD-2-Clause","main":"lib/main.js","name":"dotenv","repository":{"type":"git","url":"git://github.com/motdotla/dotenv.git"},"scripts":{"dts-check":"tsc --project tests/types/tsconfig.json","lint":"standard","prerelease":"npm test","pretest":"npm run lint && npm run dts-check","release":"standard-version","test":"tap run tests/**/*.js --allow-empty-coverage --disable-coverage --timeout=60000","test:coverage":"tap run tests/**/*.js --show-full-coverage --timeout=60000 --coverage-report=text --coverage-report=lcov"},"types":"lib/main.d.ts","version":"17.2.3"});}),
"[project]/node_modules/dotenv/lib/main.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

const fs = __turbopack_context__.r("[externals]/fs [external] (fs, cjs)");
const path = __turbopack_context__.r("[externals]/path [external] (path, cjs)");
const os = __turbopack_context__.r("[externals]/os [external] (os, cjs)");
const crypto = __turbopack_context__.r("[externals]/crypto [external] (crypto, cjs)");
const packageJson = __turbopack_context__.r("[project]/node_modules/dotenv/package.json (json)");
const version = packageJson.version;
// Array of tips to display randomly
const TIPS = [
    '🔐 encrypt with Dotenvx: https://dotenvx.com',
    '🔐 prevent committing .env to code: https://dotenvx.com/precommit',
    '🔐 prevent building .env in docker: https://dotenvx.com/prebuild',
    '📡 add observability to secrets: https://dotenvx.com/ops',
    '👥 sync secrets across teammates & machines: https://dotenvx.com/ops',
    '🗂️ backup and recover secrets: https://dotenvx.com/ops',
    '✅ audit secrets and track compliance: https://dotenvx.com/ops',
    '🔄 add secrets lifecycle management: https://dotenvx.com/ops',
    '🔑 add access controls to secrets: https://dotenvx.com/ops',
    '🛠️  run anywhere with `dotenvx run -- yourcommand`',
    '⚙️  specify custom .env file path with { path: \'/custom/path/.env\' }',
    '⚙️  enable debug logging with { debug: true }',
    '⚙️  override existing env vars with { override: true }',
    '⚙️  suppress all logs with { quiet: true }',
    '⚙️  write to custom object with { processEnv: myObject }',
    '⚙️  load multiple .env files with { path: [\'.env.local\', \'.env\'] }'
];
// Get a random tip from the tips array
function _getRandomTip() {
    return TIPS[Math.floor(Math.random() * TIPS.length)];
}
function parseBoolean(value) {
    if (typeof value === 'string') {
        return ![
            'false',
            '0',
            'no',
            'off',
            ''
        ].includes(value.toLowerCase());
    }
    return Boolean(value);
}
function supportsAnsi() {
    return process.stdout.isTTY // && process.env.TERM !== 'dumb'
    ;
}
function dim(text) {
    return supportsAnsi() ? `\x1b[2m${text}\x1b[0m` : text;
}
const LINE = /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/mg;
// Parse src into an Object
function parse(src) {
    const obj = {};
    // Convert buffer to string
    let lines = src.toString();
    // Convert line breaks to same format
    lines = lines.replace(/\r\n?/mg, '\n');
    let match;
    while((match = LINE.exec(lines)) != null){
        const key = match[1];
        // Default undefined or null to empty string
        let value = match[2] || '';
        // Remove whitespace
        value = value.trim();
        // Check if double quoted
        const maybeQuote = value[0];
        // Remove surrounding quotes
        value = value.replace(/^(['"`])([\s\S]*)\1$/mg, '$2');
        // Expand newlines if double quoted
        if (maybeQuote === '"') {
            value = value.replace(/\\n/g, '\n');
            value = value.replace(/\\r/g, '\r');
        }
        // Add to object
        obj[key] = value;
    }
    return obj;
}
function _parseVault(options) {
    options = options || {};
    const vaultPath = _vaultPath(options);
    options.path = vaultPath; // parse .env.vault
    const result = DotenvModule.configDotenv(options);
    if (!result.parsed) {
        const err = new Error(`MISSING_DATA: Cannot parse ${vaultPath} for an unknown reason`);
        err.code = 'MISSING_DATA';
        throw err;
    }
    // handle scenario for comma separated keys - for use with key rotation
    // example: DOTENV_KEY="dotenv://:key_1234@dotenvx.com/vault/.env.vault?environment=prod,dotenv://:key_7890@dotenvx.com/vault/.env.vault?environment=prod"
    const keys = _dotenvKey(options).split(',');
    const length = keys.length;
    let decrypted;
    for(let i = 0; i < length; i++){
        try {
            // Get full key
            const key = keys[i].trim();
            // Get instructions for decrypt
            const attrs = _instructions(result, key);
            // Decrypt
            decrypted = DotenvModule.decrypt(attrs.ciphertext, attrs.key);
            break;
        } catch (error) {
            // last key
            if (i + 1 >= length) {
                throw error;
            }
        // try next key
        }
    }
    // Parse decrypted .env string
    return DotenvModule.parse(decrypted);
}
function _warn(message) {
    console.error(`[dotenv@${version}][WARN] ${message}`);
}
function _debug(message) {
    console.log(`[dotenv@${version}][DEBUG] ${message}`);
}
function _log(message) {
    console.log(`[dotenv@${version}] ${message}`);
}
function _dotenvKey(options) {
    // prioritize developer directly setting options.DOTENV_KEY
    if (options && options.DOTENV_KEY && options.DOTENV_KEY.length > 0) {
        return options.DOTENV_KEY;
    }
    // secondary infra already contains a DOTENV_KEY environment variable
    if (process.env.DOTENV_KEY && process.env.DOTENV_KEY.length > 0) {
        return process.env.DOTENV_KEY;
    }
    // fallback to empty string
    return '';
}
function _instructions(result, dotenvKey) {
    // Parse DOTENV_KEY. Format is a URI
    let uri;
    try {
        uri = new URL(dotenvKey);
    } catch (error) {
        if (error.code === 'ERR_INVALID_URL') {
            const err = new Error('INVALID_DOTENV_KEY: Wrong format. Must be in valid uri format like dotenv://:key_1234@dotenvx.com/vault/.env.vault?environment=development');
            err.code = 'INVALID_DOTENV_KEY';
            throw err;
        }
        throw error;
    }
    // Get decrypt key
    const key = uri.password;
    if (!key) {
        const err = new Error('INVALID_DOTENV_KEY: Missing key part');
        err.code = 'INVALID_DOTENV_KEY';
        throw err;
    }
    // Get environment
    const environment = uri.searchParams.get('environment');
    if (!environment) {
        const err = new Error('INVALID_DOTENV_KEY: Missing environment part');
        err.code = 'INVALID_DOTENV_KEY';
        throw err;
    }
    // Get ciphertext payload
    const environmentKey = `DOTENV_VAULT_${environment.toUpperCase()}`;
    const ciphertext = result.parsed[environmentKey] // DOTENV_VAULT_PRODUCTION
    ;
    if (!ciphertext) {
        const err = new Error(`NOT_FOUND_DOTENV_ENVIRONMENT: Cannot locate environment ${environmentKey} in your .env.vault file.`);
        err.code = 'NOT_FOUND_DOTENV_ENVIRONMENT';
        throw err;
    }
    return {
        ciphertext,
        key
    };
}
function _vaultPath(options) {
    let possibleVaultPath = null;
    if (options && options.path && options.path.length > 0) {
        if (Array.isArray(options.path)) {
            for (const filepath of options.path){
                if (fs.existsSync(filepath)) {
                    possibleVaultPath = filepath.endsWith('.vault') ? filepath : `${filepath}.vault`;
                }
            }
        } else {
            possibleVaultPath = options.path.endsWith('.vault') ? options.path : `${options.path}.vault`;
        }
    } else {
        possibleVaultPath = path.resolve(process.cwd(), '.env.vault');
    }
    if (fs.existsSync(possibleVaultPath)) {
        return possibleVaultPath;
    }
    return null;
}
function _resolveHome(envPath) {
    return envPath[0] === '~' ? path.join(os.homedir(), envPath.slice(1)) : envPath;
}
function _configVault(options) {
    const debug = parseBoolean(process.env.DOTENV_CONFIG_DEBUG || options && options.debug);
    const quiet = parseBoolean(process.env.DOTENV_CONFIG_QUIET || options && options.quiet);
    if (debug || !quiet) {
        _log('Loading env from encrypted .env.vault');
    }
    const parsed = DotenvModule._parseVault(options);
    let processEnv = process.env;
    if (options && options.processEnv != null) {
        processEnv = options.processEnv;
    }
    DotenvModule.populate(processEnv, parsed, options);
    return {
        parsed
    };
}
function configDotenv(options) {
    const dotenvPath = path.resolve(process.cwd(), '.env');
    let encoding = 'utf8';
    let processEnv = process.env;
    if (options && options.processEnv != null) {
        processEnv = options.processEnv;
    }
    let debug = parseBoolean(processEnv.DOTENV_CONFIG_DEBUG || options && options.debug);
    let quiet = parseBoolean(processEnv.DOTENV_CONFIG_QUIET || options && options.quiet);
    if (options && options.encoding) {
        encoding = options.encoding;
    } else {
        if (debug) {
            _debug('No encoding is specified. UTF-8 is used by default');
        }
    }
    let optionPaths = [
        dotenvPath
    ] // default, look for .env
    ;
    if (options && options.path) {
        if (!Array.isArray(options.path)) {
            optionPaths = [
                _resolveHome(options.path)
            ];
        } else {
            optionPaths = []; // reset default
            for (const filepath of options.path){
                optionPaths.push(_resolveHome(filepath));
            }
        }
    }
    // Build the parsed data in a temporary object (because we need to return it).  Once we have the final
    // parsed data, we will combine it with process.env (or options.processEnv if provided).
    let lastError;
    const parsedAll = {};
    for (const path of optionPaths){
        try {
            // Specifying an encoding returns a string instead of a buffer
            const parsed = DotenvModule.parse(fs.readFileSync(path, {
                encoding
            }));
            DotenvModule.populate(parsedAll, parsed, options);
        } catch (e) {
            if (debug) {
                _debug(`Failed to load ${path} ${e.message}`);
            }
            lastError = e;
        }
    }
    const populated = DotenvModule.populate(processEnv, parsedAll, options);
    // handle user settings DOTENV_CONFIG_ options inside .env file(s)
    debug = parseBoolean(processEnv.DOTENV_CONFIG_DEBUG || debug);
    quiet = parseBoolean(processEnv.DOTENV_CONFIG_QUIET || quiet);
    if (debug || !quiet) {
        const keysCount = Object.keys(populated).length;
        const shortPaths = [];
        for (const filePath of optionPaths){
            try {
                const relative = path.relative(process.cwd(), filePath);
                shortPaths.push(relative);
            } catch (e) {
                if (debug) {
                    _debug(`Failed to load ${filePath} ${e.message}`);
                }
                lastError = e;
            }
        }
        _log(`injecting env (${keysCount}) from ${shortPaths.join(',')} ${dim(`-- tip: ${_getRandomTip()}`)}`);
    }
    if (lastError) {
        return {
            parsed: parsedAll,
            error: lastError
        };
    } else {
        return {
            parsed: parsedAll
        };
    }
}
// Populates process.env from .env file
function config(options) {
    // fallback to original dotenv if DOTENV_KEY is not set
    if (_dotenvKey(options).length === 0) {
        return DotenvModule.configDotenv(options);
    }
    const vaultPath = _vaultPath(options);
    // dotenvKey exists but .env.vault file does not exist
    if (!vaultPath) {
        _warn(`You set DOTENV_KEY but you are missing a .env.vault file at ${vaultPath}. Did you forget to build it?`);
        return DotenvModule.configDotenv(options);
    }
    return DotenvModule._configVault(options);
}
function decrypt(encrypted, keyStr) {
    const key = Buffer.from(keyStr.slice(-64), 'hex');
    let ciphertext = Buffer.from(encrypted, 'base64');
    const nonce = ciphertext.subarray(0, 12);
    const authTag = ciphertext.subarray(-16);
    ciphertext = ciphertext.subarray(12, -16);
    try {
        const aesgcm = crypto.createDecipheriv('aes-256-gcm', key, nonce);
        aesgcm.setAuthTag(authTag);
        return `${aesgcm.update(ciphertext)}${aesgcm.final()}`;
    } catch (error) {
        const isRange = error instanceof RangeError;
        const invalidKeyLength = error.message === 'Invalid key length';
        const decryptionFailed = error.message === 'Unsupported state or unable to authenticate data';
        if (isRange || invalidKeyLength) {
            const err = new Error('INVALID_DOTENV_KEY: It must be 64 characters long (or more)');
            err.code = 'INVALID_DOTENV_KEY';
            throw err;
        } else if (decryptionFailed) {
            const err = new Error('DECRYPTION_FAILED: Please check your DOTENV_KEY');
            err.code = 'DECRYPTION_FAILED';
            throw err;
        } else {
            throw error;
        }
    }
}
// Populate process.env with parsed values
function populate(processEnv, parsed, options = {}) {
    const debug = Boolean(options && options.debug);
    const override = Boolean(options && options.override);
    const populated = {};
    if (typeof parsed !== 'object') {
        const err = new Error('OBJECT_REQUIRED: Please check the processEnv argument being passed to populate');
        err.code = 'OBJECT_REQUIRED';
        throw err;
    }
    // Set process.env
    for (const key of Object.keys(parsed)){
        if (Object.prototype.hasOwnProperty.call(processEnv, key)) {
            if (override === true) {
                processEnv[key] = parsed[key];
                populated[key] = parsed[key];
            }
            if (debug) {
                if (override === true) {
                    _debug(`"${key}" is already defined and WAS overwritten`);
                } else {
                    _debug(`"${key}" is already defined and was NOT overwritten`);
                }
            }
        } else {
            processEnv[key] = parsed[key];
            populated[key] = parsed[key];
        }
    }
    return populated;
}
const DotenvModule = {
    configDotenv,
    _configVault,
    _parseVault,
    config,
    decrypt,
    parse,
    populate
};
module.exports.configDotenv = DotenvModule.configDotenv;
module.exports._configVault = DotenvModule._configVault;
module.exports._parseVault = DotenvModule._parseVault;
module.exports.config = DotenvModule.config;
module.exports.decrypt = DotenvModule.decrypt;
module.exports.parse = DotenvModule.parse;
module.exports.populate = DotenvModule.populate;
module.exports = DotenvModule;
}),
"[project]/node_modules/dotenv/lib/env-options.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

// ../config.js accepts options via environment variables
const options = {};
if (process.env.DOTENV_CONFIG_ENCODING != null) {
    options.encoding = process.env.DOTENV_CONFIG_ENCODING;
}
if (process.env.DOTENV_CONFIG_PATH != null) {
    options.path = process.env.DOTENV_CONFIG_PATH;
}
if (process.env.DOTENV_CONFIG_QUIET != null) {
    options.quiet = process.env.DOTENV_CONFIG_QUIET;
}
if (process.env.DOTENV_CONFIG_DEBUG != null) {
    options.debug = process.env.DOTENV_CONFIG_DEBUG;
}
if (process.env.DOTENV_CONFIG_OVERRIDE != null) {
    options.override = process.env.DOTENV_CONFIG_OVERRIDE;
}
if (process.env.DOTENV_CONFIG_DOTENV_KEY != null) {
    options.DOTENV_KEY = process.env.DOTENV_CONFIG_DOTENV_KEY;
}
module.exports = options;
}),
"[project]/node_modules/dotenv/lib/cli-options.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

const re = /^dotenv_config_(encoding|path|quiet|debug|override|DOTENV_KEY)=(.+)$/;
module.exports = function optionMatcher(args) {
    const options = args.reduce(function(acc, cur) {
        const matches = cur.match(re);
        if (matches) {
            acc[matches[1]] = matches[2];
        }
        return acc;
    }, {});
    if (!('quiet' in options)) {
        options.quiet = 'true';
    }
    return options;
};
}),
"[project]/node_modules/dotenv/config.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

(function() {
    __turbopack_context__.r("[project]/node_modules/dotenv/lib/main.js [app-route] (ecmascript)").config(Object.assign({}, __turbopack_context__.r("[project]/node_modules/dotenv/lib/env-options.js [app-route] (ecmascript)"), __turbopack_context__.r("[project]/node_modules/dotenv/lib/cli-options.js [app-route] (ecmascript)")(process.argv)));
})();
}),
"[project]/node_modules/@prisma/driver-adapter-utils/node_modules/@prisma/debug/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Debug",
    ()=>Debug,
    "clearLogs",
    ()=>clearLogs,
    "default",
    ()=>index_default,
    "getLogs",
    ()=>getLogs
]);
var __defProp = Object.defineProperty;
var __export = (target, all)=>{
    for(var name in all)__defProp(target, name, {
        get: all[name],
        enumerable: true
    });
};
// ../../node_modules/.pnpm/kleur@4.1.5/node_modules/kleur/colors.mjs
var colors_exports = {};
__export(colors_exports, {
    $: ()=>$,
    bgBlack: ()=>bgBlack,
    bgBlue: ()=>bgBlue,
    bgCyan: ()=>bgCyan,
    bgGreen: ()=>bgGreen,
    bgMagenta: ()=>bgMagenta,
    bgRed: ()=>bgRed,
    bgWhite: ()=>bgWhite,
    bgYellow: ()=>bgYellow,
    black: ()=>black,
    blue: ()=>blue,
    bold: ()=>bold,
    cyan: ()=>cyan,
    dim: ()=>dim,
    gray: ()=>gray,
    green: ()=>green,
    grey: ()=>grey,
    hidden: ()=>hidden,
    inverse: ()=>inverse,
    italic: ()=>italic,
    magenta: ()=>magenta,
    red: ()=>red,
    reset: ()=>reset,
    strikethrough: ()=>strikethrough,
    underline: ()=>underline,
    white: ()=>white,
    yellow: ()=>yellow
});
var FORCE_COLOR;
var NODE_DISABLE_COLORS;
var NO_COLOR;
var TERM;
var isTTY = true;
if (typeof process !== "undefined") {
    ({ FORCE_COLOR, NODE_DISABLE_COLORS, NO_COLOR, TERM } = process.env || {});
    isTTY = process.stdout && process.stdout.isTTY;
}
var $ = {
    enabled: !NODE_DISABLE_COLORS && NO_COLOR == null && TERM !== "dumb" && (FORCE_COLOR != null && FORCE_COLOR !== "0" || isTTY)
};
function init(x, y) {
    let rgx = new RegExp(`\\x1b\\[${y}m`, "g");
    let open = `\x1B[${x}m`, close = `\x1B[${y}m`;
    return function(txt) {
        if (!$.enabled || txt == null) return txt;
        return open + (!!~("" + txt).indexOf(close) ? txt.replace(rgx, close + open) : txt) + close;
    };
}
var reset = init(0, 0);
var bold = init(1, 22);
var dim = init(2, 22);
var italic = init(3, 23);
var underline = init(4, 24);
var inverse = init(7, 27);
var hidden = init(8, 28);
var strikethrough = init(9, 29);
var black = init(30, 39);
var red = init(31, 39);
var green = init(32, 39);
var yellow = init(33, 39);
var blue = init(34, 39);
var magenta = init(35, 39);
var cyan = init(36, 39);
var white = init(37, 39);
var gray = init(90, 39);
var grey = init(90, 39);
var bgBlack = init(40, 49);
var bgRed = init(41, 49);
var bgGreen = init(42, 49);
var bgYellow = init(43, 49);
var bgBlue = init(44, 49);
var bgMagenta = init(45, 49);
var bgCyan = init(46, 49);
var bgWhite = init(47, 49);
// src/index.ts
var MAX_ARGS_HISTORY = 100;
var COLORS = [
    "green",
    "yellow",
    "blue",
    "magenta",
    "cyan",
    "red"
];
var argsHistory = [];
var lastTimestamp = Date.now();
var lastColor = 0;
var processEnv = typeof process !== "undefined" ? process.env : {};
globalThis.DEBUG ??= processEnv.DEBUG ?? "";
globalThis.DEBUG_COLORS ??= processEnv.DEBUG_COLORS ? processEnv.DEBUG_COLORS === "true" : true;
var topProps = {
    enable (namespace) {
        if (typeof namespace === "string") {
            globalThis.DEBUG = namespace;
        }
    },
    disable () {
        const prev = globalThis.DEBUG;
        globalThis.DEBUG = "";
        return prev;
    },
    // this is the core logic to check if logging should happen or not
    enabled (namespace) {
        const listenedNamespaces = globalThis.DEBUG.split(",").map((s)=>{
            return s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
        });
        const isListened = listenedNamespaces.some((listenedNamespace)=>{
            if (listenedNamespace === "" || listenedNamespace[0] === "-") return false;
            return namespace.match(RegExp(listenedNamespace.split("*").join(".*") + "$"));
        });
        const isExcluded = listenedNamespaces.some((listenedNamespace)=>{
            if (listenedNamespace === "" || listenedNamespace[0] !== "-") return false;
            return namespace.match(RegExp(listenedNamespace.slice(1).split("*").join(".*") + "$"));
        });
        return isListened && !isExcluded;
    },
    log: (...args)=>{
        const [namespace, format, ...rest] = args;
        const logWithFormatting = console.warn ?? console.log;
        logWithFormatting(`${namespace} ${format}`, ...rest);
    },
    formatters: {}
};
function debugCreate(namespace) {
    const instanceProps = {
        color: COLORS[lastColor++ % COLORS.length],
        enabled: topProps.enabled(namespace),
        namespace,
        log: topProps.log,
        extend: ()=>{}
    };
    const debugCall = (...args)=>{
        const { enabled, namespace: namespace2, color, log } = instanceProps;
        if (args.length !== 0) {
            argsHistory.push([
                namespace2,
                ...args
            ]);
        }
        if (argsHistory.length > MAX_ARGS_HISTORY) {
            argsHistory.shift();
        }
        if (topProps.enabled(namespace2) || enabled) {
            const stringArgs = args.map((arg)=>{
                if (typeof arg === "string") {
                    return arg;
                }
                return safeStringify(arg);
            });
            const ms = `+${Date.now() - lastTimestamp}ms`;
            lastTimestamp = Date.now();
            if (globalThis.DEBUG_COLORS) {
                log(colors_exports[color](bold(namespace2)), ...stringArgs, colors_exports[color](ms));
            } else {
                log(namespace2, ...stringArgs, ms);
            }
        }
    };
    return new Proxy(debugCall, {
        get: (_, prop)=>instanceProps[prop],
        set: (_, prop, value)=>instanceProps[prop] = value
    });
}
var Debug = new Proxy(debugCreate, {
    get: (_, prop)=>topProps[prop],
    set: (_, prop, value)=>topProps[prop] = value
});
function safeStringify(value, indent = 2) {
    const cache = /* @__PURE__ */ new Set();
    return JSON.stringify(value, (key, value2)=>{
        if (typeof value2 === "object" && value2 !== null) {
            if (cache.has(value2)) {
                return `[Circular *]`;
            }
            cache.add(value2);
        } else if (typeof value2 === "bigint") {
            return value2.toString();
        }
        return value2;
    }, indent);
}
function getLogs(numChars = 7500) {
    const logs = argsHistory.map(([namespace, ...args])=>{
        return `${namespace} ${args.map((arg)=>{
            if (typeof arg === "string") {
                return arg;
            } else {
                return JSON.stringify(arg);
            }
        }).join(" ")}`;
    }).join("\n");
    if (logs.length < numChars) {
        return logs;
    }
    return logs.slice(-numChars);
}
function clearLogs() {
    argsHistory.length = 0;
}
var index_default = Debug;
;
}),
"[project]/node_modules/@prisma/driver-adapter-utils/dist/index.mjs [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ColumnTypeEnum",
    ()=>ColumnTypeEnum,
    "DriverAdapterError",
    ()=>DriverAdapterError,
    "bindAdapter",
    ()=>bindAdapter,
    "bindMigrationAwareSqlAdapterFactory",
    ()=>bindMigrationAwareSqlAdapterFactory,
    "bindSqlAdapterFactory",
    ()=>bindSqlAdapterFactory,
    "err",
    ()=>err,
    "isDriverAdapterError",
    ()=>isDriverAdapterError,
    "mockAdapter",
    ()=>mockAdapter,
    "mockAdapterErrors",
    ()=>mockAdapterErrors,
    "mockAdapterFactory",
    ()=>mockAdapterFactory,
    "mockMigrationAwareAdapterFactory",
    ()=>mockMigrationAwareAdapterFactory,
    "ok",
    ()=>ok
]);
// src/debug.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$node_modules$2f40$prisma$2f$debug$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/driver-adapter-utils/node_modules/@prisma/debug/dist/index.mjs [app-route] (ecmascript)");
;
// src/error.ts
var DriverAdapterError = class extends Error {
    name = "DriverAdapterError";
    cause;
    constructor(payload){
        super(typeof payload["message"] === "string" ? payload["message"] : payload.kind);
        this.cause = payload;
    }
};
function isDriverAdapterError(error) {
    return error["name"] === "DriverAdapterError" && typeof error["cause"] === "object";
}
// src/result.ts
function ok(value) {
    return {
        ok: true,
        value,
        map (fn) {
            return ok(fn(value));
        },
        flatMap (fn) {
            return fn(value);
        }
    };
}
function err(error) {
    return {
        ok: false,
        error,
        map () {
            return err(error);
        },
        flatMap () {
            return err(error);
        }
    };
}
// src/binder.ts
var debug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$node_modules$2f40$prisma$2f$debug$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Debug"])("driver-adapter-utils");
var ErrorRegistryInternal = class {
    registeredErrors = [];
    consumeError(id) {
        return this.registeredErrors[id];
    }
    registerNewError(error) {
        let i = 0;
        while(this.registeredErrors[i] !== void 0){
            i++;
        }
        this.registeredErrors[i] = {
            error
        };
        return i;
    }
};
function copySymbolsFromSource(source, target) {
    const symbols = Object.getOwnPropertySymbols(source);
    const symbolObject = Object.fromEntries(symbols.map((symbol)=>[
            symbol,
            true
        ]));
    Object.assign(target, symbolObject);
}
var bindMigrationAwareSqlAdapterFactory = (adapterFactory)=>{
    const errorRegistry = new ErrorRegistryInternal();
    const boundFactory = {
        adapterName: adapterFactory.adapterName,
        provider: adapterFactory.provider,
        errorRegistry,
        connect: async (...args)=>{
            const ctx = await wrapAsync(errorRegistry, adapterFactory.connect.bind(adapterFactory))(...args);
            return ctx.map((ctx2)=>bindAdapter(ctx2, errorRegistry));
        },
        connectToShadowDb: async (...args)=>{
            const ctx = await wrapAsync(errorRegistry, adapterFactory.connectToShadowDb.bind(adapterFactory))(...args);
            return ctx.map((ctx2)=>bindAdapter(ctx2, errorRegistry));
        }
    };
    copySymbolsFromSource(adapterFactory, boundFactory);
    return boundFactory;
};
var bindSqlAdapterFactory = (adapterFactory)=>{
    const errorRegistry = new ErrorRegistryInternal();
    const boundFactory = {
        adapterName: adapterFactory.adapterName,
        provider: adapterFactory.provider,
        errorRegistry,
        connect: async (...args)=>{
            const ctx = await wrapAsync(errorRegistry, adapterFactory.connect.bind(adapterFactory))(...args);
            return ctx.map((ctx2)=>bindAdapter(ctx2, errorRegistry));
        }
    };
    copySymbolsFromSource(adapterFactory, boundFactory);
    return boundFactory;
};
var bindAdapter = (adapter, errorRegistry = new ErrorRegistryInternal())=>{
    const boundAdapter = {
        adapterName: adapter.adapterName,
        errorRegistry,
        queryRaw: wrapAsync(errorRegistry, adapter.queryRaw.bind(adapter)),
        executeRaw: wrapAsync(errorRegistry, adapter.executeRaw.bind(adapter)),
        executeScript: wrapAsync(errorRegistry, adapter.executeScript.bind(adapter)),
        dispose: wrapAsync(errorRegistry, adapter.dispose.bind(adapter)),
        provider: adapter.provider,
        startTransaction: async (...args)=>{
            const ctx = await wrapAsync(errorRegistry, adapter.startTransaction.bind(adapter))(...args);
            return ctx.map((ctx2)=>bindTransaction(errorRegistry, ctx2));
        }
    };
    if (adapter.getConnectionInfo) {
        boundAdapter.getConnectionInfo = wrapSync(errorRegistry, adapter.getConnectionInfo.bind(adapter));
    }
    return boundAdapter;
};
var bindTransaction = (errorRegistry, transaction)=>{
    return {
        adapterName: transaction.adapterName,
        provider: transaction.provider,
        options: transaction.options,
        queryRaw: wrapAsync(errorRegistry, transaction.queryRaw.bind(transaction)),
        executeRaw: wrapAsync(errorRegistry, transaction.executeRaw.bind(transaction)),
        commit: wrapAsync(errorRegistry, transaction.commit.bind(transaction)),
        rollback: wrapAsync(errorRegistry, transaction.rollback.bind(transaction))
    };
};
function wrapAsync(registry, fn) {
    return async (...args)=>{
        try {
            return ok(await fn(...args));
        } catch (error) {
            debug("[error@wrapAsync]", error);
            if (isDriverAdapterError(error)) {
                return err(error.cause);
            }
            const id = registry.registerNewError(error);
            return err({
                kind: "GenericJs",
                id
            });
        }
    };
}
function wrapSync(registry, fn) {
    return (...args)=>{
        try {
            return ok(fn(...args));
        } catch (error) {
            debug("[error@wrapSync]", error);
            if (isDriverAdapterError(error)) {
                return err(error.cause);
            }
            const id = registry.registerNewError(error);
            return err({
                kind: "GenericJs",
                id
            });
        }
    };
}
// src/const.ts
var ColumnTypeEnum = {
    // Scalars
    Int32: 0,
    Int64: 1,
    Float: 2,
    Double: 3,
    Numeric: 4,
    Boolean: 5,
    Character: 6,
    Text: 7,
    Date: 8,
    Time: 9,
    DateTime: 10,
    Json: 11,
    Enum: 12,
    Bytes: 13,
    Set: 14,
    Uuid: 15,
    // Arrays
    Int32Array: 64,
    Int64Array: 65,
    FloatArray: 66,
    DoubleArray: 67,
    NumericArray: 68,
    BooleanArray: 69,
    CharacterArray: 70,
    TextArray: 71,
    DateArray: 72,
    TimeArray: 73,
    DateTimeArray: 74,
    JsonArray: 75,
    EnumArray: 76,
    BytesArray: 77,
    UuidArray: 78,
    // Custom
    UnknownNumber: 128
};
// src/mock.ts
var mockAdapterErrors = {
    queryRaw: new Error("Not implemented: queryRaw"),
    executeRaw: new Error("Not implemented: executeRaw"),
    startTransaction: new Error("Not implemented: startTransaction"),
    executeScript: new Error("Not implemented: executeScript"),
    dispose: new Error("Not implemented: dispose")
};
function mockAdapter(provider) {
    return {
        provider,
        adapterName: "@prisma/adapter-mock",
        queryRaw: ()=>Promise.reject(mockAdapterErrors.queryRaw),
        executeRaw: ()=>Promise.reject(mockAdapterErrors.executeRaw),
        startTransaction: ()=>Promise.reject(mockAdapterErrors.startTransaction),
        executeScript: ()=>Promise.reject(mockAdapterErrors.executeScript),
        dispose: ()=>Promise.reject(mockAdapterErrors.dispose),
        [Symbol.for("adapter.mockAdapter")]: true
    };
}
function mockAdapterFactory(provider) {
    return {
        provider,
        adapterName: "@prisma/adapter-mock",
        connect: ()=>Promise.resolve(mockAdapter(provider)),
        [Symbol.for("adapter.mockAdapterFactory")]: true
    };
}
function mockMigrationAwareAdapterFactory(provider) {
    return {
        provider,
        adapterName: "@prisma/adapter-mock",
        connect: ()=>Promise.resolve(mockAdapter(provider)),
        connectToShadowDb: ()=>Promise.resolve(mockAdapter(provider)),
        [Symbol.for("adapter.mockMigrationAwareAdapterFactory")]: true
    };
}
;
}),
"[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("pg-587764f78a6c7a9c");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/node_modules/postgres-array/index.js [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

const BACKSLASH = '\\';
const DQUOT = '"';
const LBRACE = '{';
const RBRACE = '}';
const LBRACKET = '[';
const EQUALS = '=';
const COMMA = ',';
/** When the raw value is this, it means a literal `null` */ const NULL_STRING = 'NULL';
/**
 * Parses an array according to
 * https://www.postgresql.org/docs/17/arrays.html#ARRAYS-IO
 *
 * Trusts the data (mostly), so only hook up to trusted Postgres servers.
 */ function makeParseArrayWithTransform(transform) {
    const haveTransform = transform != null;
    return function parseArray(str) {
        const rbraceIndex = str.length - 1;
        if (rbraceIndex === 1) {
            return [];
        }
        if (str[rbraceIndex] !== RBRACE) {
            throw new Error('Invalid array text - must end with }');
        }
        // If starts with `[`, it is specifying the index boundas. Skip past first `=`.
        let position = 0;
        if (str[position] === LBRACKET) {
            position = str.indexOf(EQUALS) + 1;
        }
        if (str[position++] !== LBRACE) {
            throw new Error('Invalid array text - must start with {');
        }
        const output = [];
        let current = output;
        const stack = [];
        let currentStringStart = position;
        let currentString = '';
        let expectValue = true;
        for(; position < rbraceIndex; ++position){
            let char = str[position];
            // > The array output routine will put double quotes around element values if
            // > they are empty strings, contain curly braces, delimiter characters, double
            // > quotes, backslashes, or white space, or match the word NULL. Double quotes
            // > and backslashes embedded in element values will be backslash-escaped.
            if (char === DQUOT) {
                // It's escaped
                currentStringStart = ++position;
                let dquot = str.indexOf(DQUOT, currentStringStart);
                let backSlash = str.indexOf(BACKSLASH, currentStringStart);
                while(backSlash !== -1 && backSlash < dquot){
                    position = backSlash;
                    const part = str.slice(currentStringStart, position);
                    currentString += part;
                    currentStringStart = ++position;
                    if (dquot === position++) {
                        // This was an escaped doublequote; find the next one!
                        dquot = str.indexOf(DQUOT, position);
                    }
                    // Either way, find the next backslash
                    backSlash = str.indexOf(BACKSLASH, position);
                }
                position = dquot;
                const part = str.slice(currentStringStart, position);
                currentString += part;
                current.push(haveTransform ? transform(currentString) : currentString);
                currentString = '';
                expectValue = false;
            } else if (char === LBRACE) {
                const newArray = [];
                current.push(newArray);
                stack.push(current);
                current = newArray;
                currentStringStart = position + 1;
                expectValue = true;
            } else if (char === COMMA) {
                expectValue = true;
            } else if (char === RBRACE) {
                expectValue = false;
                const arr = stack.pop();
                if (arr === undefined) {
                    throw new Error("Invalid array text - too many '}'");
                }
                current = arr;
            } else if (expectValue) {
                currentStringStart = position;
                while((char = str[position]) !== COMMA && char !== RBRACE && position < rbraceIndex){
                    ++position;
                }
                const part = str.slice(currentStringStart, position--);
                current.push(part === NULL_STRING ? null : haveTransform ? transform(part) : part);
                expectValue = false;
            } else {
                throw new Error('Was expecting delimeter');
            }
        }
        return output;
    };
}
const parseArray = makeParseArrayWithTransform();
exports.parse = (source, transform)=>transform != null ? makeParseArrayWithTransform(transform)(source) : parseArray(source);
}),
"[project]/node_modules/@prisma/adapter-pg/dist/index.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "PrismaPg",
    ()=>PrismaPgAdapterFactory
]);
// src/pg.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$node_modules$2f40$prisma$2f$debug$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/driver-adapter-utils/node_modules/@prisma/debug/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@prisma/driver-adapter-utils/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postgres$2d$array$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/postgres-array/index.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
// package.json
var name = "@prisma/adapter-pg";
// src/constants.ts
var FIRST_NORMAL_OBJECT_ID = 16384;
;
;
;
var { types } = __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"];
var { builtins: ScalarColumnType, getTypeParser } = types;
var AdditionalScalarColumnType = {
    NAME: 19
};
var ArrayColumnType = {
    BIT_ARRAY: 1561,
    BOOL_ARRAY: 1e3,
    BYTEA_ARRAY: 1001,
    BPCHAR_ARRAY: 1014,
    CHAR_ARRAY: 1002,
    CIDR_ARRAY: 651,
    DATE_ARRAY: 1182,
    FLOAT4_ARRAY: 1021,
    FLOAT8_ARRAY: 1022,
    INET_ARRAY: 1041,
    INT2_ARRAY: 1005,
    INT4_ARRAY: 1007,
    INT8_ARRAY: 1016,
    JSONB_ARRAY: 3807,
    JSON_ARRAY: 199,
    MONEY_ARRAY: 791,
    NUMERIC_ARRAY: 1231,
    OID_ARRAY: 1028,
    TEXT_ARRAY: 1009,
    TIMESTAMP_ARRAY: 1115,
    TIMESTAMPTZ_ARRAY: 1185,
    TIME_ARRAY: 1183,
    UUID_ARRAY: 2951,
    VARBIT_ARRAY: 1563,
    VARCHAR_ARRAY: 1015,
    XML_ARRAY: 143
};
var UnsupportedNativeDataType = class _UnsupportedNativeDataType extends Error {
    // map of type codes to type names
    static typeNames = {
        16: "bool",
        17: "bytea",
        18: "char",
        19: "name",
        20: "int8",
        21: "int2",
        22: "int2vector",
        23: "int4",
        24: "regproc",
        25: "text",
        26: "oid",
        27: "tid",
        28: "xid",
        29: "cid",
        30: "oidvector",
        32: "pg_ddl_command",
        71: "pg_type",
        75: "pg_attribute",
        81: "pg_proc",
        83: "pg_class",
        114: "json",
        142: "xml",
        194: "pg_node_tree",
        269: "table_am_handler",
        325: "index_am_handler",
        600: "point",
        601: "lseg",
        602: "path",
        603: "box",
        604: "polygon",
        628: "line",
        650: "cidr",
        700: "float4",
        701: "float8",
        705: "unknown",
        718: "circle",
        774: "macaddr8",
        790: "money",
        829: "macaddr",
        869: "inet",
        1033: "aclitem",
        1042: "bpchar",
        1043: "varchar",
        1082: "date",
        1083: "time",
        1114: "timestamp",
        1184: "timestamptz",
        1186: "interval",
        1266: "timetz",
        1560: "bit",
        1562: "varbit",
        1700: "numeric",
        1790: "refcursor",
        2202: "regprocedure",
        2203: "regoper",
        2204: "regoperator",
        2205: "regclass",
        2206: "regtype",
        2249: "record",
        2275: "cstring",
        2276: "any",
        2277: "anyarray",
        2278: "void",
        2279: "trigger",
        2280: "language_handler",
        2281: "internal",
        2283: "anyelement",
        2287: "_record",
        2776: "anynonarray",
        2950: "uuid",
        2970: "txid_snapshot",
        3115: "fdw_handler",
        3220: "pg_lsn",
        3310: "tsm_handler",
        3361: "pg_ndistinct",
        3402: "pg_dependencies",
        3500: "anyenum",
        3614: "tsvector",
        3615: "tsquery",
        3642: "gtsvector",
        3734: "regconfig",
        3769: "regdictionary",
        3802: "jsonb",
        3831: "anyrange",
        3838: "event_trigger",
        3904: "int4range",
        3906: "numrange",
        3908: "tsrange",
        3910: "tstzrange",
        3912: "daterange",
        3926: "int8range",
        4072: "jsonpath",
        4089: "regnamespace",
        4096: "regrole",
        4191: "regcollation",
        4451: "int4multirange",
        4532: "nummultirange",
        4533: "tsmultirange",
        4534: "tstzmultirange",
        4535: "datemultirange",
        4536: "int8multirange",
        4537: "anymultirange",
        4538: "anycompatiblemultirange",
        4600: "pg_brin_bloom_summary",
        4601: "pg_brin_minmax_multi_summary",
        5017: "pg_mcv_list",
        5038: "pg_snapshot",
        5069: "xid8",
        5077: "anycompatible",
        5078: "anycompatiblearray",
        5079: "anycompatiblenonarray",
        5080: "anycompatiblerange"
    };
    type;
    constructor(code){
        super();
        this.type = _UnsupportedNativeDataType.typeNames[code] || "Unknown";
        this.message = `Unsupported column type ${this.type}`;
    }
};
function fieldToColumnType(fieldTypeId) {
    switch(fieldTypeId){
        case ScalarColumnType.INT2:
        case ScalarColumnType.INT4:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Int32;
        case ScalarColumnType.INT8:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Int64;
        case ScalarColumnType.FLOAT4:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Float;
        case ScalarColumnType.FLOAT8:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Double;
        case ScalarColumnType.BOOL:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Boolean;
        case ScalarColumnType.DATE:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Date;
        case ScalarColumnType.TIME:
        case ScalarColumnType.TIMETZ:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Time;
        case ScalarColumnType.TIMESTAMP:
        case ScalarColumnType.TIMESTAMPTZ:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].DateTime;
        case ScalarColumnType.NUMERIC:
        case ScalarColumnType.MONEY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Numeric;
        case ScalarColumnType.JSON:
        case ScalarColumnType.JSONB:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Json;
        case ScalarColumnType.UUID:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Uuid;
        case ScalarColumnType.OID:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Int64;
        case ScalarColumnType.BPCHAR:
        case ScalarColumnType.TEXT:
        case ScalarColumnType.VARCHAR:
        case ScalarColumnType.BIT:
        case ScalarColumnType.VARBIT:
        case ScalarColumnType.INET:
        case ScalarColumnType.CIDR:
        case ScalarColumnType.XML:
        case AdditionalScalarColumnType.NAME:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Text;
        case ScalarColumnType.BYTEA:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Bytes;
        case ArrayColumnType.INT2_ARRAY:
        case ArrayColumnType.INT4_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Int32Array;
        case ArrayColumnType.FLOAT4_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].FloatArray;
        case ArrayColumnType.FLOAT8_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].DoubleArray;
        case ArrayColumnType.NUMERIC_ARRAY:
        case ArrayColumnType.MONEY_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].NumericArray;
        case ArrayColumnType.BOOL_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].BooleanArray;
        case ArrayColumnType.CHAR_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].CharacterArray;
        case ArrayColumnType.BPCHAR_ARRAY:
        case ArrayColumnType.TEXT_ARRAY:
        case ArrayColumnType.VARCHAR_ARRAY:
        case ArrayColumnType.VARBIT_ARRAY:
        case ArrayColumnType.BIT_ARRAY:
        case ArrayColumnType.INET_ARRAY:
        case ArrayColumnType.CIDR_ARRAY:
        case ArrayColumnType.XML_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].TextArray;
        case ArrayColumnType.DATE_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].DateArray;
        case ArrayColumnType.TIME_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].TimeArray;
        case ArrayColumnType.TIMESTAMP_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].DateTimeArray;
        case ArrayColumnType.TIMESTAMPTZ_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].DateTimeArray;
        case ArrayColumnType.JSON_ARRAY:
        case ArrayColumnType.JSONB_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].JsonArray;
        case ArrayColumnType.BYTEA_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].BytesArray;
        case ArrayColumnType.UUID_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].UuidArray;
        case ArrayColumnType.INT8_ARRAY:
        case ArrayColumnType.OID_ARRAY:
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Int64Array;
        default:
            if (fieldTypeId >= FIRST_NORMAL_OBJECT_ID) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ColumnTypeEnum"].Text;
            }
            throw new UnsupportedNativeDataType(fieldTypeId);
    }
}
function normalize_array(element_normalizer) {
    return (str)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postgres$2d$array$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parse"])(str, element_normalizer);
}
function normalize_numeric(numeric) {
    return numeric;
}
function normalize_date(date) {
    return date;
}
function normalize_timestamp(time) {
    return `${time.replace(" ", "T")}+00:00`;
}
function normalize_timestamptz(time) {
    return time.replace(" ", "T").replace(/[+-]\d{2}(:\d{2})?$/, "+00:00");
}
function normalize_time(time) {
    return time;
}
function normalize_timez(time) {
    return time.replace(/[+-]\d{2}(:\d{2})?$/, "");
}
function normalize_money(money) {
    return money.slice(1);
}
function normalize_xml(xml) {
    return xml;
}
function toJson(json) {
    return json;
}
var parsePgBytes = getTypeParser(ScalarColumnType.BYTEA);
var normalizeByteaArray = getTypeParser(ArrayColumnType.BYTEA_ARRAY);
function convertBytes(serializedBytes) {
    return parsePgBytes(serializedBytes);
}
function normalizeBit(bit) {
    return bit;
}
var customParsers = {
    [ScalarColumnType.NUMERIC]: normalize_numeric,
    [ArrayColumnType.NUMERIC_ARRAY]: normalize_array(normalize_numeric),
    [ScalarColumnType.TIME]: normalize_time,
    [ArrayColumnType.TIME_ARRAY]: normalize_array(normalize_time),
    [ScalarColumnType.TIMETZ]: normalize_timez,
    [ScalarColumnType.DATE]: normalize_date,
    [ArrayColumnType.DATE_ARRAY]: normalize_array(normalize_date),
    [ScalarColumnType.TIMESTAMP]: normalize_timestamp,
    [ArrayColumnType.TIMESTAMP_ARRAY]: normalize_array(normalize_timestamp),
    [ScalarColumnType.TIMESTAMPTZ]: normalize_timestamptz,
    [ArrayColumnType.TIMESTAMPTZ_ARRAY]: normalize_array(normalize_timestamptz),
    [ScalarColumnType.MONEY]: normalize_money,
    [ArrayColumnType.MONEY_ARRAY]: normalize_array(normalize_money),
    [ScalarColumnType.JSON]: toJson,
    [ArrayColumnType.JSON_ARRAY]: normalize_array(toJson),
    [ScalarColumnType.JSONB]: toJson,
    [ArrayColumnType.JSONB_ARRAY]: normalize_array(toJson),
    [ScalarColumnType.BYTEA]: convertBytes,
    [ArrayColumnType.BYTEA_ARRAY]: normalizeByteaArray,
    [ArrayColumnType.BIT_ARRAY]: normalize_array(normalizeBit),
    [ArrayColumnType.VARBIT_ARRAY]: normalize_array(normalizeBit),
    [ArrayColumnType.XML_ARRAY]: normalize_array(normalize_xml)
};
function mapArg(arg, argType) {
    if (arg === null) {
        return null;
    }
    if (Array.isArray(arg) && argType.arity === "list") {
        return arg.map((value)=>mapArg(value, argType));
    }
    if (typeof arg === "string" && argType.scalarType === "datetime") {
        arg = new Date(arg);
    }
    if (arg instanceof Date) {
        switch(argType.dbType){
            case "TIME":
            case "TIMETZ":
                return formatTime(arg);
            case "DATE":
                return formatDate(arg);
            default:
                return formatDateTime(arg);
        }
    }
    if (typeof arg === "string" && argType.scalarType === "bytes") {
        return Buffer.from(arg, "base64");
    }
    if (ArrayBuffer.isView(arg)) {
        return new Uint8Array(arg.buffer, arg.byteOffset, arg.byteLength);
    }
    return arg;
}
function formatDateTime(date) {
    const pad = (n, z = 2)=>String(n).padStart(z, "0");
    const ms = date.getUTCMilliseconds();
    return pad(date.getUTCFullYear(), 4) + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate()) + " " + pad(date.getUTCHours()) + ":" + pad(date.getUTCMinutes()) + ":" + pad(date.getUTCSeconds()) + (ms ? "." + String(ms).padStart(3, "0") : "");
}
function formatDate(date) {
    const pad = (n, z = 2)=>String(n).padStart(z, "0");
    return pad(date.getUTCFullYear(), 4) + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate());
}
function formatTime(date) {
    const pad = (n, z = 2)=>String(n).padStart(z, "0");
    const ms = date.getUTCMilliseconds();
    return pad(date.getUTCHours()) + ":" + pad(date.getUTCMinutes()) + ":" + pad(date.getUTCSeconds()) + (ms ? "." + String(ms).padStart(3, "0") : "");
}
// src/errors.ts
var TLS_ERRORS = /* @__PURE__ */ new Set([
    "UNABLE_TO_GET_ISSUER_CERT",
    "UNABLE_TO_GET_CRL",
    "UNABLE_TO_DECRYPT_CERT_SIGNATURE",
    "UNABLE_TO_DECRYPT_CRL_SIGNATURE",
    "UNABLE_TO_DECODE_ISSUER_PUBLIC_KEY",
    "CERT_SIGNATURE_FAILURE",
    "CRL_SIGNATURE_FAILURE",
    "CERT_NOT_YET_VALID",
    "CERT_HAS_EXPIRED",
    "CRL_NOT_YET_VALID",
    "CRL_HAS_EXPIRED",
    "ERROR_IN_CERT_NOT_BEFORE_FIELD",
    "ERROR_IN_CERT_NOT_AFTER_FIELD",
    "ERROR_IN_CRL_LAST_UPDATE_FIELD",
    "ERROR_IN_CRL_NEXT_UPDATE_FIELD",
    "DEPTH_ZERO_SELF_SIGNED_CERT",
    "SELF_SIGNED_CERT_IN_CHAIN",
    "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
    "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
    "CERT_CHAIN_TOO_LONG",
    "CERT_REVOKED",
    "INVALID_CA",
    "INVALID_PURPOSE",
    "CERT_UNTRUSTED",
    "CERT_REJECTED",
    "HOSTNAME_MISMATCH",
    "ERR_TLS_CERT_ALTNAME_FORMAT",
    "ERR_TLS_CERT_ALTNAME_INVALID"
]);
var SOCKET_ERRORS = /* @__PURE__ */ new Set([
    "ENOTFOUND",
    "ECONNREFUSED",
    "ECONNRESET",
    "ETIMEDOUT"
]);
function convertDriverError(error) {
    if (isSocketError(error)) {
        return mapSocketError(error);
    }
    if (isTlsError(error)) {
        return {
            kind: "TlsConnectionError",
            reason: error.message
        };
    }
    if (isDriverError(error)) {
        return {
            originalCode: error.code,
            originalMessage: error.message,
            ...mapDriverError(error)
        };
    }
    throw error;
}
function mapDriverError(error) {
    switch(error.code){
        case "22001":
            return {
                kind: "LengthMismatch",
                column: error.column
            };
        case "22003":
            return {
                kind: "ValueOutOfRange",
                cause: error.message
            };
        case "22P02":
            return {
                kind: "InvalidInputValue",
                message: error.message
            };
        case "23505":
            {
                const fields = error.detail?.match(/Key \(([^)]+)\)/)?.at(1)?.split(", ");
                return {
                    kind: "UniqueConstraintViolation",
                    constraint: fields !== void 0 ? {
                        fields
                    } : void 0
                };
            }
        case "23502":
            {
                const fields = error.detail?.match(/Key \(([^)]+)\)/)?.at(1)?.split(", ");
                return {
                    kind: "NullConstraintViolation",
                    constraint: fields !== void 0 ? {
                        fields
                    } : void 0
                };
            }
        case "23503":
            {
                let constraint;
                if (error.column) {
                    constraint = {
                        fields: [
                            error.column
                        ]
                    };
                } else if (error.constraint) {
                    constraint = {
                        index: error.constraint
                    };
                }
                return {
                    kind: "ForeignKeyConstraintViolation",
                    constraint
                };
            }
        case "3D000":
            return {
                kind: "DatabaseDoesNotExist",
                db: error.message.split(" ").at(1)?.split('"').at(1)
            };
        case "28000":
            return {
                kind: "DatabaseAccessDenied",
                db: error.message.split(",").find((s)=>s.startsWith(" database"))?.split('"').at(1)
            };
        case "28P01":
            return {
                kind: "AuthenticationFailed",
                user: error.message.split(" ").pop()?.split('"').at(1)
            };
        case "40001":
            return {
                kind: "TransactionWriteConflict"
            };
        case "42P01":
            return {
                kind: "TableDoesNotExist",
                table: error.message.split(" ").at(1)?.split('"').at(1)
            };
        case "42703":
            return {
                kind: "ColumnNotFound",
                column: error.message.split(" ").at(1)?.split('"').at(1)
            };
        case "42P04":
            return {
                kind: "DatabaseAlreadyExists",
                db: error.message.split(" ").at(1)?.split('"').at(1)
            };
        case "53300":
            return {
                kind: "TooManyConnections",
                cause: error.message
            };
        default:
            return {
                kind: "postgres",
                code: error.code ?? "N/A",
                severity: error.severity ?? "N/A",
                message: error.message,
                detail: error.detail,
                column: error.column,
                hint: error.hint
            };
    }
}
function isDriverError(error) {
    return typeof error.code === "string" && typeof error.message === "string" && typeof error.severity === "string" && (typeof error.detail === "string" || error.detail === void 0) && (typeof error.column === "string" || error.column === void 0) && (typeof error.hint === "string" || error.hint === void 0);
}
function mapSocketError(error) {
    switch(error.code){
        case "ENOTFOUND":
        case "ECONNREFUSED":
            return {
                kind: "DatabaseNotReachable",
                host: error.address ?? error.hostname,
                port: error.port
            };
        case "ECONNRESET":
            return {
                kind: "ConnectionClosed"
            };
        case "ETIMEDOUT":
            return {
                kind: "SocketTimeout"
            };
    }
}
function isSocketError(error) {
    return typeof error.code === "string" && typeof error.syscall === "string" && typeof error.errno === "number" && SOCKET_ERRORS.has(error.code);
}
function isTlsError(error) {
    if (typeof error.code === "string") {
        return TLS_ERRORS.has(error.code);
    }
    switch(error.message){
        case "The server does not support SSL connections":
        case "There was an error establishing an SSL connection":
            return true;
    }
    return false;
}
// src/pg.ts
var types2 = __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"].types;
var debug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$node_modules$2f40$prisma$2f$debug$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Debug"])("prisma:driver-adapter:pg");
var PgQueryable = class {
    constructor(client, pgOptions){
        this.client = client;
        this.pgOptions = pgOptions;
    }
    provider = "postgres";
    adapterName = name;
    /**
   * Execute a query given as SQL, interpolating the given parameters.
   */ async queryRaw(query) {
        const tag = "[js::query_raw]";
        debug(`${tag} %O`, query);
        const { fields, rows } = await this.performIO(query);
        const columnNames = fields.map((field)=>field.name);
        let columnTypes = [];
        try {
            columnTypes = fields.map((field)=>fieldToColumnType(field.dataTypeID));
        } catch (e) {
            if (e instanceof UnsupportedNativeDataType) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DriverAdapterError"]({
                    kind: "UnsupportedNativeDataType",
                    type: e.type
                });
            }
            throw e;
        }
        const udtParser = this.pgOptions?.userDefinedTypeParser;
        if (udtParser) {
            for(let i = 0; i < fields.length; i++){
                const field = fields[i];
                if (field.dataTypeID >= FIRST_NORMAL_OBJECT_ID && !Object.hasOwn(customParsers, field.dataTypeID)) {
                    for(let j = 0; j < rows.length; j++){
                        rows[j][i] = await udtParser(field.dataTypeID, rows[j][i], this);
                    }
                }
            }
        }
        return {
            columnNames,
            columnTypes,
            rows
        };
    }
    /**
   * Execute a query given as SQL, interpolating the given parameters and
   * returning the number of affected rows.
   * Note: Queryable expects a u64, but napi.rs only supports u32.
   */ async executeRaw(query) {
        const tag = "[js::execute_raw]";
        debug(`${tag} %O`, query);
        return (await this.performIO(query)).rowCount ?? 0;
    }
    /**
   * Run a query against the database, returning the result set.
   * Should the query fail due to a connection error, the connection is
   * marked as unhealthy.
   */ async performIO(query) {
        const { sql, args } = query;
        const values = args.map((arg, i)=>mapArg(arg, query.argTypes[i]));
        try {
            const result = await this.client.query({
                text: sql,
                values,
                rowMode: "array",
                types: {
                    // This is the error expected:
                    // No overload matches this call.
                    // The last overload gave the following error.
                    // Type '(oid: number, format?: any) => (json: string) => unknown' is not assignable to type '{ <T>(oid: number): TypeParser<string, string | T>; <T>(oid: number, format: "text"): TypeParser<string, string | T>; <T>(oid: number, format: "binary"): TypeParser<...>; }'.
                    //   Type '(json: string) => unknown' is not assignable to type 'TypeParser<Buffer, any>'.
                    //     Types of parameters 'json' and 'value' are incompatible.
                    //       Type 'Buffer' is not assignable to type 'string'.ts(2769)
                    //
                    // Because pg-types types expect us to handle both binary and text protocol versions,
                    // where as far we can see, pg will ever pass only text version.
                    //
                    // @ts-expect-error
                    getTypeParser: (oid, format)=>{
                        if (format === "text" && customParsers[oid]) {
                            return customParsers[oid];
                        }
                        return types2.getTypeParser(oid, format);
                    }
                }
            }, values);
            return result;
        } catch (e) {
            this.onError(e);
        }
    }
    onError(error) {
        debug("Error in performIO: %O", error);
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$driver$2d$adapter$2d$utils$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["DriverAdapterError"](convertDriverError(error));
    }
};
var PgTransaction = class extends PgQueryable {
    constructor(client, options, pgOptions, cleanup){
        super(client, pgOptions);
        this.options = options;
        this.pgOptions = pgOptions;
        this.cleanup = cleanup;
    }
    async commit() {
        debug(`[js::commit]`);
        this.cleanup?.();
        this.client.release();
    }
    async rollback() {
        debug(`[js::rollback]`);
        this.cleanup?.();
        this.client.release();
    }
};
var PrismaPgAdapter = class extends PgQueryable {
    constructor(client, pgOptions, release){
        super(client);
        this.pgOptions = pgOptions;
        this.release = release;
    }
    async startTransaction(isolationLevel) {
        const options = {
            usePhantomQuery: false
        };
        const tag = "[js::startTransaction]";
        debug("%s options: %O", tag, options);
        const conn = await this.client.connect().catch((error)=>this.onError(error));
        const onError = (err)=>{
            debug(`Error from pool connection: ${err.message} %O`, err);
            this.pgOptions?.onConnectionError?.(err);
        };
        conn.on("error", onError);
        const cleanup = ()=>{
            conn.removeListener("error", onError);
        };
        try {
            const tx = new PgTransaction(conn, options, this.pgOptions, cleanup);
            await tx.executeRaw({
                sql: "BEGIN",
                args: [],
                argTypes: []
            });
            if (isolationLevel) {
                await tx.executeRaw({
                    sql: `SET TRANSACTION ISOLATION LEVEL ${isolationLevel}`,
                    args: [],
                    argTypes: []
                });
            }
            return tx;
        } catch (error) {
            cleanup();
            conn.release(error);
            this.onError(error);
        }
    }
    async executeScript(script) {
        const statements = script.split(";").map((stmt)=>stmt.trim()).filter((stmt)=>stmt.length > 0);
        for (const stmt of statements){
            try {
                await this.client.query(stmt);
            } catch (error) {
                this.onError(error);
            }
        }
    }
    getConnectionInfo() {
        return {
            schemaName: this.pgOptions?.schema,
            supportsRelationJoins: true
        };
    }
    async dispose() {
        return this.release?.();
    }
    underlyingDriver() {
        return this.client;
    }
};
var PrismaPgAdapterFactory = class {
    constructor(poolOrConfig, options){
        this.options = options;
        if (poolOrConfig instanceof __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"].Pool) {
            this.externalPool = poolOrConfig;
            this.config = poolOrConfig.options;
        } else {
            this.externalPool = null;
            this.config = poolOrConfig;
        }
    }
    provider = "postgres";
    adapterName = name;
    config;
    externalPool;
    async connect() {
        const client = this.externalPool ?? new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"].Pool(this.config);
        const onIdleClientError = (err)=>{
            debug(`Error from idle pool client: ${err.message} %O`, err);
            this.options?.onPoolError?.(err);
        };
        client.on("error", onIdleClientError);
        return new PrismaPgAdapter(client, this.options, async ()=>{
            if (this.externalPool) {
                if (this.options?.disposeExternalPool) {
                    await this.externalPool.end();
                    this.externalPool = null;
                } else {
                    this.externalPool.removeListener("error", onIdleClientError);
                }
            } else {
                await client.end();
            }
        });
    }
    async connectToShadowDb() {
        const conn = await this.connect();
        const database = `prisma_migrate_shadow_db_${globalThis.crypto.randomUUID()}`;
        await conn.executeScript(`CREATE DATABASE "${database}"`);
        const client = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"].Pool({
            ...this.config,
            database
        });
        return new PrismaPgAdapter(client, void 0, async ()=>{
            await conn.executeScript(`DROP DATABASE "${database}"`);
            await client.end();
        });
    }
};
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client-2c3a283f134fdcb6", () => require("@prisma/client-2c3a283f134fdcb6"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__14554f1e._.js.map