(function () {
    const k = document.createElement("link").relList;
    if (k && k.supports && k.supports("modulepreload")) return;
    for (const O of document.querySelectorAll('link[rel="modulepreload"]')) D(O);
    new MutationObserver(O => {
        for (const W of O) if (W.type === "childList") for (const G of W.addedNodes) G.tagName === "LINK" && G.rel === "modulepreload" && D(G)
    }).observe(document, {childList: !0, subtree: !0});

    function c(O) {
        const W = {};
        return O.integrity && (W.integrity = O.integrity), O.referrerPolicy && (W.referrerPolicy = O.referrerPolicy), O.crossOrigin === "use-credentials" ? W.credentials = "include" : O.crossOrigin === "anonymous" ? W.credentials = "omit" : W.credentials = "same-origin", W
    }

    function D(O) {
        if (O.ep) return;
        O.ep = !0;
        const W = c(O);
        fetch(O.href, W)
    }
})();
var No = {exports: {}}, wr = {}, Po = {exports: {}}, A = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pa;

function Of() {
    if (Pa) return A;
    Pa = 1;
    var h = Symbol.for("react.element"), k = Symbol.for("react.portal"), c = Symbol.for("react.fragment"),
        D = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), W = Symbol.for("react.provider"),
        G = Symbol.for("react.context"), V = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"),
        ie = Symbol.for("react.memo"), ae = Symbol.for("react.lazy"), Q = Symbol.iterator;

    function J(f) {
        return f === null || typeof f != "object" ? null : (f = Q && f[Q] || f["@@iterator"], typeof f == "function" ? f : null)
    }

    var Pe = {
        isMounted: function () {
            return !1
        }, enqueueForceUpdate: function () {
        }, enqueueReplaceState: function () {
        }, enqueueSetState: function () {
        }
    }, Le = Object.assign, ee = {};

    function H(f, y, M) {
        this.props = f, this.context = y, this.refs = ee, this.updater = M || Pe
    }

    H.prototype.isReactComponent = {}, H.prototype.setState = function (f, y) {
        if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, f, y, "setState")
    }, H.prototype.forceUpdate = function (f) {
        this.updater.enqueueForceUpdate(this, f, "forceUpdate")
    };

    function Oe() {
    }

    Oe.prototype = H.prototype;

    function De(f, y, M) {
        this.props = f, this.context = y, this.refs = ee, this.updater = M || Pe
    }

    var R = De.prototype = new Oe;
    R.constructor = De, Le(R, H.prototype), R.isPureReactComponent = !0;
    var F = Array.isArray, ke = Object.prototype.hasOwnProperty, oe = {current: null},
        me = {key: !0, ref: !0, __self: !0, __source: !0};

    function Me(f, y, M) {
        var $, K = {}, Y = null, te = null;
        if (y != null) for ($ in y.ref !== void 0 && (te = y.ref), y.key !== void 0 && (Y = "" + y.key), y) ke.call(y, $) && !me.hasOwnProperty($) && (K[$] = y[$]);
        var q = arguments.length - 2;
        if (q === 1) K.children = M; else if (1 < q) {
            for (var ue = Array(q), Ke = 0; Ke < q; Ke++) ue[Ke] = arguments[Ke + 2];
            K.children = ue
        }
        if (f && f.defaultProps) for ($ in q = f.defaultProps, q) K[$] === void 0 && (K[$] = q[$]);
        return {$$typeof: h, type: f, key: Y, ref: te, props: K, _owner: oe.current}
    }

    function ft(f, y) {
        return {$$typeof: h, type: f.type, key: y, ref: f.ref, props: f.props, _owner: f._owner}
    }

    function wt(f) {
        return typeof f == "object" && f !== null && f.$$typeof === h
    }

    function Xt(f) {
        var y = {"=": "=0", ":": "=2"};
        return "$" + f.replace(/[=:]/g, function (M) {
            return y[M]
        })
    }

    var dt = /\/+/g;

    function Qe(f, y) {
        return typeof f == "object" && f !== null && f.key != null ? Xt("" + f.key) : y.toString(36)
    }

    function rt(f, y, M, $, K) {
        var Y = typeof f;
        (Y === "undefined" || Y === "boolean") && (f = null);
        var te = !1;
        if (f === null) te = !0; else switch (Y) {
            case"string":
            case"number":
                te = !0;
                break;
            case"object":
                switch (f.$$typeof) {
                    case h:
                    case k:
                        te = !0
                }
        }
        if (te) return te = f, K = K(te), f = $ === "" ? "." + Qe(te, 0) : $, F(K) ? (M = "", f != null && (M = f.replace(dt, "$&/") + "/"), rt(K, y, M, "", function (Ke) {
            return Ke
        })) : K != null && (wt(K) && (K = ft(K, M + (!K.key || te && te.key === K.key ? "" : ("" + K.key).replace(dt, "$&/") + "/") + f)), y.push(K)), 1;
        if (te = 0, $ = $ === "" ? "." : $ + ":", F(f)) for (var q = 0; q < f.length; q++) {
            Y = f[q];
            var ue = $ + Qe(Y, q);
            te += rt(Y, y, M, ue, K)
        } else if (ue = J(f), typeof ue == "function") for (f = ue.call(f), q = 0; !(Y = f.next()).done;) Y = Y.value, ue = $ + Qe(Y, q++), te += rt(Y, y, M, ue, K); else if (Y === "object") throw y = String(f), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
        return te
    }

    function pt(f, y, M) {
        if (f == null) return f;
        var $ = [], K = 0;
        return rt(f, $, "", "", function (Y) {
            return y.call(M, Y, K++)
        }), $
    }

    function Fe(f) {
        if (f._status === -1) {
            var y = f._result;
            y = y(), y.then(function (M) {
                (f._status === 0 || f._status === -1) && (f._status = 1, f._result = M)
            }, function (M) {
                (f._status === 0 || f._status === -1) && (f._status = 2, f._result = M)
            }), f._status === -1 && (f._status = 0, f._result = y)
        }
        if (f._status === 1) return f._result.default;
        throw f._result
    }

    var de = {current: null}, E = {transition: null},
        U = {ReactCurrentDispatcher: de, ReactCurrentBatchConfig: E, ReactCurrentOwner: oe};

    function N() {
        throw Error("act(...) is not supported in production builds of React.")
    }

    return A.Children = {
        map: pt, forEach: function (f, y, M) {
            pt(f, function () {
                y.apply(this, arguments)
            }, M)
        }, count: function (f) {
            var y = 0;
            return pt(f, function () {
                y++
            }), y
        }, toArray: function (f) {
            return pt(f, function (y) {
                return y
            }) || []
        }, only: function (f) {
            if (!wt(f)) throw Error("React.Children.only expected to receive a single React element child.");
            return f
        }
    }, A.Component = H, A.Fragment = c, A.Profiler = O, A.PureComponent = De, A.StrictMode = D, A.Suspense = Z, A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = U, A.act = N, A.cloneElement = function (f, y, M) {
        if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
        var $ = Le({}, f.props), K = f.key, Y = f.ref, te = f._owner;
        if (y != null) {
            if (y.ref !== void 0 && (Y = y.ref, te = oe.current), y.key !== void 0 && (K = "" + y.key), f.type && f.type.defaultProps) var q = f.type.defaultProps;
            for (ue in y) ke.call(y, ue) && !me.hasOwnProperty(ue) && ($[ue] = y[ue] === void 0 && q !== void 0 ? q[ue] : y[ue])
        }
        var ue = arguments.length - 2;
        if (ue === 1) $.children = M; else if (1 < ue) {
            q = Array(ue);
            for (var Ke = 0; Ke < ue; Ke++) q[Ke] = arguments[Ke + 2];
            $.children = q
        }
        return {$$typeof: h, type: f.type, key: K, ref: Y, props: $, _owner: te}
    }, A.createContext = function (f) {
        return f = {
            $$typeof: G,
            _currentValue: f,
            _currentValue2: f,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, f.Provider = {$$typeof: W, _context: f}, f.Consumer = f
    }, A.createElement = Me, A.createFactory = function (f) {
        var y = Me.bind(null, f);
        return y.type = f, y
    }, A.createRef = function () {
        return {current: null}
    }, A.forwardRef = function (f) {
        return {$$typeof: V, render: f}
    }, A.isValidElement = wt, A.lazy = function (f) {
        return {$$typeof: ae, _payload: {_status: -1, _result: f}, _init: Fe}
    }, A.memo = function (f, y) {
        return {$$typeof: ie, type: f, compare: y === void 0 ? null : y}
    }, A.startTransition = function (f) {
        var y = E.transition;
        E.transition = {};
        try {
            f()
        } finally {
            E.transition = y
        }
    }, A.unstable_act = N, A.useCallback = function (f, y) {
        return de.current.useCallback(f, y)
    }, A.useContext = function (f) {
        return de.current.useContext(f)
    }, A.useDebugValue = function () {
    }, A.useDeferredValue = function (f) {
        return de.current.useDeferredValue(f)
    }, A.useEffect = function (f, y) {
        return de.current.useEffect(f, y)
    }, A.useId = function () {
        return de.current.useId()
    }, A.useImperativeHandle = function (f, y, M) {
        return de.current.useImperativeHandle(f, y, M)
    }, A.useInsertionEffect = function (f, y) {
        return de.current.useInsertionEffect(f, y)
    }, A.useLayoutEffect = function (f, y) {
        return de.current.useLayoutEffect(f, y)
    }, A.useMemo = function (f, y) {
        return de.current.useMemo(f, y)
    }, A.useReducer = function (f, y, M) {
        return de.current.useReducer(f, y, M)
    }, A.useRef = function (f) {
        return de.current.useRef(f)
    }, A.useState = function (f) {
        return de.current.useState(f)
    }, A.useSyncExternalStore = function (f, y, M) {
        return de.current.useSyncExternalStore(f, y, M)
    }, A.useTransition = function () {
        return de.current.useTransition()
    }, A.version = "18.3.1", A
}

var La;

function jo() {
    return La || (La = 1, Po.exports = Of()), Po.exports
}

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ra;

function Df() {
    if (Ra) return wr;
    Ra = 1;
    var h = jo(), k = Symbol.for("react.element"), c = Symbol.for("react.fragment"),
        D = Object.prototype.hasOwnProperty, O = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
        W = {key: !0, ref: !0, __self: !0, __source: !0};

    function G(V, Z, ie) {
        var ae, Q = {}, J = null, Pe = null;
        ie !== void 0 && (J = "" + ie), Z.key !== void 0 && (J = "" + Z.key), Z.ref !== void 0 && (Pe = Z.ref);
        for (ae in Z) D.call(Z, ae) && !W.hasOwnProperty(ae) && (Q[ae] = Z[ae]);
        if (V && V.defaultProps) for (ae in Z = V.defaultProps, Z) Q[ae] === void 0 && (Q[ae] = Z[ae]);
        return {$$typeof: k, type: V, key: J, ref: Pe, props: Q, _owner: O.current}
    }

    return wr.Fragment = c, wr.jsx = G, wr.jsxs = G, wr
}

var za;

function Mf() {
    return za || (za = 1, No.exports = Df()), No.exports
}

var x = Mf(), Yt = jo(), Tl = {}, Lo = {exports: {}}, We = {}, Ro = {exports: {}}, zo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ta;

function Ff() {
    return Ta || (Ta = 1, (function (h) {
        function k(E, U) {
            var N = E.length;
            E.push(U);
            e:for (; 0 < N;) {
                var f = N - 1 >>> 1, y = E[f];
                if (0 < O(y, U)) E[f] = U, E[N] = y, N = f; else break e
            }
        }

        function c(E) {
            return E.length === 0 ? null : E[0]
        }

        function D(E) {
            if (E.length === 0) return null;
            var U = E[0], N = E.pop();
            if (N !== U) {
                E[0] = N;
                e:for (var f = 0, y = E.length, M = y >>> 1; f < M;) {
                    var $ = 2 * (f + 1) - 1, K = E[$], Y = $ + 1, te = E[Y];
                    if (0 > O(K, N)) Y < y && 0 > O(te, K) ? (E[f] = te, E[Y] = N, f = Y) : (E[f] = K, E[$] = N, f = $); else if (Y < y && 0 > O(te, N)) E[f] = te, E[Y] = N, f = Y; else break e
                }
            }
            return U
        }

        function O(E, U) {
            var N = E.sortIndex - U.sortIndex;
            return N !== 0 ? N : E.id - U.id
        }

        if (typeof performance == "object" && typeof performance.now == "function") {
            var W = performance;
            h.unstable_now = function () {
                return W.now()
            }
        } else {
            var G = Date, V = G.now();
            h.unstable_now = function () {
                return G.now() - V
            }
        }
        var Z = [], ie = [], ae = 1, Q = null, J = 3, Pe = !1, Le = !1, ee = !1,
            H = typeof setTimeout == "function" ? setTimeout : null,
            Oe = typeof clearTimeout == "function" ? clearTimeout : null,
            De = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

        function R(E) {
            for (var U = c(ie); U !== null;) {
                if (U.callback === null) D(ie); else if (U.startTime <= E) D(ie), U.sortIndex = U.expirationTime, k(Z, U); else break;
                U = c(ie)
            }
        }

        function F(E) {
            if (ee = !1, R(E), !Le) if (c(Z) !== null) Le = !0, Fe(ke); else {
                var U = c(ie);
                U !== null && de(F, U.startTime - E)
            }
        }

        function ke(E, U) {
            Le = !1, ee && (ee = !1, Oe(Me), Me = -1), Pe = !0;
            var N = J;
            try {
                for (R(U), Q = c(Z); Q !== null && (!(Q.expirationTime > U) || E && !Xt());) {
                    var f = Q.callback;
                    if (typeof f == "function") {
                        Q.callback = null, J = Q.priorityLevel;
                        var y = f(Q.expirationTime <= U);
                        U = h.unstable_now(), typeof y == "function" ? Q.callback = y : Q === c(Z) && D(Z), R(U)
                    } else D(Z);
                    Q = c(Z)
                }
                if (Q !== null) var M = !0; else {
                    var $ = c(ie);
                    $ !== null && de(F, $.startTime - U), M = !1
                }
                return M
            } finally {
                Q = null, J = N, Pe = !1
            }
        }

        var oe = !1, me = null, Me = -1, ft = 5, wt = -1;

        function Xt() {
            return !(h.unstable_now() - wt < ft)
        }

        function dt() {
            if (me !== null) {
                var E = h.unstable_now();
                wt = E;
                var U = !0;
                try {
                    U = me(!0, E)
                } finally {
                    U ? Qe() : (oe = !1, me = null)
                }
            } else oe = !1
        }

        var Qe;
        if (typeof De == "function") Qe = function () {
            De(dt)
        }; else if (typeof MessageChannel < "u") {
            var rt = new MessageChannel, pt = rt.port2;
            rt.port1.onmessage = dt, Qe = function () {
                pt.postMessage(null)
            }
        } else Qe = function () {
            H(dt, 0)
        };

        function Fe(E) {
            me = E, oe || (oe = !0, Qe())
        }

        function de(E, U) {
            Me = H(function () {
                E(h.unstable_now())
            }, U)
        }

        h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function (E) {
            E.callback = null
        }, h.unstable_continueExecution = function () {
            Le || Pe || (Le = !0, Fe(ke))
        }, h.unstable_forceFrameRate = function (E) {
            0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ft = 0 < E ? Math.floor(1e3 / E) : 5
        }, h.unstable_getCurrentPriorityLevel = function () {
            return J
        }, h.unstable_getFirstCallbackNode = function () {
            return c(Z)
        }, h.unstable_next = function (E) {
            switch (J) {
                case 1:
                case 2:
                case 3:
                    var U = 3;
                    break;
                default:
                    U = J
            }
            var N = J;
            J = U;
            try {
                return E()
            } finally {
                J = N
            }
        }, h.unstable_pauseExecution = function () {
        }, h.unstable_requestPaint = function () {
        }, h.unstable_runWithPriority = function (E, U) {
            switch (E) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    E = 3
            }
            var N = J;
            J = E;
            try {
                return U()
            } finally {
                J = N
            }
        }, h.unstable_scheduleCallback = function (E, U, N) {
            var f = h.unstable_now();
            switch (typeof N == "object" && N !== null ? (N = N.delay, N = typeof N == "number" && 0 < N ? f + N : f) : N = f, E) {
                case 1:
                    var y = -1;
                    break;
                case 2:
                    y = 250;
                    break;
                case 5:
                    y = 1073741823;
                    break;
                case 4:
                    y = 1e4;
                    break;
                default:
                    y = 5e3
            }
            return y = N + y, E = {
                id: ae++,
                callback: U,
                priorityLevel: E,
                startTime: N,
                expirationTime: y,
                sortIndex: -1
            }, N > f ? (E.sortIndex = N, k(ie, E), c(Z) === null && E === c(ie) && (ee ? (Oe(Me), Me = -1) : ee = !0, de(F, N - f))) : (E.sortIndex = y, k(Z, E), Le || Pe || (Le = !0, Fe(ke))), E
        }, h.unstable_shouldYield = Xt, h.unstable_wrapCallback = function (E) {
            var U = J;
            return function () {
                var N = J;
                J = U;
                try {
                    return E.apply(this, arguments)
                } finally {
                    J = N
                }
            }
        }
    })(zo)), zo
}

var ja;

function Af() {
    return ja || (ja = 1, Ro.exports = Ff()), Ro.exports
}

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ua;

