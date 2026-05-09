(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) n(r);
  new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && n(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(r) {
    const i = {};
    return (
      r.integrity && (i.integrity = r.integrity),
      r.referrerPolicy && (i.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : r.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function n(r) {
    if (r.ep) return;
    r.ep = !0;
    const i = s(r);
    fetch(r.href, i);
  }
})();
function Gs(e) {
  const t = Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const Y = {},
  ht = [],
  je = () => {},
  lr = () => !1,
  ls = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  cs = (e) => e.startsWith("onUpdate:"),
  re = Object.assign,
  Js = (e, t) => {
    const s = e.indexOf(t);
    s > -1 && e.splice(s, 1);
  },
  Ti = Object.prototype.hasOwnProperty,
  B = (e, t) => Ti.call(e, t),
  L = Array.isArray,
  pt = (e) => Bt(e) === "[object Map]",
  cr = (e) => Bt(e) === "[object Set]",
  bn = (e) => Bt(e) === "[object Date]",
  F = (e) => typeof e == "function",
  ee = (e) => typeof e == "string",
  $e = (e) => typeof e == "symbol",
  V = (e) => e !== null && typeof e == "object",
  fr = (e) => (V(e) || F(e)) && F(e.then) && F(e.catch),
  ar = Object.prototype.toString,
  Bt = (e) => ar.call(e),
  Ci = (e) => Bt(e).slice(8, -1),
  ur = (e) => Bt(e) === "[object Object]",
  Ys = (e) =>
    ee(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  Et = Gs(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
  ),
  fs = (e) => {
    const t = Object.create(null);
    return (s) => t[s] || (t[s] = e(s));
  },
  wi = /-\w/g,
  Te = fs((e) => e.replace(wi, (t) => t.slice(1).toUpperCase())),
  Ei = /\B([A-Z])/g,
  at = fs((e) => e.replace(Ei, "-$1").toLowerCase()),
  dr = fs((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  ys = fs((e) => (e ? `on${dr(e)}` : "")),
  De = (e, t) => !Object.is(e, t),
  vs = (e, ...t) => {
    for (let s = 0; s < e.length; s++) e[s](...t);
  },
  hr = (e, t, s, n = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: n,
      value: s,
    });
  },
  Ai = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  },
  Mi = (e) => {
    const t = ee(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t;
  };
let yn;
const as = () =>
  yn ||
  (yn =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
      ? self
      : typeof window < "u"
      ? window
      : typeof global < "u"
      ? global
      : {});
function Zs(e) {
  if (L(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s],
        r = ee(n) ? Ii(n) : Zs(n);
      if (r) for (const i in r) t[i] = r[i];
    }
    return t;
  } else if (ee(e) || V(e)) return e;
}
const Oi = /;(?![^(]*\))/g,
  Pi = /:([^]+)/,
  Li = /\/\*[^]*?\*\//g;
function Ii(e) {
  const t = {};
  return (
    e
      .replace(Li, "")
      .split(Oi)
      .forEach((s) => {
        if (s) {
          const n = s.split(Pi);
          n.length > 1 && (t[n[0].trim()] = n[1].trim());
        }
      }),
    t
  );
}
function us(e) {
  let t = "";
  if (ee(e)) t = e;
  else if (L(e))
    for (let s = 0; s < e.length; s++) {
      const n = us(e[s]);
      n && (t += n + " ");
    }
  else if (V(e)) for (const s in e) e[s] && (t += s + " ");
  return t.trim();
}
const Fi =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  Ri = Gs(Fi);
function pr(e) {
  return !!e || e === "";
}
function Ni(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++) s = zs(e[n], t[n]);
  return s;
}
function zs(e, t) {
  if (e === t) return !0;
  let s = bn(e),
    n = bn(t);
  if (s || n) return s && n ? e.getTime() === t.getTime() : !1;
  if (((s = $e(e)), (n = $e(t)), s || n)) return e === t;
  if (((s = L(e)), (n = L(t)), s || n)) return s && n ? Ni(e, t) : !1;
  if (((s = V(e)), (n = V(t)), s || n)) {
    if (!s || !n) return !1;
    const r = Object.keys(e).length,
      i = Object.keys(t).length;
    if (r !== i) return !1;
    for (const o in e) {
      const l = e.hasOwnProperty(o),
        f = t.hasOwnProperty(o);
      if ((l && !f) || (!l && f) || !zs(e[o], t[o])) return !1;
    }
  }
  return String(e) === String(t);
}
const gr = (e) => !!(e && e.__v_isRef === !0),
  Rs = (e) =>
    ee(e)
      ? e
      : e == null
      ? ""
      : L(e) || (V(e) && (e.toString === ar || !F(e.toString)))
      ? gr(e)
        ? Rs(e.value)
        : JSON.stringify(e, mr, 2)
      : String(e),
  mr = (e, t) =>
    gr(t)
      ? mr(e, t.value)
      : pt(t)
      ? {
          [`Map(${t.size})`]: [...t.entries()].reduce(
            (s, [n, r], i) => ((s[xs(n, i) + " =>"] = r), s),
            {}
          ),
        }
      : cr(t)
      ? { [`Set(${t.size})`]: [...t.values()].map((s) => xs(s)) }
      : $e(t)
      ? xs(t)
      : V(t) && !L(t) && !ur(t)
      ? String(t)
      : t,
  xs = (e, t = "") => {
    var s;
    return $e(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e;
  };
let oe;
class Di {
  constructor(t = !1) {
    (this.detached = t),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this._warnOnRun = !0),
      (this.__v_skip = !0),
      !t &&
        oe &&
        (oe.active
          ? ((this.parent = oe),
            (this.index = (oe.scopes || (oe.scopes = [])).push(this) - 1))
          : ((this._active = !1), (this._warnOnRun = !1)));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++) this.scopes[t].pause();
      for (t = 0, s = this.effects.length; t < s; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++) this.scopes[t].resume();
      for (t = 0, s = this.effects.length; t < s; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = oe;
      try {
        return (oe = this), t();
      } finally {
        oe = s;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = oe), (oe = this));
  }
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (oe === this) oe = this.prevScope;
      else {
        let t = oe;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++) this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (((this.cleanups.length = 0), this.scopes)) {
        for (s = 0, n = this.scopes.length; s < n; s++) this.scopes[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r &&
          r !== this &&
          ((this.parent.scopes[this.index] = r), (r.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function Hi() {
  return oe;
}
let J;
const Ss = new WeakSet();
class _r {
  constructor(t) {
    (this.fn = t),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      oe && (oe.active ? oe.effects.push(this) : (this.flags &= -2));
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 &&
      ((this.flags &= -65), Ss.has(this) && (Ss.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || yr(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    (this.flags |= 2), vn(this), vr(this);
    const t = J,
      s = Ce;
    (J = this), (Ce = !0);
    try {
      return this.fn();
    } finally {
      xr(this), (J = t), (Ce = s), (this.flags &= -3);
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) en(t);
      (this.deps = this.depsTail = void 0),
        vn(this),
        this.onStop && this.onStop(),
        (this.flags &= -2);
    }
  }
  trigger() {
    this.flags & 64
      ? Ss.add(this)
      : this.scheduler
      ? this.scheduler()
      : this.runIfDirty();
  }
  runIfDirty() {
    Ns(this) && this.run();
  }
  get dirty() {
    return Ns(this);
  }
}
let br = 0,
  At,
  Mt;
function yr(e, t = !1) {
  if (((e.flags |= 8), t)) {
    (e.next = Mt), (Mt = e);
    return;
  }
  (e.next = At), (At = e);
}
function Qs() {
  br++;
}
function Xs() {
  if (--br > 0) return;
  if (Mt) {
    let t = Mt;
    for (Mt = void 0; t; ) {
      const s = t.next;
      (t.next = void 0), (t.flags &= -9), (t = s);
    }
  }
  let e;
  for (; At; ) {
    let t = At;
    for (At = void 0; t; ) {
      const s = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function vr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    (t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t);
}
function xr(e) {
  let t,
    s = e.depsTail,
    n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), en(n), ji(n)) : (t = n),
      (n.dep.activeLink = n.prevActiveLink),
      (n.prevActiveLink = void 0),
      (n = r);
  }
  (e.deps = t), (e.depsTail = s);
}
function Ns(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Sr(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Sr(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === Ft) ||
    ((e.globalVersion = Ft),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !Ns(e)))
  )
    return;
  e.flags |= 2;
  const t = e.dep,
    s = J,
    n = Ce;
  (J = e), (Ce = !0);
  try {
    vr(e);
    const r = e.fn(e._value);
    (t.version === 0 || De(r, e._value)) &&
      ((e.flags |= 128), (e._value = r), t.version++);
  } catch (r) {
    throw (t.version++, r);
  } finally {
    (J = s), (Ce = n), xr(e), (e.flags &= -3);
  }
}
function en(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (
    (n && ((n.nextSub = r), (e.prevSub = void 0)),
    r && ((r.prevSub = n), (e.nextSub = void 0)),
    s.subs === e && ((s.subs = n), !n && s.computed))
  ) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep) en(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ji(e) {
  const { prevDep: t, nextDep: s } = e;
  t && ((t.nextDep = s), (e.prevDep = void 0)),
    s && ((s.prevDep = t), (e.nextDep = void 0));
}
let Ce = !0;
const Tr = [];
function qe() {
  Tr.push(Ce), (Ce = !1);
}
function Ge() {
  const e = Tr.pop();
  Ce = e === void 0 ? !0 : e;
}
function vn(e) {
  const { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    const s = J;
    J = void 0;
    try {
      t();
    } finally {
      J = s;
    }
  }
}
let Ft = 0;
class $i {
  constructor(t, s) {
    (this.sub = t),
      (this.dep = s),
      (this.version = s.version),
      (this.nextDep =
        this.prevDep =
        this.nextSub =
        this.prevSub =
        this.prevActiveLink =
          void 0);
  }
}
class tn {
  constructor(t) {
    (this.computed = t),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0);
  }
  track(t) {
    if (!J || !Ce || J === this.computed) return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== J)
      (s = this.activeLink = new $i(J, this)),
        J.deps
          ? ((s.prevDep = J.depsTail),
            (J.depsTail.nextDep = s),
            (J.depsTail = s))
          : (J.deps = J.depsTail = s),
        Cr(s);
    else if (s.version === -1 && ((s.version = this.version), s.nextDep)) {
      const n = s.nextDep;
      (n.prevDep = s.prevDep),
        s.prevDep && (s.prevDep.nextDep = n),
        (s.prevDep = J.depsTail),
        (s.nextDep = void 0),
        (J.depsTail.nextDep = s),
        (J.depsTail = s),
        J.deps === s && (J.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, Ft++, this.notify(t);
  }
  notify(t) {
    Qs();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Xs();
    }
  }
}
function Cr(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep) Cr(n);
    }
    const s = e.dep.subs;
    s !== e && ((e.prevSub = s), s && (s.nextSub = e)), (e.dep.subs = e);
  }
}
const Ds = new WeakMap(),
  ct = Symbol(""),
  Hs = Symbol(""),
  Rt = Symbol("");
function ce(e, t, s) {
  if (Ce && J) {
    let n = Ds.get(e);
    n || Ds.set(e, (n = new Map()));
    let r = n.get(s);
    r || (n.set(s, (r = new tn())), (r.map = n), (r.key = s)), r.track();
  }
}
function ke(e, t, s, n, r, i) {
  const o = Ds.get(e);
  if (!o) {
    Ft++;
    return;
  }
  const l = (f) => {
    f && f.trigger();
  };
  if ((Qs(), t === "clear")) o.forEach(l);
  else {
    const f = L(e),
      d = f && Ys(s);
    if (f && s === "length") {
      const a = Number(n);
      o.forEach((h, v) => {
        (v === "length" || v === Rt || (!$e(v) && v >= a)) && l(h);
      });
    } else
      switch (
        ((s !== void 0 || o.has(void 0)) && l(o.get(s)), d && l(o.get(Rt)), t)
      ) {
        case "add":
          f ? d && l(o.get("length")) : (l(o.get(ct)), pt(e) && l(o.get(Hs)));
          break;
        case "delete":
          f || (l(o.get(ct)), pt(e) && l(o.get(Hs)));
          break;
        case "set":
          pt(e) && l(o.get(ct));
          break;
      }
  }
  Xs();
}
function ut(e) {
  const t = j(e);
  return t === e ? t : (ce(t, "iterate", Rt), Se(e) ? t : t.map(we));
}
function ds(e) {
  return ce((e = j(e)), "iterate", Rt), e;
}
function Re(e, t) {
  return Je(e) ? _t(ft(e) ? we(t) : t) : we(t);
}
const Bi = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ts(this, Symbol.iterator, (e) => Re(this, e));
  },
  concat(...e) {
    return ut(this).concat(...e.map((t) => (L(t) ? ut(t) : t)));
  },
  entries() {
    return Ts(this, "entries", (e) => ((e[1] = Re(this, e[1])), e));
  },
  every(e, t) {
    return Ve(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ve(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => Re(this, n)),
      arguments
    );
  },
  find(e, t) {
    return Ve(this, "find", e, t, (s) => Re(this, s), arguments);
  },
  findIndex(e, t) {
    return Ve(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ve(this, "findLast", e, t, (s) => Re(this, s), arguments);
  },
  findLastIndex(e, t) {
    return Ve(this, "findLastIndex", e, t, void 0, arguments);
  },
  forEach(e, t) {
    return Ve(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Cs(this, "includes", e);
  },
  indexOf(...e) {
    return Cs(this, "indexOf", e);
  },
  join(e) {
    return ut(this).join(e);
  },
  lastIndexOf(...e) {
    return Cs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ve(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return xt(this, "pop");
  },
  push(...e) {
    return xt(this, "push", e);
  },
  reduce(e, ...t) {
    return xn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return xn(this, "reduceRight", e, t);
  },
  shift() {
    return xt(this, "shift");
  },
  some(e, t) {
    return Ve(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return xt(this, "splice", e);
  },
  toReversed() {
    return ut(this).toReversed();
  },
  toSorted(e) {
    return ut(this).toSorted(e);
  },
  toSpliced(...e) {
    return ut(this).toSpliced(...e);
  },
  unshift(...e) {
    return xt(this, "unshift", e);
  },
  values() {
    return Ts(this, "values", (e) => Re(this, e));
  },
};
function Ts(e, t, s) {
  const n = ds(e),
    r = n[t]();
  return (
    n !== e &&
      !Se(e) &&
      ((r._next = r.next),
      (r.next = () => {
        const i = r._next();
        return i.done || (i.value = s(i.value)), i;
      })),
    r
  );
}
const Vi = Array.prototype;
function Ve(e, t, s, n, r, i) {
  const o = ds(e),
    l = o !== e && !Se(e),
    f = o[t];
  if (f !== Vi[t]) {
    const h = f.apply(e, i);
    return l ? we(h) : h;
  }
  let d = s;
  o !== e &&
    (l
      ? (d = function (h, v) {
          return s.call(this, Re(e, h), v, e);
        })
      : s.length > 2 &&
        (d = function (h, v) {
          return s.call(this, h, v, e);
        }));
  const a = f.call(o, d, n);
  return l && r ? r(a) : a;
}
function xn(e, t, s, n) {
  const r = ds(e),
    i = r !== e && !Se(e);
  let o = s,
    l = !1;
  r !== e &&
    (i
      ? ((l = n.length === 0),
        (o = function (d, a, h) {
          return (
            l && ((l = !1), (d = Re(e, d))), s.call(this, d, Re(e, a), h, e)
          );
        }))
      : s.length > 3 &&
        (o = function (d, a, h) {
          return s.call(this, d, a, h, e);
        }));
  const f = r[t](o, ...n);
  return l ? Re(e, f) : f;
}
function Cs(e, t, s) {
  const n = j(e);
  ce(n, "iterate", Rt);
  const r = n[t](...s);
  return (r === -1 || r === !1) && on(s[0])
    ? ((s[0] = j(s[0])), n[t](...s))
    : r;
}
function xt(e, t, s = []) {
  qe(), Qs();
  const n = j(e)[t].apply(e, s);
  return Xs(), Ge(), n;
}
const Ki = Gs("__proto__,__v_isRef,__isVue"),
  wr = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter($e)
  );
function Ui(e) {
  $e(e) || (e = String(e));
  const t = j(this);
  return ce(t, "has", e), t.hasOwnProperty(e);
}
class Er {
  constructor(t = !1, s = !1) {
    (this._isReadonly = t), (this._isShallow = s);
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly,
      i = this._isShallow;
    if (s === "__v_isReactive") return !r;
    if (s === "__v_isReadonly") return r;
    if (s === "__v_isShallow") return i;
    if (s === "__v_raw")
      return n === (r ? (i ? Xi : Pr) : i ? Or : Mr).get(t) ||
        Object.getPrototypeOf(t) === Object.getPrototypeOf(n)
        ? t
        : void 0;
    const o = L(t);
    if (!r) {
      let f;
      if (o && (f = Bi[s])) return f;
      if (s === "hasOwnProperty") return Ui;
    }
    const l = Reflect.get(t, s, fe(t) ? t : n);
    if (($e(s) ? wr.has(s) : Ki(s)) || (r || ce(t, "get", s), i)) return l;
    if (fe(l)) {
      const f = o && Ys(s) ? l : l.value;
      return r && V(f) ? $s(f) : f;
    }
    return V(l) ? (r ? $s(l) : nn(l)) : l;
  }
}
class Ar extends Er {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    const o = L(t) && Ys(s);
    if (!this._isShallow) {
      const d = Je(i);
      if ((!Se(n) && !Je(n) && ((i = j(i)), (n = j(n))), !o && fe(i) && !fe(n)))
        return d || (i.value = n), !0;
    }
    const l = o ? Number(s) < t.length : B(t, s),
      f = Reflect.set(t, s, n, fe(t) ? t : r);
    return (
      t === j(r) && (l ? De(n, i) && ke(t, "set", s, n) : ke(t, "add", s, n)), f
    );
  }
  deleteProperty(t, s) {
    const n = B(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && ke(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!$e(s) || !wr.has(s)) && ce(t, "has", s), n;
  }
  ownKeys(t) {
    return ce(t, "iterate", L(t) ? "length" : ct), Reflect.ownKeys(t);
  }
}
class Wi extends Er {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const ki = new Ar(),
  qi = new Wi(),
  Gi = new Ar(!0);
const js = (e) => e,
  kt = (e) => Reflect.getPrototypeOf(e);
function Ji(e, t, s) {
  return function (...n) {
    const r = this.__v_raw,
      i = j(r),
      o = pt(i),
      l = e === "entries" || (e === Symbol.iterator && o),
      f = e === "keys" && o,
      d = r[e](...n),
      a = s ? js : t ? _t : we;
    return (
      !t && ce(i, "iterate", f ? Hs : ct),
      re(Object.create(d), {
        next() {
          const { value: h, done: v } = d.next();
          return v
            ? { value: h, done: v }
            : { value: l ? [a(h[0]), a(h[1])] : a(h), done: v };
        },
      })
    );
  };
}
function qt(e) {
  return function (...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Yi(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw,
        o = j(i),
        l = j(r);
      e || (De(r, l) && ce(o, "get", r), ce(o, "get", l));
      const { has: f } = kt(o),
        d = t ? js : e ? _t : we;
      if (f.call(o, r)) return d(i.get(r));
      if (f.call(o, l)) return d(i.get(l));
      i !== o && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && ce(j(r), "iterate", ct), r.size;
    },
    has(r) {
      const i = this.__v_raw,
        o = j(i),
        l = j(r);
      return (
        e || (De(r, l) && ce(o, "has", r), ce(o, "has", l)),
        r === l ? i.has(r) : i.has(r) || i.has(l)
      );
    },
    forEach(r, i) {
      const o = this,
        l = o.__v_raw,
        f = j(l),
        d = t ? js : e ? _t : we;
      return (
        !e && ce(f, "iterate", ct),
        l.forEach((a, h) => r.call(i, d(a), d(h), o))
      );
    },
  };
  return (
    re(
      s,
      e
        ? {
            add: qt("add"),
            set: qt("set"),
            delete: qt("delete"),
            clear: qt("clear"),
          }
        : {
            add(r) {
              const i = j(this),
                o = kt(i),
                l = j(r),
                f = !t && !Se(r) && !Je(r) ? l : r;
              return (
                o.has.call(i, f) ||
                  (De(r, f) && o.has.call(i, r)) ||
                  (De(l, f) && o.has.call(i, l)) ||
                  (i.add(f), ke(i, "add", f, f)),
                this
              );
            },
            set(r, i) {
              !t && !Se(i) && !Je(i) && (i = j(i));
              const o = j(this),
                { has: l, get: f } = kt(o);
              let d = l.call(o, r);
              d || ((r = j(r)), (d = l.call(o, r)));
              const a = f.call(o, r);
              return (
                o.set(r, i),
                d ? De(i, a) && ke(o, "set", r, i) : ke(o, "add", r, i),
                this
              );
            },
            delete(r) {
              const i = j(this),
                { has: o, get: l } = kt(i);
              let f = o.call(i, r);
              f || ((r = j(r)), (f = o.call(i, r))), l && l.call(i, r);
              const d = i.delete(r);
              return f && ke(i, "delete", r, void 0), d;
            },
            clear() {
              const r = j(this),
                i = r.size !== 0,
                o = r.clear();
              return i && ke(r, "clear", void 0, void 0), o;
            },
          }
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((r) => {
      s[r] = Ji(r, e, t);
    }),
    s
  );
}
function sn(e, t) {
  const s = Yi(e, t);
  return (n, r, i) =>
    r === "__v_isReactive"
      ? !e
      : r === "__v_isReadonly"
      ? e
      : r === "__v_raw"
      ? n
      : Reflect.get(B(s, r) && r in n ? s : n, r, i);
}
const Zi = { get: sn(!1, !1) },
  zi = { get: sn(!1, !0) },
  Qi = { get: sn(!0, !1) };
const Mr = new WeakMap(),
  Or = new WeakMap(),
  Pr = new WeakMap(),
  Xi = new WeakMap();
function eo(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function to(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : eo(Ci(e));
}
function nn(e) {
  return Je(e) ? e : rn(e, !1, ki, Zi, Mr);
}
function so(e) {
  return rn(e, !1, Gi, zi, Or);
}
function $s(e) {
  return rn(e, !0, qi, Qi, Pr);
}
function rn(e, t, s, n, r) {
  if (!V(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const i = to(e);
  if (i === 0) return e;
  const o = r.get(e);
  if (o) return o;
  const l = new Proxy(e, i === 2 ? n : s);
  return r.set(e, l), l;
}
function ft(e) {
  return Je(e) ? ft(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Je(e) {
  return !!(e && e.__v_isReadonly);
}
function Se(e) {
  return !!(e && e.__v_isShallow);
}
function on(e) {
  return e ? !!e.__v_raw : !1;
}
function j(e) {
  const t = e && e.__v_raw;
  return t ? j(t) : e;
}
function no(e) {
  return (
    !B(e, "__v_skip") && Object.isExtensible(e) && hr(e, "__v_skip", !0), e
  );
}
const we = (e) => (V(e) ? nn(e) : e),
  _t = (e) => (V(e) ? $s(e) : e);
function fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function ro(e) {
  return io(e, !1);
}
function io(e, t) {
  return fe(e) ? e : new oo(e, t);
}
class oo {
  constructor(t, s) {
    (this.dep = new tn()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = s ? t : j(t)),
      (this._value = s ? t : we(t)),
      (this.__v_isShallow = s);
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue,
      n = this.__v_isShallow || Se(t) || Je(t);
    (t = n ? t : j(t)),
      De(t, s) &&
        ((this._rawValue = t),
        (this._value = n ? t : we(t)),
        this.dep.trigger());
  }
}
function lo(e) {
  return fe(e) ? e.value : e;
}
const co = {
  get: (e, t, s) => (t === "__v_raw" ? e : lo(Reflect.get(e, t, s))),
  set: (e, t, s, n) => {
    const r = e[t];
    return fe(r) && !fe(s) ? ((r.value = s), !0) : Reflect.set(e, t, s, n);
  },
};
function Lr(e) {
  return ft(e) ? e : new Proxy(e, co);
}
class fo {
  constructor(t, s, n) {
    (this.fn = t),
      (this.setter = s),
      (this._value = void 0),
      (this.dep = new tn(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = Ft - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !s),
      (this.isSSR = n);
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && J !== this))
      return yr(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Sr(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function ao(e, t, s = !1) {
  let n, r;
  return F(e) ? (n = e) : ((n = e.get), (r = e.set)), new fo(n, r, s);
}
const Gt = {},
  Xt = new WeakMap();
let ot;
function uo(e, t = !1, s = ot) {
  if (s) {
    let n = Xt.get(s);
    n || Xt.set(s, (n = [])), n.push(e);
  }
}
function ho(e, t, s = Y) {
  const {
      immediate: n,
      deep: r,
      once: i,
      scheduler: o,
      augmentJob: l,
      call: f,
    } = s,
    d = (M) => (r ? M : Se(M) || r === !1 || r === 0 ? Qe(M, 1) : Qe(M));
  let a,
    h,
    v,
    C,
    R = !1,
    P = !1;
  if (
    (fe(e)
      ? ((h = () => e.value), (R = Se(e)))
      : ft(e)
      ? ((h = () => d(e)), (R = !0))
      : L(e)
      ? ((P = !0),
        (R = e.some((M) => ft(M) || Se(M))),
        (h = () =>
          e.map((M) => {
            if (fe(M)) return M.value;
            if (ft(M)) return d(M);
            if (F(M)) return f ? f(M, 2) : M();
          })))
      : F(e)
      ? t
        ? (h = f ? () => f(e, 2) : e)
        : (h = () => {
            if (v) {
              qe();
              try {
                v();
              } finally {
                Ge();
              }
            }
            const M = ot;
            ot = a;
            try {
              return f ? f(e, 3, [C]) : e(C);
            } finally {
              ot = M;
            }
          })
      : (h = je),
    t && r)
  ) {
    const M = h,
      W = r === !0 ? 1 / 0 : r;
    h = () => Qe(M(), W);
  }
  const Z = Hi(),
    K = () => {
      a.stop(), Z && Z.active && Js(Z.effects, a);
    };
  if (i && t) {
    const M = t;
    t = (...W) => {
      M(...W), K();
    };
  }
  let D = P ? new Array(e.length).fill(Gt) : Gt;
  const $ = (M) => {
    if (!(!(a.flags & 1) || (!a.dirty && !M)))
      if (t) {
        const W = a.run();
        if (r || R || (P ? W.some((se, ae) => De(se, D[ae])) : De(W, D))) {
          v && v();
          const se = ot;
          ot = a;
          try {
            const ae = [W, D === Gt ? void 0 : P && D[0] === Gt ? [] : D, C];
            (D = W), f ? f(t, 3, ae) : t(...ae);
          } finally {
            ot = se;
          }
        }
      } else a.run();
  };
  return (
    l && l($),
    (a = new _r(h)),
    (a.scheduler = o ? () => o($, !1) : $),
    (C = (M) => uo(M, !1, a)),
    (v = a.onStop =
      () => {
        const M = Xt.get(a);
        if (M) {
          if (f) f(M, 4);
          else for (const W of M) W();
          Xt.delete(a);
        }
      }),
    t ? (n ? $(!0) : (D = a.run())) : o ? o($.bind(null, !0), !0) : a.run(),
    (K.pause = a.pause.bind(a)),
    (K.resume = a.resume.bind(a)),
    (K.stop = K),
    K
  );
}
function Qe(e, t = 1 / 0, s) {
  if (
    t <= 0 ||
    !V(e) ||
    e.__v_skip ||
    ((s = s || new Map()), (s.get(e) || 0) >= t)
  )
    return e;
  if ((s.set(e, t), t--, fe(e))) Qe(e.value, t, s);
  else if (L(e)) for (let n = 0; n < e.length; n++) Qe(e[n], t, s);
  else if (cr(e) || pt(e))
    e.forEach((n) => {
      Qe(n, t, s);
    });
  else if (ur(e)) {
    for (const n in e) Qe(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Qe(e[n], t, s);
  }
  return e;
}
function Vt(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    hs(r, t, s);
  }
}
function Ee(e, t, s, n) {
  if (F(e)) {
    const r = Vt(e, t, s, n);
    return (
      r &&
        fr(r) &&
        r.catch((i) => {
          hs(i, t, s);
        }),
      r
    );
  }
  if (L(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++) r.push(Ee(e[i], t, s, n));
    return r;
  }
}
function hs(e, t, s, n = !0) {
  const r = t ? t.vnode : null,
    { errorHandler: i, throwUnhandledErrorInProduction: o } =
      (t && t.appContext.config) || Y;
  if (t) {
    let l = t.parent;
    const f = t.proxy,
      d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const a = l.ec;
      if (a) {
        for (let h = 0; h < a.length; h++) if (a[h](e, f, d) === !1) return;
      }
      l = l.parent;
    }
    if (i) {
      qe(), Vt(i, null, 10, [e, f, d]), Ge();
      return;
    }
  }
  po(e, s, r, n, o);
}
function po(e, t, s, n = !0, r = !1) {
  if (r) throw e;
  console.error(e);
}
const de = [];
let Ie = -1;
const gt = [];
let ze = null,
  dt = 0;
const Ir = Promise.resolve();
let es = null;
function go(e) {
  const t = es || Ir;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function mo(e) {
  let t = Ie + 1,
    s = de.length;
  for (; t < s; ) {
    const n = (t + s) >>> 1,
      r = de[n],
      i = Nt(r);
    i < e || (i === e && r.flags & 2) ? (t = n + 1) : (s = n);
  }
  return t;
}
function ln(e) {
  if (!(e.flags & 1)) {
    const t = Nt(e),
      s = de[de.length - 1];
    !s || (!(e.flags & 2) && t >= Nt(s)) ? de.push(e) : de.splice(mo(t), 0, e),
      (e.flags |= 1),
      Fr();
  }
}
function Fr() {
  es || (es = Ir.then(Nr));
}
function _o(e) {
  L(e)
    ? gt.push(...e)
    : ze && e.id === -1
    ? ze.splice(dt + 1, 0, e)
    : e.flags & 1 || (gt.push(e), (e.flags |= 1)),
    Fr();
}
function Sn(e, t, s = Ie + 1) {
  for (; s < de.length; s++) {
    const n = de[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid) continue;
      de.splice(s, 1),
        s--,
        n.flags & 4 && (n.flags &= -2),
        n(),
        n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Rr(e) {
  if (gt.length) {
    const t = [...new Set(gt)].sort((s, n) => Nt(s) - Nt(n));
    if (((gt.length = 0), ze)) {
      ze.push(...t);
      return;
    }
    for (ze = t, dt = 0; dt < ze.length; dt++) {
      const s = ze[dt];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), (s.flags &= -2);
    }
    (ze = null), (dt = 0);
  }
}
const Nt = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function Nr(e) {
  try {
    for (Ie = 0; Ie < de.length; Ie++) {
      const t = de[Ie];
      t &&
        !(t.flags & 8) &&
        (t.flags & 4 && (t.flags &= -2),
        Vt(t, t.i, t.i ? 15 : 14),
        t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ie < de.length; Ie++) {
      const t = de[Ie];
      t && (t.flags &= -2);
    }
    (Ie = -1),
      (de.length = 0),
      Rr(),
      (es = null),
      (de.length || gt.length) && Nr();
  }
}
let He = null,
  Dr = null;
function ts(e) {
  const t = He;
  return (He = e), (Dr = (e && e.type.__scopeId) || null), t;
}
function Hr(e, t = He, s) {
  if (!t || e._n) return e;
  const n = (...r) => {
    n._d && rs(-1);
    const i = ts(t);
    let o;
    try {
      o = e(...r);
    } finally {
      ts(i), n._d && rs(1);
    }
    return o;
  };
  return (n._n = !0), (n._c = !0), (n._d = !0), n;
}
function st(e, t, s, n) {
  const r = e.dirs,
    i = t && t.dirs;
  for (let o = 0; o < r.length; o++) {
    const l = r[o];
    i && (l.oldValue = i[o].value);
    let f = l.dir[n];
    f && (qe(), Ee(f, s, 8, [e.el, l, e, t]), Ge());
  }
}
function bo(e, t) {
  if (pe) {
    let s = pe.provides;
    const n = pe.parent && pe.parent.provides;
    n === s && (s = pe.provides = Object.create(n)), (s[e] = t);
  }
}
function Yt(e, t, s = !1) {
  const n = mi();
  if (n || mt) {
    let r = mt
      ? mt._context.provides
      : n
      ? n.parent == null || n.ce
        ? n.vnode.appContext && n.vnode.appContext.provides
        : n.parent.provides
      : void 0;
    if (r && e in r) return r[e];
    if (arguments.length > 1) return s && F(t) ? t.call(n && n.proxy) : t;
  }
}
const yo = Symbol.for("v-scx"),
  vo = () => Yt(yo);
function ws(e, t, s) {
  return jr(e, t, s);
}
function jr(e, t, s = Y) {
  const { immediate: n, deep: r, flush: i, once: o } = s,
    l = re({}, s),
    f = (t && n) || (!t && i !== "post");
  let d;
  if (jt) {
    if (i === "sync") {
      const C = vo();
      d = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!f) {
      const C = () => {};
      return (C.stop = je), (C.resume = je), (C.pause = je), C;
    }
  }
  const a = pe;
  l.call = (C, R, P) => Ee(C, a, R, P);
  let h = !1;
  i === "post"
    ? (l.scheduler = (C) => {
        _e(C, a && a.suspense);
      })
    : i !== "sync" &&
      ((h = !0),
      (l.scheduler = (C, R) => {
        R ? C() : ln(C);
      })),
    (l.augmentJob = (C) => {
      t && (C.flags |= 4),
        h && ((C.flags |= 2), a && ((C.id = a.uid), (C.i = a)));
    });
  const v = ho(e, t, l);
  return jt && (d ? d.push(v) : f && v()), v;
}
function xo(e, t, s) {
  const n = this.proxy,
    r = ee(e) ? (e.includes(".") ? $r(n, e) : () => n[e]) : e.bind(n, n);
  let i;
  F(t) ? (i = t) : ((i = t.handler), (s = t));
  const o = Kt(this),
    l = jr(r, i.bind(n), s);
  return o(), l;
}
function $r(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++) n = n[s[r]];
    return n;
  };
}
const So = Symbol("_vte"),
  Br = (e) => e.__isTeleport,
  Fe = Symbol("_leaveCb"),
  St = Symbol("_enterCb");
function To() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: new Map(),
  };
  return (
    cn(() => {
      e.isMounted = !0;
    }),
    Jr(() => {
      e.isUnmounting = !0;
    }),
    e
  );
}
const ve = [Function, Array],
  Vr = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: ve,
    onEnter: ve,
    onAfterEnter: ve,
    onEnterCancelled: ve,
    onBeforeLeave: ve,
    onLeave: ve,
    onAfterLeave: ve,
    onLeaveCancelled: ve,
    onBeforeAppear: ve,
    onAppear: ve,
    onAfterAppear: ve,
    onAppearCancelled: ve,
  },
  Kr = (e) => {
    const t = e.subTree;
    return t.component ? Kr(t.component) : t;
  },
  Co = {
    name: "BaseTransition",
    props: Vr,
    setup(e, { slots: t }) {
      const s = mi(),
        n = To();
      return () => {
        const r = t.default && kr(t.default(), !0),
          i = r && r.length ? Ur(r) : s.subTree ? gi() : void 0;
        if (!i) return;
        const o = j(e),
          { mode: l } = o;
        if (n.isLeaving) return Es(i);
        const f = Tn(i);
        if (!f) return Es(i);
        let d = Bs(f, o, n, s, (h) => (d = h));
        f.type !== he && Dt(f, d);
        let a = s.subTree && Tn(s.subTree);
        if (a && a.type !== he && !lt(a, f) && Kr(s).type !== he) {
          let h = Bs(a, o, n, s);
          if ((Dt(a, h), l === "out-in" && f.type !== he))
            return (
              (n.isLeaving = !0),
              (h.afterLeave = () => {
                (n.isLeaving = !1),
                  s.job.flags & 8 || s.update(),
                  delete h.afterLeave,
                  (a = void 0);
              }),
              Es(i)
            );
          l === "in-out" && f.type !== he
            ? (h.delayLeave = (v, C, R) => {
                const P = Wr(n, a);
                (P[String(a.key)] = a),
                  (v[Fe] = () => {
                    C(), (v[Fe] = void 0), delete d.delayedLeave, (a = void 0);
                  }),
                  (d.delayedLeave = () => {
                    R(), delete d.delayedLeave, (a = void 0);
                  });
              })
            : (a = void 0);
        } else a && (a = void 0);
        return i;
      };
    },
  };
function Ur(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== he) {
        t = s;
        break;
      }
  }
  return t;
}
const wo = Co;
function Wr(e, t) {
  const { leavingVNodes: s } = e;
  let n = s.get(t.type);
  return n || ((n = Object.create(null)), s.set(t.type, n)), n;
}
function Bs(e, t, s, n, r) {
  const {
      appear: i,
      mode: o,
      persisted: l = !1,
      onBeforeEnter: f,
      onEnter: d,
      onAfterEnter: a,
      onEnterCancelled: h,
      onBeforeLeave: v,
      onLeave: C,
      onAfterLeave: R,
      onLeaveCancelled: P,
      onBeforeAppear: Z,
      onAppear: K,
      onAfterAppear: D,
      onAppearCancelled: $,
    } = t,
    M = String(e.key),
    W = Wr(s, e),
    se = (N, U) => {
      N && Ee(N, n, 9, U);
    },
    ae = (N, U) => {
      const Q = U[1];
      se(N, U),
        L(N) ? N.every((w) => w.length <= 1) && Q() : N.length <= 1 && Q();
    },
    me = {
      mode: o,
      persisted: l,
      beforeEnter(N) {
        let U = f;
        if (!s.isMounted)
          if (i) U = Z || f;
          else return;
        N[Fe] && N[Fe](!0);
        const Q = W[M];
        Q && lt(e, Q) && Q.el[Fe] && Q.el[Fe](), se(U, [N]);
      },
      enter(N) {
        if (W[M] === e) return;
        let U = d,
          Q = a,
          w = h;
        if (!s.isMounted)
          if (i) (U = K || d), (Q = D || a), (w = $ || h);
          else return;
        let z = !1;
        N[St] = (Be) => {
          z ||
            ((z = !0),
            Be ? se(w, [N]) : se(Q, [N]),
            me.delayedLeave && me.delayedLeave(),
            (N[St] = void 0));
        };
        const le = N[St].bind(null, !1);
        U ? ae(U, [N, le]) : le();
      },
      leave(N, U) {
        const Q = String(e.key);
        if ((N[St] && N[St](!0), s.isUnmounting)) return U();
        se(v, [N]);
        let w = !1;
        N[Fe] = (le) => {
          w ||
            ((w = !0),
            U(),
            le ? se(P, [N]) : se(R, [N]),
            (N[Fe] = void 0),
            W[Q] === e && delete W[Q]);
        };
        const z = N[Fe].bind(null, !1);
        (W[Q] = e), C ? ae(C, [N, z]) : z();
      },
      clone(N) {
        const U = Bs(N, t, s, n, r);
        return r && r(U), U;
      },
    };
  return me;
}
function Es(e) {
  if (ps(e)) return (e = Xe(e)), (e.children = null), e;
}
function Tn(e) {
  if (!ps(e)) return Br(e.type) && e.children ? Ur(e.children) : e;
  if (e.component) return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16) return s[0];
    if (t & 32 && F(s.default)) return s.default();
  }
}
function Dt(e, t) {
  e.shapeFlag & 6 && e.component
    ? ((e.transition = t), Dt(e.component.subTree, t))
    : e.shapeFlag & 128
    ? ((e.ssContent.transition = t.clone(e.ssContent)),
      (e.ssFallback.transition = t.clone(e.ssFallback)))
    : (e.transition = t);
}
function kr(e, t = !1, s) {
  let n = [],
    r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const l = s == null ? o.key : String(s) + String(o.key != null ? o.key : i);
    o.type === xe
      ? (o.patchFlag & 128 && r++, (n = n.concat(kr(o.children, t, l))))
      : (t || o.type !== he) && n.push(l != null ? Xe(o, { key: l }) : o);
  }
  if (r > 1) for (let i = 0; i < n.length; i++) n[i].patchFlag = -2;
  return n;
}
function qr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Cn(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const ss = new WeakMap();
function Ot(e, t, s, n, r = !1) {
  if (L(e)) {
    e.forEach((P, Z) => Ot(P, t && (L(t) ? t[Z] : t), s, n, r));
    return;
  }
  if (Pt(n) && !r) {
    n.shapeFlag & 512 &&
      n.type.__asyncResolved &&
      n.component.subTree.component &&
      Ot(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? dn(n.component) : n.el,
    o = r ? null : i,
    { i: l, r: f } = e,
    d = t && t.r,
    a = l.refs === Y ? (l.refs = {}) : l.refs,
    h = l.setupState,
    v = j(h),
    C = h === Y ? lr : (P) => (Cn(a, P) ? !1 : B(v, P)),
    R = (P, Z) => !(Z && Cn(a, Z));
  if (d != null && d !== f) {
    if ((wn(t), ee(d))) (a[d] = null), C(d) && (h[d] = null);
    else if (fe(d)) {
      const P = t;
      R(d, P.k) && (d.value = null), P.k && (a[P.k] = null);
    }
  }
  if (F(f)) Vt(f, l, 12, [o, a]);
  else {
    const P = ee(f),
      Z = fe(f);
    if (P || Z) {
      const K = () => {
        if (e.f) {
          const D = P ? (C(f) ? h[f] : a[f]) : R() || !e.k ? f.value : a[e.k];
          if (r) L(D) && Js(D, i);
          else if (L(D)) D.includes(i) || D.push(i);
          else if (P) (a[f] = [i]), C(f) && (h[f] = a[f]);
          else {
            const $ = [i];
            R(f, e.k) && (f.value = $), e.k && (a[e.k] = $);
          }
        } else
          P
            ? ((a[f] = o), C(f) && (h[f] = o))
            : Z && (R(f, e.k) && (f.value = o), e.k && (a[e.k] = o));
      };
      if (o) {
        const D = () => {
          K(), ss.delete(e);
        };
        (D.id = -1), ss.set(e, D), _e(D, s);
      } else wn(e), K();
    }
  }
}
function wn(e) {
  const t = ss.get(e);
  t && ((t.flags |= 8), ss.delete(e));
}
as().requestIdleCallback;
as().cancelIdleCallback;
const Pt = (e) => !!e.type.__asyncLoader,
  ps = (e) => e.type.__isKeepAlive;
function Eo(e, t) {
  Gr(e, "a", t);
}
function Ao(e, t) {
  Gr(e, "da", t);
}
function Gr(e, t, s = pe) {
  const n =
    e.__wdc ||
    (e.__wdc = () => {
      let r = s;
      for (; r; ) {
        if (r.isDeactivated) return;
        r = r.parent;
      }
      return e();
    });
  if ((gs(t, n, s), s)) {
    let r = s.parent;
    for (; r && r.parent; )
      ps(r.parent.vnode) && Mo(n, t, s, r), (r = r.parent);
  }
}
function Mo(e, t, s, n) {
  const r = gs(t, e, n, !0);
  Yr(() => {
    Js(n[t], r);
  }, s);
}
function gs(e, t, s = pe, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []),
      i =
        t.__weh ||
        (t.__weh = (...o) => {
          qe();
          const l = Kt(s),
            f = Ee(t, s, e, o);
          return l(), Ge(), f;
        });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const Ye =
    (e) =>
    (t, s = pe) => {
      (!jt || e === "sp") && gs(e, (...n) => t(...n), s);
    },
  Oo = Ye("bm"),
  cn = Ye("m"),
  Po = Ye("bu"),
  Lo = Ye("u"),
  Jr = Ye("bum"),
  Yr = Ye("um"),
  Io = Ye("sp"),
  Fo = Ye("rtg"),
  Ro = Ye("rtc");
function No(e, t = pe) {
  gs("ec", e, t);
}
const Do = Symbol.for("v-ndc");
function Ho(e, t, s, n) {
  let r;
  const i = s,
    o = L(e);
  if (o || ee(e)) {
    const l = o && ft(e);
    let f = !1,
      d = !1;
    l && ((f = !Se(e)), (d = Je(e)), (e = ds(e))), (r = new Array(e.length));
    for (let a = 0, h = e.length; a < h; a++)
      r[a] = t(f ? (d ? _t(we(e[a])) : we(e[a])) : e[a], a, void 0, i);
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let l = 0; l < e; l++) r[l] = t(l + 1, l, void 0, i);
  } else if (V(e))
    if (e[Symbol.iterator]) r = Array.from(e, (l, f) => t(l, f, void 0, i));
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let f = 0, d = l.length; f < d; f++) {
        const a = l[f];
        r[f] = t(e[a], a, f, i);
      }
    }
  else r = [];
  return r;
}
const Vs = (e) => (e ? (_i(e) ? dn(e) : Vs(e.parent)) : null),
  Lt = re(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Vs(e.parent),
    $root: (e) => Vs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => zr(e),
    $forceUpdate: (e) =>
      e.f ||
      (e.f = () => {
        ln(e.update);
      }),
    $nextTick: (e) => e.n || (e.n = go.bind(e.proxy)),
    $watch: (e) => xo.bind(e),
  }),
  As = (e, t) => e !== Y && !e.__isScriptSetup && B(e, t),
  jo = {
    get({ _: e }, t) {
      if (t === "__v_skip") return !0;
      const {
        ctx: s,
        setupState: n,
        data: r,
        props: i,
        accessCache: o,
        type: l,
        appContext: f,
      } = e;
      if (t[0] !== "$") {
        const v = o[t];
        if (v !== void 0)
          switch (v) {
            case 1:
              return n[t];
            case 2:
              return r[t];
            case 4:
              return s[t];
            case 3:
              return i[t];
          }
        else {
          if (As(n, t)) return (o[t] = 1), n[t];
          if (r !== Y && B(r, t)) return (o[t] = 2), r[t];
          if (B(i, t)) return (o[t] = 3), i[t];
          if (s !== Y && B(s, t)) return (o[t] = 4), s[t];
          Ks && (o[t] = 0);
        }
      }
      const d = Lt[t];
      let a, h;
      if (d) return t === "$attrs" && ce(e.attrs, "get", ""), d(e);
      if ((a = l.__cssModules) && (a = a[t])) return a;
      if (s !== Y && B(s, t)) return (o[t] = 4), s[t];
      if (((h = f.config.globalProperties), B(h, t))) return h[t];
    },
    set({ _: e }, t, s) {
      const { data: n, setupState: r, ctx: i } = e;
      return As(r, t)
        ? ((r[t] = s), !0)
        : n !== Y && B(n, t)
        ? ((n[t] = s), !0)
        : B(e.props, t) || (t[0] === "$" && t.slice(1) in e)
        ? !1
        : ((i[t] = s), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: s,
          ctx: n,
          appContext: r,
          props: i,
          type: o,
        },
      },
      l
    ) {
      let f;
      return !!(
        s[l] ||
        (e !== Y && l[0] !== "$" && B(e, l)) ||
        As(t, l) ||
        B(i, l) ||
        B(n, l) ||
        B(Lt, l) ||
        B(r.config.globalProperties, l) ||
        ((f = o.__cssModules) && f[l])
      );
    },
    defineProperty(e, t, s) {
      return (
        s.get != null
          ? (e._.accessCache[t] = 0)
          : B(s, "value") && this.set(e, t, s.value, null),
        Reflect.defineProperty(e, t, s)
      );
    },
  };
function En(e) {
  return L(e) ? e.reduce((t, s) => ((t[s] = null), t), {}) : e;
}
let Ks = !0;
function $o(e) {
  const t = zr(e),
    s = e.proxy,
    n = e.ctx;
  (Ks = !1), t.beforeCreate && An(t.beforeCreate, e, "bc");
  const {
    data: r,
    computed: i,
    methods: o,
    watch: l,
    provide: f,
    inject: d,
    created: a,
    beforeMount: h,
    mounted: v,
    beforeUpdate: C,
    updated: R,
    activated: P,
    deactivated: Z,
    beforeDestroy: K,
    beforeUnmount: D,
    destroyed: $,
    unmounted: M,
    render: W,
    renderTracked: se,
    renderTriggered: ae,
    errorCaptured: me,
    serverPrefetch: N,
    expose: U,
    inheritAttrs: Q,
    components: w,
    directives: z,
    filters: le,
  } = t;
  if ((d && Bo(d, n, null), o))
    for (const X in o) {
      const q = o[X];
      F(q) && (n[X] = q.bind(s));
    }
  if (r) {
    const X = r.call(s, s);
    V(X) && (e.data = nn(X));
  }
  if (((Ks = !0), i))
    for (const X in i) {
      const q = i[X],
        et = F(q) ? q.bind(s, s) : F(q.get) ? q.get.bind(s, s) : je,
        Ut = !F(q) && F(q.set) ? q.set.bind(s) : je,
        tt = Cl({ get: et, set: Ut });
      Object.defineProperty(n, X, {
        enumerable: !0,
        configurable: !0,
        get: () => tt.value,
        set: (Ae) => (tt.value = Ae),
      });
    }
  if (l) for (const X in l) Zr(l[X], n, s, X);
  if (f) {
    const X = F(f) ? f.call(s) : f;
    Reflect.ownKeys(X).forEach((q) => {
      bo(q, X[q]);
    });
  }
  a && An(a, e, "c");
  function ne(X, q) {
    L(q) ? q.forEach((et) => X(et.bind(s))) : q && X(q.bind(s));
  }
  if (
    (ne(Oo, h),
    ne(cn, v),
    ne(Po, C),
    ne(Lo, R),
    ne(Eo, P),
    ne(Ao, Z),
    ne(No, me),
    ne(Ro, se),
    ne(Fo, ae),
    ne(Jr, D),
    ne(Yr, M),
    ne(Io, N),
    L(U))
  )
    if (U.length) {
      const X = e.exposed || (e.exposed = {});
      U.forEach((q) => {
        Object.defineProperty(X, q, {
          get: () => s[q],
          set: (et) => (s[q] = et),
          enumerable: !0,
        });
      });
    } else e.exposed || (e.exposed = {});
  W && e.render === je && (e.render = W),
    Q != null && (e.inheritAttrs = Q),
    w && (e.components = w),
    z && (e.directives = z),
    N && qr(e);
}
function Bo(e, t, s = je) {
  L(e) && (e = Us(e));
  for (const n in e) {
    const r = e[n];
    let i;
    V(r)
      ? "default" in r
        ? (i = Yt(r.from || n, r.default, !0))
        : (i = Yt(r.from || n))
      : (i = Yt(r)),
      fe(i)
        ? Object.defineProperty(t, n, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (o) => (i.value = o),
          })
        : (t[n] = i);
  }
}
function An(e, t, s) {
  Ee(L(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy), t, s);
}
function Zr(e, t, s, n) {
  let r = n.includes(".") ? $r(s, n) : () => s[n];
  if (ee(e)) {
    const i = t[e];
    F(i) && ws(r, i);
  } else if (F(e)) ws(r, e.bind(s));
  else if (V(e))
    if (L(e)) e.forEach((i) => Zr(i, t, s, n));
    else {
      const i = F(e.handler) ? e.handler.bind(s) : t[e.handler];
      F(i) && ws(r, i, e);
    }
}
function zr(e) {
  const t = e.type,
    { mixins: s, extends: n } = t,
    {
      mixins: r,
      optionsCache: i,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    l = i.get(t);
  let f;
  return (
    l
      ? (f = l)
      : !r.length && !s && !n
      ? (f = t)
      : ((f = {}), r.length && r.forEach((d) => ns(f, d, o, !0)), ns(f, t, o)),
    V(t) && i.set(t, f),
    f
  );
}
function ns(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && ns(e, i, s, !0), r && r.forEach((o) => ns(e, o, s, !0));
  for (const o in t)
    if (!(n && o === "expose")) {
      const l = Vo[o] || (s && s[o]);
      e[o] = l ? l(e[o], t[o]) : t[o];
    }
  return e;
}
const Vo = {
  data: Mn,
  props: On,
  emits: On,
  methods: Ct,
  computed: Ct,
  beforeCreate: ue,
  created: ue,
  beforeMount: ue,
  mounted: ue,
  beforeUpdate: ue,
  updated: ue,
  beforeDestroy: ue,
  beforeUnmount: ue,
  destroyed: ue,
  unmounted: ue,
  activated: ue,
  deactivated: ue,
  errorCaptured: ue,
  serverPrefetch: ue,
  components: Ct,
  directives: Ct,
  watch: Uo,
  provide: Mn,
  inject: Ko,
};
function Mn(e, t) {
  return t
    ? e
      ? function () {
          return re(
            F(e) ? e.call(this, this) : e,
            F(t) ? t.call(this, this) : t
          );
        }
      : t
    : e;
}
function Ko(e, t) {
  return Ct(Us(e), Us(t));
}
function Us(e) {
  if (L(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) t[e[s]] = e[s];
    return t;
  }
  return e;
}
function ue(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ct(e, t) {
  return e ? re(Object.create(null), e, t) : t;
}
function On(e, t) {
  return e
    ? L(e) && L(t)
      ? [...new Set([...e, ...t])]
      : re(Object.create(null), En(e), En(t ?? {}))
    : t;
}
function Uo(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = re(Object.create(null), e);
  for (const n in t) s[n] = ue(e[n], t[n]);
  return s;
}
function Qr() {
  return {
    app: null,
    config: {
      isNativeTag: lr,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let Wo = 0;
function ko(e, t) {
  return function (n, r = null) {
    F(n) || (n = re({}, n)), r != null && !V(r) && (r = null);
    const i = Qr(),
      o = new WeakSet(),
      l = [];
    let f = !1;
    const d = (i.app = {
      _uid: Wo++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: El,
      get config() {
        return i.config;
      },
      set config(a) {},
      use(a, ...h) {
        return (
          o.has(a) ||
            (a && F(a.install)
              ? (o.add(a), a.install(d, ...h))
              : F(a) && (o.add(a), a(d, ...h))),
          d
        );
      },
      mixin(a) {
        return i.mixins.includes(a) || i.mixins.push(a), d;
      },
      component(a, h) {
        return h ? ((i.components[a] = h), d) : i.components[a];
      },
      directive(a, h) {
        return h ? ((i.directives[a] = h), d) : i.directives[a];
      },
      mount(a, h, v) {
        if (!f) {
          const C = d._ceVNode || ge(n, r);
          return (
            (C.appContext = i),
            v === !0 ? (v = "svg") : v === !1 && (v = void 0),
            e(C, a, v),
            (f = !0),
            (d._container = a),
            (a.__vue_app__ = d),
            dn(C.component)
          );
        }
      },
      onUnmount(a) {
        l.push(a);
      },
      unmount() {
        f &&
          (Ee(l, d._instance, 16),
          e(null, d._container),
          delete d._container.__vue_app__);
      },
      provide(a, h) {
        return (i.provides[a] = h), d;
      },
      runWithContext(a) {
        const h = mt;
        mt = d;
        try {
          return a();
        } finally {
          mt = h;
        }
      },
    });
    return d;
  };
}
let mt = null;
const qo = (e, t) =>
  t === "modelValue" || t === "model-value"
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${Te(t)}Modifiers`] || e[`${at(t)}Modifiers`];
function Go(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Y;
  let r = s;
  const i = t.startsWith("update:"),
    o = i && qo(n, t.slice(7));
  o &&
    (o.trim && (r = s.map((a) => (ee(a) ? a.trim() : a))),
    o.number && (r = s.map(Ai)));
  let l,
    f = n[(l = ys(t))] || n[(l = ys(Te(t)))];
  !f && i && (f = n[(l = ys(at(t)))]), f && Ee(f, e, 6, r);
  const d = n[l + "Once"];
  if (d) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[l]) return;
    (e.emitted[l] = !0), Ee(d, e, 6, r);
  }
}
const Jo = new WeakMap();
function Xr(e, t, s = !1) {
  const n = s ? Jo : t.emitsCache,
    r = n.get(e);
  if (r !== void 0) return r;
  const i = e.emits;
  let o = {},
    l = !1;
  if (!F(e)) {
    const f = (d) => {
      const a = Xr(d, t, !0);
      a && ((l = !0), re(o, a));
    };
    !s && t.mixins.length && t.mixins.forEach(f),
      e.extends && f(e.extends),
      e.mixins && e.mixins.forEach(f);
  }
  return !i && !l
    ? (V(e) && n.set(e, null), null)
    : (L(i) ? i.forEach((f) => (o[f] = null)) : re(o, i),
      V(e) && n.set(e, o),
      o);
}
function ms(e, t) {
  return !e || !ls(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      B(e, t[0].toLowerCase() + t.slice(1)) || B(e, at(t)) || B(e, t));
}
function Pn(e) {
  const {
      type: t,
      vnode: s,
      proxy: n,
      withProxy: r,
      propsOptions: [i],
      slots: o,
      attrs: l,
      emit: f,
      render: d,
      renderCache: a,
      props: h,
      data: v,
      setupState: C,
      ctx: R,
      inheritAttrs: P,
    } = e,
    Z = ts(e);
  let K, D;
  try {
    if (s.shapeFlag & 4) {
      const M = r || n,
        W = M;
      (K = Ne(d.call(W, M, a, h, C, v, R))), (D = l);
    } else {
      const M = t;
      (K = Ne(
        M.length > 1 ? M(h, { attrs: l, slots: o, emit: f }) : M(h, null)
      )),
        (D = t.props ? l : Yo(l));
    }
  } catch (M) {
    (It.length = 0), hs(M, e, 1), (K = ge(he));
  }
  let $ = K;
  if (D && P !== !1) {
    const M = Object.keys(D),
      { shapeFlag: W } = $;
    M.length &&
      W & 7 &&
      (i && M.some(cs) && (D = Zo(D, i)), ($ = Xe($, D, !1, !0)));
  }
  return (
    s.dirs &&
      (($ = Xe($, null, !1, !0)),
      ($.dirs = $.dirs ? $.dirs.concat(s.dirs) : s.dirs)),
    s.transition && Dt($, s.transition),
    (K = $),
    ts(Z),
    K
  );
}
const Yo = (e) => {
    let t;
    for (const s in e)
      (s === "class" || s === "style" || ls(s)) && ((t || (t = {}))[s] = e[s]);
    return t;
  },
  Zo = (e, t) => {
    const s = {};
    for (const n in e) (!cs(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
    return s;
  };
function zo(e, t, s) {
  const { props: n, children: r, component: i } = e,
    { props: o, children: l, patchFlag: f } = t,
    d = i.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (s && f >= 0) {
    if (f & 1024) return !0;
    if (f & 16) return n ? Ln(n, o, d) : !!o;
    if (f & 8) {
      const a = t.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        const v = a[h];
        if (ei(o, n, v) && !ms(d, v)) return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable)
      ? !0
      : n === o
      ? !1
      : n
      ? o
        ? Ln(n, o, d)
        : !0
      : !!o;
  return !1;
}
function Ln(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length) return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (ei(t, e, i) && !ms(s, i)) return !0;
  }
  return !1;
}
function ei(e, t, s) {
  const n = e[s],
    r = t[s];
  return s === "style" && V(n) && V(r) ? !zs(n, r) : n !== r;
}
function Qo({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (
      (r.suspense &&
        r.suspense.activeBranch === e &&
        ((r.suspense.vnode.el = r.el = n), (e = r)),
      r === e)
    )
      ((e = t.vnode).el = n), (t = t.parent);
    else break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const ti = {},
  si = () => Object.create(ti),
  ni = (e) => Object.getPrototypeOf(e) === ti;
function Xo(e, t, s, n = !1) {
  const r = {},
    i = si();
  (e.propsDefaults = Object.create(null)), ri(e, t, r, i);
  for (const o in e.propsOptions[0]) o in r || (r[o] = void 0);
  s ? (e.props = n ? r : so(r)) : e.type.props ? (e.props = r) : (e.props = i),
    (e.attrs = i);
}
function el(e, t, s, n) {
  const {
      props: r,
      attrs: i,
      vnode: { patchFlag: o },
    } = e,
    l = j(r),
    [f] = e.propsOptions;
  let d = !1;
  if ((n || o > 0) && !(o & 16)) {
    if (o & 8) {
      const a = e.vnode.dynamicProps;
      for (let h = 0; h < a.length; h++) {
        let v = a[h];
        if (ms(e.emitsOptions, v)) continue;
        const C = t[v];
        if (f)
          if (B(i, v)) C !== i[v] && ((i[v] = C), (d = !0));
          else {
            const R = Te(v);
            r[R] = Ws(f, l, R, C, e, !1);
          }
        else C !== i[v] && ((i[v] = C), (d = !0));
      }
    }
  } else {
    ri(e, t, r, i) && (d = !0);
    let a;
    for (const h in l)
      (!t || (!B(t, h) && ((a = at(h)) === h || !B(t, a)))) &&
        (f
          ? s &&
            (s[h] !== void 0 || s[a] !== void 0) &&
            (r[h] = Ws(f, l, h, void 0, e, !0))
          : delete r[h]);
    if (i !== l) for (const h in i) (!t || !B(t, h)) && (delete i[h], (d = !0));
  }
  d && ke(e.attrs, "set", "");
}
function ri(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let o = !1,
    l;
  if (t)
    for (let f in t) {
      if (Et(f)) continue;
      const d = t[f];
      let a;
      r && B(r, (a = Te(f)))
        ? !i || !i.includes(a)
          ? (s[a] = d)
          : ((l || (l = {}))[a] = d)
        : ms(e.emitsOptions, f) ||
          ((!(f in n) || d !== n[f]) && ((n[f] = d), (o = !0)));
    }
  if (i) {
    const f = j(s),
      d = l || Y;
    for (let a = 0; a < i.length; a++) {
      const h = i[a];
      s[h] = Ws(r, f, h, d[h], e, !B(d, h));
    }
  }
  return o;
}
function Ws(e, t, s, n, r, i) {
  const o = e[s];
  if (o != null) {
    const l = B(o, "default");
    if (l && n === void 0) {
      const f = o.default;
      if (o.type !== Function && !o.skipFactory && F(f)) {
        const { propsDefaults: d } = r;
        if (s in d) n = d[s];
        else {
          const a = Kt(r);
          (n = d[s] = f.call(null, t)), a();
        }
      } else n = f;
      r.ce && r.ce._setProp(s, n);
    }
    o[0] &&
      (i && !l ? (n = !1) : o[1] && (n === "" || n === at(s)) && (n = !0));
  }
  return n;
}
const tl = new WeakMap();
function ii(e, t, s = !1) {
  const n = s ? tl : t.propsCache,
    r = n.get(e);
  if (r) return r;
  const i = e.props,
    o = {},
    l = [];
  let f = !1;
  if (!F(e)) {
    const a = (h) => {
      f = !0;
      const [v, C] = ii(h, t, !0);
      re(o, v), C && l.push(...C);
    };
    !s && t.mixins.length && t.mixins.forEach(a),
      e.extends && a(e.extends),
      e.mixins && e.mixins.forEach(a);
  }
  if (!i && !f) return V(e) && n.set(e, ht), ht;
  if (L(i))
    for (let a = 0; a < i.length; a++) {
      const h = Te(i[a]);
      In(h) && (o[h] = Y);
    }
  else if (i)
    for (const a in i) {
      const h = Te(a);
      if (In(h)) {
        const v = i[a],
          C = (o[h] = L(v) || F(v) ? { type: v } : re({}, v)),
          R = C.type;
        let P = !1,
          Z = !0;
        if (L(R))
          for (let K = 0; K < R.length; ++K) {
            const D = R[K],
              $ = F(D) && D.name;
            if ($ === "Boolean") {
              P = !0;
              break;
            } else $ === "String" && (Z = !1);
          }
        else P = F(R) && R.name === "Boolean";
        (C[0] = P), (C[1] = Z), (P || B(C, "default")) && l.push(h);
      }
    }
  const d = [o, l];
  return V(e) && n.set(e, d), d;
}
function In(e) {
  return e[0] !== "$" && !Et(e);
}
const fn = (e) => e === "_" || e === "_ctx" || e === "$stable",
  an = (e) => (L(e) ? e.map(Ne) : [Ne(e)]),
  sl = (e, t, s) => {
    if (t._n) return t;
    const n = Hr((...r) => an(t(...r)), s);
    return (n._c = !1), n;
  },
  oi = (e, t, s) => {
    const n = e._ctx;
    for (const r in e) {
      if (fn(r)) continue;
      const i = e[r];
      if (F(i)) t[r] = sl(r, i, n);
      else if (i != null) {
        const o = an(i);
        t[r] = () => o;
      }
    }
  },
  li = (e, t) => {
    const s = an(t);
    e.slots.default = () => s;
  },
  ci = (e, t, s) => {
    for (const n in t) (s || !fn(n)) && (e[n] = t[n]);
  },
  nl = (e, t, s) => {
    const n = (e.slots = si());
    if (e.vnode.shapeFlag & 32) {
      const r = t._;
      r ? (ci(n, t, s), s && hr(n, "_", r, !0)) : oi(t, n);
    } else t && li(e, t);
  },
  rl = (e, t, s) => {
    const { vnode: n, slots: r } = e;
    let i = !0,
      o = Y;
    if (n.shapeFlag & 32) {
      const l = t._;
      l
        ? s && l === 1
          ? (i = !1)
          : ci(r, t, s)
        : ((i = !t.$stable), oi(t, r)),
        (o = t);
    } else t && (li(e, t), (o = { default: 1 }));
    if (i) for (const l in r) !fn(l) && o[l] == null && delete r[l];
  },
  _e = fl;
function il(e) {
  return ol(e);
}
function ol(e, t) {
  const s = as();
  s.__VUE__ = !0;
  const {
      insert: n,
      remove: r,
      patchProp: i,
      createElement: o,
      createText: l,
      createComment: f,
      setText: d,
      setElementText: a,
      parentNode: h,
      nextSibling: v,
      setScopeId: C = je,
      insertStaticContent: R,
    } = e,
    P = (
      c,
      u,
      p,
      b = null,
      g = null,
      m = null,
      S = void 0,
      x = null,
      y = !!u.dynamicChildren
    ) => {
      if (c === u) return;
      c && !lt(c, u) && ((b = Wt(c)), Ae(c, g, m, !0), (c = null)),
        u.patchFlag === -2 && ((y = !1), (u.dynamicChildren = null));
      const { type: _, ref: O, shapeFlag: T } = u;
      switch (_) {
        case _s:
          Z(c, u, p, b);
          break;
        case he:
          K(c, u, p, b);
          break;
        case Zt:
          c == null && D(u, p, b, S);
          break;
        case xe:
          w(c, u, p, b, g, m, S, x, y);
          break;
        default:
          T & 1
            ? W(c, u, p, b, g, m, S, x, y)
            : T & 6
            ? z(c, u, p, b, g, m, S, x, y)
            : (T & 64 || T & 128) && _.process(c, u, p, b, g, m, S, x, y, yt);
      }
      O != null && g
        ? Ot(O, c && c.ref, m, u || c, !u)
        : O == null && c && c.ref != null && Ot(c.ref, null, m, c, !0);
    },
    Z = (c, u, p, b) => {
      if (c == null) n((u.el = l(u.children)), p, b);
      else {
        const g = (u.el = c.el);
        u.children !== c.children && d(g, u.children);
      }
    },
    K = (c, u, p, b) => {
      c == null ? n((u.el = f(u.children || "")), p, b) : (u.el = c.el);
    },
    D = (c, u, p, b) => {
      [c.el, c.anchor] = R(c.children, u, p, b, c.el, c.anchor);
    },
    $ = ({ el: c, anchor: u }, p, b) => {
      let g;
      for (; c && c !== u; ) (g = v(c)), n(c, p, b), (c = g);
      n(u, p, b);
    },
    M = ({ el: c, anchor: u }) => {
      let p;
      for (; c && c !== u; ) (p = v(c)), r(c), (c = p);
      r(u);
    },
    W = (c, u, p, b, g, m, S, x, y) => {
      if (
        (u.type === "svg" ? (S = "svg") : u.type === "math" && (S = "mathml"),
        c == null)
      )
        se(u, p, b, g, m, S, x, y);
      else {
        const _ = c.el && c.el._isVueCE ? c.el : null;
        try {
          _ && _._beginPatch(), N(c, u, g, m, S, x, y);
        } finally {
          _ && _._endPatch();
        }
      }
    },
    se = (c, u, p, b, g, m, S, x) => {
      let y, _;
      const { props: O, shapeFlag: T, transition: A, dirs: I } = c;
      if (
        ((y = c.el = o(c.type, m, O && O.is, O)),
        T & 8
          ? a(y, c.children)
          : T & 16 && me(c.children, y, null, b, g, Ms(c, m), S, x),
        I && st(c, null, b, "created"),
        ae(y, c, c.scopeId, S, b),
        O)
      ) {
        for (const k in O) k !== "value" && !Et(k) && i(y, k, null, O[k], m, b);
        "value" in O && i(y, "value", null, O.value, m),
          (_ = O.onVnodeBeforeMount) && Le(_, b, c);
      }
      I && st(c, null, b, "beforeMount");
      const H = ll(g, A);
      H && A.beforeEnter(y),
        n(y, u, p),
        ((_ = O && O.onVnodeMounted) || H || I) &&
          _e(() => {
            _ && Le(_, b, c), H && A.enter(y), I && st(c, null, b, "mounted");
          }, g);
    },
    ae = (c, u, p, b, g) => {
      if ((p && C(c, p), b)) for (let m = 0; m < b.length; m++) C(c, b[m]);
      if (g) {
        let m = g.subTree;
        if (
          u === m ||
          (di(m.type) && (m.ssContent === u || m.ssFallback === u))
        ) {
          const S = g.vnode;
          ae(c, S, S.scopeId, S.slotScopeIds, g.parent);
        }
      }
    },
    me = (c, u, p, b, g, m, S, x, y = 0) => {
      for (let _ = y; _ < c.length; _++) {
        const O = (c[_] = x ? We(c[_]) : Ne(c[_]));
        P(null, O, u, p, b, g, m, S, x);
      }
    },
    N = (c, u, p, b, g, m, S) => {
      const x = (u.el = c.el);
      let { patchFlag: y, dynamicChildren: _, dirs: O } = u;
      y |= c.patchFlag & 16;
      const T = c.props || Y,
        A = u.props || Y;
      let I;
      if (
        (p && nt(p, !1),
        (I = A.onVnodeBeforeUpdate) && Le(I, p, u, c),
        O && st(u, c, p, "beforeUpdate"),
        p && nt(p, !0),
        ((T.innerHTML && A.innerHTML == null) ||
          (T.textContent && A.textContent == null)) &&
          a(x, ""),
        _
          ? U(c.dynamicChildren, _, x, p, b, Ms(u, g), m)
          : S || q(c, u, x, null, p, b, Ms(u, g), m, !1),
        y > 0)
      ) {
        if (y & 16) Q(x, T, A, p, g);
        else if (
          (y & 2 && T.class !== A.class && i(x, "class", null, A.class, g),
          y & 4 && i(x, "style", T.style, A.style, g),
          y & 8)
        ) {
          const H = u.dynamicProps;
          for (let k = 0; k < H.length; k++) {
            const G = H[k],
              te = T[G],
              ie = A[G];
            (ie !== te || G === "value") && i(x, G, te, ie, g, p);
          }
        }
        y & 1 && c.children !== u.children && a(x, u.children);
      } else !S && _ == null && Q(x, T, A, p, g);
      ((I = A.onVnodeUpdated) || O) &&
        _e(() => {
          I && Le(I, p, u, c), O && st(u, c, p, "updated");
        }, b);
    },
    U = (c, u, p, b, g, m, S) => {
      for (let x = 0; x < u.length; x++) {
        const y = c[x],
          _ = u[x],
          O =
            y.el && (y.type === xe || !lt(y, _) || y.shapeFlag & 198)
              ? h(y.el)
              : p;
        P(y, _, O, null, b, g, m, S, !0);
      }
    },
    Q = (c, u, p, b, g) => {
      if (u !== p) {
        if (u !== Y)
          for (const m in u) !Et(m) && !(m in p) && i(c, m, u[m], null, g, b);
        for (const m in p) {
          if (Et(m)) continue;
          const S = p[m],
            x = u[m];
          S !== x && m !== "value" && i(c, m, x, S, g, b);
        }
        "value" in p && i(c, "value", u.value, p.value, g);
      }
    },
    w = (c, u, p, b, g, m, S, x, y) => {
      const _ = (u.el = c ? c.el : l("")),
        O = (u.anchor = c ? c.anchor : l(""));
      let { patchFlag: T, dynamicChildren: A, slotScopeIds: I } = u;
      I && (x = x ? x.concat(I) : I),
        c == null
          ? (n(_, p, b), n(O, p, b), me(u.children || [], p, O, g, m, S, x, y))
          : T > 0 &&
            T & 64 &&
            A &&
            c.dynamicChildren &&
            c.dynamicChildren.length === A.length
          ? (U(c.dynamicChildren, A, p, g, m, S, x),
            (u.key != null || (g && u === g.subTree)) && fi(c, u, !0))
          : q(c, u, p, O, g, m, S, x, y);
    },
    z = (c, u, p, b, g, m, S, x, y) => {
      (u.slotScopeIds = x),
        c == null
          ? u.shapeFlag & 512
            ? g.ctx.activate(u, p, b, S, y)
            : le(u, p, b, g, m, S, y)
          : Be(c, u, y);
    },
    le = (c, u, p, b, g, m, S) => {
      const x = (c.component = bl(c, b, g));
      if ((ps(c) && (x.ctx.renderer = yt), yl(x, !1, S), x.asyncDep)) {
        if ((g && g.registerDep(x, ne, S), !c.el)) {
          const y = (x.subTree = ge(he));
          K(null, y, u, p), (c.placeholder = y.el);
        }
      } else ne(x, c, u, p, g, m, S);
    },
    Be = (c, u, p) => {
      const b = (u.component = c.component);
      if (zo(c, u, p))
        if (b.asyncDep && !b.asyncResolved) {
          X(b, u, p);
          return;
        } else (b.next = u), b.update();
      else (u.el = c.el), (b.vnode = u);
    },
    ne = (c, u, p, b, g, m, S) => {
      const x = () => {
        if (c.isMounted) {
          let { next: T, bu: A, u: I, parent: H, vnode: k } = c;
          {
            const Oe = ai(c);
            if (Oe) {
              T && ((T.el = k.el), X(c, T, S)),
                Oe.asyncDep.then(() => {
                  _e(() => {
                    c.isUnmounted || _();
                  }, g);
                });
              return;
            }
          }
          let G = T,
            te;
          nt(c, !1),
            T ? ((T.el = k.el), X(c, T, S)) : (T = k),
            A && vs(A),
            (te = T.props && T.props.onVnodeBeforeUpdate) && Le(te, H, T, k),
            nt(c, !0);
          const ie = Pn(c),
            Me = c.subTree;
          (c.subTree = ie),
            P(Me, ie, h(Me.el), Wt(Me), c, g, m),
            (T.el = ie.el),
            G === null && Qo(c, ie.el),
            I && _e(I, g),
            (te = T.props && T.props.onVnodeUpdated) &&
              _e(() => Le(te, H, T, k), g);
        } else {
          let T;
          const { el: A, props: I } = u,
            { bm: H, m: k, parent: G, root: te, type: ie } = c,
            Me = Pt(u);
          nt(c, !1),
            H && vs(H),
            !Me && (T = I && I.onVnodeBeforeMount) && Le(T, G, u),
            nt(c, !0);
          {
            te.ce &&
              te.ce._hasShadowRoot() &&
              te.ce._injectChildStyle(ie, c.parent ? c.parent.type : void 0);
            const Oe = (c.subTree = Pn(c));
            P(null, Oe, p, b, c, g, m), (u.el = Oe.el);
          }
          if ((k && _e(k, g), !Me && (T = I && I.onVnodeMounted))) {
            const Oe = u;
            _e(() => Le(T, G, Oe), g);
          }
          (u.shapeFlag & 256 ||
            (G && Pt(G.vnode) && G.vnode.shapeFlag & 256)) &&
            c.a &&
            _e(c.a, g),
            (c.isMounted = !0),
            (u = p = b = null);
        }
      };
      c.scope.on();
      const y = (c.effect = new _r(x));
      c.scope.off();
      const _ = (c.update = y.run.bind(y)),
        O = (c.job = y.runIfDirty.bind(y));
      (O.i = c), (O.id = c.uid), (y.scheduler = () => ln(O)), nt(c, !0), _();
    },
    X = (c, u, p) => {
      u.component = c;
      const b = c.vnode.props;
      (c.vnode = u),
        (c.next = null),
        el(c, u.props, b, p),
        rl(c, u.children, p),
        qe(),
        Sn(c),
        Ge();
    },
    q = (c, u, p, b, g, m, S, x, y = !1) => {
      const _ = c && c.children,
        O = c ? c.shapeFlag : 0,
        T = u.children,
        { patchFlag: A, shapeFlag: I } = u;
      if (A > 0) {
        if (A & 128) {
          Ut(_, T, p, b, g, m, S, x, y);
          return;
        } else if (A & 256) {
          et(_, T, p, b, g, m, S, x, y);
          return;
        }
      }
      I & 8
        ? (O & 16 && bt(_, g, m), T !== _ && a(p, T))
        : O & 16
        ? I & 16
          ? Ut(_, T, p, b, g, m, S, x, y)
          : bt(_, g, m, !0)
        : (O & 8 && a(p, ""), I & 16 && me(T, p, b, g, m, S, x, y));
    },
    et = (c, u, p, b, g, m, S, x, y) => {
      (c = c || ht), (u = u || ht);
      const _ = c.length,
        O = u.length,
        T = Math.min(_, O);
      let A;
      for (A = 0; A < T; A++) {
        const I = (u[A] = y ? We(u[A]) : Ne(u[A]));
        P(c[A], I, p, null, g, m, S, x, y);
      }
      _ > O ? bt(c, g, m, !0, !1, T) : me(u, p, b, g, m, S, x, y, T);
    },
    Ut = (c, u, p, b, g, m, S, x, y) => {
      let _ = 0;
      const O = u.length;
      let T = c.length - 1,
        A = O - 1;
      for (; _ <= T && _ <= A; ) {
        const I = c[_],
          H = (u[_] = y ? We(u[_]) : Ne(u[_]));
        if (lt(I, H)) P(I, H, p, null, g, m, S, x, y);
        else break;
        _++;
      }
      for (; _ <= T && _ <= A; ) {
        const I = c[T],
          H = (u[A] = y ? We(u[A]) : Ne(u[A]));
        if (lt(I, H)) P(I, H, p, null, g, m, S, x, y);
        else break;
        T--, A--;
      }
      if (_ > T) {
        if (_ <= A) {
          const I = A + 1,
            H = I < O ? u[I].el : b;
          for (; _ <= A; )
            P(null, (u[_] = y ? We(u[_]) : Ne(u[_])), p, H, g, m, S, x, y), _++;
        }
      } else if (_ > A) for (; _ <= T; ) Ae(c[_], g, m, !0), _++;
      else {
        const I = _,
          H = _,
          k = new Map();
        for (_ = H; _ <= A; _++) {
          const be = (u[_] = y ? We(u[_]) : Ne(u[_]));
          be.key != null && k.set(be.key, _);
        }
        let G,
          te = 0;
        const ie = A - H + 1;
        let Me = !1,
          Oe = 0;
        const vt = new Array(ie);
        for (_ = 0; _ < ie; _++) vt[_] = 0;
        for (_ = I; _ <= T; _++) {
          const be = c[_];
          if (te >= ie) {
            Ae(be, g, m, !0);
            continue;
          }
          let Pe;
          if (be.key != null) Pe = k.get(be.key);
          else
            for (G = H; G <= A; G++)
              if (vt[G - H] === 0 && lt(be, u[G])) {
                Pe = G;
                break;
              }
          Pe === void 0
            ? Ae(be, g, m, !0)
            : ((vt[Pe - H] = _ + 1),
              Pe >= Oe ? (Oe = Pe) : (Me = !0),
              P(be, u[Pe], p, null, g, m, S, x, y),
              te++);
        }
        const gn = Me ? cl(vt) : ht;
        for (G = gn.length - 1, _ = ie - 1; _ >= 0; _--) {
          const be = H + _,
            Pe = u[be],
            mn = u[be + 1],
            _n = be + 1 < O ? mn.el || ui(mn) : b;
          vt[_] === 0
            ? P(null, Pe, p, _n, g, m, S, x, y)
            : Me && (G < 0 || _ !== gn[G] ? tt(Pe, p, _n, 2) : G--);
        }
      }
    },
    tt = (c, u, p, b, g = null) => {
      const { el: m, type: S, transition: x, children: y, shapeFlag: _ } = c;
      if (_ & 6) {
        tt(c.component.subTree, u, p, b);
        return;
      }
      if (_ & 128) {
        c.suspense.move(u, p, b);
        return;
      }
      if (_ & 64) {
        S.move(c, u, p, yt);
        return;
      }
      if (S === xe) {
        n(m, u, p);
        for (let T = 0; T < y.length; T++) tt(y[T], u, p, b);
        n(c.anchor, u, p);
        return;
      }
      if (S === Zt) {
        $(c, u, p);
        return;
      }
      if (b !== 2 && _ & 1 && x)
        if (b === 0) x.beforeEnter(m), n(m, u, p), _e(() => x.enter(m), g);
        else {
          const { leave: T, delayLeave: A, afterLeave: I } = x,
            H = () => {
              c.ctx.isUnmounted ? r(m) : n(m, u, p);
            },
            k = () => {
              m._isLeaving && m[Fe](!0),
                T(m, () => {
                  H(), I && I();
                });
            };
          A ? A(m, H, k) : k();
        }
      else n(m, u, p);
    },
    Ae = (c, u, p, b = !1, g = !1) => {
      const {
        type: m,
        props: S,
        ref: x,
        children: y,
        dynamicChildren: _,
        shapeFlag: O,
        patchFlag: T,
        dirs: A,
        cacheIndex: I,
        memo: H,
      } = c;
      if (
        (T === -2 && (g = !1),
        x != null && (qe(), Ot(x, null, p, c, !0), Ge()),
        I != null && (u.renderCache[I] = void 0),
        O & 256)
      ) {
        u.ctx.deactivate(c);
        return;
      }
      const k = O & 1 && A,
        G = !Pt(c);
      let te;
      if ((G && (te = S && S.onVnodeBeforeUnmount) && Le(te, u, c), O & 6))
        Si(c.component, p, b);
      else {
        if (O & 128) {
          c.suspense.unmount(p, b);
          return;
        }
        k && st(c, null, u, "beforeUnmount"),
          O & 64
            ? c.type.remove(c, u, p, yt, b)
            : _ && !_.hasOnce && (m !== xe || (T > 0 && T & 64))
            ? bt(_, u, p, !1, !0)
            : ((m === xe && T & 384) || (!g && O & 16)) && bt(y, u, p),
          b && hn(c);
      }
      const ie = H != null && I == null;
      ((G && (te = S && S.onVnodeUnmounted)) || k || ie) &&
        _e(() => {
          te && Le(te, u, c),
            k && st(c, null, u, "unmounted"),
            ie && (c.el = null);
        }, p);
    },
    hn = (c) => {
      const { type: u, el: p, anchor: b, transition: g } = c;
      if (u === xe) {
        xi(p, b);
        return;
      }
      if (u === Zt) {
        M(c);
        return;
      }
      const m = () => {
        r(p), g && !g.persisted && g.afterLeave && g.afterLeave();
      };
      if (c.shapeFlag & 1 && g && !g.persisted) {
        const { leave: S, delayLeave: x } = g,
          y = () => S(p, m);
        x ? x(c.el, m, y) : y();
      } else m();
    },
    xi = (c, u) => {
      let p;
      for (; c !== u; ) (p = v(c)), r(c), (c = p);
      r(u);
    },
    Si = (c, u, p) => {
      const { bum: b, scope: g, job: m, subTree: S, um: x, m: y, a: _ } = c;
      Fn(y),
        Fn(_),
        b && vs(b),
        g.stop(),
        m && ((m.flags |= 8), Ae(S, c, u, p)),
        x && _e(x, u),
        _e(() => {
          c.isUnmounted = !0;
        }, u);
    },
    bt = (c, u, p, b = !1, g = !1, m = 0) => {
      for (let S = m; S < c.length; S++) Ae(c[S], u, p, b, g);
    },
    Wt = (c) => {
      if (c.shapeFlag & 6) return Wt(c.component.subTree);
      if (c.shapeFlag & 128) return c.suspense.next();
      const u = v(c.anchor || c.el),
        p = u && u[So];
      return p ? v(p) : u;
    };
  let bs = !1;
  const pn = (c, u, p) => {
      let b;
      c == null
        ? u._vnode && (Ae(u._vnode, null, null, !0), (b = u._vnode.component))
        : P(u._vnode || null, c, u, null, null, null, p),
        (u._vnode = c),
        bs || ((bs = !0), Sn(b), Rr(), (bs = !1));
    },
    yt = {
      p: P,
      um: Ae,
      m: tt,
      r: hn,
      mt: le,
      mc: me,
      pc: q,
      pbc: U,
      n: Wt,
      o: e,
    };
  return { render: pn, hydrate: void 0, createApp: ko(pn) };
}
function Ms({ type: e, props: t }, s) {
  return (s === "svg" && e === "foreignObject") ||
    (s === "mathml" &&
      e === "annotation-xml" &&
      t &&
      t.encoding &&
      t.encoding.includes("html"))
    ? void 0
    : s;
}
function nt({ effect: e, job: t }, s) {
  s ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function ll(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function fi(e, t, s = !1) {
  const n = e.children,
    r = t.children;
  if (L(n) && L(r))
    for (let i = 0; i < n.length; i++) {
      const o = n[i];
      let l = r[i];
      l.shapeFlag & 1 &&
        !l.dynamicChildren &&
        ((l.patchFlag <= 0 || l.patchFlag === 32) &&
          ((l = r[i] = We(r[i])), (l.el = o.el)),
        !s && l.patchFlag !== -2 && fi(o, l)),
        l.type === _s &&
          (l.patchFlag === -1 && (l = r[i] = We(l)), (l.el = o.el)),
        l.type === he && !l.el && (l.el = o.el);
    }
}
function cl(e) {
  const t = e.slice(),
    s = [0];
  let n, r, i, o, l;
  const f = e.length;
  for (n = 0; n < f; n++) {
    const d = e[n];
    if (d !== 0) {
      if (((r = s[s.length - 1]), e[r] < d)) {
        (t[n] = r), s.push(n);
        continue;
      }
      for (i = 0, o = s.length - 1; i < o; )
        (l = (i + o) >> 1), e[s[l]] < d ? (i = l + 1) : (o = l);
      d < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), (s[i] = n));
    }
  }
  for (i = s.length, o = s[i - 1]; i-- > 0; ) (s[i] = o), (o = t[o]);
  return s;
}
function ai(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : ai(t);
}
function Fn(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ui(e) {
  if (e.placeholder) return e.placeholder;
  const t = e.component;
  return t ? ui(t.subTree) : null;
}
const di = (e) => e.__isSuspense;
function fl(e, t) {
  t && t.pendingBranch
    ? L(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : _o(e);
}
const xe = Symbol.for("v-fgt"),
  _s = Symbol.for("v-txt"),
  he = Symbol.for("v-cmt"),
  Zt = Symbol.for("v-stc"),
  It = [];
let ye = null;
function zt(e = !1) {
  It.push((ye = e ? null : []));
}
function al() {
  It.pop(), (ye = It[It.length - 1] || null);
}
let Ht = 1;
function rs(e, t = !1) {
  (Ht += e), e < 0 && ye && t && (ye.hasOnce = !0);
}
function hi(e) {
  return (
    (e.dynamicChildren = Ht > 0 ? ye || ht : null),
    al(),
    Ht > 0 && ye && ye.push(e),
    e
  );
}
function Os(e, t, s, n, r, i) {
  return hi(E(e, t, s, n, r, i, !0));
}
function ul(e, t, s, n, r) {
  return hi(ge(e, t, s, n, r, !0));
}
function is(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function lt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const pi = ({ key: e }) => e ?? null,
  Qt = ({ ref: e, ref_key: t, ref_for: s }) => (
    typeof e == "number" && (e = "" + e),
    e != null
      ? ee(e) || fe(e) || F(e)
        ? { i: He, r: e, k: t, f: !!s }
        : e
      : null
  );
function E(
  e,
  t = null,
  s = null,
  n = 0,
  r = null,
  i = e === xe ? 0 : 1,
  o = !1,
  l = !1
) {
  const f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && pi(t),
    ref: t && Qt(t),
    scopeId: Dr,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: He,
  };
  return (
    l
      ? (un(f, s), i & 128 && e.normalize(f))
      : s && (f.shapeFlag |= ee(s) ? 8 : 16),
    Ht > 0 &&
      !o &&
      ye &&
      (f.patchFlag > 0 || i & 6) &&
      f.patchFlag !== 32 &&
      ye.push(f),
    f
  );
}
const ge = dl;
function dl(e, t = null, s = null, n = 0, r = null, i = !1) {
  if (((!e || e === Do) && (e = he), is(e))) {
    const l = Xe(e, t, !0);
    return (
      s && un(l, s),
      Ht > 0 &&
        !i &&
        ye &&
        (l.shapeFlag & 6 ? (ye[ye.indexOf(e)] = l) : ye.push(l)),
      (l.patchFlag = -2),
      l
    );
  }
  if ((Tl(e) && (e = e.__vccOpts), t)) {
    t = hl(t);
    let { class: l, style: f } = t;
    l && !ee(l) && (t.class = us(l)),
      V(f) && (on(f) && !L(f) && (f = re({}, f)), (t.style = Zs(f)));
  }
  const o = ee(e) ? 1 : di(e) ? 128 : Br(e) ? 64 : V(e) ? 4 : F(e) ? 2 : 0;
  return E(e, t, s, n, r, o, i, !0);
}
function hl(e) {
  return e ? (on(e) || ni(e) ? re({}, e) : e) : null;
}
function Xe(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: o, children: l, transition: f } = e,
    d = t ? gl(r || {}, t) : r,
    a = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: d,
      key: d && pi(d),
      ref:
        t && t.ref
          ? s && i
            ? L(i)
              ? i.concat(Qt(t))
              : [i, Qt(t)]
            : Qt(t)
          : i,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: l,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== xe ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: f,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && Xe(e.ssContent),
      ssFallback: e.ssFallback && Xe(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
    };
  return f && n && Dt(a, f.clone(a)), a;
}
function pl(e = " ", t = 0) {
  return ge(_s, null, e, t);
}
function Jt(e, t) {
  const s = ge(Zt, null, e);
  return (s.staticCount = t), s;
}
function gi(e = "", t = !1) {
  return t ? (zt(), ul(he, null, e)) : ge(he, null, e);
}
function Ne(e) {
  return e == null || typeof e == "boolean"
    ? ge(he)
    : L(e)
    ? ge(xe, null, e.slice())
    : is(e)
    ? We(e)
    : ge(_s, null, String(e));
}
function We(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : Xe(e);
}
function un(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null) t = null;
  else if (L(t)) s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), un(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !ni(t)
        ? (t._ctx = He)
        : r === 3 &&
          He &&
          (He.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    F(t)
      ? ((t = { default: t, _ctx: He }), (s = 32))
      : ((t = String(t)), n & 64 ? ((s = 16), (t = [pl(t)])) : (s = 8));
  (e.children = t), (e.shapeFlag |= s);
}
function gl(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = us([t.class, n.class]));
      else if (r === "style") t.style = Zs([t.style, n.style]);
      else if (ls(r)) {
        const i = t[r],
          o = n[r];
        o && i !== o && !(L(i) && i.includes(o))
          ? (t[r] = i ? [].concat(i, o) : o)
          : o == null && i == null && !cs(r) && (t[r] = o);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function Le(e, t, s, n = null) {
  Ee(e, t, 7, [s, n]);
}
const ml = Qr();
let _l = 0;
function bl(e, t, s) {
  const n = e.type,
    r = (t ? t.appContext : e.appContext) || ml,
    i = {
      uid: _l++,
      vnode: e,
      type: n,
      parent: t,
      appContext: r,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new Di(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(r.provides),
      ids: t ? t.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: ii(n, r),
      emitsOptions: Xr(n, r),
      emit: null,
      emitted: null,
      propsDefaults: Y,
      inheritAttrs: n.inheritAttrs,
      ctx: Y,
      data: Y,
      props: Y,
      attrs: Y,
      slots: Y,
      refs: Y,
      setupState: Y,
      setupContext: null,
      suspense: s,
      suspenseId: s ? s.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (i.ctx = { _: i }),
    (i.root = t ? t.root : i),
    (i.emit = Go.bind(null, i)),
    e.ce && e.ce(i),
    i
  );
}
let pe = null;
const mi = () => pe || He;
let os, ks;
{
  const e = as(),
    t = (s, n) => {
      let r;
      return (
        (r = e[s]) || (r = e[s] = []),
        r.push(n),
        (i) => {
          r.length > 1 ? r.forEach((o) => o(i)) : r[0](i);
        }
      );
    };
  (os = t("__VUE_INSTANCE_SETTERS__", (s) => (pe = s))),
    (ks = t("__VUE_SSR_SETTERS__", (s) => (jt = s)));
}
const Kt = (e) => {
    const t = pe;
    return (
      os(e),
      e.scope.on(),
      () => {
        e.scope.off(), os(t);
      }
    );
  },
  Rn = () => {
    pe && pe.scope.off(), os(null);
  };
function _i(e) {
  return e.vnode.shapeFlag & 4;
}
let jt = !1;
function yl(e, t = !1, s = !1) {
  t && ks(t);
  const { props: n, children: r } = e.vnode,
    i = _i(e);
  Xo(e, n, i, t), nl(e, r, s || t);
  const o = i ? vl(e, t) : void 0;
  return t && ks(!1), o;
}
function vl(e, t) {
  const s = e.type;
  (e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, jo));
  const { setup: n } = s;
  if (n) {
    qe();
    const r = (e.setupContext = n.length > 1 ? Sl(e) : null),
      i = Kt(e),
      o = Vt(n, e, 0, [e.props, r]),
      l = fr(o);
    if ((Ge(), i(), (l || e.sp) && !Pt(e) && qr(e), l)) {
      if ((o.then(Rn, Rn), t))
        return o
          .then((f) => {
            Nn(e, f);
          })
          .catch((f) => {
            hs(f, e, 0);
          });
      e.asyncDep = o;
    } else Nn(e, o);
  } else bi(e);
}
function Nn(e, t, s) {
  F(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : V(t) && (e.setupState = Lr(t)),
    bi(e);
}
function bi(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || je);
  {
    const r = Kt(e);
    qe();
    try {
      $o(e);
    } finally {
      Ge(), r();
    }
  }
}
const xl = {
  get(e, t) {
    return ce(e, "get", ""), e[t];
  },
};
function Sl(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, xl),
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function dn(e) {
  return e.exposed
    ? e.exposeProxy ||
        (e.exposeProxy = new Proxy(Lr(no(e.exposed)), {
          get(t, s) {
            if (s in t) return t[s];
            if (s in Lt) return Lt[s](e);
          },
          has(t, s) {
            return s in t || s in Lt;
          },
        }))
    : e.proxy;
}
function Tl(e) {
  return F(e) && "__vccOpts" in e;
}
const Cl = (e, t) => ao(e, t, jt);
function wl(e, t, s) {
  try {
    rs(-1);
    const n = arguments.length;
    return n === 2
      ? V(t) && !L(t)
        ? is(t)
          ? ge(e, null, [t])
          : ge(e, t)
        : ge(e, null, t)
      : (n > 3
          ? (s = Array.prototype.slice.call(arguments, 2))
          : n === 3 && is(s) && (s = [s]),
        ge(e, t, s));
  } finally {
    rs(1);
  }
}
const El = "3.5.34";
let qs;
const Dn = typeof window < "u" && window.trustedTypes;
if (Dn)
  try {
    qs = Dn.createPolicy("vue", { createHTML: (e) => e });
  } catch {}
const yi = qs ? (e) => qs.createHTML(e) : (e) => e,
  Al = "http://www.w3.org/2000/svg",
  Ml = "http://www.w3.org/1998/Math/MathML",
  Ue = typeof document < "u" ? document : null,
  Hn = Ue && Ue.createElement("template"),
  Ol = {
    insert: (e, t, s) => {
      t.insertBefore(e, s || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, s, n) => {
      const r =
        t === "svg"
          ? Ue.createElementNS(Al, e)
          : t === "mathml"
          ? Ue.createElementNS(Ml, e)
          : s
          ? Ue.createElement(e, { is: s })
          : Ue.createElement(e);
      return (
        e === "select" &&
          n &&
          n.multiple != null &&
          r.setAttribute("multiple", n.multiple),
        r
      );
    },
    createText: (e) => Ue.createTextNode(e),
    createComment: (e) => Ue.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => Ue.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, s, n, r, i) {
      const o = s ? s.previousSibling : t.lastChild;
      if (r && (r === i || r.nextSibling))
        for (
          ;
          t.insertBefore(r.cloneNode(!0), s),
            !(r === i || !(r = r.nextSibling));

        );
      else {
        Hn.innerHTML = yi(
          n === "svg"
            ? `<svg>${e}</svg>`
            : n === "mathml"
            ? `<math>${e}</math>`
            : e
        );
        const l = Hn.content;
        if (n === "svg" || n === "mathml") {
          const f = l.firstChild;
          for (; f.firstChild; ) l.appendChild(f.firstChild);
          l.removeChild(f);
        }
        t.insertBefore(l, s);
      }
      return [
        o ? o.nextSibling : t.firstChild,
        s ? s.previousSibling : t.lastChild,
      ];
    },
  },
  Ze = "transition",
  Tt = "animation",
  $t = Symbol("_vtc"),
  vi = {
    name: String,
    type: String,
    css: { type: Boolean, default: !0 },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String,
  },
  Pl = re({}, Vr, vi),
  Ll = (e) => ((e.displayName = "Transition"), (e.props = Pl), e),
  Il = Ll((e, { slots: t }) => wl(wo, Fl(e), t)),
  rt = (e, t = []) => {
    L(e) ? e.forEach((s) => s(...t)) : e && e(...t);
  },
  jn = (e) => (e ? (L(e) ? e.some((t) => t.length > 1) : e.length > 1) : !1);
function Fl(e) {
  const t = {};
  for (const w in e) w in vi || (t[w] = e[w]);
  if (e.css === !1) return t;
  const {
      name: s = "v",
      type: n,
      duration: r,
      enterFromClass: i = `${s}-enter-from`,
      enterActiveClass: o = `${s}-enter-active`,
      enterToClass: l = `${s}-enter-to`,
      appearFromClass: f = i,
      appearActiveClass: d = o,
      appearToClass: a = l,
      leaveFromClass: h = `${s}-leave-from`,
      leaveActiveClass: v = `${s}-leave-active`,
      leaveToClass: C = `${s}-leave-to`,
    } = e,
    R = Rl(r),
    P = R && R[0],
    Z = R && R[1],
    {
      onBeforeEnter: K,
      onEnter: D,
      onEnterCancelled: $,
      onLeave: M,
      onLeaveCancelled: W,
      onBeforeAppear: se = K,
      onAppear: ae = D,
      onAppearCancelled: me = $,
    } = t,
    N = (w, z, le, Be) => {
      (w._enterCancelled = Be), it(w, z ? a : l), it(w, z ? d : o), le && le();
    },
    U = (w, z) => {
      (w._isLeaving = !1), it(w, h), it(w, C), it(w, v), z && z();
    },
    Q = (w) => (z, le) => {
      const Be = w ? ae : D,
        ne = () => N(z, w, le);
      rt(Be, [z, ne]),
        $n(() => {
          it(z, w ? f : i), Ke(z, w ? a : l), jn(Be) || Bn(z, n, P, ne);
        });
    };
  return re(t, {
    onBeforeEnter(w) {
      rt(K, [w]), Ke(w, i), Ke(w, o);
    },
    onBeforeAppear(w) {
      rt(se, [w]), Ke(w, f), Ke(w, d);
    },
    onEnter: Q(!1),
    onAppear: Q(!0),
    onLeave(w, z) {
      w._isLeaving = !0;
      const le = () => U(w, z);
      Ke(w, h),
        w._enterCancelled ? (Ke(w, v), Un(w)) : (Un(w), Ke(w, v)),
        $n(() => {
          w._isLeaving && (it(w, h), Ke(w, C), jn(M) || Bn(w, n, Z, le));
        }),
        rt(M, [w, le]);
    },
    onEnterCancelled(w) {
      N(w, !1, void 0, !0), rt($, [w]);
    },
    onAppearCancelled(w) {
      N(w, !0, void 0, !0), rt(me, [w]);
    },
    onLeaveCancelled(w) {
      U(w), rt(W, [w]);
    },
  });
}
function Rl(e) {
  if (e == null) return null;
  if (V(e)) return [Ps(e.enter), Ps(e.leave)];
  {
    const t = Ps(e);
    return [t, t];
  }
}
function Ps(e) {
  return Mi(e);
}
function Ke(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.add(s)),
    (e[$t] || (e[$t] = new Set())).add(t);
}
function it(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.remove(n));
  const s = e[$t];
  s && (s.delete(t), s.size || (e[$t] = void 0));
}
function $n(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Nl = 0;
function Bn(e, t, s, n) {
  const r = (e._endId = ++Nl),
    i = () => {
      r === e._endId && n();
    };
  if (s != null) return setTimeout(i, s);
  const { type: o, timeout: l, propCount: f } = Dl(e, t);
  if (!o) return n();
  const d = o + "end";
  let a = 0;
  const h = () => {
      e.removeEventListener(d, v), i();
    },
    v = (C) => {
      C.target === e && ++a >= f && h();
    };
  setTimeout(() => {
    a < f && h();
  }, l + 1),
    e.addEventListener(d, v);
}
function Dl(e, t) {
  const s = window.getComputedStyle(e),
    n = (R) => (s[R] || "").split(", "),
    r = n(`${Ze}Delay`),
    i = n(`${Ze}Duration`),
    o = Vn(r, i),
    l = n(`${Tt}Delay`),
    f = n(`${Tt}Duration`),
    d = Vn(l, f);
  let a = null,
    h = 0,
    v = 0;
  t === Ze
    ? o > 0 && ((a = Ze), (h = o), (v = i.length))
    : t === Tt
    ? d > 0 && ((a = Tt), (h = d), (v = f.length))
    : ((h = Math.max(o, d)),
      (a = h > 0 ? (o > d ? Ze : Tt) : null),
      (v = a ? (a === Ze ? i.length : f.length) : 0));
  const C =
    a === Ze &&
    /\b(?:transform|all)(?:,|$)/.test(n(`${Ze}Property`).toString());
  return { type: a, timeout: h, propCount: v, hasTransform: C };
}
function Vn(e, t) {
  for (; e.length < t.length; ) e = e.concat(e);
  return Math.max(...t.map((s, n) => Kn(s) + Kn(e[n])));
}
function Kn(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Un(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Hl(e, t, s) {
  const n = e[$t];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : s
      ? e.setAttribute("class", t)
      : (e.className = t);
}
const Wn = Symbol("_vod"),
  jl = Symbol("_vsh"),
  $l = Symbol(""),
  Bl = /(?:^|;)\s*display\s*:/;
function Vl(e, t, s) {
  const n = e.style,
    r = ee(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (ee(t))
        for (const o of t.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          s[l] == null && wt(n, l, "");
        }
      else for (const o in t) s[o] == null && wt(n, o, "");
    for (const o in s) {
      o === "display" && (i = !0);
      const l = s[o];
      l != null
        ? Ul(e, o, !ee(t) && t ? t[o] : void 0, l) || wt(n, o, l)
        : wt(n, o, "");
    }
  } else if (r) {
    if (t !== s) {
      const o = n[$l];
      o && (s += ";" + o), (n.cssText = s), (i = Bl.test(s));
    }
  } else t && e.removeAttribute("style");
  Wn in e && ((e[Wn] = i ? n.display : ""), e[jl] && (n.display = "none"));
}
const kn = /\s*!important$/;
function wt(e, t, s) {
  if (L(s)) s.forEach((n) => wt(e, t, n));
  else if ((s == null && (s = ""), t.startsWith("--"))) e.setProperty(t, s);
  else {
    const n = Kl(e, t);
    kn.test(s)
      ? e.setProperty(at(n), s.replace(kn, ""), "important")
      : (e[n] = s);
  }
}
const qn = ["Webkit", "Moz", "ms"],
  Ls = {};
function Kl(e, t) {
  const s = Ls[t];
  if (s) return s;
  let n = Te(t);
  if (n !== "filter" && n in e) return (Ls[t] = n);
  n = dr(n);
  for (let r = 0; r < qn.length; r++) {
    const i = qn[r] + n;
    if (i in e) return (Ls[t] = i);
  }
  return t;
}
function Ul(e, t, s, n) {
  return (
    e.tagName === "TEXTAREA" &&
    (t === "width" || t === "height") &&
    ee(n) &&
    s === n
  );
}
const Gn = "http://www.w3.org/1999/xlink";
function Jn(e, t, s, n, r, i = Ri(t)) {
  n && t.startsWith("xlink:")
    ? s == null
      ? e.removeAttributeNS(Gn, t.slice(6, t.length))
      : e.setAttributeNS(Gn, t, s)
    : s == null || (i && !pr(s))
    ? e.removeAttribute(t)
    : e.setAttribute(t, i ? "" : $e(s) ? String(s) : s);
}
function Yn(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? yi(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value,
      f = s == null ? (e.type === "checkbox" ? "on" : "") : String(s);
    (l !== f || !("_value" in e)) && (e.value = f),
      s == null && e.removeAttribute(t),
      (e._value = s);
    return;
  }
  let o = !1;
  if (s === "" || s == null) {
    const l = typeof e[t];
    l === "boolean"
      ? (s = pr(s))
      : s == null && l === "string"
      ? ((s = ""), (o = !0))
      : l === "number" && ((s = 0), (o = !0));
  }
  try {
    e[t] = s;
  } catch {}
  o && e.removeAttribute(r || t);
}
function Wl(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function kl(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Zn = Symbol("_vei");
function ql(e, t, s, n, r = null) {
  const i = e[Zn] || (e[Zn] = {}),
    o = i[t];
  if (n && o) o.value = n;
  else {
    const [l, f] = Gl(t);
    if (n) {
      const d = (i[t] = Zl(n, r));
      Wl(e, l, d, f);
    } else o && (kl(e, l, o, f), (i[t] = void 0));
  }
}
const zn = /(?:Once|Passive|Capture)$/;
function Gl(e) {
  let t;
  if (zn.test(e)) {
    t = {};
    let n;
    for (; (n = e.match(zn)); )
      (e = e.slice(0, e.length - n[0].length)), (t[n[0].toLowerCase()] = !0);
  }
  return [e[2] === ":" ? e.slice(3) : at(e.slice(2)), t];
}
let Is = 0;
const Jl = Promise.resolve(),
  Yl = () => Is || (Jl.then(() => (Is = 0)), (Is = Date.now()));
function Zl(e, t) {
  const s = (n) => {
    if (!n._vts) n._vts = Date.now();
    else if (n._vts <= s.attached) return;
    Ee(zl(n, s.value), t, 5, [n]);
  };
  return (s.value = e), (s.attached = Yl()), s;
}
function zl(e, t) {
  if (L(t)) {
    const s = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        s.call(e), (e._stopped = !0);
      }),
      t.map((n) => (r) => !r._stopped && n && n(r))
    );
  } else return t;
}
const Qn = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  Ql = (e, t, s, n, r, i) => {
    const o = r === "svg";
    t === "class"
      ? Hl(e, n, o)
      : t === "style"
      ? Vl(e, s, n)
      : ls(t)
      ? cs(t) || ql(e, t, s, n, i)
      : (
          t[0] === "."
            ? ((t = t.slice(1)), !0)
            : t[0] === "^"
            ? ((t = t.slice(1)), !1)
            : Xl(e, t, n, o)
        )
      ? (Yn(e, t, n),
        !e.tagName.includes("-") &&
          (t === "value" || t === "checked" || t === "selected") &&
          Jn(e, t, n, o, i, t !== "value"))
      : e._isVueCE &&
        (ec(e, t) || (e._def.__asyncLoader && (/[A-Z]/.test(t) || !ee(n))))
      ? Yn(e, Te(t), n, i, t)
      : (t === "true-value"
          ? (e._trueValue = n)
          : t === "false-value" && (e._falseValue = n),
        Jn(e, t, n, o));
  };
function Xl(e, t, s, n) {
  if (n)
    return !!(
      t === "innerHTML" ||
      t === "textContent" ||
      (t in e && Qn(t) && F(s))
    );
  if (
    t === "spellcheck" ||
    t === "draggable" ||
    t === "translate" ||
    t === "autocorrect" ||
    (t === "sandbox" && e.tagName === "IFRAME") ||
    t === "form" ||
    (t === "list" && e.tagName === "INPUT") ||
    (t === "type" && e.tagName === "TEXTAREA")
  )
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Qn(t) && ee(s) ? !1 : t in e;
}
function ec(e, t) {
  const s = e._def.props;
  if (!s) return !1;
  const n = Te(t);
  return Array.isArray(s)
    ? s.some((r) => Te(r) === n)
    : Object.keys(s).some((r) => Te(r) === n);
}
const tc = re({ patchProp: Ql }, Ol);
let Xn;
function sc() {
  return Xn || (Xn = il(tc));
}
const nc = (...e) => {
  const t = sc().createApp(...e),
    { mount: s } = t;
  return (
    (t.mount = (n) => {
      const r = ic(n);
      if (!r) return;
      const i = t._component;
      !F(i) && !i.render && !i.template && (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = "");
      const o = s(r, !1, rc(r));
      return (
        r instanceof Element &&
          (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")),
        o
      );
    }),
    t
  );
};
function rc(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ic(e) {
  return ee(e) ? document.querySelector(e) : e;
}
const Fs = "/assets/favicon.png",
  oc = "/assets/logo.png",
  lc = "/assets/video.mp4",
  cc = "/assets/logo2.jpg",
  er = "/assets/mama-gallery-1.jpg",
  tr = "/assets/mama-gallery-2.jpg",
  sr = "/assets/mama-gallery-3.jpg",
  nr = "/assets/mama-gallery-4.jpg",
  rr = "/assets/mama-gallery-5.jpg",
  ir = "/assets/mama-gallery-6.jpg",
  or = "/assets/mama-gallery-7.jpg",
  fc = { key: 0, class: "site-loader", "aria-label": "Mama loading" },
  ac = { class: "navbar", "aria-label": "Main navigation" },
  uc = { class: "nav-links" },
  dc = ["href"],
  hc = { id: "home", class: "hero-section" },
  pc = { class: "hero-copy" },
  gc = { class: "hero-socials", "aria-label": "Mama social links" },
  mc = ["href"],
  _c = ["href"],
  bc = { class: "hero-actions" },
  yc = ["href"],
  vc = ["href"],
  xc = { id: "social", class: "social-section" },
  Sc = { class: "social-actions" },
  Tc = ["href"],
  Cc = ["href"],
  wc = { class: "mama-footer", "aria-label": "Mama footer" },
  Ec = { class: "footer-bottom" },
  Ac = { class: "footer-socials", "aria-label": "Mama footer social links" },
  Mc = ["href"],
  Oc = ["href"],
  Pc = {
    __name: "App",
    setup(e) {
      const t = ro(!0),
        s = {
          telegram: "https://t.me/mamasolportal",
          twitter: "https://x.com/mama_onsol",
          contract: "DE2bhKYeUFqCy2ohJ492YizLsNSHcpMo2Qynv3Gepump",
          pumpFun:
            "https://pump.fun/coin/DE2bhKYeUFqCy2ohJ492YizLsNSHcpMo2Qynv3Gepump",
          solscan:
            "https://solscan.io/token/DE2bhKYeUFqCy2ohJ492YizLsNSHcpMo2Qynv3Gepump",
        };
      cn(() => {
        window.setTimeout(() => {
          t.value = !1;
        }, 2e3);
      });
      const n = [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Social", href: "#social" },
      ];
      return (r, i) => (
        zt(),
        Os(
          xe,
          null,
          [
            ge(
              Il,
              { name: "loader" },
              {
                default: Hr(() => [
                  t.value
                    ? (zt(),
                      Os("div", fc, [
                        ...(i[0] ||
                          (i[0] = [
                            E("img", { src: Fs, alt: "Mama" }, null, -1),
                          ])),
                      ]))
                    : gi("", !0),
                ]),
                _: 1,
              }
            ),
            E(
              "main",
              { class: us({ "site-ready": !t.value }) },
              [
                E("nav", ac, [
                  i[1] ||
                    (i[1] = E(
                      "a",
                      {
                        class: "brand-mark",
                        href: "#home",
                        "aria-label": "Mama home",
                      },
                      [E("img", { src: Fs, alt: "" }), E("span", null, "Mama")],
                      -1
                    )),
                  E("div", uc, [
                    (zt(),
                    Os(
                      xe,
                      null,
                      Ho(n, (o) =>
                        E(
                          "a",
                          { key: o.label, href: o.href },
                          Rs(o.label),
                          9,
                          dc
                        )
                      ),
                      64
                    )),
                  ]),
                ]),
                E("section", hc, [
                  E("div", pc, [
                    i[6] ||
                      (i[6] = Jt(
                        '<h1 class="hero-title" aria-label="Mama"><span data-letter="M" style="--letter-delay:0ms;">M</span><span data-letter="a" style="--letter-delay:130ms;">a</span><span data-letter="m" style="--letter-delay:260ms;">m</span><span data-letter="a" style="--letter-delay:390ms;">a</span></h1>',
                        1
                      )),
                    E("div", gc, [
                      E(
                        "a",
                        {
                          href: s.telegram,
                          target: "_blank",
                          rel: "noreferrer",
                          "aria-label": "Telegram",
                        },
                        [
                          ...(i[2] ||
                            (i[2] = [
                              E(
                                "svg",
                                { viewBox: "0 0 24 24", "aria-hidden": "true" },
                                [
                                  E("path", {
                                    d: "M21.8 4.3 18.5 20c-.2 1-.8 1.2-1.6.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.8 1.8 12.3c-1-.3-1-1 .2-1.4L20.3 3.8c.9-.3 1.7.2 1.5.5Z",
                                  }),
                                ],
                                -1
                              ),
                            ])),
                        ],
                        8,
                        mc
                      ),
                      E(
                        "a",
                        {
                          href: s.twitter,
                          target: "_blank",
                          rel: "noreferrer",
                          "aria-label": "Twitter",
                        },
                        [
                          ...(i[3] ||
                            (i[3] = [
                              E(
                                "svg",
                                { viewBox: "0 0 24 24", "aria-hidden": "true" },
                                [
                                  E("path", {
                                    d: "M18.9 2h3.3l-7.2 8.2L23.5 22h-6.6l-5.2-6.8L5.8 22H2.5l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2Zm-1.2 17.9h1.8L7.8 4H5.9l11.8 15.9Z",
                                  }),
                                ],
                                -1
                              ),
                            ])),
                        ],
                        8,
                        _c
                      ),
                    ]),
                    i[7] ||
                      (i[7] = E(
                        "p",
                        { class: "tagline" },
                        " The mother of memes: raising the wildest family on-chain, serving green candles, and sending paper hands to bed early. ",
                        -1
                      )),
                    E("div", bc, [
                      i[4] ||
                        (i[4] = E(
                          "a",
                          { class: "primary-action", href: "#social" },
                          "Join the family",
                          -1
                        )),
                      E(
                        "a",
                        {
                          class: "secondary-action",
                          href: s.pumpFun,
                          target: "_blank",
                          rel: "noreferrer",
                        },
                        "Buy",
                        8,
                        yc
                      ),
                    ]),
                    E(
                      "a",
                      {
                        class: "contract-strip",
                        href: s.solscan,
                        target: "_blank",
                        rel: "noreferrer",
                        "aria-label": "Mama contract address on Solscan",
                      },
                      [
                        i[5] || (i[5] = E("span", null, "CA", -1)),
                        E("strong", null, Rs(s.contract), 1),
                      ],
                      8,
                      vc
                    ),
                  ]),
                  i[8] ||
                    (i[8] = E(
                      "div",
                      {
                        class: "hero-art",
                        "aria-label": "Mama character artwork",
                      },
                      [
                        E("img", {
                          class: "hero-logo",
                          src: oc,
                          alt: "Mama character",
                        }),
                      ],
                      -1
                    )),
                ]),
                i[16] ||
                  (i[16] = Jt(
                    '<section id="about" class="about-section"><div class="section-heading"><p class="eyebrow">About</p><h2>Mother knows the market.</h2></div><div class="about-grid"><article><span>01</span><h3>Soft face, sharp hands</h3><p>Mama smiles like everything is fine while the timeline argues, the candles jump, and the weak hands ask for permission to leave.</p></article><article><span>02</span><h3>Made for the raid</h3><p>Clean visuals, loud energy, and a name simple enough to move through chats before the chart even catches its breath.</p></article><article><span>03</span><h3>Pump.fun born</h3><p>Mama starts fast, grows louder with the family, and turns every green candle into one more reason to call home.</p></article></div></section>',
                    1
                  )),
                i[17] ||
                  (i[17] = E(
                    "section",
                    { class: "motion-section" },
                    [
                      E("div", { class: "video-wrap" }, [
                        E("video", {
                          src: lc,
                          autoplay: "",
                          muted: "",
                          loop: "",
                          playsinline: "",
                          poster: cc,
                        }),
                      ]),
                      E("div", { class: "motion-copy" }, [
                        E("p", { class: "eyebrow" }, "Meme transmission"),
                        E("h2", null, "Mama runs the house."),
                        E(
                          "p",
                          null,
                          "Every meme has a family tree. Mama sits at the top with a calm smile, a loud crew, and a green candle waiting for whoever arrives late."
                        ),
                      ]),
                    ],
                    -1
                  )),
                E("section", xc, [
                  i[11] ||
                    (i[11] = E(
                      "div",
                      null,
                      [
                        E("p", { class: "eyebrow" }, "Social"),
                        E(
                          "h2",
                          null,
                          "Mama is calling. Pick up before the candle does."
                        ),
                      ],
                      -1
                    )),
                  E("div", Sc, [
                    E(
                      "a",
                      {
                        href: s.telegram,
                        target: "_blank",
                        rel: "noreferrer",
                        "aria-label": "Telegram",
                      },
                      [
                        ...(i[9] ||
                          (i[9] = [
                            E(
                              "svg",
                              { viewBox: "0 0 24 24", "aria-hidden": "true" },
                              [
                                E("path", {
                                  d: "M21.8 4.3 18.5 20c-.2 1-.8 1.2-1.6.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.8 1.8 12.3c-1-.3-1-1 .2-1.4L20.3 3.8c.9-.3 1.7.2 1.5.5Z",
                                }),
                              ],
                              -1
                            ),
                            E("span", null, "Telegram", -1),
                          ])),
                      ],
                      8,
                      Tc
                    ),
                    E(
                      "a",
                      {
                        href: s.twitter,
                        target: "_blank",
                        rel: "noreferrer",
                        "aria-label": "Twitter",
                      },
                      [
                        ...(i[10] ||
                          (i[10] = [
                            E(
                              "svg",
                              { viewBox: "0 0 24 24", "aria-hidden": "true" },
                              [
                                E("path", {
                                  d: "M18.9 2h3.3l-7.2 8.2L23.5 22h-6.6l-5.2-6.8L5.8 22H2.5l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2Zm-1.2 17.9h1.8L7.8 4H5.9l11.8 15.9Z",
                                }),
                              ],
                              -1
                            ),
                            E("span", null, "Twitter", -1),
                          ])),
                      ],
                      8,
                      Cc
                    ),
                  ]),
                ]),
                E("footer", wc, [
                  i[15] ||
                    (i[15] = Jt(
                      '<div class="marquee-window"><div class="marquee-track"><img src="' +
                        er +
                        '" alt=""><img src="' +
                        tr +
                        '" alt=""><img src="' +
                        sr +
                        '" alt=""><img src="' +
                        nr +
                        '" alt=""><img src="' +
                        rr +
                        '" alt=""><img src="' +
                        ir +
                        '" alt=""><img src="' +
                        or +
                        '" alt=""><img src="' +
                        er +
                        '" alt=""><img src="' +
                        tr +
                        '" alt=""><img src="' +
                        sr +
                        '" alt=""><img src="' +
                        nr +
                        '" alt=""><img src="' +
                        rr +
                        '" alt=""><img src="' +
                        ir +
                        '" alt=""><img src="' +
                        or +
                        '" alt=""></div></div>',
                      1
                    )),
                  E("div", Ec, [
                    i[14] ||
                      (i[14] = Jt(
                        '<a class="footer-brand" href="#home" aria-label="Mama home"><img src="' +
                          Fs +
                          '" alt=""><span>Mama</span></a><p>The mother of memes is keeping the house loud.</p><div class="footer-links"><a href="#home">Home</a><a href="#about">About</a><a href="#social">Social</a></div>',
                        3
                      )),
                    E("div", Ac, [
                      E(
                        "a",
                        {
                          href: s.telegram,
                          target: "_blank",
                          rel: "noreferrer",
                          "aria-label": "Telegram",
                        },
                        [
                          ...(i[12] ||
                            (i[12] = [
                              E(
                                "svg",
                                { viewBox: "0 0 24 24", "aria-hidden": "true" },
                                [
                                  E("path", {
                                    d: "M21.8 4.3 18.5 20c-.2 1-.8 1.2-1.6.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.8 1.8 12.3c-1-.3-1-1 .2-1.4L20.3 3.8c.9-.3 1.7.2 1.5.5Z",
                                  }),
                                ],
                                -1
                              ),
                            ])),
                        ],
                        8,
                        Mc
                      ),
                      E(
                        "a",
                        {
                          href: s.twitter,
                          target: "_blank",
                          rel: "noreferrer",
                          "aria-label": "Twitter",
                        },
                        [
                          ...(i[13] ||
                            (i[13] = [
                              E(
                                "svg",
                                { viewBox: "0 0 24 24", "aria-hidden": "true" },
                                [
                                  E("path", {
                                    d: "M18.9 2h3.3l-7.2 8.2L23.5 22h-6.6l-5.2-6.8L5.8 22H2.5l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2Zm-1.2 17.9h1.8L7.8 4H5.9l11.8 15.9Z",
                                  }),
                                ],
                                -1
                              ),
                            ])),
                        ],
                        8,
                        Oc
                      ),
                    ]),
                  ]),
                ]),
              ],
              2
            ),
          ],
          64
        )
      );
    },
  };
nc(Pc).mount("#app");
