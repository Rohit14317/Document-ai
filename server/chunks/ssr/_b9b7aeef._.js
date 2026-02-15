module.exports = [
"[project]/node_modules/@kinde/jwt-decoder/dist/jwt-decoder.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde/jwt-validator/dist/jwt-validator.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
        const { KJUR: l, KEYUTIL: u, b64utoutf8: f } = await __turbopack_context__.A("[project]/node_modules/@kinde/jwt-validator/dist/jsrsasign-B2gZIJhY.js [app-rsc] (ecmascript, async loader)").then((g)=>g.j), s = JSON.parse(f(t));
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
"[project]/node_modules/uncrypto/dist/crypto.node.mjs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript) <export p as generatePortalUrl>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generatePortalUrl",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["p"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript) <export Y as MemoryStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemoryStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Y"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript) <export K as setActiveStorage>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "setActiveStorage",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["K"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript) <export a as StorageKeys>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StorageKeys",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["a"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$node_modules$2f40$kinde$2f$js$2d$utils$2f$dist$2f$main$2d2d$ltuV3nd$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/node_modules/@kinde/js-utils/dist/main--ltuV3nd.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/removeTrailingSlash.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "removeTrailingSlash",
    ()=>n
]);
function n(e) {
    if (e != null) return e = e.trim(), e.endsWith("/") && (e = e.slice(0, -1)), e;
}
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/package.json.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>s,
    "version",
    ()=>o
]);
const o = "2.11.0", s = {
    version: o
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/config/index.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>L,
    "routes",
    ()=>u
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/removeTrailingSlash.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$package$2e$json$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/package.json.es.js [app-rsc] (ecmascript)");
;
;
const i = {
    accessToken: null,
    idToken: null,
    isAuthenticated: !1,
    isLoading: !0,
    organization: null,
    permissions: [],
    user: null,
    userOrganizations: [],
    getAccessToken: ()=>null,
    getBooleanFlag: ()=>null,
    getClaim: ()=>null,
    getFlag: ()=>null,
    getIdToken: ()=>null,
    getIntegerFlag: ()=>null,
    getOrganization: ()=>null,
    getPermission: ()=>null,
    getPermissions: ()=>[],
    getStringFlag: ()=>null,
    getToken: ()=>null,
    getUser: ()=>null,
    getUserOrganizations: ()=>null,
    refreshData: ()=>null
}, T = "pkce-verifier", t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_SITE_URL || process.env.NEXT_PUBLIC_KINDE_SITE_URL), a = process.env.KINDE_POST_LOGIN_ALLOWED_URL_REGEX, _ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.NEXT_PUBLIC_KINDE_AUTH_API_PATH) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_AUTH_API_PATH) || "/api/auth", R = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_POST_LOGIN_REDIRECT_URL) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_POST_LOGIN_URL_REDIRECT_URL), E = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_POST_LOGOUT_REDIRECT_URL), r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_ISSUER_URL || process.env.NEXT_PUBLIC_KINDE_ISSUER_URL), I = process.env.KINDE_CLIENT_ID || process.env.NEXT_PUBLIC_KINDE_CLIENT_ID, l = process.env.KINDE_CLIENT_SECRET, o = process.env.KINDE_AUDIENCE, D = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$removeTrailingSlash$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["removeTrailingSlash"])(process.env.KINDE_COOKIE_DOMAIN), N = process.env.KINDE_SCOPE || "openid profile email offline", U = process.env.KINDE_DEBUG_MODE === "true", L = {
    isDebugMode: U,
    apiPath: _,
    initialState: i,
    SESSION_PREFIX: T,
    redirectURL: t,
    postLoginRedirectURL: R,
    postLoginAllowedURLRegex: a,
    issuerURL: r,
    clientID: I,
    clientSecret: l,
    postLogoutRedirectURL: E,
    audience: o ? o.split(" ") : "",
    cookieDomain: D,
    responseType: "code",
    codeChallengeMethod: "S256",
    redirectRoutes: {
        callback: `${_}/kinde_callback`
    },
    issuerRoutes: {
        logout: "/logout",
        login: "/oauth2/auth",
        register: "/oauth2/auth",
        token: "/oauth2/token",
        profile: "/oauth2/v2/user_profile"
    },
    clientOptions: {
        audience: o ? o.split(" ") : "",
        authDomain: r || "",
        clientId: I || "",
        clientSecret: l || "",
        logoutRedirectURL: E || "",
        redirectURL: `${t}${_}/kinde_callback`,
        frameworkVersion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$package$2e$json$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].version,
        scope: N
    },
    grantType: "AUTHORIZATION_CODE"
}, e = (n)=>n && /^[a-zA-Z0-9_-]+$/.test(n) ? n : null, u = {
    login: e(process.env.KINDE_AUTH_LOGIN_ROUTE) || "login",
    logout: e(process.env.KINDE_AUTH_LOGOUT_ROUTE) || "logout",
    register: e(process.env.KINDE_AUTH_REGISTER_ROUTE) || "register",
    createOrg: e(process.env.KINDE_AUTH_CREATEORG_ROUTE) || "create_org",
    health: e(process.env.KINDE_AUTH_HEALTH_ROUTE) || "health",
    setup: e(process.env.KINDE_AUTH_SETUP_ROUTE) || "setup",
    portal: e(process.env.KINDE_AUTH_PORTAL_ROUTE) || "portal",
    endSession: e(process.env.KINDE_AUTH_ENDSESSION_ROUTE) || "end_session"
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/kindeServerClient.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "kindeClient",
    ()=>o
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/dist/index.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$dist$2f$sdk$2f$clients$2f$server$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/dist/sdk/clients/server/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$dist$2f$sdk$2f$oauth2$2d$flows$2f$types$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-typescript-sdk/dist/sdk/oauth2-flows/types.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/config/index.es.js [app-rsc] (ecmascript)");
;
;
const o = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$dist$2f$sdk$2f$clients$2f$server$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createKindeServerClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$typescript$2d$sdk$2f$dist$2f$sdk$2f$oauth2$2d$flows$2f$types$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GrantType"].AUTHORIZATION_CODE, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].clientOptions);
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/isAppRouter.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isAppRouter",
    ()=>t
]);
const t = (e)=>e instanceof Request;
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/constants.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COOKIE_LIST",
    ()=>_,
    "GLOBAL_COOKIE_OPTIONS",
    ()=>t,
    "MAX_COOKIE_LENGTH",
    ()=>o,
    "TWENTY_NINE_DAYS",
    ()=>e
]);
const e = 2505600, t = {
    sameSite: "lax",
    httpOnly: !0,
    secure: ("TURBOPACK compile-time value", "development") === "production",
    path: "/"
}, _ = [
    "ac-state-key",
    "id_token_payload",
    "id_token",
    "access_token_payload",
    "access_token",
    "user",
    "refresh_token",
    "post_login_redirect_url"
], o = 3e3;
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/sessionManager.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "appRouterSessionManager",
    ()=>l,
    "pageRouterSessionManager",
    ()=>O,
    "sessionManager",
    ()=>N
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$isAppRouter$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/isAppRouter.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/config/index.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/utils/constants.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/utils.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$destr$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/destr/dist/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/cookie/dist/index.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const N = async (s, n, m = {
    persistent: !0
})=>{
    const { persistent: o1 = !0 } = m;
    if (!s) {
        const e1 = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
        return l(e1, o1);
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$isAppRouter$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAppRouter"])(s)) {
        const e1 = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])(s, n);
        return l(e1, o1);
    } else return O(s, n, o1);
}, l = (s, n = !0)=>{
    const m = {
        persistent: n
    };
    return {
        get persistent () {
            return m.persistent;
        },
        set persistent (o){
            m.persistent = o;
        },
        /**
     *
     * @param {string} itemKey
     * @returns {Promise<string | object | null>}
     */ getSessionItem: (o1)=>{
            const e1 = s.get(o1);
            if (!e1) return null;
            let t = "";
            try {
                let i = 0, a = `${String(o1)}${i === 0 ? "" : i}`;
                for(; s.has(a);)t += s.get(a).value, i++, a = `${String(o1)}${i === 0 ? "" : i}`;
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$destr$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["destr"])(t);
            } catch (i) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].isDebugMode && console.error("Failed to parse session item app router:", i), t || e1.value;
            }
        },
        /**
     *
     * @param {string} itemKey
     * @param {any} itemValue
     * @returns {Promise<void>}
     */ setSessionItem: (o1, e1)=>{
            if (s.getAll().map((t)=>t.name).forEach((t)=>{
                t.startsWith(`${String(o1)}`) && s.delete(t);
            }), e1 !== void 0) {
                const t = typeof e1 == "object" ? JSON.stringify(e1) : e1;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitString"])(t, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_COOKIE_LENGTH"]).forEach((i, a)=>{
                    s.set(o1 + (a === 0 ? "" : a), i, {
                        maxAge: m.persistent ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TWENTY_NINE_DAYS"] : void 0,
                        domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
                    });
                });
            }
        },
        /**
     *
     * @param {string} itemKey
     * @returns {Promise<void>}
     */ removeSessionItem: (o1)=>{
            s.getAll().map((e1)=>e1.name).forEach((e1)=>{
                e1.startsWith(`${String(o1)}`) && s.delete(e1);
            });
        },
        /**
     * @returns {Promise<void>}
     */ destroySession: ()=>{
            s.getAll().map((o1)=>o1.name).forEach((o1)=>{
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COOKIE_LIST"].some((e1)=>o1.startsWith(e1)) && s.set(o1, "", {
                    domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                    maxAge: 0,
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
                });
            });
        }
    };
}, O = (s, n, m = !0)=>{
    const o1 = {
        persistent: m
    };
    return {
        get persistent () {
            return o1.persistent;
        },
        set persistent (e){
            o1.persistent = e;
        },
        /**
     *
     * @param {string} itemKey
     * @returns {Promise<string | undefined>}
     */ getSessionItem: (e1)=>{
            const t = s.cookies[e1];
            if (t) try {
                let i = "", a = 0, f = `${String(e1)}${a === 0 ? "" : a}`;
                for(; s.cookies[f];)i += s.cookies[f], a++, f = `${String(e1)}${a === 0 ? "" : a}`;
                try {
                    const c = JSON.parse(i);
                    if (typeof c == "object") return c;
                } catch (c) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].isDebugMode && console.error("Failed to parse session item:", c);
                }
                return i;
            } catch (i) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].isDebugMode && console.error("Failed to read session item:", i), t;
            }
        },
        /**
     *
     * @param {string} itemKey
     * @param {any} itemValue
     * @returns {Promise<void>}
     */ setSessionItem: async (e1, t)=>{
            let i = (n == null ? void 0 : n.getHeader("Set-Cookie")) || [];
            if (Array.isArray(i) || (i = [
                i.toString()
            ]), s.cookies[e1] !== void 0 && i.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serialize"](e1, "", {
                domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                maxAge: -1,
                ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
            })), t !== void 0) {
                const a = typeof t == "object" ? JSON.stringify(t) : t;
                n == null || n.setHeader("Set-Cookie", [
                    ...i.filter((f)=>!f.startsWith(`${e1}`)) || [],
                    ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$node_modules$2f2e$pnpm$2f40$kinde$2d$oss_kinde$2d$auth$2d$react$40$5$2e$10$2e$1_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_$5f$react$40$19$2e$2$2e$0$2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$react$2f$dist$2f$utils$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitString"])(a, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MAX_COOKIE_LENGTH"]).map((f, c)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serialize"](e1 + (c === 0 ? "" : c), f, {
                            domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                            ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"],
                            maxAge: o1.persistent ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TWENTY_NINE_DAYS"] : void 0
                        }))
                ], {
                    domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"],
                    maxAge: o1.persistent ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TWENTY_NINE_DAYS"] : void 0
                });
            }
        },
        /**
     *
     * @param {string} itemKey
     * @returns {Promise<void>}
     */ removeSessionItem: async (e1)=>{
            let t = (n == null ? void 0 : n.getHeader("Set-Cookie")) || [];
            Array.isArray(t) || (t = [
                t.toString()
            ]), s.cookies[e1] !== void 0 && t.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serialize"](e1, "", {
                domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                maxAge: -1,
                ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
            })), n == null || n.setHeader("Set-Cookie", [
                ...t.map((i)=>i.startsWith(`${e1}`) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serialize"](i.split("=")[0], "", {
                        domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                        maxAge: -1,
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
                    }) : i)
            ]);
        },
        destroySession: async ()=>{
            let e1 = (n == null ? void 0 : n.getHeader("Set-Cookie")) || [];
            Array.isArray(e1) || (e1 = [
                e1.toString()
            ]), n == null || n.setHeader("Set-Cookie", [
                ...Object.keys(s.cookies).map((t)=>{
                    if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["COOKIE_LIST"].some((i)=>t.startsWith(i))) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cookie$2f$dist$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["serialize"](t.split("=")[0], "", {
                        domain: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$config$2f$index$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["config"].cookieDomain : void 0,
                        maxAge: -1,
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$utils$2f$constants$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GLOBAL_COOKIE_OPTIONS"]
                    });
                })
            ]);
        }
    };
};
;
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"002f86def8b64c47a2606da85fdfd00f3db9eec68b":"refreshTokensServerAction"},"",""] */ __turbopack_context__.s([
    "refreshTokensServerAction",
    ()=>i
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$kindeServerClient$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/kindeServerClient.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$sessionManager$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/sessionManager.es.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function i() {
    const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$sessionManager$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sessionManager"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$kindeServerClient$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["kindeClient"].refreshTokens(e);
}
;
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    i
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(i, "002f86def8b64c47a2606da85fdfd00f3db9eec68b", null);
}),
"[project]/.next-internal/server/app/dashboard/[fileid]/page/actions.js { ACTIONS_MODULE0 => \"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$refreshTokensServerAction$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/dashboard/[fileid]/page/actions.js { ACTIONS_MODULE0 => \"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "002f86def8b64c47a2606da85fdfd00f3db9eec68b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$refreshTokensServerAction$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["refreshTokensServerAction"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$dashboard$2f5b$fileid$5d2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$refreshTokensServerAction$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/dashboard/[fileid]/page/actions.js { ACTIONS_MODULE0 => "[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$kinde$2d$oss$2f$kinde$2d$auth$2d$nextjs$2f$dist$2f$src$2f$session$2f$refreshTokensServerAction$2e$es$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/src/session/refreshTokensServerAction.es.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/@kinde-oss/kinde-auth-nextjs/dist/node_modules/.pnpm/@kinde-oss_kinde-auth-react@5.10.1_react-dom@19.2.0_react@19.2.0__react@19.2.0/node_modules/@kinde-oss/kinde-auth-react/dist/utils.es.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/destr/dist/index.mjs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/cookie/dist/index.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
];

//# sourceMappingURL=_b9b7aeef._.js.map