function $f() {
    if (Ua) return We;
    Ua = 1;
    var h = jo(), k = Af();

    function c(e) {
        for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    var D = new Set, O = {};

    function W(e, t) {
        G(e, t), G(e + "Capture", t)
    }

    function G(e, t) {
        for (O[e] = t, e = 0; e < t.length; e++) D.add(t[e])
    }

    var V = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        Z = Object.prototype.hasOwnProperty,
        ie = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
        ae = {}, Q = {};

    function J(e) {
        return Z.call(Q, e) ? !0 : Z.call(ae, e) ? !1 : ie.test(e) ? Q[e] = !0 : (ae[e] = !0, !1)
    }

    function Pe(e, t, n, r) {
        if (n !== null && n.type === 0) return !1;
        switch (typeof t) {
            case"function":
            case"symbol":
                return !0;
            case"boolean":
                return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
            default:
                return !1
        }
    }

    function Le(e, t, n, r) {
        if (t === null || typeof t > "u" || Pe(e, t, n, r)) return !0;
        if (r) return !1;
        if (n !== null) switch (n.type) {
            case 3:
                return !t;
            case 4:
                return t === !1;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
        }
        return !1
    }

    function ee(e, t, n, r, l, i, o) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o
    }

    var H = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
        H[e] = new ee(e, 0, !1, e, null, !1, !1)
    }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function (e) {
        var t = e[0];
        H[t] = new ee(t, 1, !1, e[1], null, !1, !1)
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
        H[e] = new ee(e, 2, !1, e.toLowerCase(), null, !1, !1)
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
        H[e] = new ee(e, 2, !1, e, null, !1, !1)
    }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
        H[e] = new ee(e, 3, !1, e.toLowerCase(), null, !1, !1)
    }), ["checked", "multiple", "muted", "selected"].forEach(function (e) {
        H[e] = new ee(e, 3, !0, e, null, !1, !1)
    }), ["capture", "download"].forEach(function (e) {
        H[e] = new ee(e, 4, !1, e, null, !1, !1)
    }), ["cols", "rows", "size", "span"].forEach(function (e) {
        H[e] = new ee(e, 6, !1, e, null, !1, !1)
    }), ["rowSpan", "start"].forEach(function (e) {
        H[e] = new ee(e, 5, !1, e.toLowerCase(), null, !1, !1)
    });
    var Oe = /[\-:]([a-z])/g;

    function De(e) {
        return e[1].toUpperCase()
    }

    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
        var t = e.replace(Oe, De);
        H[t] = new ee(t, 1, !1, e, null, !1, !1)
    }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
        var t = e.replace(Oe, De);
        H[t] = new ee(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
    }), ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
        var t = e.replace(Oe, De);
        H[t] = new ee(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
    }), ["tabIndex", "crossOrigin"].forEach(function (e) {
        H[e] = new ee(e, 1, !1, e.toLowerCase(), null, !1, !1)
    }), H.xlinkHref = new ee("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function (e) {
        H[e] = new ee(e, 1, !1, e.toLowerCase(), null, !0, !0)
    });

    function R(e, t, n, r) {
        var l = H.hasOwnProperty(t) ? H[t] : null;
        (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Le(t, n, l, r) && (n = null), r || l === null ? J(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }

    var F = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ke = Symbol.for("react.element"),
        oe = Symbol.for("react.portal"), me = Symbol.for("react.fragment"), Me = Symbol.for("react.strict_mode"),
        ft = Symbol.for("react.profiler"), wt = Symbol.for("react.provider"), Xt = Symbol.for("react.context"),
        dt = Symbol.for("react.forward_ref"), Qe = Symbol.for("react.suspense"), rt = Symbol.for("react.suspense_list"),
        pt = Symbol.for("react.memo"), Fe = Symbol.for("react.lazy"), de = Symbol.for("react.offscreen"),
        E = Symbol.iterator;

    function U(e) {
        return e === null || typeof e != "object" ? null : (e = E && e[E] || e["@@iterator"], typeof e == "function" ? e : null)
    }

    var N = Object.assign, f;

    function y(e) {
        if (f === void 0) try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            f = t && t[1] || ""
        }
        return `
` + f + e
    }

    var M = !1;

    function $(e, t) {
        if (!e || M) return "";
        M = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t) if (t = function () {
                throw Error()
            }, Object.defineProperty(t.prototype, "props", {
                set: function () {
                    throw Error()
                }
            }), typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (m) {
                    var r = m
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (m) {
                    r = m
                }
                e.call(t.prototype)
            } else {
                try {
                    throw Error()
                } catch (m) {
                    r = m
                }
                e()
            }
        } catch (m) {
            if (m && r && typeof m.stack == "string") {
                for (var l = m.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u];) u--;
                for (; 1 <= o && 0 <= u; o--, u--) if (l[o] !== i[u]) {
                    if (o !== 1 || u !== 1) do if (o--, u--, 0 > u || l[o] !== i[u]) {
                        var s = `
` + l[o].replace(" at new ", " at ");
                        return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s
                    } while (1 <= o && 0 <= u);
                    break
                }
            }
        } finally {
            M = !1, Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : "") ? y(e) : ""
    }

    function K(e) {
        switch (e.tag) {
            case 5:
                return y(e.type);
            case 16:
                return y("Lazy");
            case 13:
                return y("Suspense");
            case 19:
                return y("SuspenseList");
            case 0:
            case 2:
            case 15:
                return e = $(e.type, !1), e;
            case 11:
                return e = $(e.type.render, !1), e;
            case 1:
                return e = $(e.type, !0), e;
            default:
                return ""
        }
    }

    function Y(e) {
        if (e == null) return null;
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
        switch (e) {
            case me:
                return "Fragment";
            case oe:
                return "Portal";
            case ft:
                return "Profiler";
            case Me:
                return "StrictMode";
            case Qe:
                return "Suspense";
            case rt:
                return "SuspenseList"
        }
        if (typeof e == "object") switch (e.$$typeof) {
            case Xt:
                return (e.displayName || "Context") + ".Consumer";
            case wt:
                return (e._context.displayName || "Context") + ".Provider";
            case dt:
                var t = e.render;
                return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
            case pt:
                return t = e.displayName || null, t !== null ? t : Y(e.type) || "Memo";
            case Fe:
                t = e._payload, e = e._init;
                try {
                    return Y(e(t))
                } catch {
                }
        }
        return null
    }

    function te(e) {
        var t = e.type;
        switch (e.tag) {
            case 24:
                return "Cache";
            case 9:
                return (t.displayName || "Context") + ".Consumer";
            case 10:
                return (t._context.displayName || "Context") + ".Provider";
            case 18:
                return "DehydratedFragment";
            case 11:
                return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
            case 7:
                return "Fragment";
            case 5:
                return t;
            case 4:
                return "Portal";
            case 3:
                return "Root";
            case 6:
                return "Text";
            case 16:
                return Y(t);
            case 8:
                return t === Me ? "StrictMode" : "Mode";
            case 22:
                return "Offscreen";
            case 12:
                return "Profiler";
            case 21:
                return "Scope";
            case 13:
                return "Suspense";
            case 19:
                return "SuspenseList";
            case 25:
                return "TracingMarker";
            case 1:
            case 0:
            case 17:
            case 2:
            case 14:
            case 15:
                if (typeof t == "function") return t.displayName || t.name || null;
                if (typeof t == "string") return t
        }
        return null
    }

    function q(e) {
        switch (typeof e) {
            case"boolean":
            case"number":
            case"string":
            case"undefined":
                return e;
            case"object":
                return e;
            default:
                return ""
        }
    }

    function ue(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }

    function Ke(e) {
        var t = ue(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
            r = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var l = n.get, i = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0, get: function () {
                    return l.call(this)
                }, set: function (o) {
                    r = "" + o, i.call(this, o)
                }
            }), Object.defineProperty(e, t, {enumerable: n.enumerable}), {
                getValue: function () {
                    return r
                }, setValue: function (o) {
                    r = "" + o
                }, stopTracking: function () {
                    e._valueTracker = null, delete e[t]
                }
            }
        }
    }

    function Sr(e) {
        e._valueTracker || (e._valueTracker = Ke(e))
    }

    function Uo(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(), r = "";
        return e && (r = ue(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
    }

    function xr(e) {
        if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }

    function jl(e, t) {
        var n = t.checked;
        return N({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        })
    }

    function Io(e, t) {
        var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
        n = q(t.value != null ? t.value : n), e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        }
    }

    function Oo(e, t) {
        t = t.checked, t != null && R(e, "checked", t, !1)
    }

    function Ul(e, t) {
        Oo(e, t);
        var n = q(t.value), r = t.type;
        if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n); else if (r === "submit" || r === "reset") {
            e.removeAttribute("value");
            return
        }
        t.hasOwnProperty("value") ? Il(e, t.type, n) : t.hasOwnProperty("defaultValue") && Il(e, t.type, q(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }

    function Do(e, t, n) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var r = t.type;
            if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
            t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
        }
        n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
    }

    function Il(e, t, n) {
        (t !== "number" || xr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
    }

    var In = Array.isArray;

    function an(e, t, n, r) {
        if (e = e.options, t) {
            t = {};
            for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
            for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + q(n), t = null, l = 0; l < e.length; l++) {
                if (e[l].value === n) {
                    e[l].selected = !0, r && (e[l].defaultSelected = !0);
                    return
                }
                t !== null || e[l].disabled || (t = e[l])
            }
            t !== null && (t.selected = !0)
        }
    }

    function Ol(e, t) {
        if (t.dangerouslySetInnerHTML != null) throw Error(c(91));
        return N({}, t, {value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue})
    }

    function Mo(e, t) {
        var n = t.value;
        if (n == null) {
            if (n = t.children, t = t.defaultValue, n != null) {
                if (t != null) throw Error(c(92));
                if (In(n)) {
                    if (1 < n.length) throw Error(c(93));
                    n = n[0]
                }
                t = n
            }
            t == null && (t = ""), n = t
        }
        e._wrapperState = {initialValue: q(n)}
    }

    function Fo(e, t) {
        var n = q(t.value), r = q(t.defaultValue);
        n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
    }

    function Ao(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
    }

    function $o(e) {
        switch (e) {
            case"svg":
                return "http://www.w3.org/2000/svg";
            case"math":
                return "http://www.w3.org/1998/Math/MathML";
            default:
                return "http://www.w3.org/1999/xhtml"
        }
    }

    function Dl(e, t) {
        return e == null || e === "http://www.w3.org/1999/xhtml" ? $o(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
    }

    var Er, Ho = (function (e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, l)
            })
        } : e
    })(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t; else {
            for (Er = Er || document.createElement("div"), Er.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Er.firstChild; e.firstChild;) e.removeChild(e.firstChild);
            for (; t.firstChild;) e.appendChild(t.firstChild)
        }
    });

    function On(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }

    var Dn = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    }, Fa = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Dn).forEach(function (e) {
        Fa.forEach(function (t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1), Dn[t] = Dn[e]
        })
    });

    function Vo(e, t, n) {
        return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Dn.hasOwnProperty(e) && Dn[e] ? ("" + t).trim() : t + "px"
    }

    function Bo(e, t) {
        e = e.style;
        for (var n in t) if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0, l = Vo(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l
        }
    }

    var Aa = N({menuitem: !0}, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });

    function Ml(e, t) {
        if (t) {
            if (Aa[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(c(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null) throw Error(c(60));
                if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(c(61))
            }
            if (t.style != null && typeof t.style != "object") throw Error(c(62))
        }
    }

    function Fl(e, t) {
        if (e.indexOf("-") === -1) return typeof t.is == "string";
        switch (e) {
            case"annotation-xml":
            case"color-profile":
            case"font-face":
            case"font-face-src":
            case"font-face-uri":
            case"font-face-format":
            case"font-face-name":
            case"missing-glyph":
                return !1;
            default:
                return !0
        }
    }

    var Al = null;

    function $l(e) {
        return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
    }

    var Hl = null, cn = null, fn = null;

    function Wo(e) {
        if (e = lr(e)) {
            if (typeof Hl != "function") throw Error(c(280));
            var t = e.stateNode;
            t && (t = Kr(t), Hl(e.stateNode, e.type, t))
        }
    }

    function Qo(e) {
        cn ? fn ? fn.push(e) : fn = [e] : cn = e
    }

    function Ko() {
        if (cn) {
            var e = cn, t = fn;
            if (fn = cn = null, Wo(e), t) for (e = 0; e < t.length; e++) Wo(t[e])
        }
    }

    function Yo(e, t) {
        return e(t)
    }

    function Xo() {
    }

    var Vl = !1;

    function Go(e, t, n) {
        if (Vl) return e(t, n);
        Vl = !0;
        try {
            return Yo(e, t, n)
        } finally {
            Vl = !1, (cn !== null || fn !== null) && (Xo(), Ko())
        }
    }

    function Mn(e, t) {
        var n = e.stateNode;
        if (n === null) return null;
        var r = Kr(n);
        if (r === null) return null;
        n = r[t];
        e:switch (t) {
            case"onClick":
            case"onClickCapture":
            case"onDoubleClick":
            case"onDoubleClickCapture":
            case"onMouseDown":
            case"onMouseDownCapture":
            case"onMouseMove":
            case"onMouseMoveCapture":
            case"onMouseUp":
            case"onMouseUpCapture":
            case"onMouseEnter":
                (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
                break e;
            default:
                e = !1
        }
        if (e) return null;
        if (n && typeof n != "function") throw Error(c(231, t, typeof n));
        return n
    }

    var Bl = !1;
    if (V) try {
        var Fn = {};
        Object.defineProperty(Fn, "passive", {
            get: function () {
                Bl = !0
            }
        }), window.addEventListener("test", Fn, Fn), window.removeEventListener("test", Fn, Fn)
    } catch {
        Bl = !1
    }

    function $a(e, t, n, r, l, i, o, u, s) {
        var m = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, m)
        } catch (g) {
            this.onError(g)
        }
    }

    var An = !1, Cr = null, _r = !1, Wl = null, Ha = {
        onError: function (e) {
            An = !0, Cr = e
        }
    };

    function Va(e, t, n, r, l, i, o, u, s) {
        An = !1, Cr = null, $a.apply(Ha, arguments)
    }

    function Ba(e, t, n, r, l, i, o, u, s) {
        if (Va.apply(this, arguments), An) {
            if (An) {
                var m = Cr;
                An = !1, Cr = null
            } else throw Error(c(198));
            _r || (_r = !0, Wl = m)
        }
    }

    function Gt(e) {
        var t = e, n = e;
        if (e.alternate) for (; t.return;) t = t.return; else {
            e = t;
            do t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return; while (e)
        }
        return t.tag === 3 ? n : null
    }

    function Zo(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
        }
        return null
    }

    function Jo(e) {
        if (Gt(e) !== e) throw Error(c(188))
    }

    function Wa(e) {
        var t = e.alternate;
        if (!t) {
            if (t = Gt(e), t === null) throw Error(c(188));
            return t !== e ? null : e
        }
        for (var n = e, r = t; ;) {
            var l = n.return;
            if (l === null) break;
            var i = l.alternate;
            if (i === null) {
                if (r = l.return, r !== null) {
                    n = r;
                    continue
                }
                break
            }
            if (l.child === i.child) {
                for (i = l.child; i;) {
                    if (i === n) return Jo(l), e;
                    if (i === r) return Jo(l), t;
                    i = i.sibling
                }
                throw Error(c(188))
            }
            if (n.return !== r.return) n = l, r = i; else {
                for (var o = !1, u = l.child; u;) {
                    if (u === n) {
                        o = !0, n = l, r = i;
                        break
                    }
                    if (u === r) {
                        o = !0, r = l, n = i;
                        break
                    }
                    u = u.sibling
                }
                if (!o) {
                    for (u = i.child; u;) {
                        if (u === n) {
                            o = !0, n = i, r = l;
                            break
                        }
                        if (u === r) {
                            o = !0, r = i, n = l;
                            break
                        }
                        u = u.sibling
                    }
                    if (!o) throw Error(c(189))
                }
            }
            if (n.alternate !== r) throw Error(c(190))
        }
        if (n.tag !== 3) throw Error(c(188));
        return n.stateNode.current === n ? e : t
    }

    function qo(e) {
        return e = Wa(e), e !== null ? bo(e) : null
    }

    function bo(e) {
        if (e.tag === 5 || e.tag === 6) return e;
        for (e = e.child; e !== null;) {
            var t = bo(e);
            if (t !== null) return t;
            e = e.sibling
        }
        return null
    }

    var eu = k.unstable_scheduleCallback, tu = k.unstable_cancelCallback, Qa = k.unstable_shouldYield,
        Ka = k.unstable_requestPaint, he = k.unstable_now, Ya = k.unstable_getCurrentPriorityLevel,
        Ql = k.unstable_ImmediatePriority, nu = k.unstable_UserBlockingPriority, Nr = k.unstable_NormalPriority,
        Xa = k.unstable_LowPriority, ru = k.unstable_IdlePriority, Pr = null, mt = null;

    function Ga(e) {
        if (mt && typeof mt.onCommitFiberRoot == "function") try {
            mt.onCommitFiberRoot(Pr, e, void 0, (e.current.flags & 128) === 128)
        } catch {
        }
    }

    var lt = Math.clz32 ? Math.clz32 : qa, Za = Math.log, Ja = Math.LN2;

    function qa(e) {
        return e >>>= 0, e === 0 ? 32 : 31 - (Za(e) / Ja | 0) | 0
    }

    var Lr = 64, Rr = 4194304;

    function $n(e) {
        switch (e & -e) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return e & 4194240;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                return e & 130023424;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 1073741824;
            default:
                return e
        }
    }

    function zr(e, t) {
        var n = e.pendingLanes;
        if (n === 0) return 0;
        var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
        if (o !== 0) {
            var u = o & ~l;
            u !== 0 ? r = $n(u) : (i &= o, i !== 0 && (r = $n(i)))
        } else o = n & ~l, o !== 0 ? r = $n(o) : i !== 0 && (r = $n(i));
        if (r === 0) return 0;
        if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
        if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t;) n = 31 - lt(t), l = 1 << n, r |= e[n], t &= ~l;
        return r
    }

    function ba(e, t) {
        switch (e) {
            case 1:
            case 2:
            case 4:
                return t + 250;
            case 8:
            case 16:
            case 32:
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                return -1;
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }

    function ec(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
            var o = 31 - lt(i), u = 1 << o, s = l[o];
            s === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[o] = ba(u, t)) : s <= t && (e.expiredLanes |= u), i &= ~u
        }
    }

    function Kl(e) {
        return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    }

    function lu() {
        var e = Lr;
        return Lr <<= 1, (Lr & 4194240) === 0 && (Lr = 64), e
    }

    function Yl(e) {
        for (var t = [], n = 0; 31 > n; n++) t.push(e);
        return t
    }

    function Hn(e, t, n) {
        e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - lt(t), e[t] = n
    }

    function tc(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
        var r = e.eventTimes;
        for (e = e.expirationTimes; 0 < n;) {
            var l = 31 - lt(n), i = 1 << l;
            t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i
        }
    }

    function Xl(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n;) {
            var r = 31 - lt(n), l = 1 << r;
            l & t | e[r] & t && (e[r] |= t), n &= ~l
        }
    }

    var b = 0;

    function iu(e) {
        return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
    }

    var ou, Gl, uu, su, au, Zl = !1, Tr = [], Lt = null, Rt = null, zt = null, Vn = new Map, Bn = new Map, Tt = [],
        nc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

    function cu(e, t) {
        switch (e) {
            case"focusin":
            case"focusout":
                Lt = null;
                break;
            case"dragenter":
            case"dragleave":
                Rt = null;
                break;
            case"mouseover":
            case"mouseout":
                zt = null;
                break;
            case"pointerover":
            case"pointerout":
                Vn.delete(t.pointerId);
                break;
            case"gotpointercapture":
            case"lostpointercapture":
                Bn.delete(t.pointerId)
        }
    }

    function Wn(e, t, n, r, l, i) {
        return e === null || e.nativeEvent !== i ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: i,
            targetContainers: [l]
        }, t !== null && (t = lr(t), t !== null && Gl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e)
    }

    function rc(e, t, n, r, l) {
        switch (t) {
            case"focusin":
                return Lt = Wn(Lt, e, t, n, r, l), !0;
            case"dragenter":
                return Rt = Wn(Rt, e, t, n, r, l), !0;
            case"mouseover":
                return zt = Wn(zt, e, t, n, r, l), !0;
            case"pointerover":
                var i = l.pointerId;
                return Vn.set(i, Wn(Vn.get(i) || null, e, t, n, r, l)), !0;
            case"gotpointercapture":
                return i = l.pointerId, Bn.set(i, Wn(Bn.get(i) || null, e, t, n, r, l)), !0
        }
        return !1
    }

    function fu(e) {
        var t = Zt(e.target);
        if (t !== null) {
            var n = Gt(t);
            if (n !== null) {
                if (t = n.tag, t === 13) {
                    if (t = Zo(n), t !== null) {
                        e.blockedOn = t, au(e.priority, function () {
                            uu(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }

    function jr(e) {
        if (e.blockedOn !== null) return !1;
        for (var t = e.targetContainers; 0 < t.length;) {
            var n = ql(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var r = new n.constructor(n.type, n);
                Al = r, n.target.dispatchEvent(r), Al = null
            } else return t = lr(n), t !== null && Gl(t), e.blockedOn = n, !1;
            t.shift()
        }
        return !0
    }

    function du(e, t, n) {
        jr(e) && n.delete(t)
    }

    function lc() {
        Zl = !1, Lt !== null && jr(Lt) && (Lt = null), Rt !== null && jr(Rt) && (Rt = null), zt !== null && jr(zt) && (zt = null), Vn.forEach(du), Bn.forEach(du)
    }

    function Qn(e, t) {
        e.blockedOn === t && (e.blockedOn = null, Zl || (Zl = !0, k.unstable_scheduleCallback(k.unstable_NormalPriority, lc)))
    }

    function Kn(e) {
        function t(l) {
            return Qn(l, e)
        }

        if (0 < Tr.length) {
            Qn(Tr[0], e);
            for (var n = 1; n < Tr.length; n++) {
                var r = Tr[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
        }
        for (Lt !== null && Qn(Lt, e), Rt !== null && Qn(Rt, e), zt !== null && Qn(zt, e), Vn.forEach(t), Bn.forEach(t), n = 0; n < Tt.length; n++) r = Tt[n], r.blockedOn === e && (r.blockedOn = null);
        for (; 0 < Tt.length && (n = Tt[0], n.blockedOn === null);) fu(n), n.blockedOn === null && Tt.shift()
    }

    var dn = F.ReactCurrentBatchConfig, Ur = !0;

    function ic(e, t, n, r) {
        var l = b, i = dn.transition;
        dn.transition = null;
        try {
            b = 1, Jl(e, t, n, r)
        } finally {
            b = l, dn.transition = i
        }
    }

    function oc(e, t, n, r) {
        var l = b, i = dn.transition;
        dn.transition = null;
        try {
            b = 4, Jl(e, t, n, r)
        } finally {
            b = l, dn.transition = i
        }
    }

    function Jl(e, t, n, r) {
        if (Ur) {
            var l = ql(e, t, n, r);
            if (l === null) hi(e, t, r, Ir, n), cu(e, r); else if (rc(l, e, t, n, r)) r.stopPropagation(); else if (cu(e, r), t & 4 && -1 < nc.indexOf(e)) {
                for (; l !== null;) {
                    var i = lr(l);
                    if (i !== null && ou(i), i = ql(e, t, n, r), i === null && hi(e, t, r, Ir, n), i === l) break;
                    l = i
                }
                l !== null && r.stopPropagation()
            } else hi(e, t, r, null, n)
        }
    }

    var Ir = null;

    function ql(e, t, n, r) {
        if (Ir = null, e = $l(r), e = Zt(e), e !== null) if (t = Gt(e), t === null) e = null; else if (n = t.tag, n === 13) {
            if (e = Zo(t), e !== null) return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else t !== e && (e = null);
        return Ir = e, null
    }

    function pu(e) {
        switch (e) {
            case"cancel":
            case"click":
            case"close":
            case"contextmenu":
            case"copy":
            case"cut":
            case"auxclick":
            case"dblclick":
            case"dragend":
            case"dragstart":
            case"drop":
            case"focusin":
            case"focusout":
            case"input":
            case"invalid":
            case"keydown":
            case"keypress":
            case"keyup":
            case"mousedown":
            case"mouseup":
            case"paste":
            case"pause":
            case"play":
            case"pointercancel":
            case"pointerdown":
            case"pointerup":
            case"ratechange":
            case"reset":
            case"resize":
            case"seeked":
            case"submit":
            case"touchcancel":
            case"touchend":
            case"touchstart":
            case"volumechange":
            case"change":
            case"selectionchange":
            case"textInput":
            case"compositionstart":
            case"compositionend":
            case"compositionupdate":
            case"beforeblur":
            case"afterblur":
            case"beforeinput":
            case"blur":
            case"fullscreenchange":
            case"focus":
            case"hashchange":
            case"popstate":
            case"select":
            case"selectstart":
                return 1;
            case"drag":
            case"dragenter":
            case"dragexit":
            case"dragleave":
            case"dragover":
            case"mousemove":
            case"mouseout":
            case"mouseover":
            case"pointermove":
            case"pointerout":
            case"pointerover":
            case"scroll":
            case"toggle":
            case"touchmove":
            case"wheel":
            case"mouseenter":
            case"mouseleave":
            case"pointerenter":
            case"pointerleave":
                return 4;
            case"message":
                switch (Ya()) {
                    case Ql:
                        return 1;
                    case nu:
                        return 4;
                    case Nr:
                    case Xa:
                        return 16;
                    case ru:
                        return 536870912;
                    default:
                        return 16
                }
            default:
                return 16
        }
    }

    var jt = null, bl = null, Or = null;

    function mu() {
        if (Or) return Or;
        var e, t = bl, n = t.length, r, l = "value" in jt ? jt.value : jt.textContent, i = l.length;
        for (e = 0; e < n && t[e] === l[e]; e++) ;
        var o = n - e;
        for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
        return Or = l.slice(e, 1 < r ? 1 - r : void 0)
    }

    function Dr(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
    }

    function Mr() {
        return !0
    }

    function hu() {
        return !1
    }

    function Ye(e) {
        function t(n, r, l, i, o) {
            this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
            for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
            return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Mr : hu, this.isPropagationStopped = hu, this
        }

        return N(t.prototype, {
            preventDefault: function () {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Mr)
            }, stopPropagation: function () {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Mr)
            }, persist: function () {
            }, isPersistent: Mr
        }), t
    }

    var pn = {
            eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function (e) {
                return e.timeStamp || Date.now()
            }, defaultPrevented: 0, isTrusted: 0
        }, ei = Ye(pn), Yn = N({}, pn, {view: 0, detail: 0}), uc = Ye(Yn), ti, ni, Xn, Fr = N({}, Yn, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: li,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
                return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
            },
            movementX: function (e) {
                return "movementX" in e ? e.movementX : (e !== Xn && (Xn && e.type === "mousemove" ? (ti = e.screenX - Xn.screenX, ni = e.screenY - Xn.screenY) : ni = ti = 0, Xn = e), ti)
            },
            movementY: function (e) {
                return "movementY" in e ? e.movementY : ni
            }
        }), vu = Ye(Fr), sc = N({}, Fr, {dataTransfer: 0}), ac = Ye(sc), cc = N({}, Yn, {relatedTarget: 0}), ri = Ye(cc),
        fc = N({}, pn, {animationName: 0, elapsedTime: 0, pseudoElement: 0}), dc = Ye(fc), pc = N({}, pn, {
            clipboardData: function (e) {
                return "clipboardData" in e ? e.clipboardData : window.clipboardData
            }
        }), mc = Ye(pc), hc = N({}, pn, {data: 0}), yu = Ye(hc), vc = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        }, yc = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        }, gc = {Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey"};

    function wc(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = gc[e]) ? !!t[e] : !1
    }

    function li() {
        return wc
    }

    var kc = N({}, Yn, {
        key: function (e) {
            if (e.key) {
                var t = vc[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = Dr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yc[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: li,
        charCode: function (e) {
            return e.type === "keypress" ? Dr(e) : 0
        },
        keyCode: function (e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function (e) {
            return e.type === "keypress" ? Dr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }), Sc = Ye(kc), xc = N({}, Fr, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }), gu = Ye(xc), Ec = N({}, Yn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: li
    }), Cc = Ye(Ec), _c = N({}, pn, {propertyName: 0, elapsedTime: 0, pseudoElement: 0}), Nc = Ye(_c), Pc = N({}, Fr, {
        deltaX: function (e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        }, deltaY: function (e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        }, deltaZ: 0, deltaMode: 0
    }), Lc = Ye(Pc), Rc = [9, 13, 27, 32], ii = V && "CompositionEvent" in window, Gn = null;
    V && "documentMode" in document && (Gn = document.documentMode);
    var zc = V && "TextEvent" in window && !Gn, wu = V && (!ii || Gn && 8 < Gn && 11 >= Gn), ku = " ", Su = !1;

    function xu(e, t) {
        switch (e) {
            case"keyup":
                return Rc.indexOf(t.keyCode) !== -1;
            case"keydown":
                return t.keyCode !== 229;
            case"keypress":
            case"mousedown":
            case"focusout":
                return !0;
            default:
                return !1
        }
    }

    function Eu(e) {
        return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
    }

    var mn = !1;

    function Tc(e, t) {
        switch (e) {
            case"compositionend":
                return Eu(t);
            case"keypress":
                return t.which !== 32 ? null : (Su = !0, ku);
            case"textInput":
                return e = t.data, e === ku && Su ? null : e;
            default:
                return null
        }
    }

    function jc(e, t) {
        if (mn) return e === "compositionend" || !ii && xu(e, t) ? (e = mu(), Or = bl = jt = null, mn = !1, e) : null;
        switch (e) {
            case"paste":
                return null;
            case"keypress":
                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length) return t.char;
                    if (t.which) return String.fromCharCode(t.which)
                }
                return null;
            case"compositionend":
                return wu && t.locale !== "ko" ? null : t.data;
            default:
                return null
        }
    }

    var Uc = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };

    function Cu(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!Uc[e.type] : t === "textarea"
    }

    function _u(e, t, n, r) {
        Qo(r), t = Br(t, "onChange"), 0 < t.length && (n = new ei("onChange", "change", null, n, r), e.push({
            event: n,
            listeners: t
        }))
    }

    var Zn = null, Jn = null;

    function Ic(e) {
        Bu(e, 0)
    }

    function Ar(e) {
        var t = wn(e);
        if (Uo(t)) return e
    }

    function Oc(e, t) {
        if (e === "change") return t
    }

    var Nu = !1;
    if (V) {
        var oi;
        if (V) {
            var ui = "oninput" in document;
            if (!ui) {
                var Pu = document.createElement("div");
                Pu.setAttribute("oninput", "return;"), ui = typeof Pu.oninput == "function"
            }
            oi = ui
        } else oi = !1;
        Nu = oi && (!document.documentMode || 9 < document.documentMode)
    }

    function Lu() {
        Zn && (Zn.detachEvent("onpropertychange", Ru), Jn = Zn = null)
    }

    function Ru(e) {
        if (e.propertyName === "value" && Ar(Jn)) {
            var t = [];
            _u(t, Jn, e, $l(e)), Go(Ic, t)
        }
    }

    function Dc(e, t, n) {
        e === "focusin" ? (Lu(), Zn = t, Jn = n, Zn.attachEvent("onpropertychange", Ru)) : e === "focusout" && Lu()
    }

    function Mc(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ar(Jn)
    }

    function Fc(e, t) {
        if (e === "click") return Ar(t)
    }

    function Ac(e, t) {
        if (e === "input" || e === "change") return Ar(t)
    }

    function $c(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }

    var it = typeof Object.is == "function" ? Object.is : $c;

    function qn(e, t) {
        if (it(e, t)) return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
        var n = Object.keys(e), r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
            var l = n[r];
            if (!Z.call(t, l) || !it(e[l], t[l])) return !1
        }
        return !0
    }

    function zu(e) {
        for (; e && e.firstChild;) e = e.firstChild;
        return e
    }

    function Tu(e, t) {
        var n = zu(e);
        e = 0;
        for (var r; n;) {
            if (n.nodeType === 3) {
                if (r = e + n.textContent.length, e <= t && r >= t) return {node: n, offset: t - e};
                e = r
            }
            e:{
                for (; n;) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break e
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = zu(n)
        }
    }

    function ju(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ju(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function Uu() {
        for (var e = window, t = xr(); t instanceof e.HTMLIFrameElement;) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n) e = t.contentWindow; else break;
            t = xr(e.document)
        }
        return t
    }

    function si(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }

    function Hc(e) {
        var t = Uu(), n = e.focusedElem, r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && ju(n.ownerDocument.documentElement, n)) {
            if (r !== null && si(n)) {
                if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length); else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                    e = e.getSelection();
                    var l = n.textContent.length, i = Math.min(r.start, l);
                    r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = Tu(n, i);
                    var o = Tu(n, r);
                    l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)))
                }
            }
            for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
            for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top
        }
    }

    var Vc = V && "documentMode" in document && 11 >= document.documentMode, hn = null, ai = null, bn = null, ci = !1;

    function Iu(e, t, n) {
        var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        ci || hn == null || hn !== xr(r) || (r = hn, "selectionStart" in r && si(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }), bn && qn(bn, r) || (bn = r, r = Br(ai, "onSelect"), 0 < r.length && (t = new ei("onSelect", "select", null, t, n), e.push({
            event: t,
            listeners: r
        }), t.target = hn)))
    }

    function $r(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
    }

    var vn = {
        animationend: $r("Animation", "AnimationEnd"),
        animationiteration: $r("Animation", "AnimationIteration"),
        animationstart: $r("Animation", "AnimationStart"),
        transitionend: $r("Transition", "TransitionEnd")
    }, fi = {}, Ou = {};
    V && (Ou = document.createElement("div").style, "AnimationEvent" in window || (delete vn.animationend.animation, delete vn.animationiteration.animation, delete vn.animationstart.animation), "TransitionEvent" in window || delete vn.transitionend.transition);

    function Hr(e) {
        if (fi[e]) return fi[e];
        if (!vn[e]) return e;
        var t = vn[e], n;
        for (n in t) if (t.hasOwnProperty(n) && n in Ou) return fi[e] = t[n];
        return e
    }

    var Du = Hr("animationend"), Mu = Hr("animationiteration"), Fu = Hr("animationstart"), Au = Hr("transitionend"),
        $u = new Map,
        Hu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

    function Ut(e, t) {
        $u.set(e, t), W(t, [e])
    }

    for (var di = 0; di < Hu.length; di++) {
        var pi = Hu[di], Bc = pi.toLowerCase(), Wc = pi[0].toUpperCase() + pi.slice(1);
        Ut(Bc, "on" + Wc)
    }
    Ut(Du, "onAnimationEnd"), Ut(Mu, "onAnimationIteration"), Ut(Fu, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Au, "onTransitionEnd"), G("onMouseEnter", ["mouseout", "mouseover"]), G("onMouseLeave", ["mouseout", "mouseover"]), G("onPointerEnter", ["pointerout", "pointerover"]), G("onPointerLeave", ["pointerout", "pointerover"]), W("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), W("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), W("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), W("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), W("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), W("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var er = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        Qc = new Set("cancel close invalid load scroll toggle".split(" ").concat(er));

    function Vu(e, t, n) {
        var r = e.type || "unknown-event";
        e.currentTarget = n, Ba(r, t, void 0, e), e.currentTarget = null
    }

    function Bu(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var r = e[n], l = r.event;
            r = r.listeners;
            e:{
                var i = void 0;
                if (t) for (var o = r.length - 1; 0 <= o; o--) {
                    var u = r[o], s = u.instance, m = u.currentTarget;
                    if (u = u.listener, s !== i && l.isPropagationStopped()) break e;
                    Vu(l, u, m), i = s
                } else for (o = 0; o < r.length; o++) {
                    if (u = r[o], s = u.instance, m = u.currentTarget, u = u.listener, s !== i && l.isPropagationStopped()) break e;
                    Vu(l, u, m), i = s
                }
            }
        }
        if (_r) throw e = Wl, _r = !1, Wl = null, e
    }

    function re(e, t) {
        var n = t[Si];
        n === void 0 && (n = t[Si] = new Set);
        var r = e + "__bubble";
        n.has(r) || (Wu(t, e, 2, !1), n.add(r))
    }

    function mi(e, t, n) {
        var r = 0;
        t && (r |= 4), Wu(n, e, r, t)
    }

    var Vr = "_reactListening" + Math.random().toString(36).slice(2);

    function tr(e) {
        if (!e[Vr]) {
            e[Vr] = !0, D.forEach(function (n) {
                n !== "selectionchange" && (Qc.has(n) || mi(n, !1, e), mi(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[Vr] || (t[Vr] = !0, mi("selectionchange", !1, t))
        }
    }

    function Wu(e, t, n, r) {
        switch (pu(t)) {
            case 1:
                var l = ic;
                break;
            case 4:
                l = oc;
                break;
            default:
                l = Jl
        }
        n = l.bind(null, t, n, e), l = void 0, !Bl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: l
        }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {passive: l}) : e.addEventListener(t, n, !1)
    }

    function hi(e, t, n, r, l) {
        var i = r;
        if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e:for (; ;) {
            if (r === null) return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var u = r.stateNode.containerInfo;
                if (u === l || u.nodeType === 8 && u.parentNode === l) break;
                if (o === 4) for (o = r.return; o !== null;) {
                    var s = o.tag;
                    if ((s === 3 || s === 4) && (s = o.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
                    o = o.return
                }
                for (; u !== null;) {
                    if (o = Zt(u), o === null) return;
                    if (s = o.tag, s === 5 || s === 6) {
                        r = i = o;
                        continue e
                    }
                    u = u.parentNode
                }
            }
            r = r.return
        }
        Go(function () {
            var m = i, g = $l(n), w = [];
            e:{
                var v = $u.get(e);
                if (v !== void 0) {
                    var C = ei, P = e;
                    switch (e) {
                        case"keypress":
                            if (Dr(n) === 0) break e;
                        case"keydown":
                        case"keyup":
                            C = Sc;
                            break;
                        case"focusin":
                            P = "focus", C = ri;
                            break;
                        case"focusout":
                            P = "blur", C = ri;
                            break;
                        case"beforeblur":
                        case"afterblur":
                            C = ri;
                            break;
                        case"click":
                            if (n.button === 2) break e;
                        case"auxclick":
                        case"dblclick":
                        case"mousedown":
                        case"mousemove":
                        case"mouseup":
                        case"mouseout":
                        case"mouseover":
                        case"contextmenu":
                            C = vu;
                            break;
                        case"drag":
                        case"dragend":
                        case"dragenter":
                        case"dragexit":
                        case"dragleave":
                        case"dragover":
                        case"dragstart":
                        case"drop":
                            C = ac;
                            break;
                        case"touchcancel":
                        case"touchend":
                        case"touchmove":
                        case"touchstart":
                            C = Cc;
                            break;
                        case Du:
                        case Mu:
                        case Fu:
                            C = dc;
                            break;
                        case Au:
                            C = Nc;
                            break;
                        case"scroll":
                            C = uc;
                            break;
                        case"wheel":
                            C = Lc;
                            break;
                        case"copy":
                        case"cut":
                        case"paste":
                            C = mc;
                            break;
                        case"gotpointercapture":
                        case"lostpointercapture":
                        case"pointercancel":
                        case"pointerdown":
                        case"pointermove":
                        case"pointerout":
                        case"pointerover":
                        case"pointerup":
                            C = gu
                    }
                    var L = (t & 4) !== 0, ve = !L && e === "scroll", d = L ? v !== null ? v + "Capture" : null : v;
                    L = [];
                    for (var a = m, p; a !== null;) {
                        p = a;
                        var S = p.stateNode;
                        if (p.tag === 5 && S !== null && (p = S, d !== null && (S = Mn(a, d), S != null && L.push(nr(a, S, p)))), ve) break;
                        a = a.return
                    }
                    0 < L.length && (v = new C(v, P, null, n, g), w.push({event: v, listeners: L}))
                }
            }
            if ((t & 7) === 0) {
                e:{
                    if (v = e === "mouseover" || e === "pointerover", C = e === "mouseout" || e === "pointerout", v && n !== Al && (P = n.relatedTarget || n.fromElement) && (Zt(P) || P[kt])) break e;
                    if ((C || v) && (v = g.window === g ? g : (v = g.ownerDocument) ? v.defaultView || v.parentWindow : window, C ? (P = n.relatedTarget || n.toElement, C = m, P = P ? Zt(P) : null, P !== null && (ve = Gt(P), P !== ve || P.tag !== 5 && P.tag !== 6) && (P = null)) : (C = null, P = m), C !== P)) {
                        if (L = vu, S = "onMouseLeave", d = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (L = gu, S = "onPointerLeave", d = "onPointerEnter", a = "pointer"), ve = C == null ? v : wn(C), p = P == null ? v : wn(P), v = new L(S, a + "leave", C, n, g), v.target = ve, v.relatedTarget = p, S = null, Zt(g) === m && (L = new L(d, a + "enter", P, n, g), L.target = p, L.relatedTarget = ve, S = L), ve = S, C && P) t:{
                            for (L = C, d = P, a = 0, p = L; p; p = yn(p)) a++;
                            for (p = 0, S = d; S; S = yn(S)) p++;
                            for (; 0 < a - p;) L = yn(L), a--;
                            for (; 0 < p - a;) d = yn(d), p--;
                            for (; a--;) {
                                if (L === d || d !== null && L === d.alternate) break t;
                                L = yn(L), d = yn(d)
                            }
                            L = null
                        } else L = null;
                        C !== null && Qu(w, v, C, L, !1), P !== null && ve !== null && Qu(w, ve, P, L, !0)
                    }
                }
                e:{
                    if (v = m ? wn(m) : window, C = v.nodeName && v.nodeName.toLowerCase(), C === "select" || C === "input" && v.type === "file") var z = Oc; else if (Cu(v)) if (Nu) z = Ac; else {
                        z = Mc;
                        var T = Dc
                    } else (C = v.nodeName) && C.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (z = Fc);
                    if (z && (z = z(e, m))) {
                        _u(w, z, n, g);
                        break e
                    }
                    T && T(e, v, m), e === "focusout" && (T = v._wrapperState) && T.controlled && v.type === "number" && Il(v, "number", v.value)
                }
                switch (T = m ? wn(m) : window, e) {
                    case"focusin":
                        (Cu(T) || T.contentEditable === "true") && (hn = T, ai = m, bn = null);
                        break;
                    case"focusout":
                        bn = ai = hn = null;
                        break;
                    case"mousedown":
                        ci = !0;
                        break;
                    case"contextmenu":
                    case"mouseup":
                    case"dragend":
                        ci = !1, Iu(w, n, g);
                        break;
                    case"selectionchange":
                        if (Vc) break;
                    case"keydown":
                    case"keyup":
                        Iu(w, n, g)
                }
                var j;
                if (ii) e:{
                    switch (e) {
                        case"compositionstart":
                            var I = "onCompositionStart";
                            break e;
                        case"compositionend":
                            I = "onCompositionEnd";
                            break e;
                        case"compositionupdate":
                            I = "onCompositionUpdate";
                            break e
                    }
                    I = void 0
                } else mn ? xu(e, n) && (I = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (I = "onCompositionStart");
                I && (wu && n.locale !== "ko" && (mn || I !== "onCompositionStart" ? I === "onCompositionEnd" && mn && (j = mu()) : (jt = g, bl = "value" in jt ? jt.value : jt.textContent, mn = !0)), T = Br(m, I), 0 < T.length && (I = new yu(I, e, null, n, g), w.push({
                    event: I,
                    listeners: T
                }), j ? I.data = j : (j = Eu(n), j !== null && (I.data = j)))), (j = zc ? Tc(e, n) : jc(e, n)) && (m = Br(m, "onBeforeInput"), 0 < m.length && (g = new yu("onBeforeInput", "beforeinput", null, n, g), w.push({
                    event: g,
                    listeners: m
                }), g.data = j))
            }
            Bu(w, t)
        })
    }

    function nr(e, t, n) {
        return {instance: e, listener: t, currentTarget: n}
    }

    function Br(e, t) {
        for (var n = t + "Capture", r = []; e !== null;) {
            var l = e, i = l.stateNode;
            l.tag === 5 && i !== null && (l = i, i = Mn(e, n), i != null && r.unshift(nr(e, i, l)), i = Mn(e, t), i != null && r.push(nr(e, i, l))), e = e.return
        }
        return r
    }

    function yn(e) {
        if (e === null) return null;
        do e = e.return; while (e && e.tag !== 5);
        return e || null
    }

    function Qu(e, t, n, r, l) {
        for (var i = t._reactName, o = []; n !== null && n !== r;) {
            var u = n, s = u.alternate, m = u.stateNode;
            if (s !== null && s === r) break;
            u.tag === 5 && m !== null && (u = m, l ? (s = Mn(n, i), s != null && o.unshift(nr(n, s, u))) : l || (s = Mn(n, i), s != null && o.push(nr(n, s, u)))), n = n.return
        }
        o.length !== 0 && e.push({event: t, listeners: o})
    }

    var Kc = /\r\n?/g, Yc = /\u0000|\uFFFD/g;

    function Ku(e) {
        return (typeof e == "string" ? e : "" + e).replace(Kc, `
`).replace(Yc, "")
    }

    function Wr(e, t, n) {
        if (t = Ku(t), Ku(e) !== t && n) throw Error(c(425))
    }

    function Qr() {
    }

    var vi = null, yi = null;

    function gi(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }

    var wi = typeof setTimeout == "function" ? setTimeout : void 0,
        Xc = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Yu = typeof Promise == "function" ? Promise : void 0,
        Gc = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yu < "u" ? function (e) {
            return Yu.resolve(null).then(e).catch(Zc)
        } : wi;

    function Zc(e) {
        setTimeout(function () {
            throw e
        })
    }

    function ki(e, t) {
        var n = t, r = 0;
        do {
            var l = n.nextSibling;
            if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
                if (r === 0) {
                    e.removeChild(l), Kn(t);
                    return
                }
                r--
            } else n !== "$" && n !== "$?" && n !== "$!" || r++;
            n = l
        } while (n);
        Kn(t)
    }

    function It(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3) break;
            if (t === 8) {
                if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
                if (t === "/$") return null
            }
        }
        return e
    }

    function Xu(e) {
        e = e.previousSibling;
        for (var t = 0; e;) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === "$" || n === "$!" || n === "$?") {
                    if (t === 0) return e;
                    t--
                } else n === "/$" && t++
            }
            e = e.previousSibling
        }
        return null
    }

    var gn = Math.random().toString(36).slice(2), ht = "__reactFiber$" + gn, rr = "__reactProps$" + gn,
        kt = "__reactContainer$" + gn, Si = "__reactEvents$" + gn, Jc = "__reactListeners$" + gn,
        qc = "__reactHandles$" + gn;

    function Zt(e) {
        var t = e[ht];
        if (t) return t;
        for (var n = e.parentNode; n;) {
            if (t = n[kt] || n[ht]) {
                if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xu(e); e !== null;) {
                    if (n = e[ht]) return n;
                    e = Xu(e)
                }
                return t
            }
            e = n, n = e.parentNode
        }
        return null
    }

    function lr(e) {
        return e = e[ht] || e[kt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }

    function wn(e) {
        if (e.tag === 5 || e.tag === 6) return e.stateNode;
        throw Error(c(33))
    }

    function Kr(e) {
        return e[rr] || null
    }

    var xi = [], kn = -1;

    function Ot(e) {
        return {current: e}
    }

    function le(e) {
        0 > kn || (e.current = xi[kn], xi[kn] = null, kn--)
    }

    function ne(e, t) {
        kn++, xi[kn] = e.current, e.current = t
    }

    var Dt = {}, Re = Ot(Dt), Ae = Ot(!1), Jt = Dt;

    function Sn(e, t) {
        var n = e.type.contextTypes;
        if (!n) return Dt;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
        var l = {}, i;
        for (i in n) l[i] = t[i];
        return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l
    }

    function $e(e) {
        return e = e.childContextTypes, e != null
    }

    function Yr() {
        le(Ae), le(Re)
    }

    function Gu(e, t, n) {
        if (Re.current !== Dt) throw Error(c(168));
        ne(Re, t), ne(Ae, n)
    }

    function Zu(e, t, n) {
        var r = e.stateNode;
        if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
        r = r.getChildContext();
        for (var l in r) if (!(l in t)) throw Error(c(108, te(e) || "Unknown", l));
        return N({}, n, r)
    }

    function Xr(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Dt, Jt = Re.current, ne(Re, e), ne(Ae, Ae.current), !0
    }

    function Ju(e, t, n) {
        var r = e.stateNode;
        if (!r) throw Error(c(169));
        n ? (e = Zu(e, t, Jt), r.__reactInternalMemoizedMergedChildContext = e, le(Ae), le(Re), ne(Re, e)) : le(Ae), ne(Ae, n)
    }

    var St = null, Gr = !1, Ei = !1;

    function qu(e) {
        St === null ? St = [e] : St.push(e)
    }

    function bc(e) {
        Gr = !0, qu(e)
    }

    function Mt() {
        if (!Ei && St !== null) {
            Ei = !0;
            var e = 0, t = b;
            try {
                var n = St;
                for (b = 1; e < n.length; e++) {
                    var r = n[e];
                    do r = r(!0); while (r !== null)
                }
                St = null, Gr = !1
            } catch (l) {
                throw St !== null && (St = St.slice(e + 1)), eu(Ql, Mt), l
            } finally {
                b = t, Ei = !1
            }
        }
        return null
    }

    var xn = [], En = 0, Zr = null, Jr = 0, Je = [], qe = 0, qt = null, xt = 1, Et = "";

    function bt(e, t) {
        xn[En++] = Jr, xn[En++] = Zr, Zr = e, Jr = t
    }

    function bu(e, t, n) {
        Je[qe++] = xt, Je[qe++] = Et, Je[qe++] = qt, qt = e;
        var r = xt;
        e = Et;
        var l = 32 - lt(r) - 1;
        r &= ~(1 << l), n += 1;
        var i = 32 - lt(t) + l;
        if (30 < i) {
            var o = l - l % 5;
            i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, xt = 1 << 32 - lt(t) + l | n << l | r, Et = i + e
        } else xt = 1 << i | n << l | r, Et = e
    }

    function Ci(e) {
        e.return !== null && (bt(e, 1), bu(e, 1, 0))
    }

    function _i(e) {
        for (; e === Zr;) Zr = xn[--En], xn[En] = null, Jr = xn[--En], xn[En] = null;
        for (; e === qt;) qt = Je[--qe], Je[qe] = null, Et = Je[--qe], Je[qe] = null, xt = Je[--qe], Je[qe] = null
    }

    var Xe = null, Ge = null, se = !1, ot = null;

    function es(e, t) {
        var n = nt(5, null, null, 0);
        n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
    }

    function ts(e, t) {
        switch (e.tag) {
            case 5:
                var n = e.type;
                return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Xe = e, Ge = It(t.firstChild), !0) : !1;
            case 6:
                return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Xe = e, Ge = null, !0) : !1;
            case 13:
                return t = t.nodeType !== 8 ? null : t, t !== null ? (n = qt !== null ? {
                    id: xt,
                    overflow: Et
                } : null, e.memoizedState = {
                    dehydrated: t,
                    treeContext: n,
                    retryLane: 1073741824
                }, n = nt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Xe = e, Ge = null, !0) : !1;
            default:
                return !1
        }
    }

    function Ni(e) {
        return (e.mode & 1) !== 0 && (e.flags & 128) === 0
    }

    function Pi(e) {
        if (se) {
            var t = Ge;
            if (t) {
                var n = t;
                if (!ts(e, t)) {
                    if (Ni(e)) throw Error(c(418));
                    t = It(n.nextSibling);
                    var r = Xe;
                    t && ts(e, t) ? es(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, Xe = e)
                }
            } else {
                if (Ni(e)) throw Error(c(418));
                e.flags = e.flags & -4097 | 2, se = !1, Xe = e
            }
        }
    }

    function ns(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
        Xe = e
    }

    function qr(e) {
        if (e !== Xe) return !1;
        if (!se) return ns(e), se = !0, !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !gi(e.type, e.memoizedProps)), t && (t = Ge)) {
            if (Ni(e)) throw rs(), Error(c(418));
            for (; t;) es(e, t), t = It(t.nextSibling)
        }
        if (ns(e), e.tag === 13) {
            if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
            e:{
                for (e = e.nextSibling, t = 0; e;) {
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === "/$") {
                            if (t === 0) {
                                Ge = It(e.nextSibling);
                                break e
                            }
                            t--
                        } else n !== "$" && n !== "$!" && n !== "$?" || t++
                    }
                    e = e.nextSibling
                }
                Ge = null
            }
        } else Ge = Xe ? It(e.stateNode.nextSibling) : null;
        return !0
    }

    function rs() {
        for (var e = Ge; e;) e = It(e.nextSibling)
    }

    function Cn() {
        Ge = Xe = null, se = !1
    }

    function Li(e) {
        ot === null ? ot = [e] : ot.push(e)
    }

    var ef = F.ReactCurrentBatchConfig;

    function ir(e, t, n) {
        if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
            if (n._owner) {
                if (n = n._owner, n) {
                    if (n.tag !== 1) throw Error(c(309));
                    var r = n.stateNode
                }
                if (!r) throw Error(c(147, e));
                var l = r, i = "" + e;
                return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function (o) {
                    var u = l.refs;
                    o === null ? delete u[i] : u[i] = o
                }, t._stringRef = i, t)
            }
            if (typeof e != "string") throw Error(c(284));
            if (!n._owner) throw Error(c(290, e))
        }
        return e
    }

    function br(e, t) {
        throw e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
    }

    function ls(e) {
        var t = e._init;
        return t(e._payload)
    }

    function is(e) {
        function t(d, a) {
            if (e) {
                var p = d.deletions;
                p === null ? (d.deletions = [a], d.flags |= 16) : p.push(a)
            }
        }

        function n(d, a) {
            if (!e) return null;
            for (; a !== null;) t(d, a), a = a.sibling;
            return null
        }

        function r(d, a) {
            for (d = new Map; a !== null;) a.key !== null ? d.set(a.key, a) : d.set(a.index, a), a = a.sibling;
            return d
        }

        function l(d, a) {
            return d = Qt(d, a), d.index = 0, d.sibling = null, d
        }

        function i(d, a, p) {
            return d.index = p, e ? (p = d.alternate, p !== null ? (p = p.index, p < a ? (d.flags |= 2, a) : p) : (d.flags |= 2, a)) : (d.flags |= 1048576, a)
        }

        function o(d) {
            return e && d.alternate === null && (d.flags |= 2), d
        }

        function u(d, a, p, S) {
            return a === null || a.tag !== 6 ? (a = ko(p, d.mode, S), a.return = d, a) : (a = l(a, p), a.return = d, a)
        }

        function s(d, a, p, S) {
            var z = p.type;
            return z === me ? g(d, a, p.props.children, S, p.key) : a !== null && (a.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Fe && ls(z) === a.type) ? (S = l(a, p.props), S.ref = ir(d, a, p), S.return = d, S) : (S = El(p.type, p.key, p.props, null, d.mode, S), S.ref = ir(d, a, p), S.return = d, S)
        }

        function m(d, a, p, S) {
            return a === null || a.tag !== 4 || a.stateNode.containerInfo !== p.containerInfo || a.stateNode.implementation !== p.implementation ? (a = So(p, d.mode, S), a.return = d, a) : (a = l(a, p.children || []), a.return = d, a)
        }

        function g(d, a, p, S, z) {
            return a === null || a.tag !== 7 ? (a = sn(p, d.mode, S, z), a.return = d, a) : (a = l(a, p), a.return = d, a)
        }

        function w(d, a, p) {
            if (typeof a == "string" && a !== "" || typeof a == "number") return a = ko("" + a, d.mode, p), a.return = d, a;
            if (typeof a == "object" && a !== null) {
                switch (a.$$typeof) {
                    case ke:
                        return p = El(a.type, a.key, a.props, null, d.mode, p), p.ref = ir(d, null, a), p.return = d, p;
                    case oe:
                        return a = So(a, d.mode, p), a.return = d, a;
                    case Fe:
                        var S = a._init;
                        return w(d, S(a._payload), p)
                }
                if (In(a) || U(a)) return a = sn(a, d.mode, p, null), a.return = d, a;
                br(d, a)
            }
            return null
        }

        function v(d, a, p, S) {
            var z = a !== null ? a.key : null;
            if (typeof p == "string" && p !== "" || typeof p == "number") return z !== null ? null : u(d, a, "" + p, S);
            if (typeof p == "object" && p !== null) {
                switch (p.$$typeof) {
                    case ke:
                        return p.key === z ? s(d, a, p, S) : null;
                    case oe:
                        return p.key === z ? m(d, a, p, S) : null;
                    case Fe:
                        return z = p._init, v(d, a, z(p._payload), S)
                }
                if (In(p) || U(p)) return z !== null ? null : g(d, a, p, S, null);
                br(d, p)
            }
            return null
        }

        function C(d, a, p, S, z) {
            if (typeof S == "string" && S !== "" || typeof S == "number") return d = d.get(p) || null, u(a, d, "" + S, z);
            if (typeof S == "object" && S !== null) {
                switch (S.$$typeof) {
                    case ke:
                        return d = d.get(S.key === null ? p : S.key) || null, s(a, d, S, z);
                    case oe:
                        return d = d.get(S.key === null ? p : S.key) || null, m(a, d, S, z);
                    case Fe:
                        var T = S._init;
                        return C(d, a, p, T(S._payload), z)
                }
                if (In(S) || U(S)) return d = d.get(p) || null, g(a, d, S, z, null);
                br(a, S)
            }
            return null
        }

        function P(d, a, p, S) {
            for (var z = null, T = null, j = a, I = a = 0, Ee = null; j !== null && I < p.length; I++) {
                j.index > I ? (Ee = j, j = null) : Ee = j.sibling;
                var X = v(d, j, p[I], S);
                if (X === null) {
                    j === null && (j = Ee);
                    break
                }
                e && j && X.alternate === null && t(d, j), a = i(X, a, I), T === null ? z = X : T.sibling = X, T = X, j = Ee
            }
            if (I === p.length) return n(d, j), se && bt(d, I), z;
            if (j === null) {
                for (; I < p.length; I++) j = w(d, p[I], S), j !== null && (a = i(j, a, I), T === null ? z = j : T.sibling = j, T = j);
                return se && bt(d, I), z
            }
            for (j = r(d, j); I < p.length; I++) Ee = C(j, d, I, p[I], S), Ee !== null && (e && Ee.alternate !== null && j.delete(Ee.key === null ? I : Ee.key), a = i(Ee, a, I), T === null ? z = Ee : T.sibling = Ee, T = Ee);
            return e && j.forEach(function (Kt) {
                return t(d, Kt)
            }), se && bt(d, I), z
        }

        function L(d, a, p, S) {
            var z = U(p);
            if (typeof z != "function") throw Error(c(150));
            if (p = z.call(p), p == null) throw Error(c(151));
            for (var T = z = null, j = a, I = a = 0, Ee = null, X = p.next(); j !== null && !X.done; I++, X = p.next()) {
                j.index > I ? (Ee = j, j = null) : Ee = j.sibling;
                var Kt = v(d, j, X.value, S);
                if (Kt === null) {
                    j === null && (j = Ee);
                    break
                }
                e && j && Kt.alternate === null && t(d, j), a = i(Kt, a, I), T === null ? z = Kt : T.sibling = Kt, T = Kt, j = Ee
            }
            if (X.done) return n(d, j), se && bt(d, I), z;
            if (j === null) {
                for (; !X.done; I++, X = p.next()) X = w(d, X.value, S), X !== null && (a = i(X, a, I), T === null ? z = X : T.sibling = X, T = X);
                return se && bt(d, I), z
            }
            for (j = r(d, j); !X.done; I++, X = p.next()) X = C(j, d, I, X.value, S), X !== null && (e && X.alternate !== null && j.delete(X.key === null ? I : X.key), a = i(X, a, I), T === null ? z = X : T.sibling = X, T = X);
            return e && j.forEach(function (If) {
                return t(d, If)
            }), se && bt(d, I), z
        }

        function ve(d, a, p, S) {
            if (typeof p == "object" && p !== null && p.type === me && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
                switch (p.$$typeof) {
                    case ke:
                        e:{
                            for (var z = p.key, T = a; T !== null;) {
                                if (T.key === z) {
                                    if (z = p.type, z === me) {
                                        if (T.tag === 7) {
                                            n(d, T.sibling), a = l(T, p.props.children), a.return = d, d = a;
                                            break e
                                        }
                                    } else if (T.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Fe && ls(z) === T.type) {
                                        n(d, T.sibling), a = l(T, p.props), a.ref = ir(d, T, p), a.return = d, d = a;
                                        break e
                                    }
                                    n(d, T);
                                    break
                                } else t(d, T);
                                T = T.sibling
                            }
                            p.type === me ? (a = sn(p.props.children, d.mode, S, p.key), a.return = d, d = a) : (S = El(p.type, p.key, p.props, null, d.mode, S), S.ref = ir(d, a, p), S.return = d, d = S)
                        }
                        return o(d);
                    case oe:
                        e:{
                            for (T = p.key; a !== null;) {
                                if (a.key === T) if (a.tag === 4 && a.stateNode.containerInfo === p.containerInfo && a.stateNode.implementation === p.implementation) {
                                    n(d, a.sibling), a = l(a, p.children || []), a.return = d, d = a;
                                    break e
                                } else {
                                    n(d, a);
                                    break
                                } else t(d, a);
                                a = a.sibling
                            }
                            a = So(p, d.mode, S), a.return = d, d = a
                        }
                        return o(d);
                    case Fe:
                        return T = p._init, ve(d, a, T(p._payload), S)
                }
                if (In(p)) return P(d, a, p, S);
                if (U(p)) return L(d, a, p, S);
                br(d, p)
            }
            return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, a !== null && a.tag === 6 ? (n(d, a.sibling), a = l(a, p), a.return = d, d = a) : (n(d, a), a = ko(p, d.mode, S), a.return = d, d = a), o(d)) : n(d, a)
        }

        return ve
    }

    var _n = is(!0), os = is(!1), el = Ot(null), tl = null, Nn = null, Ri = null;

    function zi() {
        Ri = Nn = tl = null
    }

    function Ti(e) {
        var t = el.current;
        le(el), e._currentValue = t
    }

    function ji(e, t, n) {
        for (; e !== null;) {
            var r = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
            e = e.return
        }
    }

    function Pn(e, t) {
        tl = e, Ri = Nn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (He = !0), e.firstContext = null)
    }

    function be(e) {
        var t = e._currentValue;
        if (Ri !== e) if (e = {context: e, memoizedValue: t, next: null}, Nn === null) {
            if (tl === null) throw Error(c(308));
            Nn = e, tl.dependencies = {lanes: 0, firstContext: e}
        } else Nn = Nn.next = e;
        return t
    }

    var en = null;

    function Ui(e) {
        en === null ? en = [e] : en.push(e)
    }

    function us(e, t, n, r) {
        var l = t.interleaved;
        return l === null ? (n.next = n, Ui(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ct(e, r)
    }

    function Ct(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
        return n.tag === 3 ? n.stateNode : null
    }

    var Ft = !1;

    function Ii(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {pending: null, interleaved: null, lanes: 0},
            effects: null
        }
    }

    function ss(e, t) {
        e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
    }

    function _t(e, t) {
        return {eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null}
    }

    function At(e, t, n) {
        var r = e.updateQueue;
        if (r === null) return null;
        if (r = r.shared, (B & 2) !== 0) {
            var l = r.pending;
            return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ct(e, n)
        }
        return l = r.interleaved, l === null ? (t.next = t, Ui(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ct(e, n)
    }

    function nl(e, t, n) {
        if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, Xl(e, n)
        }
    }

    function as(e, t) {
        var n = e.updateQueue, r = e.alternate;
        if (r !== null && (r = r.updateQueue, n === r)) {
            var l = null, i = null;
            if (n = n.firstBaseUpdate, n !== null) {
                do {
                    var o = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    i === null ? l = i = o : i = i.next = o, n = n.next
                } while (n !== null);
                i === null ? l = i = t : i = i.next = t
            } else l = i = t;
            n = {
                baseState: r.baseState,
                firstBaseUpdate: l,
                lastBaseUpdate: i,
                shared: r.shared,
                effects: r.effects
            }, e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
    }

    function rl(e, t, n, r) {
        var l = e.updateQueue;
        Ft = !1;
        var i = l.firstBaseUpdate, o = l.lastBaseUpdate, u = l.shared.pending;
        if (u !== null) {
            l.shared.pending = null;
            var s = u, m = s.next;
            s.next = null, o === null ? i = m : o.next = m, o = s;
            var g = e.alternate;
            g !== null && (g = g.updateQueue, u = g.lastBaseUpdate, u !== o && (u === null ? g.firstBaseUpdate = m : u.next = m, g.lastBaseUpdate = s))
        }
        if (i !== null) {
            var w = l.baseState;
            o = 0, g = m = s = null, u = i;
            do {
                var v = u.lane, C = u.eventTime;
                if ((r & v) === v) {
                    g !== null && (g = g.next = {
                        eventTime: C,
                        lane: 0,
                        tag: u.tag,
                        payload: u.payload,
                        callback: u.callback,
                        next: null
                    });
                    e:{
                        var P = e, L = u;
                        switch (v = t, C = n, L.tag) {
                            case 1:
                                if (P = L.payload, typeof P == "function") {
                                    w = P.call(C, w, v);
                                    break e
                                }
                                w = P;
                                break e;
                            case 3:
                                P.flags = P.flags & -65537 | 128;
                            case 0:
                                if (P = L.payload, v = typeof P == "function" ? P.call(C, w, v) : P, v == null) break e;
                                w = N({}, w, v);
                                break e;
                            case 2:
                                Ft = !0
                        }
                    }
                    u.callback !== null && u.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [u] : v.push(u))
                } else C = {
                    eventTime: C,
                    lane: v,
                    tag: u.tag,
                    payload: u.payload,
                    callback: u.callback,
                    next: null
                }, g === null ? (m = g = C, s = w) : g = g.next = C, o |= v;
                if (u = u.next, u === null) {
                    if (u = l.shared.pending, u === null) break;
                    v = u, u = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null
                }
            } while (!0);
            if (g === null && (s = w), l.baseState = s, l.firstBaseUpdate = m, l.lastBaseUpdate = g, t = l.shared.interleaved, t !== null) {
                l = t;
                do o |= l.lane, l = l.next; while (l !== t)
            } else i === null && (l.shared.lanes = 0);
            rn |= o, e.lanes = o, e.memoizedState = w
        }
    }

    function cs(e, t, n) {
        if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
            var r = e[t], l = r.callback;
            if (l !== null) {
                if (r.callback = null, r = n, typeof l != "function") throw Error(c(191, l));
                l.call(r)
            }
        }
    }

    var or = {}, vt = Ot(or), ur = Ot(or), sr = Ot(or);

    function tn(e) {
        if (e === or) throw Error(c(174));
        return e
    }

    function Oi(e, t) {
        switch (ne(sr, t), ne(ur, e), ne(vt, or), e = t.nodeType, e) {
            case 9:
            case 11:
                t = (t = t.documentElement) ? t.namespaceURI : Dl(null, "");
                break;
            default:
                e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Dl(t, e)
        }
        le(vt), ne(vt, t)
    }

    function Ln() {
        le(vt), le(ur), le(sr)
    }

    function fs(e) {
        tn(sr.current);
        var t = tn(vt.current), n = Dl(t, e.type);
        t !== n && (ne(ur, e), ne(vt, n))
    }

    function Di(e) {
        ur.current === e && (le(vt), le(ur))
    }

    var ce = Ot(0);

    function ll(e) {
        for (var t = e; t !== null;) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if ((t.flags & 128) !== 0) return t
            } else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === e) break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) return null;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        return null
    }

    var Mi = [];

    function Fi() {
        for (var e = 0; e < Mi.length; e++) Mi[e]._workInProgressVersionPrimary = null;
        Mi.length = 0
    }

    var il = F.ReactCurrentDispatcher, Ai = F.ReactCurrentBatchConfig, nn = 0, fe = null, ge = null, Se = null, ol = !1,
        ar = !1, cr = 0, tf = 0;

    function ze() {
        throw Error(c(321))
    }

    function $i(e, t) {
        if (t === null) return !1;
        for (var n = 0; n < t.length && n < e.length; n++) if (!it(e[n], t[n])) return !1;
        return !0
    }

    function Hi(e, t, n, r, l, i) {
        if (nn = i, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, il.current = e === null || e.memoizedState === null ? of : uf, e = n(r, l), ar) {
            i = 0;
            do {
                if (ar = !1, cr = 0, 25 <= i) throw Error(c(301));
                i += 1, Se = ge = null, t.updateQueue = null, il.current = sf, e = n(r, l)
            } while (ar)
        }
        if (il.current = al, t = ge !== null && ge.next !== null, nn = 0, Se = ge = fe = null, ol = !1, t) throw Error(c(300));
        return e
    }

    function Vi() {
        var e = cr !== 0;
        return cr = 0, e
    }

    function yt() {
        var e = {memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null};
        return Se === null ? fe.memoizedState = Se = e : Se = Se.next = e, Se
    }

    function et() {
        if (ge === null) {
            var e = fe.alternate;
            e = e !== null ? e.memoizedState : null
        } else e = ge.next;
        var t = Se === null ? fe.memoizedState : Se.next;
        if (t !== null) Se = t, ge = e; else {
            if (e === null) throw Error(c(310));
            ge = e, e = {
                memoizedState: ge.memoizedState,
                baseState: ge.baseState,
                baseQueue: ge.baseQueue,
                queue: ge.queue,
                next: null
            }, Se === null ? fe.memoizedState = Se = e : Se = Se.next = e
        }
        return Se
    }

    function fr(e, t) {
        return typeof t == "function" ? t(e) : t
    }

    function Bi(e) {
        var t = et(), n = t.queue;
        if (n === null) throw Error(c(311));
        n.lastRenderedReducer = e;
        var r = ge, l = r.baseQueue, i = n.pending;
        if (i !== null) {
            if (l !== null) {
                var o = l.next;
                l.next = i.next, i.next = o
            }
            r.baseQueue = l = i, n.pending = null
        }
        if (l !== null) {
            i = l.next, r = r.baseState;
            var u = o = null, s = null, m = i;
            do {
                var g = m.lane;
                if ((nn & g) === g) s !== null && (s = s.next = {
                    lane: 0,
                    action: m.action,
                    hasEagerState: m.hasEagerState,
                    eagerState: m.eagerState,
                    next: null
                }), r = m.hasEagerState ? m.eagerState : e(r, m.action); else {
                    var w = {
                        lane: g,
                        action: m.action,
                        hasEagerState: m.hasEagerState,
                        eagerState: m.eagerState,
                        next: null
                    };
                    s === null ? (u = s = w, o = r) : s = s.next = w, fe.lanes |= g, rn |= g
                }
                m = m.next
            } while (m !== null && m !== i);
            s === null ? o = r : s.next = u, it(r, t.memoizedState) || (He = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = s, n.lastRenderedState = r
        }
        if (e = n.interleaved, e !== null) {
            l = e;
            do i = l.lane, fe.lanes |= i, rn |= i, l = l.next; while (l !== e)
        } else l === null && (n.lanes = 0);
        return [t.memoizedState, n.dispatch]
    }

    function Wi(e) {
        var t = et(), n = t.queue;
        if (n === null) throw Error(c(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch, l = n.pending, i = t.memoizedState;
        if (l !== null) {
            n.pending = null;
            var o = l = l.next;
            do i = e(i, o.action), o = o.next; while (o !== l);
            it(i, t.memoizedState) || (He = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i
        }
        return [i, r]
    }

    function ds() {
    }

    function ps(e, t) {
        var n = fe, r = et(), l = t(), i = !it(r.memoizedState, l);
        if (i && (r.memoizedState = l, He = !0), r = r.queue, Qi(vs.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Se !== null && Se.memoizedState.tag & 1) {
            if (n.flags |= 2048, dr(9, hs.bind(null, n, r, l, t), void 0, null), xe === null) throw Error(c(349));
            (nn & 30) !== 0 || ms(n, t, l)
        }
        return l
    }

    function ms(e, t, n) {
        e.flags |= 16384, e = {getSnapshot: t, value: n}, t = fe.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, fe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
    }

    function hs(e, t, n, r) {
        t.value = n, t.getSnapshot = r, ys(t) && gs(e)
    }

    function vs(e, t, n) {
        return n(function () {
            ys(t) && gs(e)
        })
    }

    function ys(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !it(e, n)
        } catch {
            return !0
        }
    }

    function gs(e) {
        var t = Ct(e, 1);
        t !== null && ct(t, e, 1, -1)
    }

    function ws(e) {
        var t = yt();
        return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: fr,
            lastRenderedState: e
        }, t.queue = e, e = e.dispatch = lf.bind(null, fe, e), [t.memoizedState, e]
    }

    function dr(e, t, n, r) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: r,
            next: null
        }, t = fe.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, fe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
    }

    function ks() {
        return et().memoizedState
    }

    function ul(e, t, n, r) {
        var l = yt();
        fe.flags |= e, l.memoizedState = dr(1 | t, n, void 0, r === void 0 ? null : r)
    }

    function sl(e, t, n, r) {
        var l = et();
        r = r === void 0 ? null : r;
        var i = void 0;
        if (ge !== null) {
            var o = ge.memoizedState;
            if (i = o.destroy, r !== null && $i(r, o.deps)) {
                l.memoizedState = dr(t, n, i, r);
                return
            }
        }
        fe.flags |= e, l.memoizedState = dr(1 | t, n, i, r)
    }

    function Ss(e, t) {
        return ul(8390656, 8, e, t)
    }

    function Qi(e, t) {
        return sl(2048, 8, e, t)
    }

    function xs(e, t) {
        return sl(4, 2, e, t)
    }

    function Es(e, t) {
        return sl(4, 4, e, t)
    }

    function Cs(e, t) {
        if (typeof t == "function") return e = e(), t(e), function () {
            t(null)
        };
        if (t != null) return e = e(), t.current = e, function () {
            t.current = null
        }
    }

    function _s(e, t, n) {
        return n = n != null ? n.concat([e]) : null, sl(4, 4, Cs.bind(null, t, e), n)
    }

    function Ki() {
    }

    function Ns(e, t) {
        var n = et();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && $i(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
    }

    function Ps(e, t) {
        var n = et();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && $i(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
    }

    function Ls(e, t, n) {
        return (nn & 21) === 0 ? (e.baseState && (e.baseState = !1, He = !0), e.memoizedState = n) : (it(n, t) || (n = lu(), fe.lanes |= n, rn |= n, e.baseState = !0), t)
    }

    function nf(e, t) {
        var n = b;
        b = n !== 0 && 4 > n ? n : 4, e(!0);
        var r = Ai.transition;
        Ai.transition = {};
        try {
            e(!1), t()
        } finally {
            b = n, Ai.transition = r
        }
    }

    function Rs() {
        return et().memoizedState
    }

    function rf(e, t, n) {
        var r = Bt(e);
        if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, zs(e)) Ts(t, n); else if (n = us(e, t, n, r), n !== null) {
            var l = Ie();
            ct(n, e, r, l), js(n, t, r)
        }
    }

    function lf(e, t, n) {
        var r = Bt(e), l = {lane: r, action: n, hasEagerState: !1, eagerState: null, next: null};
        if (zs(e)) Ts(t, l); else {
            var i = e.alternate;
            if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
                var o = t.lastRenderedState, u = i(o, n);
                if (l.hasEagerState = !0, l.eagerState = u, it(u, o)) {
                    var s = t.interleaved;
                    s === null ? (l.next = l, Ui(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
                    return
                }
            } catch {
            } finally {
            }
            n = us(e, t, l, r), n !== null && (l = Ie(), ct(n, e, r, l), js(n, t, r))
        }
    }

    function zs(e) {
        var t = e.alternate;
        return e === fe || t !== null && t === fe
    }

    function Ts(e, t) {
        ar = ol = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function js(e, t, n) {
        if ((n & 4194240) !== 0) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, Xl(e, n)
        }
    }

    var al = {
        readContext: be,
        useCallback: ze,
        useContext: ze,
        useEffect: ze,
        useImperativeHandle: ze,
        useInsertionEffect: ze,
        useLayoutEffect: ze,
        useMemo: ze,
        useReducer: ze,
        useRef: ze,
        useState: ze,
        useDebugValue: ze,
        useDeferredValue: ze,
        useTransition: ze,
        useMutableSource: ze,
        useSyncExternalStore: ze,
        useId: ze,
        unstable_isNewReconciler: !1
    }, of = {
        readContext: be, useCallback: function (e, t) {
            return yt().memoizedState = [e, t === void 0 ? null : t], e
        }, useContext: be, useEffect: Ss, useImperativeHandle: function (e, t, n) {
            return n = n != null ? n.concat([e]) : null, ul(4194308, 4, Cs.bind(null, t, e), n)
        }, useLayoutEffect: function (e, t) {
            return ul(4194308, 4, e, t)
        }, useInsertionEffect: function (e, t) {
            return ul(4, 2, e, t)
        }, useMemo: function (e, t) {
            var n = yt();
            return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e
        }, useReducer: function (e, t, n) {
            var r = yt();
            return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            }, r.queue = e, e = e.dispatch = rf.bind(null, fe, e), [r.memoizedState, e]
        }, useRef: function (e) {
            var t = yt();
            return e = {current: e}, t.memoizedState = e
        }, useState: ws, useDebugValue: Ki, useDeferredValue: function (e) {
            return yt().memoizedState = e
        }, useTransition: function () {
            var e = ws(!1), t = e[0];
            return e = nf.bind(null, e[1]), yt().memoizedState = e, [t, e]
        }, useMutableSource: function () {
        }, useSyncExternalStore: function (e, t, n) {
            var r = fe, l = yt();
            if (se) {
                if (n === void 0) throw Error(c(407));
                n = n()
            } else {
                if (n = t(), xe === null) throw Error(c(349));
                (nn & 30) !== 0 || ms(r, t, n)
            }
            l.memoizedState = n;
            var i = {value: n, getSnapshot: t};
            return l.queue = i, Ss(vs.bind(null, r, i, e), [e]), r.flags |= 2048, dr(9, hs.bind(null, r, i, n, t), void 0, null), n
        }, useId: function () {
            var e = yt(), t = xe.identifierPrefix;
            if (se) {
                var n = Et, r = xt;
                n = (r & ~(1 << 32 - lt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = cr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = tf++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        }, unstable_isNewReconciler: !1
    }, uf = {
        readContext: be,
        useCallback: Ns,
        useContext: be,
        useEffect: Qi,
        useImperativeHandle: _s,
        useInsertionEffect: xs,
        useLayoutEffect: Es,
        useMemo: Ps,
        useReducer: Bi,
        useRef: ks,
        useState: function () {
            return Bi(fr)
        },
        useDebugValue: Ki,
        useDeferredValue: function (e) {
            var t = et();
            return Ls(t, ge.memoizedState, e)
        },
        useTransition: function () {
            var e = Bi(fr)[0], t = et().memoizedState;
            return [e, t]
        },
        useMutableSource: ds,
        useSyncExternalStore: ps,
        useId: Rs,
        unstable_isNewReconciler: !1
    }, sf = {
        readContext: be,
        useCallback: Ns,
        useContext: be,
        useEffect: Qi,
        useImperativeHandle: _s,
        useInsertionEffect: xs,
        useLayoutEffect: Es,
        useMemo: Ps,
        useReducer: Wi,
        useRef: ks,
        useState: function () {
            return Wi(fr)
        },
        useDebugValue: Ki,
        useDeferredValue: function (e) {
            var t = et();
            return ge === null ? t.memoizedState = e : Ls(t, ge.memoizedState, e)
        },
        useTransition: function () {
            var e = Wi(fr)[0], t = et().memoizedState;
            return [e, t]
        },
        useMutableSource: ds,
        useSyncExternalStore: ps,
        useId: Rs,
        unstable_isNewReconciler: !1
    };

    function ut(e, t) {
        if (e && e.defaultProps) {
            t = N({}, t), e = e.defaultProps;
            for (var n in e) t[n] === void 0 && (t[n] = e[n]);
            return t
        }
        return t
    }

    function Yi(e, t, n, r) {
        t = e.memoizedState, n = n(r, t), n = n == null ? t : N({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
    }

    var cl = {
        isMounted: function (e) {
            return (e = e._reactInternals) ? Gt(e) === e : !1
        }, enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = Ie(), l = Bt(e), i = _t(r, l);
            i.payload = t, n != null && (i.callback = n), t = At(e, i, l), t !== null && (ct(t, e, l, r), nl(t, e, l))
        }, enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = Ie(), l = Bt(e), i = _t(r, l);
            i.tag = 1, i.payload = t, n != null && (i.callback = n), t = At(e, i, l), t !== null && (ct(t, e, l, r), nl(t, e, l))
        }, enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = Ie(), r = Bt(e), l = _t(n, r);
            l.tag = 2, t != null && (l.callback = t), t = At(e, l, r), t !== null && (ct(t, e, r, n), nl(t, e, r))
        }
    };

    function Us(e, t, n, r, l, i, o) {
        return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !qn(n, r) || !qn(l, i) : !0
    }

    function Is(e, t, n) {
        var r = !1, l = Dt, i = t.contextType;
        return typeof i == "object" && i !== null ? i = be(i) : (l = $e(t) ? Jt : Re.current, r = t.contextTypes, i = (r = r != null) ? Sn(e, l) : Dt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = cl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t
    }

    function Os(e, t, n, r) {
        e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cl.enqueueReplaceState(t, t.state, null)
    }

    function Xi(e, t, n, r) {
        var l = e.stateNode;
        l.props = n, l.state = e.memoizedState, l.refs = {}, Ii(e);
        var i = t.contextType;
        typeof i == "object" && i !== null ? l.context = be(i) : (i = $e(t) ? Jt : Re.current, l.context = Sn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Yi(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && cl.enqueueReplaceState(l, l.state, null), rl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308)
    }

    function Rn(e, t) {
        try {
            var n = "", r = t;
            do n += K(r), r = r.return; while (r);
            var l = n
        } catch (i) {
            l = `
Error generating stack: ` + i.message + `
` + i.stack
        }
        return {value: e, source: t, stack: l, digest: null}
    }

    function Gi(e, t, n) {
        return {value: e, source: null, stack: n ?? null, digest: t ?? null}
    }

    function Zi(e, t) {
        try {
            console.error(t.value)
        } catch (n) {
            setTimeout(function () {
                throw n
            })
        }
    }

    var af = typeof WeakMap == "function" ? WeakMap : Map;

    function Ds(e, t, n) {
        n = _t(-1, n), n.tag = 3, n.payload = {element: null};
        var r = t.value;
        return n.callback = function () {
            yl || (yl = !0, fo = r), Zi(e, t)
        }, n
    }

    function Ms(e, t, n) {
        n = _t(-1, n), n.tag = 3;
        var r = e.type.getDerivedStateFromError;
        if (typeof r == "function") {
            var l = t.value;
            n.payload = function () {
                return r(l)
            }, n.callback = function () {
                Zi(e, t)
            }
        }
        var i = e.stateNode;
        return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function () {
            Zi(e, t), typeof r != "function" && (Ht === null ? Ht = new Set([this]) : Ht.add(this));
            var o = t.stack;
            this.componentDidCatch(t.value, {componentStack: o !== null ? o : ""})
        }), n
    }

    function Fs(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
            r = e.pingCache = new af;
            var l = new Set;
            r.set(t, l)
        } else l = r.get(t), l === void 0 && (l = new Set, r.set(t, l));
        l.has(n) || (l.add(n), e = Ef.bind(null, e, t, n), t.then(e, e))
    }

    function As(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
            e = e.return
        } while (e !== null);
        return null
    }

    function $s(e, t, n, r, l) {
        return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = _t(-1, 1), t.tag = 2, At(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e)
    }

    var cf = F.ReactCurrentOwner, He = !1;

    function Ue(e, t, n, r) {
        t.child = e === null ? os(t, null, n, r) : _n(t, e.child, n, r)
    }

    function Hs(e, t, n, r, l) {
        n = n.render;
        var i = t.ref;
        return Pn(t, l), r = Hi(e, t, n, r, i, l), n = Vi(), e !== null && !He ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Nt(e, t, l)) : (se && n && Ci(t), t.flags |= 1, Ue(e, t, r, l), t.child)
    }

    function Vs(e, t, n, r, l) {
        if (e === null) {
            var i = n.type;
            return typeof i == "function" && !wo(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Bs(e, t, i, r, l)) : (e = El(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e)
        }
        if (i = e.child, (e.lanes & l) === 0) {
            var o = i.memoizedProps;
            if (n = n.compare, n = n !== null ? n : qn, n(o, r) && e.ref === t.ref) return Nt(e, t, l)
        }
        return t.flags |= 1, e = Qt(i, r), e.ref = t.ref, e.return = t, t.child = e
    }

    function Bs(e, t, n, r, l) {
        if (e !== null) {
            var i = e.memoizedProps;
            if (qn(i, r) && e.ref === t.ref) if (He = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (He = !0); else return t.lanes = e.lanes, Nt(e, t, l)
        }
        return Ji(e, t, n, r, l)
    }

    function Ws(e, t, n) {
        var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
        if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, ne(Tn, Ze), Ze |= n; else {
            if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, ne(Tn, Ze), Ze |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = i !== null ? i.baseLanes : n, ne(Tn, Ze), Ze |= r
        } else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, ne(Tn, Ze), Ze |= r;
        return Ue(e, t, l, n), t.child
    }

    function Qs(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
    }

    function Ji(e, t, n, r, l) {
        var i = $e(n) ? Jt : Re.current;
        return i = Sn(t, i), Pn(t, l), n = Hi(e, t, n, r, i, l), r = Vi(), e !== null && !He ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Nt(e, t, l)) : (se && r && Ci(t), t.flags |= 1, Ue(e, t, n, l), t.child)
    }

    function Ks(e, t, n, r, l) {
        if ($e(n)) {
            var i = !0;
            Xr(t)
        } else i = !1;
        if (Pn(t, l), t.stateNode === null) dl(e, t), Is(t, n, r), Xi(t, n, r, l), r = !0; else if (e === null) {
            var o = t.stateNode, u = t.memoizedProps;
            o.props = u;
            var s = o.context, m = n.contextType;
            typeof m == "object" && m !== null ? m = be(m) : (m = $e(n) ? Jt : Re.current, m = Sn(t, m));
            var g = n.getDerivedStateFromProps,
                w = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function";
            w || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || s !== m) && Os(t, o, r, m), Ft = !1;
            var v = t.memoizedState;
            o.state = v, rl(t, r, o, l), s = t.memoizedState, u !== r || v !== s || Ae.current || Ft ? (typeof g == "function" && (Yi(t, n, g, r), s = t.memoizedState), (u = Ft || Us(t, n, u, r, v, s, m)) ? (w || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), o.props = r, o.state = s, o.context = m, r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
        } else {
            o = t.stateNode, ss(e, t), u = t.memoizedProps, m = t.type === t.elementType ? u : ut(t.type, u), o.props = m, w = t.pendingProps, v = o.context, s = n.contextType, typeof s == "object" && s !== null ? s = be(s) : (s = $e(n) ? Jt : Re.current, s = Sn(t, s));
            var C = n.getDerivedStateFromProps;
            (g = typeof C == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== w || v !== s) && Os(t, o, r, s), Ft = !1, v = t.memoizedState, o.state = v, rl(t, r, o, l);
            var P = t.memoizedState;
            u !== w || v !== P || Ae.current || Ft ? (typeof C == "function" && (Yi(t, n, C, r), P = t.memoizedState), (m = Ft || Us(t, n, m, r, v, P, s) || !1) ? (g || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, P, s), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, P, s)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = P), o.props = r, o.state = P, o.context = s, r = m) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1)
        }
        return qi(e, t, n, r, i, l)
    }

    function qi(e, t, n, r, l, i) {
        Qs(e, t);
        var o = (t.flags & 128) !== 0;
        if (!r && !o) return l && Ju(t, n, !1), Nt(e, t, i);
        r = t.stateNode, cf.current = t;
        var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
        return t.flags |= 1, e !== null && o ? (t.child = _n(t, e.child, null, i), t.child = _n(t, null, u, i)) : Ue(e, t, u, i), t.memoizedState = r.state, l && Ju(t, n, !0), t.child
    }

    function Ys(e) {
        var t = e.stateNode;
        t.pendingContext ? Gu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Gu(e, t.context, !1), Oi(e, t.containerInfo)
    }

    function Xs(e, t, n, r, l) {
        return Cn(), Li(l), t.flags |= 256, Ue(e, t, n, r), t.child
    }

    var bi = {dehydrated: null, treeContext: null, retryLane: 0};

    function eo(e) {
        return {baseLanes: e, cachePool: null, transitions: null}
    }

    function Gs(e, t, n) {
        var r = t.pendingProps, l = ce.current, i = !1, o = (t.flags & 128) !== 0, u;
        if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ne(ce, l & 1), e === null) return Pi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = {
            mode: "hidden",
            children: o
        }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = Cl(o, r, 0, null), e = sn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = eo(n), t.memoizedState = bi, e) : to(t, o));
        if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return ff(e, t, o, r, u, l, n);
        if (i) {
            i = r.fallback, o = t.mode, l = e.child, u = l.sibling;
            var s = {mode: "hidden", children: r.children};
            return (o & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Qt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? i = Qt(u, i) : (i = sn(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? eo(n) : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions
            }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = bi, r
        }
        return i = e.child, e = i.sibling, r = Qt(i, {
            mode: "visible",
            children: r.children
        }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
    }

    function to(e, t) {
        return t = Cl({mode: "visible", children: t}, e.mode, 0, null), t.return = e, e.child = t
    }

    function fl(e, t, n, r) {
        return r !== null && Li(r), _n(t, e.child, null, n), e = to(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function ff(e, t, n, r, l, i, o) {
        if (n) return t.flags & 256 ? (t.flags &= -257, r = Gi(Error(c(422))), fl(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Cl({
            mode: "visible",
            children: r.children
        }, l, 0, null), i = sn(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && _n(t, e.child, null, o), t.child.memoizedState = eo(o), t.memoizedState = bi, i);
        if ((t.mode & 1) === 0) return fl(e, t, o, null);
        if (l.data === "$!") {
            if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
            return r = u, i = Error(c(419)), r = Gi(i, r, void 0), fl(e, t, o, r)
        }
        if (u = (o & e.childLanes) !== 0, He || u) {
            if (r = xe, r !== null) {
                switch (o & -o) {
                    case 4:
                        l = 2;
                        break;
                    case 16:
                        l = 8;
                        break;
                    case 64:
                    case 128:
                    case 256:
                    case 512:
                    case 1024:
                    case 2048:
                    case 4096:
                    case 8192:
                    case 16384:
                    case 32768:
                    case 65536:
                    case 131072:
                    case 262144:
                    case 524288:
                    case 1048576:
                    case 2097152:
                    case 4194304:
                    case 8388608:
                    case 16777216:
                    case 33554432:
                    case 67108864:
                        l = 32;
                        break;
                    case 536870912:
                        l = 268435456;
                        break;
                    default:
                        l = 0
                }
                l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Ct(e, l), ct(r, e, l, -1))
            }
            return go(), r = Gi(Error(c(421))), fl(e, t, o, r)
        }
        return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Cf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Ge = It(l.nextSibling), Xe = t, se = !0, ot = null, e !== null && (Je[qe++] = xt, Je[qe++] = Et, Je[qe++] = qt, xt = e.id, Et = e.overflow, qt = t), t = to(t, r.children), t.flags |= 4096, t)
    }

    function Zs(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        r !== null && (r.lanes |= t), ji(e.return, t, n)
    }

    function no(e, t, n, r, l) {
        var i = e.memoizedState;
        i === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: l
        } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l)
    }

    function Js(e, t, n) {
        var r = t.pendingProps, l = r.revealOrder, i = r.tail;
        if (Ue(e, t, r.children, n), r = ce.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128; else {
            if (e !== null && (e.flags & 128) !== 0) e:for (e = t.child; e !== null;) {
                if (e.tag === 13) e.memoizedState !== null && Zs(e, n, t); else if (e.tag === 19) Zs(e, n, t); else if (e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue
                }
                if (e === t) break e;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) break e;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
            r &= 1
        }
        if (ne(ce, r), (t.mode & 1) === 0) t.memoizedState = null; else switch (l) {
            case"forwards":
                for (n = t.child, l = null; n !== null;) e = n.alternate, e !== null && ll(e) === null && (l = n), n = n.sibling;
                n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), no(t, !1, l, n, i);
                break;
            case"backwards":
                for (n = null, l = t.child, t.child = null; l !== null;) {
                    if (e = l.alternate, e !== null && ll(e) === null) {
                        t.child = l;
                        break
                    }
                    e = l.sibling, l.sibling = n, n = l, l = e
                }
                no(t, !0, n, null, i);
                break;
            case"together":
                no(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
        }
        return t.child
    }

    function dl(e, t) {
        (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2)
    }

    function Nt(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies), rn |= t.lanes, (n & t.childLanes) === 0) return null;
        if (e !== null && t.child !== e.child) throw Error(c(153));
        if (t.child !== null) {
            for (e = t.child, n = Qt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Qt(e, e.pendingProps), n.return = t;
            n.sibling = null
        }
        return t.child
    }

    function df(e, t, n) {
        switch (t.tag) {
            case 3:
                Ys(t), Cn();
                break;
            case 5:
                fs(t);
                break;
            case 1:
                $e(t.type) && Xr(t);
                break;
            case 4:
                Oi(t, t.stateNode.containerInfo);
                break;
            case 10:
                var r = t.type._context, l = t.memoizedProps.value;
                ne(el, r._currentValue), r._currentValue = l;
                break;
            case 13:
                if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (ne(ce, ce.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gs(e, t, n) : (ne(ce, ce.current & 1), e = Nt(e, t, n), e !== null ? e.sibling : null);
                ne(ce, ce.current & 1);
                break;
            case 19:
                if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
                    if (r) return Js(e, t, n);
                    t.flags |= 128
                }
                if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ne(ce, ce.current), r) break;
                return null;
            case 22:
            case 23:
                return t.lanes = 0, Ws(e, t, n)
        }
        return Nt(e, t, n)
    }

    var qs, ro, bs, ea;
    qs = function (e, t) {
        for (var n = t.child; n !== null;) {
            if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode); else if (n.tag !== 4 && n.child !== null) {
                n.child.return = n, n = n.child;
                continue
            }
            if (n === t) break;
            for (; n.sibling === null;) {
                if (n.return === null || n.return === t) return;
                n = n.return
            }
            n.sibling.return = n.return, n = n.sibling
        }
    }, ro = function () {
    }, bs = function (e, t, n, r) {
        var l = e.memoizedProps;
        if (l !== r) {
            e = t.stateNode, tn(vt.current);
            var i = null;
            switch (n) {
                case"input":
                    l = jl(e, l), r = jl(e, r), i = [];
                    break;
                case"select":
                    l = N({}, l, {value: void 0}), r = N({}, r, {value: void 0}), i = [];
                    break;
                case"textarea":
                    l = Ol(e, l), r = Ol(e, r), i = [];
                    break;
                default:
                    typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Qr)
            }
            Ml(n, r);
            var o;
            n = null;
            for (m in l) if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null) if (m === "style") {
                var u = l[m];
                for (o in u) u.hasOwnProperty(o) && (n || (n = {}), n[o] = "")
            } else m !== "dangerouslySetInnerHTML" && m !== "children" && m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (O.hasOwnProperty(m) ? i || (i = []) : (i = i || []).push(m, null));
            for (m in r) {
                var s = r[m];
                if (u = l != null ? l[m] : void 0, r.hasOwnProperty(m) && s !== u && (s != null || u != null)) if (m === "style") if (u) {
                    for (o in u) !u.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
                    for (o in s) s.hasOwnProperty(o) && u[o] !== s[o] && (n || (n = {}), n[o] = s[o])
                } else n || (i || (i = []), i.push(m, n)), n = s; else m === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (i = i || []).push(m, s)) : m === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(m, "" + s) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && (O.hasOwnProperty(m) ? (s != null && m === "onScroll" && re("scroll", e), i || u === s || (i = [])) : (i = i || []).push(m, s))
            }
            n && (i = i || []).push("style", n);
            var m = i;
            (t.updateQueue = m) && (t.flags |= 4)
        }
    }, ea = function (e, t, n, r) {
        n !== r && (t.flags |= 4)
    };

    function pr(e, t) {
        if (!se) switch (e.tailMode) {
            case"hidden":
                t = e.tail;
                for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case"collapsed":
                n = e.tail;
                for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
    }

    function Te(e) {
        var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
        if (t) for (var l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling; else for (l = e.child; l !== null;) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
        return e.subtreeFlags |= r, e.childLanes = n, t
    }

    function pf(e, t, n) {
        var r = t.pendingProps;
        switch (_i(t), t.tag) {
            case 2:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return Te(t), null;
            case 1:
                return $e(t.type) && Yr(), Te(t), null;
            case 3:
                return r = t.stateNode, Ln(), le(Ae), le(Re), Fi(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (qr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ot !== null && (ho(ot), ot = null))), ro(e, t), Te(t), null;
            case 5:
                Di(t);
                var l = tn(sr.current);
                if (n = t.type, e !== null && t.stateNode != null) bs(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152); else {
                    if (!r) {
                        if (t.stateNode === null) throw Error(c(166));
                        return Te(t), null
                    }
                    if (e = tn(vt.current), qr(t)) {
                        r = t.stateNode, n = t.type;
                        var i = t.memoizedProps;
                        switch (r[ht] = t, r[rr] = i, e = (t.mode & 1) !== 0, n) {
                            case"dialog":
                                re("cancel", r), re("close", r);
                                break;
                            case"iframe":
                            case"object":
                            case"embed":
                                re("load", r);
                                break;
                            case"video":
                            case"audio":
                                for (l = 0; l < er.length; l++) re(er[l], r);
                                break;
                            case"source":
                                re("error", r);
                                break;
                            case"img":
                            case"image":
                            case"link":
                                re("error", r), re("load", r);
                                break;
                            case"details":
                                re("toggle", r);
                                break;
                            case"input":
                                Io(r, i), re("invalid", r);
                                break;
                            case"select":
                                r._wrapperState = {wasMultiple: !!i.multiple}, re("invalid", r);
                                break;
                            case"textarea":
                                Mo(r, i), re("invalid", r)
                        }
                        Ml(n, i), l = null;
                        for (var o in i) if (i.hasOwnProperty(o)) {
                            var u = i[o];
                            o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && Wr(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && Wr(r.textContent, u, e), l = ["children", "" + u]) : O.hasOwnProperty(o) && u != null && o === "onScroll" && re("scroll", r)
                        }
                        switch (n) {
                            case"input":
                                Sr(r), Do(r, i, !0);
                                break;
                            case"textarea":
                                Sr(r), Ao(r);
                                break;
                            case"select":
                            case"option":
                                break;
                            default:
                                typeof i.onClick == "function" && (r.onclick = Qr)
                        }
                        r = l, t.updateQueue = r, r !== null && (t.flags |= 4)
                    } else {
                        o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = $o(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {is: r.is}) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[ht] = t, e[rr] = r, qs(e, t, !1, !1), t.stateNode = e;
                        e:{
                            switch (o = Fl(n, r), n) {
                                case"dialog":
                                    re("cancel", e), re("close", e), l = r;
                                    break;
                                case"iframe":
                                case"object":
                                case"embed":
                                    re("load", e), l = r;
                                    break;
                                case"video":
                                case"audio":
                                    for (l = 0; l < er.length; l++) re(er[l], e);
                                    l = r;
                                    break;
                                case"source":
                                    re("error", e), l = r;
                                    break;
                                case"img":
                                case"image":
                                case"link":
                                    re("error", e), re("load", e), l = r;
                                    break;
                                case"details":
                                    re("toggle", e), l = r;
                                    break;
                                case"input":
                                    Io(e, r), l = jl(e, r), re("invalid", e);
                                    break;
                                case"option":
                                    l = r;
                                    break;
                                case"select":
                                    e._wrapperState = {wasMultiple: !!r.multiple}, l = N({}, r, {value: void 0}), re("invalid", e);
                                    break;
                                case"textarea":
                                    Mo(e, r), l = Ol(e, r), re("invalid", e);
                                    break;
                                default:
                                    l = r
                            }
                            Ml(n, l), u = l;
                            for (i in u) if (u.hasOwnProperty(i)) {
                                var s = u[i];
                                i === "style" ? Bo(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Ho(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && On(e, s) : typeof s == "number" && On(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (O.hasOwnProperty(i) ? s != null && i === "onScroll" && re("scroll", e) : s != null && R(e, i, s, o))
                            }
                            switch (n) {
                                case"input":
                                    Sr(e), Do(e, r, !1);
                                    break;
                                case"textarea":
                                    Sr(e), Ao(e);
                                    break;
                                case"option":
                                    r.value != null && e.setAttribute("value", "" + q(r.value));
                                    break;
                                case"select":
                                    e.multiple = !!r.multiple, i = r.value, i != null ? an(e, !!r.multiple, i, !1) : r.defaultValue != null && an(e, !!r.multiple, r.defaultValue, !0);
                                    break;
                                default:
                                    typeof l.onClick == "function" && (e.onclick = Qr)
                            }
                            switch (n) {
                                case"button":
                                case"input":
                                case"select":
                                case"textarea":
                                    r = !!r.autoFocus;
                                    break e;
                                case"img":
                                    r = !0;
                                    break e;
                                default:
                                    r = !1
                            }
                        }
                        r && (t.flags |= 4)
                    }
                    t.ref !== null && (t.flags |= 512, t.flags |= 2097152)
                }
                return Te(t), null;
            case 6:
                if (e && t.stateNode != null) ea(e, t, e.memoizedProps, r); else {
                    if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
                    if (n = tn(sr.current), tn(vt.current), qr(t)) {
                        if (r = t.stateNode, n = t.memoizedProps, r[ht] = t, (i = r.nodeValue !== n) && (e = Xe, e !== null)) switch (e.tag) {
                            case 3:
                                Wr(r.nodeValue, n, (e.mode & 1) !== 0);
                                break;
                            case 5:
                                e.memoizedProps.suppressHydrationWarning !== !0 && Wr(r.nodeValue, n, (e.mode & 1) !== 0)
                        }
                        i && (t.flags |= 4)
                    } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[ht] = t, t.stateNode = r
                }
                return Te(t), null;
            case 13:
                if (le(ce), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                    if (se && Ge !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) rs(), Cn(), t.flags |= 98560, i = !1; else if (i = qr(t), r !== null && r.dehydrated !== null) {
                        if (e === null) {
                            if (!i) throw Error(c(318));
                            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(c(317));
                            i[ht] = t
                        } else Cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                        Te(t), i = !1
                    } else ot !== null && (ho(ot), ot = null), i = !0;
                    if (!i) return t.flags & 65536 ? t : null
                }
                return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ce.current & 1) !== 0 ? we === 0 && (we = 3) : go())), t.updateQueue !== null && (t.flags |= 4), Te(t), null);
            case 4:
                return Ln(), ro(e, t), e === null && tr(t.stateNode.containerInfo), Te(t), null;
            case 10:
                return Ti(t.type._context), Te(t), null;
            case 17:
                return $e(t.type) && Yr(), Te(t), null;
            case 19:
                if (le(ce), i = t.memoizedState, i === null) return Te(t), null;
                if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) pr(i, !1); else {
                    if (we !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null;) {
                        if (o = ll(e), o !== null) {
                            for (t.flags |= 128, pr(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : {
                                lanes: e.lanes,
                                firstContext: e.firstContext
                            }), n = n.sibling;
                            return ne(ce, ce.current & 1 | 2), t.child
                        }
                        e = e.sibling
                    }
                    i.tail !== null && he() > jn && (t.flags |= 128, r = !0, pr(i, !1), t.lanes = 4194304)
                } else {
                    if (!r) if (e = ll(o), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), pr(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !se) return Te(t), null
                    } else 2 * he() - i.renderingStartTime > jn && n !== 1073741824 && (t.flags |= 128, r = !0, pr(i, !1), t.lanes = 4194304);
                    i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o)
                }
                return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = he(), t.sibling = null, n = ce.current, ne(ce, r ? n & 1 | 2 : n & 1), t) : (Te(t), null);
            case 22:
            case 23:
                return yo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Ze & 1073741824) !== 0 && (Te(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Te(t), null;
            case 24:
                return null;
            case 25:
                return null
        }
        throw Error(c(156, t.tag))
    }

    function mf(e, t) {
        switch (_i(t), t.tag) {
            case 1:
                return $e(t.type) && Yr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 3:
                return Ln(), le(Ae), le(Re), Fi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
            case 5:
                return Di(t), null;
            case 13:
                if (le(ce), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                    if (t.alternate === null) throw Error(c(340));
                    Cn()
                }
                return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 19:
                return le(ce), null;
            case 4:
                return Ln(), null;
            case 10:
                return Ti(t.type._context), null;
            case 22:
            case 23:
                return yo(), null;
            case 24:
                return null;
            default:
                return null
        }
    }

    var pl = !1, je = !1, hf = typeof WeakSet == "function" ? WeakSet : Set, _ = null;

    function zn(e, t) {
        var n = e.ref;
        if (n !== null) if (typeof n == "function") try {
            n(null)
        } catch (r) {
            pe(e, t, r)
        } else n.current = null
    }

    function lo(e, t, n) {
        try {
            n()
        } catch (r) {
            pe(e, t, r)
        }
    }

    var ta = !1;

    function vf(e, t) {
        if (vi = Ur, e = Uu(), si(e)) {
            if ("selectionStart" in e) var n = {start: e.selectionStart, end: e.selectionEnd}; else e:{
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var l = r.anchorOffset, i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType, i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var o = 0, u = -1, s = -1, m = 0, g = 0, w = e, v = null;
                    t:for (; ;) {
                        for (var C; w !== n || l !== 0 && w.nodeType !== 3 || (u = o + l), w !== i || r !== 0 && w.nodeType !== 3 || (s = o + r), w.nodeType === 3 && (o += w.nodeValue.length), (C = w.firstChild) !== null;) v = w, w = C;
                        for (; ;) {
                            if (w === e) break t;
                            if (v === n && ++m === l && (u = o), v === i && ++g === r && (s = o), (C = w.nextSibling) !== null) break;
                            w = v, v = w.parentNode
                        }
                        w = C
                    }
                    n = u === -1 || s === -1 ? null : {start: u, end: s}
                } else n = null
            }
            n = n || {start: 0, end: 0}
        } else n = null;
        for (yi = {
            focusedElem: e,
            selectionRange: n
        }, Ur = !1, _ = t; _ !== null;) if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e; else for (; _ !== null;) {
            t = _;
            try {
                var P = t.alternate;
                if ((t.flags & 1024) !== 0) switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if (P !== null) {
                            var L = P.memoizedProps, ve = P.memoizedState, d = t.stateNode,
                                a = d.getSnapshotBeforeUpdate(t.elementType === t.type ? L : ut(t.type, L), ve);
                            d.__reactInternalSnapshotBeforeUpdate = a
                        }
                        break;
                    case 3:
                        var p = t.stateNode.containerInfo;
                        p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                        break;
                    case 5:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        throw Error(c(163))
                }
            } catch (S) {
                pe(t, t.return, S)
            }
            if (e = t.sibling, e !== null) {
                e.return = t.return, _ = e;
                break
            }
            _ = t.return
        }
        return P = ta, ta = !1, P
    }

    function mr(e, t, n) {
        var r = t.updateQueue;
        if (r = r !== null ? r.lastEffect : null, r !== null) {
            var l = r = r.next;
            do {
                if ((l.tag & e) === e) {
                    var i = l.destroy;
                    l.destroy = void 0, i !== void 0 && lo(t, n, i)
                }
                l = l.next
            } while (l !== r)
        }
    }

    function ml(e, t) {
        if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
            var n = t = t.next;
            do {
                if ((n.tag & e) === e) {
                    var r = n.create;
                    n.destroy = r()
                }
                n = n.next
            } while (n !== t)
        }
    }

    function io(e) {
        var t = e.ref;
        if (t !== null) {
            var n = e.stateNode;
            switch (e.tag) {
                case 5:
                    e = n;
                    break;
                default:
                    e = n
            }
            typeof t == "function" ? t(e) : t.current = e
        }
    }

    function na(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null, na(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[rr], delete t[Si], delete t[Jc], delete t[qc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
    }

    function ra(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }

    function la(e) {
        e:for (; ;) {
            for (; e.sibling === null;) {
                if (e.return === null || ra(e.return)) return null;
                e = e.return
            }
            for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
                if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
                e.child.return = e, e = e.child
            }
            if (!(e.flags & 2)) return e.stateNode
        }
    }

    function oo(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qr)); else if (r !== 4 && (e = e.child, e !== null)) for (oo(e, t, n), e = e.sibling; e !== null;) oo(e, t, n), e = e.sibling
    }

    function uo(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e); else if (r !== 4 && (e = e.child, e !== null)) for (uo(e, t, n), e = e.sibling; e !== null;) uo(e, t, n), e = e.sibling
    }

    var _e = null, st = !1;

    function $t(e, t, n) {
        for (n = n.child; n !== null;) ia(e, t, n), n = n.sibling
    }

    function ia(e, t, n) {
        if (mt && typeof mt.onCommitFiberUnmount == "function") try {
            mt.onCommitFiberUnmount(Pr, n)
        } catch {
        }
        switch (n.tag) {
            case 5:
                je || zn(n, t);
            case 6:
                var r = _e, l = st;
                _e = null, $t(e, t, n), _e = r, st = l, _e !== null && (st ? (e = _e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
                break;
            case 18:
                _e !== null && (st ? (e = _e, n = n.stateNode, e.nodeType === 8 ? ki(e.parentNode, n) : e.nodeType === 1 && ki(e, n), Kn(e)) : ki(_e, n.stateNode));
                break;
            case 4:
                r = _e, l = st, _e = n.stateNode.containerInfo, st = !0, $t(e, t, n), _e = r, st = l;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                if (!je && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                    l = r = r.next;
                    do {
                        var i = l, o = i.destroy;
                        i = i.tag, o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && lo(n, t, o), l = l.next
                    } while (l !== r)
                }
                $t(e, t, n);
                break;
            case 1:
                if (!je && (zn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                    r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
                } catch (u) {
                    pe(n, t, u)
                }
                $t(e, t, n);
                break;
            case 21:
                $t(e, t, n);
                break;
            case 22:
                n.mode & 1 ? (je = (r = je) || n.memoizedState !== null, $t(e, t, n), je = r) : $t(e, t, n);
                break;
            default:
                $t(e, t, n)
        }
    }

    function oa(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new hf), t.forEach(function (r) {
                var l = _f.bind(null, e, r);
                n.has(r) || (n.add(r), r.then(l, l))
            })
        }
    }

    function at(e, t) {
        var n = t.deletions;
        if (n !== null) for (var r = 0; r < n.length; r++) {
            var l = n[r];
            try {
                var i = e, o = t, u = o;
                e:for (; u !== null;) {
                    switch (u.tag) {
                        case 5:
                            _e = u.stateNode, st = !1;
                            break e;
                        case 3:
                            _e = u.stateNode.containerInfo, st = !0;
                            break e;
                        case 4:
                            _e = u.stateNode.containerInfo, st = !0;
                            break e
                    }
                    u = u.return
                }
                if (_e === null) throw Error(c(160));
                ia(i, o, l), _e = null, st = !1;
                var s = l.alternate;
                s !== null && (s.return = null), l.return = null
            } catch (m) {
                pe(l, t, m)
            }
        }
        if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) ua(t, e), t = t.sibling
    }

    function ua(e, t) {
        var n = e.alternate, r = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                if (at(t, e), gt(e), r & 4) {
                    try {
                        mr(3, e, e.return), ml(3, e)
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                    try {
                        mr(5, e, e.return)
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                }
                break;
            case 1:
                at(t, e), gt(e), r & 512 && n !== null && zn(n, n.return);
                break;
            case 5:
                if (at(t, e), gt(e), r & 512 && n !== null && zn(n, n.return), e.flags & 32) {
                    var l = e.stateNode;
                    try {
                        On(l, "")
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                }
                if (r & 4 && (l = e.stateNode, l != null)) {
                    var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, u = e.type, s = e.updateQueue;
                    if (e.updateQueue = null, s !== null) try {
                        u === "input" && i.type === "radio" && i.name != null && Oo(l, i), Fl(u, o);
                        var m = Fl(u, i);
                        for (o = 0; o < s.length; o += 2) {
                            var g = s[o], w = s[o + 1];
                            g === "style" ? Bo(l, w) : g === "dangerouslySetInnerHTML" ? Ho(l, w) : g === "children" ? On(l, w) : R(l, g, w, m)
                        }
                        switch (u) {
                            case"input":
                                Ul(l, i);
                                break;
                            case"textarea":
                                Fo(l, i);
                                break;
                            case"select":
                                var v = l._wrapperState.wasMultiple;
                                l._wrapperState.wasMultiple = !!i.multiple;
                                var C = i.value;
                                C != null ? an(l, !!i.multiple, C, !1) : v !== !!i.multiple && (i.defaultValue != null ? an(l, !!i.multiple, i.defaultValue, !0) : an(l, !!i.multiple, i.multiple ? [] : "", !1))
                        }
                        l[rr] = i
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                }
                break;
            case 6:
                if (at(t, e), gt(e), r & 4) {
                    if (e.stateNode === null) throw Error(c(162));
                    l = e.stateNode, i = e.memoizedProps;
                    try {
                        l.nodeValue = i
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                }
                break;
            case 3:
                if (at(t, e), gt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                    Kn(t.containerInfo)
                } catch (L) {
                    pe(e, e.return, L)
                }
                break;
            case 4:
                at(t, e), gt(e);
                break;
            case 13:
                at(t, e), gt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (co = he())), r & 4 && oa(e);
                break;
            case 22:
                if (g = n !== null && n.memoizedState !== null, e.mode & 1 ? (je = (m = je) || g, at(t, e), je = m) : at(t, e), gt(e), r & 8192) {
                    if (m = e.memoizedState !== null, (e.stateNode.isHidden = m) && !g && (e.mode & 1) !== 0) for (_ = e, g = e.child; g !== null;) {
                        for (w = _ = g; _ !== null;) {
                            switch (v = _, C = v.child, v.tag) {
                                case 0:
                                case 11:
                                case 14:
                                case 15:
                                    mr(4, v, v.return);
                                    break;
                                case 1:
                                    zn(v, v.return);
                                    var P = v.stateNode;
                                    if (typeof P.componentWillUnmount == "function") {
                                        r = v, n = v.return;
                                        try {
                                            t = r, P.props = t.memoizedProps, P.state = t.memoizedState, P.componentWillUnmount()
                                        } catch (L) {
                                            pe(r, n, L)
                                        }
                                    }
                                    break;
                                case 5:
                                    zn(v, v.return);
                                    break;
                                case 22:
                                    if (v.memoizedState !== null) {
                                        ca(w);
                                        continue
                                    }
                            }
                            C !== null ? (C.return = v, _ = C) : ca(w)
                        }
                        g = g.sibling
                    }
                    e:for (g = null, w = e; ;) {
                        if (w.tag === 5) {
                            if (g === null) {
                                g = w;
                                try {
                                    l = w.stateNode, m ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = w.stateNode, s = w.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = Vo("display", o))
                                } catch (L) {
                                    pe(e, e.return, L)
                                }
                            }
                        } else if (w.tag === 6) {
                            if (g === null) try {
                                w.stateNode.nodeValue = m ? "" : w.memoizedProps
                            } catch (L) {
                                pe(e, e.return, L)
                            }
                        } else if ((w.tag !== 22 && w.tag !== 23 || w.memoizedState === null || w === e) && w.child !== null) {
                            w.child.return = w, w = w.child;
                            continue
                        }
                        if (w === e) break e;
                        for (; w.sibling === null;) {
                            if (w.return === null || w.return === e) break e;
                            g === w && (g = null), w = w.return
                        }
                        g === w && (g = null), w.sibling.return = w.return, w = w.sibling
                    }
                }
                break;
            case 19:
                at(t, e), gt(e), r & 4 && oa(e);
                break;
            case 21:
                break;
            default:
                at(t, e), gt(e)
        }
    }

    function gt(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                e:{
                    for (var n = e.return; n !== null;) {
                        if (ra(n)) {
                            var r = n;
                            break e
                        }
                        n = n.return
                    }
                    throw Error(c(160))
                }
                switch (r.tag) {
                    case 5:
                        var l = r.stateNode;
                        r.flags & 32 && (On(l, ""), r.flags &= -33);
                        var i = la(e);
                        uo(e, i, l);
                        break;
                    case 3:
                    case 4:
                        var o = r.stateNode.containerInfo, u = la(e);
                        oo(e, u, o);
                        break;
                    default:
                        throw Error(c(161))
                }
            } catch (s) {
                pe(e, e.return, s)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }

    function yf(e, t, n) {
        _ = e, sa(e)
    }

    function sa(e, t, n) {
        for (var r = (e.mode & 1) !== 0; _ !== null;) {
            var l = _, i = l.child;
            if (l.tag === 22 && r) {
                var o = l.memoizedState !== null || pl;
                if (!o) {
                    var u = l.alternate, s = u !== null && u.memoizedState !== null || je;
                    u = pl;
                    var m = je;
                    if (pl = o, (je = s) && !m) for (_ = l; _ !== null;) o = _, s = o.child, o.tag === 22 && o.memoizedState !== null ? fa(l) : s !== null ? (s.return = o, _ = s) : fa(l);
                    for (; i !== null;) _ = i, sa(i), i = i.sibling;
                    _ = l, pl = u, je = m
                }
                aa(e)
            } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, _ = i) : aa(e)
        }
    }

    function aa(e) {
        for (; _ !== null;) {
            var t = _;
            if ((t.flags & 8772) !== 0) {
                var n = t.alternate;
                try {
                    if ((t.flags & 8772) !== 0) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            je || ml(5, t);
                            break;
                        case 1:
                            var r = t.stateNode;
                            if (t.flags & 4 && !je) if (n === null) r.componentDidMount(); else {
                                var l = t.elementType === t.type ? n.memoizedProps : ut(t.type, n.memoizedProps);
                                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                            var i = t.updateQueue;
                            i !== null && cs(t, i, r);
                            break;
                        case 3:
                            var o = t.updateQueue;
                            if (o !== null) {
                                if (n = null, t.child !== null) switch (t.child.tag) {
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode
                                }
                                cs(t, o, n)
                            }
                            break;
                        case 5:
                            var u = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = u;
                                var s = t.memoizedProps;
                                switch (t.type) {
                                    case"button":
                                    case"input":
                                    case"select":
                                    case"textarea":
                                        s.autoFocus && n.focus();
                                        break;
                                    case"img":
                                        s.src && (n.src = s.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var m = t.alternate;
                                if (m !== null) {
                                    var g = m.memoizedState;
                                    if (g !== null) {
                                        var w = g.dehydrated;
                                        w !== null && Kn(w)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(c(163))
                    }
                    je || t.flags & 512 && io(t)
                } catch (v) {
                    pe(t, t.return, v)
                }
            }
            if (t === e) {
                _ = null;
                break
            }
            if (n = t.sibling, n !== null) {
                n.return = t.return, _ = n;
                break
            }
            _ = t.return
        }
    }

    function ca(e) {
        for (; _ !== null;) {
            var t = _;
            if (t === e) {
                _ = null;
                break
            }
            var n = t.sibling;
            if (n !== null) {
                n.return = t.return, _ = n;
                break
            }
            _ = t.return
        }
    }

    function fa(e) {
        for (; _ !== null;) {
            var t = _;
            try {
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        var n = t.return;
                        try {
                            ml(4, t)
                        } catch (s) {
                            pe(t, n, s)
                        }
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (typeof r.componentDidMount == "function") {
                            var l = t.return;
                            try {
                                r.componentDidMount()
                            } catch (s) {
                                pe(t, l, s)
                            }
                        }
                        var i = t.return;
                        try {
                            io(t)
                        } catch (s) {
                            pe(t, i, s)
                        }
                        break;
                    case 5:
                        var o = t.return;
                        try {
                            io(t)
                        } catch (s) {
                            pe(t, o, s)
                        }
                }
            } catch (s) {
                pe(t, t.return, s)
            }
            if (t === e) {
                _ = null;
                break
            }
            var u = t.sibling;
            if (u !== null) {
                u.return = t.return, _ = u;
                break
            }
            _ = t.return
        }
    }

    var gf = Math.ceil, hl = F.ReactCurrentDispatcher, so = F.ReactCurrentOwner, tt = F.ReactCurrentBatchConfig, B = 0,
        xe = null, ye = null, Ne = 0, Ze = 0, Tn = Ot(0), we = 0, hr = null, rn = 0, vl = 0, ao = 0, vr = null,
        Ve = null, co = 0, jn = 1 / 0, Pt = null, yl = !1, fo = null, Ht = null, gl = !1, Vt = null, wl = 0, yr = 0,
        po = null, kl = -1, Sl = 0;

    function Ie() {
        return (B & 6) !== 0 ? he() : kl !== -1 ? kl : kl = he()
    }

    function Bt(e) {
        return (e.mode & 1) === 0 ? 1 : (B & 2) !== 0 && Ne !== 0 ? Ne & -Ne : ef.transition !== null ? (Sl === 0 && (Sl = lu()), Sl) : (e = b, e !== 0 || (e = window.event, e = e === void 0 ? 16 : pu(e.type)), e)
    }

    function ct(e, t, n, r) {
        if (50 < yr) throw yr = 0, po = null, Error(c(185));
        Hn(e, n, r), ((B & 2) === 0 || e !== xe) && (e === xe && ((B & 2) === 0 && (vl |= n), we === 4 && Wt(e, Ne)), Be(e, r), n === 1 && B === 0 && (t.mode & 1) === 0 && (jn = he() + 500, Gr && Mt()))
    }

    function Be(e, t) {
        var n = e.callbackNode;
        ec(e, t);
        var r = zr(e, e === xe ? Ne : 0);
        if (r === 0) n !== null && tu(n), e.callbackNode = null, e.callbackPriority = 0; else if (t = r & -r, e.callbackPriority !== t) {
            if (n != null && tu(n), t === 1) e.tag === 0 ? bc(pa.bind(null, e)) : qu(pa.bind(null, e)), Gc(function () {
                (B & 6) === 0 && Mt()
            }), n = null; else {
                switch (iu(r)) {
                    case 1:
                        n = Ql;
                        break;
                    case 4:
                        n = nu;
                        break;
                    case 16:
                        n = Nr;
                        break;
                    case 536870912:
                        n = ru;
                        break;
                    default:
                        n = Nr
                }
                n = Sa(n, da.bind(null, e))
            }
            e.callbackPriority = t, e.callbackNode = n
        }
    }

    function da(e, t) {
        if (kl = -1, Sl = 0, (B & 6) !== 0) throw Error(c(327));
        var n = e.callbackNode;
        if (Un() && e.callbackNode !== n) return null;
        var r = zr(e, e === xe ? Ne : 0);
        if (r === 0) return null;
        if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = xl(e, r); else {
            t = r;
            var l = B;
            B |= 2;
            var i = ha();
            (xe !== e || Ne !== t) && (Pt = null, jn = he() + 500, on(e, t));
            do try {
                Sf();
                break
            } catch (u) {
                ma(e, u)
            } while (!0);
            zi(), hl.current = i, B = l, ye !== null ? t = 0 : (xe = null, Ne = 0, t = we)
        }
        if (t !== 0) {
            if (t === 2 && (l = Kl(e), l !== 0 && (r = l, t = mo(e, l))), t === 1) throw n = hr, on(e, 0), Wt(e, r), Be(e, he()), n;
            if (t === 6) Wt(e, r); else {
                if (l = e.current.alternate, (r & 30) === 0 && !wf(l) && (t = xl(e, r), t === 2 && (i = Kl(e), i !== 0 && (r = i, t = mo(e, i))), t === 1)) throw n = hr, on(e, 0), Wt(e, r), Be(e, he()), n;
                switch (e.finishedWork = l, e.finishedLanes = r, t) {
                    case 0:
                    case 1:
                        throw Error(c(345));
                    case 2:
                        un(e, Ve, Pt);
                        break;
                    case 3:
                        if (Wt(e, r), (r & 130023424) === r && (t = co + 500 - he(), 10 < t)) {
                            if (zr(e, 0) !== 0) break;
                            if (l = e.suspendedLanes, (l & r) !== r) {
                                Ie(), e.pingedLanes |= e.suspendedLanes & l;
                                break
                            }
                            e.timeoutHandle = wi(un.bind(null, e, Ve, Pt), t);
                            break
                        }
                        un(e, Ve, Pt);
                        break;
                    case 4:
                        if (Wt(e, r), (r & 4194240) === r) break;
                        for (t = e.eventTimes, l = -1; 0 < r;) {
                            var o = 31 - lt(r);
                            i = 1 << o, o = t[o], o > l && (l = o), r &= ~i
                        }
                        if (r = l, r = he() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * gf(r / 1960)) - r, 10 < r) {
                            e.timeoutHandle = wi(un.bind(null, e, Ve, Pt), r);
                            break
                        }
                        un(e, Ve, Pt);
                        break;
                    case 5:
                        un(e, Ve, Pt);
                        break;
                    default:
                        throw Error(c(329))
                }
            }
        }
        return Be(e, he()), e.callbackNode === n ? da.bind(null, e) : null
    }

    function mo(e, t) {
        var n = vr;
        return e.current.memoizedState.isDehydrated && (on(e, t).flags |= 256), e = xl(e, t), e !== 2 && (t = Ve, Ve = n, t !== null && ho(t)), e
    }

    function ho(e) {
        Ve === null ? Ve = e : Ve.push.apply(Ve, e)
    }

    function wf(e) {
        for (var t = e; ;) {
            if (t.flags & 16384) {
                var n = t.updateQueue;
                if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
                    var l = n[r], i = l.getSnapshot;
                    l = l.value;
                    try {
                        if (!it(i(), l)) return !1
                    } catch {
                        return !1
                    }
                }
            }
            if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n; else {
                if (t === e) break;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === e) return !0;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
        }
        return !0
    }

    function Wt(e, t) {
        for (t &= ~ao, t &= ~vl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
            var n = 31 - lt(t), r = 1 << n;
            e[n] = -1, t &= ~r
        }
    }

    function pa(e) {
        if ((B & 6) !== 0) throw Error(c(327));
        Un();
        var t = zr(e, 0);
        if ((t & 1) === 0) return Be(e, he()), null;
        var n = xl(e, t);
        if (e.tag !== 0 && n === 2) {
            var r = Kl(e);
            r !== 0 && (t = r, n = mo(e, r))
        }
        if (n === 1) throw n = hr, on(e, 0), Wt(e, t), Be(e, he()), n;
        if (n === 6) throw Error(c(345));
        return e.finishedWork = e.current.alternate, e.finishedLanes = t, un(e, Ve, Pt), Be(e, he()), null
    }

    function vo(e, t) {
        var n = B;
        B |= 1;
        try {
            return e(t)
        } finally {
            B = n, B === 0 && (jn = he() + 500, Gr && Mt())
        }
    }

    function ln(e) {
        Vt !== null && Vt.tag === 0 && (B & 6) === 0 && Un();
        var t = B;
        B |= 1;
        var n = tt.transition, r = b;
        try {
            if (tt.transition = null, b = 1, e) return e()
        } finally {
            b = r, tt.transition = n, B = t, (B & 6) === 0 && Mt()
        }
    }

    function yo() {
        Ze = Tn.current, le(Tn)
    }

    function on(e, t) {
        e.finishedWork = null, e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1, Xc(n)), ye !== null) for (n = ye.return; n !== null;) {
            var r = n;
            switch (_i(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && Yr();
                    break;
                case 3:
                    Ln(), le(Ae), le(Re), Fi();
                    break;
                case 5:
                    Di(r);
                    break;
                case 4:
                    Ln();
                    break;
                case 13:
                    le(ce);
                    break;
                case 19:
                    le(ce);
                    break;
                case 10:
                    Ti(r.type._context);
                    break;
                case 22:
                case 23:
                    yo()
            }
            n = n.return
        }
        if (xe = e, ye = e = Qt(e.current, null), Ne = Ze = t, we = 0, hr = null, ao = vl = rn = 0, Ve = vr = null, en !== null) {
            for (t = 0; t < en.length; t++) if (n = en[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var l = r.next, i = n.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = l, r.next = o
                }
                n.pending = r
            }
            en = null
        }
        return e
    }

    function ma(e, t) {
        do {
            var n = ye;
            try {
                if (zi(), il.current = al, ol) {
                    for (var r = fe.memoizedState; r !== null;) {
                        var l = r.queue;
                        l !== null && (l.pending = null), r = r.next
                    }
                    ol = !1
                }
                if (nn = 0, Se = ge = fe = null, ar = !1, cr = 0, so.current = null, n === null || n.return === null) {
                    we = 1, hr = t, ye = null;
                    break
                }
                e:{
                    var i = e, o = n.return, u = n, s = t;
                    if (t = Ne, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
                        var m = s, g = u, w = g.tag;
                        if ((g.mode & 1) === 0 && (w === 0 || w === 11 || w === 15)) {
                            var v = g.alternate;
                            v ? (g.updateQueue = v.updateQueue, g.memoizedState = v.memoizedState, g.lanes = v.lanes) : (g.updateQueue = null, g.memoizedState = null)
                        }
                        var C = As(o);
                        if (C !== null) {
                            C.flags &= -257, $s(C, o, u, i, t), C.mode & 1 && Fs(i, m, t), t = C, s = m;
                            var P = t.updateQueue;
                            if (P === null) {
                                var L = new Set;
                                L.add(s), t.updateQueue = L
                            } else P.add(s);
                            break e
                        } else {
                            if ((t & 1) === 0) {
                                Fs(i, m, t), go();
                                break e
                            }
                            s = Error(c(426))
                        }
                    } else if (se && u.mode & 1) {
                        var ve = As(o);
                        if (ve !== null) {
                            (ve.flags & 65536) === 0 && (ve.flags |= 256), $s(ve, o, u, i, t), Li(Rn(s, u));
                            break e
                        }
                    }
                    i = s = Rn(s, u), we !== 4 && (we = 2), vr === null ? vr = [i] : vr.push(i), i = o;
                    do {
                        switch (i.tag) {
                            case 3:
                                i.flags |= 65536, t &= -t, i.lanes |= t;
                                var d = Ds(i, s, t);
                                as(i, d);
                                break e;
                            case 1:
                                u = s;
                                var a = i.type, p = i.stateNode;
                                if ((i.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Ht === null || !Ht.has(p)))) {
                                    i.flags |= 65536, t &= -t, i.lanes |= t;
                                    var S = Ms(i, u, t);
                                    as(i, S);
                                    break e
                                }
                        }
                        i = i.return
                    } while (i !== null)
                }
                ya(n)
            } catch (z) {
                t = z, ye === n && n !== null && (ye = n = n.return);
                continue
            }
            break
        } while (!0)
    }

    function ha() {
        var e = hl.current;
        return hl.current = al, e === null ? al : e
    }

    function go() {
        (we === 0 || we === 3 || we === 2) && (we = 4), xe === null || (rn & 268435455) === 0 && (vl & 268435455) === 0 || Wt(xe, Ne)
    }

    function xl(e, t) {
        var n = B;
        B |= 2;
        var r = ha();
        (xe !== e || Ne !== t) && (Pt = null, on(e, t));
        do try {
            kf();
            break
        } catch (l) {
            ma(e, l)
        } while (!0);
        if (zi(), B = n, hl.current = r, ye !== null) throw Error(c(261));
        return xe = null, Ne = 0, we
    }

    function kf() {
        for (; ye !== null;) va(ye)
    }

    function Sf() {
        for (; ye !== null && !Qa();) va(ye)
    }

    function va(e) {
        var t = ka(e.alternate, e, Ze);
        e.memoizedProps = e.pendingProps, t === null ? ya(e) : ye = t, so.current = null
    }

    function ya(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return, (t.flags & 32768) === 0) {
                if (n = pf(n, t, Ze), n !== null) {
                    ye = n;
                    return
                }
            } else {
                if (n = mf(n, t), n !== null) {
                    n.flags &= 32767, ye = n;
                    return
                }
                if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null; else {
                    we = 6, ye = null;
                    return
                }
            }
            if (t = t.sibling, t !== null) {
                ye = t;
                return
            }
            ye = t = e
        } while (t !== null);
        we === 0 && (we = 5)
    }

    function un(e, t, n) {
        var r = b, l = tt.transition;
        try {
            tt.transition = null, b = 1, xf(e, t, n, r)
        } finally {
            tt.transition = l, b = r
        }
        return null
    }

    function xf(e, t, n, r) {
        do Un(); while (Vt !== null);
        if ((B & 6) !== 0) throw Error(c(327));
        n = e.finishedWork;
        var l = e.finishedLanes;
        if (n === null) return null;
        if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(c(177));
        e.callbackNode = null, e.callbackPriority = 0;
        var i = n.lanes | n.childLanes;
        if (tc(e, i), e === xe && (ye = xe = null, Ne = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || gl || (gl = !0, Sa(Nr, function () {
            return Un(), null
        })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
            i = tt.transition, tt.transition = null;
            var o = b;
            b = 1;
            var u = B;
            B |= 4, so.current = null, vf(e, n), ua(n, e), Hc(yi), Ur = !!vi, yi = vi = null, e.current = n, yf(n), Ka(), B = u, b = o, tt.transition = i
        } else e.current = n;
        if (gl && (gl = !1, Vt = e, wl = l), i = e.pendingLanes, i === 0 && (Ht = null), Ga(n.stateNode), Be(e, he()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, {
            componentStack: l.stack,
            digest: l.digest
        });
        if (yl) throw yl = !1, e = fo, fo = null, e;
        return (wl & 1) !== 0 && e.tag !== 0 && Un(), i = e.pendingLanes, (i & 1) !== 0 ? e === po ? yr++ : (yr = 0, po = e) : yr = 0, Mt(), null
    }

    function Un() {
        if (Vt !== null) {
            var e = iu(wl), t = tt.transition, n = b;
            try {
                if (tt.transition = null, b = 16 > e ? 16 : e, Vt === null) var r = !1; else {
                    if (e = Vt, Vt = null, wl = 0, (B & 6) !== 0) throw Error(c(331));
                    var l = B;
                    for (B |= 4, _ = e.current; _ !== null;) {
                        var i = _, o = i.child;
                        if ((_.flags & 16) !== 0) {
                            var u = i.deletions;
                            if (u !== null) {
                                for (var s = 0; s < u.length; s++) {
                                    var m = u[s];
                                    for (_ = m; _ !== null;) {
                                        var g = _;
                                        switch (g.tag) {
                                            case 0:
                                            case 11:
                                            case 15:
                                                mr(8, g, i)
                                        }
                                        var w = g.child;
                                        if (w !== null) w.return = g, _ = w; else for (; _ !== null;) {
                                            g = _;
                                            var v = g.sibling, C = g.return;
                                            if (na(g), g === m) {
                                                _ = null;
                                                break
                                            }
                                            if (v !== null) {
                                                v.return = C, _ = v;
                                                break
                                            }
                                            _ = C
                                        }
                                    }
                                }
                                var P = i.alternate;
                                if (P !== null) {
                                    var L = P.child;
                                    if (L !== null) {
                                        P.child = null;
                                        do {
                                            var ve = L.sibling;
                                            L.sibling = null, L = ve
                                        } while (L !== null)
                                    }
                                }
                                _ = i
                            }
                        }
                        if ((i.subtreeFlags & 2064) !== 0 && o !== null) o.return = i, _ = o; else e:for (; _ !== null;) {
                            if (i = _, (i.flags & 2048) !== 0) switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    mr(9, i, i.return)
                            }
                            var d = i.sibling;
                            if (d !== null) {
                                d.return = i.return, _ = d;
                                break e
                            }
                            _ = i.return
                        }
                    }
                    var a = e.current;
                    for (_ = a; _ !== null;) {
                        o = _;
                        var p = o.child;
                        if ((o.subtreeFlags & 2064) !== 0 && p !== null) p.return = o, _ = p; else e:for (o = a; _ !== null;) {
                            if (u = _, (u.flags & 2048) !== 0) try {
                                switch (u.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        ml(9, u)
                                }
                            } catch (z) {
                                pe(u, u.return, z)
                            }
                            if (u === o) {
                                _ = null;
                                break e
                            }
                            var S = u.sibling;
                            if (S !== null) {
                                S.return = u.return, _ = S;
                                break e
                            }
                            _ = u.return
                        }
                    }
                    if (B = l, Mt(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
                        mt.onPostCommitFiberRoot(Pr, e)
                    } catch {
                    }
                    r = !0
                }
                return r
            } finally {
                b = n, tt.transition = t
            }
        }
        return !1
    }

    function ga(e, t, n) {
        t = Rn(n, t), t = Ds(e, t, 1), e = At(e, t, 1), t = Ie(), e !== null && (Hn(e, 1, t), Be(e, t))
    }

    function pe(e, t, n) {
        if (e.tag === 3) ga(e, e, n); else for (; t !== null;) {
            if (t.tag === 3) {
                ga(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ht === null || !Ht.has(r))) {
                    e = Rn(n, e), e = Ms(t, e, 1), t = At(t, e, 1), e = Ie(), t !== null && (Hn(t, 1, e), Be(t, e));
                    break
                }
            }
            t = t.return
        }
    }

    function Ef(e, t, n) {
        var r = e.pingCache;
        r !== null && r.delete(t), t = Ie(), e.pingedLanes |= e.suspendedLanes & n, xe === e && (Ne & n) === n && (we === 4 || we === 3 && (Ne & 130023424) === Ne && 500 > he() - co ? on(e, 0) : ao |= n), Be(e, t)
    }

    function wa(e, t) {
        t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Rr, Rr <<= 1, (Rr & 130023424) === 0 && (Rr = 4194304)));
        var n = Ie();
        e = Ct(e, t), e !== null && (Hn(e, t, n), Be(e, n))
    }

    function Cf(e) {
        var t = e.memoizedState, n = 0;
        t !== null && (n = t.retryLane), wa(e, n)
    }

    function _f(e, t) {
        var n = 0;
        switch (e.tag) {
            case 13:
                var r = e.stateNode, l = e.memoizedState;
                l !== null && (n = l.retryLane);
                break;
            case 19:
                r = e.stateNode;
                break;
            default:
                throw Error(c(314))
        }
        r !== null && r.delete(t), wa(e, n)
    }

    var ka;
    ka = function (e, t, n) {
        if (e !== null) if (e.memoizedProps !== t.pendingProps || Ae.current) He = !0; else {
            if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return He = !1, df(e, t, n);
            He = (e.flags & 131072) !== 0
        } else He = !1, se && (t.flags & 1048576) !== 0 && bu(t, Jr, t.index);
        switch (t.lanes = 0, t.tag) {
            case 2:
                var r = t.type;
                dl(e, t), e = t.pendingProps;
                var l = Sn(t, Re.current);
                Pn(t, n), l = Hi(null, t, r, e, l, n);
                var i = Vi();
                return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, $e(r) ? (i = !0, Xr(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ii(t), l.updater = cl, t.stateNode = l, l._reactInternals = t, Xi(t, r, e, n), t = qi(null, t, r, !0, i, n)) : (t.tag = 0, se && i && Ci(t), Ue(null, t, l, n), t = t.child), t;
            case 16:
                r = t.elementType;
                e:{
                    switch (dl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Pf(r), e = ut(r, e), l) {
                        case 0:
                            t = Ji(null, t, r, e, n);
                            break e;
                        case 1:
                            t = Ks(null, t, r, e, n);
                            break e;
                        case 11:
                            t = Hs(null, t, r, e, n);
                            break e;
                        case 14:
                            t = Vs(null, t, r, ut(r.type, e), n);
                            break e
                    }
                    throw Error(c(306, r, ""))
                }
                return t;
            case 0:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ut(r, l), Ji(e, t, r, l, n);
            case 1:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ut(r, l), Ks(e, t, r, l, n);
            case 3:
                e:{
                    if (Ys(t), e === null) throw Error(c(387));
                    r = t.pendingProps, i = t.memoizedState, l = i.element, ss(e, t), rl(t, r, null, n);
                    var o = t.memoizedState;
                    if (r = o.element, i.isDehydrated) if (i = {
                        element: r,
                        isDehydrated: !1,
                        cache: o.cache,
                        pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                        transitions: o.transitions
                    }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
                        l = Rn(Error(c(423)), t), t = Xs(e, t, r, n, l);
                        break e
                    } else if (r !== l) {
                        l = Rn(Error(c(424)), t), t = Xs(e, t, r, n, l);
                        break e
                    } else for (Ge = It(t.stateNode.containerInfo.firstChild), Xe = t, se = !0, ot = null, n = os(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling; else {
                        if (Cn(), r === l) {
                            t = Nt(e, t, n);
                            break e
                        }
                        Ue(e, t, r, n)
                    }
                    t = t.child
                }
                return t;
            case 5:
                return fs(t), e === null && Pi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, gi(r, l) ? o = null : i !== null && gi(r, i) && (t.flags |= 32), Qs(e, t), Ue(e, t, o, n), t.child;
            case 6:
                return e === null && Pi(t), null;
            case 13:
                return Gs(e, t, n);
            case 4:
                return Oi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _n(t, null, r, n) : Ue(e, t, r, n), t.child;
            case 11:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ut(r, l), Hs(e, t, r, l, n);
            case 7:
                return Ue(e, t, t.pendingProps, n), t.child;
            case 8:
                return Ue(e, t, t.pendingProps.children, n), t.child;
            case 12:
                return Ue(e, t, t.pendingProps.children, n), t.child;
            case 10:
                e:{
                    if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, ne(el, r._currentValue), r._currentValue = o, i !== null) if (it(i.value, o)) {
                        if (i.children === l.children && !Ae.current) {
                            t = Nt(e, t, n);
                            break e
                        }
                    } else for (i = t.child, i !== null && (i.return = t); i !== null;) {
                        var u = i.dependencies;
                        if (u !== null) {
                            o = i.child;
                            for (var s = u.firstContext; s !== null;) {
                                if (s.context === r) {
                                    if (i.tag === 1) {
                                        s = _t(-1, n & -n), s.tag = 2;
                                        var m = i.updateQueue;
                                        if (m !== null) {
                                            m = m.shared;
                                            var g = m.pending;
                                            g === null ? s.next = s : (s.next = g.next, g.next = s), m.pending = s
                                        }
                                    }
                                    i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), ji(i.return, n, t), u.lanes |= n;
                                    break
                                }
                                s = s.next
                            }
                        } else if (i.tag === 10) o = i.type === t.type ? null : i.child; else if (i.tag === 18) {
                            if (o = i.return, o === null) throw Error(c(341));
                            o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), ji(o, n, t), o = i.sibling
                        } else o = i.child;
                        if (o !== null) o.return = i; else for (o = i; o !== null;) {
                            if (o === t) {
                                o = null;
                                break
                            }
                            if (i = o.sibling, i !== null) {
                                i.return = o.return, o = i;
                                break
                            }
                            o = o.return
                        }
                        i = o
                    }
                    Ue(e, t, l.children, n), t = t.child
                }
                return t;
            case 9:
                return l = t.type, r = t.pendingProps.children, Pn(t, n), l = be(l), r = r(l), t.flags |= 1, Ue(e, t, r, n), t.child;
            case 14:
                return r = t.type, l = ut(r, t.pendingProps), l = ut(r.type, l), Vs(e, t, r, l, n);
            case 15:
                return Bs(e, t, t.type, t.pendingProps, n);
            case 17:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ut(r, l), dl(e, t), t.tag = 1, $e(r) ? (e = !0, Xr(t)) : e = !1, Pn(t, n), Is(t, r, l), Xi(t, r, l, n), qi(null, t, r, !0, e, n);
            case 19:
                return Js(e, t, n);
            case 22:
                return Ws(e, t, n)
        }
        throw Error(c(156, t.tag))
    };

    function Sa(e, t) {
        return eu(e, t)
    }

    function Nf(e, t, n, r) {
        this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function nt(e, t, n, r) {
        return new Nf(e, t, n, r)
    }

    function wo(e) {
        return e = e.prototype, !(!e || !e.isReactComponent)
    }

    function Pf(e) {
        if (typeof e == "function") return wo(e) ? 1 : 0;
        if (e != null) {
            if (e = e.$$typeof, e === dt) return 11;
            if (e === pt) return 14
        }
        return 2
    }

    function Qt(e, t) {
        var n = e.alternate;
        return n === null ? (n = nt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n
    }

    function El(e, t, n, r, l, i) {
        var o = 2;
        if (r = e, typeof e == "function") wo(e) && (o = 1); else if (typeof e == "string") o = 5; else e:switch (e) {
            case me:
                return sn(n.children, l, i, t);
            case Me:
                o = 8, l |= 8;
                break;
            case ft:
                return e = nt(12, n, t, l | 2), e.elementType = ft, e.lanes = i, e;
            case Qe:
                return e = nt(13, n, t, l), e.elementType = Qe, e.lanes = i, e;
            case rt:
                return e = nt(19, n, t, l), e.elementType = rt, e.lanes = i, e;
            case de:
                return Cl(n, l, i, t);
            default:
                if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                    case wt:
                        o = 10;
                        break e;
                    case Xt:
                        o = 9;
                        break e;
                    case dt:
                        o = 11;
                        break e;
                    case pt:
                        o = 14;
                        break e;
                    case Fe:
                        o = 16, r = null;
                        break e
                }
                throw Error(c(130, e == null ? e : typeof e, ""))
        }
        return t = nt(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t
    }

    function sn(e, t, n, r) {
        return e = nt(7, e, r, t), e.lanes = n, e
    }

    function Cl(e, t, n, r) {
        return e = nt(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = {isHidden: !1}, e
    }

    function ko(e, t, n) {
        return e = nt(6, e, null, t), e.lanes = n, e
    }

    function So(e, t, n) {
        return t = nt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        }, t
    }

    function Lf(e, t, n, r, l) {
        this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Yl(0), this.expirationTimes = Yl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Yl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null
    }

    function xo(e, t, n, r, l, i, o, u, s) {
        return e = new Lf(e, t, n, u, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = nt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        }, Ii(i), e
    }

    function Rf(e, t, n) {
        var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {$$typeof: oe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n}
    }

    function xa(e) {
        if (!e) return Dt;
        e = e._reactInternals;
        e:{
            if (Gt(e) !== e || e.tag !== 1) throw Error(c(170));
            var t = e;
            do {
                switch (t.tag) {
                    case 3:
                        t = t.stateNode.context;
                        break e;
                    case 1:
                        if ($e(t.type)) {
                            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                            break e
                        }
                }
                t = t.return
            } while (t !== null);
            throw Error(c(171))
        }
        if (e.tag === 1) {
            var n = e.type;
            if ($e(n)) return Zu(e, n, t)
        }
        return t
    }

    function Ea(e, t, n, r, l, i, o, u, s) {
        return e = xo(n, r, !0, e, l, i, o, u, s), e.context = xa(null), n = e.current, r = Ie(), l = Bt(n), i = _t(r, l), i.callback = t ?? null, At(n, i, l), e.current.lanes = l, Hn(e, l, r), Be(e, r), e
    }

    function _l(e, t, n, r) {
        var l = t.current, i = Ie(), o = Bt(l);
        return n = xa(n), t.context === null ? t.context = n : t.pendingContext = n, t = _t(i, o), t.payload = {element: e}, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = At(l, t, o), e !== null && (ct(e, l, o, i), nl(e, l, o)), o
    }

    function Nl(e) {
        if (e = e.current, !e.child) return null;
        switch (e.child.tag) {
            case 5:
                return e.child.stateNode;
            default:
                return e.child.stateNode
        }
    }

    function Ca(e, t) {
        if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }

    function Eo(e, t) {
        Ca(e, t), (e = e.alternate) && Ca(e, t)
    }

    function zf() {
        return null
    }

    var _a = typeof reportError == "function" ? reportError : function (e) {
        console.error(e)
    };

    function Co(e) {
        this._internalRoot = e
    }

    Pl.prototype.render = Co.prototype.render = function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(c(409));
        _l(e, t, null, null)
    }, Pl.prototype.unmount = Co.prototype.unmount = function () {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            ln(function () {
                _l(null, e, null, null)
            }), t[kt] = null
        }
    };

    function Pl(e) {
        this._internalRoot = e
    }

    Pl.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
            var t = su();
            e = {blockedOn: null, target: e, priority: t};
            for (var n = 0; n < Tt.length && t !== 0 && t < Tt[n].priority; n++) ;
            Tt.splice(n, 0, e), n === 0 && fu(e)
        }
    };

    function _o(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }

    function Ll(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    }

    function Na() {
    }

    function Tf(e, t, n, r, l) {
        if (l) {
            if (typeof r == "function") {
                var i = r;
                r = function () {
                    var m = Nl(o);
                    i.call(m)
                }
            }
            var o = Ea(t, r, e, 0, null, !1, !1, "", Na);
            return e._reactRootContainer = o, e[kt] = o.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(), o
        }
        for (; l = e.lastChild;) e.removeChild(l);
        if (typeof r == "function") {
            var u = r;
            r = function () {
                var m = Nl(s);
                u.call(m)
            }
        }
        var s = xo(e, 0, !1, null, null, !1, !1, "", Na);
        return e._reactRootContainer = s, e[kt] = s.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(function () {
            _l(t, s, n, r)
        }), s
    }

    function Rl(e, t, n, r, l) {
        var i = n._reactRootContainer;
        if (i) {
            var o = i;
            if (typeof l == "function") {
                var u = l;
                l = function () {
                    var s = Nl(o);
                    u.call(s)
                }
            }
            _l(t, o, e, l)
        } else o = Tf(n, t, e, l, r);
        return Nl(o)
    }

    ou = function (e) {
        switch (e.tag) {
            case 3:
                var t = e.stateNode;
                if (t.current.memoizedState.isDehydrated) {
                    var n = $n(t.pendingLanes);
                    n !== 0 && (Xl(t, n | 1), Be(t, he()), (B & 6) === 0 && (jn = he() + 500, Mt()))
                }
                break;
            case 13:
                ln(function () {
                    var r = Ct(e, 1);
                    if (r !== null) {
                        var l = Ie();
                        ct(r, e, 1, l)
                    }
                }), Eo(e, 1)
        }
    }, Gl = function (e) {
        if (e.tag === 13) {
            var t = Ct(e, 134217728);
            if (t !== null) {
                var n = Ie();
                ct(t, e, 134217728, n)
            }
            Eo(e, 134217728)
        }
    }, uu = function (e) {
        if (e.tag === 13) {
            var t = Bt(e), n = Ct(e, t);
            if (n !== null) {
                var r = Ie();
                ct(n, e, t, r)
            }
            Eo(e, t)
        }
    }, su = function () {
        return b
    }, au = function (e, t) {
        var n = b;
        try {
            return b = e, t()
        } finally {
            b = n
        }
    }, Hl = function (e, t, n) {
        switch (t) {
            case"input":
                if (Ul(e, n), t = n.name, n.type === "radio" && t != null) {
                    for (n = e; n.parentNode;) n = n.parentNode;
                    for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                        var r = n[t];
                        if (r !== e && r.form === e.form) {
                            var l = Kr(r);
                            if (!l) throw Error(c(90));
                            Uo(r), Ul(r, l)
                        }
                    }
                }
                break;
            case"textarea":
                Fo(e, n);
                break;
            case"select":
                t = n.value, t != null && an(e, !!n.multiple, t, !1)
        }
    }, Yo = vo, Xo = ln;
    var jf = {usingClientEntryPoint: !1, Events: [lr, wn, Kr, Qo, Ko, vo]},
        gr = {findFiberByHostInstance: Zt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom"}, Uf = {
            bundleType: gr.bundleType,
            version: gr.version,
            rendererPackageName: gr.rendererPackageName,
            rendererConfig: gr.rendererConfig,
            overrideHookState: null,
            overrideHookStateDeletePath: null,
            overrideHookStateRenamePath: null,
            overrideProps: null,
            overridePropsDeletePath: null,
            overridePropsRenamePath: null,
            setErrorHandler: null,
            setSuspenseHandler: null,
            scheduleUpdate: null,
            currentDispatcherRef: F.ReactCurrentDispatcher,
            findHostInstanceByFiber: function (e) {
                return e = qo(e), e === null ? null : e.stateNode
            },
            findFiberByHostInstance: gr.findFiberByHostInstance || zf,
            findHostInstancesForRefresh: null,
            scheduleRefresh: null,
            scheduleRoot: null,
            setRefreshHandler: null,
            getCurrentFiber: null,
            reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
        };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var zl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!zl.isDisabled && zl.supportsFiber) try {
            Pr = zl.inject(Uf), mt = zl
        } catch {
        }
    }
    return We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jf, We.createPortal = function (e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!_o(t)) throw Error(c(200));
        return Rf(e, t, null, n)
    }, We.createRoot = function (e, t) {
        if (!_o(e)) throw Error(c(299));
        var n = !1, r = "", l = _a;
        return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = xo(e, 1, !1, null, null, n, !1, r, l), e[kt] = t.current, tr(e.nodeType === 8 ? e.parentNode : e), new Co(t)
    }, We.findDOMNode = function (e) {
        if (e == null) return null;
        if (e.nodeType === 1) return e;
        var t = e._reactInternals;
        if (t === void 0) throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
        return e = qo(t), e = e === null ? null : e.stateNode, e
    }, We.flushSync = function (e) {
        return ln(e)
    }, We.hydrate = function (e, t, n) {
        if (!Ll(t)) throw Error(c(200));
        return Rl(null, e, t, !0, n)
    }, We.hydrateRoot = function (e, t, n) {
        if (!_o(e)) throw Error(c(405));
        var r = n != null && n.hydratedSources || null, l = !1, i = "", o = _a;
        if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Ea(t, null, e, 1, n ?? null, l, !1, i, o), e[kt] = t.current, tr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
        return new Pl(t)
    }, We.render = function (e, t, n) {
        if (!Ll(t)) throw Error(c(200));
        return Rl(null, e, t, !1, n)
    }, We.unmountComponentAtNode = function (e) {
        if (!Ll(e)) throw Error(c(40));
        return e._reactRootContainer ? (ln(function () {
            Rl(null, null, e, !1, function () {
                e._reactRootContainer = null, e[kt] = null
            })
        }), !0) : !1
    }, We.unstable_batchedUpdates = vo, We.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
        if (!Ll(n)) throw Error(c(200));
        if (e == null || e._reactInternals === void 0) throw Error(c(38));
        return Rl(e, t, n, !1, r)
    }, We.version = "18.3.1-next-f1338f8080-20240426", We
}

