"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [685], {
        65974: function(t, e, n) {
            function a() {
                return a = Object.assign || function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var n = arguments[e];
                        for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a])
                    }
                    return t
                }, a.apply(this, arguments)
            }
            n.d(e, {
                Z: function() {
                    return m
                }
            });
            var r = n(97939),
                s = n(70111),
                c = n(74512),
                i = n(32735),
                o = n(25918),
                l = n(53514),
                u = n(9892),
                d = n(71967),
                f = n(45246),
                m = function(t) {
                    var e = function() {
                            return a.apply(this, arguments)
                        }({}, t),
                        n = (0, o.v9)(u._f),
                        m = (0, i.useState)(!0),
                        p = m[0],
                        h = m[1],
                        v = {};
                    v = p ? (0, s.Z)((0, r.Z)({}, v), {
                        iconPath: (0, l.G)("img/eye.svg"),
                        label: (0, d.f)("success.password.show_password", n)
                    }) : (0, s.Z)((0, r.Z)({}, v), {
                        iconPath: (0, l.G)("img/close-eye.svg"),
                        label: (0, d.f)("success.password.hide_password", n)
                    });
                    var b = (0, c.jsx)("div", {
                        role: "button",
                        className: "icon-inside-input align-right-password action-password",
                        tabIndex: 0,
                        onClick: function() {
                            h(!p)
                        },
                        children: (0, c.jsx)("img", {
                            src: v.iconPath,
                            alt: v.label,
                            title: v.label
                        })
                    });
                    return (0, c.jsx)(f.Z, (0, r.Z)({
                        type: p ? "password" : "text",
                        iconInsideInput: b
                    }, e))
                }
        },
        40685: function(t, e, n) {
            n.r(e), n.d(e, {
                default: function() {
                    return et
                }
            });
            var a = n(74512),
                r = n(32735),
                s = n(60216),
                c = n.n(s),
                i = n(44229),
                o = n(92712),
                l = n(25918),
                u = n(85860),
                d = n(26135),
                f = n(85845),
                m = n(87188),
                p = n.n(m),
                h = n(71967),
                v = n(45246),
                b = n(46902),
                g = n(25272),
                _ = n(81481),
                x = n(28869),
                j = n(9892),
                w = n(78652),
                k = n(78859),
                y = n(24740),
                C = n(97939),
                Z = n(70111),
                N = n(99526),
                E = n(57538),
                S = function(t) {
                    return function() {
                        var e = (0, i.Z)((function(e) {
                            return (0, o.__generator)(this, (function(n) {
                                switch (n.label) {
                                    case 0:
                                        return [4, e((0, N.updateOrderContact)(t))];
                                    case 1:
                                        return n.sent(), [4, e((0, g.w4)({
                                            contact_accepts_marketing: t.accepts_marketing
                                        }))];
                                    case 2:
                                        return n.sent(), [2]
                                }
                            }))
                        }));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                },
                I = function(t) {
                    return function() {
                        var e = (0, i.Z)((function(e) {
                            return (0, o.__generator)(this, (function(n) {
                                switch (n.label) {
                                    case 0:
                                        return t.accepts_marketing = !t.accepts_marketing, window.LS.cart = (0, Z.Z)((0, C.Z)({}, window.LS.cart), {
                                            contact: (0, Z.Z)((0, C.Z)({}, window.LS.cart.contact), {
                                                accepts_marketing: t.accepts_marketing
                                            })
                                        }), [4, e(S(t))];
                                    case 1:
                                        return n.sent(), [2]
                                }
                            }))
                        }));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                },
                M = function(t, e, n, a) {
                    return function() {
                        var a = (0, i.Z)((function(a) {
                            var r;
                            return (0, o.__generator)(this, (function(s) {
                                switch (s.label) {
                                    case 0:
                                        return t ? [3, 1] : (e.setFieldError("contact.code_confirmation", (0, b.notEmpty)()), e.setFieldTouched("contact.code_confirmation", !0, !1), [3, 3]);
                                    case 1:
                                        return [4, a((c = n, l = t, function() {
                                            var t = (0, i.Z)((function(t, e) {
                                                var n, a, r, s, i, u, d, f;
                                                return (0, o.__generator)(this, (function(o) {
                                                    switch (o.label) {
                                                        case 0:
                                                            return n = e(), a = (0, w.Eq)(n), r = (0, j.gj)(n), s = (0, j.ij)(n), i = (0, w.Xd)(n), [4, E.Z.confirmationCode({
                                                                email: c,
                                                                token: l,
                                                                storeId: a
                                                            })];
                                                        case 1:
                                                            return !0 !== (null === (u = o.sent()) || void 0 === u ? void 0 : u.codeSuccess) ? [3, 5] : [4, E.Z.authLogin({
                                                                email: c,
                                                                baseUrl: i,
                                                                token: l,
                                                                cartId: r,
                                                                storeId: a
                                                            })];
                                                        case 2:
                                                            return !0 !== (d = o.sent()).authSuccess ? [3, 4] : (t((0, N.updateCartWithCompletedOrder)(d.data)), [4, t((0, N.fetchOrder)(r, s))]);
                                                        case 3:
                                                            return o.sent(), f = (0, j.Ee)(n), t(I(f)), t((0, x.kk)(!0)), t(I(d.data.contact)), p().info("[SmartSignIn] Customer without password clicked to sign in"), [2, !0];
                                                        case 4:
                                                            return [2, d];
                                                        case 5:
                                                            return [2, u]
                                                    }
                                                }))
                                            }));
                                            return function(e, n) {
                                                return t.apply(this, arguments)
                                            }
                                        }()))];
                                    case 2:
                                        if ((r = s.sent()) && r.labelError) return p().info("[SmartSignIn] Customer without password failed attempt to sign in - ".concat(r.labelError)), [2, r];
                                        s.label = 3;
                                    case 3:
                                        return [2, !1]
                                }
                                var c, l
                            }))
                        }));
                        return function(t) {
                            return a.apply(this, arguments)
                        }
                    }()
                },
                O = function(t, e) {
                    return function() {
                        var n = (0, i.Z)((function(n) {
                            var a;
                            return (0, o.__generator)(this, (function(r) {
                                switch (r.label) {
                                    case 0:
                                        return (0, b.notEmpty)(e) ? [3, 2] : (p().info("[SmartSignIn] Customer with password clicked to sign in"), [4, n((s = t, c = e, function() {
                                            var t = (0, i.Z)((function(t, e) {
                                                var n, a, r, i, l, u;
                                                return (0, o.__generator)(this, (function(o) {
                                                    switch (o.label) {
                                                        case 0:
                                                            return n = e(), a = (0, j.gj)(n), r = (0, w.Eq)(n), i = (0, w.Xd)(n), [4, E.Z.authLogin({
                                                                email: s,
                                                                baseUrl: i,
                                                                password: c,
                                                                cartId: a,
                                                                storeId: r
                                                            })];
                                                        case 1:
                                                            return (l = o.sent()).authSuccess ? [4, t((0, N.updateCartWithCompletedOrder)(l.data))] : [3, 3];
                                                        case 2:
                                                            return o.sent(), u = (0, j.Ee)(n), t(I(u)), t((0, x.kk)(!0)), [2, l];
                                                        case 3:
                                                            return [2, l]
                                                    }
                                                }))
                                            }));
                                            return function(e, n) {
                                                return t.apply(this, arguments)
                                            }
                                        }()))]);
                                    case 1:
                                        return (a = r.sent()).labelError ? (p().info("[SmartSignIn] Customer with password error attempt to sign in [".concat(a.labelError, "]")), [2, a]) : [2, a];
                                    case 2:
                                        return [2, {
                                            authSuccess: !1,
                                            labelError: "customer.password_invalid"
                                        }]
                                }
                                var s, c
                            }))
                        }));
                        return function(t) {
                            return n.apply(this, arguments)
                        }
                    }()
                },
                L = n(22215),
                R = function(t) {
                    var e = t.visible,
                        n = void 0 !== e && e,
                        r = t.onClick;
                    return n ? (0, a.jsx)(L.Z, {
                        "data-testid": "btnChangeEmail",
                        className: "form-control-help",
                        btnStyle: "link",
                        onClick: r,
                        children: (0, a.jsx)(h.v, {
                            label: "general.change"
                        })
                    }) : null
                };
            R.propTypes = {
                visible: c().bool,
                onClick: c().func.isRequired
            };
            var T = R,
                P = (0, n(64260).K)("email", "contact"),
                U = n(77708),
                F = n(42427),
                z = n(70817),
                D = n(37542),
                A = n(93742),
                B = n(91654),
                X = function(t) {
                    var e = t.formik,
                        n = t.emailDataLabel,
                        s = t.closeModal,
                        c = (0, r.useState)(!1),
                        d = c[0],
                        f = c[1],
                        m = (0, r.useState)(!1),
                        p = m[0],
                        j = m[1],
                        w = (0, r.useState)(!1),
                        k = w[0],
                        C = w[1],
                        Z = (0, l.v9)(_.Lt),
                        N = (0, l.v9)(_.zU),
                        E = ((0, l.v9)(_.Xu), (0, l.v9)(y.X9)),
                        S = (0, l.v9)(y.DH),
                        I = (0, l.I0)(),
                        O = function() {
                            var t = (0, i.Z)((function() {
                                var t;
                                return (0, o.__generator)(this, (function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return f(!1), j(!0), [4, I(M(Z, e, N))];
                                        case 1:
                                            return t = n.sent(), f(t), j(!1), [2]
                                    }
                                }))
                            }));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }(),
                        R = function() {
                            var t = (0, i.Z)((function() {
                                var t;
                                return (0, o.__generator)(this, (function(e) {
                                    switch (e.label) {
                                        case 0:
                                            return [4, I((0, x.gO)())];
                                        case 1:
                                            return t = e.sent(), f(t), 30, t || function(t) {
                                                var e = t,
                                                    n = setInterval((function() {
                                                        e <= 0 && clearInterval(n), C(e), e -= 1
                                                    }), 1e3)
                                            }(30), [2]
                                    }
                                }))
                            }));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }(),
                        T = function() {
                            var t = (0, i.Z)((function() {
                                return (0, o.__generator)(this, (function(t) {
                                    return I((0, x.VR)(!0)), [2]
                                }))
                            }));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                    return (0, r.useEffect)((function() {
                        E || R()
                    }), []), (0, a.jsxs)("div", {
                        className: "content-modal-buy-fast",
                        children: [(0, a.jsx)("div", {
                            className: "box-resent-code row",
                            children: (0, a.jsx)("div", {
                                className: "col-12 text-small m-top-none",
                                children: (0, a.jsx)(h.v, {
                                    label: "customer.copy_and_past",
                                    data: {
                                        email: n
                                    }
                                })
                            })
                        }), (0, a.jsxs)("div", {
                            className: "row",
                            children: [(0, a.jsx)("div", {
                                className: "col-12 col-sm-8",
                                children: (0, a.jsx)(u.Rt, {
                                    name: "contact.code_confirmation",
                                    id: "contact.code_confirmation",
                                    type: "text",
                                    className: "input-lg",
                                    component: v.Z,
                                    validate: b.notEmpty,
                                    onChange: function(t) {
                                        return I((0, g.w4)({
                                            contact_code_confirmation: t.target.value
                                        }))
                                    },
                                    label: (0, a.jsx)(h.v, {
                                        label: "customer.code_confirmation"
                                    })
                                })
                            }), (0, a.jsxs)(L.Z, {
                                className: "col-12 col-sm-4 text-small m-top-none btn-resend-code",
                                disabled: k,
                                type: "link",
                                btnStyle: "link",
                                onClick: function() {
                                    C(!0), R()
                                },
                                children: [(0, a.jsx)(A.JO, {
                                    icon: "refresh",
                                    className: "icon-btn-resend-code",
                                    size: "20"
                                }), (0, a.jsx)("div", {
                                    className: "text-btn-resend-code",
                                    children: (0, a.jsx)(h.v, {
                                        label: "customer.resend_code"
                                    })
                                })]
                            })]
                        }), (0, a.jsx)(B.b, {
                            show: Boolean(d),
                            type: "danger",
                            className: "m-top full-width",
                            label: d && d.labelError
                        }), (0, a.jsxs)("div", {
                            className: "footer-modal-smart-sign-in-v3",
                            children: [(0, a.jsx)(L.Z, {
                                "data-testid": "btnStartSessionLogIn",
                                className: "pull-right text-uppercase m-top-half",
                                onClick: function() {
                                    return O()
                                },
                                loading: p,
                                children: (0, a.jsx)(h.v, {
                                    label: "general.continue"
                                })
                            }), (0, a.jsx)("div", {
                                className: "buy-without-login",
                                children: S ? (0, a.jsx)(L.Z, {
                                    "data-testid": "wantUseMyPassword",
                                    onClick: function() {
                                        return T()
                                    },
                                    btnStyle: "link",
                                    children: (0, a.jsx)(h.v, {
                                        label: "customer.want_use_my_password"
                                    })
                                }) : (0, a.jsx)(L.Z, {
                                    "data-testid": "closeModal",
                                    onClick: function() {
                                        return s()
                                    },
                                    btnStyle: "link",
                                    children: (0, a.jsx)(h.v, {
                                        label: "customer.buy_without_password"
                                    })
                                })
                            })]
                        })]
                    })
                };
            X.propTypes = {
                formik: c().func,
                emailDataLabel: c().string,
                closeModal: c().func
            };
            var q = X,
                J = n(65974),
                K = function(t) {
                    var e = t.closeModal,
                        n = (0, r.useState)(!1),
                        s = n[0],
                        c = n[1],
                        d = (0, r.useState)(!1),
                        f = d[0],
                        m = d[1],
                        p = (0, l.v9)(_.zU),
                        v = (0, l.v9)(_.Xu),
                        x = (0, l.I0)(),
                        j = function() {
                            var t = (0, i.Z)((function() {
                                var t;
                                return (0, o.__generator)(this, (function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return c(!0), [4, x(O(p, v))];
                                        case 1:
                                            return (t = n.sent()).authSuccess ? e() : m(t), c(!1), [2]
                                    }
                                }))
                            }));
                            return function() {
                                return t.apply(this, arguments)
                            }
                        }();
                    return (0, a.jsxs)("div", {
                        className: "content-modal-buy-fast",
                        children: [(0, a.jsx)("div", {
                            className: "box-resent-code row",
                            children: (0, a.jsx)("div", {
                                className: "col-12 text-small m-top-none",
                                children: (0, a.jsx)(h.v, {
                                    label: "customer.you_have_password_v3"
                                })
                            })
                        }), (0, a.jsx)("div", {
                            className: "row",
                            children: (0, a.jsxs)("div", {
                                className: "col-12",
                                children: [(0, a.jsx)(u.Rt, {
                                    name: "contact.password",
                                    id: "contact.password",
                                    className: "input-lg",
                                    component: J.Z,
                                    validate: b.notEmpty,
                                    onChange: function(t) {
                                        return x((0, g.w4)({
                                            contact_password: t.target.value
                                        }))
                                    },
                                    label: (0, a.jsx)(h.v, {
                                        label: "success.password.password"
                                    }),
                                    onKeyPress: function(t) {
                                        "Enter" === t.key && (t.preventDefault(), j())
                                    }
                                }), (0, a.jsx)(B.b, {
                                    show: Boolean(f),
                                    type: "danger",
                                    className: "m-top full-width",
                                    label: f.labelError
                                }), (0, a.jsxs)("div", {
                                    className: "footer-modal-smart-sign-in-v3",
                                    children: [(0, a.jsx)(L.Z, {
                                        "data-testid": "btnLogIn",
                                        className: "pull-right text-uppercase m-top-half",
                                        onClick: function() {
                                            return j()
                                        },
                                        loading: s,
                                        children: (0, a.jsx)(h.v, {
                                            label: "customer.start_session"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "buy-without-login",
                                        children: (0, a.jsx)(L.Z, {
                                            "data-testid": "closeModal",
                                            onClick: function() {
                                                return e()
                                            },
                                            btnStyle: "link",
                                            children: (0, a.jsx)(h.v, {
                                                label: "customer.buy_without_password"
                                            })
                                        })
                                    })]
                                })]
                            })
                        })]
                    })
                };
            K.propTypes = {
                closeModal: c().func
            };
            var G = K,
                H = function(t) {
                    var e = t.formik,
                        n = (0, r.useState)(!1),
                        s = n[0],
                        c = n[1],
                        i = (0, l.v9)(y.HT),
                        o = (0, l.v9)(_.zU),
                        u = (0, l.I0)(),
                        d = function() {
                            u((0, x.VR)(!1)), c(!s)
                        };
                    return (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsxs)("div", {
                            className: "m-bottom-half panel-buy-fast",
                            onClick: function() {
                                c(!0)
                            },
                            role: "button",
                            tabIndex: "0",
                            "data-testid": "panel-buy-fast",
                            children: [(0, a.jsxs)("div", {
                                className: "title-container-buy-fast",
                                children: [(0, a.jsx)(A.JO, {
                                    icon: "fast"
                                }), " ", (0, a.jsx)(h.v, {
                                    label: "customer.buy_more_fast_title"
                                })]
                            }), (0, a.jsxs)("div", {
                                className: "content-container-buy-fast",
                                children: [(0, a.jsx)("div", {
                                    children: (0, a.jsx)("div", {
                                        children: (0, a.jsx)(h.v, {
                                            label: "customer.info_last_sale_title"
                                        })
                                    })
                                }), (0, a.jsx)(A.JO, {
                                    icon: "arrowRight"
                                })]
                            })]
                        }), s && (0, a.jsx)(A.u_, {
                            type: "center",
                            animation: "fade",
                            close: d,
                            title: (0, a.jsxs)("span", {
                                className: "title-with-icon",
                                children: [(0, a.jsx)(A.JO, {
                                    icon: "fast"
                                }), " ", (0, a.jsx)(h.v, {
                                    label: "customer.buy_more_fast_title"
                                })]
                            }),
                            content: i ? (0, a.jsx)(G, {
                                closeModal: d
                            }) : (0, a.jsx)(q, {
                                emailDataLabel: o,
                                formik: e,
                                closeModal: d
                            })
                        })]
                    })
                };
            H.propTypes = {
                formik: c().func
            };
            var V = H,
                W = n(63747);

            function $(t) {
                return (0, W.email)(t) ? null : "email"
            }

            function Q(t) {
                var e = t.formik,
                    n = (0, l.v9)(k.y2),
                    s = (0, l.v9)((function(t) {
                        return (0, w.vP)(t, {
                            tag: "online-lgpd-abandoned-carts"
                        })
                    })),
                    c = (0, l.v9)((function(t) {
                        return (0, w.vP)(t, {
                            tag: "checkout-logged-email-disable"
                        })
                    })),
                    m = (0, l.v9)((function(t) {
                        return (0, w.vP)(t, {
                            tag: U.k.CAPTURE_EMAIL_ERROR
                        })
                    })),
                    C = (0, l.v9)(_.zU),
                    Z = (0, l.v9)(y.$l),
                    N = (0, l.v9)(y.Cn),
                    E = (0, l.v9)(j.Ee),
                    M = (0, l.v9)(_.yB),
                    O = (0, l.v9)(k.k3),
                    L = (0, l.v9)(j.rl),
                    R = (0, l.v9)(k.wp),
                    A = Boolean(L),
                    B = (0, l.I0)(),
                    X = (0, F.k)().fireTrackingEvent;
                (0, r.useEffect)((function() {
                    s && (E.accepts_marketing ? B((0, g.w4)({
                        contact_accepts_marketing: E.accepts_marketing
                    })) : (E.accepts_marketing = !1, B(S(E))))
                }), []);
                var q = function() {
                    var t = (0, i.Z)((function() {
                        return (0, o.__generator)(this, (function(t) {
                            switch (t.label) {
                                case 0:
                                    return (0, b.email)(C) ? R ? [3, 2] : [4, B((0, x.Ig)(C))] : (e.setFieldError("contact.email", "email"), e.setFieldTouched("contact.email", !0, !1), [2]);
                                case 1:
                                    t.sent(), t.label = 2;
                                case 2:
                                    return [2]
                            }
                        }))
                    }));
                    return function() {
                        return t.apply(this, arguments)
                    }
                }();
                P(e, m);
                return (0, a.jsxs)("div", {
                    className: "panel panel-with-header m-bottom-half",
                    id: "contact-info",
                    children: [(0, a.jsx)(D.g.Slot, {
                        id: "before_contact_form"
                    }), (0, a.jsxs)("div", {
                        id: "content-email",
                        children: [(0, a.jsx)("h3", {
                            className: "panel-header panel-header-sticky",
                            children: (0, a.jsx)(h.v, {
                                label: "contact_info"
                            })
                        }), (0, a.jsx)(u.gN, {
                            name: "contact.email",
                            id: "contact.email",
                            type: "email",
                            validate: $,
                            component: v.Z,
                            label: (0, a.jsx)(h.v, {
                                label: "step1_email"
                            }),
                            isLoading: O,
                            onChange: function(t) {
                                return B((0, g.w4)({
                                    contact_email: t.target.value
                                }))
                            },
                            "data-testid": "email",
                            autoComplete: "shipping email",
                            autoCapitalize: "on",
                            button: (0, a.jsx)(T, {
                                onClick: function() {
                                    (0, f.Uh)(B), (0, f.c3)("CLICK_ON_CHANGE_CUSTOMER")
                                },
                                visible: n || N && null !== Z
                            }),
                            disabled: n || N && null !== Z || A && c,
                            onKeyPress: function(t) {
                                "Enter" === t.key && (t.preventDefault(), q().catch((function() {
                                    return p().info("Error while get email customer")
                                })))
                            },
                            onBlur: function(t) {
                                var e;
                                q().catch((function() {
                                    return p().info("Error while get email customer")
                                })), e = t.target.value, (0, b.email)(e) && X(z.M.ContactForm.FilledEmail, {
                                    email: e
                                })
                            }
                        }), s && (0, a.jsx)(d.Z, {
                            htmlFor: "checkbox",
                            id: "acceptedMarketing",
                            name: "acceptedMarketing",
                            checked: M.contact_accepts_marketing,
                            onChange: function() {
                                return B(I(E))
                            },
                            children: (0, a.jsx)(h.v, {
                                label: "customer.accepts_marketing"
                            })
                        }), (0, a.jsx)(D.g.Slot, {
                            id: "after_contact_form"
                        }), (0, a.jsx)("div", {
                            id: "buyMoreFaster",
                            children: N && null !== Z && (0, a.jsx)(V, {
                                formik: e
                            })
                        })]
                    })]
                })
            }
            Q.propTypes = {
                formik: c().object.isRequired
            };
            var Y = Q,
                tt = function(t) {
                    var e = t.formik;
                    return (0, a.jsx)(Y, {
                        formik: e
                    })
                };
            tt.propTypes = {
                formik: c().func
            };
            var et = tt
        },
        63747: function(t) {
            t.exports = {
                email: function(t) {
                    if (!t) return !1;
                    return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@[^-.]((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(t)
                }
            }
        }
    }
]);