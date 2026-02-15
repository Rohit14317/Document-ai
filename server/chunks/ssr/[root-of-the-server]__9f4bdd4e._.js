module.exports = [
"[project]/node_modules/@kinde/jwt-decoder/dist/jwt-decoder.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/utils.es.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/useKindeAuth-DZGdOK3E.es.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "K",
    ()=>r,
    "u",
    ()=>s
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null), s = ()=>{
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(r);
    if (t === null) throw new Error("Oooops! useKindeAuth must be used within a KindeProvider");
    return t;
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/index.es.js [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KindeProvider",
    ()=>Ne,
    "TimeoutActivityType",
    ()=>le
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$useKindeAuth$2d$DZGdOK3E$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/useKindeAuth-DZGdOK3E.es.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/utils.es.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
;
;
;
var N = /* @__PURE__ */ ((i)=>(i.performingLogout = "performing_logout", i))(N || {});
const ce = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MemoryStorage"](), L = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LocalStorage"]();
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setActiveStorage"])(ce);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setInsecureStorage"])(L);
const J = (i)=>i || window.location.origin, Oe = "5.10.1", _e = {
    version: Oe
};
var le = /* @__PURE__ */ ((i)=>(i.preWarning = "preWarning", i.timeout = "timeout", i))(le || {});
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].keyPrefix = "";
const Ce = ()=>{
    window.history.replaceState({}, document.title, window.location.pathname);
}, be = {
    onSuccess: Ce
}, H = ()=>{
    try {
        const i = window.opener;
        return !i || i.closed ? !1 : i.location.origin === window.location.origin;
    } catch  {
        return !1;
    }
}, De = (i, { skipInitial: v = !1 } = {})=>{
    const l = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(!0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const T = ()=>{
            if (v && l.current) {
                l.current = !1;
                return;
            }
            i(window.location);
        }, n = ()=>T();
        window.addEventListener("popstate", n), window.addEventListener("hashchange", n);
        const P = history.pushState, u = history.replaceState;
        return history.pushState === P && (history.pushState = function(...U) {
            P.apply(this, U), T();
        }), history.replaceState === u && (history.replaceState = function(...U) {
            u.apply(this, U), T();
        }), ()=>{
            window.removeEventListener("popstate", n), window.removeEventListener("hashchange", n), history.pushState = P, history.replaceState = u;
        };
    }, [
        i,
        v
    ]);
}, Ne = ({ audience: i, scope: v, clientId: l, children: T, domain: n, useInsecureForRefreshToken: P = !1, redirectUri: u, callbacks: U = {}, logoutUri: O, forceChildrenRender: ue = !1, popupOptions: R = {}, store: f = ce, activityTimeout: h, refreshOnFocus: _ = !1 })=>{
    const r = {
        ...be,
        ...U
    }, [A, V] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(!1), [k, p] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        user: void 0,
        isAuthenticated: !1,
        isLoading: !0
    }), de = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(// eslint-disable-next-line @typescript-eslint/no-unused-vars
    (e)=>{
        A && h && k.isAuthenticated && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateActivityTimestamp"])();
    }, [
        A,
        h,
        k.isAuthenticated
    ]);
    De(de, h ? {} : {
        skipInitial: !0
    }), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        console.log("D", h), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setActiveStorage"])(f);
        const e = ()=>{
            if (!(!h || A)) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].activityTimeoutMinutes = h.timeoutMinutes, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].activityTimeoutPreWarningMinutes = h.preWarningMinutes, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].onActivityTimeout = async (o, t)=>{
                    var s;
                    try {
                        if (o === le.timeout) {
                            const m = t == null ? void 0 : t.accessToken, F = t == null ? void 0 : t.refreshToken, g = async (E, M)=>{
                                if (!E) return;
                                const B = await fetch(`${n}/oauth2/revoke`, {
                                    method: "POST",
                                    body: `token=${encodeURIComponent(E)}&client_id=${encodeURIComponent(l)}&token_type_hint=${M}`,
                                    headers: {
                                        "Content-Type": "application/x-www-form-urlencoded"
                                    }
                                });
                                B.ok || console.warn(`Failed to revoke ${M}:`, B.status);
                            };
                            await Promise.allSettled([
                                g(m, "access_token"),
                                g(F, "refresh_token")
                            ]);
                        }
                    } catch (m) {
                        console.error("Failed to logout:", m);
                    } finally{
                        (s = h.onTimeout) == null || s.call(h, o);
                    }
                };
                try {
                    console.log("updating timestamp"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateActivityTimestamp"])();
                } catch (o) {
                    console.error("Failed to update activity timestamp:", o);
                    return;
                }
                V(!0);
            }
        }, a = ()=>{
            A && (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].activityTimeoutMinutes = void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].activityTimeoutPreWarningMinutes = void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].onActivityTimeout = void 0, V(!1));
        }, c = f.subscribe(async ()=>{
            try {
                const [o, t] = await Promise.all([
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isAuthenticated"])(),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserProfile"])()
                ]);
                o && t ? (e(), p((s)=>({
                        ...s,
                        user: t,
                        isAuthenticated: !0
                    }))) : (a(), p((s)=>({
                        ...s,
                        user: void 0,
                        isAuthenticated: !1
                    })));
            } catch (o) {
                console.error("Store subscription update failed:", o), a(), p((t)=>({
                        ...t,
                        user: void 0,
                        isAuthenticated: !1
                    }));
            }
        });
        return ()=>{
            c(), a();
        };
    }, [
        f,
        h,
        A
    ]), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["frameworkSettings"].framework = "react", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["frameworkSettings"].frameworkVersion = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].version, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["frameworkSettings"].sdkVersion = _e.version, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["storageSettings"].useInsecureForRefreshToken = P;
    const W = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(!1), C = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (e = {})=>{
        var t;
        const a = e.state || {};
        e.state = void 0;
        const c = {
            audience: i,
            clientId: l,
            ...e,
            supportsReauth: !0,
            scope: v == null ? void 0 : v.split(" "),
            state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["base64UrlEncode"])(JSON.stringify({
                kinde: {
                    event: "login"
                },
                ...a
            })),
            redirectURL: J(e.redirectURL || u)
        }, o = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateAuthUrl"])(n, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["IssuerRouteTypes"].login, c);
        try {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navigateToKinde"])({
                url: o.url.toString(),
                popupOptions: R,
                handleResult: b
            });
        } catch (s) {
            (t = r.onError) == null || t.call(r, {
                error: "ERR_POPUP",
                errorDescription: s.message
            }, {}, {});
        }
    }, [
        i,
        l,
        u,
        R,
        r,
        n,
        v
    ]), Z = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (e = {})=>{
        var o, t;
        const a = e.state || {};
        e.state = void 0;
        const c = {
            ...e,
            state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["base64UrlEncode"])(JSON.stringify({
                kinde: {
                    event: "register"
                },
                ...a
            })),
            supportsReauth: !0,
            audience: i,
            clientId: l,
            redirectURL: J((e == null ? void 0 : e.redirectURL) || u),
            prompt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PromptTypes"].create
        };
        try {
            const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generateAuthUrl"])(n, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["IssuerRouteTypes"].register, c);
            try {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navigateToKinde"])({
                    url: s.url.toString(),
                    popupOptions: R,
                    handleResult: b
                });
            } catch (m) {
                (o = r.onError) == null || o.call(r, {
                    error: "ERR_POPUP",
                    errorDescription: m.message
                }, {}, {});
            }
        } catch (s) {
            console.error("Register error:", s), (t = r.onError) == null || t.call(r, {
                error: "ERR_REGISTER",
                errorDescription: String(s)
            }, {}, d);
        }
    }, [
        u,
        R,
        r,
        i,
        l,
        n
    ]), $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (e)=>{
        var a, c;
        try {
            const o = new URLSearchParams();
            e ? e && typeof e == "string" ? o.append("redirect", e) : typeof e == "object" && ((e.redirectUrl || O) && o.append("redirect", e.redirectUrl || O || ""), e.allSessions && o.append("all_sessions", String(e.allSessions))) : o.append("redirect", O || ""), await Promise.all([
                f.removeSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].idToken),
                f.removeSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].accessToken),
                f.removeSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].refreshToken),
                L.removeSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].refreshToken)
            ]), p((t)=>({
                    ...t,
                    user: void 0,
                    isAuthenticated: !1
                })), await L.setSessionItem(N.performingLogout, "true");
            try {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navigateToKinde"])({
                    url: `${n}/logout?${o.toString()}`,
                    popupOptions: R
                });
            } catch (t) {
                (a = r.onError) == null || a.call(r, {
                    error: "ERR_POPUP",
                    errorDescription: t.message
                }, {}, {});
            }
        } catch (o) {
            console.error("Logout error:", o), (c = r.onError) == null || c.call(r, {
                error: "ERR_LOGOUT",
                errorDescription: String(o)
            }, {}, d);
        }
    }, [
        f,
        R,
        r,
        O,
        n
    ]), d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            // Internal Methods
            login: C,
            logout: $,
            register: Z,
            getIdToken: async ()=>{
                var e;
                return await ((e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveStorage"])()) == null ? void 0 : e.getSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].idToken));
            },
            getAccessToken: async ()=>{
                var e;
                return await ((e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveStorage"])()) == null ? void 0 : e.getSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].accessToken));
            },
            /** @deprecated use `getAccessToken` instead */ getToken: async ()=>{
                var e;
                return await ((e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getActiveStorage"])()) == null ? void 0 : e.getSessionItem(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StorageKeys"].accessToken));
            },
            getClaim: async (e, a)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getClaim"])(e, a),
            getClaims: async (...e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getClaims"])(...e),
            /** @deprecated use `getCurrentOrganization` instead */ getOrganization: async ()=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCurrentOrganization"])(),
            getCurrentOrganization: async ()=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getCurrentOrganization"])(),
            getFlag: async (e)=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFlag"])(e),
            getUserProfile: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserProfile"],
            getPermission: async (e)=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPermission"])(e),
            getPermissions: async ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPermissions"])(),
            getUserOrganizations: async ()=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserOrganizations"])(),
            getRoles: async ()=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getRoles"])(),
            generatePortalUrl: async (e)=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generatePortalUrl"])({
                    domain: n,
                    returnUrl: e.returnUrl || window.location.href,
                    subNav: e.subNav
                }),
            refreshToken: async (...e)=>await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["refreshToken"])(...e),
            ...k
        }), [
        k,
        C,
        $,
        Z
    ]), I = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((e)=>{
        r.onEvent && r.onEvent("tokenRefreshed", e, d);
    }, [
        r,
        d
    ]), b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (e)=>{
        var t, s, m, F;
        const a = atob(e.get("state") || "");
        let c, o;
        try {
            c = JSON.parse(a), o = Object.assign(c.kinde || {
                event: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PromptTypes"].login
            });
        } catch (g) {
            console.error("Error parsing state:", g), (t = r.onError) == null || t.call(r, {
                error: "ERR_STATE_PARSE",
                errorDescription: String(g)
            }, {}, d), c = {}, o = {
                event: "login"
            };
        }
        try {
            const g = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exchangeAuthCode"])({
                urlParams: e,
                domain: n,
                clientId: l,
                redirectURL: J(u),
                autoRefresh: !0,
                onRefresh: I
            });
            if (g.success) {
                const E = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserProfile"])();
                E && (p((M)=>({
                        ...M,
                        user: E,
                        isAuthenticated: !0
                    })), (s = r.onSuccess) == null || s.call(r, E, {
                    ...c,
                    kinde: void 0
                }, d), r.onEvent && r.onEvent(o.event, {
                    ...c,
                    kinde: void 0
                }, d));
            } else (m = r.onError) == null || m.call(r, {
                error: "ERR_CODE_EXCHANGE",
                errorDescription: g.error
            }, c, d);
        } catch (g) {
            (F = r.onError) == null || F.call(r, {
                error: "ERR_POPUP_AUTH",
                errorDescription: String(g)
            }, c, d);
        } finally{
            p((g)=>({
                    ...g,
                    isLoading: !1
                }));
        }
    }, [
        n,
        l,
        u,
        I,
        r,
        d
    ]), D = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        document.visibilityState === "visible" && k.isAuthenticated && _ && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["refreshToken"])({
            domain: n,
            clientId: l,
            onRefresh: I
        }).catch((e)=>{
            console.error("Error refreshing token:", e);
        });
    }, [
        k.isAuthenticated,
        n,
        l,
        I,
        _
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (document.removeEventListener("visibilitychange", D), _) return document.addEventListener("visibilitychange", D), ()=>{
            document.removeEventListener("visibilitychange", D);
        };
    }, [
        D,
        _
    ]);
    const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        var e;
        if (!W.current) try {
            try {
                W.current = !0, await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checkAuth"])({
                    domain: n,
                    clientId: l
                });
            } catch (t) {
                console.warn("checkAuth failed:", t), p((s)=>({
                        ...s,
                        isLoading: !1
                    }));
            }
            const a = new URLSearchParams(window.location.search);
            if (a.has("error")) {
                if (((e = a.get("error")) == null ? void 0 : e.toLowerCase()) === "login_link_expired") {
                    const t = a.get("reauth_state");
                    t && C({
                        reauthState: t
                    });
                    return;
                }
                p((t)=>({
                        ...t,
                        isLoading: !1
                    }));
                return;
            }
            await L.getSessionItem(N.performingLogout) === "true" && (await L.removeSessionItem(N.performingLogout), H() && window.close());
            const c = a.has("code"), o = window.location.href.startsWith(u);
            if (!c || !o) {
                try {
                    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserProfile"])();
                    t && p((s)=>({
                            ...s,
                            user: t,
                            isAuthenticated: !0
                        }));
                } catch (t) {
                    console.warn("Error getting user profile", t);
                } finally{
                    p((t)=>({
                            ...t,
                            isLoading: !1
                        }));
                }
                return;
            }
            if (H()) {
                const t = new URLSearchParams(window.location.search);
                window.opener.postMessage({
                    type: "KINDE_AUTH_RESULT",
                    result: Object.fromEntries(t.entries())
                }, window.location.origin), window.close();
                return;
            }
            await b(new URLSearchParams(window.location.search));
        } finally{
            H() && window.close();
        }
    }, [
        l,
        n,
        u,
        r,
        d,
        I,
        C,
        b
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const e = {
            current: !0
        };
        return e.current && q(), ()=>{
            e.current = !1;
        };
    }, [
        q
    ]), ue || W.current ? /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$useKindeAuth$2d$DZGdOK3E$2e$es$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["K"].Provider, {
        value: d,
        children: T
    }) : /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {});
};
;
}),
"[project]/node_modules/destr/dist/index.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/cookie/dist/index.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
"[project]/node_modules/@kinde/jwt-validator/dist/jwt-validator.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
        const { KJUR: l, KEYUTIL: u, b64utoutf8: f } = await __turbopack_context__.A("[project]/node_modules/@kinde/jwt-validator/dist/jsrsasign-B2gZIJhY.js [app-ssr] (ecmascript, async loader)").then((g)=>g.j), s = JSON.parse(f(t));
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
"[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
exports._ = _interop_require_wildcard;
}),
"[project]/node_modules/uncrypto/dist/crypto.node.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript) <export p as generatePortalUrl>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generatePortalUrl",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["p"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript) <export Y as MemoryStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemoryStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Y"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript) <export K as setActiveStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "setActiveStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["K"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript) <export a as StorageKeys>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StorageKeys",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["a"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-ssr] (ecmascript)");
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client-2c3a283f134fdcb6", () => require("@prisma/client-2c3a283f134fdcb6"));