var Ia;

function Hf() {
    if (Ia) return Lo.exports;
    Ia = 1;

    function h() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)
        } catch (k) {
            console.error(k)
        }
    }

    return h(), Lo.exports = $f(), Lo.exports
}

var Oa;

function Vf() {
    if (Oa) return Tl;
    Oa = 1;
    var h = Hf();
    return Tl.createRoot = h.createRoot, Tl.hydrateRoot = h.hydrateRoot, Tl
}

var Bf = Vf();
const Wf = new Set(["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "adf.ly", "bit.do", "cutt.ly", "rebrand.ly", "shorturl.at", "tiny.cc", "rb.gy", "lnkd.in", "db.tt", "qr.ae", "t.ly", "s.id", "v.gd"]),
    Qf = new Set(["zip", "mov", "tk", "ml", "ga", "cf", "gq", "xyz", "top", "click", "link", "work", "support", "buzz", "rest", "cam", "icu"]),
    Kf = {
        paypal: ["paypal.com"],
        google: ["google.com", "google.com.my"],
        microsoft: ["microsoft.com", "live.com", "office.com"],
        apple: ["apple.com", "icloud.com"],
        amazon: ["amazon.com"],
        facebook: ["facebook.com"],
        instagram: ["instagram.com"],
        github: ["github.com"],
        maybank: ["maybank2u.com.my", "maybank.com"],
        cimb: ["cimbclicks.com.my", "cimb.com.my"]
    },
    Yf = ["login", "log-in", "signin", "sign-in", "verify", "verification", "secure", "account", "update", "bank", "password", "passwd", "credential", "wallet", "confirm", "suspend", "unlock", "billing", "kyc", "refund", "urgent"],
    Xf = ["redirect", "redirect_uri", "url", "next", "return", "return_to", "goto", "target", "dest"];

function Gf(h, k, c) {
    return Math.max(k, Math.min(c, h))
}

function Zf(h) {
    return h >= 50 ? "high-risk" : h >= 20 ? "suspicious" : "safe"
}

function To(h) {
    return !!(/^(\d{1,3}\.){3}\d{1,3}$/.test(h) || h.startsWith("[") && h.endsWith("]") || /^[0-9a-fA-F:]+$/.test(h) && h.includes(":"))
}

function Jf(h) {
    for (let k = 0; k < h.length; k++) if (h.charCodeAt(k) > 127) return !0;
    return !1
}

function qf(h) {
    return h ? h.split(".").filter(Boolean).length : 0
}

function bf(h) {
    const k = h.split(".").filter(Boolean);
    return k.length >= 2 ? k[k.length - 1].toLowerCase() : ""
}

function kr(h) {
    try {
        return decodeURIComponent(h)
    } catch {
        return h
    }
}

function ed(h, k) {
    return k.some(c => h === c || h.endsWith("." + c))
}

function td(h) {
    if (!h || h === "?") return "(none)";
    try {
        const k = new URLSearchParams(h), c = [];
        return k.forEach((D, O) => {
            c.push(`${O}=${D}`)
        }), c.length ? c.join(", ") : "(none)"
    } catch {
        return h.slice(1)
    }
}

function nd(h) {
    return {
        protocol: h.protocol,
        hostname: h.hostname || "(none)",
        pathname: h.pathname || "/",
        queryParams: td(h.search),
        port: h.port || "(default)",
        username: h.username || ""
    }
}

function Ce(h, k) {
    h.some(c => c.id === k.id) || h.push(k)
}

function rd(h) {
    const k = h.match(/^\[[^\]]*\]\(([^)\s]+)\)\s*$/);
    return k ? k[1] : h
}

