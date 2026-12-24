(function () {
    const x = document.createElement("link").relList;
    if (x && x.supports && x.supports("modulepreload")) return;
    for (const O of document.querySelectorAll('link[rel="modulepreload"]')) A(O);
    new MutationObserver(O => {
        for (const V of O) if (V.type === "childList") for (const Y of V.addedNodes) Y.tagName === "LINK" && Y.rel === "modulepreload" && A(Y)
    }).observe(document, {childList: !0, subtree: !0});

    function c(O) {
        const V = {};
        return O.integrity && (V.integrity = O.integrity), O.referrerPolicy && (V.referrerPolicy = O.referrerPolicy), O.crossOrigin === "use-credentials" ? V.credentials = "include" : O.crossOrigin === "anonymous" ? V.credentials = "omit" : V.credentials = "same-origin", V
    }

    function A(O) {
        if (O.ep) return;
        O.ep = !0;
        const V = c(O);
        fetch(O.href, V)
    }
})();
var Cu = {exports: {}}, wr = {}, _u = {exports: {}}, D = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _a;

function If() {
    if (_a) return D;
    _a = 1;
    var h = Symbol.for("react.element"), x = Symbol.for("react.portal"), c = Symbol.for("react.fragment"),
        A = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), V = Symbol.for("react.provider"),
        Y = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"),
        me = Symbol.for("react.memo"), oe = Symbol.for("react.lazy"), $ = Symbol.iterator;

    function X(f) {
        return f === null || typeof f != "object" ? null : (f = $ && f[$] || f["@@iterator"], typeof f == "function" ? f : null)
    }

    var Le = {
        isMounted: function () {
            return !1
        }, enqueueForceUpdate: function () {
        }, enqueueReplaceState: function () {
        }, enqueueSetState: function () {
        }
    }, ye = Object.assign, Z = {};

    function G(f, y, M) {
        this.props = f, this.context = y, this.refs = Z, this.updater = M || Le
    }

    G.prototype.isReactComponent = {}, G.prototype.setState = function (f, y) {
        if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, f, y, "setState")
    }, G.prototype.forceUpdate = function (f) {
        this.updater.enqueueForceUpdate(this, f, "forceUpdate")
    };

    function se() {
    }

    se.prototype = G.prototype;

    function xe(f, y, M) {
        this.props = f, this.context = y, this.refs = Z, this.updater = M || Le
    }

    var I = xe.prototype = new se;
    I.constructor = xe, ye(I, G.prototype), I.isPureReactComponent = !0;
    var ne = Array.isArray, Oe = Object.prototype.hasOwnProperty, fe = {current: null},
        we = {key: !0, ref: !0, __self: !0, __source: !0};

    function Me(f, y, M) {
        var F, W = {}, Q = null, ee = null;
        if (y != null) for (F in y.ref !== void 0 && (ee = y.ref), y.key !== void 0 && (Q = "" + y.key), y) Oe.call(y, F) && !we.hasOwnProperty(F) && (W[F] = y[F]);
        var J = arguments.length - 2;
        if (J === 1) W.children = M; else if (1 < J) {
            for (var ie = Array(J), Qe = 0; Qe < J; Qe++) ie[Qe] = arguments[Qe + 2];
            W.children = ie
        }
        if (f && f.defaultProps) for (F in J = f.defaultProps, J) W[F] === void 0 && (W[F] = J[F]);
        return {$$typeof: h, type: f, key: Q, ref: ee, props: W, _owner: fe.current}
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

    function We(f, y) {
        return typeof f == "object" && f !== null && f.key != null ? Xt("" + f.key) : y.toString(36)
    }

    function rt(f, y, M, F, W) {
        var Q = typeof f;
        (Q === "undefined" || Q === "boolean") && (f = null);
        var ee = !1;
        if (f === null) ee = !0; else switch (Q) {
            case"string":
            case"number":
                ee = !0;
                break;
            case"object":
                switch (f.$$typeof) {
                    case h:
                    case x:
                        ee = !0
                }
        }
        if (ee) return ee = f, W = W(ee), f = F === "" ? "." + We(ee, 0) : F, ne(W) ? (M = "", f != null && (M = f.replace(dt, "$&/") + "/"), rt(W, y, M, "", function (Qe) {
            return Qe
        })) : W != null && (wt(W) && (W = ft(W, M + (!W.key || ee && ee.key === W.key ? "" : ("" + W.key).replace(dt, "$&/") + "/") + f)), y.push(W)), 1;
        if (ee = 0, F = F === "" ? "." : F + ":", ne(f)) for (var J = 0; J < f.length; J++) {
            Q = f[J];
            var ie = F + We(Q, J);
            ee += rt(Q, y, M, ie, W)
        } else if (ie = X(f), typeof ie == "function") for (f = ie.call(f), J = 0; !(Q = f.next()).done;) Q = Q.value, ie = F + We(Q, J++), ee += rt(Q, y, M, ie, W); else if (Q === "object") throw y = String(f), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
        return ee
    }

    function pt(f, y, M) {
        if (f == null) return f;
        var F = [], W = 0;
        return rt(f, F, "", "", function (Q) {
            return y.call(M, Q, W++)
        }), F
    }

    function De(f) {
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
        j = {ReactCurrentDispatcher: de, ReactCurrentBatchConfig: E, ReactCurrentOwner: fe};

    function N() {
        throw Error("act(...) is not supported in production builds of React.")
    }

    return D.Children = {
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
    }, D.Component = G, D.Fragment = c, D.Profiler = O, D.PureComponent = xe, D.StrictMode = A, D.Suspense = B, D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = j, D.act = N, D.cloneElement = function (f, y, M) {
        if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
        var F = ye({}, f.props), W = f.key, Q = f.ref, ee = f._owner;
        if (y != null) {
            if (y.ref !== void 0 && (Q = y.ref, ee = fe.current), y.key !== void 0 && (W = "" + y.key), f.type && f.type.defaultProps) var J = f.type.defaultProps;
            for (ie in y) Oe.call(y, ie) && !we.hasOwnProperty(ie) && (F[ie] = y[ie] === void 0 && J !== void 0 ? J[ie] : y[ie])
        }
        var ie = arguments.length - 2;
        if (ie === 1) F.children = M; else if (1 < ie) {
            J = Array(ie);
            for (var Qe = 0; Qe < ie; Qe++) J[Qe] = arguments[Qe + 2];
            F.children = J
        }
        return {$$typeof: h, type: f.type, key: W, ref: Q, props: F, _owner: ee}
    }, D.createContext = function (f) {
        return f = {
            $$typeof: Y,
            _currentValue: f,
            _currentValue2: f,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, f.Provider = {$$typeof: V, _context: f}, f.Consumer = f
    }, D.createElement = Me, D.createFactory = function (f) {
        var y = Me.bind(null, f);
        return y.type = f, y
    }, D.createRef = function () {
        return {current: null}
    }, D.forwardRef = function (f) {
        return {$$typeof: b, render: f}
    }, D.isValidElement = wt, D.lazy = function (f) {
        return {$$typeof: oe, _payload: {_status: -1, _result: f}, _init: De}
    }, D.memo = function (f, y) {
        return {$$typeof: me, type: f, compare: y === void 0 ? null : y}
    }, D.startTransition = function (f) {
        var y = E.transition;
        E.transition = {};
        try {
            f()
        } finally {
            E.transition = y
        }
    }, D.unstable_act = N, D.useCallback = function (f, y) {
        return de.current.useCallback(f, y)
    }, D.useContext = function (f) {
        return de.current.useContext(f)
    }, D.useDebugValue = function () {
    }, D.useDeferredValue = function (f) {
        return de.current.useDeferredValue(f)
    }, D.useEffect = function (f, y) {
        return de.current.useEffect(f, y)
    }, D.useId = function () {
        return de.current.useId()
    }, D.useImperativeHandle = function (f, y, M) {
        return de.current.useImperativeHandle(f, y, M)
    }, D.useInsertionEffect = function (f, y) {
        return de.current.useInsertionEffect(f, y)
    }, D.useLayoutEffect = function (f, y) {
        return de.current.useLayoutEffect(f, y)
    }, D.useMemo = function (f, y) {
        return de.current.useMemo(f, y)
    }, D.useReducer = function (f, y, M) {
        return de.current.useReducer(f, y, M)
    }, D.useRef = function (f) {
        return de.current.useRef(f)
    }, D.useState = function (f) {
        return de.current.useState(f)
    }, D.useSyncExternalStore = function (f, y, M) {
        return de.current.useSyncExternalStore(f, y, M)
    }, D.useTransition = function () {
        return de.current.useTransition()
    }, D.version = "18.3.1", D
}

var Na;

function zu() {
    return Na || (Na = 1, _u.exports = If()), _u.exports
}

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pa;

function Of() {
    if (Pa) return wr;
    Pa = 1;
    var h = zu(), x = Symbol.for("react.element"), c = Symbol.for("react.fragment"),
        A = Object.prototype.hasOwnProperty, O = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
        V = {key: !0, ref: !0, __self: !0, __source: !0};

    function Y(b, B, me) {
        var oe, $ = {}, X = null, Le = null;
        me !== void 0 && (X = "" + me), B.key !== void 0 && (X = "" + B.key), B.ref !== void 0 && (Le = B.ref);
        for (oe in B) A.call(B, oe) && !V.hasOwnProperty(oe) && ($[oe] = B[oe]);
        if (b && b.defaultProps) for (oe in B = b.defaultProps, B) $[oe] === void 0 && ($[oe] = B[oe]);
        return {$$typeof: x, type: b, key: X, ref: Le, props: $, _owner: O.current}
    }

    return wr.Fragment = c, wr.jsx = Y, wr.jsxs = Y, wr
}

var La;

function Mf() {
    return La || (La = 1, Cu.exports = Of()), Cu.exports
}

var S = Mf(), Yt = zu(), Rl = {}, Nu = {exports: {}}, Be = {}, Pu = {exports: {}}, Lu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var za;

function Df() {
    return za || (za = 1, (function (h) {
        function x(E, j) {
            var N = E.length;
            E.push(j);
            e:for (; 0 < N;) {
                var f = N - 1 >>> 1, y = E[f];
                if (0 < O(y, j)) E[f] = j, E[N] = y, N = f; else break e
            }
        }

        function c(E) {
            return E.length === 0 ? null : E[0]
        }

        function A(E) {
            if (E.length === 0) return null;
            var j = E[0], N = E.pop();
            if (N !== j) {
                E[0] = N;
                e:for (var f = 0, y = E.length, M = y >>> 1; f < M;) {
                    var F = 2 * (f + 1) - 1, W = E[F], Q = F + 1, ee = E[Q];
                    if (0 > O(W, N)) Q < y && 0 > O(ee, W) ? (E[f] = ee, E[Q] = N, f = Q) : (E[f] = W, E[F] = N, f = F); else if (Q < y && 0 > O(ee, N)) E[f] = ee, E[Q] = N, f = Q; else break e
                }
            }
            return j
        }

        function O(E, j) {
            var N = E.sortIndex - j.sortIndex;
            return N !== 0 ? N : E.id - j.id
        }

        if (typeof performance == "object" && typeof performance.now == "function") {
            var V = performance;
            h.unstable_now = function () {
                return V.now()
            }
        } else {
            var Y = Date, b = Y.now();
            h.unstable_now = function () {
                return Y.now() - b
            }
        }
        var B = [], me = [], oe = 1, $ = null, X = 3, Le = !1, ye = !1, Z = !1,
            G = typeof setTimeout == "function" ? setTimeout : null,
            se = typeof clearTimeout == "function" ? clearTimeout : null,
            xe = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

        function I(E) {
            for (var j = c(me); j !== null;) {
                if (j.callback === null) A(me); else if (j.startTime <= E) A(me), j.sortIndex = j.expirationTime, x(B, j); else break;
                j = c(me)
            }
        }

        function ne(E) {
            if (Z = !1, I(E), !ye) if (c(B) !== null) ye = !0, De(Oe); else {
                var j = c(me);
                j !== null && de(ne, j.startTime - E)
            }
        }

        function Oe(E, j) {
            ye = !1, Z && (Z = !1, se(Me), Me = -1), Le = !0;
            var N = X;
            try {
                for (I(j), $ = c(B); $ !== null && (!($.expirationTime > j) || E && !Xt());) {
                    var f = $.callback;
                    if (typeof f == "function") {
                        $.callback = null, X = $.priorityLevel;
                        var y = f($.expirationTime <= j);
                        j = h.unstable_now(), typeof y == "function" ? $.callback = y : $ === c(B) && A(B), I(j)
                    } else A(B);
                    $ = c(B)
                }
                if ($ !== null) var M = !0; else {
                    var F = c(me);
                    F !== null && de(ne, F.startTime - j), M = !1
                }
                return M
            } finally {
                $ = null, X = N, Le = !1
            }
        }

        var fe = !1, we = null, Me = -1, ft = 5, wt = -1;

        function Xt() {
            return !(h.unstable_now() - wt < ft)
        }

        function dt() {
            if (we !== null) {
                var E = h.unstable_now();
                wt = E;
                var j = !0;
                try {
                    j = we(!0, E)
                } finally {
                    j ? We() : (fe = !1, we = null)
                }
            } else fe = !1
        }

        var We;
        if (typeof xe == "function") We = function () {
            xe(dt)
        }; else if (typeof MessageChannel < "u") {
            var rt = new MessageChannel, pt = rt.port2;
            rt.port1.onmessage = dt, We = function () {
                pt.postMessage(null)
            }
        } else We = function () {
            G(dt, 0)
        };

        function De(E) {
            we = E, fe || (fe = !0, We())
        }

        function de(E, j) {
            Me = G(function () {
                E(h.unstable_now())
            }, j)
        }

        h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function (E) {
            E.callback = null
        }, h.unstable_continueExecution = function () {
            ye || Le || (ye = !0, De(Oe))
        }, h.unstable_forceFrameRate = function (E) {
            0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ft = 0 < E ? Math.floor(1e3 / E) : 5
        }, h.unstable_getCurrentPriorityLevel = function () {
            return X
        }, h.unstable_getFirstCallbackNode = function () {
            return c(B)
        }, h.unstable_next = function (E) {
            switch (X) {
                case 1:
                case 2:
                case 3:
                    var j = 3;
                    break;
                default:
                    j = X
            }
            var N = X;
            X = j;
            try {
                return E()
            } finally {
                X = N
            }
        }, h.unstable_pauseExecution = function () {
        }, h.unstable_requestPaint = function () {
        }, h.unstable_runWithPriority = function (E, j) {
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
            var N = X;
            X = E;
            try {
                return j()
            } finally {
                X = N
            }
        }, h.unstable_scheduleCallback = function (E, j, N) {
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
                id: oe++,
                callback: j,
                priorityLevel: E,
                startTime: N,
                expirationTime: y,
                sortIndex: -1
            }, N > f ? (E.sortIndex = N, x(me, E), c(B) === null && E === c(me) && (Z ? (se(Me), Me = -1) : Z = !0, de(ne, N - f))) : (E.sortIndex = y, x(B, E), ye || Le || (ye = !0, De(Oe))), E
        }, h.unstable_shouldYield = Xt, h.unstable_wrapCallback = function (E) {
            var j = X;
            return function () {
                var N = X;
                X = j;
                try {
                    return E.apply(this, arguments)
                } finally {
                    X = N
                }
            }
        }
    })(Lu)), Lu
}

var Ra;

function Ff() {
    return Ra || (Ra = 1, Pu.exports = Df()), Pu.exports
}

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ta;

function Af() {
    if (Ta) return Be;
    Ta = 1;
    var h = zu(), x = Ff();

    function c(e) {
        for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    var A = new Set, O = {};

    function V(e, t) {
        Y(e, t), Y(e + "Capture", t)
    }

    function Y(e, t) {
        for (O[e] = t, e = 0; e < t.length; e++) A.add(t[e])
    }

    var b = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        B = Object.prototype.hasOwnProperty,
        me = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
        oe = {}, $ = {};

    function X(e) {
        return B.call($, e) ? !0 : B.call(oe, e) ? !1 : me.test(e) ? $[e] = !0 : (oe[e] = !0, !1)
    }

    function Le(e, t, n, r) {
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

    function ye(e, t, n, r) {
        if (t === null || typeof t > "u" || Le(e, t, n, r)) return !0;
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

    function Z(e, t, n, r, l, i, u) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = u
    }

    var G = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function (e) {
        G[e] = new Z(e, 0, !1, e, null, !1, !1)
    }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function (e) {
        var t = e[0];
        G[t] = new Z(t, 1, !1, e[1], null, !1, !1)
    }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
        G[e] = new Z(e, 2, !1, e.toLowerCase(), null, !1, !1)
    }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
        G[e] = new Z(e, 2, !1, e, null, !1, !1)
    }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function (e) {
        G[e] = new Z(e, 3, !1, e.toLowerCase(), null, !1, !1)
    }), ["checked", "multiple", "muted", "selected"].forEach(function (e) {
        G[e] = new Z(e, 3, !0, e, null, !1, !1)
    }), ["capture", "download"].forEach(function (e) {
        G[e] = new Z(e, 4, !1, e, null, !1, !1)
    }), ["cols", "rows", "size", "span"].forEach(function (e) {
        G[e] = new Z(e, 6, !1, e, null, !1, !1)
    }), ["rowSpan", "start"].forEach(function (e) {
        G[e] = new Z(e, 5, !1, e.toLowerCase(), null, !1, !1)
    });
    var se = /[\-:]([a-z])/g;

    function xe(e) {
        return e[1].toUpperCase()
    }

    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function (e) {
        var t = e.replace(se, xe);
        G[t] = new Z(t, 1, !1, e, null, !1, !1)
    }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function (e) {
        var t = e.replace(se, xe);
        G[t] = new Z(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1)
    }), ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
        var t = e.replace(se, xe);
        G[t] = new Z(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1)
    }), ["tabIndex", "crossOrigin"].forEach(function (e) {
        G[e] = new Z(e, 1, !1, e.toLowerCase(), null, !1, !1)
    }), G.xlinkHref = new Z("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function (e) {
        G[e] = new Z(e, 1, !1, e.toLowerCase(), null, !0, !0)
    });

    function I(e, t, n, r) {
        var l = G.hasOwnProperty(t) ? G[t] : null;
        (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ye(t, n, l, r) && (n = null), r || l === null ? X(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }

    var ne = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Oe = Symbol.for("react.element"),
        fe = Symbol.for("react.portal"), we = Symbol.for("react.fragment"), Me = Symbol.for("react.strict_mode"),
        ft = Symbol.for("react.profiler"), wt = Symbol.for("react.provider"), Xt = Symbol.for("react.context"),
        dt = Symbol.for("react.forward_ref"), We = Symbol.for("react.suspense"), rt = Symbol.for("react.suspense_list"),
        pt = Symbol.for("react.memo"), De = Symbol.for("react.lazy"), de = Symbol.for("react.offscreen"),
        E = Symbol.iterator;

    function j(e) {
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

    function F(e, t) {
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
`), u = l.length - 1, o = i.length - 1; 1 <= u && 0 <= o && l[u] !== i[o];) o--;
                for (; 1 <= u && 0 <= o; u--, o--) if (l[u] !== i[o]) {
                    if (u !== 1 || o !== 1) do if (u--, o--, 0 > o || l[u] !== i[o]) {
                        var s = `
` + l[u].replace(" at new ", " at ");
                        return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s
                    } while (1 <= u && 0 <= o);
                    break
                }
            }
        } finally {
            M = !1, Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : "") ? y(e) : ""
    }

    function W(e) {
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
                return e = F(e.type, !1), e;
            case 11:
                return e = F(e.type.render, !1), e;
            case 1:
                return e = F(e.type, !0), e;
            default:
                return ""
        }
    }

    function Q(e) {
        if (e == null) return null;
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
        switch (e) {
            case we:
                return "Fragment";
            case fe:
                return "Portal";
            case ft:
                return "Profiler";
            case Me:
                return "StrictMode";
            case We:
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
                return t = e.displayName || null, t !== null ? t : Q(e.type) || "Memo";
            case De:
                t = e._payload, e = e._init;
                try {
                    return Q(e(t))
                } catch {
                }
        }
        return null
    }

    function ee(e) {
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
                return Q(t);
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

    function J(e) {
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

    function ie(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }

    function Qe(e) {
        var t = ie(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
            r = "" + e[t];
        if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var l = n.get, i = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0, get: function () {
                    return l.call(this)
                }, set: function (u) {
                    r = "" + u, i.call(this, u)
                }
            }), Object.defineProperty(e, t, {enumerable: n.enumerable}), {
                getValue: function () {
                    return r
                }, setValue: function (u) {
                    r = "" + u
                }, stopTracking: function () {
                    e._valueTracker = null, delete e[t]
                }
            }
        }
    }

    function kr(e) {
        e._valueTracker || (e._valueTracker = Qe(e))
    }

    function Ru(e) {
        if (!e) return !1;
        var t = e._valueTracker;
        if (!t) return !0;
        var n = t.getValue(), r = "";
        return e && (r = ie(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1
    }

    function Sr(e) {
        if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }

    function Tl(e, t) {
        var n = t.checked;
        return N({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        })
    }

    function Tu(e, t) {
        var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
        n = J(t.value != null ? t.value : n), e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
        }
    }

    function ju(e, t) {
        t = t.checked, t != null && I(e, "checked", t, !1)
    }

    function jl(e, t) {
        ju(e, t);
        var n = J(t.value), r = t.type;
        if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n); else if (r === "submit" || r === "reset") {
            e.removeAttribute("value");
            return
        }
        t.hasOwnProperty("value") ? Ul(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ul(e, t.type, J(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }

    function Uu(e, t, n) {
        if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
            var r = t.type;
            if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
            t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t
        }
        n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n)
    }

    function Ul(e, t, n) {
        (t !== "number" || Sr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
    }

    var In = Array.isArray;

    function an(e, t, n, r) {
        if (e = e.options, t) {
            t = {};
            for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
            for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0)
        } else {
            for (n = "" + J(n), t = null, l = 0; l < e.length; l++) {
                if (e[l].value === n) {
                    e[l].selected = !0, r && (e[l].defaultSelected = !0);
                    return
                }
                t !== null || e[l].disabled || (t = e[l])
            }
            t !== null && (t.selected = !0)
        }
    }

    function Il(e, t) {
        if (t.dangerouslySetInnerHTML != null) throw Error(c(91));
        return N({}, t, {value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue})
    }

    function Iu(e, t) {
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
        e._wrapperState = {initialValue: J(n)}
    }

    function Ou(e, t) {
        var n = J(t.value), r = J(t.defaultValue);
        n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r)
    }

    function Mu(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
    }

    function Du(e) {
        switch (e) {
            case"svg":
                return "http://www.w3.org/2000/svg";
            case"math":
                return "http://www.w3.org/1998/Math/MathML";
            default:
                return "http://www.w3.org/1999/xhtml"
        }
    }

    function Ol(e, t) {
        return e == null || e === "http://www.w3.org/1999/xhtml" ? Du(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
    }

    var xr, Fu = (function (e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, l)
            })
        } : e
    })(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t; else {
            for (xr = xr || document.createElement("div"), xr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = xr.firstChild; e.firstChild;) e.removeChild(e.firstChild);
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

    var Mn = {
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
    }, Da = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Mn).forEach(function (e) {
        Da.forEach(function (t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1), Mn[t] = Mn[e]
        })
    });

    function Au(e, t, n) {
        return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Mn.hasOwnProperty(e) && Mn[e] ? ("" + t).trim() : t + "px"
    }

    function $u(e, t) {
        e = e.style;
        for (var n in t) if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0, l = Au(n, t[n], r);
            n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l
        }
    }

    var Fa = N({menuitem: !0}, {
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
            if (Fa[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(c(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null) throw Error(c(60));
                if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(c(61))
            }
            if (t.style != null && typeof t.style != "object") throw Error(c(62))
        }
    }

    function Dl(e, t) {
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

    var Fl = null;

    function Al(e) {
        return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
    }

    var $l = null, cn = null, fn = null;

    function Hu(e) {
        if (e = lr(e)) {
            if (typeof $l != "function") throw Error(c(280));
            var t = e.stateNode;
            t && (t = Qr(t), $l(e.stateNode, e.type, t))
        }
    }

    function Vu(e) {
        cn ? fn ? fn.push(e) : fn = [e] : cn = e
    }

    function Bu() {
        if (cn) {
            var e = cn, t = fn;
            if (fn = cn = null, Hu(e), t) for (e = 0; e < t.length; e++) Hu(t[e])
        }
    }

    function Wu(e, t) {
        return e(t)
    }

    function Qu() {
    }

    var Hl = !1;

    function Ku(e, t, n) {
        if (Hl) return e(t, n);
        Hl = !0;
        try {
            return Wu(e, t, n)
        } finally {
            Hl = !1, (cn !== null || fn !== null) && (Qu(), Bu())
        }
    }

    function Dn(e, t) {
        var n = e.stateNode;
        if (n === null) return null;
        var r = Qr(n);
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

    var Vl = !1;
    if (b) try {
        var Fn = {};
        Object.defineProperty(Fn, "passive", {
            get: function () {
                Vl = !0
            }
        }), window.addEventListener("test", Fn, Fn), window.removeEventListener("test", Fn, Fn)
    } catch {
        Vl = !1
    }

    function Aa(e, t, n, r, l, i, u, o, s) {
        var m = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, m)
        } catch (g) {
            this.onError(g)
        }
    }

    var An = !1, Er = null, Cr = !1, Bl = null, $a = {
        onError: function (e) {
            An = !0, Er = e
        }
    };

    function Ha(e, t, n, r, l, i, u, o, s) {
        An = !1, Er = null, Aa.apply($a, arguments)
    }

    function Va(e, t, n, r, l, i, u, o, s) {
        if (Ha.apply(this, arguments), An) {
            if (An) {
                var m = Er;
                An = !1, Er = null
            } else throw Error(c(198));
            Cr || (Cr = !0, Bl = m)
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

    function Yu(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
        }
        return null
    }

    function Xu(e) {
        if (Gt(e) !== e) throw Error(c(188))
    }

    function Ba(e) {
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
                    if (i === n) return Xu(l), e;
                    if (i === r) return Xu(l), t;
                    i = i.sibling
                }
                throw Error(c(188))
            }
            if (n.return !== r.return) n = l, r = i; else {
                for (var u = !1, o = l.child; o;) {
                    if (o === n) {
                        u = !0, n = l, r = i;
                        break
                    }
                    if (o === r) {
                        u = !0, r = l, n = i;
                        break
                    }
                    o = o.sibling
                }
                if (!u) {
                    for (o = i.child; o;) {
                        if (o === n) {
                            u = !0, n = i, r = l;
                            break
                        }
                        if (o === r) {
                            u = !0, r = i, n = l;
                            break
                        }
                        o = o.sibling
                    }
                    if (!u) throw Error(c(189))
                }
            }
            if (n.alternate !== r) throw Error(c(190))
        }
        if (n.tag !== 3) throw Error(c(188));
        return n.stateNode.current === n ? e : t
    }

    function Gu(e) {
        return e = Ba(e), e !== null ? Zu(e) : null
    }

    function Zu(e) {
        if (e.tag === 5 || e.tag === 6) return e;
        for (e = e.child; e !== null;) {
            var t = Zu(e);
            if (t !== null) return t;
            e = e.sibling
        }
        return null
    }

    var Ju = x.unstable_scheduleCallback, qu = x.unstable_cancelCallback, Wa = x.unstable_shouldYield,
        Qa = x.unstable_requestPaint, he = x.unstable_now, Ka = x.unstable_getCurrentPriorityLevel,
        Wl = x.unstable_ImmediatePriority, bu = x.unstable_UserBlockingPriority, _r = x.unstable_NormalPriority,
        Ya = x.unstable_LowPriority, eo = x.unstable_IdlePriority, Nr = null, mt = null;

    function Xa(e) {
        if (mt && typeof mt.onCommitFiberRoot == "function") try {
            mt.onCommitFiberRoot(Nr, e, void 0, (e.current.flags & 128) === 128)
        } catch {
        }
    }

    var lt = Math.clz32 ? Math.clz32 : Ja, Ga = Math.log, Za = Math.LN2;

    function Ja(e) {
        return e >>>= 0, e === 0 ? 32 : 31 - (Ga(e) / Za | 0) | 0
    }

    var Pr = 64, Lr = 4194304;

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
        var r = 0, l = e.suspendedLanes, i = e.pingedLanes, u = n & 268435455;
        if (u !== 0) {
            var o = u & ~l;
            o !== 0 ? r = $n(o) : (i &= u, i !== 0 && (r = $n(i)))
        } else u = n & ~l, u !== 0 ? r = $n(u) : i !== 0 && (r = $n(i));
        if (r === 0) return 0;
        if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
        if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t;) n = 31 - lt(t), l = 1 << n, r |= e[n], t &= ~l;
        return r
    }

    function qa(e, t) {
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

    function ba(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i;) {
            var u = 31 - lt(i), o = 1 << u, s = l[u];
            s === -1 ? ((o & n) === 0 || (o & r) !== 0) && (l[u] = qa(o, t)) : s <= t && (e.expiredLanes |= o), i &= ~o
        }
    }

    function Ql(e) {
        return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    }

    function to() {
        var e = Pr;
        return Pr <<= 1, (Pr & 4194240) === 0 && (Pr = 64), e
    }

    function Kl(e) {
        for (var t = [], n = 0; 31 > n; n++) t.push(e);
        return t
    }

    function Hn(e, t, n) {
        e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - lt(t), e[t] = n
    }

    function ec(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
        var r = e.eventTimes;
        for (e = e.expirationTimes; 0 < n;) {
            var l = 31 - lt(n), i = 1 << l;
            t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i
        }
    }

    function Yl(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n;) {
            var r = 31 - lt(n), l = 1 << r;
            l & t | e[r] & t && (e[r] |= t), n &= ~l
        }
    }

    var q = 0;

    function no(e) {
        return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1
    }

    var ro, Xl, lo, io, uo, Gl = !1, Rr = [], Lt = null, zt = null, Rt = null, Vn = new Map, Bn = new Map, Tt = [],
        tc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");

    function oo(e, t) {
        switch (e) {
            case"focusin":
            case"focusout":
                Lt = null;
                break;
            case"dragenter":
            case"dragleave":
                zt = null;
                break;
            case"mouseover":
            case"mouseout":
                Rt = null;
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
        }, t !== null && (t = lr(t), t !== null && Xl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e)
    }

    function nc(e, t, n, r, l) {
        switch (t) {
            case"focusin":
                return Lt = Wn(Lt, e, t, n, r, l), !0;
            case"dragenter":
                return zt = Wn(zt, e, t, n, r, l), !0;
            case"mouseover":
                return Rt = Wn(Rt, e, t, n, r, l), !0;
            case"pointerover":
                var i = l.pointerId;
                return Vn.set(i, Wn(Vn.get(i) || null, e, t, n, r, l)), !0;
            case"gotpointercapture":
                return i = l.pointerId, Bn.set(i, Wn(Bn.get(i) || null, e, t, n, r, l)), !0
        }
        return !1
    }

    function so(e) {
        var t = Zt(e.target);
        if (t !== null) {
            var n = Gt(t);
            if (n !== null) {
                if (t = n.tag, t === 13) {
                    if (t = Yu(n), t !== null) {
                        e.blockedOn = t, uo(e.priority, function () {
                            lo(n)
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

    function Tr(e) {
        if (e.blockedOn !== null) return !1;
        for (var t = e.targetContainers; 0 < t.length;) {
            var n = Jl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var r = new n.constructor(n.type, n);
                Fl = r, n.target.dispatchEvent(r), Fl = null
            } else return t = lr(n), t !== null && Xl(t), e.blockedOn = n, !1;
            t.shift()
        }
        return !0
    }

    function ao(e, t, n) {
        Tr(e) && n.delete(t)
    }

    function rc() {
        Gl = !1, Lt !== null && Tr(Lt) && (Lt = null), zt !== null && Tr(zt) && (zt = null), Rt !== null && Tr(Rt) && (Rt = null), Vn.forEach(ao), Bn.forEach(ao)
    }

    function Qn(e, t) {
        e.blockedOn === t && (e.blockedOn = null, Gl || (Gl = !0, x.unstable_scheduleCallback(x.unstable_NormalPriority, rc)))
    }

    function Kn(e) {
        function t(l) {
            return Qn(l, e)
        }

        if (0 < Rr.length) {
            Qn(Rr[0], e);
            for (var n = 1; n < Rr.length; n++) {
                var r = Rr[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
        }
        for (Lt !== null && Qn(Lt, e), zt !== null && Qn(zt, e), Rt !== null && Qn(Rt, e), Vn.forEach(t), Bn.forEach(t), n = 0; n < Tt.length; n++) r = Tt[n], r.blockedOn === e && (r.blockedOn = null);
        for (; 0 < Tt.length && (n = Tt[0], n.blockedOn === null);) so(n), n.blockedOn === null && Tt.shift()
    }

    var dn = ne.ReactCurrentBatchConfig, jr = !0;

    function lc(e, t, n, r) {
        var l = q, i = dn.transition;
        dn.transition = null;
        try {
            q = 1, Zl(e, t, n, r)
        } finally {
            q = l, dn.transition = i
        }
    }

    function ic(e, t, n, r) {
        var l = q, i = dn.transition;
        dn.transition = null;
        try {
            q = 4, Zl(e, t, n, r)
        } finally {
            q = l, dn.transition = i
        }
    }

    function Zl(e, t, n, r) {
        if (jr) {
            var l = Jl(e, t, n, r);
            if (l === null) mi(e, t, r, Ur, n), oo(e, r); else if (nc(l, e, t, n, r)) r.stopPropagation(); else if (oo(e, r), t & 4 && -1 < tc.indexOf(e)) {
                for (; l !== null;) {
                    var i = lr(l);
                    if (i !== null && ro(i), i = Jl(e, t, n, r), i === null && mi(e, t, r, Ur, n), i === l) break;
                    l = i
                }
                l !== null && r.stopPropagation()
            } else mi(e, t, r, null, n)
        }
    }

    var Ur = null;

    function Jl(e, t, n, r) {
        if (Ur = null, e = Al(r), e = Zt(e), e !== null) if (t = Gt(e), t === null) e = null; else if (n = t.tag, n === 13) {
            if (e = Yu(t), e !== null) return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else t !== e && (e = null);
        return Ur = e, null
    }

    function co(e) {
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
                switch (Ka()) {
                    case Wl:
                        return 1;
                    case bu:
                        return 4;
                    case _r:
                    case Ya:
                        return 16;
                    case eo:
                        return 536870912;
                    default:
                        return 16
                }
            default:
                return 16
        }
    }

    var jt = null, ql = null, Ir = null;

    function fo() {
        if (Ir) return Ir;
        var e, t = ql, n = t.length, r, l = "value" in jt ? jt.value : jt.textContent, i = l.length;
        for (e = 0; e < n && t[e] === l[e]; e++) ;
        var u = n - e;
        for (r = 1; r <= u && t[n - r] === l[i - r]; r++) ;
        return Ir = l.slice(e, 1 < r ? 1 - r : void 0)
    }

    function Or(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
    }

    function Mr() {
        return !0
    }

    function po() {
        return !1
    }

    function Ke(e) {
        function t(n, r, l, i, u) {
            this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
            for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(i) : i[o]);
            return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Mr : po, this.isPropagationStopped = po, this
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
        }, bl = Ke(pn), Yn = N({}, pn, {view: 0, detail: 0}), uc = Ke(Yn), ei, ti, Xn, Dr = N({}, Yn, {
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
            getModifierState: ri,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
                return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
            },
            movementX: function (e) {
                return "movementX" in e ? e.movementX : (e !== Xn && (Xn && e.type === "mousemove" ? (ei = e.screenX - Xn.screenX, ti = e.screenY - Xn.screenY) : ti = ei = 0, Xn = e), ei)
            },
            movementY: function (e) {
                return "movementY" in e ? e.movementY : ti
            }
        }), mo = Ke(Dr), oc = N({}, Dr, {dataTransfer: 0}), sc = Ke(oc), ac = N({}, Yn, {relatedTarget: 0}), ni = Ke(ac),
        cc = N({}, pn, {animationName: 0, elapsedTime: 0, pseudoElement: 0}), fc = Ke(cc), dc = N({}, pn, {
            clipboardData: function (e) {
                return "clipboardData" in e ? e.clipboardData : window.clipboardData
            }
        }), pc = Ke(dc), mc = N({}, pn, {data: 0}), ho = Ke(mc), hc = {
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
        }, vc = {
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
        }, yc = {Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey"};

    function gc(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = yc[e]) ? !!t[e] : !1
    }

    function ri() {
        return gc
    }

    var wc = N({}, Yn, {
        key: function (e) {
            if (e.key) {
                var t = hc[e.key] || e.key;
                if (t !== "Unidentified") return t
            }
            return e.type === "keypress" ? (e = Or(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vc[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: ri,
        charCode: function (e) {
            return e.type === "keypress" ? Or(e) : 0
        },
        keyCode: function (e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function (e) {
            return e.type === "keypress" ? Or(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    }), kc = Ke(wc), Sc = N({}, Dr, {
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
    }), vo = Ke(Sc), xc = N({}, Yn, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ri
    }), Ec = Ke(xc), Cc = N({}, pn, {propertyName: 0, elapsedTime: 0, pseudoElement: 0}), _c = Ke(Cc), Nc = N({}, Dr, {
        deltaX: function (e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        }, deltaY: function (e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        }, deltaZ: 0, deltaMode: 0
    }), Pc = Ke(Nc), Lc = [9, 13, 27, 32], li = b && "CompositionEvent" in window, Gn = null;
    b && "documentMode" in document && (Gn = document.documentMode);
    var zc = b && "TextEvent" in window && !Gn, yo = b && (!li || Gn && 8 < Gn && 11 >= Gn), go = " ", wo = !1;

    function ko(e, t) {
        switch (e) {
            case"keyup":
                return Lc.indexOf(t.keyCode) !== -1;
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

    function So(e) {
        return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
    }

    var mn = !1;

    function Rc(e, t) {
        switch (e) {
            case"compositionend":
                return So(t);
            case"keypress":
                return t.which !== 32 ? null : (wo = !0, go);
            case"textInput":
                return e = t.data, e === go && wo ? null : e;
            default:
                return null
        }
    }

    function Tc(e, t) {
        if (mn) return e === "compositionend" || !li && ko(e, t) ? (e = fo(), Ir = ql = jt = null, mn = !1, e) : null;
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
                return yo && t.locale !== "ko" ? null : t.data;
            default:
                return null
        }
    }

    var jc = {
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

    function xo(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!jc[e.type] : t === "textarea"
    }

    function Eo(e, t, n, r) {
        Vu(r), t = Vr(t, "onChange"), 0 < t.length && (n = new bl("onChange", "change", null, n, r), e.push({
            event: n,
            listeners: t
        }))
    }

    var Zn = null, Jn = null;

    function Uc(e) {
        Ho(e, 0)
    }

    function Fr(e) {
        var t = wn(e);
        if (Ru(t)) return e
    }

    function Ic(e, t) {
        if (e === "change") return t
    }

    var Co = !1;
    if (b) {
        var ii;
        if (b) {
            var ui = "oninput" in document;
            if (!ui) {
                var _o = document.createElement("div");
                _o.setAttribute("oninput", "return;"), ui = typeof _o.oninput == "function"
            }
            ii = ui
        } else ii = !1;
        Co = ii && (!document.documentMode || 9 < document.documentMode)
    }

    function No() {
        Zn && (Zn.detachEvent("onpropertychange", Po), Jn = Zn = null)
    }

    function Po(e) {
        if (e.propertyName === "value" && Fr(Jn)) {
            var t = [];
            Eo(t, Jn, e, Al(e)), Ku(Uc, t)
        }
    }

    function Oc(e, t, n) {
        e === "focusin" ? (No(), Zn = t, Jn = n, Zn.attachEvent("onpropertychange", Po)) : e === "focusout" && No()
    }

    function Mc(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fr(Jn)
    }

    function Dc(e, t) {
        if (e === "click") return Fr(t)
    }

    function Fc(e, t) {
        if (e === "input" || e === "change") return Fr(t)
    }

    function Ac(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }

    var it = typeof Object.is == "function" ? Object.is : Ac;

    function qn(e, t) {
        if (it(e, t)) return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
        var n = Object.keys(e), r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
            var l = n[r];
            if (!B.call(t, l) || !it(e[l], t[l])) return !1
        }
        return !0
    }

    function Lo(e) {
        for (; e && e.firstChild;) e = e.firstChild;
        return e
    }

    function zo(e, t) {
        var n = Lo(e);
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
            n = Lo(n)
        }
    }

    function Ro(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ro(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function To() {
        for (var e = window, t = Sr(); t instanceof e.HTMLIFrameElement;) {
            try {
                var n = typeof t.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n) e = t.contentWindow; else break;
            t = Sr(e.document)
        }
        return t
    }

    function oi(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }

    function $c(e) {
        var t = To(), n = e.focusedElem, r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && Ro(n.ownerDocument.documentElement, n)) {
            if (r !== null && oi(n)) {
                if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length); else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
                    e = e.getSelection();
                    var l = n.textContent.length, i = Math.min(r.start, l);
                    r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = zo(n, i);
                    var u = zo(n, r);
                    l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)))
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

    var Hc = b && "documentMode" in document && 11 >= document.documentMode, hn = null, si = null, bn = null, ai = !1;

    function jo(e, t, n) {
        var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        ai || hn == null || hn !== Sr(r) || (r = hn, "selectionStart" in r && oi(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }), bn && qn(bn, r) || (bn = r, r = Vr(si, "onSelect"), 0 < r.length && (t = new bl("onSelect", "select", null, t, n), e.push({
            event: t,
            listeners: r
        }), t.target = hn)))
    }

    function Ar(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
    }

    var vn = {
        animationend: Ar("Animation", "AnimationEnd"),
        animationiteration: Ar("Animation", "AnimationIteration"),
        animationstart: Ar("Animation", "AnimationStart"),
        transitionend: Ar("Transition", "TransitionEnd")
    }, ci = {}, Uo = {};
    b && (Uo = document.createElement("div").style, "AnimationEvent" in window || (delete vn.animationend.animation, delete vn.animationiteration.animation, delete vn.animationstart.animation), "TransitionEvent" in window || delete vn.transitionend.transition);

    function $r(e) {
        if (ci[e]) return ci[e];
        if (!vn[e]) return e;
        var t = vn[e], n;
        for (n in t) if (t.hasOwnProperty(n) && n in Uo) return ci[e] = t[n];
        return e
    }

    var Io = $r("animationend"), Oo = $r("animationiteration"), Mo = $r("animationstart"), Do = $r("transitionend"),
        Fo = new Map,
        Ao = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");

    function Ut(e, t) {
        Fo.set(e, t), V(t, [e])
    }

    for (var fi = 0; fi < Ao.length; fi++) {
        var di = Ao[fi], Vc = di.toLowerCase(), Bc = di[0].toUpperCase() + di.slice(1);
        Ut(Vc, "on" + Bc)
    }
    Ut(Io, "onAnimationEnd"), Ut(Oo, "onAnimationIteration"), Ut(Mo, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(Do, "onTransitionEnd"), Y("onMouseEnter", ["mouseout", "mouseover"]), Y("onMouseLeave", ["mouseout", "mouseover"]), Y("onPointerEnter", ["pointerout", "pointerover"]), Y("onPointerLeave", ["pointerout", "pointerover"]), V("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), V("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), V("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), V("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), V("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), V("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var er = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        Wc = new Set("cancel close invalid load scroll toggle".split(" ").concat(er));

    function $o(e, t, n) {
        var r = e.type || "unknown-event";
        e.currentTarget = n, Va(r, t, void 0, e), e.currentTarget = null
    }

    function Ho(e, t) {
        t = (t & 4) !== 0;
        for (var n = 0; n < e.length; n++) {
            var r = e[n], l = r.event;
            r = r.listeners;
            e:{
                var i = void 0;
                if (t) for (var u = r.length - 1; 0 <= u; u--) {
                    var o = r[u], s = o.instance, m = o.currentTarget;
                    if (o = o.listener, s !== i && l.isPropagationStopped()) break e;
                    $o(l, o, m), i = s
                } else for (u = 0; u < r.length; u++) {
                    if (o = r[u], s = o.instance, m = o.currentTarget, o = o.listener, s !== i && l.isPropagationStopped()) break e;
                    $o(l, o, m), i = s
                }
            }
        }
        if (Cr) throw e = Bl, Cr = !1, Bl = null, e
    }

    function re(e, t) {
        var n = t[ki];
        n === void 0 && (n = t[ki] = new Set);
        var r = e + "__bubble";
        n.has(r) || (Vo(t, e, 2, !1), n.add(r))
    }

    function pi(e, t, n) {
        var r = 0;
        t && (r |= 4), Vo(n, e, r, t)
    }

    var Hr = "_reactListening" + Math.random().toString(36).slice(2);

    function tr(e) {
        if (!e[Hr]) {
            e[Hr] = !0, A.forEach(function (n) {
                n !== "selectionchange" && (Wc.has(n) || pi(n, !1, e), pi(n, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[Hr] || (t[Hr] = !0, pi("selectionchange", !1, t))
        }
    }

    function Vo(e, t, n, r) {
        switch (co(t)) {
            case 1:
                var l = lc;
                break;
            case 4:
                l = ic;
                break;
            default:
                l = Zl
        }
        n = l.bind(null, t, n, e), l = void 0, !Vl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, {
            capture: !0,
            passive: l
        }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, {passive: l}) : e.addEventListener(t, n, !1)
    }

    function mi(e, t, n, r, l) {
        var i = r;
        if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e:for (; ;) {
            if (r === null) return;
            var u = r.tag;
            if (u === 3 || u === 4) {
                var o = r.stateNode.containerInfo;
                if (o === l || o.nodeType === 8 && o.parentNode === l) break;
                if (u === 4) for (u = r.return; u !== null;) {
                    var s = u.tag;
                    if ((s === 3 || s === 4) && (s = u.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
                    u = u.return
                }
                for (; o !== null;) {
                    if (u = Zt(o), u === null) return;
                    if (s = u.tag, s === 5 || s === 6) {
                        r = i = u;
                        continue e
                    }
                    o = o.parentNode
                }
            }
            r = r.return
        }
        Ku(function () {
            var m = i, g = Al(n), w = [];
            e:{
                var v = Fo.get(e);
                if (v !== void 0) {
                    var C = bl, P = e;
                    switch (e) {
                        case"keypress":
                            if (Or(n) === 0) break e;
                        case"keydown":
                        case"keyup":
                            C = kc;
                            break;
                        case"focusin":
                            P = "focus", C = ni;
                            break;
                        case"focusout":
                            P = "blur", C = ni;
                            break;
                        case"beforeblur":
                        case"afterblur":
                            C = ni;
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
                            C = mo;
                            break;
                        case"drag":
                        case"dragend":
                        case"dragenter":
                        case"dragexit":
                        case"dragleave":
                        case"dragover":
                        case"dragstart":
                        case"drop":
                            C = sc;
                            break;
                        case"touchcancel":
                        case"touchend":
                        case"touchmove":
                        case"touchstart":
                            C = Ec;
                            break;
                        case Io:
                        case Oo:
                        case Mo:
                            C = fc;
                            break;
                        case Do:
                            C = _c;
                            break;
                        case"scroll":
                            C = uc;
                            break;
                        case"wheel":
                            C = Pc;
                            break;
                        case"copy":
                        case"cut":
                        case"paste":
                            C = pc;
                            break;
                        case"gotpointercapture":
                        case"lostpointercapture":
                        case"pointercancel":
                        case"pointerdown":
                        case"pointermove":
                        case"pointerout":
                        case"pointerover":
                        case"pointerup":
                            C = vo
                    }
                    var L = (t & 4) !== 0, ve = !L && e === "scroll", d = L ? v !== null ? v + "Capture" : null : v;
                    L = [];
                    for (var a = m, p; a !== null;) {
                        p = a;
                        var k = p.stateNode;
                        if (p.tag === 5 && k !== null && (p = k, d !== null && (k = Dn(a, d), k != null && L.push(nr(a, k, p)))), ve) break;
                        a = a.return
                    }
                    0 < L.length && (v = new C(v, P, null, n, g), w.push({event: v, listeners: L}))
                }
            }
            if ((t & 7) === 0) {
                e:{
                    if (v = e === "mouseover" || e === "pointerover", C = e === "mouseout" || e === "pointerout", v && n !== Fl && (P = n.relatedTarget || n.fromElement) && (Zt(P) || P[kt])) break e;
                    if ((C || v) && (v = g.window === g ? g : (v = g.ownerDocument) ? v.defaultView || v.parentWindow : window, C ? (P = n.relatedTarget || n.toElement, C = m, P = P ? Zt(P) : null, P !== null && (ve = Gt(P), P !== ve || P.tag !== 5 && P.tag !== 6) && (P = null)) : (C = null, P = m), C !== P)) {
                        if (L = mo, k = "onMouseLeave", d = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (L = vo, k = "onPointerLeave", d = "onPointerEnter", a = "pointer"), ve = C == null ? v : wn(C), p = P == null ? v : wn(P), v = new L(k, a + "leave", C, n, g), v.target = ve, v.relatedTarget = p, k = null, Zt(g) === m && (L = new L(d, a + "enter", P, n, g), L.target = p, L.relatedTarget = ve, k = L), ve = k, C && P) t:{
                            for (L = C, d = P, a = 0, p = L; p; p = yn(p)) a++;
                            for (p = 0, k = d; k; k = yn(k)) p++;
                            for (; 0 < a - p;) L = yn(L), a--;
                            for (; 0 < p - a;) d = yn(d), p--;
                            for (; a--;) {
                                if (L === d || d !== null && L === d.alternate) break t;
                                L = yn(L), d = yn(d)
                            }
                            L = null
                        } else L = null;
                        C !== null && Bo(w, v, C, L, !1), P !== null && ve !== null && Bo(w, ve, P, L, !0)
                    }
                }
                e:{
                    if (v = m ? wn(m) : window, C = v.nodeName && v.nodeName.toLowerCase(), C === "select" || C === "input" && v.type === "file") var z = Ic; else if (xo(v)) if (Co) z = Fc; else {
                        z = Mc;
                        var R = Oc
                    } else (C = v.nodeName) && C.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (z = Dc);
                    if (z && (z = z(e, m))) {
                        Eo(w, z, n, g);
                        break e
                    }
                    R && R(e, v, m), e === "focusout" && (R = v._wrapperState) && R.controlled && v.type === "number" && Ul(v, "number", v.value)
                }
                switch (R = m ? wn(m) : window, e) {
                    case"focusin":
                        (xo(R) || R.contentEditable === "true") && (hn = R, si = m, bn = null);
                        break;
                    case"focusout":
                        bn = si = hn = null;
                        break;
                    case"mousedown":
                        ai = !0;
                        break;
                    case"contextmenu":
                    case"mouseup":
                    case"dragend":
                        ai = !1, jo(w, n, g);
                        break;
                    case"selectionchange":
                        if (Hc) break;
                    case"keydown":
                    case"keyup":
                        jo(w, n, g)
                }
                var T;
                if (li) e:{
                    switch (e) {
                        case"compositionstart":
                            var U = "onCompositionStart";
                            break e;
                        case"compositionend":
                            U = "onCompositionEnd";
                            break e;
                        case"compositionupdate":
                            U = "onCompositionUpdate";
                            break e
                    }
                    U = void 0
                } else mn ? ko(e, n) && (U = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (U = "onCompositionStart");
                U && (yo && n.locale !== "ko" && (mn || U !== "onCompositionStart" ? U === "onCompositionEnd" && mn && (T = fo()) : (jt = g, ql = "value" in jt ? jt.value : jt.textContent, mn = !0)), R = Vr(m, U), 0 < R.length && (U = new ho(U, e, null, n, g), w.push({
                    event: U,
                    listeners: R
                }), T ? U.data = T : (T = So(n), T !== null && (U.data = T)))), (T = zc ? Rc(e, n) : Tc(e, n)) && (m = Vr(m, "onBeforeInput"), 0 < m.length && (g = new ho("onBeforeInput", "beforeinput", null, n, g), w.push({
                    event: g,
                    listeners: m
                }), g.data = T))
            }
            Ho(w, t)
        })
    }

    function nr(e, t, n) {
        return {instance: e, listener: t, currentTarget: n}
    }

    function Vr(e, t) {
        for (var n = t + "Capture", r = []; e !== null;) {
            var l = e, i = l.stateNode;
            l.tag === 5 && i !== null && (l = i, i = Dn(e, n), i != null && r.unshift(nr(e, i, l)), i = Dn(e, t), i != null && r.push(nr(e, i, l))), e = e.return
        }
        return r
    }

    function yn(e) {
        if (e === null) return null;
        do e = e.return; while (e && e.tag !== 5);
        return e || null
    }

    function Bo(e, t, n, r, l) {
        for (var i = t._reactName, u = []; n !== null && n !== r;) {
            var o = n, s = o.alternate, m = o.stateNode;
            if (s !== null && s === r) break;
            o.tag === 5 && m !== null && (o = m, l ? (s = Dn(n, i), s != null && u.unshift(nr(n, s, o))) : l || (s = Dn(n, i), s != null && u.push(nr(n, s, o)))), n = n.return
        }
        u.length !== 0 && e.push({event: t, listeners: u})
    }

    var Qc = /\r\n?/g, Kc = /\u0000|\uFFFD/g;

    function Wo(e) {
        return (typeof e == "string" ? e : "" + e).replace(Qc, `
`).replace(Kc, "")
    }

    function Br(e, t, n) {
        if (t = Wo(t), Wo(e) !== t && n) throw Error(c(425))
    }

    function Wr() {
    }

    var hi = null, vi = null;

    function yi(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }

    var gi = typeof setTimeout == "function" ? setTimeout : void 0,
        Yc = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Qo = typeof Promise == "function" ? Promise : void 0,
        Xc = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qo < "u" ? function (e) {
            return Qo.resolve(null).then(e).catch(Gc)
        } : gi;

    function Gc(e) {
        setTimeout(function () {
            throw e
        })
    }

    function wi(e, t) {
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

    function Ko(e) {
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
        kt = "__reactContainer$" + gn, ki = "__reactEvents$" + gn, Zc = "__reactListeners$" + gn,
        Jc = "__reactHandles$" + gn;

    function Zt(e) {
        var t = e[ht];
        if (t) return t;
        for (var n = e.parentNode; n;) {
            if (t = n[kt] || n[ht]) {
                if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ko(e); e !== null;) {
                    if (n = e[ht]) return n;
                    e = Ko(e)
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

    function Qr(e) {
        return e[rr] || null
    }

    var Si = [], kn = -1;

    function Ot(e) {
        return {current: e}
    }

    function le(e) {
        0 > kn || (e.current = Si[kn], Si[kn] = null, kn--)
    }

    function te(e, t) {
        kn++, Si[kn] = e.current, e.current = t
    }

    var Mt = {}, ze = Ot(Mt), Fe = Ot(!1), Jt = Mt;

    function Sn(e, t) {
        var n = e.type.contextTypes;
        if (!n) return Mt;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
        var l = {}, i;
        for (i in n) l[i] = t[i];
        return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l
    }

    function Ae(e) {
        return e = e.childContextTypes, e != null
    }

    function Kr() {
        le(Fe), le(ze)
    }

    function Yo(e, t, n) {
        if (ze.current !== Mt) throw Error(c(168));
        te(ze, t), te(Fe, n)
    }

    function Xo(e, t, n) {
        var r = e.stateNode;
        if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
        r = r.getChildContext();
        for (var l in r) if (!(l in t)) throw Error(c(108, ee(e) || "Unknown", l));
        return N({}, n, r)
    }

    function Yr(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Mt, Jt = ze.current, te(ze, e), te(Fe, Fe.current), !0
    }

    function Go(e, t, n) {
        var r = e.stateNode;
        if (!r) throw Error(c(169));
        n ? (e = Xo(e, t, Jt), r.__reactInternalMemoizedMergedChildContext = e, le(Fe), le(ze), te(ze, e)) : le(Fe), te(Fe, n)
    }

    var St = null, Xr = !1, xi = !1;

    function Zo(e) {
        St === null ? St = [e] : St.push(e)
    }

    function qc(e) {
        Xr = !0, Zo(e)
    }

    function Dt() {
        if (!xi && St !== null) {
            xi = !0;
            var e = 0, t = q;
            try {
                var n = St;
                for (q = 1; e < n.length; e++) {
                    var r = n[e];
                    do r = r(!0); while (r !== null)
                }
                St = null, Xr = !1
            } catch (l) {
                throw St !== null && (St = St.slice(e + 1)), Ju(Wl, Dt), l
            } finally {
                q = t, xi = !1
            }
        }
        return null
    }

    var xn = [], En = 0, Gr = null, Zr = 0, Je = [], qe = 0, qt = null, xt = 1, Et = "";

    function bt(e, t) {
        xn[En++] = Zr, xn[En++] = Gr, Gr = e, Zr = t
    }

    function Jo(e, t, n) {
        Je[qe++] = xt, Je[qe++] = Et, Je[qe++] = qt, qt = e;
        var r = xt;
        e = Et;
        var l = 32 - lt(r) - 1;
        r &= ~(1 << l), n += 1;
        var i = 32 - lt(t) + l;
        if (30 < i) {
            var u = l - l % 5;
            i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, xt = 1 << 32 - lt(t) + l | n << l | r, Et = i + e
        } else xt = 1 << i | n << l | r, Et = e
    }

    function Ei(e) {
        e.return !== null && (bt(e, 1), Jo(e, 1, 0))
    }

    function Ci(e) {
        for (; e === Gr;) Gr = xn[--En], xn[En] = null, Zr = xn[--En], xn[En] = null;
        for (; e === qt;) qt = Je[--qe], Je[qe] = null, Et = Je[--qe], Je[qe] = null, xt = Je[--qe], Je[qe] = null
    }

    var Ye = null, Xe = null, ue = !1, ut = null;

    function qo(e, t) {
        var n = nt(5, null, null, 0);
        n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n)
    }

    function bo(e, t) {
        switch (e.tag) {
            case 5:
                var n = e.type;
                return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ye = e, Xe = It(t.firstChild), !0) : !1;
            case 6:
                return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ye = e, Xe = null, !0) : !1;
            case 13:
                return t = t.nodeType !== 8 ? null : t, t !== null ? (n = qt !== null ? {
                    id: xt,
                    overflow: Et
                } : null, e.memoizedState = {
                    dehydrated: t,
                    treeContext: n,
                    retryLane: 1073741824
                }, n = nt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ye = e, Xe = null, !0) : !1;
            default:
                return !1
        }
    }

    function _i(e) {
        return (e.mode & 1) !== 0 && (e.flags & 128) === 0
    }

    function Ni(e) {
        if (ue) {
            var t = Xe;
            if (t) {
                var n = t;
                if (!bo(e, t)) {
                    if (_i(e)) throw Error(c(418));
                    t = It(n.nextSibling);
                    var r = Ye;
                    t && bo(e, t) ? qo(r, n) : (e.flags = e.flags & -4097 | 2, ue = !1, Ye = e)
                }
            } else {
                if (_i(e)) throw Error(c(418));
                e.flags = e.flags & -4097 | 2, ue = !1, Ye = e
            }
        }
    }

    function es(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
        Ye = e
    }

    function Jr(e) {
        if (e !== Ye) return !1;
        if (!ue) return es(e), ue = !0, !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yi(e.type, e.memoizedProps)), t && (t = Xe)) {
            if (_i(e)) throw ts(), Error(c(418));
            for (; t;) qo(e, t), t = It(t.nextSibling)
        }
        if (es(e), e.tag === 13) {
            if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
            e:{
                for (e = e.nextSibling, t = 0; e;) {
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === "/$") {
                            if (t === 0) {
                                Xe = It(e.nextSibling);
                                break e
                            }
                            t--
                        } else n !== "$" && n !== "$!" && n !== "$?" || t++
                    }
                    e = e.nextSibling
                }
                Xe = null
            }
        } else Xe = Ye ? It(e.stateNode.nextSibling) : null;
        return !0
    }

    function ts() {
        for (var e = Xe; e;) e = It(e.nextSibling)
    }

    function Cn() {
        Xe = Ye = null, ue = !1
    }

    function Pi(e) {
        ut === null ? ut = [e] : ut.push(e)
    }

    var bc = ne.ReactCurrentBatchConfig;

    function ir(e, t, n) {
        if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
            if (n._owner) {
                if (n = n._owner, n) {
                    if (n.tag !== 1) throw Error(c(309));
                    var r = n.stateNode
                }
                if (!r) throw Error(c(147, e));
                var l = r, i = "" + e;
                return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function (u) {
                    var o = l.refs;
                    u === null ? delete o[i] : o[i] = u
                }, t._stringRef = i, t)
            }
            if (typeof e != "string") throw Error(c(284));
            if (!n._owner) throw Error(c(290, e))
        }
        return e
    }

    function qr(e, t) {
        throw e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
    }

    function ns(e) {
        var t = e._init;
        return t(e._payload)
    }

    function rs(e) {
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

        function u(d) {
            return e && d.alternate === null && (d.flags |= 2), d
        }

        function o(d, a, p, k) {
            return a === null || a.tag !== 6 ? (a = gu(p, d.mode, k), a.return = d, a) : (a = l(a, p), a.return = d, a)
        }

        function s(d, a, p, k) {
            var z = p.type;
            return z === we ? g(d, a, p.props.children, k, p.key) : a !== null && (a.elementType === z || typeof z == "object" && z !== null && z.$$typeof === De && ns(z) === a.type) ? (k = l(a, p.props), k.ref = ir(d, a, p), k.return = d, k) : (k = xl(p.type, p.key, p.props, null, d.mode, k), k.ref = ir(d, a, p), k.return = d, k)
        }

        function m(d, a, p, k) {
            return a === null || a.tag !== 4 || a.stateNode.containerInfo !== p.containerInfo || a.stateNode.implementation !== p.implementation ? (a = wu(p, d.mode, k), a.return = d, a) : (a = l(a, p.children || []), a.return = d, a)
        }

        function g(d, a, p, k, z) {
            return a === null || a.tag !== 7 ? (a = sn(p, d.mode, k, z), a.return = d, a) : (a = l(a, p), a.return = d, a)
        }

        function w(d, a, p) {
            if (typeof a == "string" && a !== "" || typeof a == "number") return a = gu("" + a, d.mode, p), a.return = d, a;
            if (typeof a == "object" && a !== null) {
                switch (a.$$typeof) {
                    case Oe:
                        return p = xl(a.type, a.key, a.props, null, d.mode, p), p.ref = ir(d, null, a), p.return = d, p;
                    case fe:
                        return a = wu(a, d.mode, p), a.return = d, a;
                    case De:
                        var k = a._init;
                        return w(d, k(a._payload), p)
                }
                if (In(a) || j(a)) return a = sn(a, d.mode, p, null), a.return = d, a;
                qr(d, a)
            }
            return null
        }

        function v(d, a, p, k) {
            var z = a !== null ? a.key : null;
            if (typeof p == "string" && p !== "" || typeof p == "number") return z !== null ? null : o(d, a, "" + p, k);
            if (typeof p == "object" && p !== null) {
                switch (p.$$typeof) {
                    case Oe:
                        return p.key === z ? s(d, a, p, k) : null;
                    case fe:
                        return p.key === z ? m(d, a, p, k) : null;
                    case De:
                        return z = p._init, v(d, a, z(p._payload), k)
                }
                if (In(p) || j(p)) return z !== null ? null : g(d, a, p, k, null);
                qr(d, p)
            }
            return null
        }

        function C(d, a, p, k, z) {
            if (typeof k == "string" && k !== "" || typeof k == "number") return d = d.get(p) || null, o(a, d, "" + k, z);
            if (typeof k == "object" && k !== null) {
                switch (k.$$typeof) {
                    case Oe:
                        return d = d.get(k.key === null ? p : k.key) || null, s(a, d, k, z);
                    case fe:
                        return d = d.get(k.key === null ? p : k.key) || null, m(a, d, k, z);
                    case De:
                        var R = k._init;
                        return C(d, a, p, R(k._payload), z)
                }
                if (In(k) || j(k)) return d = d.get(p) || null, g(a, d, k, z, null);
                qr(a, k)
            }
            return null
        }

        function P(d, a, p, k) {
            for (var z = null, R = null, T = a, U = a = 0, _e = null; T !== null && U < p.length; U++) {
                T.index > U ? (_e = T, T = null) : _e = T.sibling;
                var K = v(d, T, p[U], k);
                if (K === null) {
                    T === null && (T = _e);
                    break
                }
                e && T && K.alternate === null && t(d, T), a = i(K, a, U), R === null ? z = K : R.sibling = K, R = K, T = _e
            }
            if (U === p.length) return n(d, T), ue && bt(d, U), z;
            if (T === null) {
                for (; U < p.length; U++) T = w(d, p[U], k), T !== null && (a = i(T, a, U), R === null ? z = T : R.sibling = T, R = T);
                return ue && bt(d, U), z
            }
            for (T = r(d, T); U < p.length; U++) _e = C(T, d, U, p[U], k), _e !== null && (e && _e.alternate !== null && T.delete(_e.key === null ? U : _e.key), a = i(_e, a, U), R === null ? z = _e : R.sibling = _e, R = _e);
            return e && T.forEach(function (Kt) {
                return t(d, Kt)
            }), ue && bt(d, U), z
        }

        function L(d, a, p, k) {
            var z = j(p);
            if (typeof z != "function") throw Error(c(150));
            if (p = z.call(p), p == null) throw Error(c(151));
            for (var R = z = null, T = a, U = a = 0, _e = null, K = p.next(); T !== null && !K.done; U++, K = p.next()) {
                T.index > U ? (_e = T, T = null) : _e = T.sibling;
                var Kt = v(d, T, K.value, k);
                if (Kt === null) {
                    T === null && (T = _e);
                    break
                }
                e && T && Kt.alternate === null && t(d, T), a = i(Kt, a, U), R === null ? z = Kt : R.sibling = Kt, R = Kt, T = _e
            }
            if (K.done) return n(d, T), ue && bt(d, U), z;
            if (T === null) {
                for (; !K.done; U++, K = p.next()) K = w(d, K.value, k), K !== null && (a = i(K, a, U), R === null ? z = K : R.sibling = K, R = K);
                return ue && bt(d, U), z
            }
            for (T = r(d, T); !K.done; U++, K = p.next()) K = C(T, d, U, K.value, k), K !== null && (e && K.alternate !== null && T.delete(K.key === null ? U : K.key), a = i(K, a, U), R === null ? z = K : R.sibling = K, R = K);
            return e && T.forEach(function (Uf) {
                return t(d, Uf)
            }), ue && bt(d, U), z
        }

        function ve(d, a, p, k) {
            if (typeof p == "object" && p !== null && p.type === we && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
                switch (p.$$typeof) {
                    case Oe:
                        e:{
                            for (var z = p.key, R = a; R !== null;) {
                                if (R.key === z) {
                                    if (z = p.type, z === we) {
                                        if (R.tag === 7) {
                                            n(d, R.sibling), a = l(R, p.props.children), a.return = d, d = a;
                                            break e
                                        }
                                    } else if (R.elementType === z || typeof z == "object" && z !== null && z.$$typeof === De && ns(z) === R.type) {
                                        n(d, R.sibling), a = l(R, p.props), a.ref = ir(d, R, p), a.return = d, d = a;
                                        break e
                                    }
                                    n(d, R);
                                    break
                                } else t(d, R);
                                R = R.sibling
                            }
                            p.type === we ? (a = sn(p.props.children, d.mode, k, p.key), a.return = d, d = a) : (k = xl(p.type, p.key, p.props, null, d.mode, k), k.ref = ir(d, a, p), k.return = d, d = k)
                        }
                        return u(d);
                    case fe:
                        e:{
                            for (R = p.key; a !== null;) {
                                if (a.key === R) if (a.tag === 4 && a.stateNode.containerInfo === p.containerInfo && a.stateNode.implementation === p.implementation) {
                                    n(d, a.sibling), a = l(a, p.children || []), a.return = d, d = a;
                                    break e
                                } else {
                                    n(d, a);
                                    break
                                } else t(d, a);
                                a = a.sibling
                            }
                            a = wu(p, d.mode, k), a.return = d, d = a
                        }
                        return u(d);
                    case De:
                        return R = p._init, ve(d, a, R(p._payload), k)
                }
                if (In(p)) return P(d, a, p, k);
                if (j(p)) return L(d, a, p, k);
                qr(d, p)
            }
            return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, a !== null && a.tag === 6 ? (n(d, a.sibling), a = l(a, p), a.return = d, d = a) : (n(d, a), a = gu(p, d.mode, k), a.return = d, d = a), u(d)) : n(d, a)
        }

        return ve
    }

    var _n = rs(!0), ls = rs(!1), br = Ot(null), el = null, Nn = null, Li = null;

    function zi() {
        Li = Nn = el = null
    }

    function Ri(e) {
        var t = br.current;
        le(br), e._currentValue = t
    }

    function Ti(e, t, n) {
        for (; e !== null;) {
            var r = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
            e = e.return
        }
    }

    function Pn(e, t) {
        el = e, Li = Nn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && ($e = !0), e.firstContext = null)
    }

    function be(e) {
        var t = e._currentValue;
        if (Li !== e) if (e = {context: e, memoizedValue: t, next: null}, Nn === null) {
            if (el === null) throw Error(c(308));
            Nn = e, el.dependencies = {lanes: 0, firstContext: e}
        } else Nn = Nn.next = e;
        return t
    }

    var en = null;

    function ji(e) {
        en === null ? en = [e] : en.push(e)
    }

    function is(e, t, n, r) {
        var l = t.interleaved;
        return l === null ? (n.next = n, ji(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ct(e, r)
    }

    function Ct(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
        return n.tag === 3 ? n.stateNode : null
    }

    var Ft = !1;

    function Ui(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {pending: null, interleaved: null, lanes: 0},
            effects: null
        }
    }

    function us(e, t) {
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
        if (r = r.shared, (H & 2) !== 0) {
            var l = r.pending;
            return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ct(e, n)
        }
        return l = r.interleaved, l === null ? (t.next = t, ji(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ct(e, n)
    }

    function tl(e, t, n) {
        if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, Yl(e, n)
        }
    }

    function os(e, t) {
        var n = e.updateQueue, r = e.alternate;
        if (r !== null && (r = r.updateQueue, n === r)) {
            var l = null, i = null;
            if (n = n.firstBaseUpdate, n !== null) {
                do {
                    var u = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    i === null ? l = i = u : i = i.next = u, n = n.next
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

    function nl(e, t, n, r) {
        var l = e.updateQueue;
        Ft = !1;
        var i = l.firstBaseUpdate, u = l.lastBaseUpdate, o = l.shared.pending;
        if (o !== null) {
            l.shared.pending = null;
            var s = o, m = s.next;
            s.next = null, u === null ? i = m : u.next = m, u = s;
            var g = e.alternate;
            g !== null && (g = g.updateQueue, o = g.lastBaseUpdate, o !== u && (o === null ? g.firstBaseUpdate = m : o.next = m, g.lastBaseUpdate = s))
        }
        if (i !== null) {
            var w = l.baseState;
            u = 0, g = m = s = null, o = i;
            do {
                var v = o.lane, C = o.eventTime;
                if ((r & v) === v) {
                    g !== null && (g = g.next = {
                        eventTime: C,
                        lane: 0,
                        tag: o.tag,
                        payload: o.payload,
                        callback: o.callback,
                        next: null
                    });
                    e:{
                        var P = e, L = o;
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
                    o.callback !== null && o.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [o] : v.push(o))
                } else C = {
                    eventTime: C,
                    lane: v,
                    tag: o.tag,
                    payload: o.payload,
                    callback: o.callback,
                    next: null
                }, g === null ? (m = g = C, s = w) : g = g.next = C, u |= v;
                if (o = o.next, o === null) {
                    if (o = l.shared.pending, o === null) break;
                    v = o, o = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null
                }
            } while (!0);
            if (g === null && (s = w), l.baseState = s, l.firstBaseUpdate = m, l.lastBaseUpdate = g, t = l.shared.interleaved, t !== null) {
                l = t;
                do u |= l.lane, l = l.next; while (l !== t)
            } else i === null && (l.shared.lanes = 0);
            rn |= u, e.lanes = u, e.memoizedState = w
        }
    }

    function ss(e, t, n) {
        if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
            var r = e[t], l = r.callback;
            if (l !== null) {
                if (r.callback = null, r = n, typeof l != "function") throw Error(c(191, l));
                l.call(r)
            }
        }
    }

    var ur = {}, vt = Ot(ur), or = Ot(ur), sr = Ot(ur);

    function tn(e) {
        if (e === ur) throw Error(c(174));
        return e
    }

    function Ii(e, t) {
        switch (te(sr, t), te(or, e), te(vt, ur), e = t.nodeType, e) {
            case 9:
            case 11:
                t = (t = t.documentElement) ? t.namespaceURI : Ol(null, "");
                break;
            default:
                e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ol(t, e)
        }
        le(vt), te(vt, t)
    }

    function Ln() {
        le(vt), le(or), le(sr)
    }

    function as(e) {
        tn(sr.current);
        var t = tn(vt.current), n = Ol(t, e.type);
        t !== n && (te(or, e), te(vt, n))
    }

    function Oi(e) {
        or.current === e && (le(vt), le(or))
    }

    var ae = Ot(0);

    function rl(e) {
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

    function Di() {
        for (var e = 0; e < Mi.length; e++) Mi[e]._workInProgressVersionPrimary = null;
        Mi.length = 0
    }

    var ll = ne.ReactCurrentDispatcher, Fi = ne.ReactCurrentBatchConfig, nn = 0, ce = null, ke = null, Ee = null,
        il = !1, ar = !1, cr = 0, ef = 0;

    function Re() {
        throw Error(c(321))
    }

    function Ai(e, t) {
        if (t === null) return !1;
        for (var n = 0; n < t.length && n < e.length; n++) if (!it(e[n], t[n])) return !1;
        return !0
    }

    function $i(e, t, n, r, l, i) {
        if (nn = i, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ll.current = e === null || e.memoizedState === null ? lf : uf, e = n(r, l), ar) {
            i = 0;
            do {
                if (ar = !1, cr = 0, 25 <= i) throw Error(c(301));
                i += 1, Ee = ke = null, t.updateQueue = null, ll.current = of, e = n(r, l)
            } while (ar)
        }
        if (ll.current = sl, t = ke !== null && ke.next !== null, nn = 0, Ee = ke = ce = null, il = !1, t) throw Error(c(300));
        return e
    }

    function Hi() {
        var e = cr !== 0;
        return cr = 0, e
    }

    function yt() {
        var e = {memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null};
        return Ee === null ? ce.memoizedState = Ee = e : Ee = Ee.next = e, Ee
    }

    function et() {
        if (ke === null) {
            var e = ce.alternate;
            e = e !== null ? e.memoizedState : null
        } else e = ke.next;
        var t = Ee === null ? ce.memoizedState : Ee.next;
        if (t !== null) Ee = t, ke = e; else {
            if (e === null) throw Error(c(310));
            ke = e, e = {
                memoizedState: ke.memoizedState,
                baseState: ke.baseState,
                baseQueue: ke.baseQueue,
                queue: ke.queue,
                next: null
            }, Ee === null ? ce.memoizedState = Ee = e : Ee = Ee.next = e
        }
        return Ee
    }

    function fr(e, t) {
        return typeof t == "function" ? t(e) : t
    }

    function Vi(e) {
        var t = et(), n = t.queue;
        if (n === null) throw Error(c(311));
        n.lastRenderedReducer = e;
        var r = ke, l = r.baseQueue, i = n.pending;
        if (i !== null) {
            if (l !== null) {
                var u = l.next;
                l.next = i.next, i.next = u
            }
            r.baseQueue = l = i, n.pending = null
        }
        if (l !== null) {
            i = l.next, r = r.baseState;
            var o = u = null, s = null, m = i;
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
                    s === null ? (o = s = w, u = r) : s = s.next = w, ce.lanes |= g, rn |= g
                }
                m = m.next
            } while (m !== null && m !== i);
            s === null ? u = r : s.next = o, it(r, t.memoizedState) || ($e = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = s, n.lastRenderedState = r
        }
        if (e = n.interleaved, e !== null) {
            l = e;
            do i = l.lane, ce.lanes |= i, rn |= i, l = l.next; while (l !== e)
        } else l === null && (n.lanes = 0);
        return [t.memoizedState, n.dispatch]
    }

    function Bi(e) {
        var t = et(), n = t.queue;
        if (n === null) throw Error(c(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch, l = n.pending, i = t.memoizedState;
        if (l !== null) {
            n.pending = null;
            var u = l = l.next;
            do i = e(i, u.action), u = u.next; while (u !== l);
            it(i, t.memoizedState) || ($e = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i
        }
        return [i, r]
    }

    function cs() {
    }

    function fs(e, t) {
        var n = ce, r = et(), l = t(), i = !it(r.memoizedState, l);
        if (i && (r.memoizedState = l, $e = !0), r = r.queue, Wi(ms.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ee !== null && Ee.memoizedState.tag & 1) {
            if (n.flags |= 2048, dr(9, ps.bind(null, n, r, l, t), void 0, null), Ce === null) throw Error(c(349));
            (nn & 30) !== 0 || ds(n, t, l)
        }
        return l
    }

    function ds(e, t, n) {
        e.flags |= 16384, e = {getSnapshot: t, value: n}, t = ce.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
    }

    function ps(e, t, n, r) {
        t.value = n, t.getSnapshot = r, hs(t) && vs(e)
    }

    function ms(e, t, n) {
        return n(function () {
            hs(t) && vs(e)
        })
    }

    function hs(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !it(e, n)
        } catch {
            return !0
        }
    }

    function vs(e) {
        var t = Ct(e, 1);
        t !== null && ct(t, e, 1, -1)
    }

    function ys(e) {
        var t = yt();
        return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: fr,
            lastRenderedState: e
        }, t.queue = e, e = e.dispatch = rf.bind(null, ce, e), [t.memoizedState, e]
    }

    function dr(e, t, n, r) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: r,
            next: null
        }, t = ce.updateQueue, t === null ? (t = {
            lastEffect: null,
            stores: null
        }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e
    }

    function gs() {
        return et().memoizedState
    }

    function ul(e, t, n, r) {
        var l = yt();
        ce.flags |= e, l.memoizedState = dr(1 | t, n, void 0, r === void 0 ? null : r)
    }

    function ol(e, t, n, r) {
        var l = et();
        r = r === void 0 ? null : r;
        var i = void 0;
        if (ke !== null) {
            var u = ke.memoizedState;
            if (i = u.destroy, r !== null && Ai(r, u.deps)) {
                l.memoizedState = dr(t, n, i, r);
                return
            }
        }
        ce.flags |= e, l.memoizedState = dr(1 | t, n, i, r)
    }

    function ws(e, t) {
        return ul(8390656, 8, e, t)
    }

    function Wi(e, t) {
        return ol(2048, 8, e, t)
    }

    function ks(e, t) {
        return ol(4, 2, e, t)
    }

    function Ss(e, t) {
        return ol(4, 4, e, t)
    }

    function xs(e, t) {
        if (typeof t == "function") return e = e(), t(e), function () {
            t(null)
        };
        if (t != null) return e = e(), t.current = e, function () {
            t.current = null
        }
    }

    function Es(e, t, n) {
        return n = n != null ? n.concat([e]) : null, ol(4, 4, xs.bind(null, t, e), n)
    }

    function Qi() {
    }

    function Cs(e, t) {
        var n = et();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Ai(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
    }

    function _s(e, t) {
        var n = et();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Ai(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e)
    }

    function Ns(e, t, n) {
        return (nn & 21) === 0 ? (e.baseState && (e.baseState = !1, $e = !0), e.memoizedState = n) : (it(n, t) || (n = to(), ce.lanes |= n, rn |= n, e.baseState = !0), t)
    }

    function tf(e, t) {
        var n = q;
        q = n !== 0 && 4 > n ? n : 4, e(!0);
        var r = Fi.transition;
        Fi.transition = {};
        try {
            e(!1), t()
        } finally {
            q = n, Fi.transition = r
        }
    }

    function Ps() {
        return et().memoizedState
    }

    function nf(e, t, n) {
        var r = Bt(e);
        if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, Ls(e)) zs(t, n); else if (n = is(e, t, n, r), n !== null) {
            var l = Ie();
            ct(n, e, r, l), Rs(n, t, r)
        }
    }

    function rf(e, t, n) {
        var r = Bt(e), l = {lane: r, action: n, hasEagerState: !1, eagerState: null, next: null};
        if (Ls(e)) zs(t, l); else {
            var i = e.alternate;
            if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
                var u = t.lastRenderedState, o = i(u, n);
                if (l.hasEagerState = !0, l.eagerState = o, it(o, u)) {
                    var s = t.interleaved;
                    s === null ? (l.next = l, ji(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
                    return
                }
            } catch {
            } finally {
            }
            n = is(e, t, l, r), n !== null && (l = Ie(), ct(n, e, r, l), Rs(n, t, r))
        }
    }

    function Ls(e) {
        var t = e.alternate;
        return e === ce || t !== null && t === ce
    }

    function zs(e, t) {
        ar = il = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function Rs(e, t, n) {
        if ((n & 4194240) !== 0) {
            var r = t.lanes;
            r &= e.pendingLanes, n |= r, t.lanes = n, Yl(e, n)
        }
    }

    var sl = {
        readContext: be,
        useCallback: Re,
        useContext: Re,
        useEffect: Re,
        useImperativeHandle: Re,
        useInsertionEffect: Re,
        useLayoutEffect: Re,
        useMemo: Re,
        useReducer: Re,
        useRef: Re,
        useState: Re,
        useDebugValue: Re,
        useDeferredValue: Re,
        useTransition: Re,
        useMutableSource: Re,
        useSyncExternalStore: Re,
        useId: Re,
        unstable_isNewReconciler: !1
    }, lf = {
        readContext: be, useCallback: function (e, t) {
            return yt().memoizedState = [e, t === void 0 ? null : t], e
        }, useContext: be, useEffect: ws, useImperativeHandle: function (e, t, n) {
            return n = n != null ? n.concat([e]) : null, ul(4194308, 4, xs.bind(null, t, e), n)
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
            }, r.queue = e, e = e.dispatch = nf.bind(null, ce, e), [r.memoizedState, e]
        }, useRef: function (e) {
            var t = yt();
            return e = {current: e}, t.memoizedState = e
        }, useState: ys, useDebugValue: Qi, useDeferredValue: function (e) {
            return yt().memoizedState = e
        }, useTransition: function () {
            var e = ys(!1), t = e[0];
            return e = tf.bind(null, e[1]), yt().memoizedState = e, [t, e]
        }, useMutableSource: function () {
        }, useSyncExternalStore: function (e, t, n) {
            var r = ce, l = yt();
            if (ue) {
                if (n === void 0) throw Error(c(407));
                n = n()
            } else {
                if (n = t(), Ce === null) throw Error(c(349));
                (nn & 30) !== 0 || ds(r, t, n)
            }
            l.memoizedState = n;
            var i = {value: n, getSnapshot: t};
            return l.queue = i, ws(ms.bind(null, r, i, e), [e]), r.flags |= 2048, dr(9, ps.bind(null, r, i, n, t), void 0, null), n
        }, useId: function () {
            var e = yt(), t = Ce.identifierPrefix;
            if (ue) {
                var n = Et, r = xt;
                n = (r & ~(1 << 32 - lt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = cr++, 0 < n && (t += "H" + n.toString(32)), t += ":"
            } else n = ef++, t = ":" + t + "r" + n.toString(32) + ":";
            return e.memoizedState = t
        }, unstable_isNewReconciler: !1
    }, uf = {
        readContext: be,
        useCallback: Cs,
        useContext: be,
        useEffect: Wi,
        useImperativeHandle: Es,
        useInsertionEffect: ks,
        useLayoutEffect: Ss,
        useMemo: _s,
        useReducer: Vi,
        useRef: gs,
        useState: function () {
            return Vi(fr)
        },
        useDebugValue: Qi,
        useDeferredValue: function (e) {
            var t = et();
            return Ns(t, ke.memoizedState, e)
        },
        useTransition: function () {
            var e = Vi(fr)[0], t = et().memoizedState;
            return [e, t]
        },
        useMutableSource: cs,
        useSyncExternalStore: fs,
        useId: Ps,
        unstable_isNewReconciler: !1
    }, of = {
        readContext: be,
        useCallback: Cs,
        useContext: be,
        useEffect: Wi,
        useImperativeHandle: Es,
        useInsertionEffect: ks,
        useLayoutEffect: Ss,
        useMemo: _s,
        useReducer: Bi,
        useRef: gs,
        useState: function () {
            return Bi(fr)
        },
        useDebugValue: Qi,
        useDeferredValue: function (e) {
            var t = et();
            return ke === null ? t.memoizedState = e : Ns(t, ke.memoizedState, e)
        },
        useTransition: function () {
            var e = Bi(fr)[0], t = et().memoizedState;
            return [e, t]
        },
        useMutableSource: cs,
        useSyncExternalStore: fs,
        useId: Ps,
        unstable_isNewReconciler: !1
    };

    function ot(e, t) {
        if (e && e.defaultProps) {
            t = N({}, t), e = e.defaultProps;
            for (var n in e) t[n] === void 0 && (t[n] = e[n]);
            return t
        }
        return t
    }

    function Ki(e, t, n, r) {
        t = e.memoizedState, n = n(r, t), n = n == null ? t : N({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
    }

    var al = {
        isMounted: function (e) {
            return (e = e._reactInternals) ? Gt(e) === e : !1
        }, enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = Ie(), l = Bt(e), i = _t(r, l);
            i.payload = t, n != null && (i.callback = n), t = At(e, i, l), t !== null && (ct(t, e, l, r), tl(t, e, l))
        }, enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = Ie(), l = Bt(e), i = _t(r, l);
            i.tag = 1, i.payload = t, n != null && (i.callback = n), t = At(e, i, l), t !== null && (ct(t, e, l, r), tl(t, e, l))
        }, enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = Ie(), r = Bt(e), l = _t(n, r);
            l.tag = 2, t != null && (l.callback = t), t = At(e, l, r), t !== null && (ct(t, e, r, n), tl(t, e, r))
        }
    };

    function Ts(e, t, n, r, l, i, u) {
        return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !qn(n, r) || !qn(l, i) : !0
    }

    function js(e, t, n) {
        var r = !1, l = Mt, i = t.contextType;
        return typeof i == "object" && i !== null ? i = be(i) : (l = Ae(t) ? Jt : ze.current, r = t.contextTypes, i = (r = r != null) ? Sn(e, l) : Mt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = al, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t
    }

    function Us(e, t, n, r) {
        e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && al.enqueueReplaceState(t, t.state, null)
    }

    function Yi(e, t, n, r) {
        var l = e.stateNode;
        l.props = n, l.state = e.memoizedState, l.refs = {}, Ui(e);
        var i = t.contextType;
        typeof i == "object" && i !== null ? l.context = be(i) : (i = Ae(t) ? Jt : ze.current, l.context = Sn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ki(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && al.enqueueReplaceState(l, l.state, null), nl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308)
    }

    function zn(e, t) {
        try {
            var n = "", r = t;
            do n += W(r), r = r.return; while (r);
            var l = n
        } catch (i) {
            l = `
Error generating stack: ` + i.message + `
` + i.stack
        }
        return {value: e, source: t, stack: l, digest: null}
    }

    function Xi(e, t, n) {
        return {value: e, source: null, stack: n ?? null, digest: t ?? null}
    }

    function Gi(e, t) {
        try {
            console.error(t.value)
        } catch (n) {
            setTimeout(function () {
                throw n
            })
        }
    }

    var sf = typeof WeakMap == "function" ? WeakMap : Map;

    function Is(e, t, n) {
        n = _t(-1, n), n.tag = 3, n.payload = {element: null};
        var r = t.value;
        return n.callback = function () {
            vl || (vl = !0, cu = r), Gi(e, t)
        }, n
    }

    function Os(e, t, n) {
        n = _t(-1, n), n.tag = 3;
        var r = e.type.getDerivedStateFromError;
        if (typeof r == "function") {
            var l = t.value;
            n.payload = function () {
                return r(l)
            }, n.callback = function () {
                Gi(e, t)
            }
        }
        var i = e.stateNode;
        return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function () {
            Gi(e, t), typeof r != "function" && (Ht === null ? Ht = new Set([this]) : Ht.add(this));
            var u = t.stack;
            this.componentDidCatch(t.value, {componentStack: u !== null ? u : ""})
        }), n
    }

    function Ms(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
            r = e.pingCache = new sf;
            var l = new Set;
            r.set(t, l)
        } else l = r.get(t), l === void 0 && (l = new Set, r.set(t, l));
        l.has(n) || (l.add(n), e = xf.bind(null, e, t, n), t.then(e, e))
    }

    function Ds(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
            e = e.return
        } while (e !== null);
        return null
    }

    function Fs(e, t, n, r, l) {
        return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = _t(-1, 1), t.tag = 2, At(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e)
    }

    var af = ne.ReactCurrentOwner, $e = !1;

    function Ue(e, t, n, r) {
        t.child = e === null ? ls(t, null, n, r) : _n(t, e.child, n, r)
    }

    function As(e, t, n, r, l) {
        n = n.render;
        var i = t.ref;
        return Pn(t, l), r = $i(e, t, n, r, i, l), n = Hi(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Nt(e, t, l)) : (ue && n && Ei(t), t.flags |= 1, Ue(e, t, r, l), t.child)
    }

    function $s(e, t, n, r, l) {
        if (e === null) {
            var i = n.type;
            return typeof i == "function" && !yu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Hs(e, t, i, r, l)) : (e = xl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e)
        }
        if (i = e.child, (e.lanes & l) === 0) {
            var u = i.memoizedProps;
            if (n = n.compare, n = n !== null ? n : qn, n(u, r) && e.ref === t.ref) return Nt(e, t, l)
        }
        return t.flags |= 1, e = Qt(i, r), e.ref = t.ref, e.return = t, t.child = e
    }

    function Hs(e, t, n, r, l) {
        if (e !== null) {
            var i = e.memoizedProps;
            if (qn(i, r) && e.ref === t.ref) if ($e = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && ($e = !0); else return t.lanes = e.lanes, Nt(e, t, l)
        }
        return Zi(e, t, n, r, l)
    }

    function Vs(e, t, n) {
        var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
        if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null
        }, te(Tn, Ge), Ge |= n; else {
            if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null
            }, t.updateQueue = null, te(Tn, Ge), Ge |= e, null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            }, r = i !== null ? i.baseLanes : n, te(Tn, Ge), Ge |= r
        } else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, te(Tn, Ge), Ge |= r;
        return Ue(e, t, l, n), t.child
    }

    function Bs(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152)
    }

    function Zi(e, t, n, r, l) {
        var i = Ae(n) ? Jt : ze.current;
        return i = Sn(t, i), Pn(t, l), n = $i(e, t, n, r, i, l), r = Hi(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Nt(e, t, l)) : (ue && r && Ei(t), t.flags |= 1, Ue(e, t, n, l), t.child)
    }

    function Ws(e, t, n, r, l) {
        if (Ae(n)) {
            var i = !0;
            Yr(t)
        } else i = !1;
        if (Pn(t, l), t.stateNode === null) fl(e, t), js(t, n, r), Yi(t, n, r, l), r = !0; else if (e === null) {
            var u = t.stateNode, o = t.memoizedProps;
            u.props = o;
            var s = u.context, m = n.contextType;
            typeof m == "object" && m !== null ? m = be(m) : (m = Ae(n) ? Jt : ze.current, m = Sn(t, m));
            var g = n.getDerivedStateFromProps,
                w = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function";
            w || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== r || s !== m) && Us(t, u, r, m), Ft = !1;
            var v = t.memoizedState;
            u.state = v, nl(t, r, u, l), s = t.memoizedState, o !== r || v !== s || Fe.current || Ft ? (typeof g == "function" && (Ki(t, n, g, r), s = t.memoizedState), (o = Ft || Ts(t, n, o, r, v, s, m)) ? (w || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), u.props = r, u.state = s, u.context = m, r = o) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1)
        } else {
            u = t.stateNode, us(e, t), o = t.memoizedProps, m = t.type === t.elementType ? o : ot(t.type, o), u.props = m, w = t.pendingProps, v = u.context, s = n.contextType, typeof s == "object" && s !== null ? s = be(s) : (s = Ae(n) ? Jt : ze.current, s = Sn(t, s));
            var C = n.getDerivedStateFromProps;
            (g = typeof C == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== w || v !== s) && Us(t, u, r, s), Ft = !1, v = t.memoizedState, u.state = v, nl(t, r, u, l);
            var P = t.memoizedState;
            o !== w || v !== P || Fe.current || Ft ? (typeof C == "function" && (Ki(t, n, C, r), P = t.memoizedState), (m = Ft || Ts(t, n, m, r, v, P, s) || !1) ? (g || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, P, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, P, s)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = P), u.props = r, u.state = P, u.context = s, r = m) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1)
        }
        return Ji(e, t, n, r, i, l)
    }

    function Ji(e, t, n, r, l, i) {
        Bs(e, t);
        var u = (t.flags & 128) !== 0;
        if (!r && !u) return l && Go(t, n, !1), Nt(e, t, i);
        r = t.stateNode, af.current = t;
        var o = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
        return t.flags |= 1, e !== null && u ? (t.child = _n(t, e.child, null, i), t.child = _n(t, null, o, i)) : Ue(e, t, o, i), t.memoizedState = r.state, l && Go(t, n, !0), t.child
    }

    function Qs(e) {
        var t = e.stateNode;
        t.pendingContext ? Yo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Yo(e, t.context, !1), Ii(e, t.containerInfo)
    }

    function Ks(e, t, n, r, l) {
        return Cn(), Pi(l), t.flags |= 256, Ue(e, t, n, r), t.child
    }

    var qi = {dehydrated: null, treeContext: null, retryLane: 0};

    function bi(e) {
        return {baseLanes: e, cachePool: null, transitions: null}
    }

    function Ys(e, t, n) {
        var r = t.pendingProps, l = ae.current, i = !1, u = (t.flags & 128) !== 0, o;
        if ((o = u) || (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), o ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), te(ae, l & 1), e === null) return Ni(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = {
            mode: "hidden",
            children: u
        }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = El(u, r, 0, null), e = sn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = bi(n), t.memoizedState = qi, e) : eu(t, u));
        if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return cf(e, t, u, r, o, l, n);
        if (i) {
            i = r.fallback, u = t.mode, l = e.child, o = l.sibling;
            var s = {mode: "hidden", children: r.children};
            return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Qt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? i = Qt(o, i) : (i = sn(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? bi(n) : {
                baseLanes: u.baseLanes | n,
                cachePool: null,
                transitions: u.transitions
            }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = qi, r
        }
        return i = e.child, e = i.sibling, r = Qt(i, {
            mode: "visible",
            children: r.children
        }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r
    }

    function eu(e, t) {
        return t = El({mode: "visible", children: t}, e.mode, 0, null), t.return = e, e.child = t
    }

    function cl(e, t, n, r) {
        return r !== null && Pi(r), _n(t, e.child, null, n), e = eu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function cf(e, t, n, r, l, i, u) {
        if (n) return t.flags & 256 ? (t.flags &= -257, r = Xi(Error(c(422))), cl(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = El({
            mode: "visible",
            children: r.children
        }, l, 0, null), i = sn(i, l, u, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && _n(t, e.child, null, u), t.child.memoizedState = bi(u), t.memoizedState = qi, i);
        if ((t.mode & 1) === 0) return cl(e, t, u, null);
        if (l.data === "$!") {
            if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
            return r = o, i = Error(c(419)), r = Xi(i, r, void 0), cl(e, t, u, r)
        }
        if (o = (u & e.childLanes) !== 0, $e || o) {
            if (r = Ce, r !== null) {
                switch (u & -u) {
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
                l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Ct(e, l), ct(r, e, l, -1))
            }
            return vu(), r = Xi(Error(c(421))), cl(e, t, u, r)
        }
        return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ef.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Xe = It(l.nextSibling), Ye = t, ue = !0, ut = null, e !== null && (Je[qe++] = xt, Je[qe++] = Et, Je[qe++] = qt, xt = e.id, Et = e.overflow, qt = t), t = eu(t, r.children), t.flags |= 4096, t)
    }

    function Xs(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        r !== null && (r.lanes |= t), Ti(e.return, t, n)
    }

    function tu(e, t, n, r, l) {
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

    function Gs(e, t, n) {
        var r = t.pendingProps, l = r.revealOrder, i = r.tail;
        if (Ue(e, t, r.children, n), r = ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128; else {
            if (e !== null && (e.flags & 128) !== 0) e:for (e = t.child; e !== null;) {
                if (e.tag === 13) e.memoizedState !== null && Xs(e, n, t); else if (e.tag === 19) Xs(e, n, t); else if (e.child !== null) {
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
        if (te(ae, r), (t.mode & 1) === 0) t.memoizedState = null; else switch (l) {
            case"forwards":
                for (n = t.child, l = null; n !== null;) e = n.alternate, e !== null && rl(e) === null && (l = n), n = n.sibling;
                n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), tu(t, !1, l, n, i);
                break;
            case"backwards":
                for (n = null, l = t.child, t.child = null; l !== null;) {
                    if (e = l.alternate, e !== null && rl(e) === null) {
                        t.child = l;
                        break
                    }
                    e = l.sibling, l.sibling = n, n = l, l = e
                }
                tu(t, !0, n, null, i);
                break;
            case"together":
                tu(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
        }
        return t.child
    }

    function fl(e, t) {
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

    function ff(e, t, n) {
        switch (t.tag) {
            case 3:
                Qs(t), Cn();
                break;
            case 5:
                as(t);
                break;
            case 1:
                Ae(t.type) && Yr(t);
                break;
            case 4:
                Ii(t, t.stateNode.containerInfo);
                break;
            case 10:
                var r = t.type._context, l = t.memoizedProps.value;
                te(br, r._currentValue), r._currentValue = l;
                break;
            case 13:
                if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (te(ae, ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ys(e, t, n) : (te(ae, ae.current & 1), e = Nt(e, t, n), e !== null ? e.sibling : null);
                te(ae, ae.current & 1);
                break;
            case 19:
                if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
                    if (r) return Gs(e, t, n);
                    t.flags |= 128
                }
                if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), te(ae, ae.current), r) break;
                return null;
            case 22:
            case 23:
                return t.lanes = 0, Vs(e, t, n)
        }
        return Nt(e, t, n)
    }

    var Zs, nu, Js, qs;
    Zs = function (e, t) {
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
    }, nu = function () {
    }, Js = function (e, t, n, r) {
        var l = e.memoizedProps;
        if (l !== r) {
            e = t.stateNode, tn(vt.current);
            var i = null;
            switch (n) {
                case"input":
                    l = Tl(e, l), r = Tl(e, r), i = [];
                    break;
                case"select":
                    l = N({}, l, {value: void 0}), r = N({}, r, {value: void 0}), i = [];
                    break;
                case"textarea":
                    l = Il(e, l), r = Il(e, r), i = [];
                    break;
                default:
                    typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Wr)
            }
            Ml(n, r);
            var u;
            n = null;
            for (m in l) if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null) if (m === "style") {
                var o = l[m];
                for (u in o) o.hasOwnProperty(u) && (n || (n = {}), n[u] = "")
            } else m !== "dangerouslySetInnerHTML" && m !== "children" && m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (O.hasOwnProperty(m) ? i || (i = []) : (i = i || []).push(m, null));
            for (m in r) {
                var s = r[m];
                if (o = l != null ? l[m] : void 0, r.hasOwnProperty(m) && s !== o && (s != null || o != null)) if (m === "style") if (o) {
                    for (u in o) !o.hasOwnProperty(u) || s && s.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
                    for (u in s) s.hasOwnProperty(u) && o[u] !== s[u] && (n || (n = {}), n[u] = s[u])
                } else n || (i || (i = []), i.push(m, n)), n = s; else m === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (i = i || []).push(m, s)) : m === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(m, "" + s) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && (O.hasOwnProperty(m) ? (s != null && m === "onScroll" && re("scroll", e), i || o === s || (i = [])) : (i = i || []).push(m, s))
            }
            n && (i = i || []).push("style", n);
            var m = i;
            (t.updateQueue = m) && (t.flags |= 4)
        }
    }, qs = function (e, t, n, r) {
        n !== r && (t.flags |= 4)
    };

    function pr(e, t) {
        if (!ue) switch (e.tailMode) {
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

    function df(e, t, n) {
        var r = t.pendingProps;
        switch (Ci(t), t.tag) {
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
                return Ae(t.type) && Kr(), Te(t), null;
            case 3:
                return r = t.stateNode, Ln(), le(Fe), le(ze), Di(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Jr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ut !== null && (pu(ut), ut = null))), nu(e, t), Te(t), null;
            case 5:
                Oi(t);
                var l = tn(sr.current);
                if (n = t.type, e !== null && t.stateNode != null) Js(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152); else {
                    if (!r) {
                        if (t.stateNode === null) throw Error(c(166));
                        return Te(t), null
                    }
                    if (e = tn(vt.current), Jr(t)) {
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
                                Tu(r, i), re("invalid", r);
                                break;
                            case"select":
                                r._wrapperState = {wasMultiple: !!i.multiple}, re("invalid", r);
                                break;
                            case"textarea":
                                Iu(r, i), re("invalid", r)
                        }
                        Ml(n, i), l = null;
                        for (var u in i) if (i.hasOwnProperty(u)) {
                            var o = i[u];
                            u === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== !0 && Br(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== !0 && Br(r.textContent, o, e), l = ["children", "" + o]) : O.hasOwnProperty(u) && o != null && u === "onScroll" && re("scroll", r)
                        }
                        switch (n) {
                            case"input":
                                kr(r), Uu(r, i, !0);
                                break;
                            case"textarea":
                                kr(r), Mu(r);
                                break;
                            case"select":
                            case"option":
                                break;
                            default:
                                typeof i.onClick == "function" && (r.onclick = Wr)
                        }
                        r = l, t.updateQueue = r, r !== null && (t.flags |= 4)
                    } else {
                        u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Du(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, {is: r.is}) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[ht] = t, e[rr] = r, Zs(e, t, !1, !1), t.stateNode = e;
                        e:{
                            switch (u = Dl(n, r), n) {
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
                                    Tu(e, r), l = Tl(e, r), re("invalid", e);
                                    break;
                                case"option":
                                    l = r;
                                    break;
                                case"select":
                                    e._wrapperState = {wasMultiple: !!r.multiple}, l = N({}, r, {value: void 0}), re("invalid", e);
                                    break;
                                case"textarea":
                                    Iu(e, r), l = Il(e, r), re("invalid", e);
                                    break;
                                default:
                                    l = r
                            }
                            Ml(n, l), o = l;
                            for (i in o) if (o.hasOwnProperty(i)) {
                                var s = o[i];
                                i === "style" ? $u(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Fu(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && On(e, s) : typeof s == "number" && On(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (O.hasOwnProperty(i) ? s != null && i === "onScroll" && re("scroll", e) : s != null && I(e, i, s, u))
                            }
                            switch (n) {
                                case"input":
                                    kr(e), Uu(e, r, !1);
                                    break;
                                case"textarea":
                                    kr(e), Mu(e);
                                    break;
                                case"option":
                                    r.value != null && e.setAttribute("value", "" + J(r.value));
                                    break;
                                case"select":
                                    e.multiple = !!r.multiple, i = r.value, i != null ? an(e, !!r.multiple, i, !1) : r.defaultValue != null && an(e, !!r.multiple, r.defaultValue, !0);
                                    break;
                                default:
                                    typeof l.onClick == "function" && (e.onclick = Wr)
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
                if (e && t.stateNode != null) qs(e, t, e.memoizedProps, r); else {
                    if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
                    if (n = tn(sr.current), tn(vt.current), Jr(t)) {
                        if (r = t.stateNode, n = t.memoizedProps, r[ht] = t, (i = r.nodeValue !== n) && (e = Ye, e !== null)) switch (e.tag) {
                            case 3:
                                Br(r.nodeValue, n, (e.mode & 1) !== 0);
                                break;
                            case 5:
                                e.memoizedProps.suppressHydrationWarning !== !0 && Br(r.nodeValue, n, (e.mode & 1) !== 0)
                        }
                        i && (t.flags |= 4)
                    } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[ht] = t, t.stateNode = r
                }
                return Te(t), null;
            case 13:
                if (le(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                    if (ue && Xe !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ts(), Cn(), t.flags |= 98560, i = !1; else if (i = Jr(t), r !== null && r.dehydrated !== null) {
                        if (e === null) {
                            if (!i) throw Error(c(318));
                            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(c(317));
                            i[ht] = t
                        } else Cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                        Te(t), i = !1
                    } else ut !== null && (pu(ut), ut = null), i = !0;
                    if (!i) return t.flags & 65536 ? t : null
                }
                return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ae.current & 1) !== 0 ? Se === 0 && (Se = 3) : vu())), t.updateQueue !== null && (t.flags |= 4), Te(t), null);
            case 4:
                return Ln(), nu(e, t), e === null && tr(t.stateNode.containerInfo), Te(t), null;
            case 10:
                return Ri(t.type._context), Te(t), null;
            case 17:
                return Ae(t.type) && Kr(), Te(t), null;
            case 19:
                if (le(ae), i = t.memoizedState, i === null) return Te(t), null;
                if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) pr(i, !1); else {
                    if (Se !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null;) {
                        if (u = rl(e), u !== null) {
                            for (t.flags |= 128, pr(i, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null;) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : {
                                lanes: e.lanes,
                                firstContext: e.firstContext
                            }), n = n.sibling;
                            return te(ae, ae.current & 1 | 2), t.child
                        }
                        e = e.sibling
                    }
                    i.tail !== null && he() > jn && (t.flags |= 128, r = !0, pr(i, !1), t.lanes = 4194304)
                } else {
                    if (!r) if (e = rl(u), e !== null) {
                        if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), pr(i, !0), i.tail === null && i.tailMode === "hidden" && !u.alternate && !ue) return Te(t), null
                    } else 2 * he() - i.renderingStartTime > jn && n !== 1073741824 && (t.flags |= 128, r = !0, pr(i, !1), t.lanes = 4194304);
                    i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u)
                }
                return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = he(), t.sibling = null, n = ae.current, te(ae, r ? n & 1 | 2 : n & 1), t) : (Te(t), null);
            case 22:
            case 23:
                return hu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Ge & 1073741824) !== 0 && (Te(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Te(t), null;
            case 24:
                return null;
            case 25:
                return null
        }
        throw Error(c(156, t.tag))
    }

    function pf(e, t) {
        switch (Ci(t), t.tag) {
            case 1:
                return Ae(t.type) && Kr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 3:
                return Ln(), le(Fe), le(ze), Di(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
            case 5:
                return Oi(t), null;
            case 13:
                if (le(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                    if (t.alternate === null) throw Error(c(340));
                    Cn()
                }
                return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
            case 19:
                return le(ae), null;
            case 4:
                return Ln(), null;
            case 10:
                return Ri(t.type._context), null;
            case 22:
            case 23:
                return hu(), null;
            case 24:
                return null;
            default:
                return null
        }
    }

    var dl = !1, je = !1, mf = typeof WeakSet == "function" ? WeakSet : Set, _ = null;

    function Rn(e, t) {
        var n = e.ref;
        if (n !== null) if (typeof n == "function") try {
            n(null)
        } catch (r) {
            pe(e, t, r)
        } else n.current = null
    }

    function ru(e, t, n) {
        try {
            n()
        } catch (r) {
            pe(e, t, r)
        }
    }

    var bs = !1;

    function hf(e, t) {
        if (hi = jr, e = To(), oi(e)) {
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
                    var u = 0, o = -1, s = -1, m = 0, g = 0, w = e, v = null;
                    t:for (; ;) {
                        for (var C; w !== n || l !== 0 && w.nodeType !== 3 || (o = u + l), w !== i || r !== 0 && w.nodeType !== 3 || (s = u + r), w.nodeType === 3 && (u += w.nodeValue.length), (C = w.firstChild) !== null;) v = w, w = C;
                        for (; ;) {
                            if (w === e) break t;
                            if (v === n && ++m === l && (o = u), v === i && ++g === r && (s = u), (C = w.nextSibling) !== null) break;
                            w = v, v = w.parentNode
                        }
                        w = C
                    }
                    n = o === -1 || s === -1 ? null : {start: o, end: s}
                } else n = null
            }
            n = n || {start: 0, end: 0}
        } else n = null;
        for (vi = {
            focusedElem: e,
            selectionRange: n
        }, jr = !1, _ = t; _ !== null;) if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e; else for (; _ !== null;) {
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
                                a = d.getSnapshotBeforeUpdate(t.elementType === t.type ? L : ot(t.type, L), ve);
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
            } catch (k) {
                pe(t, t.return, k)
            }
            if (e = t.sibling, e !== null) {
                e.return = t.return, _ = e;
                break
            }
            _ = t.return
        }
        return P = bs, bs = !1, P
    }

    function mr(e, t, n) {
        var r = t.updateQueue;
        if (r = r !== null ? r.lastEffect : null, r !== null) {
            var l = r = r.next;
            do {
                if ((l.tag & e) === e) {
                    var i = l.destroy;
                    l.destroy = void 0, i !== void 0 && ru(t, n, i)
                }
                l = l.next
            } while (l !== r)
        }
    }

    function pl(e, t) {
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

    function lu(e) {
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

    function ea(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null, ea(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[rr], delete t[ki], delete t[Zc], delete t[Jc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
    }

    function ta(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }

    function na(e) {
        e:for (; ;) {
            for (; e.sibling === null;) {
                if (e.return === null || ta(e.return)) return null;
                e = e.return
            }
            for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
                if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
                e.child.return = e, e = e.child
            }
            if (!(e.flags & 2)) return e.stateNode
        }
    }

    function iu(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Wr)); else if (r !== 4 && (e = e.child, e !== null)) for (iu(e, t, n), e = e.sibling; e !== null;) iu(e, t, n), e = e.sibling
    }

    function uu(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e); else if (r !== 4 && (e = e.child, e !== null)) for (uu(e, t, n), e = e.sibling; e !== null;) uu(e, t, n), e = e.sibling
    }

    var Ne = null, st = !1;

    function $t(e, t, n) {
        for (n = n.child; n !== null;) ra(e, t, n), n = n.sibling
    }

    function ra(e, t, n) {
        if (mt && typeof mt.onCommitFiberUnmount == "function") try {
            mt.onCommitFiberUnmount(Nr, n)
        } catch {
        }
        switch (n.tag) {
            case 5:
                je || Rn(n, t);
            case 6:
                var r = Ne, l = st;
                Ne = null, $t(e, t, n), Ne = r, st = l, Ne !== null && (st ? (e = Ne, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ne.removeChild(n.stateNode));
                break;
            case 18:
                Ne !== null && (st ? (e = Ne, n = n.stateNode, e.nodeType === 8 ? wi(e.parentNode, n) : e.nodeType === 1 && wi(e, n), Kn(e)) : wi(Ne, n.stateNode));
                break;
            case 4:
                r = Ne, l = st, Ne = n.stateNode.containerInfo, st = !0, $t(e, t, n), Ne = r, st = l;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                if (!je && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
                    l = r = r.next;
                    do {
                        var i = l, u = i.destroy;
                        i = i.tag, u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && ru(n, t, u), l = l.next
                    } while (l !== r)
                }
                $t(e, t, n);
                break;
            case 1:
                if (!je && (Rn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
                    r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount()
                } catch (o) {
                    pe(n, t, o)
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

    function la(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new mf), t.forEach(function (r) {
                var l = Cf.bind(null, e, r);
                n.has(r) || (n.add(r), r.then(l, l))
            })
        }
    }

    function at(e, t) {
        var n = t.deletions;
        if (n !== null) for (var r = 0; r < n.length; r++) {
            var l = n[r];
            try {
                var i = e, u = t, o = u;
                e:for (; o !== null;) {
                    switch (o.tag) {
                        case 5:
                            Ne = o.stateNode, st = !1;
                            break e;
                        case 3:
                            Ne = o.stateNode.containerInfo, st = !0;
                            break e;
                        case 4:
                            Ne = o.stateNode.containerInfo, st = !0;
                            break e
                    }
                    o = o.return
                }
                if (Ne === null) throw Error(c(160));
                ra(i, u, l), Ne = null, st = !1;
                var s = l.alternate;
                s !== null && (s.return = null), l.return = null
            } catch (m) {
                pe(l, t, m)
            }
        }
        if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) ia(t, e), t = t.sibling
    }

    function ia(e, t) {
        var n = e.alternate, r = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                if (at(t, e), gt(e), r & 4) {
                    try {
                        mr(3, e, e.return), pl(3, e)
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
                at(t, e), gt(e), r & 512 && n !== null && Rn(n, n.return);
                break;
            case 5:
                if (at(t, e), gt(e), r & 512 && n !== null && Rn(n, n.return), e.flags & 32) {
                    var l = e.stateNode;
                    try {
                        On(l, "")
                    } catch (L) {
                        pe(e, e.return, L)
                    }
                }
                if (r & 4 && (l = e.stateNode, l != null)) {
                    var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, o = e.type, s = e.updateQueue;
                    if (e.updateQueue = null, s !== null) try {
                        o === "input" && i.type === "radio" && i.name != null && ju(l, i), Dl(o, u);
                        var m = Dl(o, i);
                        for (u = 0; u < s.length; u += 2) {
                            var g = s[u], w = s[u + 1];
                            g === "style" ? $u(l, w) : g === "dangerouslySetInnerHTML" ? Fu(l, w) : g === "children" ? On(l, w) : I(l, g, w, m)
                        }
                        switch (o) {
                            case"input":
                                jl(l, i);
                                break;
                            case"textarea":
                                Ou(l, i);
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
                at(t, e), gt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (au = he())), r & 4 && la(e);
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
                                    Rn(v, v.return);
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
                                    Rn(v, v.return);
                                    break;
                                case 22:
                                    if (v.memoizedState !== null) {
                                        sa(w);
                                        continue
                                    }
                            }
                            C !== null ? (C.return = v, _ = C) : sa(w)
                        }
                        g = g.sibling
                    }
                    e:for (g = null, w = e; ;) {
                        if (w.tag === 5) {
                            if (g === null) {
                                g = w;
                                try {
                                    l = w.stateNode, m ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = w.stateNode, s = w.memoizedProps.style, u = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = Au("display", u))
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
                at(t, e), gt(e), r & 4 && la(e);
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
                        if (ta(n)) {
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
                        var i = na(e);
                        uu(e, i, l);
                        break;
                    case 3:
                    case 4:
                        var u = r.stateNode.containerInfo, o = na(e);
                        iu(e, o, u);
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

    function vf(e, t, n) {
        _ = e, ua(e)
    }

    function ua(e, t, n) {
        for (var r = (e.mode & 1) !== 0; _ !== null;) {
            var l = _, i = l.child;
            if (l.tag === 22 && r) {
                var u = l.memoizedState !== null || dl;
                if (!u) {
                    var o = l.alternate, s = o !== null && o.memoizedState !== null || je;
                    o = dl;
                    var m = je;
                    if (dl = u, (je = s) && !m) for (_ = l; _ !== null;) u = _, s = u.child, u.tag === 22 && u.memoizedState !== null ? aa(l) : s !== null ? (s.return = u, _ = s) : aa(l);
                    for (; i !== null;) _ = i, ua(i), i = i.sibling;
                    _ = l, dl = o, je = m
                }
                oa(e)
            } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, _ = i) : oa(e)
        }
    }

    function oa(e) {
        for (; _ !== null;) {
            var t = _;
            if ((t.flags & 8772) !== 0) {
                var n = t.alternate;
                try {
                    if ((t.flags & 8772) !== 0) switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            je || pl(5, t);
                            break;
                        case 1:
                            var r = t.stateNode;
                            if (t.flags & 4 && !je) if (n === null) r.componentDidMount(); else {
                                var l = t.elementType === t.type ? n.memoizedProps : ot(t.type, n.memoizedProps);
                                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                            var i = t.updateQueue;
                            i !== null && ss(t, i, r);
                            break;
                        case 3:
                            var u = t.updateQueue;
                            if (u !== null) {
                                if (n = null, t.child !== null) switch (t.child.tag) {
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode
                                }
                                ss(t, u, n)
                            }
                            break;
                        case 5:
                            var o = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = o;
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
                    je || t.flags & 512 && lu(t)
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

    function sa(e) {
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

    function aa(e) {
        for (; _ !== null;) {
            var t = _;
            try {
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        var n = t.return;
                        try {
                            pl(4, t)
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
                            lu(t)
                        } catch (s) {
                            pe(t, i, s)
                        }
                        break;
                    case 5:
                        var u = t.return;
                        try {
                            lu(t)
                        } catch (s) {
                            pe(t, u, s)
                        }
                }
            } catch (s) {
                pe(t, t.return, s)
            }
            if (t === e) {
                _ = null;
                break
            }
            var o = t.sibling;
            if (o !== null) {
                o.return = t.return, _ = o;
                break
            }
            _ = t.return
        }
    }

    var yf = Math.ceil, ml = ne.ReactCurrentDispatcher, ou = ne.ReactCurrentOwner, tt = ne.ReactCurrentBatchConfig,
        H = 0, Ce = null, ge = null, Pe = 0, Ge = 0, Tn = Ot(0), Se = 0, hr = null, rn = 0, hl = 0, su = 0, vr = null,
        He = null, au = 0, jn = 1 / 0, Pt = null, vl = !1, cu = null, Ht = null, yl = !1, Vt = null, gl = 0, yr = 0,
        fu = null, wl = -1, kl = 0;

    function Ie() {
        return (H & 6) !== 0 ? he() : wl !== -1 ? wl : wl = he()
    }

    function Bt(e) {
        return (e.mode & 1) === 0 ? 1 : (H & 2) !== 0 && Pe !== 0 ? Pe & -Pe : bc.transition !== null ? (kl === 0 && (kl = to()), kl) : (e = q, e !== 0 || (e = window.event, e = e === void 0 ? 16 : co(e.type)), e)
    }

    function ct(e, t, n, r) {
        if (50 < yr) throw yr = 0, fu = null, Error(c(185));
        Hn(e, n, r), ((H & 2) === 0 || e !== Ce) && (e === Ce && ((H & 2) === 0 && (hl |= n), Se === 4 && Wt(e, Pe)), Ve(e, r), n === 1 && H === 0 && (t.mode & 1) === 0 && (jn = he() + 500, Xr && Dt()))
    }

    function Ve(e, t) {
        var n = e.callbackNode;
        ba(e, t);
        var r = zr(e, e === Ce ? Pe : 0);
        if (r === 0) n !== null && qu(n), e.callbackNode = null, e.callbackPriority = 0; else if (t = r & -r, e.callbackPriority !== t) {
            if (n != null && qu(n), t === 1) e.tag === 0 ? qc(fa.bind(null, e)) : Zo(fa.bind(null, e)), Xc(function () {
                (H & 6) === 0 && Dt()
            }), n = null; else {
                switch (no(r)) {
                    case 1:
                        n = Wl;
                        break;
                    case 4:
                        n = bu;
                        break;
                    case 16:
                        n = _r;
                        break;
                    case 536870912:
                        n = eo;
                        break;
                    default:
                        n = _r
                }
                n = wa(n, ca.bind(null, e))
            }
            e.callbackPriority = t, e.callbackNode = n
        }
    }

    function ca(e, t) {
        if (wl = -1, kl = 0, (H & 6) !== 0) throw Error(c(327));
        var n = e.callbackNode;
        if (Un() && e.callbackNode !== n) return null;
        var r = zr(e, e === Ce ? Pe : 0);
        if (r === 0) return null;
        if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Sl(e, r); else {
            t = r;
            var l = H;
            H |= 2;
            var i = pa();
            (Ce !== e || Pe !== t) && (Pt = null, jn = he() + 500, un(e, t));
            do try {
                kf();
                break
            } catch (o) {
                da(e, o)
            } while (!0);
            zi(), ml.current = i, H = l, ge !== null ? t = 0 : (Ce = null, Pe = 0, t = Se)
        }
        if (t !== 0) {
            if (t === 2 && (l = Ql(e), l !== 0 && (r = l, t = du(e, l))), t === 1) throw n = hr, un(e, 0), Wt(e, r), Ve(e, he()), n;
            if (t === 6) Wt(e, r); else {
                if (l = e.current.alternate, (r & 30) === 0 && !gf(l) && (t = Sl(e, r), t === 2 && (i = Ql(e), i !== 0 && (r = i, t = du(e, i))), t === 1)) throw n = hr, un(e, 0), Wt(e, r), Ve(e, he()), n;
                switch (e.finishedWork = l, e.finishedLanes = r, t) {
                    case 0:
                    case 1:
                        throw Error(c(345));
                    case 2:
                        on(e, He, Pt);
                        break;
                    case 3:
                        if (Wt(e, r), (r & 130023424) === r && (t = au + 500 - he(), 10 < t)) {
                            if (zr(e, 0) !== 0) break;
                            if (l = e.suspendedLanes, (l & r) !== r) {
                                Ie(), e.pingedLanes |= e.suspendedLanes & l;
                                break
                            }
                            e.timeoutHandle = gi(on.bind(null, e, He, Pt), t);
                            break
                        }
                        on(e, He, Pt);
                        break;
                    case 4:
                        if (Wt(e, r), (r & 4194240) === r) break;
                        for (t = e.eventTimes, l = -1; 0 < r;) {
                            var u = 31 - lt(r);
                            i = 1 << u, u = t[u], u > l && (l = u), r &= ~i
                        }
                        if (r = l, r = he() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * yf(r / 1960)) - r, 10 < r) {
                            e.timeoutHandle = gi(on.bind(null, e, He, Pt), r);
                            break
                        }
                        on(e, He, Pt);
                        break;
                    case 5:
                        on(e, He, Pt);
                        break;
                    default:
                        throw Error(c(329))
                }
            }
        }
        return Ve(e, he()), e.callbackNode === n ? ca.bind(null, e) : null
    }

    function du(e, t) {
        var n = vr;
        return e.current.memoizedState.isDehydrated && (un(e, t).flags |= 256), e = Sl(e, t), e !== 2 && (t = He, He = n, t !== null && pu(t)), e
    }

    function pu(e) {
        He === null ? He = e : He.push.apply(He, e)
    }

    function gf(e) {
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
        for (t &= ~su, t &= ~hl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
            var n = 31 - lt(t), r = 1 << n;
            e[n] = -1, t &= ~r
        }
    }

    function fa(e) {
        if ((H & 6) !== 0) throw Error(c(327));
        Un();
        var t = zr(e, 0);
        if ((t & 1) === 0) return Ve(e, he()), null;
        var n = Sl(e, t);
        if (e.tag !== 0 && n === 2) {
            var r = Ql(e);
            r !== 0 && (t = r, n = du(e, r))
        }
        if (n === 1) throw n = hr, un(e, 0), Wt(e, t), Ve(e, he()), n;
        if (n === 6) throw Error(c(345));
        return e.finishedWork = e.current.alternate, e.finishedLanes = t, on(e, He, Pt), Ve(e, he()), null
    }

    function mu(e, t) {
        var n = H;
        H |= 1;
        try {
            return e(t)
        } finally {
            H = n, H === 0 && (jn = he() + 500, Xr && Dt())
        }
    }

    function ln(e) {
        Vt !== null && Vt.tag === 0 && (H & 6) === 0 && Un();
        var t = H;
        H |= 1;
        var n = tt.transition, r = q;
        try {
            if (tt.transition = null, q = 1, e) return e()
        } finally {
            q = r, tt.transition = n, H = t, (H & 6) === 0 && Dt()
        }
    }

    function hu() {
        Ge = Tn.current, le(Tn)
    }

    function un(e, t) {
        e.finishedWork = null, e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1, Yc(n)), ge !== null) for (n = ge.return; n !== null;) {
            var r = n;
            switch (Ci(r), r.tag) {
                case 1:
                    r = r.type.childContextTypes, r != null && Kr();
                    break;
                case 3:
                    Ln(), le(Fe), le(ze), Di();
                    break;
                case 5:
                    Oi(r);
                    break;
                case 4:
                    Ln();
                    break;
                case 13:
                    le(ae);
                    break;
                case 19:
                    le(ae);
                    break;
                case 10:
                    Ri(r.type._context);
                    break;
                case 22:
                case 23:
                    hu()
            }
            n = n.return
        }
        if (Ce = e, ge = e = Qt(e.current, null), Pe = Ge = t, Se = 0, hr = null, su = hl = rn = 0, He = vr = null, en !== null) {
            for (t = 0; t < en.length; t++) if (n = en[t], r = n.interleaved, r !== null) {
                n.interleaved = null;
                var l = r.next, i = n.pending;
                if (i !== null) {
                    var u = i.next;
                    i.next = l, r.next = u
                }
                n.pending = r
            }
            en = null
        }
        return e
    }

    function da(e, t) {
        do {
            var n = ge;
            try {
                if (zi(), ll.current = sl, il) {
                    for (var r = ce.memoizedState; r !== null;) {
                        var l = r.queue;
                        l !== null && (l.pending = null), r = r.next
                    }
                    il = !1
                }
                if (nn = 0, Ee = ke = ce = null, ar = !1, cr = 0, ou.current = null, n === null || n.return === null) {
                    Se = 1, hr = t, ge = null;
                    break
                }
                e:{
                    var i = e, u = n.return, o = n, s = t;
                    if (t = Pe, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
                        var m = s, g = o, w = g.tag;
                        if ((g.mode & 1) === 0 && (w === 0 || w === 11 || w === 15)) {
                            var v = g.alternate;
                            v ? (g.updateQueue = v.updateQueue, g.memoizedState = v.memoizedState, g.lanes = v.lanes) : (g.updateQueue = null, g.memoizedState = null)
                        }
                        var C = Ds(u);
                        if (C !== null) {
                            C.flags &= -257, Fs(C, u, o, i, t), C.mode & 1 && Ms(i, m, t), t = C, s = m;
                            var P = t.updateQueue;
                            if (P === null) {
                                var L = new Set;
                                L.add(s), t.updateQueue = L
                            } else P.add(s);
                            break e
                        } else {
                            if ((t & 1) === 0) {
                                Ms(i, m, t), vu();
                                break e
                            }
                            s = Error(c(426))
                        }
                    } else if (ue && o.mode & 1) {
                        var ve = Ds(u);
                        if (ve !== null) {
                            (ve.flags & 65536) === 0 && (ve.flags |= 256), Fs(ve, u, o, i, t), Pi(zn(s, o));
                            break e
                        }
                    }
                    i = s = zn(s, o), Se !== 4 && (Se = 2), vr === null ? vr = [i] : vr.push(i), i = u;
                    do {
                        switch (i.tag) {
                            case 3:
                                i.flags |= 65536, t &= -t, i.lanes |= t;
                                var d = Is(i, s, t);
                                os(i, d);
                                break e;
                            case 1:
                                o = s;
                                var a = i.type, p = i.stateNode;
                                if ((i.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Ht === null || !Ht.has(p)))) {
                                    i.flags |= 65536, t &= -t, i.lanes |= t;
                                    var k = Os(i, o, t);
                                    os(i, k);
                                    break e
                                }
                        }
                        i = i.return
                    } while (i !== null)
                }
                ha(n)
            } catch (z) {
                t = z, ge === n && n !== null && (ge = n = n.return);
                continue
            }
            break
        } while (!0)
    }

    function pa() {
        var e = ml.current;
        return ml.current = sl, e === null ? sl : e
    }

    function vu() {
        (Se === 0 || Se === 3 || Se === 2) && (Se = 4), Ce === null || (rn & 268435455) === 0 && (hl & 268435455) === 0 || Wt(Ce, Pe)
    }

    function Sl(e, t) {
        var n = H;
        H |= 2;
        var r = pa();
        (Ce !== e || Pe !== t) && (Pt = null, un(e, t));
        do try {
            wf();
            break
        } catch (l) {
            da(e, l)
        } while (!0);
        if (zi(), H = n, ml.current = r, ge !== null) throw Error(c(261));
        return Ce = null, Pe = 0, Se
    }

    function wf() {
        for (; ge !== null;) ma(ge)
    }

    function kf() {
        for (; ge !== null && !Wa();) ma(ge)
    }

    function ma(e) {
        var t = ga(e.alternate, e, Ge);
        e.memoizedProps = e.pendingProps, t === null ? ha(e) : ge = t, ou.current = null
    }

    function ha(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return, (t.flags & 32768) === 0) {
                if (n = df(n, t, Ge), n !== null) {
                    ge = n;
                    return
                }
            } else {
                if (n = pf(n, t), n !== null) {
                    n.flags &= 32767, ge = n;
                    return
                }
                if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null; else {
                    Se = 6, ge = null;
                    return
                }
            }
            if (t = t.sibling, t !== null) {
                ge = t;
                return
            }
            ge = t = e
        } while (t !== null);
        Se === 0 && (Se = 5)
    }

    function on(e, t, n) {
        var r = q, l = tt.transition;
        try {
            tt.transition = null, q = 1, Sf(e, t, n, r)
        } finally {
            tt.transition = l, q = r
        }
        return null
    }

    function Sf(e, t, n, r) {
        do Un(); while (Vt !== null);
        if ((H & 6) !== 0) throw Error(c(327));
        n = e.finishedWork;
        var l = e.finishedLanes;
        if (n === null) return null;
        if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(c(177));
        e.callbackNode = null, e.callbackPriority = 0;
        var i = n.lanes | n.childLanes;
        if (ec(e, i), e === Ce && (ge = Ce = null, Pe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || yl || (yl = !0, wa(_r, function () {
            return Un(), null
        })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
            i = tt.transition, tt.transition = null;
            var u = q;
            q = 1;
            var o = H;
            H |= 4, ou.current = null, hf(e, n), ia(n, e), $c(vi), jr = !!hi, vi = hi = null, e.current = n, vf(n), Qa(), H = o, q = u, tt.transition = i
        } else e.current = n;
        if (yl && (yl = !1, Vt = e, gl = l), i = e.pendingLanes, i === 0 && (Ht = null), Xa(n.stateNode), Ve(e, he()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, {
            componentStack: l.stack,
            digest: l.digest
        });
        if (vl) throw vl = !1, e = cu, cu = null, e;
        return (gl & 1) !== 0 && e.tag !== 0 && Un(), i = e.pendingLanes, (i & 1) !== 0 ? e === fu ? yr++ : (yr = 0, fu = e) : yr = 0, Dt(), null
    }

    function Un() {
        if (Vt !== null) {
            var e = no(gl), t = tt.transition, n = q;
            try {
                if (tt.transition = null, q = 16 > e ? 16 : e, Vt === null) var r = !1; else {
                    if (e = Vt, Vt = null, gl = 0, (H & 6) !== 0) throw Error(c(331));
                    var l = H;
                    for (H |= 4, _ = e.current; _ !== null;) {
                        var i = _, u = i.child;
                        if ((_.flags & 16) !== 0) {
                            var o = i.deletions;
                            if (o !== null) {
                                for (var s = 0; s < o.length; s++) {
                                    var m = o[s];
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
                                            if (ea(g), g === m) {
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
                        if ((i.subtreeFlags & 2064) !== 0 && u !== null) u.return = i, _ = u; else e:for (; _ !== null;) {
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
                        u = _;
                        var p = u.child;
                        if ((u.subtreeFlags & 2064) !== 0 && p !== null) p.return = u, _ = p; else e:for (u = a; _ !== null;) {
                            if (o = _, (o.flags & 2048) !== 0) try {
                                switch (o.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        pl(9, o)
                                }
                            } catch (z) {
                                pe(o, o.return, z)
                            }
                            if (o === u) {
                                _ = null;
                                break e
                            }
                            var k = o.sibling;
                            if (k !== null) {
                                k.return = o.return, _ = k;
                                break e
                            }
                            _ = o.return
                        }
                    }
                    if (H = l, Dt(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
                        mt.onPostCommitFiberRoot(Nr, e)
                    } catch {
                    }
                    r = !0
                }
                return r
            } finally {
                q = n, tt.transition = t
            }
        }
        return !1
    }

    function va(e, t, n) {
        t = zn(n, t), t = Is(e, t, 1), e = At(e, t, 1), t = Ie(), e !== null && (Hn(e, 1, t), Ve(e, t))
    }

    function pe(e, t, n) {
        if (e.tag === 3) va(e, e, n); else for (; t !== null;) {
            if (t.tag === 3) {
                va(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ht === null || !Ht.has(r))) {
                    e = zn(n, e), e = Os(t, e, 1), t = At(t, e, 1), e = Ie(), t !== null && (Hn(t, 1, e), Ve(t, e));
                    break
                }
            }
            t = t.return
        }
    }

    function xf(e, t, n) {
        var r = e.pingCache;
        r !== null && r.delete(t), t = Ie(), e.pingedLanes |= e.suspendedLanes & n, Ce === e && (Pe & n) === n && (Se === 4 || Se === 3 && (Pe & 130023424) === Pe && 500 > he() - au ? un(e, 0) : su |= n), Ve(e, t)
    }

    function ya(e, t) {
        t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Lr, Lr <<= 1, (Lr & 130023424) === 0 && (Lr = 4194304)));
        var n = Ie();
        e = Ct(e, t), e !== null && (Hn(e, t, n), Ve(e, n))
    }

    function Ef(e) {
        var t = e.memoizedState, n = 0;
        t !== null && (n = t.retryLane), ya(e, n)
    }

    function Cf(e, t) {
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
        r !== null && r.delete(t), ya(e, n)
    }

    var ga;
    ga = function (e, t, n) {
        if (e !== null) if (e.memoizedProps !== t.pendingProps || Fe.current) $e = !0; else {
            if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return $e = !1, ff(e, t, n);
            $e = (e.flags & 131072) !== 0
        } else $e = !1, ue && (t.flags & 1048576) !== 0 && Jo(t, Zr, t.index);
        switch (t.lanes = 0, t.tag) {
            case 2:
                var r = t.type;
                fl(e, t), e = t.pendingProps;
                var l = Sn(t, ze.current);
                Pn(t, n), l = $i(null, t, r, e, l, n);
                var i = Hi();
                return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ae(r) ? (i = !0, Yr(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ui(t), l.updater = al, t.stateNode = l, l._reactInternals = t, Yi(t, r, e, n), t = Ji(null, t, r, !0, i, n)) : (t.tag = 0, ue && i && Ei(t), Ue(null, t, l, n), t = t.child), t;
            case 16:
                r = t.elementType;
                e:{
                    switch (fl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Nf(r), e = ot(r, e), l) {
                        case 0:
                            t = Zi(null, t, r, e, n);
                            break e;
                        case 1:
                            t = Ws(null, t, r, e, n);
                            break e;
                        case 11:
                            t = As(null, t, r, e, n);
                            break e;
                        case 14:
                            t = $s(null, t, r, ot(r.type, e), n);
                            break e
                    }
                    throw Error(c(306, r, ""))
                }
                return t;
            case 0:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Zi(e, t, r, l, n);
            case 1:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Ws(e, t, r, l, n);
            case 3:
                e:{
                    if (Qs(t), e === null) throw Error(c(387));
                    r = t.pendingProps, i = t.memoizedState, l = i.element, us(e, t), nl(t, r, null, n);
                    var u = t.memoizedState;
                    if (r = u.element, i.isDehydrated) if (i = {
                        element: r,
                        isDehydrated: !1,
                        cache: u.cache,
                        pendingSuspenseBoundaries: u.pendingSuspenseBoundaries,
                        transitions: u.transitions
                    }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
                        l = zn(Error(c(423)), t), t = Ks(e, t, r, n, l);
                        break e
                    } else if (r !== l) {
                        l = zn(Error(c(424)), t), t = Ks(e, t, r, n, l);
                        break e
                    } else for (Xe = It(t.stateNode.containerInfo.firstChild), Ye = t, ue = !0, ut = null, n = ls(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling; else {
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
                return as(t), e === null && Ni(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, yi(r, l) ? u = null : i !== null && yi(r, i) && (t.flags |= 32), Bs(e, t), Ue(e, t, u, n), t.child;
            case 6:
                return e === null && Ni(t), null;
            case 13:
                return Ys(e, t, n);
            case 4:
                return Ii(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _n(t, null, r, n) : Ue(e, t, r, n), t.child;
            case 11:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), As(e, t, r, l, n);
            case 7:
                return Ue(e, t, t.pendingProps, n), t.child;
            case 8:
                return Ue(e, t, t.pendingProps.children, n), t.child;
            case 12:
                return Ue(e, t, t.pendingProps.children, n), t.child;
            case 10:
                e:{
                    if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, u = l.value, te(br, r._currentValue), r._currentValue = u, i !== null) if (it(i.value, u)) {
                        if (i.children === l.children && !Fe.current) {
                            t = Nt(e, t, n);
                            break e
                        }
                    } else for (i = t.child, i !== null && (i.return = t); i !== null;) {
                        var o = i.dependencies;
                        if (o !== null) {
                            u = i.child;
                            for (var s = o.firstContext; s !== null;) {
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
                                    i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Ti(i.return, n, t), o.lanes |= n;
                                    break
                                }
                                s = s.next
                            }
                        } else if (i.tag === 10) u = i.type === t.type ? null : i.child; else if (i.tag === 18) {
                            if (u = i.return, u === null) throw Error(c(341));
                            u.lanes |= n, o = u.alternate, o !== null && (o.lanes |= n), Ti(u, n, t), u = i.sibling
                        } else u = i.child;
                        if (u !== null) u.return = i; else for (u = i; u !== null;) {
                            if (u === t) {
                                u = null;
                                break
                            }
                            if (i = u.sibling, i !== null) {
                                i.return = u.return, u = i;
                                break
                            }
                            u = u.return
                        }
                        i = u
                    }
                    Ue(e, t, l.children, n), t = t.child
                }
                return t;
            case 9:
                return l = t.type, r = t.pendingProps.children, Pn(t, n), l = be(l), r = r(l), t.flags |= 1, Ue(e, t, r, n), t.child;
            case 14:
                return r = t.type, l = ot(r, t.pendingProps), l = ot(r.type, l), $s(e, t, r, l, n);
            case 15:
                return Hs(e, t, t.type, t.pendingProps, n);
            case 17:
                return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), fl(e, t), t.tag = 1, Ae(r) ? (e = !0, Yr(t)) : e = !1, Pn(t, n), js(t, r, l), Yi(t, r, l, n), Ji(null, t, r, !0, e, n);
            case 19:
                return Gs(e, t, n);
            case 22:
                return Vs(e, t, n)
        }
        throw Error(c(156, t.tag))
    };

    function wa(e, t) {
        return Ju(e, t)
    }

    function _f(e, t, n, r) {
        this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function nt(e, t, n, r) {
        return new _f(e, t, n, r)
    }

    function yu(e) {
        return e = e.prototype, !(!e || !e.isReactComponent)
    }

    function Nf(e) {
        if (typeof e == "function") return yu(e) ? 1 : 0;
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

    function xl(e, t, n, r, l, i) {
        var u = 2;
        if (r = e, typeof e == "function") yu(e) && (u = 1); else if (typeof e == "string") u = 5; else e:switch (e) {
            case we:
                return sn(n.children, l, i, t);
            case Me:
                u = 8, l |= 8;
                break;
            case ft:
                return e = nt(12, n, t, l | 2), e.elementType = ft, e.lanes = i, e;
            case We:
                return e = nt(13, n, t, l), e.elementType = We, e.lanes = i, e;
            case rt:
                return e = nt(19, n, t, l), e.elementType = rt, e.lanes = i, e;
            case de:
                return El(n, l, i, t);
            default:
                if (typeof e == "object" && e !== null) switch (e.$$typeof) {
                    case wt:
                        u = 10;
                        break e;
                    case Xt:
                        u = 9;
                        break e;
                    case dt:
                        u = 11;
                        break e;
                    case pt:
                        u = 14;
                        break e;
                    case De:
                        u = 16, r = null;
                        break e
                }
                throw Error(c(130, e == null ? e : typeof e, ""))
        }
        return t = nt(u, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t
    }

    function sn(e, t, n, r) {
        return e = nt(7, e, r, t), e.lanes = n, e
    }

    function El(e, t, n, r) {
        return e = nt(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = {isHidden: !1}, e
    }

    function gu(e, t, n) {
        return e = nt(6, e, null, t), e.lanes = n, e
    }

    function wu(e, t, n) {
        return t = nt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        }, t
    }

    function Pf(e, t, n, r, l) {
        this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Kl(0), this.expirationTimes = Kl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null
    }

    function ku(e, t, n, r, l, i, u, o, s) {
        return e = new Pf(e, t, n, o, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = nt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        }, Ui(i), e
    }

    function Lf(e, t, n) {
        var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {$$typeof: fe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n}
    }

    function ka(e) {
        if (!e) return Mt;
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
                        if (Ae(t.type)) {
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
            if (Ae(n)) return Xo(e, n, t)
        }
        return t
    }

    function Sa(e, t, n, r, l, i, u, o, s) {
        return e = ku(n, r, !0, e, l, i, u, o, s), e.context = ka(null), n = e.current, r = Ie(), l = Bt(n), i = _t(r, l), i.callback = t ?? null, At(n, i, l), e.current.lanes = l, Hn(e, l, r), Ve(e, r), e
    }

    function Cl(e, t, n, r) {
        var l = t.current, i = Ie(), u = Bt(l);
        return n = ka(n), t.context === null ? t.context = n : t.pendingContext = n, t = _t(i, u), t.payload = {element: e}, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = At(l, t, u), e !== null && (ct(e, l, u, i), tl(e, l, u)), u
    }

    function _l(e) {
        if (e = e.current, !e.child) return null;
        switch (e.child.tag) {
            case 5:
                return e.child.stateNode;
            default:
                return e.child.stateNode
        }
    }

    function xa(e, t) {
        if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }

    function Su(e, t) {
        xa(e, t), (e = e.alternate) && xa(e, t)
    }

    function zf() {
        return null
    }

    var Ea = typeof reportError == "function" ? reportError : function (e) {
        console.error(e)
    };

    function xu(e) {
        this._internalRoot = e
    }

    Nl.prototype.render = xu.prototype.render = function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(c(409));
        Cl(e, t, null, null)
    }, Nl.prototype.unmount = xu.prototype.unmount = function () {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            ln(function () {
                Cl(null, e, null, null)
            }), t[kt] = null
        }
    };

    function Nl(e) {
        this._internalRoot = e
    }

    Nl.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
            var t = io();
            e = {blockedOn: null, target: e, priority: t};
            for (var n = 0; n < Tt.length && t !== 0 && t < Tt[n].priority; n++) ;
            Tt.splice(n, 0, e), n === 0 && so(e)
        }
    };

    function Eu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }

    function Pl(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    }

    function Ca() {
    }

    function Rf(e, t, n, r, l) {
        if (l) {
            if (typeof r == "function") {
                var i = r;
                r = function () {
                    var m = _l(u);
                    i.call(m)
                }
            }
            var u = Sa(t, r, e, 0, null, !1, !1, "", Ca);
            return e._reactRootContainer = u, e[kt] = u.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(), u
        }
        for (; l = e.lastChild;) e.removeChild(l);
        if (typeof r == "function") {
            var o = r;
            r = function () {
                var m = _l(s);
                o.call(m)
            }
        }
        var s = ku(e, 0, !1, null, null, !1, !1, "", Ca);
        return e._reactRootContainer = s, e[kt] = s.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(function () {
            Cl(t, s, n, r)
        }), s
    }

    function Ll(e, t, n, r, l) {
        var i = n._reactRootContainer;
        if (i) {
            var u = i;
            if (typeof l == "function") {
                var o = l;
                l = function () {
                    var s = _l(u);
                    o.call(s)
                }
            }
            Cl(t, u, e, l)
        } else u = Rf(n, t, e, l, r);
        return _l(u)
    }

    ro = function (e) {
        switch (e.tag) {
            case 3:
                var t = e.stateNode;
                if (t.current.memoizedState.isDehydrated) {
                    var n = $n(t.pendingLanes);
                    n !== 0 && (Yl(t, n | 1), Ve(t, he()), (H & 6) === 0 && (jn = he() + 500, Dt()))
                }
                break;
            case 13:
                ln(function () {
                    var r = Ct(e, 1);
                    if (r !== null) {
                        var l = Ie();
                        ct(r, e, 1, l)
                    }
                }), Su(e, 1)
        }
    }, Xl = function (e) {
        if (e.tag === 13) {
            var t = Ct(e, 134217728);
            if (t !== null) {
                var n = Ie();
                ct(t, e, 134217728, n)
            }
            Su(e, 134217728)
        }
    }, lo = function (e) {
        if (e.tag === 13) {
            var t = Bt(e), n = Ct(e, t);
            if (n !== null) {
                var r = Ie();
                ct(n, e, t, r)
            }
            Su(e, t)
        }
    }, io = function () {
        return q
    }, uo = function (e, t) {
        var n = q;
        try {
            return q = e, t()
        } finally {
            q = n
        }
    }, $l = function (e, t, n) {
        switch (t) {
            case"input":
                if (jl(e, n), t = n.name, n.type === "radio" && t != null) {
                    for (n = e; n.parentNode;) n = n.parentNode;
                    for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
                        var r = n[t];
                        if (r !== e && r.form === e.form) {
                            var l = Qr(r);
                            if (!l) throw Error(c(90));
                            Ru(r), jl(r, l)
                        }
                    }
                }
                break;
            case"textarea":
                Ou(e, n);
                break;
            case"select":
                t = n.value, t != null && an(e, !!n.multiple, t, !1)
        }
    }, Wu = mu, Qu = ln;
    var Tf = {usingClientEntryPoint: !1, Events: [lr, wn, Qr, Vu, Bu, mu]},
        gr = {findFiberByHostInstance: Zt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom"}, jf = {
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
            currentDispatcherRef: ne.ReactCurrentDispatcher,
            findHostInstanceByFiber: function (e) {
                return e = Gu(e), e === null ? null : e.stateNode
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
            Nr = zl.inject(jf), mt = zl
        } catch {
        }
    }
    return Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tf, Be.createPortal = function (e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Eu(t)) throw Error(c(200));
        return Lf(e, t, null, n)
    }, Be.createRoot = function (e, t) {
        if (!Eu(e)) throw Error(c(299));
        var n = !1, r = "", l = Ea;
        return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ku(e, 1, !1, null, null, n, !1, r, l), e[kt] = t.current, tr(e.nodeType === 8 ? e.parentNode : e), new xu(t)
    }, Be.findDOMNode = function (e) {
        if (e == null) return null;
        if (e.nodeType === 1) return e;
        var t = e._reactInternals;
        if (t === void 0) throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
        return e = Gu(t), e = e === null ? null : e.stateNode, e
    }, Be.flushSync = function (e) {
        return ln(e)
    }, Be.hydrate = function (e, t, n) {
        if (!Pl(t)) throw Error(c(200));
        return Ll(null, e, t, !0, n)
    }, Be.hydrateRoot = function (e, t, n) {
        if (!Eu(e)) throw Error(c(405));
        var r = n != null && n.hydratedSources || null, l = !1, i = "", u = Ea;
        if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Sa(t, null, e, 1, n ?? null, l, !1, i, u), e[kt] = t.current, tr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
        return new Nl(t)
    }, Be.render = function (e, t, n) {
        if (!Pl(t)) throw Error(c(200));
        return Ll(null, e, t, !1, n)
    }, Be.unmountComponentAtNode = function (e) {
        if (!Pl(e)) throw Error(c(40));
        return e._reactRootContainer ? (ln(function () {
            Ll(null, null, e, !1, function () {
                e._reactRootContainer = null, e[kt] = null
            })
        }), !0) : !1
    }, Be.unstable_batchedUpdates = mu, Be.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
        if (!Pl(n)) throw Error(c(200));
        if (e == null || e._reactInternals === void 0) throw Error(c(38));
        return Ll(e, t, n, !1, r)
    }, Be.version = "18.3.1-next-f1338f8080-20240426", Be
}

var ja;

function $f() {
    if (ja) return Nu.exports;
    ja = 1;

    function h() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h)
        } catch (x) {
            console.error(x)
        }
    }

    return h(), Nu.exports = Af(), Nu.exports
}

var Ua;

function Hf() {
    if (Ua) return Rl;
    Ua = 1;
    var h = $f();
    return Rl.createRoot = h.createRoot, Rl.hydrateRoot = h.hydrateRoot, Rl
}

var Vf = Hf();
const Bf = new Set(["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "adf.ly", "bit.do", "cutt.ly", "rebrand.ly", "shorturl.at", "tiny.cc", "rb.gy", "lnkd.in", "db.tt", "qr.ae", "t.ly"]),
    Wf = ["login", "log-in", "signin", "sign-in", "verify", "verification", "secure", "account", "update", "bank", "password", "passwd", "credential", "wallet", "confirm", "suspend", "unlock", "billing", "paypal", "appleid", "microsoft"];

function Qf(h, x, c) {
    return Math.max(x, Math.min(c, h))
}

function Kf(h) {
    return h >= 50 ? "high-risk" : h >= 20 ? "suspicious" : "safe"
}

function Yf(h) {
    return !!(/^(\d{1,3}\.){3}\d{1,3}$/.test(h) || h.startsWith("[") && h.endsWith("]") || /^[0-9a-fA-F:]+$/.test(h) && h.includes(":"))
}

function Ia(h) {
    for (let x = 0; x < h.length; x++) if (h.charCodeAt(x) > 127) return !0;
    return !1
}

function Xf(h) {
    return h ? h.split(".").filter(Boolean).length : 0
}

function Gf(h) {
    if (!h || h === "?") return "(none)";
    try {
        const x = new URLSearchParams(h), c = [];
        return x.forEach((A, O) => {
            c.push(`${O}=${A}`)
        }), c.length ? c.join(", ") : "(none)"
    } catch {
        return h.slice(1)
    }
}

function Zf(h) {
    const x = h.hostname;
    return {
        protocol: h.protocol,
        hostname: x || "(none)",
        pathname: h.pathname || "/",
        queryParams: Gf(h.search),
        port: h.port || "(default)",
        username: h.username || ""
    }
}

function Ze(h, x) {
    h.some(c => c.id === x.id) || h.push(x)
}

function Jf(h) {
    const x = h.match(/^\[[^\]]*\]\(([^)\s]+)\)\s*$/);
    return x ? x[1] : h
}

function qf(h) {
    const x = Jf(h.trim()), c = [];
    if (!x) return {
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
    let A = null, O = x, V = !1;
    try {
        A = new URL(x)
    } catch {
        if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(x)) try {
            A = new URL("https://" + x), V = !0, O = A.href
        } catch {
            A = null
        }
    }
    if (!A) {
        const se = x.toLowerCase(), xe = ["javascript:", "data:", "vbscript:"].find(I => se.startsWith(I));
        return xe ? (Ze(c, {
            id: "dangerous-scheme",
            title: "Dangerous URL scheme",
            severity: "high",
            points: 100,
            explanation: `The URL uses the "${xe}" scheme, which can execute code or embed active content. This is a common vector for XSS and phishing.`
        }), {
            input: x,
            normalizedUrl: x,
            valid: !0,
            score: 100,
            level: "high-risk",
            parsed: {
                protocol: xe,
                hostname: "(n/a)",
                pathname: "(n/a)",
                queryParams: "(n/a)",
                port: "(n/a)",
                username: ""
            },
            findings: c
        }) : {
            input: x,
            normalizedUrl: x,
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
    V || (O = A.href);
    const Y = A.protocol.toLowerCase(), b = A.hostname.toLowerCase();
    (Y === "javascript:" || Y === "data:" || Y === "vbscript:") && Ze(c, {
        id: "dangerous-scheme",
        title: "Dangerous URL scheme",
        severity: "high",
        points: 100,
        explanation: `The URL uses the "${Y}" scheme, which can execute code or embed active content. This is a common vector for XSS and phishing.`
    }), Y === "http:" ? Ze(c, {
        id: "http",
        title: "Not using HTTPS",
        severity: "medium",
        points: 15,
        explanation: "The URL uses plain HTTP. Data sent over HTTP is not encrypted and can be intercepted or modified in transit."
    }) : Y !== "https:" && Y !== "javascript:" && Y !== "data:" && Y !== "vbscript:" && Ze(c, {
        id: "unusual-scheme",
        title: "Unusual URL scheme",
        severity: "medium",
        points: 10,
        explanation: `The URL uses the "${Y}" scheme, which is uncommon for regular web links and may be unexpected.`
    }), V && Ze(c, {
        id: "missing-scheme",
        title: "Missing scheme (assumed https://)",
        severity: "low",
        points: 5,
        explanation: "No scheme was provided; https:// was assumed for analysis. Real links should include an explicit scheme."
    }), b && Yf(b) && Ze(c, {
        id: "ip-host",
        title: "Host is a raw IP address",
        severity: "high",
        points: 40,
        explanation: "The URL points directly to an IP address instead of a domain name. Legitimate sites rarely do this; it is often used to evade blocklists."
    }), (A.username || A.password) && Ze(c, {
        id: "credentials",
        title: "Embedded credentials in URL",
        severity: "high",
        points: 45,
        explanation: 'The URL contains a username or password before the hostname (the "user@host" pattern). This is a classic phishing trick to make the real host look like part of the path.'
    });
    const B = b.split(".").some(se => se.startsWith("xn--")), me = Ia(b) || Ia(x);
    (B || me) && Ze(c, {
        id: "punycode",
        title: "Punycode or non-ASCII characters in host",
        severity: "high",
        points: 40,
        explanation: "The hostname contains punycode (xn--) or non-ASCII characters. This can be used for homograph attacks that make a malicious domain look like a trusted one."
    });
    const oe = Xf(b), $ = x.length;
    if (oe >= 5 && Ze(c, {
        id: "many-subdomains",
        title: "Excessive subdomains",
        severity: "medium",
        points: 15,
        explanation: `The hostname has ${oe} dot-separated labels. Deeply nested subdomains are often used to bury the real domain and mimic trusted brands.`
    }), $ > 120) {
        const se = $ > 200 ? 15 : 10;
        Ze(c, {
            id: "long-url",
            title: "Suspiciously long URL",
            severity: $ > 200 ? "medium" : "low",
            points: se,
            explanation: `The URL is ${$} characters long. Unusually long URLs can hide the real destination or carry obfuscated payloads.`
        })
    }
    const X = b.replace(/^www\./, "");
    Bf.has(X) && Ze(c, {
        id: "shortener",
        title: "Known URL shortener",
        severity: "medium",
        points: 20,
        explanation: `The link uses "${X}", a URL shortener. Shorteners hide the real destination, which can be abused to mask malicious links.`
    });
    const Le = [b, A.pathname, A.search].join(" ").toLowerCase(), ye = Wf.filter(se => Le.includes(se));
    if (ye.length > 0) {
        const se = Math.min(30, 10 + (ye.length - 1) * 5);
        Ze(c, {
            id: "phishing-keywords",
            title: "Phishing-related keywords detected",
            severity: ye.length >= 3 ? "high" : "medium",
            points: se,
            explanation: `Found suspicious keywords (${ye.slice(0, 6).join(", ")}${ye.length > 6 ? ", …" : ""}) in the host/path/query. These often appear in credential-harvesting pages.`
        })
    }
    c.length === 0 && Ze(c, {
        id: "clean",
        title: "No heuristic rules triggered",
        severity: "low",
        points: 0,
        explanation: "No common static red flags were detected. This does NOT guarantee the URL is safe — only that it passed these basic checks."
    });
    const Z = Qf(c.reduce((se, xe) => se + xe.points, 0), 0, 100), G = Kf(Z);
    return {input: x, normalizedUrl: O, valid: !0, score: Z, level: G, parsed: Zf(A), findings: c}
}

const Oa = {safe: "SAFE", suspicious: "SUSPICIOUS", "high-risk": "HIGH RISK", invalid: "INVALID"};

function bf({score: h, level: x}) {
    const c = x === "invalid" ? "Invalid URL" : `Risk score ${h} out of 100, ${Oa[x]}`;
    return S.jsxs("div", {
        className: `score-badge ${x}`,
        "aria-label": c,
        "aria-live": "polite",
        children: [S.jsxs("div", {
            className: "score-number",
            children: [x === "invalid" ? "—" : h, x !== "invalid" && S.jsx("span", {
                className: "score-denom",
                children: "/100"
            })]
        }), S.jsx("div", {className: "score-level", children: Oa[x]})]
    })
}

function ed({parsed: h}) {
    const x = [{label: "Protocol", value: h.protocol, mono: !0}, {
        label: "Hostname",
        value: h.hostname,
        mono: !0
    }, {label: "Port", value: h.port, mono: !0}, {label: "Path", value: h.pathname, mono: !0}, {
        label: "Query params",
        value: h.queryParams,
        mono: !0
    }];
    return h.username && x.push({label: "Username", value: h.username, mono: !0}), S.jsxs("div", {
        className: "panel",
        children: [S.jsx("h2", {children: "Parsed URL breakdown"}), S.jsx("dl", {
            className: "breakdown-list",
            children: x.map(c => S.jsxs("div", {
                className: "breakdown-row",
                children: [S.jsx("dt", {children: c.label}), S.jsx("dd", {
                    className: c.mono ? "mono" : "",
                    children: c.label === "Username" ? S.jsxs("span", {
                        className: "warn-inline",
                        children: [c.value, " (credential present)"]
                    }) : c.value
                })]
            }, c.label))
        })]
    })
}

const td = {high: "HIGH", medium: "MEDIUM", low: "LOW"};

function nd({findings: h}) {
    return h.length === 0 ? S.jsx("p", {
        className: "muted",
        children: "No findings."
    }) : S.jsx("ul", {
        className: "findings-list",
        children: h.map(x => S.jsxs("li", {
            className: `finding severity-${x.severity}`,
            children: [S.jsxs("div", {
                className: "finding-top",
                children: [S.jsx("span", {
                    className: `sev-pill ${x.severity}`,
                    children: td[x.severity]
                }), S.jsx("span", {
                    className: "finding-title",
                    children: x.title
                }), S.jsx("span", {className: "finding-points", children: x.points > 0 ? `+${x.points} pts` : "0 pts"})]
            }), S.jsx("p", {className: "finding-explanation", children: x.explanation})]
        }, x.id))
    })
}

const Ma = "url-risk-history-v1", rd = 10, ld = [{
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

function id() {
    try {
        const h = localStorage.getItem(Ma);
        if (!h) return [];
        const x = JSON.parse(h);
        return Array.isArray(x) ? x.filter(c => c && typeof c == "object" && typeof c.id == "string" && typeof c.input == "string") : []
    } catch {
        return []
    }
}

function ud(h) {
    localStorage.setItem(Ma, JSON.stringify(h))
}

function od() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function sd(h) {
    try {
        return new Date(h).toLocaleString()
    } catch {
        return h
    }
}

function ad(h) {
    return h === "high-risk" ? "High risk" : h === "suspicious" ? "Suspicious" : h === "invalid" ? "Invalid" : "Safe"
}

function cd() {
    const [h, x] = Yt.useState(""), [c, A] = Yt.useState(null), [O, V] = Yt.useState(() => id()), [Y, b] = Yt.useState(0), [B, me] = Yt.useState(null),
        oe = Yt.useRef(null), $ = I => {
            me(I), oe.current && window.clearTimeout(oe.current), oe.current = window.setTimeout(() => me(null), 1600)
        };
    Yt.useEffect(() => {
        ud(O)
    }, [O]);
    const X = (I, ne = "manual") => {
        const Oe = I.trim();
        if (!Oe) {
            A(null), me(null);
            return
        }
        const fe = qf(Oe);
        if (A(fe), b(we => we + 1), ne === "history" && $("Re-checked from history."), fe.valid) {
            const we = {
                id: od(),
                input: fe.input,
                normalizedUrl: fe.normalizedUrl,
                score: fe.score,
                level: fe.level,
                checkedAt: new Date().toISOString()
            };
            V(Me => [we, ...Me.filter(ft => ft.input !== we.input)].slice(0, rd))
        }
    }, Le = I => {
        I.preventDefault(), X(h)
    }, ye = I => {
        x(I), X(I, "sample")
    }, Z = I => {
        x(I.input), X(I.input, "history")
    }, G = () => {
        V([]), $("History cleared.")
    }, se = () => {
        x(""), A(null), $("Result cleared.")
    }, xe = async () => {
        if (!c) return;
        const I = c.normalizedUrl || c.input;
        try {
            await navigator.clipboard.writeText(I), $("Copied URL to clipboard.")
        } catch {
            const ne = document.createElement("textarea");
            ne.value = I, ne.style.position = "fixed", ne.style.opacity = "0", document.body.appendChild(ne), ne.select(), document.execCommand("copy"), document.body.removeChild(ne), $("Copied URL to clipboard.")
        }
    };
    return S.jsxs("div", {
        className: "app",
        children: [S.jsxs("header", {
            className: "app-header",
            children: [S.jsx("h1", {children: "URL Risk Analyzer"}), S.jsx("p", {
                className: "tagline",
                children: "Static, client-side checks for common link red flags. Nothing leaves your browser."
            })]
        }), S.jsxs("div", {
            className: "disclaimer",
            role: "note",
            children: [S.jsx("span", {
                className: "disclaimer-icon",
                "aria-hidden": "true",
                children: "⚠"
            }), S.jsxs("div", {children: [S.jsx("strong", {children: "Static heuristic analysis only."}), " This tool does not query live threat databases, does not visit the URL, and cannot guarantee a link is safe or malicious. Use it as a quick signal, not a verdict."]})]
        }), S.jsxs("section", {
            className: "panel",
            children: [S.jsx("h2", {children: "Check a URL"}), S.jsxs("form", {
                className: "input-row",
                onSubmit: Le,
                children: [S.jsx("label", {
                    className: "sr-only",
                    htmlFor: "url-input",
                    children: "URL to analyze"
                }), S.jsx("input", {
                    id: "url-input",
                    className: "url-input",
                    type: "text",
                    value: h,
                    onChange: I => x(I.target.value),
                    placeholder: "Paste a URL, e.g. https://example.com/login",
                    autoComplete: "off",
                    spellCheck: !1
                }), S.jsx("button", {
                    type: "submit",
                    className: "btn-primary",
                    children: "Check URL"
                }), h && S.jsx("button", {
                    type: "button",
                    className: "btn-secondary btn-inline",
                    onClick: se,
                    children: "Clear"
                })]
            }), S.jsxs("div", {
                className: "samples",
                children: [S.jsx("span", {
                    className: "samples-label",
                    children: "Try a sample:"
                }), ld.map(I => S.jsx("button", {
                    type: "button",
                    className: `sample-btn sample-${I.tone}`,
                    onClick: () => ye(I.url),
                    title: I.url,
                    children: I.label
                }, I.label))]
            })]
        }), c && S.jsxs("div", {
            className: "result-fade", children: [S.jsxs("div", {
                className: "results-grid", children: [S.jsxs("section", {
                    className: "panel panel-result",
                    children: [S.jsxs("div", {
                        className: "result-header",
                        children: [S.jsxs("div", {
                            className: "result-header-left",
                            children: [S.jsx("h2", {children: "Risk assessment"}), S.jsxs("p", {
                                className: "analyzed-label",
                                children: ["Analyzed: ", S.jsx("code", {children: c.input || "(empty)"})]
                            }), c.normalizedUrl && c.normalizedUrl !== c.input && S.jsxs("p", {
                                className: "analyzed-label normalized-note",
                                children: ["Normalized: ", S.jsx("code", {children: c.normalizedUrl})]
                            })]
                        }), S.jsxs("div", {
                            className: "result-header-right",
                            children: [S.jsx(bf, {score: c.score, level: c.level}), S.jsx("button", {
                                type: "button",
                                className: "btn-secondary btn-copy",
                                onClick: xe,
                                title: "Copy the analyzed URL",
                                children: "Copy URL"
                            })]
                        })]
                    }), S.jsxs("div", {
                        className: "meter-wrap",
                        "aria-label": c.level === "invalid" ? "No risk score for invalid URL" : `Risk score ${c.score} out of 100`,
                        children: [S.jsx("div", {
                            className: "meter-track",
                            children: S.jsx("div", {
                                className: `meter-fill ${c.level}`,
                                style: {width: `${c.level === "invalid" ? 0 : c.score}%`}
                            })
                        }), S.jsxs("div", {
                            className: "meter-labels",
                            children: [S.jsx("span", {children: "0"}), S.jsx("span", {children: "Safe"}), S.jsx("span", {children: "Suspicious"}), S.jsx("span", {children: "High risk"}), S.jsx("span", {children: "100"})]
                        })]
                    })]
                }), c.parsed ? S.jsx(ed, {parsed: c.parsed}) : S.jsxs("section", {
                    className: "panel",
                    children: [S.jsx("h2", {children: "Parsed URL breakdown"}), S.jsx("p", {
                        className: "muted",
                        children: "No parsed URL available (invalid input)."
                    })]
                })]
            }), S.jsxs("section", {
                className: "panel",
                children: [S.jsx("h2", {children: "Triggered rules"}), S.jsx("p", {
                    className: "muted",
                    style: {marginTop: 0},
                    children: "Each finding adds points to the risk score. The score is capped at 100."
                }), S.jsx(nd, {findings: c.findings})]
            })]
        }, Y), S.jsxs("section", {
            className: "panel",
            children: [S.jsxs("div", {
                className: "panel-header-row",
                children: [S.jsx("h2", {children: "Recent checks"}), O.length > 0 && S.jsx("button", {
                    type: "button",
                    className: "btn-secondary",
                    onClick: G,
                    children: "Clear history"
                })]
            }), O.length === 0 ? S.jsx("p", {
                className: "muted",
                children: "No checks yet. Results you analyze will appear here (stored locally in your browser)."
            }) : S.jsx("ul", {
                className: "history-list",
                children: O.map(I => S.jsxs("li", {
                    className: "history-item",
                    children: [S.jsx("span", {
                        className: `history-badge ${I.level}`,
                        children: ad(I.level)
                    }), S.jsxs("span", {
                        className: "history-score",
                        children: [I.score, "/100"]
                    }), S.jsx("span", {
                        className: "history-url",
                        title: I.input,
                        children: I.input
                    }), S.jsx("span", {
                        className: "history-time",
                        children: sd(I.checkedAt)
                    }), S.jsx("button", {
                        type: "button",
                        className: "history-action",
                        onClick: () => Z(I),
                        children: "Re-check"
                    })]
                }, I.id))
            })]
        }), S.jsx("footer", {
            className: "footer",
            children: S.jsxs("p", {
                children: ["Built with React + TypeScript. Analysis runs entirely in your browser using ", S.jsx("code", {children: "new URL()"}), " and static heuristics.", S.jsx("span", {
                    className: "muted",
                    children: " Never auto-opens links; dangerous URLs are shown as plain text only."
                })]
            })
        }), B && S.jsx("div", {className: "notice-toast", role: "status", "aria-live": "polite", children: B})]
    })
}

Vf.createRoot(document.getElementById("root")).render(S.jsx(Yt.StrictMode, {children: S.jsx(cd, {})}));
