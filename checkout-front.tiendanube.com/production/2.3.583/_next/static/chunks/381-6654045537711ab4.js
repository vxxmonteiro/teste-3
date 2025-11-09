"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [381], {
        71569: function(n, t, e) {
            e.d(t, {
                l: function() {
                    return l
                }
            });
            var i = e(74512),
                r = (e(32735), e(93742)),
                o = e(97939),
                a = e(70111),
                c = e(25918),
                u = e(9892),
                s = e(5250),
                d = e(71967),
                l = function(n) {
                    var t = function(n) {
                            var t = n.current,
                                e = (0, c.I0)(),
                                i = (0, c.v9)(u.jm),
                                r = (0, c.v9)(u.Tz),
                                l = (0, c.v9)(u._f),
                                f = r ? "breadcrumbs_non_shippable" : "breadcrumbs_new_shipping_flow",
                                p = r ? "envelopeThin" : "truck";
                            return {
                                items: [{
                                    key: "cart",
                                    icon: "check",
                                    current: !1,
                                    disabled: !0,
                                    label: (0, d.f)("".concat(f, ".cart"), l)
                                }, {
                                    key: "start",
                                    icon: "start" === t ? p : "check",
                                    current: !1,
                                    disabled: !1,
                                    label: (0, d.f)("".concat(f, ".start"), l),
                                    action: function() {
                                        return e((0, s.PG)({
                                            path: "/start"
                                        }))
                                    }
                                }, {
                                    key: "next",
                                    icon: "creditCard",
                                    current: !1,
                                    disabled: !0,
                                    label: (0, d.f)("".concat(f, ".next"), l)
                                }].map((function(n) {
                                    return (0, a.Z)((0, o.Z)({}, n), {
                                        current: n.key === t
                                    })
                                })),
                                visible: !i
                            }
                        }({
                            current: n.current
                        }),
                        e = t.items;
                    return t.visible ? (0, i.jsx)("div", {
                        className: "breadcrumb breadcrumb-timeline-container",
                        id: "breadcrumb",
                        children: (0, i.jsx)("div", {
                            className: "row",
                            children: (0, i.jsx)("div", {
                                className: "col-12 col-md-8",
                                children: (0, i.jsx)(r.aG, {
                                    items: e
                                })
                            })
                        })
                    }) : null
                }
        },
        14998: function(n, t, e) {
            e.d(t, {
                BX: function() {
                    return E
                },
                ar: function() {
                    return w
                },
                dC: function() {
                    return _
                },
                tq: function() {
                    return D
                }
            });
            var i = e(44229),
                r = e(92712),
                o = e(87188),
                a = e.n(o),
                c = e(9892),
                u = e(5250),
                s = e(99526),
                d = e(57538),
                l = e(71967),
                f = e(85845),
                p = e(21369),
                v = e(95863),
                h = e(26539),
                g = e(58128),
                m = e(37315),
                y = function() {
                    var n = (0, i.Z)((function(n, t, e, i, o) {
                        var c, u, s, d;
                        return (0, r.__generator)(this, (function(r) {
                            try {
                                n((0, m.yM)({}, !1, !0, t, !0, !0)), (null === o || void 0 === o || null === (c = o.cart) || void 0 === c ? void 0 : c.lineItems) && (0, f.jh)({
                                    items: (0, v.JS)(null === o || void 0 === o || null === (u = o.cart) || void 0 === u ? void 0 : u.lineItems),
                                    prices: (0, v.TF)(null === o || void 0 === o || null === (s = o.cart) || void 0 === s ? void 0 : s.prices),
                                    coupon: (0, v.tl)(null === o || void 0 === o || null === (d = o.cart) || void 0 === d ? void 0 : d.coupon)
                                }), window.nubeSDK && window.nubeSDK.send("checkout", "cart:".concat(e.toLowerCase(), ":success"), (function(n) {
                                    return n
                                }), i)
                            } catch (l) {
                                a().error("[OrderNotification][error-execution]")
                            }
                            return [2]
                        }))
                    }));
                    return function(t, e, i, r, o) {
                        return n.apply(this, arguments)
                    }
                }(),
                b = function(n, t) {
                    return window.nubeSDK && window.nubeSDK.send("checkout", "cart:".concat(n.toLowerCase(), ":fail"), (function(n) {
                        return n
                    }), t), null
                },
                _ = function(n) {
                    var t = n.appId,
                        e = n.items,
                        o = n.step,
                        a = n.event;
                    return function() {
                        var n = (0, i.Z)((function(n, i) {
                            var u, l, f, p, v;
                            return (0, r.__generator)(this, (function(r) {
                                switch (r.label) {
                                    case 0:
                                        if (u = i(), l = (0, c.gj)(u), f = (0, c.ij)(u), !Array.isArray(e) || 0 === e.length) return [2, b(a, t)];
                                        r.label = 1;
                                    case 1:
                                        return r.trys.push([1, 5, , 6]), [4, d.Z.addLineItemsToCart({
                                            appId: Number(t),
                                            items: e,
                                            event: a
                                        })];
                                    case 2:
                                        return (p = r.sent()).success ? [4, n((0, s.fetchOrder)(l, f))] : (b(a, t), [2, p]);
                                    case 3:
                                        return v = r.sent(), [4, y(n, o, a, t, v)];
                                    case 4:
                                        return r.sent(), [2, p];
                                    case 5:
                                        return r.sent(), b(a, t), [2, null];
                                    case 6:
                                        return [2]
                                }
                            }))
                        }));
                        return function(t, e) {
                            return n.apply(this, arguments)
                        }
                    }()
                },
                w = function(n) {
                    return function() {
                        var t = (0, i.Z)((function(t, e) {
                            var i, o, u, s, l;
                            return (0, r.__generator)(this, (function(r) {
                                switch (r.label) {
                                    case 0:
                                        if (i = e(), (0, c.jm)(i)) return [2, null];
                                        o = (0, c.gj)(i), u = (0, c.ij)(i), t({
                                            type: h.Zi
                                        }), r.label = 1;
                                    case 1:
                                        return r.trys.push([1, 3, , 4]), [4, d.Z.orderNotification({
                                            cartId: o,
                                            cartHash: u,
                                            unfreezePrices: "0"
                                        })];
                                    case 2:
                                        return s = r.sent(), t({
                                            type: h.g1
                                        }), [2, t(E(s, n))];
                                    case 3:
                                        return l = r.sent(), a().error("[OrderNotification][error-execution]", {
                                            reason: "try catch error",
                                            context: {
                                                cartId: o,
                                                cartHash: u
                                            },
                                            error: l
                                        }), t({
                                            type: h.Le
                                        }), [3, 4];
                                    case 4:
                                        return [2, !1]
                                }
                            }))
                        }));
                        return function(n, e) {
                            return t.apply(this, arguments)
                        }
                    }()
                },
                E = function(n, t) {
                    return function() {
                        var e = (0, i.Z)((function(e, i) {
                            var o, d, y, b, _, w, E, D, T, N, S;
                            return (0, r.__generator)(this, (function(r) {
                                switch (r.label) {
                                    case 0:
                                        return r.trys.push([0, 4, , 5]), y = i(), b = (0, c._f)(y), _ = (0, c.gj)(y), w = (0, c.ij)(y),
                                            function(n) {
                                                var t, e, i;
                                                return !1 !== (null === n || void 0 === n || null === (t = n.order) || void 0 === t || null === (e = t.orderNotifications) || void 0 === e || null === (i = e.stockUpdates) || void 0 === i ? void 0 : i.valid_materialization) || !window.location.href.includes("start")
                                            }(y) && e({
                                                type: h._1,
                                                payload: {
                                                    notifications: n
                                                }
                                            }), y = i(), (E = (0, c.vV)(y)) ? [4, e((0, s.fetchOrder)(_, w))] : [3, 3];
                                    case 1:
                                        return r.sent(), [4, e((0, m.yM)({}, !0, !0, t))];
                                    case 2:
                                        r.sent(), r.label = 3;
                                    case 3:
                                        return y = i(), D = (0, c.sW)(y), T = (0, c.Ah)(y), N = (null === n || void 0 === n || null === (o = n.stockUpdates) || void 0 === o ? void 0 : o.is_empty_cart) || 0 === D.length, (0, p.sV)(D), (0, p.Gi)(T.subtotal), (0, f.c3)("LINE_ITEMS_UPDATED", (0, p.JQ)(D)), (0, f.jh)({
                                            items: (0, v.JS)(D)
                                        }), a().info("[OrderNotification][notification]", {
                                            productsChanged: E,
                                            isEmptyCart: N,
                                            notifications: n,
                                            lineItems: D
                                        }), N && e((0, u.JW)({
                                            path: window.location.pathname
                                        })), !1 === (null === n || void 0 === n || null === (d = n.stockUpdates) || void 0 === d ? void 0 : d.valid_materialization) && (e((0, g.lx)((0, l.f)("errors.updated_shipping", b))), e((0, u.PG)({
                                            path: "/start",
                                            queryParam: {
                                                rc: 1
                                            }
                                        }))), [2, E || N];
                                    case 4:
                                        return S = r.sent(), a().error("[OrderNotification][error-execution]", {
                                            reason: "try catch error",
                                            context: {
                                                notifications: n
                                            },
                                            error: S
                                        }), [2, !1];
                                    case 5:
                                        return [2]
                                }
                            }))
                        }));
                        return function(n, t) {
                            return e.apply(this, arguments)
                        }
                    }()
                },
                D = function() {
                    return function(n) {
                        n({
                            type: h.Gu
                        })
                    }
                }
        },
        48404: function(n, t, e) {
            e.d(t, {
                O: function() {
                    return s
                }
            });
            var i = e(74512),
                r = e(32735),
                o = e(91654),
                a = e(95863),
                c = e(51344),
                u = function() {
                    var n = (0, c.w)("checkout", "cart:validate").data,
                        t = (0, r.useMemo)((function() {
                            return (0, a.B9)(null === n || void 0 === n ? void 0 : n.apps)
                        }), [null === n || void 0 === n ? void 0 : n.apps]);
                    return "fail" !== (null === t || void 0 === t ? void 0 : t.status) ? null : (null === t || void 0 === t ? void 0 : t.reason) ? (0, i.jsx)(o.b, {
                        show: !0,
                        type: "info",
                        className: "m-bottom full-width",
                        plainLabel: t.reason
                    }) : null
                },
                s = (0, r.memo)(u)
        },
        77185: function(n, t, e) {
            e.d(t, {
                V: function() {
                    return D
                }
            });
            var i = e(32735),
                r = e(35837),
                o = e(87188),
                a = e.n(o),
                c = e(78652),
                u = e(25918),
                s = ["Titular", "tarjeta", "CVV", "Vencimiento", "MM/AA", "Cuotas", "Documento", "Tarjeta", "Transferencia", "Nome", "Vencimento", "Cart\xe3o", "Parcelas", "CPF", "CNJP", "portador", "Telefone"],
                d = [],
                l = [],
                f = "undefined" !== typeof window.crypto && "function" === typeof window.crypto.randomUUID ? window.crypto.randomUUID() : null,
                p = function(n, t, e) {
                    var i = (new Error).stack;
                    d.push({
                        type: t,
                        newStyle: e,
                        stack: i,
                        timestamp: new Date
                    }), d.length > 50 && d.shift()
                },
                v = function(n) {
                    return "number" === typeof n ? n : "string" === typeof n && n.endsWith("px") ? parseFloat(n) : 100
                },
                h = function(n) {
                    var t = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "style");
                    Object.defineProperty(n, "style", {
                        set: function(n) {
                            return "string" === typeof n && p(0, "style", n), t.set.call(this, n)
                        },
                        get: function() {
                            return t.get.call(this)
                        }
                    });
                    var e = n.style.setProperty.bind(n.style),
                        i = !1,
                        r = function(t, r) {
                            Object.defineProperty(n.style, t, {
                                set: function(n) {
                                    i || (i = !0, "width" === t || "height" === t ? v(n) < 20 && p(0, "".concat(t, "_lt_20"), n) : ("display" === t && "none" === n || "visibility" === t && "hidden" === n || n < .1) && p(0, r, n), e(t, n), i = !1)
                                },
                                get: function() {
                                    return n.style.getPropertyValue(t)
                                }
                            })
                        };
                    r("display", "display_none"), r("visibility", "visibility_hidden"), r("opacity", "opacity_0"), r("width", "width_lt_20"), r("height", "height_lt_20")
                },
                g = function(n, t, e) {
                    var i = (new Error).stack;
                    l.push({
                        method: t,
                        className: e,
                        stack: i,
                        timestamp: new Date
                    }), l.length > 50 && l.shift()
                },
                m = function(n) {
                    var t = window.getComputedStyle(n);
                    return "none" === t.display || "hidden" === t.visibility || "0" === t.opacity || v(t.width) < 20 || v(t.height) < 20
                },
                y = function(n) {
                    var t = n.setAttribute,
                        e = DOMTokenList.prototype;
                    Object.defineProperty(n, "className", {
                        set: function(e) {
                            n.getAttribute("class") !== e && t.call(this, "class", e), m(n) && g(0, "className", e)
                        }
                    }), n.setAttribute = function(e, i) {
                        "class" === e ? (t.call(this, e, i), m(n) && g(0, "setAttribute", i)) : t.call(this, e, i)
                    }, ["add", "remove", "toggle", "replace"].forEach((function(t) {
                        var i = e[t];
                        n.classList[t] = function() {
                            for (var e = arguments.length, r = new Array(e), o = 0; o < e; o++) r[o] = arguments[o];
                            var a = i.apply(this, r);
                            return m(n) && g(0, "classList.".concat(t), r.join(" ")), a
                        }
                    }))
                },
                b = null,
                _ = !0,
                w = function(n) {
                    (b = new MutationObserver((function(t) {
                        t.forEach((function(t) {
                            "attributes" === t.type && "style" === t.attributeName && m(n) ? _ ? (d.forEach((function(n) {
                                a().info("[guardian-finding][style][".concat(f, "] Iframe hidden with style change"), {
                                    events: n
                                })
                            })), d.length = 0) : a().info("[guardian-finding][style][".concat(f, "] Iframe hidden with style change")) : "attributes" === t.type && "class" === t.attributeName && m(n) && (_ ? (l.forEach((function(n) {
                                a().info("[guardian-finding][class][".concat(f, "] Iframe hidden with class change"), {
                                    events: n
                                })
                            })), l.length = 0) : a().info("[guardian-finding][class][".concat(f, "] Iframe hidden with class change")))
                        }))
                    }))).observe(n, {
                        attributes: !0,
                        attributeFilter: ["style", "class"]
                    })
                },
                E = function() {
                    new MutationObserver((function(n) {
                        n.forEach((function(n) {
                            "childList" === n.type && n.addedNodes.forEach((function(n) {
                                if (1 === n.nodeType) {
                                    var t = n,
                                        e = t.querySelectorAll('input:not([type="radio"])').length >= 3,
                                        i = function(n) {
                                            return s.filter((function(t) {
                                                return n.textContent.toLowerCase().includes(t.toLowerCase())
                                            })).length
                                        }(t);
                                    e && i > 2 ? a().info("[guardian-finding][input-reserved-words][".concat(f, "] Input with reserved words"), {
                                        html: t.innerHTML
                                    }) : i > 2 ? a().info("[guardian-finding][reserved-words][".concat(f, "] HTML with reserved words"), {
                                        html: t.innerHTML
                                    }) : e && a().info("[guardian-finding][input][".concat(f, "] HTML with inputs but no reserved words"), {
                                        html: t.innerHTML
                                    })
                                }
                            }))
                        }))
                    })).observe(document.body, {
                        childList: !0,
                        subtree: !0
                    })
                },
                D = function() {
                    var n = (0, r.useRouter)(),
                        t = (0, u.v9)(c.ED);
                    (0, i.useEffect)((function() {
                        if (!t) {
                            a().info("[guardian-loading][".concat(f, "] Script started"));
                            var e = function() {
                                    E();
                                    var n = document.querySelector('[id^="payment-iframe"]');
                                    try {
                                        h(n), y(n)
                                    } catch (i) {
                                        _ = !1, a().info("[guardian-loading][".concat(f, "] Script started without tracing"))
                                    }
                                    w(n);
                                    var t, e = document.querySelector("div.panel.panel-with-header");
                                    null != e && (t = e, _ && (h(t), y(t)), w(t)), a().info("[guardian-loading][".concat(f, "] Script loaded"))
                                },
                                i = function() {
                                    var n = document.querySelector('[id^="payment-iframe"]');
                                    n ? (n.addEventListener("load", (function() {
                                        return e()
                                    })), setTimeout((function() {
                                        null == b && e()
                                    }), 100)) : setTimeout((function() {
                                        return i()
                                    }), 100)
                                };
                            return "/next" === n.pathname && i(),
                                function() {}
                        }
                    }), [])
                }
        },
        8632: function(n, t, e) {
            e.d(t, {
                q: function() {
                    return Z
                }
            });
            var i = e(32735),
                r = e(35837),
                o = e(87188),
                a = e.n(o),
                c = e(78652),
                u = e(25918),
                s = ["Titular", "tarjeta", "CVV", "Vencimiento", "MM/AA", "Cuotas", "Documento", "Tarjeta", "Transferencia", "Nome", "Vencimento", "Cart\xe3o", "Parcelas", "CPF", "CNPJ", "portador", "Telefone"],
                d = ["https://checkout-front.tiendanube.com/production/", "node_modules/iframe-resizer-react/dist/index.es.js"],
                l = "web-skimming",
                f = "complex-html-injected",
                p = "injected-html",
                v = "iframe-hidden-class",
                h = "class",
                g = "input",
                m = "reserved-words",
                y = "input-reserved-words",
                b = "2.1.0",
                _ = [],
                w = [],
                E = "undefined" !== typeof window.crypto && "function" === typeof window.crypto.randomUUID ? window.crypto.randomUUID() : null,
                D = function(n, t) {
                    I(n, t, !1, h, v, _, d)
                },
                T = function(n) {
                    return "number" === typeof n ? n : "string" === typeof n && n.endsWith("px") ? parseFloat(n) : 100
                },
                N = function(n) {
                    var t = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "style");
                    Object.defineProperty(n, "style", {
                        set: function(n) {
                            return "string" === typeof n && D("style", n), t.set.call(this, n)
                        },
                        get: function() {
                            return t.get.call(this)
                        }
                    });
                    var e = n.style.setProperty.bind(n.style),
                        i = !1,
                        r = function(t, r) {
                            Object.defineProperty(n.style, t, {
                                set: function(n) {
                                    i || (i = !0, "width" === t || "height" === t ? T(n) < 20 && D("".concat(t, "_lt_20"), n) : ("display" === t && "none" === n || "visibility" === t && "hidden" === n || n < .1) && D(r, n), e(t, n), i = !1)
                                },
                                get: function() {
                                    return n.style.getPropertyValue(t)
                                }
                            })
                        };
                    r("display", "display_none"), r("visibility", "visibility_hidden"), r("opacity", "opacity_0"), r("width", "width_lt_20"), r("height", "height_lt_20")
                },
                S = function(n, t, e, i, r, o, a) {
                    var c = {
                        lastStackTrace: n,
                        stack: t,
                        guardian_tag: e.guardian_tag,
                        guardian_version: b,
                        sessionId: E,
                        guardian_type: e.guardian_type,
                        types: null,
                        methods: null,
                        classNames: null,
                        styles: null,
                        sent: !1
                    };
                    if (i ? (c.classNames = [r], c.methods = [o]) : (c.styles = [r], c.types = [o]), a.push(c), a.length > 50)
                        for (var u = a.length - 1; u >= 0; u--) a[u].sent && a.splice(u, 1)
                },
                I = function(n, t, e, i, r, o) {
                    var a, c, u = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : [],
                        s = (new Error).stack,
                        d = s.split("\n"),
                        l = null === (a = d.at(-1)) || void 0 === a ? void 0 : a.trim();
                    null != l && "" !== l || (l = null === (c = d.at(-2)) || void 0 === c ? void 0 : c.trim());
                    if (!u.some((function(n) {
                            return l.includes(n)
                        }))) {
                        var f = o.find((function(n) {
                            return n.lastStackTrace === l
                        }));
                        if (f) e ? (f.classNames.push(t), f.methods.push(n)) : (f.styles.push(t), f.types.push(n));
                        else {
                            var p = {
                                guardian_tag: i,
                                guardian_type: r
                            };
                            S(l, d, p, e, t, n, o)
                        }
                    }
                },
                O = function(n, t) {
                    var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    I(n, t, !0, h, v, w, e)
                },
                L = function(n) {
                    var t = window.getComputedStyle(n);
                    return "none" === t.display || "hidden" === t.visibility || "0" === t.opacity || T(t.width) < 20 || T(t.height) < 20
                },
                A = function(n) {
                    var t = n.setAttribute,
                        e = DOMTokenList.prototype;
                    Object.defineProperty(n, "className", {
                        set: function(e) {
                            n.getAttribute("class") !== e && t.call(this, "class", e), L(n) && O("className", e, d)
                        }
                    }), n.setAttribute = function(e, i) {
                        "class" === e ? (t.call(this, e, i), L(n) && O("setAttribute", i, d)) : t.call(this, e, i)
                    }, ["add", "remove", "toggle", "replace"].forEach((function(t) {
                        var i = e[t];
                        n.classList[t] = function() {
                            for (var e = arguments.length, r = new Array(e), o = 0; o < e; o++) r[o] = arguments[o];
                            var a = i.apply(this, r);
                            return L(n) && O("classList.".concat(t), r.join(" "), d), a
                        }
                    }))
                },
                k = null,
                M = !0,
                j = function(n, t, e) {
                    n ? t.forEach((function(n) {
                        n.sent || (a().info(e, {
                            events: n
                        }), n.sent = !0)
                    })) : a().info(e)
                },
                C = function(n) {
                    (k = new MutationObserver((function(t) {
                        t.forEach((function(t) {
                            "attributes" === t.type && "style" === t.attributeName && L(n) ? j(M, _, "[guardian-finding][style][".concat(E, "] Iframe hidden with style change")) : "attributes" === t.type && "class" === t.attributeName && L(n) && j(M, w, "[guardian-finding][class][".concat(E, "] Iframe hidden with class change"))
                        }))
                    }))).observe(n, {
                        attributes: !0,
                        attributeFilter: ["style", "class"]
                    })
                },
                P = function(n, t) {
                    var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2e3,
                        i = function(n) {
                            return n.replace(RegExp("<svg[^>]*>.*?<\\/svg>", "gs"), "<svg/>").replace(/<img[^>]*>/g, "<img/>").replace(RegExp("<select[^>]*>.*?<\\/select>", "gs"), "<select/>")
                        },
                        r = function(n, t) {
                            var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50,
                                i = [];
                            return t.forEach((function(t) {
                                for (var r = new RegExp("(.{0,".concat(e, "}\\b").concat(t, "\\b.{0,").concat(e, "})"), "gs"), o = r.exec(n); null !== o;) i.push(o[1]), o = r.exec(n)
                            })), i
                        };
                    if (n.length <= e) return n;
                    var o = i(n);
                    if (o.length <= e) return o;
                    var a = r(o, t).join(""),
                        c = a.length,
                        u = e - c,
                        s = Math.floor(u / 2),
                        d = u - s;
                    return (o = o.slice(0, s) + a + o.slice(-d)).slice(0, e)
                },
                x = function() {
                    new MutationObserver((function(n) {
                        n.forEach((function(n) {
                            "childList" === n.type && n.addedNodes.forEach((function(n) {
                                if (1 === n.nodeType) {
                                    var t = n,
                                        e = t.querySelectorAll('input:not([type="radio"])').length >= 3,
                                        i = function(n) {
                                            return s.filter((function(t) {
                                                return n.innerHTML.toLowerCase().includes(t.toLowerCase())
                                            })).length
                                        }(t),
                                        r = {
                                            html: P(t.innerHTML, s),
                                            guardian_tag: "",
                                            guardian_type: (o = t.innerHTML, c = s, o.includes("CVV") && (o.includes("MM/AA") || o.includes("MMAA")) ? l : c > 2 ? f : p),
                                            guardian_version: b,
                                            sessionId: E
                                        };
                                    e && i > 2 ? (r.guardian_tag = y, a().info("[guardian-finding][input-reserved-words][".concat(E, "] Input with reserved words"), {
                                        events: r
                                    })) : i > 2 ? (r.guardian_tag = m, a().info("[guardian-finding][reserved-words][".concat(E, "] HTML with reserved words"), {
                                        events: r
                                    })) : e && (r.guardian_tag = g, a().info("[guardian-finding][input][".concat(E, "] HTML with inputs but no reserved words"), {
                                        events: r
                                    }))
                                }
                                var o, c
                            }))
                        }))
                    })).observe(document.body, {
                        childList: !0,
                        subtree: !0
                    })
                },
                Z = function() {
                    var n = (0, r.useRouter)(),
                        t = (0, u.v9)(c.ED);
                    (0, i.useEffect)((function() {
                        if (t) {
                            a().info("[guardian-loading][".concat(E, "] Script started"));
                            var e = function() {
                                    x();
                                    var n = document.querySelector('[id^="payment-iframe"]');
                                    try {
                                        N(n), A(n)
                                    } catch (i) {
                                        M = !1, a().info("[guardian-loading][".concat(E, "] Script started without tracing"))
                                    }
                                    C(n);
                                    var t, e = document.querySelector("div.panel.panel-with-header");
                                    null != e && (t = e, M && (N(t), A(t)), C(t)), a().info("[guardian-loading][".concat(E, "] Script loaded"))
                                },
                                i = function() {
                                    var n = document.querySelector('[id^="payment-iframe"]');
                                    n ? (n.addEventListener("load", (function() {
                                        return e()
                                    })), setTimeout((function() {
                                        null == k && e()
                                    }), 100)) : setTimeout((function() {
                                        return i()
                                    }), 100)
                                };
                            return "/next" === n.pathname && i(),
                                function() {}
                        }
                    }), [])
                }
        },
        21364: function(n, t, e) {
            e.d(t, {
                H: function() {
                    return p
                }
            });
            var i = e(97939),
                r = e(1670),
                o = e(32735),
                a = e(25918),
                c = e(87188),
                u = e.n(c),
                s = e(14998),
                d = "ADD",
                l = "REMOVE",
                f = function(n, t, e) {
                    return function(o) {
                        for (var a = arguments.length, c = new Array(a > 1 ? a - 1 : 0), d = 1; d < a; d++) c[d - 1] = arguments[d];
                        var l, f, p = (0, r.Z)(c, 2),
                            v = p[1];
                        if (null === o || void 0 === o || null === (l = o.cart) || void 0 === l || null === (f = l.items) || void 0 === f ? void 0 : f.length) {
                            var h = o.cart.items.map((function(n) {
                                return (0, i.Z)({
                                    quantity: n.quantity || 1
                                }, (null === n || void 0 === n ? void 0 : n.id) && {
                                    id: n.id
                                }, (null === n || void 0 === n ? void 0 : n.variant_id) && {
                                    variantId: n.variant_id
                                }, (null === n || void 0 === n ? void 0 : n.product_id) && {
                                    productId: n.product_id
                                })
                            }));
                            v && (u().info("nube-sdk-cart-line-itens", {
                                step: t,
                                appId: v,
                                event: e
                            }), n((0, s.dC)({
                                appId: v,
                                items: h,
                                step: t,
                                event: e
                            })))
                        }
                    }
                };

            function p(n) {
                var t = (0, a.I0)();
                return (0, o.useEffect)((function() {
                    if (window.nubeSDK) {
                        var e = f(t, n, d),
                            i = f(t, n, l);
                        return window.nubeSDK.on("cart:add", e), window.nubeSDK.on("cart:remove", i),
                            function() {
                                window.nubeSDK.off("cart:add", e), window.nubeSDK.off("cart:remove", i)
                            }
                    }
                }), [t, n]), null
            }
        },
        97562: function(n, t, e) {
            e.d(t, {
                d: function() {
                    return v
                }
            });
            var i = e(44229),
                r = e(1670),
                o = e(92712),
                a = e(32735),
                c = e(25918),
                u = e(99526),
                s = e(29044),
                d = e(87188),
                l = e.n(d),
                f = function(n, t) {
                    window.nubeSDK.send("checkout", n, (function(n) {
                        return n
                    }), t)
                },
                p = function() {
                    var n = (0, i.Z)((function(n, t, e, i) {
                        var r, a, c, d, p, v, h;
                        return (0, o.__generator)(this, (function(o) {
                            switch (o.label) {
                                case 0:
                                    if (r = i.state, a = i.appId, !(p = null === r || void 0 === r || null === (c = r.cart) || void 0 === c || null === (d = c.coupon) || void 0 === d ? void 0 : d.code)) return [2];
                                    o.label = 1;
                                case 1:
                                    return o.trys.push([1, 3, , 4]), v = "add" === e ? (0, u.setDiscountCoupon)(p, t) : (0, u.removeDiscountCoupon)(t), [4, n(v)];
                                case 2:
                                    return h = o.sent(),
                                        function(n, t, e, i, r, o) {
                                            var a = "add" === t ? "coupon:add:success" : "coupon:remove:success",
                                                c = "add" === t ? "coupon:add:fail" : "coupon:remove:fail";
                                            l().info("nube-sdk-coupon", {
                                                step: r,
                                                coupon: o,
                                                appId: e,
                                                event: (null === i || void 0 === i ? void 0 : i.success) ? a : c
                                            }), (null === i || void 0 === i ? void 0 : i.success) ? ("remove" === t && n({
                                                type: s.fO,
                                                payload: {
                                                    coupon: null
                                                }
                                            }), f(a, e)) : f(c, e)
                                        }(n, e, a, h, t, p), [3, 4];
                                case 3:
                                    return o.sent(),
                                        function(n, t) {
                                            f("add" === n ? "coupon:add:fail" : "coupon:remove:fail", t)
                                        }(e, a), [3, 4];
                                case 4:
                                    return [2]
                            }
                        }))
                    }));
                    return function(t, e, i, r) {
                        return n.apply(this, arguments)
                    }
                }();

            function v(n) {
                var t = (0, c.I0)();
                (0, a.useEffect)((function() {
                    if (window.nubeSDK) {
                        window.nubeSDK.on("coupon:add", (function(e) {
                            for (var i = arguments.length, o = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) o[a - 1] = arguments[a];
                            var c = (0, r.Z)(o, 2),
                                u = c[1],
                                s = e.cart.coupon.code;
                            l().info("nube-sdk-coupon", {
                                step: n,
                                appId: u,
                                event: "coupon:add",
                                coupon: s
                            }), p(t, n, "add", {
                                state: e,
                                appId: u
                            })
                        })), window.nubeSDK.on("coupon:remove", (function(e) {
                            for (var i = arguments.length, o = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) o[a - 1] = arguments[a];
                            var c = (0, r.Z)(o, 2),
                                u = c[1];
                            l().info("nube-sdk-coupon", {
                                step: n,
                                appId: u,
                                event: "coupon:remove"
                            }), p(t, n, "remove", {
                                state: e,
                                appId: u
                            })
                        }))
                    }
                }), [t, n])
            }
        },
        42813: function(n, t, e) {
            e.d(t, {
                N: function() {
                    return u
                }
            });
            var i = e(25918),
                r = e(32735),
                o = e(67931),
                a = e(95863),
                c = e(85845),
                u = function() {
                    var n = (0, i.v9)(o.Xc),
                        t = (0, i.v9)(o.J7);
                    (0, r.useEffect)((function() {
                        t && (0, c.U4)({
                            options: (0, a.A$)(t)
                        })
                    }), [t]), (0, r.useEffect)((function() {
                        var t, e, i, r = null !== (i = null === (t = null === window || void 0 === window ? void 0 : window.nubeSDK.getState()) || void 0 === t || null === (e = t.shipping) || void 0 === e ? void 0 : e.selected) && void 0 !== i ? i : "";
                        (null === n || void 0 === n ? void 0 : n.code) && (null === n || void 0 === n ? void 0 : n.code) !== r && (0, c.U4)({
                            selected: n
                        })
                    }), [null === n || void 0 === n ? void 0 : n.code])
                }
        },
        54973: function(n, t, e) {
            e.d(t, {
                _: function() {
                    return p
                }
            });
            var i = e(44229),
                r = e(92712),
                o = e(32735),
                a = e(25918),
                c = e(67931),
                u = e(87188),
                s = e.n(u),
                d = e(37315),
                l = "shipping:select",
                f = function(n, t) {
                    window.nubeSDK.send("checkout", n, (function(n) {
                        return n
                    }), t)
                },
                p = function(n) {
                    var t = (0, a.I0)(),
                        e = (0, a.v9)(c.J7);
                    (0, o.useEffect)((function() {
                        if (window.nubeSDK) {
                            var o = function() {
                                var o = (0, i.Z)((function(i, o, a) {
                                    var c, u, p, v;
                                    return (0, r.__generator)(this, (function(r) {
                                        switch (r.label) {
                                            case 0:
                                                return r.trys.push([0, 2, , 3]), u = null === i || void 0 === i || null === (c = i.shipping) || void 0 === c ? void 0 : c.selected, s().info("nube-sdk-shipping", {
                                                    step: n,
                                                    appId: a,
                                                    event: l,
                                                    code: u
                                                }), (p = e.find((function(n) {
                                                    return n.code === u
                                                }))) ? [4, t((0, d.Lt)(p.id))] : (s().error("[".concat(l, "] Option not found"), {
                                                    selectedShippingId: u
                                                }), f("".concat(l, ":fail"), a), [2]);
                                            case 1:
                                                return r.sent(), f("".concat(l, ":success"), a), [3, 3];
                                            case 2:
                                                return v = r.sent(), s().error("[".concat(l, "] Error processing shipping selection"), {
                                                    error: {
                                                        message: v.message,
                                                        stack: v.stack
                                                    }
                                                }), f("".concat(l, ":fail"), a), [3, 3];
                                            case 3:
                                                return [2]
                                        }
                                    }))
                                }));
                                return function(n, t, e) {
                                    return o.apply(this, arguments)
                                }
                            }();
                            return window.nubeSDK.on(l, o),
                                function() {
                                    window.nubeSDK.off(l, o)
                                }
                        }
                    }), [t, e, n])
                }
        },
        32979: function(n, t, e) {
            e.d(t, {
                x: function() {
                    return f
                }
            });
            var i = e(23745),
                r = e(1670),
                o = e(32735),
                a = e(25918),
                c = e(85845),
                u = e(66582),
                s = e(81481),
                d = e(24740),
                l = function(n, t, e) {
                    return Object.entries(e).reduce((function(e, i) {
                        var o = (0, r.Z)(i, 2),
                            a = o[0],
                            c = o[1];
                        return n[a] !== t[c] && (e[c] = n[a]), e
                    }), {})
                },
                f = function() {
                    var n = (0, a.I0)(),
                        t = (0, a.v9)(s.yB),
                        e = (0, u.N)((function() {
                            return n((function(n, t) {
                                var e, r;
                                if (null === window || void 0 === window ? void 0 : window.nubeSDK) {
                                    var o, a = t(),
                                        u = (0, s.yB)(a),
                                        f = (0, d.Rq)(a),
                                        p = null === (r = null === (e = window.nubeSDK) || void 0 === e ? void 0 : e.getState()) || void 0 === r ? void 0 : r.customer,
                                        v = l(u, p.contact, {
                                            contact_name: "name",
                                            contact_phone: "phone",
                                            contact_email: "email"
                                        }),
                                        h = l(u, p.shipping_address, {
                                            shipping_first_name: "first_name",
                                            shipping_last_name: "last_name",
                                            shipping_phone: "phone",
                                            shipping_zipcode: "zipcode",
                                            shipping_number: "number"
                                        }),
                                        g = l(u, p.billing_address, (o = {}, (0, i.Z)(o, "".concat(f ? "shipping" : "billing", "_first_name"), "first_name"), (0, i.Z)(o, "".concat(f ? "shipping" : "billing", "_last_name"), "last_name"), (0, i.Z)(o, "".concat(f ? "shipping" : "billing", "_phone"), "phone"), (0, i.Z)(o, "".concat(f ? "shipping" : "billing", "_zipcode"), "zipcode"), (0, i.Z)(o, "".concat(f ? "shipping" : "billing", "_number"), "number"), (0, i.Z)(o, "billing_business_name", "business_name"), (0, i.Z)(o, "billing_id_number", "id_number"), (0, i.Z)(o, "billing_state_registration", "state_registration"), (0, i.Z)(o, "billing_fiscal_regime", "fiscal_regime"), (0, i.Z)(o, "billing_invoice_use", "invoice_use"), (0, i.Z)(o, "billing_business_activity", "business_activity"), (0, i.Z)(o, "billing_document_type", "document_type"), (0, i.Z)(o, "billing_trade_name", "trade_name"), o));
                                    (0, c.bz)({
                                        contact: v,
                                        shipping_address: h,
                                        billing_address: g
                                    })
                                }
                            }))
                        }), 500);
                    (0, o.useEffect)((function() {
                        t && e()
                    }), [t, e])
                }
        },
        1623: function(n, t) {
            t.Z = {
                NEXT_RENDER_TO_PAYMENT_LOAD: "next-render-to-payment-load",
                NEXT_RENDER_TO_INITIAL_PAYMENT_OPTION_LOADED: "next-render-to-initial-payment-option-loaded",
                NEXT_RENDER_TO_ALL_PAYMENT_OPTIONS_LOADED: "next-render-to-all-payment-options-loaded",
                NEXT_RENDER_TO_SHIPPING_OPTION_LOADED: "next-render-to-shipping-option-loaded",
                START_RENDER_TO_ADDRESS_CONTACT_FORM_LOADED: "start-render-to-address-contact-form-loaded"
            }
        }
    }
]);