function ld(h) {
    const k = rd(h.trim()), c = [];
    if (!k) return {
        input: h,
        normalizedUrl: "",
        valid: !1,
        score: 0,
        level: "invalid",
        parsed: null,
        findings: [{
            id: "empty",
            title: "Empty input",
            severity: "low",
            points: 0,
            explanation: "Enter a URL to analyze."
        }]
    };
    let D = null, O = k, W = !1;
    try {
        D = new URL(k)
    } catch {
        if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(k)) try {
            D = new URL("https://" + k), W = !0, O = D.href
        } catch {
            D = null
        }
    }
    if (!D) {
        const R = k.toLowerCase(), F = ["javascript:", "data:", "vbscript:"].find(ke => R.startsWith(ke));
        return F ? (Ce(c, {
            id: "dangerous-scheme",
            title: "Dangerous URL scheme",
            severity: "high",
            points: 100,
            explanation: `The URL uses the "${F}" scheme, which can execute code or embed active content. This is a common vector for XSS and phishing.`
        }), {
            input: k,
            normalizedUrl: k,
            valid: !0,
            score: 100,
            level: "high-risk",
            parsed: {
                protocol: F,
                hostname: "(n/a)",
                pathname: "(n/a)",
                queryParams: "(n/a)",
                port: "(n/a)",
                username: ""
            },
            findings: c
        }) : {
            input: k,
            normalizedUrl: k,
            valid: !1,
            score: 0,
            level: "invalid",
            parsed: null,
            findings: [{
                id: "invalid",
                title: "Invalid URL",
                severity: "low",
                points: 0,
                explanation: "The input could not be parsed as a URL. Check for typos or include a scheme like https://."
            }]
        }
    }
    W || (O = D.href);
    const G = D.protocol.toLowerCase(), V = D.hostname.toLowerCase();
    if ((G === "javascript:" || G === "data:" || G === "vbscript:") && Ce(c, {
        id: "dangerous-scheme",
        title: "Dangerous URL scheme",
        severity: "high",
        points: 100,
        explanation: `The URL uses the "${G}" scheme, which can execute code or embed active content. This is a common vector for XSS and phishing.`
    }), G === "http:" ? Ce(c, {
        id: "http",
        title: "Not using HTTPS",
        severity: "medium",
        points: 15,
        explanation: "The URL uses plain HTTP. Data sent over HTTP is not encrypted and can be intercepted or modified in transit."
    }) : G !== "https:" && G !== "javascript:" && G !== "data:" && G !== "vbscript:" && Ce(c, {
        id: "unusual-scheme",
        title: "Unusual URL scheme",
        severity: "medium",
        points: 10,
        explanation: `The URL uses the "${G}" scheme, which is uncommon for regular web links and may be unexpected.`
    }), W && Ce(c, {
        id: "missing-scheme",
        title: "Missing scheme (assumed https://)",
        severity: "low",
        points: 5,
        explanation: "No scheme was provided; https:// was assumed for analysis. Real links should include an explicit scheme."
    }), V && To(V) && Ce(c, {
        id: "ip-host",
        title: "Host is a raw IP address",
        severity: "high",
        points: 40,
        explanation: "The URL points directly to an IP address instead of a domain name. Legitimate sites rarely do this; it is often used to evade blocklists."
    }), D.port && D.port !== "80" && D.port !== "443" && Ce(c, {
        id: "non-standard-port",
        title: "Non-standard port detected",
        severity: "medium",
        points: 15,
        explanation: `The URL specifies port ${D.port}. Legitimate web services usually use default ports (80/443); unusual ports can indicate testing servers or proxies.`
    }), (D.username || D.password) && Ce(c, {
        id: "credentials",
        title: "Embedded credentials in URL",
        severity: "high",
        points: 45,
        explanation: 'The URL contains a username or password before the hostname (the "user@host" pattern). This is a classic phishing trick to make the real host look like part of the path.'
    }), (V.split(".").some(R => R.startsWith("xn--")) || Jf(V)) && Ce(c, {
        id: "punycode",
        title: "Punycode or non-ASCII characters in host",
        severity: "high",
        points: 40,
        explanation: "The hostname contains punycode (xn--) or non-ASCII characters. This can be used for homograph attacks that make a malicious domain look like a trusted one."
    }), V && !To(V)) {
        for (const [R, F] of Object.entries(Kf)) if (V.includes(R) && !ed(V, F)) {
            Ce(c, {
                id: "brand-impersonation",
                title: `Possible brand impersonation (${R})`,
                severity: "high",
                points: 35,
                explanation: `The hostname contains "${R}" but does not match its known official domain(s) (${F.join(", ")}). Phishing links often disguise fake domains with trusted brand names.`
            });
            break
        }
    }
    const ie = bf(V);
    ie && Qf.has(ie) && !To(V) && Ce(c, {
        id: "suspicious-tld",
        title: `High-risk or commonly abused TLD (.${ie})`,
        severity: "medium",
        points: 15,
        explanation: `The ".${ie}" top-level domain is frequently abused for disposable phishing sites or file-extension spoofing.`
    });
    const ae = qf(V);
    if (ae >= 5 && Ce(c, {
        id: "many-subdomains",
        title: "Excessive subdomains",
        severity: "medium",
        points: 15,
        explanation: `The hostname has ${ae} dot-separated labels. Deeply nested subdomains are often used to bury the real domain and mimic trusted brands.`
    }), k.length > 120) {
        const R = k.length > 200 ? 15 : 10;
        Ce(c, {
            id: "long-url",
            title: "Suspiciously long URL",
            severity: k.length > 200 ? "medium" : "low",
            points: R,
            explanation: `The URL is ${k.length} characters long. Unusually long URLs can hide the real destination or carry obfuscated payloads.`
        })
    }
    const Q = V.replace(/^www\./, "");
    Wf.has(Q) && Ce(c, {
        id: "shortener",
        title: "Known URL shortener",
        severity: "medium",
        points: 20,
        explanation: `The link uses "${Q}", a URL shortener. Shorteners hide the real destination, which can be abused to mask malicious links.`
    });
    const J = D.pathname + D.search;
    /%25[0-9a-fA-F]{2}/.test(J) && Ce(c, {
        id: "double-encoding",
        title: "Double URL encoding detected",
        severity: "medium",
        points: 20,
        explanation: 'The path or query contains double-encoded characters (like "%252f"). This technique is often used to evade simple security filters.'
    });
    try {
        const R = new URLSearchParams(D.search);
        for (const [F, ke] of R.entries()) {
            const oe = F.toLowerCase(), me = kr(ke).trim().toLowerCase();
            if (Xf.includes(oe) && /^https?:\/\//.test(me)) {
                Ce(c, {
                    id: "open-redirect",
                    title: `Redirect parameter points to another URL (${F})`,
                    severity: "medium",
                    points: 20,
                    explanation: `The "${F}" query parameter contains an embedded HTTP/HTTPS URL. Attackers abuse redirect parameters to bounce victims through a trusted site to a malicious one.`
                });
                break
            }
        }
    } catch {
    }
    const Pe = kr(kr(D.pathname)), Le = kr(kr(D.search)), ee = [V, Pe, Le].join(" ").toLowerCase(),
        H = Yf.filter(R => ee.includes(R));
    if (H.length > 0) {
        const R = Math.min(30, 10 + (H.length - 1) * 5);
        Ce(c, {
            id: "phishing-keywords",
            title: "Phishing-related keywords detected",
            severity: H.length >= 3 ? "high" : "medium",
            points: R,
            explanation: `Found suspicious keywords (${H.slice(0, 6).join(", ")}${H.length > 6 ? ", …" : ""}) in the host/path/query. These often appear in credential-harvesting pages.`
        })
    }
    c.length === 0 && Ce(c, {
        id: "clean",
        title: "No heuristic rules triggered",
        severity: "low",
        points: 0,
        explanation: "No common static red flags were detected. This does NOT guarantee the URL is safe — only that it passed these basic checks."
    });
    const Oe = Gf(c.reduce((R, F) => R + F.points, 0), 0, 100), De = Zf(Oe);
    return {input: k, normalizedUrl: O, valid: !0, score: Oe, level: De, parsed: nd(D), findings: c}
}