module.exports = mod;
}),
"[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clsx",
    ()=>clsx,
    "default",
    ()=>__TURBOPACK__default__export__
]);
function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
        var o = e.length;
        for(t = 0; t < o; t++)e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for(f in e)e[f] && (n && (n += " "), n += f);
    return n;
}
function clsx() {
    for(var e, t, f = 0, n = "", o = arguments.length; f < o; f++)(e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
}
const __TURBOPACK__default__export__ = clsx;
}),
"[project]/node_modules/@radix-ui/react-compose-refs/dist/index.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "composeRefs",
    ()=>composeRefs,
    "useComposedRefs",
    ()=>useComposedRefs
]);
// packages/react/compose-refs/src/compose-refs.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
function setRef(ref, value) {
    if (typeof ref === "function") {
        return ref(value);
    } else if (ref !== null && ref !== void 0) {
        ref.current = value;
    }
}
function composeRefs(...refs) {
    return (node)=>{
        let hasCleanup = false;
        const cleanups = refs.map((ref)=>{
            const cleanup = setRef(ref, node);
            if (!hasCleanup && typeof cleanup == "function") {
                hasCleanup = true;
            }
            return cleanup;
        });
        if (hasCleanup) {
            return ()=>{
                for(let i = 0; i < cleanups.length; i++){
                    const cleanup = cleanups[i];
                    if (typeof cleanup == "function") {
                        cleanup();
                    } else {
                        setRef(refs[i], null);
                    }
                }
            };
        }
    };
}
function useComposedRefs(...refs) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"](composeRefs(...refs), refs);
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Root",
    ()=>Slot,
    "Slot",
    ()=>Slot,
    "Slottable",
    ()=>Slottable,
    "createSlot",
    ()=>createSlot,
    "createSlottable",
    ()=>createSlottable
]);
// src/slot.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$compose$2d$refs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-compose-refs/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-runtime.js [app-ssr] (ecmascript)");
;
;
;
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var use = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[" use ".trim().toString()];
function isPromiseLike(value) {
    return typeof value === "object" && value !== null && "then" in value;
}
function isLazyComponent(element) {
    return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
    const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
    const Slot2 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.forwardRef((props, forwardedRef)=>{
        let { children, ...slotProps } = props;
        if (isLazyComponent(children) && typeof use === "function") {
            children = use(children._payload);
        }
        const childrenArray = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Children.toArray(children);
        const slottable = childrenArray.find(isSlottable);
        if (slottable) {
            const newElement = slottable.props.children;
            const newChildren = childrenArray.map((child)=>{
                if (child === slottable) {
                    if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Children.count(newElement) > 1) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Children.only(null);
                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.isValidElement(newElement) ? newElement.props.children : null;
                } else {
                    return child;
                }
            });
            return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(SlotClone, {
                ...slotProps,
                ref: forwardedRef,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.isValidElement(newElement) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.cloneElement(newElement, void 0, newChildren) : null
            });
        }
        return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(SlotClone, {
            ...slotProps,
            ref: forwardedRef,
            children
        });
    });
    Slot2.displayName = `${ownerName}.Slot`;
    return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
    const SlotClone = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.forwardRef((props, forwardedRef)=>{
        let { children, ...slotProps } = props;
        if (isLazyComponent(children) && typeof use === "function") {
            children = use(children._payload);
        }
        if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.isValidElement(children)) {
            const childrenRef = getElementRef(children);
            const props2 = mergeProps(slotProps, children.props);
            if (children.type !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Fragment) {
                props2.ref = forwardedRef ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$compose$2d$refs$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["composeRefs"])(forwardedRef, childrenRef) : childrenRef;
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.cloneElement(children, props2);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Children.count(children) > 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Children.only(null) : null;
    });
    SlotClone.displayName = `${ownerName}.SlotClone`;
    return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function createSlottable(ownerName) {
    const Slottable2 = ({ children })=>{
        return /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsx"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children
        });
    };
    Slottable2.displayName = `${ownerName}.Slottable`;
    Slottable2.__radixId = SLOTTABLE_IDENTIFIER;
    return Slottable2;
}
var Slottable = /* @__PURE__ */ createSlottable("Slottable");
function isSlottable(child) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
    const overrideProps = {
        ...childProps
    };
    for(const propName in childProps){
        const slotPropValue = slotProps[propName];
        const childPropValue = childProps[propName];
        const isHandler = /^on[A-Z]/.test(propName);
        if (isHandler) {
            if (slotPropValue && childPropValue) {
                overrideProps[propName] = (...args)=>{
                    const result = childPropValue(...args);
                    slotPropValue(...args);
                    return result;
                };
            } else if (slotPropValue) {
                overrideProps[propName] = slotPropValue;
            }
        } else if (propName === "style") {
            overrideProps[propName] = {
                ...slotPropValue,
                ...childPropValue
            };
        } else if (propName === "className") {
            overrideProps[propName] = [
                slotPropValue,
                childPropValue
            ].filter(Boolean).join(" ");
        }
    }
    return {
        ...slotProps,
        ...overrideProps
    };
}
function getElementRef(element) {
    let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
    let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
        return element.ref;
    }
    getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
    mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
        return element.props.ref;
    }
    return element.props.ref || element.ref;
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cva",
    ()=>cva,
    "cx",
    ()=>cx
]);
/**
 * Copyright 2022 Joe Bell. All rights reserved.
 *
 * This file is licensed to you under the Apache License, Version 2.0
 * (the "License"); you may not use this file except in compliance with the
 * License. You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR REPRESENTATIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
;
const falsyToString = (value)=>typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"];
const cva = (base, config)=>(props)=>{
        var _config_compoundVariants;
        if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
        const { variants, defaultVariants } = config;
        const getVariantClassNames = Object.keys(variants).map((variant)=>{
            const variantProp = props === null || props === void 0 ? void 0 : props[variant];
            const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
            if (variantProp === null) return null;
            const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
            return variants[variant][variantKey];
        });
        const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param)=>{
            let [key, value] = param;
            if (value === undefined) {
                return acc;
            }
            acc[key] = value;
            return acc;
        }, {});
        const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param)=>{
            let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
            return Object.entries(compoundVariantOptions).every((param)=>{
                let [key, value] = param;
                return Array.isArray(value) ? value.includes({
                    ...defaultVariants,
                    ...propsWithoutUndefined
                }[key]) : ({
                    ...defaultVariants,
                    ...propsWithoutUndefined
                })[key] === value;
            }) ? [
                ...acc,
                cvClass,
                cvClassName
            ] : acc;
        }, []);
        return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
    };
}),
"[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasA11yProp",
    ()=>hasA11yProp,
    "mergeClasses",
    ()=>mergeClasses,
    "toCamelCase",
    ()=>toCamelCase,
    "toKebabCase",
    ()=>toKebabCase,
    "toPascalCase",
    ()=>toPascalCase
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string)=>string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2)=>p2 ? p2.toUpperCase() : p1.toLowerCase());
const toPascalCase = (string)=>{
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
const hasA11yProp = (props)=>{
    for(const prop in props){
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
            return true;
        }
    }
};
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/Icon.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...!children && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hasA11yProp"])(rest) && {
            "aria-hidden": "true"
        },
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]));
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/Icon.js [app-ssr] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toKebabCase"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName))}`, `lucide-${iconName}`, className),
            ...props
        }));
    Component.displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName);
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>ArrowRight
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M5 12h14",
            key: "1ays0h"
        }
    ],
    [
        "path",
        {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }
    ]
];
const ArrowRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("arrow-right", __iconNode);
;
 //# sourceMappingURL=arrow-right.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrowRight",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>LogOut
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "m16 17 5-5-5-5",
            key: "1bji2h"
        }
    ],
    [
        "path",
        {
            d: "M21 12H9",
            key: "dn1m92"
        }
    ],
    [
        "path",
        {
            d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
            key: "1uf3rs"
        }
    ]
];
const LogOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("log-out", __iconNode);
;
 //# sourceMappingURL=log-out.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOutIcon>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogOutIcon",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Menu
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M4 5h16",
            key: "1tepv9"
        }
    ],
    [
        "path",
        {
            d: "M4 12h16",
            key: "1lakjw"
        }
    ],
    [
        "path",
        {
            d: "M4 19h16",
            key: "1djgab"
        }
    ]
];
const Menu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("menu", __iconNode);
;
 //# sourceMappingURL=menu.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Menu",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>X
]);
/**
 * @license lucide-react v0.562.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
];
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("x", __iconNode);
;
 //# sourceMappingURL=x.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9f4bdd4e._.js.map