const Da = {safe: "SAFE", suspicious: "SUSPICIOUS", "high-risk": "HIGH RISK", invalid: "INVALID"};

function id({score: h, level: k}) {
    const c = k === "invalid" ? "Invalid URL" : `Risk score ${h} out of 100, ${Da[k]}`;
    return x.jsxs("div", {
        className: `score-badge ${k}`,
        "aria-label": c,
        "aria-live": "polite",
        children: [x.jsxs("div", {
            className: "score-number",
            children: [k === "invalid" ? "—" : h, k !== "invalid" && x.jsx("span", {
                className: "score-denom",
                children: "/100"
            })]
        }), x.jsx("div", {className: "score-level", children: Da[k]})]
    })
}

function od({parsed: h}) {
    const k = [{label: "Protocol", value: h.protocol, mono: !0}, {
        label: "Hostname",
        value: h.hostname,
        mono: !0
    }, {label: "Port", value: h.port, mono: !0}, {label: "Path", value: h.pathname, mono: !0}, {
        label: "Query params",
        value: h.queryParams,
        mono: !0
    }];
    return h.username && k.push({label: "Username", value: h.username, mono: !0}), x.jsxs("div", {
        className: "panel",
        children: [x.jsx("h2", {children: "Parsed URL breakdown"}), x.jsx("dl", {
            className: "breakdown-list",
            children: k.map(c => x.jsxs("div", {
                className: "breakdown-row",
                children: [x.jsx("dt", {children: c.label}), x.jsx("dd", {
                    className: c.mono ? "mono" : "",
                    children: c.label === "Username" ? x.jsxs("span", {
                        className: "warn-inline",
                        children: [c.value, " (credential present)"]
                    }) : c.value
                })]
            }, c.label))
        })]
    })
}

const ud = {high: "HIGH", medium: "MEDIUM", low: "LOW"};

function sd({findings: h}) {
    return h.length === 0 ? x.jsx("p", {
        className: "muted",
        children: "No findings."
    }) : x.jsx("ul", {
        className: "findings-list",
        children: h.map(k => x.jsxs("li", {
            className: `finding severity-${k.severity}`,
            children: [x.jsxs("div", {
                className: "finding-top",
                children: [x.jsx("span", {
                    className: `sev-pill ${k.severity}`,
                    children: ud[k.severity]
                }), x.jsx("span", {
                    className: "finding-title",
                    children: k.title
                }), x.jsx("span", {className: "finding-points", children: k.points > 0 ? `+${k.points} pts` : "0 pts"})]
            }), x.jsx("p", {className: "finding-explanation", children: k.explanation})]
        }, k.id))
    })
}

const Ma = "url-risk-history-v1", ad = 10, cd = [{
    label: "Safe example",
    url: "https://www.wikipedia.org/wiki/Phishing",
    tone: "safe"
}, {
    label: "Suspicious example",
    url: "https://secure-login.example-support.com/verify-account",
    tone: "suspicious"
}, {
    label: "High-risk example",
    url: "http://admin:pass@192.168.0.1.xn--paypa1-6ve.com/login/verify?redirect=https://bit.ly/3fake",
    tone: "high-risk"
}];

function fd() {
    try {
        const h = localStorage.getItem(Ma);
        if (!h) return [];
        const k = JSON.parse(h);
        return Array.isArray(k) ? k.filter(c => c && typeof c == "object" && typeof c.id == "string" && typeof c.input == "string") : []
    } catch {
        return []
    }
}

function dd(h) {
    localStorage.setItem(Ma, JSON.stringify(h))
}

function pd() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function md(h) {
    try {
        return new Date(h).toLocaleString()
    } catch {
        return h
    }
}

function hd(h) {
    return h === "high-risk" ? "High risk" : h === "suspicious" ? "Suspicious" : h === "invalid" ? "Invalid" : "Safe"
}

function vd() {
    const [h, k] = Yt.useState(""), [c, D] = Yt.useState(null), [O, W] = Yt.useState(() => fd()), [G, V] = Yt.useState(0), [Z, ie] = Yt.useState(null),
        ae = Yt.useRef(null), Q = R => {
            ie(R), ae.current && window.clearTimeout(ae.current), ae.current = window.setTimeout(() => ie(null), 1600)
        };
    Yt.useEffect(() => {
        dd(O)
    }, [O]);
    const J = (R, F = "manual") => {
        const ke = R.trim();
        if (!ke) {
            D(null), ie(null);
            return
        }
        const oe = ld(ke);
        if (D(oe), V(me => me + 1), F === "history" && Q("Re-checked from history."), oe.valid) {
            const me = {
                id: pd(),
                input: oe.input,
                normalizedUrl: oe.normalizedUrl,
                score: oe.score,
                level: oe.level,
                checkedAt: new Date().toISOString()
            };
            W(Me => [me, ...Me.filter(ft => ft.input !== me.input)].slice(0, ad))
        }
    }, Pe = R => {
        R.preventDefault(), J(h)
    }, Le = R => {
        k(R), J(R, "sample")
    }, ee = R => {
        k(R.input), J(R.input, "history")
    }, H = () => {
        W([]), Q("History cleared.")
    }, Oe = () => {
        k(""), D(null), Q("Result cleared.")
    }, De = async () => {
        if (!c) return;
        const R = c.normalizedUrl || c.input;
        try {
            await navigator.clipboard.writeText(R), Q("Copied URL to clipboard.")
        } catch {
            const F = document.createElement("textarea");
            F.value = R, F.style.position = "fixed", F.style.opacity = "0", document.body.appendChild(F), F.select(), document.execCommand("copy"), document.body.removeChild(F), Q("Copied URL to clipboard.")
        }
    };
    return x.jsxs("div", {
        className: "app",
        children: [x.jsxs("header", {
            className: "app-header",
            children: [x.jsx("h1", {children: "URL Risk Analyzer"}), x.jsx("p", {
                className: "tagline",
                children: "Static, client-side checks for common link red flags. Nothing leaves your browser."
            })]
        }), x.jsxs("div", {
            className: "disclaimer",
            role: "note",
            children: [x.jsx("span", {
                className: "disclaimer-icon",
                "aria-hidden": "true",
                children: "⚠"
            }), x.jsxs("div", {children: [x.jsx("strong", {children: "Static heuristic analysis only."}), " This tool does not query live threat databases, does not visit the URL, and cannot guarantee a link is safe or malicious. Use it as a quick signal, not a verdict."]})]
        }), x.jsxs("section", {
            className: "panel",
            children: [x.jsx("h2", {children: "Check a URL"}), x.jsxs("form", {
                className: "input-row",
                onSubmit: Pe,
                children: [x.jsx("label", {
                    className: "sr-only",
                    htmlFor: "url-input",
                    children: "URL to analyze"
                }), x.jsx("input", {
                    id: "url-input",
                    className: "url-input",
                    type: "text",
                    value: h,
                    onChange: R => k(R.target.value),
                    placeholder: "Paste a URL, e.g. https://example.com/login",
                    autoComplete: "off",
                    spellCheck: !1
                }), x.jsx("button", {
                    type: "submit",
                    className: "btn-primary",
                    children: "Check URL"
                }), h && x.jsx("button", {
                    type: "button",
                    className: "btn-secondary btn-inline",
                    onClick: Oe,
                    children: "Clear"
                })]
            }), x.jsxs("div", {
                className: "samples",
                children: [x.jsx("span", {
                    className: "samples-label",
                    children: "Try a sample:"
                }), cd.map(R => x.jsx("button", {
                    type: "button",
                    className: `sample-btn sample-${R.tone}`,
                    onClick: () => Le(R.url),
                    title: R.url,
                    children: R.label
                }, R.label))]
            })]
        }), c && x.jsxs("div", {
            className: "result-fade", children: [x.jsxs("div", {
                className: "results-grid", children: [x.jsxs("section", {
                    className: "panel panel-result",
                    children: [x.jsxs("div", {
                        className: "result-header",
                        children: [x.jsxs("div", {
                            className: "result-header-left",
                            children: [x.jsx("h2", {children: "Risk assessment"}), x.jsxs("p", {
                                className: "analyzed-label",
                                children: ["Analyzed: ", x.jsx("code", {children: c.input || "(empty)"})]
                            }), c.normalizedUrl && c.normalizedUrl !== c.input && x.jsxs("p", {
                                className: "analyzed-label normalized-note",
                                children: ["Normalized: ", x.jsx("code", {children: c.normalizedUrl})]
                            })]
                        }), x.jsxs("div", {
                            className: "result-header-right",
                            children: [x.jsx(id, {score: c.score, level: c.level}), x.jsx("button", {
                                type: "button",
                                className: "btn-secondary btn-copy",
                                onClick: De,
                                title: "Copy the analyzed URL",
                                children: "Copy URL"
                            })]
                        })]
                    }), x.jsxs("div", {
                        className: "meter-wrap",
                        "aria-label": c.level === "invalid" ? "No risk score for invalid URL" : `Risk score ${c.score} out of 100`,
                        children: [x.jsx("div", {
                            className: "meter-track",
                            children: x.jsx("div", {
                                className: `meter-fill ${c.level}`,
                                style: {width: `${c.level === "invalid" ? 0 : c.score}%`}
                            })
                        }), x.jsxs("div", {
                            className: "meter-labels",
                            children: [x.jsx("span", {children: "0"}), x.jsx("span", {children: "Safe"}), x.jsx("span", {children: "Suspicious"}), x.jsx("span", {children: "High risk"}), x.jsx("span", {children: "100"})]
                        })]
                    })]
                }), c.parsed ? x.jsx(od, {parsed: c.parsed}) : x.jsxs("section", {
                    className: "panel",
                    children: [x.jsx("h2", {children: "Parsed URL breakdown"}), x.jsx("p", {
                        className: "muted",
                        children: "No parsed URL available (invalid input)."
                    })]
                })]
            }), x.jsxs("section", {
                className: "panel",
                children: [x.jsx("h2", {children: "Triggered rules"}), x.jsx("p", {
                    className: "muted",
                    style: {marginTop: 0},
                    children: "Each finding adds points to the risk score. The score is capped at 100."
                }), x.jsx(sd, {findings: c.findings})]
            })]
        }, G), x.jsxs("section", {
            className: "panel",
            children: [x.jsxs("div", {
                className: "panel-header-row",
                children: [x.jsx("h2", {children: "Recent checks"}), O.length > 0 && x.jsx("button", {
                    type: "button",
                    className: "btn-secondary",
                    onClick: H,
                    children: "Clear history"
                })]
            }), O.length === 0 ? x.jsx("p", {
                className: "muted",
                children: "No checks yet. Results you analyze will appear here (stored locally in your browser)."
            }) : x.jsx("ul", {
                className: "history-list",
                children: O.map(R => x.jsxs("li", {
                    className: "history-item",
                    children: [x.jsx("span", {
                        className: `history-badge ${R.level}`,
                        children: hd(R.level)
                    }), x.jsxs("span", {
                        className: "history-score",
                        children: [R.score, "/100"]
                    }), x.jsx("span", {
                        className: "history-url",
                        title: R.input,
                        children: R.input
                    }), x.jsx("span", {
                        className: "history-time",
                        children: md(R.checkedAt)
                    }), x.jsx("button", {
                        type: "button",
                        className: "history-action",
                        onClick: () => ee(R),
                        children: "Re-check"
                    })]
                }, R.id))
            })]
        }), x.jsx("footer", {
            className: "footer",
            children: x.jsxs("p", {
                children: ["Built with React + TypeScript. Analysis runs entirely in your browser using ", x.jsx("code", {children: "new URL()"}), " and static heuristics.", x.jsx("span", {
                    className: "muted",
                    children: " Never auto-opens links; dangerous URLs are shown as plain text only."
                })]
            })
        }), Z && x.jsx("div", {className: "notice-toast", role: "status", "aria-live": "polite", children: Z})]
    })
}

Bf.createRoot(document.getElementById("root")).render(x.jsx(Yt.StrictMode, {children: x.jsx(vd, {})}));
