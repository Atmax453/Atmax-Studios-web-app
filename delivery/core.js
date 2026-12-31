/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
!(function(t, e) {
  "object" == typeof exports && "undefined" != typeof module ? e(exports) : "function" == typeof define && define.amd ? define(["exports"], e) : e((t = "undefined" != typeof globalThis ? globalThis : t || self).leaflet = {});
})(this, function(t) {
  "use strict";
  function l(t2) {
    for (var e2, i2, n2 = 1, o2 = arguments.length; n2 < o2; n2++) for (e2 in i2 = arguments[n2]) t2[e2] = i2[e2];
    return t2;
  }
  var R = Object.create || function(t2) {
    return N.prototype = t2, new N();
  };
  function N() {
  }
  function a(t2, e2) {
    var i2, n2 = Array.prototype.slice;
    return t2.bind ? t2.bind.apply(t2, n2.call(arguments, 1)) : (i2 = n2.call(arguments, 2), function() {
      return t2.apply(e2, i2.length ? i2.concat(n2.call(arguments)) : arguments);
    });
  }
  var D = 0;
  function h(t2) {
    return "_leaflet_id" in t2 || (t2._leaflet_id = ++D), t2._leaflet_id;
  }
  function j(t2, e2, i2) {
    var n2, o2, s2 = function() {
      n2 = false, o2 && (r2.apply(i2, o2), o2 = false);
    }, r2 = function() {
      n2 ? o2 = arguments : (t2.apply(i2, arguments), setTimeout(s2, e2), n2 = true);
    };
    return r2;
  }
  function H(t2, e2, i2) {
    var n2 = e2[1], e2 = e2[0], o2 = n2 - e2;
    return t2 === n2 && i2 ? t2 : ((t2 - e2) % o2 + o2) % o2 + e2;
  }
  function u() {
    return false;
  }
  function i(t2, e2) {
    return false === e2 ? t2 : (e2 = Math.pow(10, void 0 === e2 ? 6 : e2), Math.round(t2 * e2) / e2);
  }
  function W(t2) {
    return t2.trim ? t2.trim() : t2.replace(/^\s+|\s+$/g, "");
  }
  function F(t2) {
    return W(t2).split(/\s+/);
  }
  function c(t2, e2) {
    for (var i2 in Object.prototype.hasOwnProperty.call(t2, "options") || (t2.options = t2.options ? R(t2.options) : {}), e2) t2.options[i2] = e2[i2];
    return t2.options;
  }
  function U(t2, e2, i2) {
    var n2, o2 = [];
    for (n2 in t2) o2.push(encodeURIComponent(i2 ? n2.toUpperCase() : n2) + "=" + encodeURIComponent(t2[n2]));
    return (e2 && -1 !== e2.indexOf("?") ? "&" : "?") + o2.join("&");
  }
  var V = /\{ *([\w_ -]+) *\}/g;
  function q(t2, i2) {
    return t2.replace(V, function(t3, e2) {
      e2 = i2[e2];
      if (void 0 === e2) throw new Error("No value provided for variable " + t3);
      return e2 = "function" == typeof e2 ? e2(i2) : e2;
    });
  }
  var d = Array.isArray || function(t2) {
    return "[object Array]" === Object.prototype.toString.call(t2);
  };
  function G2(t2, e2) {
    for (var i2 = 0; i2 < t2.length; i2++) if (t2[i2] === e2) return i2;
    return -1;
  }
  var K = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  function Y(t2) {
    return window["webkit" + t2] || window["moz" + t2] || window["ms" + t2];
  }
  var X = 0;
  function J(t2) {
    var e2 = +/* @__PURE__ */ new Date(), i2 = Math.max(0, 16 - (e2 - X));
    return X = e2 + i2, window.setTimeout(t2, i2);
  }
  var $2 = window.requestAnimationFrame || Y("RequestAnimationFrame") || J, Q = window.cancelAnimationFrame || Y("CancelAnimationFrame") || Y("CancelRequestAnimationFrame") || function(t2) {
    window.clearTimeout(t2);
  };
  function x(t2, e2, i2) {
    if (!i2 || $2 !== J) return $2.call(window, a(t2, e2));
    t2.call(e2);
  }
  function r(t2) {
    t2 && Q.call(window, t2);
  }
  var tt = { __proto__: null, extend: l, create: R, bind: a, get lastId() {
    return D;
  }, stamp: h, throttle: j, wrapNum: H, falseFn: u, formatNum: i, trim: W, splitWords: F, setOptions: c, getParamString: U, template: q, isArray: d, indexOf: G2, emptyImageUrl: K, requestFn: $2, cancelFn: Q, requestAnimFrame: x, cancelAnimFrame: r };
  function et() {
  }
  et.extend = function(t2) {
    function e2() {
      c(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
    }
    var i2, n2 = e2.__super__ = this.prototype, o2 = R(n2);
    for (i2 in (o2.constructor = e2).prototype = o2, this) Object.prototype.hasOwnProperty.call(this, i2) && "prototype" !== i2 && "__super__" !== i2 && (e2[i2] = this[i2]);
    if (t2.statics && l(e2, t2.statics), t2.includes) {
      var s2 = t2.includes;
      if ("undefined" != typeof L && L && L.Mixin) {
        s2 = d(s2) ? s2 : [s2];
        for (var r2 = 0; r2 < s2.length; r2++) s2[r2] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
      }
      l.apply(null, [o2].concat(t2.includes));
    }
    return l(o2, t2), delete o2.statics, delete o2.includes, o2.options && (o2.options = n2.options ? R(n2.options) : {}, l(o2.options, t2.options)), o2._initHooks = [], o2.callInitHooks = function() {
      if (!this._initHooksCalled) {
        n2.callInitHooks && n2.callInitHooks.call(this), this._initHooksCalled = true;
        for (var t3 = 0, e3 = o2._initHooks.length; t3 < e3; t3++) o2._initHooks[t3].call(this);
      }
    }, e2;
  }, et.include = function(t2) {
    var e2 = this.prototype.options;
    return l(this.prototype, t2), t2.options && (this.prototype.options = e2, this.mergeOptions(t2.options)), this;
  }, et.mergeOptions = function(t2) {
    return l(this.prototype.options, t2), this;
  }, et.addInitHook = function(t2) {
    var e2 = Array.prototype.slice.call(arguments, 1), i2 = "function" == typeof t2 ? t2 : function() {
      this[t2].apply(this, e2);
    };
    return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(i2), this;
  };
  var e = { on: function(t2, e2, i2) {
    if ("object" == typeof t2) for (var n2 in t2) this._on(n2, t2[n2], e2);
    else for (var o2 = 0, s2 = (t2 = F(t2)).length; o2 < s2; o2++) this._on(t2[o2], e2, i2);
    return this;
  }, off: function(t2, e2, i2) {
    if (arguments.length) if ("object" == typeof t2) for (var n2 in t2) this._off(n2, t2[n2], e2);
    else {
      t2 = F(t2);
      for (var o2 = 1 === arguments.length, s2 = 0, r2 = t2.length; s2 < r2; s2++) o2 ? this._off(t2[s2]) : this._off(t2[s2], e2, i2);
    }
    else delete this._events;
    return this;
  }, _on: function(t2, e2, i2, n2) {
    "function" != typeof e2 ? console.warn("wrong listener type: " + typeof e2) : false === this._listens(t2, e2, i2) && (e2 = { fn: e2, ctx: i2 = i2 === this ? void 0 : i2 }, n2 && (e2.once = true), this._events = this._events || {}, this._events[t2] = this._events[t2] || [], this._events[t2].push(e2));
  }, _off: function(t2, e2, i2) {
    var n2, o2, s2;
    if (this._events && (n2 = this._events[t2])) if (1 === arguments.length) {
      if (this._firingCount) for (o2 = 0, s2 = n2.length; o2 < s2; o2++) n2[o2].fn = u;
      delete this._events[t2];
    } else "function" != typeof e2 ? console.warn("wrong listener type: " + typeof e2) : false !== (e2 = this._listens(t2, e2, i2)) && (i2 = n2[e2], this._firingCount && (i2.fn = u, this._events[t2] = n2 = n2.slice()), n2.splice(e2, 1));
  }, fire: function(t2, e2, i2) {
    if (this.listens(t2, i2)) {
      var n2 = l({}, e2, { type: t2, target: this, sourceTarget: e2 && e2.sourceTarget || this });
      if (this._events) {
        var o2 = this._events[t2];
        if (o2) {
          this._firingCount = this._firingCount + 1 || 1;
          for (var s2 = 0, r2 = o2.length; s2 < r2; s2++) {
            var a2 = o2[s2], h2 = a2.fn;
            a2.once && this.off(t2, h2, a2.ctx), h2.call(a2.ctx || this, n2);
          }
          this._firingCount--;
        }
      }
      i2 && this._propagateEvent(n2);
    }
    return this;
  }, listens: function(t2, e2, i2, n2) {
    "string" != typeof t2 && console.warn('"string" type argument expected');
    var o2 = e2, s2 = ("function" != typeof e2 && (n2 = !!e2, i2 = o2 = void 0), this._events && this._events[t2]);
    if (s2 && s2.length && false !== this._listens(t2, o2, i2)) return true;
    if (n2) {
      for (var r2 in this._eventParents) if (this._eventParents[r2].listens(t2, e2, i2, n2)) return true;
    }
    return false;
  }, _listens: function(t2, e2, i2) {
    if (this._events) {
      var n2 = this._events[t2] || [];
      if (!e2) return !!n2.length;
      i2 === this && (i2 = void 0);
      for (var o2 = 0, s2 = n2.length; o2 < s2; o2++) if (n2[o2].fn === e2 && n2[o2].ctx === i2) return o2;
    }
    return false;
  }, once: function(t2, e2, i2) {
    if ("object" == typeof t2) for (var n2 in t2) this._on(n2, t2[n2], e2, true);
    else for (var o2 = 0, s2 = (t2 = F(t2)).length; o2 < s2; o2++) this._on(t2[o2], e2, i2, true);
    return this;
  }, addEventParent: function(t2) {
    return this._eventParents = this._eventParents || {}, this._eventParents[h(t2)] = t2, this;
  }, removeEventParent: function(t2) {
    return this._eventParents && delete this._eventParents[h(t2)], this;
  }, _propagateEvent: function(t2) {
    for (var e2 in this._eventParents) this._eventParents[e2].fire(t2.type, l({ layer: t2.target, propagatedFrom: t2.target }, t2), true);
  } }, it = (e.addEventListener = e.on, e.removeEventListener = e.clearAllEventListeners = e.off, e.addOneTimeEventListener = e.once, e.fireEvent = e.fire, e.hasEventListeners = e.listens, et.extend(e));
  function p(t2, e2, i2) {
    this.x = i2 ? Math.round(t2) : t2, this.y = i2 ? Math.round(e2) : e2;
  }
  var nt = Math.trunc || function(t2) {
    return 0 < t2 ? Math.floor(t2) : Math.ceil(t2);
  };
  function m(t2, e2, i2) {
    return t2 instanceof p ? t2 : d(t2) ? new p(t2[0], t2[1]) : null == t2 ? t2 : "object" == typeof t2 && "x" in t2 && "y" in t2 ? new p(t2.x, t2.y) : new p(t2, e2, i2);
  }
  function f(t2, e2) {
    if (t2) for (var i2 = e2 ? [t2, e2] : t2, n2 = 0, o2 = i2.length; n2 < o2; n2++) this.extend(i2[n2]);
  }
  function _(t2, e2) {
    return !t2 || t2 instanceof f ? t2 : new f(t2, e2);
  }
  function s(t2, e2) {
    if (t2) for (var i2 = e2 ? [t2, e2] : t2, n2 = 0, o2 = i2.length; n2 < o2; n2++) this.extend(i2[n2]);
  }
  function g(t2, e2) {
    return t2 instanceof s ? t2 : new s(t2, e2);
  }
  function v(t2, e2, i2) {
    if (isNaN(t2) || isNaN(e2)) throw new Error("Invalid LatLng object: (" + t2 + ", " + e2 + ")");
    this.lat = +t2, this.lng = +e2, void 0 !== i2 && (this.alt = +i2);
  }
  function w(t2, e2, i2) {
    return t2 instanceof v ? t2 : d(t2) && "object" != typeof t2[0] ? 3 === t2.length ? new v(t2[0], t2[1], t2[2]) : 2 === t2.length ? new v(t2[0], t2[1]) : null : null == t2 ? t2 : "object" == typeof t2 && "lat" in t2 ? new v(t2.lat, "lng" in t2 ? t2.lng : t2.lon, t2.alt) : void 0 === e2 ? null : new v(t2, e2, i2);
  }
  p.prototype = { clone: function() {
    return new p(this.x, this.y);
  }, add: function(t2) {
    return this.clone()._add(m(t2));
  }, _add: function(t2) {
    return this.x += t2.x, this.y += t2.y, this;
  }, subtract: function(t2) {
    return this.clone()._subtract(m(t2));
  }, _subtract: function(t2) {
    return this.x -= t2.x, this.y -= t2.y, this;
  }, divideBy: function(t2) {
    return this.clone()._divideBy(t2);
  }, _divideBy: function(t2) {
    return this.x /= t2, this.y /= t2, this;
  }, multiplyBy: function(t2) {
    return this.clone()._multiplyBy(t2);
  }, _multiplyBy: function(t2) {
    return this.x *= t2, this.y *= t2, this;
  }, scaleBy: function(t2) {
    return new p(this.x * t2.x, this.y * t2.y);
  }, unscaleBy: function(t2) {
    return new p(this.x / t2.x, this.y / t2.y);
  }, round: function() {
    return this.clone()._round();
  }, _round: function() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }, floor: function() {
    return this.clone()._floor();
  }, _floor: function() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }, ceil: function() {
    return this.clone()._ceil();
  }, _ceil: function() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }, trunc: function() {
    return this.clone()._trunc();
  }, _trunc: function() {
    return this.x = nt(this.x), this.y = nt(this.y), this;
  }, distanceTo: function(t2) {
    var e2 = (t2 = m(t2)).x - this.x, t2 = t2.y - this.y;
    return Math.sqrt(e2 * e2 + t2 * t2);
  }, equals: function(t2) {
    return (t2 = m(t2)).x === this.x && t2.y === this.y;
  }, contains: function(t2) {
    return t2 = m(t2), Math.abs(t2.x) <= Math.abs(this.x) && Math.abs(t2.y) <= Math.abs(this.y);
  }, toString: function() {
    return "Point(" + i(this.x) + ", " + i(this.y) + ")";
  } }, f.prototype = { extend: function(t2) {
    var e2, i2;
    if (t2) {
      if (t2 instanceof p || "number" == typeof t2[0] || "x" in t2) e2 = i2 = m(t2);
      else if (e2 = (t2 = _(t2)).min, i2 = t2.max, !e2 || !i2) return this;
      this.min || this.max ? (this.min.x = Math.min(e2.x, this.min.x), this.max.x = Math.max(i2.x, this.max.x), this.min.y = Math.min(e2.y, this.min.y), this.max.y = Math.max(i2.y, this.max.y)) : (this.min = e2.clone(), this.max = i2.clone());
    }
    return this;
  }, getCenter: function(t2) {
    return m((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, t2);
  }, getBottomLeft: function() {
    return m(this.min.x, this.max.y);
  }, getTopRight: function() {
    return m(this.max.x, this.min.y);
  }, getTopLeft: function() {
    return this.min;
  }, getBottomRight: function() {
    return this.max;
  }, getSize: function() {
    return this.max.subtract(this.min);
  }, contains: function(t2) {
    var e2, i2;
    return (t2 = ("number" == typeof t2[0] || t2 instanceof p ? m : _)(t2)) instanceof f ? (e2 = t2.min, i2 = t2.max) : e2 = i2 = t2, e2.x >= this.min.x && i2.x <= this.max.x && e2.y >= this.min.y && i2.y <= this.max.y;
  }, intersects: function(t2) {
    t2 = _(t2);
    var e2 = this.min, i2 = this.max, n2 = t2.min, t2 = t2.max, o2 = t2.x >= e2.x && n2.x <= i2.x, t2 = t2.y >= e2.y && n2.y <= i2.y;
    return o2 && t2;
  }, overlaps: function(t2) {
    t2 = _(t2);
    var e2 = this.min, i2 = this.max, n2 = t2.min, t2 = t2.max, o2 = t2.x > e2.x && n2.x < i2.x, t2 = t2.y > e2.y && n2.y < i2.y;
    return o2 && t2;
  }, isValid: function() {
    return !(!this.min || !this.max);
  }, pad: function(t2) {
    var e2 = this.min, i2 = this.max, n2 = Math.abs(e2.x - i2.x) * t2, t2 = Math.abs(e2.y - i2.y) * t2;
    return _(m(e2.x - n2, e2.y - t2), m(i2.x + n2, i2.y + t2));
  }, equals: function(t2) {
    return !!t2 && (t2 = _(t2), this.min.equals(t2.getTopLeft()) && this.max.equals(t2.getBottomRight()));
  } }, s.prototype = { extend: function(t2) {
    var e2, i2, n2 = this._southWest, o2 = this._northEast;
    if (t2 instanceof v) i2 = e2 = t2;
    else {
      if (!(t2 instanceof s)) return t2 ? this.extend(w(t2) || g(t2)) : this;
      if (e2 = t2._southWest, i2 = t2._northEast, !e2 || !i2) return this;
    }
    return n2 || o2 ? (n2.lat = Math.min(e2.lat, n2.lat), n2.lng = Math.min(e2.lng, n2.lng), o2.lat = Math.max(i2.lat, o2.lat), o2.lng = Math.max(i2.lng, o2.lng)) : (this._southWest = new v(e2.lat, e2.lng), this._northEast = new v(i2.lat, i2.lng)), this;
  }, pad: function(t2) {
    var e2 = this._southWest, i2 = this._northEast, n2 = Math.abs(e2.lat - i2.lat) * t2, t2 = Math.abs(e2.lng - i2.lng) * t2;
    return new s(new v(e2.lat - n2, e2.lng - t2), new v(i2.lat + n2, i2.lng + t2));
  }, getCenter: function() {
    return new v((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2);
  }, getSouthWest: function() {
    return this._southWest;
  }, getNorthEast: function() {
    return this._northEast;
  }, getNorthWest: function() {
    return new v(this.getNorth(), this.getWest());
  }, getSouthEast: function() {
    return new v(this.getSouth(), this.getEast());
  }, getWest: function() {
    return this._southWest.lng;
  }, getSouth: function() {
    return this._southWest.lat;
  }, getEast: function() {
    return this._northEast.lng;
  }, getNorth: function() {
    return this._northEast.lat;
  }, contains: function(t2) {
    t2 = ("number" == typeof t2[0] || t2 instanceof v || "lat" in t2 ? w : g)(t2);
    var e2, i2, n2 = this._southWest, o2 = this._northEast;
    return t2 instanceof s ? (e2 = t2.getSouthWest(), i2 = t2.getNorthEast()) : e2 = i2 = t2, e2.lat >= n2.lat && i2.lat <= o2.lat && e2.lng >= n2.lng && i2.lng <= o2.lng;
  }, intersects: function(t2) {
    t2 = g(t2);
    var e2 = this._southWest, i2 = this._northEast, n2 = t2.getSouthWest(), t2 = t2.getNorthEast(), o2 = t2.lat >= e2.lat && n2.lat <= i2.lat, t2 = t2.lng >= e2.lng && n2.lng <= i2.lng;
    return o2 && t2;
  }, overlaps: function(t2) {
    t2 = g(t2);
    var e2 = this._southWest, i2 = this._northEast, n2 = t2.getSouthWest(), t2 = t2.getNorthEast(), o2 = t2.lat > e2.lat && n2.lat < i2.lat, t2 = t2.lng > e2.lng && n2.lng < i2.lng;
    return o2 && t2;
  }, toBBoxString: function() {
    return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
  }, equals: function(t2, e2) {
    return !!t2 && (t2 = g(t2), this._southWest.equals(t2.getSouthWest(), e2) && this._northEast.equals(t2.getNorthEast(), e2));
  }, isValid: function() {
    return !(!this._southWest || !this._northEast);
  } };
  var ot = { latLngToPoint: function(t2, e2) {
    t2 = this.projection.project(t2), e2 = this.scale(e2);
    return this.transformation._transform(t2, e2);
  }, pointToLatLng: function(t2, e2) {
    e2 = this.scale(e2), t2 = this.transformation.untransform(t2, e2);
    return this.projection.unproject(t2);
  }, project: function(t2) {
    return this.projection.project(t2);
  }, unproject: function(t2) {
    return this.projection.unproject(t2);
  }, scale: function(t2) {
    return 256 * Math.pow(2, t2);
  }, zoom: function(t2) {
    return Math.log(t2 / 256) / Math.LN2;
  }, getProjectedBounds: function(t2) {
    var e2;
    return this.infinite ? null : (e2 = this.projection.bounds, t2 = this.scale(t2), new f(this.transformation.transform(e2.min, t2), this.transformation.transform(e2.max, t2)));
  }, infinite: !(v.prototype = { equals: function(t2, e2) {
    return !!t2 && (t2 = w(t2), Math.max(Math.abs(this.lat - t2.lat), Math.abs(this.lng - t2.lng)) <= (void 0 === e2 ? 1e-9 : e2));
  }, toString: function(t2) {
    return "LatLng(" + i(this.lat, t2) + ", " + i(this.lng, t2) + ")";
  }, distanceTo: function(t2) {
    return st.distance(this, w(t2));
  }, wrap: function() {
    return st.wrapLatLng(this);
  }, toBounds: function(t2) {
    var t2 = 180 * t2 / 40075017, e2 = t2 / Math.cos(Math.PI / 180 * this.lat);
    return g([this.lat - t2, this.lng - e2], [this.lat + t2, this.lng + e2]);
  }, clone: function() {
    return new v(this.lat, this.lng, this.alt);
  } }), wrapLatLng: function(t2) {
    var e2 = this.wrapLng ? H(t2.lng, this.wrapLng, true) : t2.lng;
    return new v(this.wrapLat ? H(t2.lat, this.wrapLat, true) : t2.lat, e2, t2.alt);
  }, wrapLatLngBounds: function(t2) {
    var e2 = t2.getCenter(), i2 = this.wrapLatLng(e2), n2 = e2.lat - i2.lat, e2 = e2.lng - i2.lng;
    return 0 == n2 && 0 == e2 ? t2 : (i2 = t2.getSouthWest(), t2 = t2.getNorthEast(), new s(new v(i2.lat - n2, i2.lng - e2), new v(t2.lat - n2, t2.lng - e2)));
  } }, st = l({}, ot, { wrapLng: [-180, 180], R: 6371e3, distance: function(t2, e2) {
    var i2 = Math.PI / 180, n2 = t2.lat * i2, o2 = e2.lat * i2, s2 = Math.sin((e2.lat - t2.lat) * i2 / 2), e2 = Math.sin((e2.lng - t2.lng) * i2 / 2), t2 = s2 * s2 + Math.cos(n2) * Math.cos(o2) * e2 * e2, i2 = 2 * Math.atan2(Math.sqrt(t2), Math.sqrt(1 - t2));
    return this.R * i2;
  } }), rt = 6378137, rt = { R: rt, MAX_LATITUDE: 85.0511287798, project: function(t2) {
    var e2 = Math.PI / 180, i2 = this.MAX_LATITUDE, i2 = Math.max(Math.min(i2, t2.lat), -i2), i2 = Math.sin(i2 * e2);
    return new p(this.R * t2.lng * e2, this.R * Math.log((1 + i2) / (1 - i2)) / 2);
  }, unproject: function(t2) {
    var e2 = 180 / Math.PI;
    return new v((2 * Math.atan(Math.exp(t2.y / this.R)) - Math.PI / 2) * e2, t2.x * e2 / this.R);
  }, bounds: new f([-(rt = rt * Math.PI), -rt], [rt, rt]) };
  function at(t2, e2, i2, n2) {
    d(t2) ? (this._a = t2[0], this._b = t2[1], this._c = t2[2], this._d = t2[3]) : (this._a = t2, this._b = e2, this._c = i2, this._d = n2);
  }
  function ht(t2, e2, i2, n2) {
    return new at(t2, e2, i2, n2);
  }
  at.prototype = { transform: function(t2, e2) {
    return this._transform(t2.clone(), e2);
  }, _transform: function(t2, e2) {
    return t2.x = (e2 = e2 || 1) * (this._a * t2.x + this._b), t2.y = e2 * (this._c * t2.y + this._d), t2;
  }, untransform: function(t2, e2) {
    return new p((t2.x / (e2 = e2 || 1) - this._b) / this._a, (t2.y / e2 - this._d) / this._c);
  } };
  var lt = l({}, st, { code: "EPSG:3857", projection: rt, transformation: ht(lt = 0.5 / (Math.PI * rt.R), 0.5, -lt, 0.5) }), ut = l({}, lt, { code: "EPSG:900913" });
  function ct(t2) {
    return document.createElementNS("http://www.w3.org/2000/svg", t2);
  }
  function dt(t2, e2) {
    for (var i2, n2, o2, s2, r2 = "", a2 = 0, h2 = t2.length; a2 < h2; a2++) {
      for (i2 = 0, n2 = (o2 = t2[a2]).length; i2 < n2; i2++) r2 += (i2 ? "L" : "M") + (s2 = o2[i2]).x + " " + s2.y;
      r2 += e2 ? b.svg ? "z" : "x" : "";
    }
    return r2 || "M0 0";
  }
  var _t = document.documentElement.style, pt = "ActiveXObject" in window, mt = pt && !document.addEventListener, n = "msLaunchUri" in navigator && !("documentMode" in document), ft = y("webkit"), gt = y("android"), vt = y("android 2") || y("android 3"), yt = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), yt = gt && y("Google") && yt < 537 && !("AudioNode" in window), xt = !!window.opera, wt = !n && y("chrome"), bt = y("gecko") && !ft && !xt && !pt, Pt = !wt && y("safari"), Lt = y("phantom"), o = "OTransition" in _t, Tt = 0 === navigator.platform.indexOf("Win"), Mt = pt && "transition" in _t, zt = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !vt, _t = "MozPerspective" in _t, Ct = !window.L_DISABLE_3D && (Mt || zt || _t) && !o && !Lt, Zt = "undefined" != typeof orientation || y("mobile"), St = Zt && ft, Et = Zt && zt, kt = !window.PointerEvent && window.MSPointerEvent, Ot = !(!window.PointerEvent && !kt), At = "ontouchstart" in window || !!window.TouchEvent, Bt = !window.L_NO_TOUCH && (At || Ot), It = Zt && xt, Rt = Zt && bt, Nt = 1 < (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI), Dt = (function() {
    var t2 = false;
    try {
      var e2 = Object.defineProperty({}, "passive", { get: function() {
        t2 = true;
      } });
      window.addEventListener("testPassiveEventSupport", u, e2), window.removeEventListener("testPassiveEventSupport", u, e2);
    } catch (t3) {
    }
    return t2;
  })(), jt = !!document.createElement("canvas").getContext, Ht = !(!document.createElementNS || !ct("svg").createSVGRect), Wt = !!Ht && ((Wt = document.createElement("div")).innerHTML = "<svg/>", "http://www.w3.org/2000/svg" === (Wt.firstChild && Wt.firstChild.namespaceURI));
  function y(t2) {
    return 0 <= navigator.userAgent.toLowerCase().indexOf(t2);
  }
  var b = { ie: pt, ielt9: mt, edge: n, webkit: ft, android: gt, android23: vt, androidStock: yt, opera: xt, chrome: wt, gecko: bt, safari: Pt, phantom: Lt, opera12: o, win: Tt, ie3d: Mt, webkit3d: zt, gecko3d: _t, any3d: Ct, mobile: Zt, mobileWebkit: St, mobileWebkit3d: Et, msPointer: kt, pointer: Ot, touch: Bt, touchNative: At, mobileOpera: It, mobileGecko: Rt, retina: Nt, passiveEvents: Dt, canvas: jt, svg: Ht, vml: !Ht && (function() {
    try {
      var t2 = document.createElement("div"), e2 = (t2.innerHTML = '<v:shape adj="1"/>', t2.firstChild);
      return e2.style.behavior = "url(#default#VML)", e2 && "object" == typeof e2.adj;
    } catch (t3) {
      return false;
    }
  })(), inlineSvg: Wt, mac: 0 === navigator.platform.indexOf("Mac"), linux: 0 === navigator.platform.indexOf("Linux") }, Ft = b.msPointer ? "MSPointerDown" : "pointerdown", Ut = b.msPointer ? "MSPointerMove" : "pointermove", Vt = b.msPointer ? "MSPointerUp" : "pointerup", qt = b.msPointer ? "MSPointerCancel" : "pointercancel", Gt = { touchstart: Ft, touchmove: Ut, touchend: Vt, touchcancel: qt }, Kt = { touchstart: function(t2, e2) {
    e2.MSPOINTER_TYPE_TOUCH && e2.pointerType === e2.MSPOINTER_TYPE_TOUCH && O(e2);
    ee(t2, e2);
  }, touchmove: ee, touchend: ee, touchcancel: ee }, Yt = {}, Xt = false;
  function Jt(t2, e2, i2) {
    return "touchstart" !== e2 || Xt || (document.addEventListener(Ft, $t, true), document.addEventListener(Ut, Qt, true), document.addEventListener(Vt, te, true), document.addEventListener(qt, te, true), Xt = true), Kt[e2] ? (i2 = Kt[e2].bind(this, i2), t2.addEventListener(Gt[e2], i2, false), i2) : (console.warn("wrong event specified:", e2), u);
  }
  function $t(t2) {
    Yt[t2.pointerId] = t2;
  }
  function Qt(t2) {
    Yt[t2.pointerId] && (Yt[t2.pointerId] = t2);
  }
  function te(t2) {
    delete Yt[t2.pointerId];
  }
  function ee(t2, e2) {
    if (e2.pointerType !== (e2.MSPOINTER_TYPE_MOUSE || "mouse")) {
      for (var i2 in e2.touches = [], Yt) e2.touches.push(Yt[i2]);
      e2.changedTouches = [e2], t2(e2);
    }
  }
  var ie = 200;
  function ne(t2, i2) {
    t2.addEventListener("dblclick", i2);
    var n2, o2 = 0;
    function e2(t3) {
      var e3;
      1 !== t3.detail ? n2 = t3.detail : "mouse" === t3.pointerType || t3.sourceCapabilities && !t3.sourceCapabilities.firesTouchEvents || ((e3 = Ne(t3)).some(function(t4) {
        return t4 instanceof HTMLLabelElement && t4.attributes.for;
      }) && !e3.some(function(t4) {
        return t4 instanceof HTMLInputElement || t4 instanceof HTMLSelectElement;
      }) || ((e3 = Date.now()) - o2 <= ie ? 2 === ++n2 && i2((function(t4) {
        var e4, i3, n3 = {};
        for (i3 in t4) e4 = t4[i3], n3[i3] = e4 && e4.bind ? e4.bind(t4) : e4;
        return (t4 = n3).type = "dblclick", n3.detail = 2, n3.isTrusted = false, n3._simulated = true, n3;
      })(t3)) : n2 = 1, o2 = e3));
    }
    return t2.addEventListener("click", e2), { dblclick: i2, simDblclick: e2 };
  }
  var oe, se, re, ae, he, le, ue = we(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]), ce = we(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]), de = "webkitTransition" === ce || "OTransition" === ce ? ce + "End" : "transitionend";
  function _e(t2) {
    return "string" == typeof t2 ? document.getElementById(t2) : t2;
  }
  function pe(t2, e2) {
    var i2 = t2.style[e2] || t2.currentStyle && t2.currentStyle[e2];
    return "auto" === (i2 = i2 && "auto" !== i2 || !document.defaultView ? i2 : (t2 = document.defaultView.getComputedStyle(t2, null)) ? t2[e2] : null) ? null : i2;
  }
  function P(t2, e2, i2) {
    t2 = document.createElement(t2);
    return t2.className = e2 || "", i2 && i2.appendChild(t2), t2;
  }
  function T(t2) {
    var e2 = t2.parentNode;
    e2 && e2.removeChild(t2);
  }
  function me(t2) {
    for (; t2.firstChild; ) t2.removeChild(t2.firstChild);
  }
  function fe(t2) {
    var e2 = t2.parentNode;
    e2 && e2.lastChild !== t2 && e2.appendChild(t2);
  }
  function ge(t2) {
    var e2 = t2.parentNode;
    e2 && e2.firstChild !== t2 && e2.insertBefore(t2, e2.firstChild);
  }
  function ve(t2, e2) {
    return void 0 !== t2.classList ? t2.classList.contains(e2) : 0 < (t2 = xe(t2)).length && new RegExp("(^|\\s)" + e2 + "(\\s|$)").test(t2);
  }
  function M(t2, e2) {
    var i2;
    if (void 0 !== t2.classList) for (var n2 = F(e2), o2 = 0, s2 = n2.length; o2 < s2; o2++) t2.classList.add(n2[o2]);
    else ve(t2, e2) || ye(t2, ((i2 = xe(t2)) ? i2 + " " : "") + e2);
  }
  function z(t2, e2) {
    void 0 !== t2.classList ? t2.classList.remove(e2) : ye(t2, W((" " + xe(t2) + " ").replace(" " + e2 + " ", " ")));
  }
  function ye(t2, e2) {
    void 0 === t2.className.baseVal ? t2.className = e2 : t2.className.baseVal = e2;
  }
  function xe(t2) {
    return void 0 === (t2 = t2.correspondingElement ? t2.correspondingElement : t2).className.baseVal ? t2.className : t2.className.baseVal;
  }
  function C(t2, e2) {
    if ("opacity" in t2.style) t2.style.opacity = e2;
    else if ("filter" in t2.style) {
      var i2 = false, n2 = "DXImageTransform.Microsoft.Alpha";
      try {
        i2 = t2.filters.item(n2);
      } catch (t3) {
        if (1 === e2) return;
      }
      e2 = Math.round(100 * e2), i2 ? (i2.Enabled = 100 !== e2, i2.Opacity = e2) : t2.style.filter += " progid:" + n2 + "(opacity=" + e2 + ")";
    }
  }
  function we(t2) {
    for (var e2 = document.documentElement.style, i2 = 0; i2 < t2.length; i2++) if (t2[i2] in e2) return t2[i2];
    return false;
  }
  function be(t2, e2, i2) {
    e2 = e2 || new p(0, 0);
    t2.style[ue] = (b.ie3d ? "translate(" + e2.x + "px," + e2.y + "px)" : "translate3d(" + e2.x + "px," + e2.y + "px,0)") + (i2 ? " scale(" + i2 + ")" : "");
  }
  function Z(t2, e2) {
    t2._leaflet_pos = e2, b.any3d ? be(t2, e2) : (t2.style.left = e2.x + "px", t2.style.top = e2.y + "px");
  }
  function Pe(t2) {
    return t2._leaflet_pos || new p(0, 0);
  }
  function Le() {
    S(window, "dragstart", O);
  }
  function Te() {
    k(window, "dragstart", O);
  }
  function Me(t2) {
    for (; -1 === t2.tabIndex; ) t2 = t2.parentNode;
    t2.style && (ze(), le = (he = t2).style.outlineStyle, t2.style.outlineStyle = "none", S(window, "keydown", ze));
  }
  function ze() {
    he && (he.style.outlineStyle = le, le = he = void 0, k(window, "keydown", ze));
  }
  function Ce(t2) {
    for (; !((t2 = t2.parentNode).offsetWidth && t2.offsetHeight || t2 === document.body); ) ;
    return t2;
  }
  function Ze(t2) {
    var e2 = t2.getBoundingClientRect();
    return { x: e2.width / t2.offsetWidth || 1, y: e2.height / t2.offsetHeight || 1, boundingClientRect: e2 };
  }
  ae = "onselectstart" in document ? (re = function() {
    S(window, "selectstart", O);
  }, function() {
    k(window, "selectstart", O);
  }) : (se = we(["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]), re = function() {
    var t2;
    se && (t2 = document.documentElement.style, oe = t2[se], t2[se] = "none");
  }, function() {
    se && (document.documentElement.style[se] = oe, oe = void 0);
  });
  pt = { __proto__: null, TRANSFORM: ue, TRANSITION: ce, TRANSITION_END: de, get: _e, getStyle: pe, create: P, remove: T, empty: me, toFront: fe, toBack: ge, hasClass: ve, addClass: M, removeClass: z, setClass: ye, getClass: xe, setOpacity: C, testProp: we, setTransform: be, setPosition: Z, getPosition: Pe, get disableTextSelection() {
    return re;
  }, get enableTextSelection() {
    return ae;
  }, disableImageDrag: Le, enableImageDrag: Te, preventOutline: Me, restoreOutline: ze, getSizedParentNode: Ce, getScale: Ze };
  function S(t2, e2, i2, n2) {
    if (e2 && "object" == typeof e2) for (var o2 in e2) ke(t2, o2, e2[o2], i2);
    else for (var s2 = 0, r2 = (e2 = F(e2)).length; s2 < r2; s2++) ke(t2, e2[s2], i2, n2);
    return this;
  }
  var E = "_leaflet_events";
  function k(t2, e2, i2, n2) {
    if (1 === arguments.length) Se(t2), delete t2[E];
    else if (e2 && "object" == typeof e2) for (var o2 in e2) Oe(t2, o2, e2[o2], i2);
    else if (e2 = F(e2), 2 === arguments.length) Se(t2, function(t3) {
      return -1 !== G2(e2, t3);
    });
    else for (var s2 = 0, r2 = e2.length; s2 < r2; s2++) Oe(t2, e2[s2], i2, n2);
    return this;
  }
  function Se(t2, e2) {
    for (var i2 in t2[E]) {
      var n2 = i2.split(/\d/)[0];
      e2 && !e2(n2) || Oe(t2, n2, null, null, i2);
    }
  }
  var Ee = { mouseenter: "mouseover", mouseleave: "mouseout", wheel: !("onwheel" in window) && "mousewheel" };
  function ke(e2, t2, i2, n2) {
    var o2, s2, r2 = t2 + h(i2) + (n2 ? "_" + h(n2) : "");
    e2[E] && e2[E][r2] || (s2 = o2 = function(t3) {
      return i2.call(n2 || e2, t3 || window.event);
    }, !b.touchNative && b.pointer && 0 === t2.indexOf("touch") ? o2 = Jt(e2, t2, o2) : b.touch && "dblclick" === t2 ? o2 = ne(e2, o2) : "addEventListener" in e2 ? "touchstart" === t2 || "touchmove" === t2 || "wheel" === t2 || "mousewheel" === t2 ? e2.addEventListener(Ee[t2] || t2, o2, !!b.passiveEvents && { passive: false }) : "mouseenter" === t2 || "mouseleave" === t2 ? e2.addEventListener(Ee[t2], o2 = function(t3) {
      t3 = t3 || window.event, We(e2, t3) && s2(t3);
    }, false) : e2.addEventListener(t2, s2, false) : e2.attachEvent("on" + t2, o2), e2[E] = e2[E] || {}, e2[E][r2] = o2);
  }
  function Oe(t2, e2, i2, n2, o2) {
    o2 = o2 || e2 + h(i2) + (n2 ? "_" + h(n2) : "");
    var s2, r2, i2 = t2[E] && t2[E][o2];
    i2 && (!b.touchNative && b.pointer && 0 === e2.indexOf("touch") ? (n2 = t2, r2 = i2, Gt[s2 = e2] ? n2.removeEventListener(Gt[s2], r2, false) : console.warn("wrong event specified:", s2)) : b.touch && "dblclick" === e2 ? (n2 = i2, (r2 = t2).removeEventListener("dblclick", n2.dblclick), r2.removeEventListener("click", n2.simDblclick)) : "removeEventListener" in t2 ? t2.removeEventListener(Ee[e2] || e2, i2, false) : t2.detachEvent("on" + e2, i2), t2[E][o2] = null);
  }
  function Ae(t2) {
    return t2.stopPropagation ? t2.stopPropagation() : t2.originalEvent ? t2.originalEvent._stopped = true : t2.cancelBubble = true, this;
  }
  function Be(t2) {
    return ke(t2, "wheel", Ae), this;
  }
  function Ie(t2) {
    return S(t2, "mousedown touchstart dblclick contextmenu", Ae), t2._leaflet_disable_click = true, this;
  }
  function O(t2) {
    return t2.preventDefault ? t2.preventDefault() : t2.returnValue = false, this;
  }
  function Re(t2) {
    return O(t2), Ae(t2), this;
  }
  function Ne(t2) {
    if (t2.composedPath) return t2.composedPath();
    for (var e2 = [], i2 = t2.target; i2; ) e2.push(i2), i2 = i2.parentNode;
    return e2;
  }
  function De(t2, e2) {
    var i2, n2;
    return e2 ? (n2 = (i2 = Ze(e2)).boundingClientRect, new p((t2.clientX - n2.left) / i2.x - e2.clientLeft, (t2.clientY - n2.top) / i2.y - e2.clientTop)) : new p(t2.clientX, t2.clientY);
  }
  var je = b.linux && b.chrome ? window.devicePixelRatio : b.mac ? 3 * window.devicePixelRatio : 0 < window.devicePixelRatio ? 2 * window.devicePixelRatio : 1;
  function He(t2) {
    return b.edge ? t2.wheelDeltaY / 2 : t2.deltaY && 0 === t2.deltaMode ? -t2.deltaY / je : t2.deltaY && 1 === t2.deltaMode ? 20 * -t2.deltaY : t2.deltaY && 2 === t2.deltaMode ? 60 * -t2.deltaY : t2.deltaX || t2.deltaZ ? 0 : t2.wheelDelta ? (t2.wheelDeltaY || t2.wheelDelta) / 2 : t2.detail && Math.abs(t2.detail) < 32765 ? 20 * -t2.detail : t2.detail ? t2.detail / -32765 * 60 : 0;
  }
  function We(t2, e2) {
    var i2 = e2.relatedTarget;
    if (!i2) return true;
    try {
      for (; i2 && i2 !== t2; ) i2 = i2.parentNode;
    } catch (t3) {
      return false;
    }
    return i2 !== t2;
  }
  var mt = { __proto__: null, on: S, off: k, stopPropagation: Ae, disableScrollPropagation: Be, disableClickPropagation: Ie, preventDefault: O, stop: Re, getPropagationPath: Ne, getMousePosition: De, getWheelDelta: He, isExternalTarget: We, addListener: S, removeListener: k }, Fe = it.extend({ run: function(t2, e2, i2, n2) {
    this.stop(), this._el = t2, this._inProgress = true, this._duration = i2 || 0.25, this._easeOutPower = 1 / Math.max(n2 || 0.5, 0.2), this._startPos = Pe(t2), this._offset = e2.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
  }, stop: function() {
    this._inProgress && (this._step(true), this._complete());
  }, _animate: function() {
    this._animId = x(this._animate, this), this._step();
  }, _step: function(t2) {
    var e2 = +/* @__PURE__ */ new Date() - this._startTime, i2 = 1e3 * this._duration;
    e2 < i2 ? this._runFrame(this._easeOut(e2 / i2), t2) : (this._runFrame(1), this._complete());
  }, _runFrame: function(t2, e2) {
    t2 = this._startPos.add(this._offset.multiplyBy(t2));
    e2 && t2._round(), Z(this._el, t2), this.fire("step");
  }, _complete: function() {
    r(this._animId), this._inProgress = false, this.fire("end");
  }, _easeOut: function(t2) {
    return 1 - Math.pow(1 - t2, this._easeOutPower);
  } }), A = it.extend({ options: { crs: lt, center: void 0, zoom: void 0, minZoom: void 0, maxZoom: void 0, layers: [], maxBounds: void 0, renderer: void 0, zoomAnimation: true, zoomAnimationThreshold: 4, fadeAnimation: true, markerZoomAnimation: true, transform3DLimit: 8388608, zoomSnap: 1, zoomDelta: 1, trackResize: true }, initialize: function(t2, e2) {
    e2 = c(this, e2), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = true, this._initContainer(t2), this._initLayout(), this._onResize = a(this._onResize, this), this._initEvents(), e2.maxBounds && this.setMaxBounds(e2.maxBounds), void 0 !== e2.zoom && (this._zoom = this._limitZoom(e2.zoom)), e2.center && void 0 !== e2.zoom && this.setView(w(e2.center), e2.zoom, { reset: true }), this.callInitHooks(), this._zoomAnimated = ce && b.any3d && !b.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), S(this._proxy, de, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
  }, setView: function(t2, e2, i2) {
    if ((e2 = void 0 === e2 ? this._zoom : this._limitZoom(e2), t2 = this._limitCenter(w(t2), e2, this.options.maxBounds), i2 = i2 || {}, this._stop(), this._loaded && !i2.reset && true !== i2) && (void 0 !== i2.animate && (i2.zoom = l({ animate: i2.animate }, i2.zoom), i2.pan = l({ animate: i2.animate, duration: i2.duration }, i2.pan)), this._zoom !== e2 ? this._tryAnimatedZoom && this._tryAnimatedZoom(t2, e2, i2.zoom) : this._tryAnimatedPan(t2, i2.pan))) return clearTimeout(this._sizeTimer), this;
    return this._resetView(t2, e2, i2.pan && i2.pan.noMoveStart), this;
  }, setZoom: function(t2, e2) {
    return this._loaded ? this.setView(this.getCenter(), t2, { zoom: e2 }) : (this._zoom = t2, this);
  }, zoomIn: function(t2, e2) {
    return t2 = t2 || (b.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + t2, e2);
  }, zoomOut: function(t2, e2) {
    return t2 = t2 || (b.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - t2, e2);
  }, setZoomAround: function(t2, e2, i2) {
    var n2 = this.getZoomScale(e2), o2 = this.getSize().divideBy(2), t2 = (t2 instanceof p ? t2 : this.latLngToContainerPoint(t2)).subtract(o2).multiplyBy(1 - 1 / n2), n2 = this.containerPointToLatLng(o2.add(t2));
    return this.setView(n2, e2, { zoom: i2 });
  }, _getBoundsCenterZoom: function(t2, e2) {
    e2 = e2 || {}, t2 = t2.getBounds ? t2.getBounds() : g(t2);
    var i2 = m(e2.paddingTopLeft || e2.padding || [0, 0]), n2 = m(e2.paddingBottomRight || e2.padding || [0, 0]), o2 = this.getBoundsZoom(t2, false, i2.add(n2));
    return (o2 = "number" == typeof e2.maxZoom ? Math.min(e2.maxZoom, o2) : o2) === 1 / 0 ? { center: t2.getCenter(), zoom: o2 } : (e2 = n2.subtract(i2).divideBy(2), n2 = this.project(t2.getSouthWest(), o2), i2 = this.project(t2.getNorthEast(), o2), { center: this.unproject(n2.add(i2).divideBy(2).add(e2), o2), zoom: o2 });
  }, fitBounds: function(t2, e2) {
    if ((t2 = g(t2)).isValid()) return t2 = this._getBoundsCenterZoom(t2, e2), this.setView(t2.center, t2.zoom, e2);
    throw new Error("Bounds are not valid.");
  }, fitWorld: function(t2) {
    return this.fitBounds([[-90, -180], [90, 180]], t2);
  }, panTo: function(t2, e2) {
    return this.setView(t2, this._zoom, { pan: e2 });
  }, panBy: function(t2, e2) {
    var i2;
    return e2 = e2 || {}, (t2 = m(t2).round()).x || t2.y ? (true === e2.animate || this.getSize().contains(t2) ? (this._panAnim || (this._panAnim = new Fe(), this._panAnim.on({ step: this._onPanTransitionStep, end: this._onPanTransitionEnd }, this)), e2.noMoveStart || this.fire("movestart"), false !== e2.animate ? (M(this._mapPane, "leaflet-pan-anim"), i2 = this._getMapPanePos().subtract(t2).round(), this._panAnim.run(this._mapPane, i2, e2.duration || 0.25, e2.easeLinearity)) : (this._rawPanBy(t2), this.fire("move").fire("moveend"))) : this._resetView(this.unproject(this.project(this.getCenter()).add(t2)), this.getZoom()), this) : this.fire("moveend");
  }, flyTo: function(n2, o2, t2) {
    if (false === (t2 = t2 || {}).animate || !b.any3d) return this.setView(n2, o2, t2);
    this._stop();
    var s2 = this.project(this.getCenter()), r2 = this.project(n2), e2 = this.getSize(), a2 = this._zoom, h2 = (n2 = w(n2), o2 = void 0 === o2 ? a2 : o2, Math.max(e2.x, e2.y)), i2 = h2 * this.getZoomScale(a2, o2), l2 = r2.distanceTo(s2) || 1, u2 = 1.42, c2 = u2 * u2;
    function d2(t3) {
      t3 = (i2 * i2 - h2 * h2 + (t3 ? -1 : 1) * c2 * c2 * l2 * l2) / (2 * (t3 ? i2 : h2) * c2 * l2), t3 = Math.sqrt(t3 * t3 + 1) - t3;
      return t3 < 1e-9 ? -18 : Math.log(t3);
    }
    function _2(t3) {
      return (Math.exp(t3) - Math.exp(-t3)) / 2;
    }
    function p2(t3) {
      return (Math.exp(t3) + Math.exp(-t3)) / 2;
    }
    var m2 = d2(0);
    function f2(t3) {
      return h2 * (p2(m2) * (_2(t3 = m2 + u2 * t3) / p2(t3)) - _2(m2)) / c2;
    }
    var g2 = Date.now(), v2 = (d2(1) - m2) / u2, y2 = t2.duration ? 1e3 * t2.duration : 1e3 * v2 * 0.8;
    return this._moveStart(true, t2.noMoveStart), function t3() {
      var e3 = (Date.now() - g2) / y2, i3 = (1 - Math.pow(1 - e3, 1.5)) * v2;
      e3 <= 1 ? (this._flyToFrame = x(t3, this), this._move(this.unproject(s2.add(r2.subtract(s2).multiplyBy(f2(i3) / l2)), a2), this.getScaleZoom(h2 / (e3 = i3, h2 * (p2(m2) / p2(m2 + u2 * e3))), a2), { flyTo: true })) : this._move(n2, o2)._moveEnd(true);
    }.call(this), this;
  }, flyToBounds: function(t2, e2) {
    t2 = this._getBoundsCenterZoom(t2, e2);
    return this.flyTo(t2.center, t2.zoom, e2);
  }, setMaxBounds: function(t2) {
    return t2 = g(t2), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), t2.isValid() ? (this.options.maxBounds = t2, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
  }, setMinZoom: function(t2) {
    var e2 = this.options.minZoom;
    return this.options.minZoom = t2, this._loaded && e2 !== t2 && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(t2) : this;
  }, setMaxZoom: function(t2) {
    var e2 = this.options.maxZoom;
    return this.options.maxZoom = t2, this._loaded && e2 !== t2 && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(t2) : this;
  }, panInsideBounds: function(t2, e2) {
    this._enforcingBounds = true;
    var i2 = this.getCenter(), t2 = this._limitCenter(i2, this._zoom, g(t2));
    return i2.equals(t2) || this.panTo(t2, e2), this._enforcingBounds = false, this;
  }, panInside: function(t2, e2) {
    var i2 = m((e2 = e2 || {}).paddingTopLeft || e2.padding || [0, 0]), n2 = m(e2.paddingBottomRight || e2.padding || [0, 0]), o2 = this.project(this.getCenter()), t2 = this.project(t2), s2 = this.getPixelBounds(), i2 = _([s2.min.add(i2), s2.max.subtract(n2)]), s2 = i2.getSize();
    return i2.contains(t2) || (this._enforcingBounds = true, n2 = t2.subtract(i2.getCenter()), i2 = i2.extend(t2).getSize().subtract(s2), o2.x += n2.x < 0 ? -i2.x : i2.x, o2.y += n2.y < 0 ? -i2.y : i2.y, this.panTo(this.unproject(o2), e2), this._enforcingBounds = false), this;
  }, invalidateSize: function(t2) {
    if (!this._loaded) return this;
    t2 = l({ animate: false, pan: true }, true === t2 ? { animate: true } : t2);
    var e2 = this.getSize(), i2 = (this._sizeChanged = true, this._lastCenter = null, this.getSize()), n2 = e2.divideBy(2).round(), o2 = i2.divideBy(2).round(), n2 = n2.subtract(o2);
    return n2.x || n2.y ? (t2.animate && t2.pan ? this.panBy(n2) : (t2.pan && this._rawPanBy(n2), this.fire("move"), t2.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(a(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", { oldSize: e2, newSize: i2 })) : this;
  }, stop: function() {
    return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
  }, locate: function(t2) {
    var e2, i2;
    return t2 = this._locateOptions = l({ timeout: 1e4, watch: false }, t2), "geolocation" in navigator ? (e2 = a(this._handleGeolocationResponse, this), i2 = a(this._handleGeolocationError, this), t2.watch ? this._locationWatchId = navigator.geolocation.watchPosition(e2, i2, t2) : navigator.geolocation.getCurrentPosition(e2, i2, t2)) : this._handleGeolocationError({ code: 0, message: "Geolocation not supported." }), this;
  }, stopLocate: function() {
    return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = false), this;
  }, _handleGeolocationError: function(t2) {
    var e2;
    this._container._leaflet_id && (e2 = t2.code, t2 = t2.message || (1 === e2 ? "permission denied" : 2 === e2 ? "position unavailable" : "timeout"), this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", { code: e2, message: "Geolocation error: " + t2 + "." }));
  }, _handleGeolocationResponse: function(t2) {
    if (this._container._leaflet_id) {
      var e2, i2, n2 = new v(t2.coords.latitude, t2.coords.longitude), o2 = n2.toBounds(2 * t2.coords.accuracy), s2 = this._locateOptions, r2 = (s2.setView && (e2 = this.getBoundsZoom(o2), this.setView(n2, s2.maxZoom ? Math.min(e2, s2.maxZoom) : e2)), { latlng: n2, bounds: o2, timestamp: t2.timestamp });
      for (i2 in t2.coords) "number" == typeof t2.coords[i2] && (r2[i2] = t2.coords[i2]);
      this.fire("locationfound", r2);
    }
  }, addHandler: function(t2, e2) {
    return e2 && (e2 = this[t2] = new e2(this), this._handlers.push(e2), this.options[t2] && e2.enable()), this;
  }, remove: function() {
    if (this._initEvents(true), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id) throw new Error("Map container is being reused by another instance");
    try {
      delete this._container._leaflet_id, delete this._containerId;
    } catch (t3) {
      this._container._leaflet_id = void 0, this._containerId = void 0;
    }
    for (var t2 in void 0 !== this._locationWatchId && this.stopLocate(), this._stop(), T(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (r(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload"), this._layers) this._layers[t2].remove();
    for (t2 in this._panes) T(this._panes[t2]);
    return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
  }, createPane: function(t2, e2) {
    e2 = P("div", "leaflet-pane" + (t2 ? " leaflet-" + t2.replace("Pane", "") + "-pane" : ""), e2 || this._mapPane);
    return t2 && (this._panes[t2] = e2), e2;
  }, getCenter: function() {
    return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
  }, getZoom: function() {
    return this._zoom;
  }, getBounds: function() {
    var t2 = this.getPixelBounds();
    return new s(this.unproject(t2.getBottomLeft()), this.unproject(t2.getTopRight()));
  }, getMinZoom: function() {
    return void 0 === this.options.minZoom ? this._layersMinZoom || 0 : this.options.minZoom;
  }, getMaxZoom: function() {
    return void 0 === this.options.maxZoom ? void 0 === this._layersMaxZoom ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom;
  }, getBoundsZoom: function(t2, e2, i2) {
    t2 = g(t2), i2 = m(i2 || [0, 0]);
    var n2 = this.getZoom() || 0, o2 = this.getMinZoom(), s2 = this.getMaxZoom(), r2 = t2.getNorthWest(), t2 = t2.getSouthEast(), i2 = this.getSize().subtract(i2), t2 = _(this.project(t2, n2), this.project(r2, n2)).getSize(), r2 = b.any3d ? this.options.zoomSnap : 1, a2 = i2.x / t2.x, i2 = i2.y / t2.y, t2 = e2 ? Math.max(a2, i2) : Math.min(a2, i2), n2 = this.getScaleZoom(t2, n2);
    return r2 && (n2 = Math.round(n2 / (r2 / 100)) * (r2 / 100), n2 = e2 ? Math.ceil(n2 / r2) * r2 : Math.floor(n2 / r2) * r2), Math.max(o2, Math.min(s2, n2));
  }, getSize: function() {
    return this._size && !this._sizeChanged || (this._size = new p(this._container.clientWidth || 0, this._container.clientHeight || 0), this._sizeChanged = false), this._size.clone();
  }, getPixelBounds: function(t2, e2) {
    t2 = this._getTopLeftPoint(t2, e2);
    return new f(t2, t2.add(this.getSize()));
  }, getPixelOrigin: function() {
    return this._checkIfLoaded(), this._pixelOrigin;
  }, getPixelWorldBounds: function(t2) {
    return this.options.crs.getProjectedBounds(void 0 === t2 ? this.getZoom() : t2);
  }, getPane: function(t2) {
    return "string" == typeof t2 ? this._panes[t2] : t2;
  }, getPanes: function() {
    return this._panes;
  }, getContainer: function() {
    return this._container;
  }, getZoomScale: function(t2, e2) {
    var i2 = this.options.crs;
    return e2 = void 0 === e2 ? this._zoom : e2, i2.scale(t2) / i2.scale(e2);
  }, getScaleZoom: function(t2, e2) {
    var i2 = this.options.crs, t2 = (e2 = void 0 === e2 ? this._zoom : e2, i2.zoom(t2 * i2.scale(e2)));
    return isNaN(t2) ? 1 / 0 : t2;
  }, project: function(t2, e2) {
    return e2 = void 0 === e2 ? this._zoom : e2, this.options.crs.latLngToPoint(w(t2), e2);
  }, unproject: function(t2, e2) {
    return e2 = void 0 === e2 ? this._zoom : e2, this.options.crs.pointToLatLng(m(t2), e2);
  }, layerPointToLatLng: function(t2) {
    t2 = m(t2).add(this.getPixelOrigin());
    return this.unproject(t2);
  }, latLngToLayerPoint: function(t2) {
    return this.project(w(t2))._round()._subtract(this.getPixelOrigin());
  }, wrapLatLng: function(t2) {
    return this.options.crs.wrapLatLng(w(t2));
  }, wrapLatLngBounds: function(t2) {
    return this.options.crs.wrapLatLngBounds(g(t2));
  }, distance: function(t2, e2) {
    return this.options.crs.distance(w(t2), w(e2));
  }, containerPointToLayerPoint: function(t2) {
    return m(t2).subtract(this._getMapPanePos());
  }, layerPointToContainerPoint: function(t2) {
    return m(t2).add(this._getMapPanePos());
  }, containerPointToLatLng: function(t2) {
    t2 = this.containerPointToLayerPoint(m(t2));
    return this.layerPointToLatLng(t2);
  }, latLngToContainerPoint: function(t2) {
    return this.layerPointToContainerPoint(this.latLngToLayerPoint(w(t2)));
  }, mouseEventToContainerPoint: function(t2) {
    return De(t2, this._container);
  }, mouseEventToLayerPoint: function(t2) {
    return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t2));
  }, mouseEventToLatLng: function(t2) {
    return this.layerPointToLatLng(this.mouseEventToLayerPoint(t2));
  }, _initContainer: function(t2) {
    t2 = this._container = _e(t2);
    if (!t2) throw new Error("Map container not found.");
    if (t2._leaflet_id) throw new Error("Map container is already initialized.");
    S(t2, "scroll", this._onScroll, this), this._containerId = h(t2);
  }, _initLayout: function() {
    var t2 = this._container, e2 = (this._fadeAnimated = this.options.fadeAnimation && b.any3d, M(t2, "leaflet-container" + (b.touch ? " leaflet-touch" : "") + (b.retina ? " leaflet-retina" : "") + (b.ielt9 ? " leaflet-oldie" : "") + (b.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : "")), pe(t2, "position"));
    "absolute" !== e2 && "relative" !== e2 && "fixed" !== e2 && "sticky" !== e2 && (t2.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
  }, _initPanes: function() {
    var t2 = this._panes = {};
    this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), Z(this._mapPane, new p(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (M(t2.markerPane, "leaflet-zoom-hide"), M(t2.shadowPane, "leaflet-zoom-hide"));
  }, _resetView: function(t2, e2, i2) {
    Z(this._mapPane, new p(0, 0));
    var n2 = !this._loaded, o2 = (this._loaded = true, e2 = this._limitZoom(e2), this.fire("viewprereset"), this._zoom !== e2);
    this._moveStart(o2, i2)._move(t2, e2)._moveEnd(o2), this.fire("viewreset"), n2 && this.fire("load");
  }, _moveStart: function(t2, e2) {
    return t2 && this.fire("zoomstart"), e2 || this.fire("movestart"), this;
  }, _move: function(t2, e2, i2, n2) {
    void 0 === e2 && (e2 = this._zoom);
    var o2 = this._zoom !== e2;
    return this._zoom = e2, this._lastCenter = t2, this._pixelOrigin = this._getNewPixelOrigin(t2), n2 ? i2 && i2.pinch && this.fire("zoom", i2) : ((o2 || i2 && i2.pinch) && this.fire("zoom", i2), this.fire("move", i2)), this;
  }, _moveEnd: function(t2) {
    return t2 && this.fire("zoomend"), this.fire("moveend");
  }, _stop: function() {
    return r(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
  }, _rawPanBy: function(t2) {
    Z(this._mapPane, this._getMapPanePos().subtract(t2));
  }, _getZoomSpan: function() {
    return this.getMaxZoom() - this.getMinZoom();
  }, _panInsideMaxBounds: function() {
    this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
  }, _checkIfLoaded: function() {
    if (!this._loaded) throw new Error("Set map center and zoom first.");
  }, _initEvents: function(t2) {
    this._targets = {};
    var e2 = t2 ? k : S;
    e2((this._targets[h(this._container)] = this)._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && e2(window, "resize", this._onResize, this), b.any3d && this.options.transform3DLimit && (t2 ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
  }, _onResize: function() {
    r(this._resizeRequest), this._resizeRequest = x(function() {
      this.invalidateSize({ debounceMoveend: true });
    }, this);
  }, _onScroll: function() {
    this._container.scrollTop = 0, this._container.scrollLeft = 0;
  }, _onMoveEnd: function() {
    var t2 = this._getMapPanePos();
    Math.max(Math.abs(t2.x), Math.abs(t2.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
  }, _findEventTargets: function(t2, e2) {
    for (var i2, n2 = [], o2 = "mouseout" === e2 || "mouseover" === e2, s2 = t2.target || t2.srcElement, r2 = false; s2; ) {
      if ((i2 = this._targets[h(s2)]) && ("click" === e2 || "preclick" === e2) && this._draggableMoved(i2)) {
        r2 = true;
        break;
      }
      if (i2 && i2.listens(e2, true)) {
        if (o2 && !We(s2, t2)) break;
        if (n2.push(i2), o2) break;
      }
      if (s2 === this._container) break;
      s2 = s2.parentNode;
    }
    return n2 = n2.length || r2 || o2 || !this.listens(e2, true) ? n2 : [this];
  }, _isClickDisabled: function(t2) {
    for (; t2 && t2 !== this._container; ) {
      if (t2._leaflet_disable_click) return true;
      t2 = t2.parentNode;
    }
  }, _handleDOMEvent: function(t2) {
    var e2, i2 = t2.target || t2.srcElement;
    !this._loaded || i2._leaflet_disable_events || "click" === t2.type && this._isClickDisabled(i2) || ("mousedown" === (e2 = t2.type) && Me(i2), this._fireDOMEvent(t2, e2));
  }, _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"], _fireDOMEvent: function(t2, e2, i2) {
    "click" === t2.type && ((a2 = l({}, t2)).type = "preclick", this._fireDOMEvent(a2, a2.type, i2));
    var n2 = this._findEventTargets(t2, e2);
    if (i2) {
      for (var o2 = [], s2 = 0; s2 < i2.length; s2++) i2[s2].listens(e2, true) && o2.push(i2[s2]);
      n2 = o2.concat(n2);
    }
    if (n2.length) {
      "contextmenu" === e2 && O(t2);
      var r2, a2 = n2[0], h2 = { originalEvent: t2 };
      for ("keypress" !== t2.type && "keydown" !== t2.type && "keyup" !== t2.type && (r2 = a2.getLatLng && (!a2._radius || a2._radius <= 10), h2.containerPoint = r2 ? this.latLngToContainerPoint(a2.getLatLng()) : this.mouseEventToContainerPoint(t2), h2.layerPoint = this.containerPointToLayerPoint(h2.containerPoint), h2.latlng = r2 ? a2.getLatLng() : this.layerPointToLatLng(h2.layerPoint)), s2 = 0; s2 < n2.length; s2++) if (n2[s2].fire(e2, h2, true), h2.originalEvent._stopped || false === n2[s2].options.bubblingMouseEvents && -1 !== G2(this._mouseEvents, e2)) return;
    }
  }, _draggableMoved: function(t2) {
    return (t2 = t2.dragging && t2.dragging.enabled() ? t2 : this).dragging && t2.dragging.moved() || this.boxZoom && this.boxZoom.moved();
  }, _clearHandlers: function() {
    for (var t2 = 0, e2 = this._handlers.length; t2 < e2; t2++) this._handlers[t2].disable();
  }, whenReady: function(t2, e2) {
    return this._loaded ? t2.call(e2 || this, { target: this }) : this.on("load", t2, e2), this;
  }, _getMapPanePos: function() {
    return Pe(this._mapPane) || new p(0, 0);
  }, _moved: function() {
    var t2 = this._getMapPanePos();
    return t2 && !t2.equals([0, 0]);
  }, _getTopLeftPoint: function(t2, e2) {
    return (t2 && void 0 !== e2 ? this._getNewPixelOrigin(t2, e2) : this.getPixelOrigin()).subtract(this._getMapPanePos());
  }, _getNewPixelOrigin: function(t2, e2) {
    var i2 = this.getSize()._divideBy(2);
    return this.project(t2, e2)._subtract(i2)._add(this._getMapPanePos())._round();
  }, _latLngToNewLayerPoint: function(t2, e2, i2) {
    i2 = this._getNewPixelOrigin(i2, e2);
    return this.project(t2, e2)._subtract(i2);
  }, _latLngBoundsToNewLayerBounds: function(t2, e2, i2) {
    i2 = this._getNewPixelOrigin(i2, e2);
    return _([this.project(t2.getSouthWest(), e2)._subtract(i2), this.project(t2.getNorthWest(), e2)._subtract(i2), this.project(t2.getSouthEast(), e2)._subtract(i2), this.project(t2.getNorthEast(), e2)._subtract(i2)]);
  }, _getCenterLayerPoint: function() {
    return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
  }, _getCenterOffset: function(t2) {
    return this.latLngToLayerPoint(t2).subtract(this._getCenterLayerPoint());
  }, _limitCenter: function(t2, e2, i2) {
    var n2, o2;
    return !i2 || (n2 = this.project(t2, e2), o2 = this.getSize().divideBy(2), o2 = new f(n2.subtract(o2), n2.add(o2)), o2 = this._getBoundsOffset(o2, i2, e2), Math.abs(o2.x) <= 1 && Math.abs(o2.y) <= 1) ? t2 : this.unproject(n2.add(o2), e2);
  }, _limitOffset: function(t2, e2) {
    var i2;
    return e2 ? (i2 = new f((i2 = this.getPixelBounds()).min.add(t2), i2.max.add(t2)), t2.add(this._getBoundsOffset(i2, e2))) : t2;
  }, _getBoundsOffset: function(t2, e2, i2) {
    e2 = _(this.project(e2.getNorthEast(), i2), this.project(e2.getSouthWest(), i2)), i2 = e2.min.subtract(t2.min), e2 = e2.max.subtract(t2.max);
    return new p(this._rebound(i2.x, -e2.x), this._rebound(i2.y, -e2.y));
  }, _rebound: function(t2, e2) {
    return 0 < t2 + e2 ? Math.round(t2 - e2) / 2 : Math.max(0, Math.ceil(t2)) - Math.max(0, Math.floor(e2));
  }, _limitZoom: function(t2) {
    var e2 = this.getMinZoom(), i2 = this.getMaxZoom(), n2 = b.any3d ? this.options.zoomSnap : 1;
    return n2 && (t2 = Math.round(t2 / n2) * n2), Math.max(e2, Math.min(i2, t2));
  }, _onPanTransitionStep: function() {
    this.fire("move");
  }, _onPanTransitionEnd: function() {
    z(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
  }, _tryAnimatedPan: function(t2, e2) {
    t2 = this._getCenterOffset(t2)._trunc();
    return !(true !== (e2 && e2.animate) && !this.getSize().contains(t2)) && (this.panBy(t2, e2), true);
  }, _createAnimProxy: function() {
    var t2 = this._proxy = P("div", "leaflet-proxy leaflet-zoom-animated");
    this._panes.mapPane.appendChild(t2), this.on("zoomanim", function(t3) {
      var e2 = ue, i2 = this._proxy.style[e2];
      be(this._proxy, this.project(t3.center, t3.zoom), this.getZoomScale(t3.zoom, 1)), i2 === this._proxy.style[e2] && this._animatingZoom && this._onZoomTransitionEnd();
    }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
  }, _destroyAnimProxy: function() {
    T(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
  }, _animMoveEnd: function() {
    var t2 = this.getCenter(), e2 = this.getZoom();
    be(this._proxy, this.project(t2, e2), this.getZoomScale(e2, 1));
  }, _catchTransitionEnd: function(t2) {
    this._animatingZoom && 0 <= t2.propertyName.indexOf("transform") && this._onZoomTransitionEnd();
  }, _nothingToAnimate: function() {
    return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
  }, _tryAnimatedZoom: function(t2, e2, i2) {
    if (!this._animatingZoom) {
      if (i2 = i2 || {}, !this._zoomAnimated || false === i2.animate || this._nothingToAnimate() || Math.abs(e2 - this._zoom) > this.options.zoomAnimationThreshold) return false;
      var n2 = this.getZoomScale(e2), n2 = this._getCenterOffset(t2)._divideBy(1 - 1 / n2);
      if (true !== i2.animate && !this.getSize().contains(n2)) return false;
      x(function() {
        this._moveStart(true, i2.noMoveStart || false)._animateZoom(t2, e2, true);
      }, this);
    }
    return true;
  }, _animateZoom: function(t2, e2, i2, n2) {
    this._mapPane && (i2 && (this._animatingZoom = true, this._animateToCenter = t2, this._animateToZoom = e2, M(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", { center: t2, zoom: e2, noUpdate: n2 }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, true), setTimeout(a(this._onZoomTransitionEnd, this), 250));
  }, _onZoomTransitionEnd: function() {
    this._animatingZoom && (this._mapPane && z(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = false, this._move(this._animateToCenter, this._animateToZoom, void 0, true), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(true));
  } });
  function Ue(t2) {
    return new B(t2);
  }
  var B = et.extend({ options: { position: "topright" }, initialize: function(t2) {
    c(this, t2);
  }, getPosition: function() {
    return this.options.position;
  }, setPosition: function(t2) {
    var e2 = this._map;
    return e2 && e2.removeControl(this), this.options.position = t2, e2 && e2.addControl(this), this;
  }, getContainer: function() {
    return this._container;
  }, addTo: function(t2) {
    this.remove(), this._map = t2;
    var e2 = this._container = this.onAdd(t2), i2 = this.getPosition(), t2 = t2._controlCorners[i2];
    return M(e2, "leaflet-control"), -1 !== i2.indexOf("bottom") ? t2.insertBefore(e2, t2.firstChild) : t2.appendChild(e2), this._map.on("unload", this.remove, this), this;
  }, remove: function() {
    return this._map && (T(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null), this;
  }, _refocusOnMap: function(t2) {
    this._map && t2 && 0 < t2.screenX && 0 < t2.screenY && this._map.getContainer().focus();
  } }), Ve = (A.include({ addControl: function(t2) {
    return t2.addTo(this), this;
  }, removeControl: function(t2) {
    return t2.remove(), this;
  }, _initControlPos: function() {
    var i2 = this._controlCorners = {}, n2 = "leaflet-", o2 = this._controlContainer = P("div", n2 + "control-container", this._container);
    function t2(t3, e2) {
      i2[t3 + e2] = P("div", n2 + t3 + " " + n2 + e2, o2);
    }
    t2("top", "left"), t2("top", "right"), t2("bottom", "left"), t2("bottom", "right");
  }, _clearControlPos: function() {
    for (var t2 in this._controlCorners) T(this._controlCorners[t2]);
    T(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
  } }), B.extend({ options: { collapsed: true, position: "topright", autoZIndex: true, hideSingleBase: false, sortLayers: false, sortFunction: function(t2, e2, i2, n2) {
    return i2 < n2 ? -1 : n2 < i2 ? 1 : 0;
  } }, initialize: function(t2, e2, i2) {
    for (var n2 in c(this, i2), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = false, this._preventClick = false, t2) this._addLayer(t2[n2], n2);
    for (n2 in e2) this._addLayer(e2[n2], n2, true);
  }, onAdd: function(t2) {
    this._initLayout(), this._update(), (this._map = t2).on("zoomend", this._checkDisabledLayers, this);
    for (var e2 = 0; e2 < this._layers.length; e2++) this._layers[e2].layer.on("add remove", this._onLayerChange, this);
    return this._container;
  }, addTo: function(t2) {
    return B.prototype.addTo.call(this, t2), this._expandIfNotCollapsed();
  }, onRemove: function() {
    this._map.off("zoomend", this._checkDisabledLayers, this);
    for (var t2 = 0; t2 < this._layers.length; t2++) this._layers[t2].layer.off("add remove", this._onLayerChange, this);
  }, addBaseLayer: function(t2, e2) {
    return this._addLayer(t2, e2), this._map ? this._update() : this;
  }, addOverlay: function(t2, e2) {
    return this._addLayer(t2, e2, true), this._map ? this._update() : this;
  }, removeLayer: function(t2) {
    t2.off("add remove", this._onLayerChange, this);
    t2 = this._getLayer(h(t2));
    return t2 && this._layers.splice(this._layers.indexOf(t2), 1), this._map ? this._update() : this;
  }, expand: function() {
    M(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
    var t2 = this._map.getSize().y - (this._container.offsetTop + 50);
    return t2 < this._section.clientHeight ? (M(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = t2 + "px") : z(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
  }, collapse: function() {
    return z(this._container, "leaflet-control-layers-expanded"), this;
  }, _initLayout: function() {
    var t2 = "leaflet-control-layers", e2 = this._container = P("div", t2), i2 = this.options.collapsed, n2 = (e2.setAttribute("aria-haspopup", true), Ie(e2), Be(e2), this._section = P("section", t2 + "-list")), o2 = (i2 && (this._map.on("click", this.collapse, this), S(e2, { mouseenter: this._expandSafely, mouseleave: this.collapse }, this)), this._layersLink = P("a", t2 + "-toggle", e2));
    o2.href = "#", o2.title = "Layers", o2.setAttribute("role", "button"), S(o2, { keydown: function(t3) {
      13 === t3.keyCode && this._expandSafely();
    }, click: function(t3) {
      O(t3), this._expandSafely();
    } }, this), i2 || this.expand(), this._baseLayersList = P("div", t2 + "-base", n2), this._separator = P("div", t2 + "-separator", n2), this._overlaysList = P("div", t2 + "-overlays", n2), e2.appendChild(n2);
  }, _getLayer: function(t2) {
    for (var e2 = 0; e2 < this._layers.length; e2++) if (this._layers[e2] && h(this._layers[e2].layer) === t2) return this._layers[e2];
  }, _addLayer: function(t2, e2, i2) {
    this._map && t2.on("add remove", this._onLayerChange, this), this._layers.push({ layer: t2, name: e2, overlay: i2 }), this.options.sortLayers && this._layers.sort(a(function(t3, e3) {
      return this.options.sortFunction(t3.layer, e3.layer, t3.name, e3.name);
    }, this)), this.options.autoZIndex && t2.setZIndex && (this._lastZIndex++, t2.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
  }, _update: function() {
    if (this._container) {
      me(this._baseLayersList), me(this._overlaysList), this._layerControlInputs = [];
      for (var t2, e2, i2, n2 = 0, o2 = 0; o2 < this._layers.length; o2++) i2 = this._layers[o2], this._addItem(i2), e2 = e2 || i2.overlay, t2 = t2 || !i2.overlay, n2 += i2.overlay ? 0 : 1;
      this.options.hideSingleBase && (this._baseLayersList.style.display = (t2 = t2 && 1 < n2) ? "" : "none"), this._separator.style.display = e2 && t2 ? "" : "none";
    }
    return this;
  }, _onLayerChange: function(t2) {
    this._handlingClick || this._update();
    var e2 = this._getLayer(h(t2.target)), t2 = e2.overlay ? "add" === t2.type ? "overlayadd" : "overlayremove" : "add" === t2.type ? "baselayerchange" : null;
    t2 && this._map.fire(t2, e2);
  }, _createRadioElement: function(t2, e2) {
    t2 = '<input type="radio" class="leaflet-control-layers-selector" name="' + t2 + '"' + (e2 ? ' checked="checked"' : "") + "/>", e2 = document.createElement("div");
    return e2.innerHTML = t2, e2.firstChild;
  }, _addItem: function(t2) {
    var e2, i2 = document.createElement("label"), n2 = this._map.hasLayer(t2.layer), n2 = (t2.overlay ? ((e2 = document.createElement("input")).type = "checkbox", e2.className = "leaflet-control-layers-selector", e2.defaultChecked = n2) : e2 = this._createRadioElement("leaflet-base-layers_" + h(this), n2), this._layerControlInputs.push(e2), e2.layerId = h(t2.layer), S(e2, "click", this._onInputClick, this), document.createElement("span")), o2 = (n2.innerHTML = " " + t2.name, document.createElement("span"));
    return i2.appendChild(o2), o2.appendChild(e2), o2.appendChild(n2), (t2.overlay ? this._overlaysList : this._baseLayersList).appendChild(i2), this._checkDisabledLayers(), i2;
  }, _onInputClick: function() {
    if (!this._preventClick) {
      var t2, e2, i2 = this._layerControlInputs, n2 = [], o2 = [];
      this._handlingClick = true;
      for (var s2 = i2.length - 1; 0 <= s2; s2--) t2 = i2[s2], e2 = this._getLayer(t2.layerId).layer, t2.checked ? n2.push(e2) : t2.checked || o2.push(e2);
      for (s2 = 0; s2 < o2.length; s2++) this._map.hasLayer(o2[s2]) && this._map.removeLayer(o2[s2]);
      for (s2 = 0; s2 < n2.length; s2++) this._map.hasLayer(n2[s2]) || this._map.addLayer(n2[s2]);
      this._handlingClick = false, this._refocusOnMap();
    }
  }, _checkDisabledLayers: function() {
    for (var t2, e2, i2 = this._layerControlInputs, n2 = this._map.getZoom(), o2 = i2.length - 1; 0 <= o2; o2--) t2 = i2[o2], e2 = this._getLayer(t2.layerId).layer, t2.disabled = void 0 !== e2.options.minZoom && n2 < e2.options.minZoom || void 0 !== e2.options.maxZoom && n2 > e2.options.maxZoom;
  }, _expandIfNotCollapsed: function() {
    return this._map && !this.options.collapsed && this.expand(), this;
  }, _expandSafely: function() {
    var t2 = this._section, e2 = (this._preventClick = true, S(t2, "click", O), this.expand(), this);
    setTimeout(function() {
      k(t2, "click", O), e2._preventClick = false;
    });
  } })), qe = B.extend({ options: { position: "topleft", zoomInText: '<span aria-hidden="true">+</span>', zoomInTitle: "Zoom in", zoomOutText: '<span aria-hidden="true">&#x2212;</span>', zoomOutTitle: "Zoom out" }, onAdd: function(t2) {
    var e2 = "leaflet-control-zoom", i2 = P("div", e2 + " leaflet-bar"), n2 = this.options;
    return this._zoomInButton = this._createButton(n2.zoomInText, n2.zoomInTitle, e2 + "-in", i2, this._zoomIn), this._zoomOutButton = this._createButton(n2.zoomOutText, n2.zoomOutTitle, e2 + "-out", i2, this._zoomOut), this._updateDisabled(), t2.on("zoomend zoomlevelschange", this._updateDisabled, this), i2;
  }, onRemove: function(t2) {
    t2.off("zoomend zoomlevelschange", this._updateDisabled, this);
  }, disable: function() {
    return this._disabled = true, this._updateDisabled(), this;
  }, enable: function() {
    return this._disabled = false, this._updateDisabled(), this;
  }, _zoomIn: function(t2) {
    !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (t2.shiftKey ? 3 : 1));
  }, _zoomOut: function(t2) {
    !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (t2.shiftKey ? 3 : 1));
  }, _createButton: function(t2, e2, i2, n2, o2) {
    i2 = P("a", i2, n2);
    return i2.innerHTML = t2, i2.href = "#", i2.title = e2, i2.setAttribute("role", "button"), i2.setAttribute("aria-label", e2), Ie(i2), S(i2, "click", Re), S(i2, "click", o2, this), S(i2, "click", this._refocusOnMap, this), i2;
  }, _updateDisabled: function() {
    var t2 = this._map, e2 = "leaflet-disabled";
    z(this._zoomInButton, e2), z(this._zoomOutButton, e2), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), !this._disabled && t2._zoom !== t2.getMinZoom() || (M(this._zoomOutButton, e2), this._zoomOutButton.setAttribute("aria-disabled", "true")), !this._disabled && t2._zoom !== t2.getMaxZoom() || (M(this._zoomInButton, e2), this._zoomInButton.setAttribute("aria-disabled", "true"));
  } }), Ge = (A.mergeOptions({ zoomControl: true }), A.addInitHook(function() {
    this.options.zoomControl && (this.zoomControl = new qe(), this.addControl(this.zoomControl));
  }), B.extend({ options: { position: "bottomleft", maxWidth: 100, metric: true, imperial: true }, onAdd: function(t2) {
    var e2 = "leaflet-control-scale", i2 = P("div", e2), n2 = this.options;
    return this._addScales(n2, e2 + "-line", i2), t2.on(n2.updateWhenIdle ? "moveend" : "move", this._update, this), t2.whenReady(this._update, this), i2;
  }, onRemove: function(t2) {
    t2.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
  }, _addScales: function(t2, e2, i2) {
    t2.metric && (this._mScale = P("div", e2, i2)), t2.imperial && (this._iScale = P("div", e2, i2));
  }, _update: function() {
    var t2 = this._map, e2 = t2.getSize().y / 2, t2 = t2.distance(t2.containerPointToLatLng([0, e2]), t2.containerPointToLatLng([this.options.maxWidth, e2]));
    this._updateScales(t2);
  }, _updateScales: function(t2) {
    this.options.metric && t2 && this._updateMetric(t2), this.options.imperial && t2 && this._updateImperial(t2);
  }, _updateMetric: function(t2) {
    var e2 = this._getRoundNum(t2);
    this._updateScale(this._mScale, e2 < 1e3 ? e2 + " m" : e2 / 1e3 + " km", e2 / t2);
  }, _updateImperial: function(t2) {
    var e2, i2, t2 = 3.2808399 * t2;
    5280 < t2 ? (i2 = this._getRoundNum(e2 = t2 / 5280), this._updateScale(this._iScale, i2 + " mi", i2 / e2)) : (i2 = this._getRoundNum(t2), this._updateScale(this._iScale, i2 + " ft", i2 / t2));
  }, _updateScale: function(t2, e2, i2) {
    t2.style.width = Math.round(this.options.maxWidth * i2) + "px", t2.innerHTML = e2;
  }, _getRoundNum: function(t2) {
    var e2 = Math.pow(10, (Math.floor(t2) + "").length - 1), t2 = t2 / e2;
    return e2 * (t2 = 10 <= t2 ? 10 : 5 <= t2 ? 5 : 3 <= t2 ? 3 : 2 <= t2 ? 2 : 1);
  } })), Ke = B.extend({ options: { position: "bottomright", prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (b.inlineSvg ? '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ' : "") + "Leaflet</a>" }, initialize: function(t2) {
    c(this, t2), this._attributions = {};
  }, onAdd: function(t2) {
    for (var e2 in (t2.attributionControl = this)._container = P("div", "leaflet-control-attribution"), Ie(this._container), t2._layers) t2._layers[e2].getAttribution && this.addAttribution(t2._layers[e2].getAttribution());
    return this._update(), t2.on("layeradd", this._addAttribution, this), this._container;
  }, onRemove: function(t2) {
    t2.off("layeradd", this._addAttribution, this);
  }, _addAttribution: function(t2) {
    t2.layer.getAttribution && (this.addAttribution(t2.layer.getAttribution()), t2.layer.once("remove", function() {
      this.removeAttribution(t2.layer.getAttribution());
    }, this));
  }, setPrefix: function(t2) {
    return this.options.prefix = t2, this._update(), this;
  }, addAttribution: function(t2) {
    return t2 && (this._attributions[t2] || (this._attributions[t2] = 0), this._attributions[t2]++, this._update()), this;
  }, removeAttribution: function(t2) {
    return t2 && this._attributions[t2] && (this._attributions[t2]--, this._update()), this;
  }, _update: function() {
    if (this._map) {
      var t2, e2 = [];
      for (t2 in this._attributions) this._attributions[t2] && e2.push(t2);
      var i2 = [];
      this.options.prefix && i2.push(this.options.prefix), e2.length && i2.push(e2.join(", ")), this._container.innerHTML = i2.join(' <span aria-hidden="true">|</span> ');
    }
  } }), n = (A.mergeOptions({ attributionControl: true }), A.addInitHook(function() {
    this.options.attributionControl && new Ke().addTo(this);
  }), B.Layers = Ve, B.Zoom = qe, B.Scale = Ge, B.Attribution = Ke, Ue.layers = function(t2, e2, i2) {
    return new Ve(t2, e2, i2);
  }, Ue.zoom = function(t2) {
    return new qe(t2);
  }, Ue.scale = function(t2) {
    return new Ge(t2);
  }, Ue.attribution = function(t2) {
    return new Ke(t2);
  }, et.extend({ initialize: function(t2) {
    this._map = t2;
  }, enable: function() {
    return this._enabled || (this._enabled = true, this.addHooks()), this;
  }, disable: function() {
    return this._enabled && (this._enabled = false, this.removeHooks()), this;
  }, enabled: function() {
    return !!this._enabled;
  } })), ft = (n.addTo = function(t2, e2) {
    return t2.addHandler(e2, this), this;
  }, { Events: e }), Ye = b.touch ? "touchstart mousedown" : "mousedown", Xe = it.extend({ options: { clickTolerance: 3 }, initialize: function(t2, e2, i2, n2) {
    c(this, n2), this._element = t2, this._dragStartTarget = e2 || t2, this._preventOutline = i2;
  }, enable: function() {
    this._enabled || (S(this._dragStartTarget, Ye, this._onDown, this), this._enabled = true);
  }, disable: function() {
    this._enabled && (Xe._dragging === this && this.finishDrag(true), k(this._dragStartTarget, Ye, this._onDown, this), this._enabled = false, this._moved = false);
  }, _onDown: function(t2) {
    var e2, i2;
    this._enabled && (this._moved = false, ve(this._element, "leaflet-zoom-anim") || (t2.touches && 1 !== t2.touches.length ? Xe._dragging === this && this.finishDrag() : Xe._dragging || t2.shiftKey || 1 !== t2.which && 1 !== t2.button && !t2.touches || ((Xe._dragging = this)._preventOutline && Me(this._element), Le(), re(), this._moving || (this.fire("down"), i2 = t2.touches ? t2.touches[0] : t2, e2 = Ce(this._element), this._startPoint = new p(i2.clientX, i2.clientY), this._startPos = Pe(this._element), this._parentScale = Ze(e2), i2 = "mousedown" === t2.type, S(document, i2 ? "mousemove" : "touchmove", this._onMove, this), S(document, i2 ? "mouseup" : "touchend touchcancel", this._onUp, this)))));
  }, _onMove: function(t2) {
    var e2;
    this._enabled && (t2.touches && 1 < t2.touches.length ? this._moved = true : !(e2 = new p((e2 = t2.touches && 1 === t2.touches.length ? t2.touches[0] : t2).clientX, e2.clientY)._subtract(this._startPoint)).x && !e2.y || Math.abs(e2.x) + Math.abs(e2.y) < this.options.clickTolerance || (e2.x /= this._parentScale.x, e2.y /= this._parentScale.y, O(t2), this._moved || (this.fire("dragstart"), this._moved = true, M(document.body, "leaflet-dragging"), this._lastTarget = t2.target || t2.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), M(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(e2), this._moving = true, this._lastEvent = t2, this._updatePosition()));
  }, _updatePosition: function() {
    var t2 = { originalEvent: this._lastEvent };
    this.fire("predrag", t2), Z(this._element, this._newPos), this.fire("drag", t2);
  }, _onUp: function() {
    this._enabled && this.finishDrag();
  }, finishDrag: function(t2) {
    z(document.body, "leaflet-dragging"), this._lastTarget && (z(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), k(document, "mousemove touchmove", this._onMove, this), k(document, "mouseup touchend touchcancel", this._onUp, this), Te(), ae();
    var e2 = this._moved && this._moving;
    this._moving = false, Xe._dragging = false, e2 && this.fire("dragend", { noInertia: t2, distance: this._newPos.distanceTo(this._startPos) });
  } });
  function Je(t2, e2, i2) {
    for (var n2, o2, s2, r2, a2, h2, l2, u2 = [1, 4, 2, 8], c2 = 0, d2 = t2.length; c2 < d2; c2++) t2[c2]._code = si(t2[c2], e2);
    for (s2 = 0; s2 < 4; s2++) {
      for (h2 = u2[s2], n2 = [], c2 = 0, o2 = (d2 = t2.length) - 1; c2 < d2; o2 = c2++) r2 = t2[c2], a2 = t2[o2], r2._code & h2 ? a2._code & h2 || ((l2 = oi(a2, r2, h2, e2, i2))._code = si(l2, e2), n2.push(l2)) : (a2._code & h2 && ((l2 = oi(a2, r2, h2, e2, i2))._code = si(l2, e2), n2.push(l2)), n2.push(r2));
      t2 = n2;
    }
    return t2;
  }
  function $e(t2, e2) {
    var i2, n2, o2, s2, r2, a2, h2;
    if (!t2 || 0 === t2.length) throw new Error("latlngs not passed");
    I(t2) || (console.warn("latlngs are not flat! Only the first ring will be used"), t2 = t2[0]);
    for (var l2 = w([0, 0]), u2 = g(t2), c2 = (u2.getNorthWest().distanceTo(u2.getSouthWest()) * u2.getNorthEast().distanceTo(u2.getNorthWest()) < 1700 && (l2 = Qe(t2)), t2.length), d2 = [], _2 = 0; _2 < c2; _2++) {
      var p2 = w(t2[_2]);
      d2.push(e2.project(w([p2.lat - l2.lat, p2.lng - l2.lng])));
    }
    for (_2 = r2 = a2 = h2 = 0, i2 = c2 - 1; _2 < c2; i2 = _2++) n2 = d2[_2], o2 = d2[i2], s2 = n2.y * o2.x - o2.y * n2.x, a2 += (n2.x + o2.x) * s2, h2 += (n2.y + o2.y) * s2, r2 += 3 * s2;
    u2 = 0 === r2 ? d2[0] : [a2 / r2, h2 / r2], u2 = e2.unproject(m(u2));
    return w([u2.lat + l2.lat, u2.lng + l2.lng]);
  }
  function Qe(t2) {
    for (var e2 = 0, i2 = 0, n2 = 0, o2 = 0; o2 < t2.length; o2++) {
      var s2 = w(t2[o2]);
      e2 += s2.lat, i2 += s2.lng, n2++;
    }
    return w([e2 / n2, i2 / n2]);
  }
  var ti, gt = { __proto__: null, clipPolygon: Je, polygonCenter: $e, centroid: Qe };
  function ei(t2, e2) {
    if (e2 && t2.length) {
      var i2 = t2 = (function(t3, e3) {
        for (var i3 = [t3[0]], n3 = 1, o3 = 0, s3 = t3.length; n3 < s3; n3++) (function(t4, e4) {
          var i4 = e4.x - t4.x, e4 = e4.y - t4.y;
          return i4 * i4 + e4 * e4;
        })(t3[n3], t3[o3]) > e3 && (i3.push(t3[n3]), o3 = n3);
        o3 < s3 - 1 && i3.push(t3[s3 - 1]);
        return i3;
      })(t2, e2 = e2 * e2), n2 = i2.length, o2 = new (typeof Uint8Array != "undefined" ? Uint8Array : Array)(n2);
      o2[0] = o2[n2 - 1] = 1, (function t3(e3, i3, n3, o3, s3) {
        var r3, a2, h2, l2 = 0;
        for (a2 = o3 + 1; a2 <= s3 - 1; a2++) h2 = ri(e3[a2], e3[o3], e3[s3], true), l2 < h2 && (r3 = a2, l2 = h2);
        n3 < l2 && (i3[r3] = 1, t3(e3, i3, n3, o3, r3), t3(e3, i3, n3, r3, s3));
      })(i2, o2, e2, 0, n2 - 1);
      var s2, r2 = [];
      for (s2 = 0; s2 < n2; s2++) o2[s2] && r2.push(i2[s2]);
      return r2;
    }
    return t2.slice();
  }
  function ii(t2, e2, i2) {
    return Math.sqrt(ri(t2, e2, i2, true));
  }
  function ni(t2, e2, i2, n2, o2) {
    var s2, r2, a2, h2 = n2 ? ti : si(t2, i2), l2 = si(e2, i2);
    for (ti = l2; ; ) {
      if (!(h2 | l2)) return [t2, e2];
      if (h2 & l2) return false;
      a2 = si(r2 = oi(t2, e2, s2 = h2 || l2, i2, o2), i2), s2 === h2 ? (t2 = r2, h2 = a2) : (e2 = r2, l2 = a2);
    }
  }
  function oi(t2, e2, i2, n2, o2) {
    var s2, r2, a2 = e2.x - t2.x, e2 = e2.y - t2.y, h2 = n2.min, n2 = n2.max;
    return 8 & i2 ? (s2 = t2.x + a2 * (n2.y - t2.y) / e2, r2 = n2.y) : 4 & i2 ? (s2 = t2.x + a2 * (h2.y - t2.y) / e2, r2 = h2.y) : 2 & i2 ? (s2 = n2.x, r2 = t2.y + e2 * (n2.x - t2.x) / a2) : 1 & i2 && (s2 = h2.x, r2 = t2.y + e2 * (h2.x - t2.x) / a2), new p(s2, r2, o2);
  }
  function si(t2, e2) {
    var i2 = 0;
    return t2.x < e2.min.x ? i2 |= 1 : t2.x > e2.max.x && (i2 |= 2), t2.y < e2.min.y ? i2 |= 4 : t2.y > e2.max.y && (i2 |= 8), i2;
  }
  function ri(t2, e2, i2, n2) {
    var o2 = e2.x, e2 = e2.y, s2 = i2.x - o2, r2 = i2.y - e2, a2 = s2 * s2 + r2 * r2;
    return 0 < a2 && (1 < (a2 = ((t2.x - o2) * s2 + (t2.y - e2) * r2) / a2) ? (o2 = i2.x, e2 = i2.y) : 0 < a2 && (o2 += s2 * a2, e2 += r2 * a2)), s2 = t2.x - o2, r2 = t2.y - e2, n2 ? s2 * s2 + r2 * r2 : new p(o2, e2);
  }
  function I(t2) {
    return !d(t2[0]) || "object" != typeof t2[0][0] && void 0 !== t2[0][0];
  }
  function ai(t2) {
    return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), I(t2);
  }
  function hi(t2, e2) {
    var i2, n2, o2, s2, r2, a2;
    if (!t2 || 0 === t2.length) throw new Error("latlngs not passed");
    I(t2) || (console.warn("latlngs are not flat! Only the first ring will be used"), t2 = t2[0]);
    for (var h2 = w([0, 0]), l2 = g(t2), u2 = (l2.getNorthWest().distanceTo(l2.getSouthWest()) * l2.getNorthEast().distanceTo(l2.getNorthWest()) < 1700 && (h2 = Qe(t2)), t2.length), c2 = [], d2 = 0; d2 < u2; d2++) {
      var _2 = w(t2[d2]);
      c2.push(e2.project(w([_2.lat - h2.lat, _2.lng - h2.lng])));
    }
    for (i2 = d2 = 0; d2 < u2 - 1; d2++) i2 += c2[d2].distanceTo(c2[d2 + 1]) / 2;
    if (0 === i2) a2 = c2[0];
    else for (n2 = d2 = 0; d2 < u2 - 1; d2++) if (o2 = c2[d2], s2 = c2[d2 + 1], i2 < (n2 += r2 = o2.distanceTo(s2))) {
      a2 = [s2.x - (r2 = (n2 - i2) / r2) * (s2.x - o2.x), s2.y - r2 * (s2.y - o2.y)];
      break;
    }
    l2 = e2.unproject(m(a2));
    return w([l2.lat + h2.lat, l2.lng + h2.lng]);
  }
  var vt = { __proto__: null, simplify: ei, pointToSegmentDistance: ii, closestPointOnSegment: function(t2, e2, i2) {
    return ri(t2, e2, i2);
  }, clipSegment: ni, _getEdgeIntersection: oi, _getBitCode: si, _sqClosestPointOnSegment: ri, isFlat: I, _flat: ai, polylineCenter: hi }, yt = { project: function(t2) {
    return new p(t2.lng, t2.lat);
  }, unproject: function(t2) {
    return new v(t2.y, t2.x);
  }, bounds: new f([-180, -90], [180, 90]) }, xt = { R: 6378137, R_MINOR: 6356752314245179e-9, bounds: new f([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]), project: function(t2) {
    var e2 = Math.PI / 180, i2 = this.R, n2 = t2.lat * e2, o2 = this.R_MINOR / i2, o2 = Math.sqrt(1 - o2 * o2), s2 = o2 * Math.sin(n2), s2 = Math.tan(Math.PI / 4 - n2 / 2) / Math.pow((1 - s2) / (1 + s2), o2 / 2), n2 = -i2 * Math.log(Math.max(s2, 1e-10));
    return new p(t2.lng * e2 * i2, n2);
  }, unproject: function(t2) {
    for (var e2, i2 = 180 / Math.PI, n2 = this.R, o2 = this.R_MINOR / n2, s2 = Math.sqrt(1 - o2 * o2), r2 = Math.exp(-t2.y / n2), a2 = Math.PI / 2 - 2 * Math.atan(r2), h2 = 0, l2 = 0.1; h2 < 15 && 1e-7 < Math.abs(l2); h2++) e2 = s2 * Math.sin(a2), e2 = Math.pow((1 - e2) / (1 + e2), s2 / 2), a2 += l2 = Math.PI / 2 - 2 * Math.atan(r2 * e2) - a2;
    return new v(a2 * i2, t2.x * i2 / n2);
  } }, wt = { __proto__: null, LonLat: yt, Mercator: xt, SphericalMercator: rt }, Pt = l({}, st, { code: "EPSG:3395", projection: xt, transformation: ht(bt = 0.5 / (Math.PI * xt.R), 0.5, -bt, 0.5) }), li = l({}, st, { code: "EPSG:4326", projection: yt, transformation: ht(1 / 180, 1, -1 / 180, 0.5) }), Lt = l({}, ot, { projection: yt, transformation: ht(1, 0, -1, 0), scale: function(t2) {
    return Math.pow(2, t2);
  }, zoom: function(t2) {
    return Math.log(t2) / Math.LN2;
  }, distance: function(t2, e2) {
    var i2 = e2.lng - t2.lng, e2 = e2.lat - t2.lat;
    return Math.sqrt(i2 * i2 + e2 * e2);
  }, infinite: true }), o = (ot.Earth = st, ot.EPSG3395 = Pt, ot.EPSG3857 = lt, ot.EPSG900913 = ut, ot.EPSG4326 = li, ot.Simple = Lt, it.extend({ options: { pane: "overlayPane", attribution: null, bubblingMouseEvents: true }, addTo: function(t2) {
    return t2.addLayer(this), this;
  }, remove: function() {
    return this.removeFrom(this._map || this._mapToAdd);
  }, removeFrom: function(t2) {
    return t2 && t2.removeLayer(this), this;
  }, getPane: function(t2) {
    return this._map.getPane(t2 ? this.options[t2] || t2 : this.options.pane);
  }, addInteractiveTarget: function(t2) {
    return this._map._targets[h(t2)] = this;
  }, removeInteractiveTarget: function(t2) {
    return delete this._map._targets[h(t2)], this;
  }, getAttribution: function() {
    return this.options.attribution;
  }, _layerAdd: function(t2) {
    var e2, i2 = t2.target;
    i2.hasLayer(this) && (this._map = i2, this._zoomAnimated = i2._zoomAnimated, this.getEvents && (e2 = this.getEvents(), i2.on(e2, this), this.once("remove", function() {
      i2.off(e2, this);
    }, this)), this.onAdd(i2), this.fire("add"), i2.fire("layeradd", { layer: this }));
  } })), ui = (A.include({ addLayer: function(t2) {
    var e2;
    if (t2._layerAdd) return e2 = h(t2), this._layers[e2] || ((this._layers[e2] = t2)._mapToAdd = this, t2.beforeAdd && t2.beforeAdd(this), this.whenReady(t2._layerAdd, t2)), this;
    throw new Error("The provided object is not a Layer.");
  }, removeLayer: function(t2) {
    var e2 = h(t2);
    return this._layers[e2] && (this._loaded && t2.onRemove(this), delete this._layers[e2], this._loaded && (this.fire("layerremove", { layer: t2 }), t2.fire("remove")), t2._map = t2._mapToAdd = null), this;
  }, hasLayer: function(t2) {
    return h(t2) in this._layers;
  }, eachLayer: function(t2, e2) {
    for (var i2 in this._layers) t2.call(e2, this._layers[i2]);
    return this;
  }, _addLayers: function(t2) {
    for (var e2 = 0, i2 = (t2 = t2 ? d(t2) ? t2 : [t2] : []).length; e2 < i2; e2++) this.addLayer(t2[e2]);
  }, _addZoomLimit: function(t2) {
    isNaN(t2.options.maxZoom) && isNaN(t2.options.minZoom) || (this._zoomBoundLayers[h(t2)] = t2, this._updateZoomLevels());
  }, _removeZoomLimit: function(t2) {
    t2 = h(t2);
    this._zoomBoundLayers[t2] && (delete this._zoomBoundLayers[t2], this._updateZoomLevels());
  }, _updateZoomLevels: function() {
    var t2, e2 = 1 / 0, i2 = -1 / 0, n2 = this._getZoomSpan();
    for (t2 in this._zoomBoundLayers) var o2 = this._zoomBoundLayers[t2].options, e2 = void 0 === o2.minZoom ? e2 : Math.min(e2, o2.minZoom), i2 = void 0 === o2.maxZoom ? i2 : Math.max(i2, o2.maxZoom);
    this._layersMaxZoom = i2 === -1 / 0 ? void 0 : i2, this._layersMinZoom = e2 === 1 / 0 ? void 0 : e2, n2 !== this._getZoomSpan() && this.fire("zoomlevelschange"), void 0 === this.options.maxZoom && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), void 0 === this.options.minZoom && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
  } }), o.extend({ initialize: function(t2, e2) {
    var i2, n2;
    if (c(this, e2), this._layers = {}, t2) for (i2 = 0, n2 = t2.length; i2 < n2; i2++) this.addLayer(t2[i2]);
  }, addLayer: function(t2) {
    var e2 = this.getLayerId(t2);
    return this._layers[e2] = t2, this._map && this._map.addLayer(t2), this;
  }, removeLayer: function(t2) {
    t2 = t2 in this._layers ? t2 : this.getLayerId(t2);
    return this._map && this._layers[t2] && this._map.removeLayer(this._layers[t2]), delete this._layers[t2], this;
  }, hasLayer: function(t2) {
    return ("number" == typeof t2 ? t2 : this.getLayerId(t2)) in this._layers;
  }, clearLayers: function() {
    return this.eachLayer(this.removeLayer, this);
  }, invoke: function(t2) {
    var e2, i2, n2 = Array.prototype.slice.call(arguments, 1);
    for (e2 in this._layers) (i2 = this._layers[e2])[t2] && i2[t2].apply(i2, n2);
    return this;
  }, onAdd: function(t2) {
    this.eachLayer(t2.addLayer, t2);
  }, onRemove: function(t2) {
    this.eachLayer(t2.removeLayer, t2);
  }, eachLayer: function(t2, e2) {
    for (var i2 in this._layers) t2.call(e2, this._layers[i2]);
    return this;
  }, getLayer: function(t2) {
    return this._layers[t2];
  }, getLayers: function() {
    var t2 = [];
    return this.eachLayer(t2.push, t2), t2;
  }, setZIndex: function(t2) {
    return this.invoke("setZIndex", t2);
  }, getLayerId: h })), ci = ui.extend({ addLayer: function(t2) {
    return this.hasLayer(t2) ? this : (t2.addEventParent(this), ui.prototype.addLayer.call(this, t2), this.fire("layeradd", { layer: t2 }));
  }, removeLayer: function(t2) {
    return this.hasLayer(t2) ? ((t2 = t2 in this._layers ? this._layers[t2] : t2).removeEventParent(this), ui.prototype.removeLayer.call(this, t2), this.fire("layerremove", { layer: t2 })) : this;
  }, setStyle: function(t2) {
    return this.invoke("setStyle", t2);
  }, bringToFront: function() {
    return this.invoke("bringToFront");
  }, bringToBack: function() {
    return this.invoke("bringToBack");
  }, getBounds: function() {
    var t2, e2 = new s();
    for (t2 in this._layers) {
      var i2 = this._layers[t2];
      e2.extend(i2.getBounds ? i2.getBounds() : i2.getLatLng());
    }
    return e2;
  } }), di = et.extend({ options: { popupAnchor: [0, 0], tooltipAnchor: [0, 0], crossOrigin: false }, initialize: function(t2) {
    c(this, t2);
  }, createIcon: function(t2) {
    return this._createIcon("icon", t2);
  }, createShadow: function(t2) {
    return this._createIcon("shadow", t2);
  }, _createIcon: function(t2, e2) {
    var i2 = this._getIconUrl(t2);
    if (i2) return i2 = this._createImg(i2, e2 && "IMG" === e2.tagName ? e2 : null), this._setIconStyles(i2, t2), !this.options.crossOrigin && "" !== this.options.crossOrigin || (i2.crossOrigin = true === this.options.crossOrigin ? "" : this.options.crossOrigin), i2;
    if ("icon" === t2) throw new Error("iconUrl not set in Icon options (see the docs).");
    return null;
  }, _setIconStyles: function(t2, e2) {
    var i2 = this.options, n2 = i2[e2 + "Size"], n2 = m(n2 = "number" == typeof n2 ? [n2, n2] : n2), o2 = m("shadow" === e2 && i2.shadowAnchor || i2.iconAnchor || n2 && n2.divideBy(2, true));
    t2.className = "leaflet-marker-" + e2 + " " + (i2.className || ""), o2 && (t2.style.marginLeft = -o2.x + "px", t2.style.marginTop = -o2.y + "px"), n2 && (t2.style.width = n2.x + "px", t2.style.height = n2.y + "px");
  }, _createImg: function(t2, e2) {
    return (e2 = e2 || document.createElement("img")).src = t2, e2;
  }, _getIconUrl: function(t2) {
    return b.retina && this.options[t2 + "RetinaUrl"] || this.options[t2 + "Url"];
  } });
  var _i = di.extend({ options: { iconUrl: "marker-icon.png", iconRetinaUrl: "marker-icon-2x.png", shadowUrl: "marker-shadow.png", iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], tooltipAnchor: [16, -28], shadowSize: [41, 41] }, _getIconUrl: function(t2) {
    return "string" != typeof _i.imagePath && (_i.imagePath = this._detectIconPath()), (this.options.imagePath || _i.imagePath) + di.prototype._getIconUrl.call(this, t2);
  }, _stripUrl: function(t2) {
    function e2(t3, e3, i2) {
      return (e3 = e3.exec(t3)) && e3[i2];
    }
    return (t2 = e2(t2, /^url\((['"])?(.+)\1\)$/, 2)) && e2(t2, /^(.*)marker-icon\.png$/, 1);
  }, _detectIconPath: function() {
    var t2 = P("div", "leaflet-default-icon-path", document.body), e2 = pe(t2, "background-image") || pe(t2, "backgroundImage");
    return document.body.removeChild(t2), (e2 = this._stripUrl(e2)) ? e2 : (t2 = document.querySelector('link[href$="leaflet.css"]')) ? t2.href.substring(0, t2.href.length - "leaflet.css".length - 1) : "";
  } }), pi = n.extend({ initialize: function(t2) {
    this._marker = t2;
  }, addHooks: function() {
    var t2 = this._marker._icon;
    this._draggable || (this._draggable = new Xe(t2, t2, true)), this._draggable.on({ dragstart: this._onDragStart, predrag: this._onPreDrag, drag: this._onDrag, dragend: this._onDragEnd }, this).enable(), M(t2, "leaflet-marker-draggable");
  }, removeHooks: function() {
    this._draggable.off({ dragstart: this._onDragStart, predrag: this._onPreDrag, drag: this._onDrag, dragend: this._onDragEnd }, this).disable(), this._marker._icon && z(this._marker._icon, "leaflet-marker-draggable");
  }, moved: function() {
    return this._draggable && this._draggable._moved;
  }, _adjustPan: function(t2) {
    var e2 = this._marker, i2 = e2._map, n2 = this._marker.options.autoPanSpeed, o2 = this._marker.options.autoPanPadding, s2 = Pe(e2._icon), r2 = i2.getPixelBounds(), a2 = i2.getPixelOrigin(), a2 = _(r2.min._subtract(a2).add(o2), r2.max._subtract(a2).subtract(o2));
    a2.contains(s2) || (o2 = m((Math.max(a2.max.x, s2.x) - a2.max.x) / (r2.max.x - a2.max.x) - (Math.min(a2.min.x, s2.x) - a2.min.x) / (r2.min.x - a2.min.x), (Math.max(a2.max.y, s2.y) - a2.max.y) / (r2.max.y - a2.max.y) - (Math.min(a2.min.y, s2.y) - a2.min.y) / (r2.min.y - a2.min.y)).multiplyBy(n2), i2.panBy(o2, { animate: false }), this._draggable._newPos._add(o2), this._draggable._startPos._add(o2), Z(e2._icon, this._draggable._newPos), this._onDrag(t2), this._panRequest = x(this._adjustPan.bind(this, t2)));
  }, _onDragStart: function() {
    this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
  }, _onPreDrag: function(t2) {
    this._marker.options.autoPan && (r(this._panRequest), this._panRequest = x(this._adjustPan.bind(this, t2)));
  }, _onDrag: function(t2) {
    var e2 = this._marker, i2 = e2._shadow, n2 = Pe(e2._icon), o2 = e2._map.layerPointToLatLng(n2);
    i2 && Z(i2, n2), e2._latlng = o2, t2.latlng = o2, t2.oldLatLng = this._oldLatLng, e2.fire("move", t2).fire("drag", t2);
  }, _onDragEnd: function(t2) {
    r(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", t2);
  } }), mi = o.extend({ options: { icon: new _i(), interactive: true, keyboard: true, title: "", alt: "Marker", zIndexOffset: 0, opacity: 1, riseOnHover: false, riseOffset: 250, pane: "markerPane", shadowPane: "shadowPane", bubblingMouseEvents: false, autoPanOnFocus: true, draggable: false, autoPan: false, autoPanPadding: [50, 50], autoPanSpeed: 10 }, initialize: function(t2, e2) {
    c(this, e2), this._latlng = w(t2);
  }, onAdd: function(t2) {
    this._zoomAnimated = this._zoomAnimated && t2.options.markerZoomAnimation, this._zoomAnimated && t2.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
  }, onRemove: function(t2) {
    this.dragging && this.dragging.enabled() && (this.options.draggable = true, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && t2.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
  }, getEvents: function() {
    return { zoom: this.update, viewreset: this.update };
  }, getLatLng: function() {
    return this._latlng;
  }, setLatLng: function(t2) {
    var e2 = this._latlng;
    return this._latlng = w(t2), this.update(), this.fire("move", { oldLatLng: e2, latlng: this._latlng });
  }, setZIndexOffset: function(t2) {
    return this.options.zIndexOffset = t2, this.update();
  }, getIcon: function() {
    return this.options.icon;
  }, setIcon: function(t2) {
    return this.options.icon = t2, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
  }, getElement: function() {
    return this._icon;
  }, update: function() {
    var t2;
    return this._icon && this._map && (t2 = this._map.latLngToLayerPoint(this._latlng).round(), this._setPos(t2)), this;
  }, _initIcon: function() {
    var t2 = this.options, e2 = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), i2 = t2.icon.createIcon(this._icon), n2 = false, i2 = (i2 !== this._icon && (this._icon && this._removeIcon(), n2 = true, t2.title && (i2.title = t2.title), "IMG" === i2.tagName && (i2.alt = t2.alt || "")), M(i2, e2), t2.keyboard && (i2.tabIndex = "0", i2.setAttribute("role", "button")), this._icon = i2, t2.riseOnHover && this.on({ mouseover: this._bringToFront, mouseout: this._resetZIndex }), this.options.autoPanOnFocus && S(i2, "focus", this._panOnFocus, this), t2.icon.createShadow(this._shadow)), o2 = false;
    i2 !== this._shadow && (this._removeShadow(), o2 = true), i2 && (M(i2, e2), i2.alt = ""), this._shadow = i2, t2.opacity < 1 && this._updateOpacity(), n2 && this.getPane().appendChild(this._icon), this._initInteraction(), i2 && o2 && this.getPane(t2.shadowPane).appendChild(this._shadow);
  }, _removeIcon: function() {
    this.options.riseOnHover && this.off({ mouseover: this._bringToFront, mouseout: this._resetZIndex }), this.options.autoPanOnFocus && k(this._icon, "focus", this._panOnFocus, this), T(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
  }, _removeShadow: function() {
    this._shadow && T(this._shadow), this._shadow = null;
  }, _setPos: function(t2) {
    this._icon && Z(this._icon, t2), this._shadow && Z(this._shadow, t2), this._zIndex = t2.y + this.options.zIndexOffset, this._resetZIndex();
  }, _updateZIndex: function(t2) {
    this._icon && (this._icon.style.zIndex = this._zIndex + t2);
  }, _animateZoom: function(t2) {
    t2 = this._map._latLngToNewLayerPoint(this._latlng, t2.zoom, t2.center).round();
    this._setPos(t2);
  }, _initInteraction: function() {
    var t2;
    this.options.interactive && (M(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), pi && (t2 = this.options.draggable, this.dragging && (t2 = this.dragging.enabled(), this.dragging.disable()), this.dragging = new pi(this), t2 && this.dragging.enable()));
  }, setOpacity: function(t2) {
    return this.options.opacity = t2, this._map && this._updateOpacity(), this;
  }, _updateOpacity: function() {
    var t2 = this.options.opacity;
    this._icon && C(this._icon, t2), this._shadow && C(this._shadow, t2);
  }, _bringToFront: function() {
    this._updateZIndex(this.options.riseOffset);
  }, _resetZIndex: function() {
    this._updateZIndex(0);
  }, _panOnFocus: function() {
    var t2, e2, i2 = this._map;
    i2 && (t2 = (e2 = this.options.icon.options).iconSize ? m(e2.iconSize) : m(0, 0), e2 = e2.iconAnchor ? m(e2.iconAnchor) : m(0, 0), i2.panInside(this._latlng, { paddingTopLeft: e2, paddingBottomRight: t2.subtract(e2) }));
  }, _getPopupAnchor: function() {
    return this.options.icon.options.popupAnchor;
  }, _getTooltipAnchor: function() {
    return this.options.icon.options.tooltipAnchor;
  } });
  var fi = o.extend({ options: { stroke: true, color: "#3388ff", weight: 3, opacity: 1, lineCap: "round", lineJoin: "round", dashArray: null, dashOffset: null, fill: false, fillColor: null, fillOpacity: 0.2, fillRule: "evenodd", interactive: true, bubblingMouseEvents: true }, beforeAdd: function(t2) {
    this._renderer = t2.getRenderer(this);
  }, onAdd: function() {
    this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
  }, onRemove: function() {
    this._renderer._removePath(this);
  }, redraw: function() {
    return this._map && this._renderer._updatePath(this), this;
  }, setStyle: function(t2) {
    return c(this, t2), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && t2 && Object.prototype.hasOwnProperty.call(t2, "weight") && this._updateBounds()), this;
  }, bringToFront: function() {
    return this._renderer && this._renderer._bringToFront(this), this;
  }, bringToBack: function() {
    return this._renderer && this._renderer._bringToBack(this), this;
  }, getElement: function() {
    return this._path;
  }, _reset: function() {
    this._project(), this._update();
  }, _clickTolerance: function() {
    return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
  } }), gi = fi.extend({ options: { fill: true, radius: 10 }, initialize: function(t2, e2) {
    c(this, e2), this._latlng = w(t2), this._radius = this.options.radius;
  }, setLatLng: function(t2) {
    var e2 = this._latlng;
    return this._latlng = w(t2), this.redraw(), this.fire("move", { oldLatLng: e2, latlng: this._latlng });
  }, getLatLng: function() {
    return this._latlng;
  }, setRadius: function(t2) {
    return this.options.radius = this._radius = t2, this.redraw();
  }, getRadius: function() {
    return this._radius;
  }, setStyle: function(t2) {
    var e2 = t2 && t2.radius || this._radius;
    return fi.prototype.setStyle.call(this, t2), this.setRadius(e2), this;
  }, _project: function() {
    this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
  }, _updateBounds: function() {
    var t2 = this._radius, e2 = this._radiusY || t2, i2 = this._clickTolerance(), t2 = [t2 + i2, e2 + i2];
    this._pxBounds = new f(this._point.subtract(t2), this._point.add(t2));
  }, _update: function() {
    this._map && this._updatePath();
  }, _updatePath: function() {
    this._renderer._updateCircle(this);
  }, _empty: function() {
    return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
  }, _containsPoint: function(t2) {
    return t2.distanceTo(this._point) <= this._radius + this._clickTolerance();
  } });
  var vi = gi.extend({ initialize: function(t2, e2, i2) {
    if (c(this, e2 = "number" == typeof e2 ? l({}, i2, { radius: e2 }) : e2), this._latlng = w(t2), isNaN(this.options.radius)) throw new Error("Circle radius cannot be NaN");
    this._mRadius = this.options.radius;
  }, setRadius: function(t2) {
    return this._mRadius = t2, this.redraw();
  }, getRadius: function() {
    return this._mRadius;
  }, getBounds: function() {
    var t2 = [this._radius, this._radiusY || this._radius];
    return new s(this._map.layerPointToLatLng(this._point.subtract(t2)), this._map.layerPointToLatLng(this._point.add(t2)));
  }, setStyle: fi.prototype.setStyle, _project: function() {
    var t2, e2, i2, n2, o2, s2 = this._latlng.lng, r2 = this._latlng.lat, a2 = this._map, h2 = a2.options.crs;
    h2.distance === st.distance ? (n2 = Math.PI / 180, o2 = this._mRadius / st.R / n2, t2 = a2.project([r2 + o2, s2]), e2 = a2.project([r2 - o2, s2]), e2 = t2.add(e2).divideBy(2), i2 = a2.unproject(e2).lat, n2 = Math.acos((Math.cos(o2 * n2) - Math.sin(r2 * n2) * Math.sin(i2 * n2)) / (Math.cos(r2 * n2) * Math.cos(i2 * n2))) / n2, !isNaN(n2) && 0 !== n2 || (n2 = o2 / Math.cos(Math.PI / 180 * r2)), this._point = e2.subtract(a2.getPixelOrigin()), this._radius = isNaN(n2) ? 0 : e2.x - a2.project([i2, s2 - n2]).x, this._radiusY = e2.y - t2.y) : (o2 = h2.unproject(h2.project(this._latlng).subtract([this._mRadius, 0])), this._point = a2.latLngToLayerPoint(this._latlng), this._radius = this._point.x - a2.latLngToLayerPoint(o2).x), this._updateBounds();
  } });
  var yi = fi.extend({ options: { smoothFactor: 1, noClip: false }, initialize: function(t2, e2) {
    c(this, e2), this._setLatLngs(t2);
  }, getLatLngs: function() {
    return this._latlngs;
  }, setLatLngs: function(t2) {
    return this._setLatLngs(t2), this.redraw();
  }, isEmpty: function() {
    return !this._latlngs.length;
  }, closestLayerPoint: function(t2) {
    for (var e2 = 1 / 0, i2 = null, n2 = ri, o2 = 0, s2 = this._parts.length; o2 < s2; o2++) for (var r2 = this._parts[o2], a2 = 1, h2 = r2.length; a2 < h2; a2++) {
      var l2, u2, c2 = n2(t2, l2 = r2[a2 - 1], u2 = r2[a2], true);
      c2 < e2 && (e2 = c2, i2 = n2(t2, l2, u2));
    }
    return i2 && (i2.distance = Math.sqrt(e2)), i2;
  }, getCenter: function() {
    if (this._map) return hi(this._defaultShape(), this._map.options.crs);
    throw new Error("Must add layer to map before using getCenter()");
  }, getBounds: function() {
    return this._bounds;
  }, addLatLng: function(t2, e2) {
    return e2 = e2 || this._defaultShape(), t2 = w(t2), e2.push(t2), this._bounds.extend(t2), this.redraw();
  }, _setLatLngs: function(t2) {
    this._bounds = new s(), this._latlngs = this._convertLatLngs(t2);
  }, _defaultShape: function() {
    return I(this._latlngs) ? this._latlngs : this._latlngs[0];
  }, _convertLatLngs: function(t2) {
    for (var e2 = [], i2 = I(t2), n2 = 0, o2 = t2.length; n2 < o2; n2++) i2 ? (e2[n2] = w(t2[n2]), this._bounds.extend(e2[n2])) : e2[n2] = this._convertLatLngs(t2[n2]);
    return e2;
  }, _project: function() {
    var t2 = new f();
    this._rings = [], this._projectLatlngs(this._latlngs, this._rings, t2), this._bounds.isValid() && t2.isValid() && (this._rawPxBounds = t2, this._updateBounds());
  }, _updateBounds: function() {
    var t2 = this._clickTolerance(), t2 = new p(t2, t2);
    this._rawPxBounds && (this._pxBounds = new f([this._rawPxBounds.min.subtract(t2), this._rawPxBounds.max.add(t2)]));
  }, _projectLatlngs: function(t2, e2, i2) {
    var n2, o2, s2 = t2[0] instanceof v, r2 = t2.length;
    if (s2) {
      for (o2 = [], n2 = 0; n2 < r2; n2++) o2[n2] = this._map.latLngToLayerPoint(t2[n2]), i2.extend(o2[n2]);
      e2.push(o2);
    } else for (n2 = 0; n2 < r2; n2++) this._projectLatlngs(t2[n2], e2, i2);
  }, _clipPoints: function() {
    var t2 = this._renderer._bounds;
    if (this._parts = [], this._pxBounds && this._pxBounds.intersects(t2)) if (this.options.noClip) this._parts = this._rings;
    else for (var e2, i2, n2, o2, s2 = this._parts, r2 = 0, a2 = 0, h2 = this._rings.length; r2 < h2; r2++) for (e2 = 0, i2 = (o2 = this._rings[r2]).length; e2 < i2 - 1; e2++) (n2 = ni(o2[e2], o2[e2 + 1], t2, e2, true)) && (s2[a2] = s2[a2] || [], s2[a2].push(n2[0]), n2[1] === o2[e2 + 1] && e2 !== i2 - 2 || (s2[a2].push(n2[1]), a2++));
  }, _simplifyPoints: function() {
    for (var t2 = this._parts, e2 = this.options.smoothFactor, i2 = 0, n2 = t2.length; i2 < n2; i2++) t2[i2] = ei(t2[i2], e2);
  }, _update: function() {
    this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
  }, _updatePath: function() {
    this._renderer._updatePoly(this);
  }, _containsPoint: function(t2, e2) {
    var i2, n2, o2, s2, r2, a2, h2 = this._clickTolerance();
    if (this._pxBounds && this._pxBounds.contains(t2)) {
      for (i2 = 0, s2 = this._parts.length; i2 < s2; i2++) for (n2 = 0, o2 = (r2 = (a2 = this._parts[i2]).length) - 1; n2 < r2; o2 = n2++) if ((e2 || 0 !== n2) && ii(t2, a2[o2], a2[n2]) <= h2) return true;
    }
    return false;
  } });
  yi._flat = ai;
  var xi = yi.extend({ options: { fill: true }, isEmpty: function() {
    return !this._latlngs.length || !this._latlngs[0].length;
  }, getCenter: function() {
    if (this._map) return $e(this._defaultShape(), this._map.options.crs);
    throw new Error("Must add layer to map before using getCenter()");
  }, _convertLatLngs: function(t2) {
    var t2 = yi.prototype._convertLatLngs.call(this, t2), e2 = t2.length;
    return 2 <= e2 && t2[0] instanceof v && t2[0].equals(t2[e2 - 1]) && t2.pop(), t2;
  }, _setLatLngs: function(t2) {
    yi.prototype._setLatLngs.call(this, t2), I(this._latlngs) && (this._latlngs = [this._latlngs]);
  }, _defaultShape: function() {
    return (I(this._latlngs[0]) ? this._latlngs : this._latlngs[0])[0];
  }, _clipPoints: function() {
    var t2 = this._renderer._bounds, e2 = this.options.weight, e2 = new p(e2, e2), t2 = new f(t2.min.subtract(e2), t2.max.add(e2));
    if (this._parts = [], this._pxBounds && this._pxBounds.intersects(t2)) if (this.options.noClip) this._parts = this._rings;
    else for (var i2, n2 = 0, o2 = this._rings.length; n2 < o2; n2++) (i2 = Je(this._rings[n2], t2, true)).length && this._parts.push(i2);
  }, _updatePath: function() {
    this._renderer._updatePoly(this, true);
  }, _containsPoint: function(t2) {
    var e2, i2, n2, o2, s2, r2, a2, h2, l2 = false;
    if (!this._pxBounds || !this._pxBounds.contains(t2)) return false;
    for (o2 = 0, a2 = this._parts.length; o2 < a2; o2++) for (s2 = 0, r2 = (h2 = (e2 = this._parts[o2]).length) - 1; s2 < h2; r2 = s2++) i2 = e2[s2], n2 = e2[r2], i2.y > t2.y != n2.y > t2.y && t2.x < (n2.x - i2.x) * (t2.y - i2.y) / (n2.y - i2.y) + i2.x && (l2 = !l2);
    return l2 || yi.prototype._containsPoint.call(this, t2, true);
  } });
  var wi = ci.extend({ initialize: function(t2, e2) {
    c(this, e2), this._layers = {}, t2 && this.addData(t2);
  }, addData: function(t2) {
    var e2, i2, n2, o2 = d(t2) ? t2 : t2.features;
    if (o2) {
      for (e2 = 0, i2 = o2.length; e2 < i2; e2++) ((n2 = o2[e2]).geometries || n2.geometry || n2.features || n2.coordinates) && this.addData(n2);
      return this;
    }
    var s2, r2 = this.options;
    return (!r2.filter || r2.filter(t2)) && (s2 = bi(t2, r2)) ? (s2.feature = Zi(t2), s2.defaultOptions = s2.options, this.resetStyle(s2), r2.onEachFeature && r2.onEachFeature(t2, s2), this.addLayer(s2)) : this;
  }, resetStyle: function(t2) {
    return void 0 === t2 ? this.eachLayer(this.resetStyle, this) : (t2.options = l({}, t2.defaultOptions), this._setLayerStyle(t2, this.options.style), this);
  }, setStyle: function(e2) {
    return this.eachLayer(function(t2) {
      this._setLayerStyle(t2, e2);
    }, this);
  }, _setLayerStyle: function(t2, e2) {
    t2.setStyle && ("function" == typeof e2 && (e2 = e2(t2.feature)), t2.setStyle(e2));
  } });
  function bi(t2, e2) {
    var i2, n2, o2, s2, r2 = "Feature" === t2.type ? t2.geometry : t2, a2 = r2 ? r2.coordinates : null, h2 = [], l2 = e2 && e2.pointToLayer, u2 = e2 && e2.coordsToLatLng || Li;
    if (!a2 && !r2) return null;
    switch (r2.type) {
      case "Point":
        return Pi(l2, t2, i2 = u2(a2), e2);
      case "MultiPoint":
        for (o2 = 0, s2 = a2.length; o2 < s2; o2++) i2 = u2(a2[o2]), h2.push(Pi(l2, t2, i2, e2));
        return new ci(h2);
      case "LineString":
      case "MultiLineString":
        return n2 = Ti(a2, "LineString" === r2.type ? 0 : 1, u2), new yi(n2, e2);
      case "Polygon":
      case "MultiPolygon":
        return n2 = Ti(a2, "Polygon" === r2.type ? 1 : 2, u2), new xi(n2, e2);
      case "GeometryCollection":
        for (o2 = 0, s2 = r2.geometries.length; o2 < s2; o2++) {
          var c2 = bi({ geometry: r2.geometries[o2], type: "Feature", properties: t2.properties }, e2);
          c2 && h2.push(c2);
        }
        return new ci(h2);
      case "FeatureCollection":
        for (o2 = 0, s2 = r2.features.length; o2 < s2; o2++) {
          var d2 = bi(r2.features[o2], e2);
          d2 && h2.push(d2);
        }
        return new ci(h2);
      default:
        throw new Error("Invalid GeoJSON object.");
    }
  }
  function Pi(t2, e2, i2, n2) {
    return t2 ? t2(e2, i2) : new mi(i2, n2 && n2.markersInheritOptions && n2);
  }
  function Li(t2) {
    return new v(t2[1], t2[0], t2[2]);
  }
  function Ti(t2, e2, i2) {
    for (var n2, o2 = [], s2 = 0, r2 = t2.length; s2 < r2; s2++) n2 = e2 ? Ti(t2[s2], e2 - 1, i2) : (i2 || Li)(t2[s2]), o2.push(n2);
    return o2;
  }
  function Mi(t2, e2) {
    return void 0 !== (t2 = w(t2)).alt ? [i(t2.lng, e2), i(t2.lat, e2), i(t2.alt, e2)] : [i(t2.lng, e2), i(t2.lat, e2)];
  }
  function zi(t2, e2, i2, n2) {
    for (var o2 = [], s2 = 0, r2 = t2.length; s2 < r2; s2++) o2.push(e2 ? zi(t2[s2], I(t2[s2]) ? 0 : e2 - 1, i2, n2) : Mi(t2[s2], n2));
    return !e2 && i2 && 0 < o2.length && o2.push(o2[0].slice()), o2;
  }
  function Ci(t2, e2) {
    return t2.feature ? l({}, t2.feature, { geometry: e2 }) : Zi(e2);
  }
  function Zi(t2) {
    return "Feature" === t2.type || "FeatureCollection" === t2.type ? t2 : { type: "Feature", properties: {}, geometry: t2 };
  }
  Tt = { toGeoJSON: function(t2) {
    return Ci(this, { type: "Point", coordinates: Mi(this.getLatLng(), t2) });
  } };
  function Si(t2, e2) {
    return new wi(t2, e2);
  }
  mi.include(Tt), vi.include(Tt), gi.include(Tt), yi.include({ toGeoJSON: function(t2) {
    var e2 = !I(this._latlngs);
    return Ci(this, { type: (e2 ? "Multi" : "") + "LineString", coordinates: zi(this._latlngs, e2 ? 1 : 0, false, t2) });
  } }), xi.include({ toGeoJSON: function(t2) {
    var e2 = !I(this._latlngs), i2 = e2 && !I(this._latlngs[0]), t2 = zi(this._latlngs, i2 ? 2 : e2 ? 1 : 0, true, t2);
    return Ci(this, { type: (i2 ? "Multi" : "") + "Polygon", coordinates: t2 = e2 ? t2 : [t2] });
  } }), ui.include({ toMultiPoint: function(e2) {
    var i2 = [];
    return this.eachLayer(function(t2) {
      i2.push(t2.toGeoJSON(e2).geometry.coordinates);
    }), Ci(this, { type: "MultiPoint", coordinates: i2 });
  }, toGeoJSON: function(e2) {
    var i2, n2, t2 = this.feature && this.feature.geometry && this.feature.geometry.type;
    return "MultiPoint" === t2 ? this.toMultiPoint(e2) : (i2 = "GeometryCollection" === t2, n2 = [], this.eachLayer(function(t3) {
      t3.toGeoJSON && (t3 = t3.toGeoJSON(e2), i2 ? n2.push(t3.geometry) : "FeatureCollection" === (t3 = Zi(t3)).type ? n2.push.apply(n2, t3.features) : n2.push(t3));
    }), i2 ? Ci(this, { geometries: n2, type: "GeometryCollection" }) : { type: "FeatureCollection", features: n2 });
  } });
  var Mt = Si, Ei = o.extend({ options: { opacity: 1, alt: "", interactive: false, crossOrigin: false, errorOverlayUrl: "", zIndex: 1, className: "" }, initialize: function(t2, e2, i2) {
    this._url = t2, this._bounds = g(e2), c(this, i2);
  }, onAdd: function() {
    this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (M(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
  }, onRemove: function() {
    T(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
  }, setOpacity: function(t2) {
    return this.options.opacity = t2, this._image && this._updateOpacity(), this;
  }, setStyle: function(t2) {
    return t2.opacity && this.setOpacity(t2.opacity), this;
  }, bringToFront: function() {
    return this._map && fe(this._image), this;
  }, bringToBack: function() {
    return this._map && ge(this._image), this;
  }, setUrl: function(t2) {
    return this._url = t2, this._image && (this._image.src = t2), this;
  }, setBounds: function(t2) {
    return this._bounds = g(t2), this._map && this._reset(), this;
  }, getEvents: function() {
    var t2 = { zoom: this._reset, viewreset: this._reset };
    return this._zoomAnimated && (t2.zoomanim = this._animateZoom), t2;
  }, setZIndex: function(t2) {
    return this.options.zIndex = t2, this._updateZIndex(), this;
  }, getBounds: function() {
    return this._bounds;
  }, getElement: function() {
    return this._image;
  }, _initImage: function() {
    var t2 = "IMG" === this._url.tagName, e2 = this._image = t2 ? this._url : P("img");
    M(e2, "leaflet-image-layer"), this._zoomAnimated && M(e2, "leaflet-zoom-animated"), this.options.className && M(e2, this.options.className), e2.onselectstart = u, e2.onmousemove = u, e2.onload = a(this.fire, this, "load"), e2.onerror = a(this._overlayOnError, this, "error"), !this.options.crossOrigin && "" !== this.options.crossOrigin || (e2.crossOrigin = true === this.options.crossOrigin ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), t2 ? this._url = e2.src : (e2.src = this._url, e2.alt = this.options.alt);
  }, _animateZoom: function(t2) {
    var e2 = this._map.getZoomScale(t2.zoom), t2 = this._map._latLngBoundsToNewLayerBounds(this._bounds, t2.zoom, t2.center).min;
    be(this._image, t2, e2);
  }, _reset: function() {
    var t2 = this._image, e2 = new f(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast())), i2 = e2.getSize();
    Z(t2, e2.min), t2.style.width = i2.x + "px", t2.style.height = i2.y + "px";
  }, _updateOpacity: function() {
    C(this._image, this.options.opacity);
  }, _updateZIndex: function() {
    this._image && void 0 !== this.options.zIndex && null !== this.options.zIndex && (this._image.style.zIndex = this.options.zIndex);
  }, _overlayOnError: function() {
    this.fire("error");
    var t2 = this.options.errorOverlayUrl;
    t2 && this._url !== t2 && (this._url = t2, this._image.src = t2);
  }, getCenter: function() {
    return this._bounds.getCenter();
  } }), ki = Ei.extend({ options: { autoplay: true, loop: true, keepAspectRatio: true, muted: false, playsInline: true }, _initImage: function() {
    var t2 = "VIDEO" === this._url.tagName, e2 = this._image = t2 ? this._url : P("video");
    if (M(e2, "leaflet-image-layer"), this._zoomAnimated && M(e2, "leaflet-zoom-animated"), this.options.className && M(e2, this.options.className), e2.onselectstart = u, e2.onmousemove = u, e2.onloadeddata = a(this.fire, this, "load"), t2) {
      for (var i2 = e2.getElementsByTagName("source"), n2 = [], o2 = 0; o2 < i2.length; o2++) n2.push(i2[o2].src);
      this._url = 0 < i2.length ? n2 : [e2.src];
    } else {
      d(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(e2.style, "objectFit") && (e2.style.objectFit = "fill"), e2.autoplay = !!this.options.autoplay, e2.loop = !!this.options.loop, e2.muted = !!this.options.muted, e2.playsInline = !!this.options.playsInline;
      for (var s2 = 0; s2 < this._url.length; s2++) {
        var r2 = P("source");
        r2.src = this._url[s2], e2.appendChild(r2);
      }
    }
  } });
  var Oi = Ei.extend({ _initImage: function() {
    var t2 = this._image = this._url;
    M(t2, "leaflet-image-layer"), this._zoomAnimated && M(t2, "leaflet-zoom-animated"), this.options.className && M(t2, this.options.className), t2.onselectstart = u, t2.onmousemove = u;
  } });
  var Ai = o.extend({ options: { interactive: false, offset: [0, 0], className: "", pane: void 0, content: "" }, initialize: function(t2, e2) {
    t2 && (t2 instanceof v || d(t2)) ? (this._latlng = w(t2), c(this, e2)) : (c(this, t2), this._source = e2), this.options.content && (this._content = this.options.content);
  }, openOn: function(t2) {
    return (t2 = arguments.length ? t2 : this._source._map).hasLayer(this) || t2.addLayer(this), this;
  }, close: function() {
    return this._map && this._map.removeLayer(this), this;
  }, toggle: function(t2) {
    return this._map ? this.close() : (arguments.length ? this._source = t2 : t2 = this._source, this._prepareOpen(), this.openOn(t2._map)), this;
  }, onAdd: function(t2) {
    this._zoomAnimated = t2._zoomAnimated, this._container || this._initLayout(), t2._fadeAnimated && C(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), t2._fadeAnimated && C(this._container, 1), this.bringToFront(), this.options.interactive && (M(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
  }, onRemove: function(t2) {
    t2._fadeAnimated ? (C(this._container, 0), this._removeTimeout = setTimeout(a(T, void 0, this._container), 200)) : T(this._container), this.options.interactive && (z(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
  }, getLatLng: function() {
    return this._latlng;
  }, setLatLng: function(t2) {
    return this._latlng = w(t2), this._map && (this._updatePosition(), this._adjustPan()), this;
  }, getContent: function() {
    return this._content;
  }, setContent: function(t2) {
    return this._content = t2, this.update(), this;
  }, getElement: function() {
    return this._container;
  }, update: function() {
    this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
  }, getEvents: function() {
    var t2 = { zoom: this._updatePosition, viewreset: this._updatePosition };
    return this._zoomAnimated && (t2.zoomanim = this._animateZoom), t2;
  }, isOpen: function() {
    return !!this._map && this._map.hasLayer(this);
  }, bringToFront: function() {
    return this._map && fe(this._container), this;
  }, bringToBack: function() {
    return this._map && ge(this._container), this;
  }, _prepareOpen: function(t2) {
    if (!(i2 = this._source)._map) return false;
    if (i2 instanceof ci) {
      var e2, i2 = null, n2 = this._source._layers;
      for (e2 in n2) if (n2[e2]._map) {
        i2 = n2[e2];
        break;
      }
      if (!i2) return false;
      this._source = i2;
    }
    if (!t2) if (i2.getCenter) t2 = i2.getCenter();
    else if (i2.getLatLng) t2 = i2.getLatLng();
    else {
      if (!i2.getBounds) throw new Error("Unable to get source layer LatLng.");
      t2 = i2.getBounds().getCenter();
    }
    return this.setLatLng(t2), this._map && this.update(), true;
  }, _updateContent: function() {
    if (this._content) {
      var t2 = this._contentNode, e2 = "function" == typeof this._content ? this._content(this._source || this) : this._content;
      if ("string" == typeof e2) t2.innerHTML = e2;
      else {
        for (; t2.hasChildNodes(); ) t2.removeChild(t2.firstChild);
        t2.appendChild(e2);
      }
      this.fire("contentupdate");
    }
  }, _updatePosition: function() {
    var t2, e2, i2;
    this._map && (e2 = this._map.latLngToLayerPoint(this._latlng), t2 = m(this.options.offset), i2 = this._getAnchor(), this._zoomAnimated ? Z(this._container, e2.add(i2)) : t2 = t2.add(e2).add(i2), e2 = this._containerBottom = -t2.y, i2 = this._containerLeft = -Math.round(this._containerWidth / 2) + t2.x, this._container.style.bottom = e2 + "px", this._container.style.left = i2 + "px");
  }, _getAnchor: function() {
    return [0, 0];
  } }), Bi = (A.include({ _initOverlay: function(t2, e2, i2, n2) {
    var o2 = e2;
    return o2 instanceof t2 || (o2 = new t2(n2).setContent(e2)), i2 && o2.setLatLng(i2), o2;
  } }), o.include({ _initOverlay: function(t2, e2, i2, n2) {
    var o2 = i2;
    return o2 instanceof t2 ? (c(o2, n2), o2._source = this) : (o2 = e2 && !n2 ? e2 : new t2(n2, this)).setContent(i2), o2;
  } }), Ai.extend({ options: { pane: "popupPane", offset: [0, 7], maxWidth: 300, minWidth: 50, maxHeight: null, autoPan: true, autoPanPaddingTopLeft: null, autoPanPaddingBottomRight: null, autoPanPadding: [5, 5], keepInView: false, closeButton: true, autoClose: true, closeOnEscapeKey: true, className: "" }, openOn: function(t2) {
    return !(t2 = arguments.length ? t2 : this._source._map).hasLayer(this) && t2._popup && t2._popup.options.autoClose && t2.removeLayer(t2._popup), t2._popup = this, Ai.prototype.openOn.call(this, t2);
  }, onAdd: function(t2) {
    Ai.prototype.onAdd.call(this, t2), t2.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, true), this._source instanceof fi || this._source.on("preclick", Ae));
  }, onRemove: function(t2) {
    Ai.prototype.onRemove.call(this, t2), t2.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, true), this._source instanceof fi || this._source.off("preclick", Ae));
  }, getEvents: function() {
    var t2 = Ai.prototype.getEvents.call(this);
    return (void 0 !== this.options.closeOnClick ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (t2.preclick = this.close), this.options.keepInView && (t2.moveend = this._adjustPan), t2;
  }, _initLayout: function() {
    var t2 = "leaflet-popup", e2 = this._container = P("div", t2 + " " + (this.options.className || "") + " leaflet-zoom-animated"), i2 = this._wrapper = P("div", t2 + "-content-wrapper", e2);
    this._contentNode = P("div", t2 + "-content", i2), Ie(e2), Be(this._contentNode), S(e2, "contextmenu", Ae), this._tipContainer = P("div", t2 + "-tip-container", e2), this._tip = P("div", t2 + "-tip", this._tipContainer), this.options.closeButton && ((i2 = this._closeButton = P("a", t2 + "-close-button", e2)).setAttribute("role", "button"), i2.setAttribute("aria-label", "Close popup"), i2.href = "#close", i2.innerHTML = '<span aria-hidden="true">&#215;</span>', S(i2, "click", function(t3) {
      O(t3), this.close();
    }, this));
  }, _updateLayout: function() {
    var t2 = this._contentNode, e2 = t2.style, i2 = (e2.width = "", e2.whiteSpace = "nowrap", t2.offsetWidth), i2 = Math.min(i2, this.options.maxWidth), i2 = (i2 = Math.max(i2, this.options.minWidth), e2.width = i2 + 1 + "px", e2.whiteSpace = "", e2.height = "", t2.offsetHeight), n2 = this.options.maxHeight, o2 = "leaflet-popup-scrolled";
    (n2 && n2 < i2 ? (e2.height = n2 + "px", M) : z)(t2, o2), this._containerWidth = this._container.offsetWidth;
  }, _animateZoom: function(t2) {
    var t2 = this._map._latLngToNewLayerPoint(this._latlng, t2.zoom, t2.center), e2 = this._getAnchor();
    Z(this._container, t2.add(e2));
  }, _adjustPan: function() {
    var t2, e2, i2, n2, o2, s2, r2, a2;
    this.options.autoPan && (this._map._panAnim && this._map._panAnim.stop(), this._autopanning ? this._autopanning = false : (t2 = this._map, e2 = parseInt(pe(this._container, "marginBottom"), 10) || 0, e2 = this._container.offsetHeight + e2, a2 = this._containerWidth, (i2 = new p(this._containerLeft, -e2 - this._containerBottom))._add(Pe(this._container)), i2 = t2.layerPointToContainerPoint(i2), o2 = m(this.options.autoPanPadding), n2 = m(this.options.autoPanPaddingTopLeft || o2), o2 = m(this.options.autoPanPaddingBottomRight || o2), s2 = t2.getSize(), r2 = 0, i2.x + a2 + o2.x > s2.x && (r2 = i2.x + a2 - s2.x + o2.x), i2.x - r2 - n2.x < (a2 = 0) && (r2 = i2.x - n2.x), i2.y + e2 + o2.y > s2.y && (a2 = i2.y + e2 - s2.y + o2.y), i2.y - a2 - n2.y < 0 && (a2 = i2.y - n2.y), (r2 || a2) && (this.options.keepInView && (this._autopanning = true), t2.fire("autopanstart").panBy([r2, a2]))));
  }, _getAnchor: function() {
    return m(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
  } })), Ii = (A.mergeOptions({ closePopupOnClick: true }), A.include({ openPopup: function(t2, e2, i2) {
    return this._initOverlay(Bi, t2, e2, i2).openOn(this), this;
  }, closePopup: function(t2) {
    return (t2 = arguments.length ? t2 : this._popup) && t2.close(), this;
  } }), o.include({ bindPopup: function(t2, e2) {
    return this._popup = this._initOverlay(Bi, this._popup, t2, e2), this._popupHandlersAdded || (this.on({ click: this._openPopup, keypress: this._onKeyPress, remove: this.closePopup, move: this._movePopup }), this._popupHandlersAdded = true), this;
  }, unbindPopup: function() {
    return this._popup && (this.off({ click: this._openPopup, keypress: this._onKeyPress, remove: this.closePopup, move: this._movePopup }), this._popupHandlersAdded = false, this._popup = null), this;
  }, openPopup: function(t2) {
    return this._popup && (this instanceof ci || (this._popup._source = this), this._popup._prepareOpen(t2 || this._latlng) && this._popup.openOn(this._map)), this;
  }, closePopup: function() {
    return this._popup && this._popup.close(), this;
  }, togglePopup: function() {
    return this._popup && this._popup.toggle(this), this;
  }, isPopupOpen: function() {
    return !!this._popup && this._popup.isOpen();
  }, setPopupContent: function(t2) {
    return this._popup && this._popup.setContent(t2), this;
  }, getPopup: function() {
    return this._popup;
  }, _openPopup: function(t2) {
    var e2;
    this._popup && this._map && (Re(t2), e2 = t2.layer || t2.target, this._popup._source !== e2 || e2 instanceof fi ? (this._popup._source = e2, this.openPopup(t2.latlng)) : this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(t2.latlng));
  }, _movePopup: function(t2) {
    this._popup.setLatLng(t2.latlng);
  }, _onKeyPress: function(t2) {
    13 === t2.originalEvent.keyCode && this._openPopup(t2);
  } }), Ai.extend({ options: { pane: "tooltipPane", offset: [0, 0], direction: "auto", permanent: false, sticky: false, opacity: 0.9 }, onAdd: function(t2) {
    Ai.prototype.onAdd.call(this, t2), this.setOpacity(this.options.opacity), t2.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, true));
  }, onRemove: function(t2) {
    Ai.prototype.onRemove.call(this, t2), t2.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, true));
  }, getEvents: function() {
    var t2 = Ai.prototype.getEvents.call(this);
    return this.options.permanent || (t2.preclick = this.close), t2;
  }, _initLayout: function() {
    var t2 = "leaflet-tooltip " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
    this._contentNode = this._container = P("div", t2), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + h(this));
  }, _updateLayout: function() {
  }, _adjustPan: function() {
  }, _setPosition: function(t2) {
    var e2, i2 = this._map, n2 = this._container, o2 = i2.latLngToContainerPoint(i2.getCenter()), i2 = i2.layerPointToContainerPoint(t2), s2 = this.options.direction, r2 = n2.offsetWidth, a2 = n2.offsetHeight, h2 = m(this.options.offset), l2 = this._getAnchor(), i2 = "top" === s2 ? (e2 = r2 / 2, a2) : "bottom" === s2 ? (e2 = r2 / 2, 0) : (e2 = "center" === s2 ? r2 / 2 : "right" === s2 ? 0 : "left" === s2 ? r2 : i2.x < o2.x ? (s2 = "right", 0) : (s2 = "left", r2 + 2 * (h2.x + l2.x)), a2 / 2);
    t2 = t2.subtract(m(e2, i2, true)).add(h2).add(l2), z(n2, "leaflet-tooltip-right"), z(n2, "leaflet-tooltip-left"), z(n2, "leaflet-tooltip-top"), z(n2, "leaflet-tooltip-bottom"), M(n2, "leaflet-tooltip-" + s2), Z(n2, t2);
  }, _updatePosition: function() {
    var t2 = this._map.latLngToLayerPoint(this._latlng);
    this._setPosition(t2);
  }, setOpacity: function(t2) {
    this.options.opacity = t2, this._container && C(this._container, t2);
  }, _animateZoom: function(t2) {
    t2 = this._map._latLngToNewLayerPoint(this._latlng, t2.zoom, t2.center);
    this._setPosition(t2);
  }, _getAnchor: function() {
    return m(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
  } })), Ri = (A.include({ openTooltip: function(t2, e2, i2) {
    return this._initOverlay(Ii, t2, e2, i2).openOn(this), this;
  }, closeTooltip: function(t2) {
    return t2.close(), this;
  } }), o.include({ bindTooltip: function(t2, e2) {
    return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(Ii, this._tooltip, t2, e2), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
  }, unbindTooltip: function() {
    return this._tooltip && (this._initTooltipInteractions(true), this.closeTooltip(), this._tooltip = null), this;
  }, _initTooltipInteractions: function(t2) {
    var e2, i2;
    !t2 && this._tooltipHandlersAdded || (e2 = t2 ? "off" : "on", i2 = { remove: this.closeTooltip, move: this._moveTooltip }, this._tooltip.options.permanent ? i2.add = this._openTooltip : (i2.mouseover = this._openTooltip, i2.mouseout = this.closeTooltip, i2.click = this._openTooltip, this._map ? this._addFocusListeners() : i2.add = this._addFocusListeners), this._tooltip.options.sticky && (i2.mousemove = this._moveTooltip), this[e2](i2), this._tooltipHandlersAdded = !t2);
  }, openTooltip: function(t2) {
    return this._tooltip && (this instanceof ci || (this._tooltip._source = this), this._tooltip._prepareOpen(t2) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
  }, closeTooltip: function() {
    if (this._tooltip) return this._tooltip.close();
  }, toggleTooltip: function() {
    return this._tooltip && this._tooltip.toggle(this), this;
  }, isTooltipOpen: function() {
    return this._tooltip.isOpen();
  }, setTooltipContent: function(t2) {
    return this._tooltip && this._tooltip.setContent(t2), this;
  }, getTooltip: function() {
    return this._tooltip;
  }, _addFocusListeners: function() {
    this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
  }, _addFocusListenersOnLayer: function(t2) {
    var e2 = "function" == typeof t2.getElement && t2.getElement();
    e2 && (S(e2, "focus", function() {
      this._tooltip._source = t2, this.openTooltip();
    }, this), S(e2, "blur", this.closeTooltip, this));
  }, _setAriaDescribedByOnLayer: function(t2) {
    t2 = "function" == typeof t2.getElement && t2.getElement();
    t2 && t2.setAttribute("aria-describedby", this._tooltip._container.id);
  }, _openTooltip: function(t2) {
    var e2;
    this._tooltip && this._map && (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag ? (this._openOnceFlag = true, (e2 = this)._map.once("moveend", function() {
      e2._openOnceFlag = false, e2._openTooltip(t2);
    })) : (this._tooltip._source = t2.layer || t2.target, this.openTooltip(this._tooltip.options.sticky ? t2.latlng : void 0)));
  }, _moveTooltip: function(t2) {
    var e2 = t2.latlng;
    this._tooltip.options.sticky && t2.originalEvent && (t2 = this._map.mouseEventToContainerPoint(t2.originalEvent), t2 = this._map.containerPointToLayerPoint(t2), e2 = this._map.layerPointToLatLng(t2)), this._tooltip.setLatLng(e2);
  } }), di.extend({ options: { iconSize: [12, 12], html: false, bgPos: null, className: "leaflet-div-icon" }, createIcon: function(t2) {
    var t2 = t2 && "DIV" === t2.tagName ? t2 : document.createElement("div"), e2 = this.options;
    return e2.html instanceof Element ? (me(t2), t2.appendChild(e2.html)) : t2.innerHTML = false !== e2.html ? e2.html : "", e2.bgPos && (e2 = m(e2.bgPos), t2.style.backgroundPosition = -e2.x + "px " + -e2.y + "px"), this._setIconStyles(t2, "icon"), t2;
  }, createShadow: function() {
    return null;
  } }));
  di.Default = _i;
  var Ni = o.extend({ options: { tileSize: 256, opacity: 1, updateWhenIdle: b.mobile, updateWhenZooming: true, updateInterval: 200, zIndex: 1, bounds: null, minZoom: 0, maxZoom: void 0, maxNativeZoom: void 0, minNativeZoom: void 0, noWrap: false, pane: "tilePane", className: "", keepBuffer: 2 }, initialize: function(t2) {
    c(this, t2);
  }, onAdd: function() {
    this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
  }, beforeAdd: function(t2) {
    t2._addZoomLimit(this);
  }, onRemove: function(t2) {
    this._removeAllTiles(), T(this._container), t2._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
  }, bringToFront: function() {
    return this._map && (fe(this._container), this._setAutoZIndex(Math.max)), this;
  }, bringToBack: function() {
    return this._map && (ge(this._container), this._setAutoZIndex(Math.min)), this;
  }, getContainer: function() {
    return this._container;
  }, setOpacity: function(t2) {
    return this.options.opacity = t2, this._updateOpacity(), this;
  }, setZIndex: function(t2) {
    return this.options.zIndex = t2, this._updateZIndex(), this;
  }, isLoading: function() {
    return this._loading;
  }, redraw: function() {
    var t2;
    return this._map && (this._removeAllTiles(), (t2 = this._clampZoom(this._map.getZoom())) !== this._tileZoom && (this._tileZoom = t2, this._updateLevels()), this._update()), this;
  }, getEvents: function() {
    var t2 = { viewprereset: this._invalidateAll, viewreset: this._resetView, zoom: this._resetView, moveend: this._onMoveEnd };
    return this.options.updateWhenIdle || (this._onMove || (this._onMove = j(this._onMoveEnd, this.options.updateInterval, this)), t2.move = this._onMove), this._zoomAnimated && (t2.zoomanim = this._animateZoom), t2;
  }, createTile: function() {
    return document.createElement("div");
  }, getTileSize: function() {
    var t2 = this.options.tileSize;
    return t2 instanceof p ? t2 : new p(t2, t2);
  }, _updateZIndex: function() {
    this._container && void 0 !== this.options.zIndex && null !== this.options.zIndex && (this._container.style.zIndex = this.options.zIndex);
  }, _setAutoZIndex: function(t2) {
    for (var e2, i2 = this.getPane().children, n2 = -t2(-1 / 0, 1 / 0), o2 = 0, s2 = i2.length; o2 < s2; o2++) e2 = i2[o2].style.zIndex, i2[o2] !== this._container && e2 && (n2 = t2(n2, +e2));
    isFinite(n2) && (this.options.zIndex = n2 + t2(-1, 1), this._updateZIndex());
  }, _updateOpacity: function() {
    if (this._map && !b.ielt9) {
      C(this._container, this.options.opacity);
      var t2, e2 = +/* @__PURE__ */ new Date(), i2 = false, n2 = false;
      for (t2 in this._tiles) {
        var o2, s2 = this._tiles[t2];
        s2.current && s2.loaded && (o2 = Math.min(1, (e2 - s2.loaded) / 200), C(s2.el, o2), o2 < 1 ? i2 = true : (s2.active ? n2 = true : this._onOpaqueTile(s2), s2.active = true));
      }
      n2 && !this._noPrune && this._pruneTiles(), i2 && (r(this._fadeFrame), this._fadeFrame = x(this._updateOpacity, this));
    }
  }, _onOpaqueTile: u, _initContainer: function() {
    this._container || (this._container = P("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
  }, _updateLevels: function() {
    var t2 = this._tileZoom, e2 = this.options.maxZoom;
    if (void 0 !== t2) {
      for (var i2 in this._levels) i2 = Number(i2), this._levels[i2].el.children.length || i2 === t2 ? (this._levels[i2].el.style.zIndex = e2 - Math.abs(t2 - i2), this._onUpdateLevel(i2)) : (T(this._levels[i2].el), this._removeTilesAtZoom(i2), this._onRemoveLevel(i2), delete this._levels[i2]);
      var n2 = this._levels[t2], o2 = this._map;
      return n2 || ((n2 = this._levels[t2] = {}).el = P("div", "leaflet-tile-container leaflet-zoom-animated", this._container), n2.el.style.zIndex = e2, n2.origin = o2.project(o2.unproject(o2.getPixelOrigin()), t2).round(), n2.zoom = t2, this._setZoomTransform(n2, o2.getCenter(), o2.getZoom()), u(n2.el.offsetWidth), this._onCreateLevel(n2)), this._level = n2;
    }
  }, _onUpdateLevel: u, _onRemoveLevel: u, _onCreateLevel: u, _pruneTiles: function() {
    if (this._map) {
      var t2, e2, i2, n2 = this._map.getZoom();
      if (n2 > this.options.maxZoom || n2 < this.options.minZoom) this._removeAllTiles();
      else {
        for (t2 in this._tiles) (i2 = this._tiles[t2]).retain = i2.current;
        for (t2 in this._tiles) (i2 = this._tiles[t2]).current && !i2.active && (e2 = i2.coords, this._retainParent(e2.x, e2.y, e2.z, e2.z - 5) || this._retainChildren(e2.x, e2.y, e2.z, e2.z + 2));
        for (t2 in this._tiles) this._tiles[t2].retain || this._removeTile(t2);
      }
    }
  }, _removeTilesAtZoom: function(t2) {
    for (var e2 in this._tiles) this._tiles[e2].coords.z === t2 && this._removeTile(e2);
  }, _removeAllTiles: function() {
    for (var t2 in this._tiles) this._removeTile(t2);
  }, _invalidateAll: function() {
    for (var t2 in this._levels) T(this._levels[t2].el), this._onRemoveLevel(Number(t2)), delete this._levels[t2];
    this._removeAllTiles(), this._tileZoom = void 0;
  }, _retainParent: function(t2, e2, i2, n2) {
    var t2 = Math.floor(t2 / 2), e2 = Math.floor(e2 / 2), i2 = i2 - 1, o2 = new p(+t2, +e2), o2 = (o2.z = i2, this._tileCoordsToKey(o2)), o2 = this._tiles[o2];
    return o2 && o2.active ? o2.retain = true : (o2 && o2.loaded && (o2.retain = true), n2 < i2 && this._retainParent(t2, e2, i2, n2));
  }, _retainChildren: function(t2, e2, i2, n2) {
    for (var o2 = 2 * t2; o2 < 2 * t2 + 2; o2++) for (var s2 = 2 * e2; s2 < 2 * e2 + 2; s2++) {
      var r2 = new p(o2, s2), r2 = (r2.z = i2 + 1, this._tileCoordsToKey(r2)), r2 = this._tiles[r2];
      r2 && r2.active ? r2.retain = true : (r2 && r2.loaded && (r2.retain = true), i2 + 1 < n2 && this._retainChildren(o2, s2, i2 + 1, n2));
    }
  }, _resetView: function(t2) {
    t2 = t2 && (t2.pinch || t2.flyTo);
    this._setView(this._map.getCenter(), this._map.getZoom(), t2, t2);
  }, _animateZoom: function(t2) {
    this._setView(t2.center, t2.zoom, true, t2.noUpdate);
  }, _clampZoom: function(t2) {
    var e2 = this.options;
    return void 0 !== e2.minNativeZoom && t2 < e2.minNativeZoom ? e2.minNativeZoom : void 0 !== e2.maxNativeZoom && e2.maxNativeZoom < t2 ? e2.maxNativeZoom : t2;
  }, _setView: function(t2, e2, i2, n2) {
    var o2 = Math.round(e2), o2 = void 0 !== this.options.maxZoom && o2 > this.options.maxZoom || void 0 !== this.options.minZoom && o2 < this.options.minZoom ? void 0 : this._clampZoom(o2), s2 = this.options.updateWhenZooming && o2 !== this._tileZoom;
    n2 && !s2 || (this._tileZoom = o2, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), void 0 !== o2 && this._update(t2), i2 || this._pruneTiles(), this._noPrune = !!i2), this._setZoomTransforms(t2, e2);
  }, _setZoomTransforms: function(t2, e2) {
    for (var i2 in this._levels) this._setZoomTransform(this._levels[i2], t2, e2);
  }, _setZoomTransform: function(t2, e2, i2) {
    var n2 = this._map.getZoomScale(i2, t2.zoom), e2 = t2.origin.multiplyBy(n2).subtract(this._map._getNewPixelOrigin(e2, i2)).round();
    b.any3d ? be(t2.el, e2, n2) : Z(t2.el, e2);
  }, _resetGrid: function() {
    var t2 = this._map, e2 = t2.options.crs, i2 = this._tileSize = this.getTileSize(), n2 = this._tileZoom, o2 = this._map.getPixelWorldBounds(this._tileZoom);
    o2 && (this._globalTileRange = this._pxBoundsToTileRange(o2)), this._wrapX = e2.wrapLng && !this.options.noWrap && [Math.floor(t2.project([0, e2.wrapLng[0]], n2).x / i2.x), Math.ceil(t2.project([0, e2.wrapLng[1]], n2).x / i2.y)], this._wrapY = e2.wrapLat && !this.options.noWrap && [Math.floor(t2.project([e2.wrapLat[0], 0], n2).y / i2.x), Math.ceil(t2.project([e2.wrapLat[1], 0], n2).y / i2.y)];
  }, _onMoveEnd: function() {
    this._map && !this._map._animatingZoom && this._update();
  }, _getTiledPixelBounds: function(t2) {
    var e2 = this._map, i2 = e2._animatingZoom ? Math.max(e2._animateToZoom, e2.getZoom()) : e2.getZoom(), i2 = e2.getZoomScale(i2, this._tileZoom), t2 = e2.project(t2, this._tileZoom).floor(), e2 = e2.getSize().divideBy(2 * i2);
    return new f(t2.subtract(e2), t2.add(e2));
  }, _update: function(t2) {
    var e2 = this._map;
    if (e2) {
      var i2 = this._clampZoom(e2.getZoom());
      if (void 0 === t2 && (t2 = e2.getCenter()), void 0 !== this._tileZoom) {
        var n2, e2 = this._getTiledPixelBounds(t2), o2 = this._pxBoundsToTileRange(e2), s2 = o2.getCenter(), r2 = [], e2 = this.options.keepBuffer, a2 = new f(o2.getBottomLeft().subtract([e2, -e2]), o2.getTopRight().add([e2, -e2]));
        if (!(isFinite(o2.min.x) && isFinite(o2.min.y) && isFinite(o2.max.x) && isFinite(o2.max.y))) throw new Error("Attempted to load an infinite number of tiles");
        for (n2 in this._tiles) {
          var h2 = this._tiles[n2].coords;
          h2.z === this._tileZoom && a2.contains(new p(h2.x, h2.y)) || (this._tiles[n2].current = false);
        }
        if (1 < Math.abs(i2 - this._tileZoom)) this._setView(t2, i2);
        else {
          for (var l2 = o2.min.y; l2 <= o2.max.y; l2++) for (var u2 = o2.min.x; u2 <= o2.max.x; u2++) {
            var c2, d2 = new p(u2, l2);
            d2.z = this._tileZoom, this._isValidTile(d2) && ((c2 = this._tiles[this._tileCoordsToKey(d2)]) ? c2.current = true : r2.push(d2));
          }
          if (r2.sort(function(t3, e3) {
            return t3.distanceTo(s2) - e3.distanceTo(s2);
          }), 0 !== r2.length) {
            this._loading || (this._loading = true, this.fire("loading"));
            for (var _2 = document.createDocumentFragment(), u2 = 0; u2 < r2.length; u2++) this._addTile(r2[u2], _2);
            this._level.el.appendChild(_2);
          }
        }
      }
    }
  }, _isValidTile: function(t2) {
    var e2 = this._map.options.crs;
    if (!e2.infinite) {
      var i2 = this._globalTileRange;
      if (!e2.wrapLng && (t2.x < i2.min.x || t2.x > i2.max.x) || !e2.wrapLat && (t2.y < i2.min.y || t2.y > i2.max.y)) return false;
    }
    return !this.options.bounds || (e2 = this._tileCoordsToBounds(t2), g(this.options.bounds).overlaps(e2));
  }, _keyToBounds: function(t2) {
    return this._tileCoordsToBounds(this._keyToTileCoords(t2));
  }, _tileCoordsToNwSe: function(t2) {
    var e2 = this._map, i2 = this.getTileSize(), n2 = t2.scaleBy(i2), i2 = n2.add(i2);
    return [e2.unproject(n2, t2.z), e2.unproject(i2, t2.z)];
  }, _tileCoordsToBounds: function(t2) {
    t2 = this._tileCoordsToNwSe(t2), t2 = new s(t2[0], t2[1]);
    return t2 = this.options.noWrap ? t2 : this._map.wrapLatLngBounds(t2);
  }, _tileCoordsToKey: function(t2) {
    return t2.x + ":" + t2.y + ":" + t2.z;
  }, _keyToTileCoords: function(t2) {
    var t2 = t2.split(":"), e2 = new p(+t2[0], +t2[1]);
    return e2.z = +t2[2], e2;
  }, _removeTile: function(t2) {
    var e2 = this._tiles[t2];
    e2 && (T(e2.el), delete this._tiles[t2], this.fire("tileunload", { tile: e2.el, coords: this._keyToTileCoords(t2) }));
  }, _initTile: function(t2) {
    M(t2, "leaflet-tile");
    var e2 = this.getTileSize();
    t2.style.width = e2.x + "px", t2.style.height = e2.y + "px", t2.onselectstart = u, t2.onmousemove = u, b.ielt9 && this.options.opacity < 1 && C(t2, this.options.opacity);
  }, _addTile: function(t2, e2) {
    var i2 = this._getTilePos(t2), n2 = this._tileCoordsToKey(t2), o2 = this.createTile(this._wrapCoords(t2), a(this._tileReady, this, t2));
    this._initTile(o2), this.createTile.length < 2 && x(a(this._tileReady, this, t2, null, o2)), Z(o2, i2), this._tiles[n2] = { el: o2, coords: t2, current: true }, e2.appendChild(o2), this.fire("tileloadstart", { tile: o2, coords: t2 });
  }, _tileReady: function(t2, e2, i2) {
    e2 && this.fire("tileerror", { error: e2, tile: i2, coords: t2 });
    var n2 = this._tileCoordsToKey(t2);
    (i2 = this._tiles[n2]) && (i2.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (C(i2.el, 0), r(this._fadeFrame), this._fadeFrame = x(this._updateOpacity, this)) : (i2.active = true, this._pruneTiles()), e2 || (M(i2.el, "leaflet-tile-loaded"), this.fire("tileload", { tile: i2.el, coords: t2 })), this._noTilesToLoad() && (this._loading = false, this.fire("load"), b.ielt9 || !this._map._fadeAnimated ? x(this._pruneTiles, this) : setTimeout(a(this._pruneTiles, this), 250)));
  }, _getTilePos: function(t2) {
    return t2.scaleBy(this.getTileSize()).subtract(this._level.origin);
  }, _wrapCoords: function(t2) {
    var e2 = new p(this._wrapX ? H(t2.x, this._wrapX) : t2.x, this._wrapY ? H(t2.y, this._wrapY) : t2.y);
    return e2.z = t2.z, e2;
  }, _pxBoundsToTileRange: function(t2) {
    var e2 = this.getTileSize();
    return new f(t2.min.unscaleBy(e2).floor(), t2.max.unscaleBy(e2).ceil().subtract([1, 1]));
  }, _noTilesToLoad: function() {
    for (var t2 in this._tiles) if (!this._tiles[t2].loaded) return false;
    return true;
  } });
  var Di = Ni.extend({ options: { minZoom: 0, maxZoom: 18, subdomains: "abc", errorTileUrl: "", zoomOffset: 0, tms: false, zoomReverse: false, detectRetina: false, crossOrigin: false, referrerPolicy: false }, initialize: function(t2, e2) {
    this._url = t2, (e2 = c(this, e2)).detectRetina && b.retina && 0 < e2.maxZoom ? (e2.tileSize = Math.floor(e2.tileSize / 2), e2.zoomReverse ? (e2.zoomOffset--, e2.minZoom = Math.min(e2.maxZoom, e2.minZoom + 1)) : (e2.zoomOffset++, e2.maxZoom = Math.max(e2.minZoom, e2.maxZoom - 1)), e2.minZoom = Math.max(0, e2.minZoom)) : e2.zoomReverse ? e2.minZoom = Math.min(e2.maxZoom, e2.minZoom) : e2.maxZoom = Math.max(e2.minZoom, e2.maxZoom), "string" == typeof e2.subdomains && (e2.subdomains = e2.subdomains.split("")), this.on("tileunload", this._onTileRemove);
  }, setUrl: function(t2, e2) {
    return this._url === t2 && void 0 === e2 && (e2 = true), this._url = t2, e2 || this.redraw(), this;
  }, createTile: function(t2, e2) {
    var i2 = document.createElement("img");
    return S(i2, "load", a(this._tileOnLoad, this, e2, i2)), S(i2, "error", a(this._tileOnError, this, e2, i2)), !this.options.crossOrigin && "" !== this.options.crossOrigin || (i2.crossOrigin = true === this.options.crossOrigin ? "" : this.options.crossOrigin), "string" == typeof this.options.referrerPolicy && (i2.referrerPolicy = this.options.referrerPolicy), i2.alt = "", i2.src = this.getTileUrl(t2), i2;
  }, getTileUrl: function(t2) {
    var e2 = { r: b.retina ? "@2x" : "", s: this._getSubdomain(t2), x: t2.x, y: t2.y, z: this._getZoomForUrl() };
    return this._map && !this._map.options.crs.infinite && (t2 = this._globalTileRange.max.y - t2.y, this.options.tms && (e2.y = t2), e2["-y"] = t2), q(this._url, l(e2, this.options));
  }, _tileOnLoad: function(t2, e2) {
    b.ielt9 ? setTimeout(a(t2, this, null, e2), 0) : t2(null, e2);
  }, _tileOnError: function(t2, e2, i2) {
    var n2 = this.options.errorTileUrl;
    n2 && e2.getAttribute("src") !== n2 && (e2.src = n2), t2(i2, e2);
  }, _onTileRemove: function(t2) {
    t2.tile.onload = null;
  }, _getZoomForUrl: function() {
    var t2 = this._tileZoom, e2 = this.options.maxZoom;
    return (t2 = this.options.zoomReverse ? e2 - t2 : t2) + this.options.zoomOffset;
  }, _getSubdomain: function(t2) {
    t2 = Math.abs(t2.x + t2.y) % this.options.subdomains.length;
    return this.options.subdomains[t2];
  }, _abortLoading: function() {
    var t2, e2, i2;
    for (t2 in this._tiles) this._tiles[t2].coords.z !== this._tileZoom && ((i2 = this._tiles[t2].el).onload = u, i2.onerror = u, i2.complete || (i2.src = K, e2 = this._tiles[t2].coords, T(i2), delete this._tiles[t2], this.fire("tileabort", { tile: i2, coords: e2 })));
  }, _removeTile: function(t2) {
    var e2 = this._tiles[t2];
    if (e2) return e2.el.setAttribute("src", K), Ni.prototype._removeTile.call(this, t2);
  }, _tileReady: function(t2, e2, i2) {
    if (this._map && (!i2 || i2.getAttribute("src") !== K)) return Ni.prototype._tileReady.call(this, t2, e2, i2);
  } });
  function ji(t2, e2) {
    return new Di(t2, e2);
  }
  var Hi = Di.extend({ defaultWmsParams: { service: "WMS", request: "GetMap", layers: "", styles: "", format: "image/jpeg", transparent: false, version: "1.1.1" }, options: { crs: null, uppercase: false }, initialize: function(t2, e2) {
    this._url = t2;
    var i2, n2 = l({}, this.defaultWmsParams);
    for (i2 in e2) i2 in this.options || (n2[i2] = e2[i2]);
    var t2 = (e2 = c(this, e2)).detectRetina && b.retina ? 2 : 1, o2 = this.getTileSize();
    n2.width = o2.x * t2, n2.height = o2.y * t2, this.wmsParams = n2;
  }, onAdd: function(t2) {
    this._crs = this.options.crs || t2.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
    var e2 = 1.3 <= this._wmsVersion ? "crs" : "srs";
    this.wmsParams[e2] = this._crs.code, Di.prototype.onAdd.call(this, t2);
  }, getTileUrl: function(t2) {
    var e2 = this._tileCoordsToNwSe(t2), i2 = this._crs, i2 = _(i2.project(e2[0]), i2.project(e2[1])), e2 = i2.min, i2 = i2.max, e2 = (1.3 <= this._wmsVersion && this._crs === li ? [e2.y, e2.x, i2.y, i2.x] : [e2.x, e2.y, i2.x, i2.y]).join(","), i2 = Di.prototype.getTileUrl.call(this, t2);
    return i2 + U(this.wmsParams, i2, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + e2;
  }, setParams: function(t2, e2) {
    return l(this.wmsParams, t2), e2 || this.redraw(), this;
  } });
  Di.WMS = Hi, ji.wms = function(t2, e2) {
    return new Hi(t2, e2);
  };
  var Wi = o.extend({ options: { padding: 0.1 }, initialize: function(t2) {
    c(this, t2), h(this), this._layers = this._layers || {};
  }, onAdd: function() {
    this._container || (this._initContainer(), M(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
  }, onRemove: function() {
    this.off("update", this._updatePaths, this), this._destroyContainer();
  }, getEvents: function() {
    var t2 = { viewreset: this._reset, zoom: this._onZoom, moveend: this._update, zoomend: this._onZoomEnd };
    return this._zoomAnimated && (t2.zoomanim = this._onAnimZoom), t2;
  }, _onAnimZoom: function(t2) {
    this._updateTransform(t2.center, t2.zoom);
  }, _onZoom: function() {
    this._updateTransform(this._map.getCenter(), this._map.getZoom());
  }, _updateTransform: function(t2, e2) {
    var i2 = this._map.getZoomScale(e2, this._zoom), n2 = this._map.getSize().multiplyBy(0.5 + this.options.padding), o2 = this._map.project(this._center, e2), n2 = n2.multiplyBy(-i2).add(o2).subtract(this._map._getNewPixelOrigin(t2, e2));
    b.any3d ? be(this._container, n2, i2) : Z(this._container, n2);
  }, _reset: function() {
    for (var t2 in this._update(), this._updateTransform(this._center, this._zoom), this._layers) this._layers[t2]._reset();
  }, _onZoomEnd: function() {
    for (var t2 in this._layers) this._layers[t2]._project();
  }, _updatePaths: function() {
    for (var t2 in this._layers) this._layers[t2]._update();
  }, _update: function() {
    var t2 = this.options.padding, e2 = this._map.getSize(), i2 = this._map.containerPointToLayerPoint(e2.multiplyBy(-t2)).round();
    this._bounds = new f(i2, i2.add(e2.multiplyBy(1 + 2 * t2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
  } }), Fi = Wi.extend({ options: { tolerance: 0 }, getEvents: function() {
    var t2 = Wi.prototype.getEvents.call(this);
    return t2.viewprereset = this._onViewPreReset, t2;
  }, _onViewPreReset: function() {
    this._postponeUpdatePaths = true;
  }, onAdd: function() {
    Wi.prototype.onAdd.call(this), this._draw();
  }, _initContainer: function() {
    var t2 = this._container = document.createElement("canvas");
    S(t2, "mousemove", this._onMouseMove, this), S(t2, "click dblclick mousedown mouseup contextmenu", this._onClick, this), S(t2, "mouseout", this._handleMouseOut, this), t2._leaflet_disable_events = true, this._ctx = t2.getContext("2d");
  }, _destroyContainer: function() {
    r(this._redrawRequest), delete this._ctx, T(this._container), k(this._container), delete this._container;
  }, _updatePaths: function() {
    if (!this._postponeUpdatePaths) {
      for (var t2 in this._redrawBounds = null, this._layers) this._layers[t2]._update();
      this._redraw();
    }
  }, _update: function() {
    var t2, e2, i2, n2;
    this._map._animatingZoom && this._bounds || (Wi.prototype._update.call(this), t2 = this._bounds, e2 = this._container, i2 = t2.getSize(), n2 = b.retina ? 2 : 1, Z(e2, t2.min), e2.width = n2 * i2.x, e2.height = n2 * i2.y, e2.style.width = i2.x + "px", e2.style.height = i2.y + "px", b.retina && this._ctx.scale(2, 2), this._ctx.translate(-t2.min.x, -t2.min.y), this.fire("update"));
  }, _reset: function() {
    Wi.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = false, this._updatePaths());
  }, _initPath: function(t2) {
    this._updateDashArray(t2);
    t2 = (this._layers[h(t2)] = t2)._order = { layer: t2, prev: this._drawLast, next: null };
    this._drawLast && (this._drawLast.next = t2), this._drawLast = t2, this._drawFirst = this._drawFirst || this._drawLast;
  }, _addPath: function(t2) {
    this._requestRedraw(t2);
  }, _removePath: function(t2) {
    var e2 = t2._order, i2 = e2.next, e2 = e2.prev;
    i2 ? i2.prev = e2 : this._drawLast = e2, e2 ? e2.next = i2 : this._drawFirst = i2, delete t2._order, delete this._layers[h(t2)], this._requestRedraw(t2);
  }, _updatePath: function(t2) {
    this._extendRedrawBounds(t2), t2._project(), t2._update(), this._requestRedraw(t2);
  }, _updateStyle: function(t2) {
    this._updateDashArray(t2), this._requestRedraw(t2);
  }, _updateDashArray: function(t2) {
    if ("string" == typeof t2.options.dashArray) {
      for (var e2, i2 = t2.options.dashArray.split(/[, ]+/), n2 = [], o2 = 0; o2 < i2.length; o2++) {
        if (e2 = Number(i2[o2]), isNaN(e2)) return;
        n2.push(e2);
      }
      t2.options._dashArray = n2;
    } else t2.options._dashArray = t2.options.dashArray;
  }, _requestRedraw: function(t2) {
    this._map && (this._extendRedrawBounds(t2), this._redrawRequest = this._redrawRequest || x(this._redraw, this));
  }, _extendRedrawBounds: function(t2) {
    var e2;
    t2._pxBounds && (e2 = (t2.options.weight || 0) + 1, this._redrawBounds = this._redrawBounds || new f(), this._redrawBounds.extend(t2._pxBounds.min.subtract([e2, e2])), this._redrawBounds.extend(t2._pxBounds.max.add([e2, e2])));
  }, _redraw: function() {
    this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
  }, _clear: function() {
    var t2, e2 = this._redrawBounds;
    e2 ? (t2 = e2.getSize(), this._ctx.clearRect(e2.min.x, e2.min.y, t2.x, t2.y)) : (this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore());
  }, _draw: function() {
    var t2, e2, i2 = this._redrawBounds;
    this._ctx.save(), i2 && (e2 = i2.getSize(), this._ctx.beginPath(), this._ctx.rect(i2.min.x, i2.min.y, e2.x, e2.y), this._ctx.clip()), this._drawing = true;
    for (var n2 = this._drawFirst; n2; n2 = n2.next) t2 = n2.layer, (!i2 || t2._pxBounds && t2._pxBounds.intersects(i2)) && t2._updatePath();
    this._drawing = false, this._ctx.restore();
  }, _updatePoly: function(t2, e2) {
    if (this._drawing) {
      var i2, n2, o2, s2, r2 = t2._parts, a2 = r2.length, h2 = this._ctx;
      if (a2) {
        for (h2.beginPath(), i2 = 0; i2 < a2; i2++) {
          for (n2 = 0, o2 = r2[i2].length; n2 < o2; n2++) s2 = r2[i2][n2], h2[n2 ? "lineTo" : "moveTo"](s2.x, s2.y);
          e2 && h2.closePath();
        }
        this._fillStroke(h2, t2);
      }
    }
  }, _updateCircle: function(t2) {
    var e2, i2, n2, o2;
    this._drawing && !t2._empty() && (e2 = t2._point, i2 = this._ctx, n2 = Math.max(Math.round(t2._radius), 1), 1 != (o2 = (Math.max(Math.round(t2._radiusY), 1) || n2) / n2) && (i2.save(), i2.scale(1, o2)), i2.beginPath(), i2.arc(e2.x, e2.y / o2, n2, 0, 2 * Math.PI, false), 1 != o2 && i2.restore(), this._fillStroke(i2, t2));
  }, _fillStroke: function(t2, e2) {
    var i2 = e2.options;
    i2.fill && (t2.globalAlpha = i2.fillOpacity, t2.fillStyle = i2.fillColor || i2.color, t2.fill(i2.fillRule || "evenodd")), i2.stroke && 0 !== i2.weight && (t2.setLineDash && t2.setLineDash(e2.options && e2.options._dashArray || []), t2.globalAlpha = i2.opacity, t2.lineWidth = i2.weight, t2.strokeStyle = i2.color, t2.lineCap = i2.lineCap, t2.lineJoin = i2.lineJoin, t2.stroke());
  }, _onClick: function(t2) {
    for (var e2, i2, n2 = this._map.mouseEventToLayerPoint(t2), o2 = this._drawFirst; o2; o2 = o2.next) (e2 = o2.layer).options.interactive && e2._containsPoint(n2) && (("click" === t2.type || "preclick" === t2.type) && this._map._draggableMoved(e2) || (i2 = e2));
    this._fireEvent(!!i2 && [i2], t2);
  }, _onMouseMove: function(t2) {
    var e2;
    !this._map || this._map.dragging.moving() || this._map._animatingZoom || (e2 = this._map.mouseEventToLayerPoint(t2), this._handleMouseHover(t2, e2));
  }, _handleMouseOut: function(t2) {
    var e2 = this._hoveredLayer;
    e2 && (z(this._container, "leaflet-interactive"), this._fireEvent([e2], t2, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = false);
  }, _handleMouseHover: function(t2, e2) {
    if (!this._mouseHoverThrottled) {
      for (var i2, n2, o2 = this._drawFirst; o2; o2 = o2.next) (i2 = o2.layer).options.interactive && i2._containsPoint(e2) && (n2 = i2);
      n2 !== this._hoveredLayer && (this._handleMouseOut(t2), n2 && (M(this._container, "leaflet-interactive"), this._fireEvent([n2], t2, "mouseover"), this._hoveredLayer = n2)), this._fireEvent(!!this._hoveredLayer && [this._hoveredLayer], t2), this._mouseHoverThrottled = true, setTimeout(a(function() {
        this._mouseHoverThrottled = false;
      }, this), 32);
    }
  }, _fireEvent: function(t2, e2, i2) {
    this._map._fireDOMEvent(e2, i2 || e2.type, t2);
  }, _bringToFront: function(t2) {
    var e2, i2, n2 = t2._order;
    n2 && (e2 = n2.next, i2 = n2.prev, e2 && ((e2.prev = i2) ? i2.next = e2 : e2 && (this._drawFirst = e2), n2.prev = this._drawLast, (this._drawLast.next = n2).next = null, this._drawLast = n2, this._requestRedraw(t2)));
  }, _bringToBack: function(t2) {
    var e2, i2, n2 = t2._order;
    n2 && (e2 = n2.next, (i2 = n2.prev) && ((i2.next = e2) ? e2.prev = i2 : i2 && (this._drawLast = i2), n2.prev = null, n2.next = this._drawFirst, this._drawFirst.prev = n2, this._drawFirst = n2, this._requestRedraw(t2)));
  } });
  function Ui(t2) {
    return b.canvas ? new Fi(t2) : null;
  }
  var Vi = (function() {
    try {
      return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(t2) {
        return document.createElement("<lvml:" + t2 + ' class="lvml">');
      };
    } catch (t2) {
    }
    return function(t2) {
      return document.createElement("<" + t2 + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
    };
  })(), zt = { _initContainer: function() {
    this._container = P("div", "leaflet-vml-container");
  }, _update: function() {
    this._map._animatingZoom || (Wi.prototype._update.call(this), this.fire("update"));
  }, _initPath: function(t2) {
    var e2 = t2._container = Vi("shape");
    M(e2, "leaflet-vml-shape " + (this.options.className || "")), e2.coordsize = "1 1", t2._path = Vi("path"), e2.appendChild(t2._path), this._updateStyle(t2), this._layers[h(t2)] = t2;
  }, _addPath: function(t2) {
    var e2 = t2._container;
    this._container.appendChild(e2), t2.options.interactive && t2.addInteractiveTarget(e2);
  }, _removePath: function(t2) {
    var e2 = t2._container;
    T(e2), t2.removeInteractiveTarget(e2), delete this._layers[h(t2)];
  }, _updateStyle: function(t2) {
    var e2 = t2._stroke, i2 = t2._fill, n2 = t2.options, o2 = t2._container;
    o2.stroked = !!n2.stroke, o2.filled = !!n2.fill, n2.stroke ? (e2 = e2 || (t2._stroke = Vi("stroke")), o2.appendChild(e2), e2.weight = n2.weight + "px", e2.color = n2.color, e2.opacity = n2.opacity, n2.dashArray ? e2.dashStyle = d(n2.dashArray) ? n2.dashArray.join(" ") : n2.dashArray.replace(/( *, *)/g, " ") : e2.dashStyle = "", e2.endcap = n2.lineCap.replace("butt", "flat"), e2.joinstyle = n2.lineJoin) : e2 && (o2.removeChild(e2), t2._stroke = null), n2.fill ? (i2 = i2 || (t2._fill = Vi("fill")), o2.appendChild(i2), i2.color = n2.fillColor || n2.color, i2.opacity = n2.fillOpacity) : i2 && (o2.removeChild(i2), t2._fill = null);
  }, _updateCircle: function(t2) {
    var e2 = t2._point.round(), i2 = Math.round(t2._radius), n2 = Math.round(t2._radiusY || i2);
    this._setPath(t2, t2._empty() ? "M0 0" : "AL " + e2.x + "," + e2.y + " " + i2 + "," + n2 + " 0,23592600");
  }, _setPath: function(t2, e2) {
    t2._path.v = e2;
  }, _bringToFront: function(t2) {
    fe(t2._container);
  }, _bringToBack: function(t2) {
    ge(t2._container);
  } }, qi = b.vml ? Vi : ct, Gi = Wi.extend({ _initContainer: function() {
    this._container = qi("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = qi("g"), this._container.appendChild(this._rootGroup);
  }, _destroyContainer: function() {
    T(this._container), k(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
  }, _update: function() {
    var t2, e2, i2;
    this._map._animatingZoom && this._bounds || (Wi.prototype._update.call(this), e2 = (t2 = this._bounds).getSize(), i2 = this._container, this._svgSize && this._svgSize.equals(e2) || (this._svgSize = e2, i2.setAttribute("width", e2.x), i2.setAttribute("height", e2.y)), Z(i2, t2.min), i2.setAttribute("viewBox", [t2.min.x, t2.min.y, e2.x, e2.y].join(" ")), this.fire("update"));
  }, _initPath: function(t2) {
    var e2 = t2._path = qi("path");
    t2.options.className && M(e2, t2.options.className), t2.options.interactive && M(e2, "leaflet-interactive"), this._updateStyle(t2), this._layers[h(t2)] = t2;
  }, _addPath: function(t2) {
    this._rootGroup || this._initContainer(), this._rootGroup.appendChild(t2._path), t2.addInteractiveTarget(t2._path);
  }, _removePath: function(t2) {
    T(t2._path), t2.removeInteractiveTarget(t2._path), delete this._layers[h(t2)];
  }, _updatePath: function(t2) {
    t2._project(), t2._update();
  }, _updateStyle: function(t2) {
    var e2 = t2._path, t2 = t2.options;
    e2 && (t2.stroke ? (e2.setAttribute("stroke", t2.color), e2.setAttribute("stroke-opacity", t2.opacity), e2.setAttribute("stroke-width", t2.weight), e2.setAttribute("stroke-linecap", t2.lineCap), e2.setAttribute("stroke-linejoin", t2.lineJoin), t2.dashArray ? e2.setAttribute("stroke-dasharray", t2.dashArray) : e2.removeAttribute("stroke-dasharray"), t2.dashOffset ? e2.setAttribute("stroke-dashoffset", t2.dashOffset) : e2.removeAttribute("stroke-dashoffset")) : e2.setAttribute("stroke", "none"), t2.fill ? (e2.setAttribute("fill", t2.fillColor || t2.color), e2.setAttribute("fill-opacity", t2.fillOpacity), e2.setAttribute("fill-rule", t2.fillRule || "evenodd")) : e2.setAttribute("fill", "none"));
  }, _updatePoly: function(t2, e2) {
    this._setPath(t2, dt(t2._parts, e2));
  }, _updateCircle: function(t2) {
    var e2 = t2._point, i2 = Math.max(Math.round(t2._radius), 1), n2 = "a" + i2 + "," + (Math.max(Math.round(t2._radiusY), 1) || i2) + " 0 1,0 ", e2 = t2._empty() ? "M0 0" : "M" + (e2.x - i2) + "," + e2.y + n2 + 2 * i2 + ",0 " + n2 + 2 * -i2 + ",0 ";
    this._setPath(t2, e2);
  }, _setPath: function(t2, e2) {
    t2._path.setAttribute("d", e2);
  }, _bringToFront: function(t2) {
    fe(t2._path);
  }, _bringToBack: function(t2) {
    ge(t2._path);
  } });
  function Ki(t2) {
    return b.svg || b.vml ? new Gi(t2) : null;
  }
  b.vml && Gi.include(zt), A.include({ getRenderer: function(t2) {
    t2 = (t2 = t2.options.renderer || this._getPaneRenderer(t2.options.pane) || this.options.renderer || this._renderer) || (this._renderer = this._createRenderer());
    return this.hasLayer(t2) || this.addLayer(t2), t2;
  }, _getPaneRenderer: function(t2) {
    var e2;
    return "overlayPane" !== t2 && void 0 !== t2 && (void 0 === (e2 = this._paneRenderers[t2]) && (e2 = this._createRenderer({ pane: t2 }), this._paneRenderers[t2] = e2), e2);
  }, _createRenderer: function(t2) {
    return this.options.preferCanvas && Ui(t2) || Ki(t2);
  } });
  var Yi = xi.extend({ initialize: function(t2, e2) {
    xi.prototype.initialize.call(this, this._boundsToLatLngs(t2), e2);
  }, setBounds: function(t2) {
    return this.setLatLngs(this._boundsToLatLngs(t2));
  }, _boundsToLatLngs: function(t2) {
    return [(t2 = g(t2)).getSouthWest(), t2.getNorthWest(), t2.getNorthEast(), t2.getSouthEast()];
  } });
  Gi.create = qi, Gi.pointsToPath = dt, wi.geometryToLayer = bi, wi.coordsToLatLng = Li, wi.coordsToLatLngs = Ti, wi.latLngToCoords = Mi, wi.latLngsToCoords = zi, wi.getFeature = Ci, wi.asFeature = Zi, A.mergeOptions({ boxZoom: true });
  var _t = n.extend({ initialize: function(t2) {
    this._map = t2, this._container = t2._container, this._pane = t2._panes.overlayPane, this._resetStateTimeout = 0, t2.on("unload", this._destroy, this);
  }, addHooks: function() {
    S(this._container, "mousedown", this._onMouseDown, this);
  }, removeHooks: function() {
    k(this._container, "mousedown", this._onMouseDown, this);
  }, moved: function() {
    return this._moved;
  }, _destroy: function() {
    T(this._pane), delete this._pane;
  }, _resetState: function() {
    this._resetStateTimeout = 0, this._moved = false;
  }, _clearDeferredResetState: function() {
    0 !== this._resetStateTimeout && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
  }, _onMouseDown: function(t2) {
    if (!t2.shiftKey || 1 !== t2.which && 1 !== t2.button) return false;
    this._clearDeferredResetState(), this._resetState(), re(), Le(), this._startPoint = this._map.mouseEventToContainerPoint(t2), S(document, { contextmenu: Re, mousemove: this._onMouseMove, mouseup: this._onMouseUp, keydown: this._onKeyDown }, this);
  }, _onMouseMove: function(t2) {
    this._moved || (this._moved = true, this._box = P("div", "leaflet-zoom-box", this._container), M(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(t2);
    var t2 = new f(this._point, this._startPoint), e2 = t2.getSize();
    Z(this._box, t2.min), this._box.style.width = e2.x + "px", this._box.style.height = e2.y + "px";
  }, _finish: function() {
    this._moved && (T(this._box), z(this._container, "leaflet-crosshair")), ae(), Te(), k(document, { contextmenu: Re, mousemove: this._onMouseMove, mouseup: this._onMouseUp, keydown: this._onKeyDown }, this);
  }, _onMouseUp: function(t2) {
    1 !== t2.which && 1 !== t2.button || (this._finish(), this._moved && (this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(a(this._resetState, this), 0), t2 = new s(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point)), this._map.fitBounds(t2).fire("boxzoomend", { boxZoomBounds: t2 })));
  }, _onKeyDown: function(t2) {
    27 === t2.keyCode && (this._finish(), this._clearDeferredResetState(), this._resetState());
  } }), Ct = (A.addInitHook("addHandler", "boxZoom", _t), A.mergeOptions({ doubleClickZoom: true }), n.extend({ addHooks: function() {
    this._map.on("dblclick", this._onDoubleClick, this);
  }, removeHooks: function() {
    this._map.off("dblclick", this._onDoubleClick, this);
  }, _onDoubleClick: function(t2) {
    var e2 = this._map, i2 = e2.getZoom(), n2 = e2.options.zoomDelta, i2 = t2.originalEvent.shiftKey ? i2 - n2 : i2 + n2;
    "center" === e2.options.doubleClickZoom ? e2.setZoom(i2) : e2.setZoomAround(t2.containerPoint, i2);
  } })), Zt = (A.addInitHook("addHandler", "doubleClickZoom", Ct), A.mergeOptions({ dragging: true, inertia: true, inertiaDeceleration: 3400, inertiaMaxSpeed: 1 / 0, easeLinearity: 0.2, worldCopyJump: false, maxBoundsViscosity: 0 }), n.extend({ addHooks: function() {
    var t2;
    this._draggable || (t2 = this._map, this._draggable = new Xe(t2._mapPane, t2._container), this._draggable.on({ dragstart: this._onDragStart, drag: this._onDrag, dragend: this._onDragEnd }, this), this._draggable.on("predrag", this._onPreDragLimit, this), t2.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), t2.on("zoomend", this._onZoomEnd, this), t2.whenReady(this._onZoomEnd, this))), M(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
  }, removeHooks: function() {
    z(this._map._container, "leaflet-grab"), z(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
  }, moved: function() {
    return this._draggable && this._draggable._moved;
  }, moving: function() {
    return this._draggable && this._draggable._moving;
  }, _onDragStart: function() {
    var t2, e2 = this._map;
    e2._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity ? (t2 = g(this._map.options.maxBounds), this._offsetLimit = _(this._map.latLngToContainerPoint(t2.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(t2.getSouthEast()).multiplyBy(-1).add(this._map.getSize())), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity))) : this._offsetLimit = null, e2.fire("movestart").fire("dragstart"), e2.options.inertia && (this._positions = [], this._times = []);
  }, _onDrag: function(t2) {
    var e2, i2;
    this._map.options.inertia && (e2 = this._lastTime = +/* @__PURE__ */ new Date(), i2 = this._lastPos = this._draggable._absPos || this._draggable._newPos, this._positions.push(i2), this._times.push(e2), this._prunePositions(e2)), this._map.fire("move", t2).fire("drag", t2);
  }, _prunePositions: function(t2) {
    for (; 1 < this._positions.length && 50 < t2 - this._times[0]; ) this._positions.shift(), this._times.shift();
  }, _onZoomEnd: function() {
    var t2 = this._map.getSize().divideBy(2), e2 = this._map.latLngToLayerPoint([0, 0]);
    this._initialWorldOffset = e2.subtract(t2).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
  }, _viscousLimit: function(t2, e2) {
    return t2 - (t2 - e2) * this._viscosity;
  }, _onPreDragLimit: function() {
    var t2, e2;
    this._viscosity && this._offsetLimit && (t2 = this._draggable._newPos.subtract(this._draggable._startPos), e2 = this._offsetLimit, t2.x < e2.min.x && (t2.x = this._viscousLimit(t2.x, e2.min.x)), t2.y < e2.min.y && (t2.y = this._viscousLimit(t2.y, e2.min.y)), t2.x > e2.max.x && (t2.x = this._viscousLimit(t2.x, e2.max.x)), t2.y > e2.max.y && (t2.y = this._viscousLimit(t2.y, e2.max.y)), this._draggable._newPos = this._draggable._startPos.add(t2));
  }, _onPreDragWrap: function() {
    var t2 = this._worldWidth, e2 = Math.round(t2 / 2), i2 = this._initialWorldOffset, n2 = this._draggable._newPos.x, o2 = (n2 - e2 + i2) % t2 + e2 - i2, n2 = (n2 + e2 + i2) % t2 - e2 - i2, t2 = Math.abs(o2 + i2) < Math.abs(n2 + i2) ? o2 : n2;
    this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = t2;
  }, _onDragEnd: function(t2) {
    var e2, i2, n2, o2, s2 = this._map, r2 = s2.options, a2 = !r2.inertia || t2.noInertia || this._times.length < 2;
    s2.fire("dragend", t2), !a2 && (this._prunePositions(+/* @__PURE__ */ new Date()), t2 = this._lastPos.subtract(this._positions[0]), a2 = (this._lastTime - this._times[0]) / 1e3, e2 = r2.easeLinearity, a2 = (t2 = t2.multiplyBy(e2 / a2)).distanceTo([0, 0]), i2 = Math.min(r2.inertiaMaxSpeed, a2), t2 = t2.multiplyBy(i2 / a2), n2 = i2 / (r2.inertiaDeceleration * e2), (o2 = t2.multiplyBy(-n2 / 2).round()).x || o2.y) ? (o2 = s2._limitOffset(o2, s2.options.maxBounds), x(function() {
      s2.panBy(o2, { duration: n2, easeLinearity: e2, noMoveStart: true, animate: true });
    })) : s2.fire("moveend");
  } })), St = (A.addInitHook("addHandler", "dragging", Zt), A.mergeOptions({ keyboard: true, keyboardPanDelta: 80 }), n.extend({ keyCodes: { left: [37], right: [39], down: [40], up: [38], zoomIn: [187, 107, 61, 171], zoomOut: [189, 109, 54, 173] }, initialize: function(t2) {
    this._map = t2, this._setPanDelta(t2.options.keyboardPanDelta), this._setZoomDelta(t2.options.zoomDelta);
  }, addHooks: function() {
    var t2 = this._map._container;
    t2.tabIndex <= 0 && (t2.tabIndex = "0"), S(t2, { focus: this._onFocus, blur: this._onBlur, mousedown: this._onMouseDown }, this), this._map.on({ focus: this._addHooks, blur: this._removeHooks }, this);
  }, removeHooks: function() {
    this._removeHooks(), k(this._map._container, { focus: this._onFocus, blur: this._onBlur, mousedown: this._onMouseDown }, this), this._map.off({ focus: this._addHooks, blur: this._removeHooks }, this);
  }, _onMouseDown: function() {
    var t2, e2, i2;
    this._focused || (i2 = document.body, t2 = document.documentElement, e2 = i2.scrollTop || t2.scrollTop, i2 = i2.scrollLeft || t2.scrollLeft, this._map._container.focus(), window.scrollTo(i2, e2));
  }, _onFocus: function() {
    this._focused = true, this._map.fire("focus");
  }, _onBlur: function() {
    this._focused = false, this._map.fire("blur");
  }, _setPanDelta: function(t2) {
    for (var e2 = this._panKeys = {}, i2 = this.keyCodes, n2 = 0, o2 = i2.left.length; n2 < o2; n2++) e2[i2.left[n2]] = [-1 * t2, 0];
    for (n2 = 0, o2 = i2.right.length; n2 < o2; n2++) e2[i2.right[n2]] = [t2, 0];
    for (n2 = 0, o2 = i2.down.length; n2 < o2; n2++) e2[i2.down[n2]] = [0, t2];
    for (n2 = 0, o2 = i2.up.length; n2 < o2; n2++) e2[i2.up[n2]] = [0, -1 * t2];
  }, _setZoomDelta: function(t2) {
    for (var e2 = this._zoomKeys = {}, i2 = this.keyCodes, n2 = 0, o2 = i2.zoomIn.length; n2 < o2; n2++) e2[i2.zoomIn[n2]] = t2;
    for (n2 = 0, o2 = i2.zoomOut.length; n2 < o2; n2++) e2[i2.zoomOut[n2]] = -t2;
  }, _addHooks: function() {
    S(document, "keydown", this._onKeyDown, this);
  }, _removeHooks: function() {
    k(document, "keydown", this._onKeyDown, this);
  }, _onKeyDown: function(t2) {
    if (!(t2.altKey || t2.ctrlKey || t2.metaKey)) {
      var e2, i2, n2 = t2.keyCode, o2 = this._map;
      if (n2 in this._panKeys) o2._panAnim && o2._panAnim._inProgress || (i2 = this._panKeys[n2], t2.shiftKey && (i2 = m(i2).multiplyBy(3)), o2.options.maxBounds && (i2 = o2._limitOffset(m(i2), o2.options.maxBounds)), o2.options.worldCopyJump ? (e2 = o2.wrapLatLng(o2.unproject(o2.project(o2.getCenter()).add(i2))), o2.panTo(e2)) : o2.panBy(i2));
      else if (n2 in this._zoomKeys) o2.setZoom(o2.getZoom() + (t2.shiftKey ? 3 : 1) * this._zoomKeys[n2]);
      else {
        if (27 !== n2 || !o2._popup || !o2._popup.options.closeOnEscapeKey) return;
        o2.closePopup();
      }
      Re(t2);
    }
  } })), Et = (A.addInitHook("addHandler", "keyboard", St), A.mergeOptions({ scrollWheelZoom: true, wheelDebounceTime: 40, wheelPxPerZoomLevel: 60 }), n.extend({ addHooks: function() {
    S(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
  }, removeHooks: function() {
    k(this._map._container, "wheel", this._onWheelScroll, this);
  }, _onWheelScroll: function(t2) {
    var e2 = He(t2), i2 = this._map.options.wheelDebounceTime, e2 = (this._delta += e2, this._lastMousePos = this._map.mouseEventToContainerPoint(t2), this._startTime || (this._startTime = +/* @__PURE__ */ new Date()), Math.max(i2 - (+/* @__PURE__ */ new Date() - this._startTime), 0));
    clearTimeout(this._timer), this._timer = setTimeout(a(this._performZoom, this), e2), Re(t2);
  }, _performZoom: function() {
    var t2 = this._map, e2 = t2.getZoom(), i2 = this._map.options.zoomSnap || 0, n2 = (t2._stop(), this._delta / (4 * this._map.options.wheelPxPerZoomLevel)), n2 = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(n2)))) / Math.LN2, i2 = i2 ? Math.ceil(n2 / i2) * i2 : n2, n2 = t2._limitZoom(e2 + (0 < this._delta ? i2 : -i2)) - e2;
    this._delta = 0, this._startTime = null, n2 && ("center" === t2.options.scrollWheelZoom ? t2.setZoom(e2 + n2) : t2.setZoomAround(this._lastMousePos, e2 + n2));
  } })), kt = (A.addInitHook("addHandler", "scrollWheelZoom", Et), A.mergeOptions({ tapHold: b.touchNative && b.safari && b.mobile, tapTolerance: 15 }), n.extend({ addHooks: function() {
    S(this._map._container, "touchstart", this._onDown, this);
  }, removeHooks: function() {
    k(this._map._container, "touchstart", this._onDown, this);
  }, _onDown: function(t2) {
    var e2;
    clearTimeout(this._holdTimeout), 1 === t2.touches.length && (e2 = t2.touches[0], this._startPos = this._newPos = new p(e2.clientX, e2.clientY), this._holdTimeout = setTimeout(a(function() {
      this._cancel(), this._isTapValid() && (S(document, "touchend", O), S(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", e2));
    }, this), 600), S(document, "touchend touchcancel contextmenu", this._cancel, this), S(document, "touchmove", this._onMove, this));
  }, _cancelClickPrevent: function t2() {
    k(document, "touchend", O), k(document, "touchend touchcancel", t2);
  }, _cancel: function() {
    clearTimeout(this._holdTimeout), k(document, "touchend touchcancel contextmenu", this._cancel, this), k(document, "touchmove", this._onMove, this);
  }, _onMove: function(t2) {
    t2 = t2.touches[0];
    this._newPos = new p(t2.clientX, t2.clientY);
  }, _isTapValid: function() {
    return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
  }, _simulateEvent: function(t2, e2) {
    t2 = new MouseEvent(t2, { bubbles: true, cancelable: true, view: window, screenX: e2.screenX, screenY: e2.screenY, clientX: e2.clientX, clientY: e2.clientY });
    t2._simulated = true, e2.target.dispatchEvent(t2);
  } })), Ot = (A.addInitHook("addHandler", "tapHold", kt), A.mergeOptions({ touchZoom: b.touch, bounceAtZoomLimits: true }), n.extend({ addHooks: function() {
    M(this._map._container, "leaflet-touch-zoom"), S(this._map._container, "touchstart", this._onTouchStart, this);
  }, removeHooks: function() {
    z(this._map._container, "leaflet-touch-zoom"), k(this._map._container, "touchstart", this._onTouchStart, this);
  }, _onTouchStart: function(t2) {
    var e2, i2, n2 = this._map;
    !t2.touches || 2 !== t2.touches.length || n2._animatingZoom || this._zooming || (e2 = n2.mouseEventToContainerPoint(t2.touches[0]), i2 = n2.mouseEventToContainerPoint(t2.touches[1]), this._centerPoint = n2.getSize()._divideBy(2), this._startLatLng = n2.containerPointToLatLng(this._centerPoint), "center" !== n2.options.touchZoom && (this._pinchStartLatLng = n2.containerPointToLatLng(e2.add(i2)._divideBy(2))), this._startDist = e2.distanceTo(i2), this._startZoom = n2.getZoom(), this._moved = false, this._zooming = true, n2._stop(), S(document, "touchmove", this._onTouchMove, this), S(document, "touchend touchcancel", this._onTouchEnd, this), O(t2));
  }, _onTouchMove: function(t2) {
    if (t2.touches && 2 === t2.touches.length && this._zooming) {
      var e2 = this._map, i2 = e2.mouseEventToContainerPoint(t2.touches[0]), n2 = e2.mouseEventToContainerPoint(t2.touches[1]), o2 = i2.distanceTo(n2) / this._startDist;
      if (this._zoom = e2.getScaleZoom(o2, this._startZoom), !e2.options.bounceAtZoomLimits && (this._zoom < e2.getMinZoom() && o2 < 1 || this._zoom > e2.getMaxZoom() && 1 < o2) && (this._zoom = e2._limitZoom(this._zoom)), "center" === e2.options.touchZoom) {
        if (this._center = this._startLatLng, 1 == o2) return;
      } else {
        i2 = i2._add(n2)._divideBy(2)._subtract(this._centerPoint);
        if (1 == o2 && 0 === i2.x && 0 === i2.y) return;
        this._center = e2.unproject(e2.project(this._pinchStartLatLng, this._zoom).subtract(i2), this._zoom);
      }
      this._moved || (e2._moveStart(true, false), this._moved = true), r(this._animRequest);
      n2 = a(e2._move, e2, this._center, this._zoom, { pinch: true, round: false }, void 0);
      this._animRequest = x(n2, this, true), O(t2);
    }
  }, _onTouchEnd: function() {
    this._moved && this._zooming ? (this._zooming = false, r(this._animRequest), k(document, "touchmove", this._onTouchMove, this), k(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), true, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom))) : this._zooming = false;
  } })), Xi = (A.addInitHook("addHandler", "touchZoom", Ot), A.BoxZoom = _t, A.DoubleClickZoom = Ct, A.Drag = Zt, A.Keyboard = St, A.ScrollWheelZoom = Et, A.TapHold = kt, A.TouchZoom = Ot, t.Bounds = f, t.Browser = b, t.CRS = ot, t.Canvas = Fi, t.Circle = vi, t.CircleMarker = gi, t.Class = et, t.Control = B, t.DivIcon = Ri, t.DivOverlay = Ai, t.DomEvent = mt, t.DomUtil = pt, t.Draggable = Xe, t.Evented = it, t.FeatureGroup = ci, t.GeoJSON = wi, t.GridLayer = Ni, t.Handler = n, t.Icon = di, t.ImageOverlay = Ei, t.LatLng = v, t.LatLngBounds = s, t.Layer = o, t.LayerGroup = ui, t.LineUtil = vt, t.Map = A, t.Marker = mi, t.Mixin = ft, t.Path = fi, t.Point = p, t.PolyUtil = gt, t.Polygon = xi, t.Polyline = yi, t.Popup = Bi, t.PosAnimation = Fe, t.Projection = wt, t.Rectangle = Yi, t.Renderer = Wi, t.SVG = Gi, t.SVGOverlay = Oi, t.TileLayer = Di, t.Tooltip = Ii, t.Transformation = at, t.Util = tt, t.VideoOverlay = ki, t.bind = a, t.bounds = _, t.canvas = Ui, t.circle = function(t2, e2, i2) {
    return new vi(t2, e2, i2);
  }, t.circleMarker = function(t2, e2) {
    return new gi(t2, e2);
  }, t.control = Ue, t.divIcon = function(t2) {
    return new Ri(t2);
  }, t.extend = l, t.featureGroup = function(t2, e2) {
    return new ci(t2, e2);
  }, t.geoJSON = Si, t.geoJson = Mt, t.gridLayer = function(t2) {
    return new Ni(t2);
  }, t.icon = function(t2) {
    return new di(t2);
  }, t.imageOverlay = function(t2, e2, i2) {
    return new Ei(t2, e2, i2);
  }, t.latLng = w, t.latLngBounds = g, t.layerGroup = function(t2, e2) {
    return new ui(t2, e2);
  }, t.map = function(t2, e2) {
    return new A(t2, e2);
  }, t.marker = function(t2, e2) {
    return new mi(t2, e2);
  }, t.point = m, t.polygon = function(t2, e2) {
    return new xi(t2, e2);
  }, t.polyline = function(t2, e2) {
    return new yi(t2, e2);
  }, t.popup = function(t2, e2) {
    return new Bi(t2, e2);
  }, t.rectangle = function(t2, e2) {
    return new Yi(t2, e2);
  }, t.setOptions = c, t.stamp = h, t.svg = Ki, t.svgOverlay = function(t2, e2, i2) {
    return new Oi(t2, e2, i2);
  }, t.tileLayer = ji, t.tooltip = function(t2, e2) {
    return new Ii(t2, e2);
  }, t.transformation = ht, t.version = "1.9.4", t.videoOverlay = function(t2, e2, i2) {
    return new ki(t2, e2, i2);
  }, window.L);
  t.noConflict = function() {
    return window.L = Xi, this;
  }, window.L = t;
});
"use strict";
const NAME = "Dropin";
const PLACES_V = "40";
const CONFIG = {
  googleKey: "",
  // Google Maps key. Restrict it to your website in Google Cloud.
  businessName: "",
  businessPhone: "",
  db: "https://xzeahvkmvrdpxcfsgwqh.supabase.co",
  dbKey: "sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY",
  // public key, safe in a web page
  reset: "https://atmaxstudios.com/"
  // page where people set a new password
};
const NATIVE = window.DropinNative || null;
const LEGAL = !!NATIVE && NATIVE.ready;
const webUrl = () => NATIVE ? NATIVE.site + (document.body.classList.contains("rider") ? "rider/" : "") : location.href.split("#")[0].split("?")[0];
const ART = {
  car: '<svg viewBox="0 0 124 64"><ellipse cx="62" cy="57" rx="52" ry="4" fill="#1d1b16" opacity=".1"/><path d="M8 43c0-8 4-12 11-13l13-3 13-12c3-3 7-4 12-4h17c6 0 10 2 13 5l12 12 11 2c5 1 8 5 8 11v5c0 2-1 3-3 3H11c-2 0-3-1-3-3Z" fill="#ffc800"/><path d="M45 15c3-3 7-4 12-4h17c6 0 10 2 13 5l2 2H42Z" fill="#ffe27a"/><path d="M8 42h110v4c0 2-1 3-3 3H11c-2 0-3-1-3-3Z" fill="#e89f00"/><path d="M39 28l9-9c2-2 4-3 7-3h6v12Z" fill="#2a2822"/><path d="M65 16h9c4 0 7 1 9 3l9 9H65Z" fill="#2a2822"/><path d="M70 16h4l-6 12h-3v-2Z" fill="#fff" opacity=".18"/><path d="M63 30v14" stroke="#c98700" stroke-width="1.500"/><path d="M68 33h7M43 33h7" stroke="#b97a00" stroke-width="2" stroke-linecap="round"/><path d="M107 32l7 2c2 1 3 4 2 5h-8Z" fill="#fff6d5"/><path d="M8 38c0-3 1-5 3-6h4v6Z" fill="#c8402a"/><g fill="#1d1b16"><circle cx="31" cy="48" r="10"/><circle cx="95" cy="48" r="10"/></g><g fill="#dcdad3"><circle cx="31" cy="48" r="5"/><circle cx="95" cy="48" r="5"/></g></svg>',
  bike: '<svg viewBox="0 0 124 64"><ellipse cx="62" cy="59" rx="50" ry="3.500" fill="#1d1b16" opacity=".1"/><g fill="none" stroke="#1d1b16" stroke-width="5"><circle cx="29" cy="45" r="12"/><circle cx="96" cy="45" r="12"/></g><g fill="#dcdad3"><circle cx="29" cy="45" r="4"/><circle cx="96" cy="45" r="4"/></g><path d="M29 45 54 41" stroke="#8b887d" stroke-width="4.500" stroke-linecap="round"/><path d="M58 50H22" stroke="#bdbab0" stroke-width="5" stroke-linecap="round"/><path d="M50 30h26l-3 18c0 2-2 3-4 3H56c-2 0-4-1-4-3Z" fill="#3b3932"/><path d="M54 36h18M54 41h17" stroke="#77746a" stroke-width="2"/><path d="M83 16 96 45" stroke="#1d1b16" stroke-width="4.500" stroke-linecap="round"/><path d="M84 18 77 9l-8 1" fill="none" stroke="#1d1b16" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 9l4-6" stroke="#1d1b16" stroke-width="2" stroke-linecap="round"/><ellipse cx="85" cy="1.900" rx="3.500" ry="1.900" fill="#1d1b16"/><path d="M16 26c3 5 8 8 16 9l20 2 4-7-26-6Z" fill="#e89f00"/><path d="M20 22c11-3 25-3 36 1l-2 7H30c-7 0-11-4-10-8Z" fill="#1d1b16"/><path d="M53 27c3-10 22-13 29-3l-2 8c-1 3-3 4-6 4H58c-4 0-6-4-5-9Z" fill="#ffc800"/><path d="M58 22c6-5 16-5 20 0-6-2-13-2-20 0Z" fill="#ffe693"/><circle cx="91" cy="20" r="5.500" fill="#fff6d5" stroke="#1d1b16" stroke-width="2.500"/><path d="M84 35c5-6 18-6 24 2" fill="none" stroke="#ffc800" stroke-width="5" stroke-linecap="round"/></svg>',
  box: '<svg viewBox="0 0 124 64"><ellipse cx="62" cy="59" rx="34" ry="3.500" fill="#1d1b16" opacity=".1"/><path d="M34 18 62 28v31L34 48Z" fill="#ffc800"/><path d="M90 18 62 28v31l28-11Z" fill="#e89f00"/><path d="M34 18 62 8l28 10-28 10Z" fill="#ffe27a"/><path d="M47 13.400 75 23.400v11l7-2.600v-11L54 10.900Z" fill="#fff6d5"/><path d="M39 40l9 3.500" stroke="#b97a00" stroke-width="2.500" stroke-linecap="round"/></svg>'
};
const TOP = {
  car: '<svg viewBox="0 0 28 56"><path d="M3 20.500 1 22v3l2-.5ZM25 20.500l2 1.500v3l-2-.5Z" fill="#1d1b16"/><rect x="3" y="1.500" width="22" height="53" rx="8.500" fill="#ffc800" stroke="#1d1b16" stroke-width="1.500"/><path d="M6 19.500c5-3.500 11-3.500 16 0l-2 7H8Z" fill="#2a2822"/><rect x="7.800" y="26" width="12.400" height="16" rx="2.500" fill="#ffe27a"/><path d="M8 42.500h12l1.800 5c-5 2-10.600 2-15.600 0Z" fill="#2a2822"/><path d="M5 23l2 5v11l-2 4ZM23 23l-2 5v11l2 4Z" fill="#2a2822"/><path d="M6 6.500 9.500 4M22 6.500 18.500 4" stroke="#fffbe9" stroke-width="2.400" stroke-linecap="round"/><path d="M6.500 52h4M17.500 52h4" stroke="#c8402a" stroke-width="2" stroke-linecap="round"/></svg>',
  bike: '<svg viewBox="0 0 28 56"><rect x="11.700" y="3" width="4.600" height="14" rx="2.300" fill="#1d1b16"/><rect x="11.500" y="39" width="5" height="14" rx="2.500" fill="#1d1b16"/><path d="M10 15h8l2 11-2 18h-8L8 26Z" fill="#ffc800" stroke="#1d1b16" stroke-width="1.500" stroke-linejoin="round"/><path d="M4 18.500c6-3.500 14-3.500 20 0" fill="none" stroke="#1d1b16" stroke-width="2.800" stroke-linecap="round"/><path d="M6 19c-1 5 0 9 3 12h10c3-3 4-7 3-12l-4 6h-8Z" fill="#3b3932"/><circle cx="14" cy="28" r="6" fill="#ffe27a" stroke="#1d1b16" stroke-width="1.800"/><path d="M10 25c2-2.500 6-2.500 8 0Z" fill="#2a2822"/></svg>'
};
const art = (k, c) => {
  const s = el("span", { class: "art " + (c || ""), "aria-hidden": "true" });
  s.innerHTML = ART[k];
  return s;
};
const topView = (v, deg) => {
  const s = el("span", { class: "tv", "aria-hidden": "true", style: "rotate:" + Math.round(deg || 0) + "deg" });
  s.innerHTML = TOP[v] || TOP.car;
  return s;
};
const bearing = (a, b) => {
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r), x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return Math.atan2(y, x) / r;
};
const ROUTE = { pickup: "#e0301e", trip: "#12a150" };
const $ = (s) => document.querySelector(s), OLD = document.documentElement.classList.contains("old");
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "class") n.className = v;
    else if (k in n && k !== "list" && k !== "form") n[k] = v;
    else n.setAttribute(k, v);
  }
  let c = kids.flat().filter((k) => k != null && k !== false);
  if (OLD && (tag === "button" || tag === "a" || /\b(row|near|chip|okd|toast|late)\b/.test(n.className)) && c.length > 1) c = c.map((k) => typeof k === "string" ? Object.assign(document.createElement("span"), { textContent: k }) : k);
  if (OLD && tag === "button" && /\b(ride|offer)\b/.test(n.className)) {
    const g = document.createElement("span");
    g.className = "grid_";
    g.append(...c);
    c = [g];
  }
  n.append(...c);
  return n;
}
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem("g2g." + k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("g2g." + k, JSON.stringify(v));
    } catch (e) {
    }
  }
};
const uid = () => Math.random().toString(36).slice(2, 9);
const okLL = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180;
const round6 = (x) => Math.round(x * 1e6) / 1e6;
const inGhana = (p) => p.lat > 4.5 && p.lat < 11.3 && p.lng > -3.4 && p.lng < 1.35;
function metres(a, b) {
  const r = Math.PI / 180, x = Math.sin((b.lat - a.lat) * r / 2), y = Math.sin((b.lng - a.lng) * r / 2);
  return 12742e3 * Math.asin(Math.sqrt(x * x + Math.cos(a.lat * r) * Math.cos(b.lat * r) * y * y));
}
const fmtD = (m) => m < 950 ? Math.max(0, Math.round(m / 10) * 10) + " m" : (m / 1e3).toFixed(1) + " km";
const fmtT = (s) => {
  const m = Math.round(s / 60);
  return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " min";
};
const clock = (d) => new Date(d).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
function phoneIntl(p) {
  let d = String(p || "").replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "233" + d.slice(1);
  return d.replace(/\D/g, "");
}
const pack = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unpack = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))));
const str = (v, n = 200) => typeof v === "string" ? v.slice(0, n) : "";
const pageUrl = () => location.href.split(/[?#]/)[0];
const appUrl = (p) => new URL("../".repeat(document.body.dataset.up || 0) + p, pageUrl()).href;
const waLink = (phone, text) => "https://wa.me/" + phoneIntl(phone) + "?text=" + encodeURIComponent(text);
const hosted = () => location.protocol === "https:" || location.hostname === "localhost";
const settings = Object.assign({ googleKey: "", businessName: "", businessPhone: "", vehicle: "bike", handover: 5, allow: 10, returnTrip: false, liveOrder: false }, store.get("settings", {}));
for (const k of ["googleKey", "businessName", "businessPhone"]) if (!settings[k]) settings[k] = CONFIG[k];
const OLC = "23456789CFGHJMPQRVWX";
function olcDecode(code) {
  const c = code.toUpperCase().replace("+", "").replace(/0+$/, "");
  let lat = -90, lng = -180, h = 400, w = 400, i = 0;
  for (; i < Math.min(10, c.length); i += 2) {
    h /= 20;
    w /= 20;
    lat += OLC.indexOf(c[i]) * h;
    lng += OLC.indexOf(c[i + 1]) * w;
  }
  for (; i < c.length; i++) {
    h /= 5;
    w /= 4;
    const v = OLC.indexOf(c[i]);
    lat += Math.floor(v / 4) * h;
    lng += v % 4 * w;
  }
  return { lat: round6(lat + h / 2), lng: round6(lng + w / 2) };
}
function olcPrefix(p, n) {
  let a = p.lat + 90, b = p.lng + 180, r = 20, s = "";
  while (s.length < n) {
    s += OLC[Math.floor(a / r)] + OLC[Math.floor(b / r)];
    a %= r;
    b %= r;
    r /= 20;
  }
  return s.slice(0, n);
}
function olcRecover(short, ref) {
  const pad = 8 - short.indexOf("+"), res = Math.pow(20, 2 - pad / 2), p = olcDecode(olcPrefix(ref, pad) + short);
  if (ref.lat + res / 2 < p.lat) p.lat -= res;
  else if (ref.lat - res / 2 > p.lat) p.lat += res;
  if (ref.lng + res / 2 < p.lng) p.lng -= res;
  else if (ref.lng - res / 2 > p.lng) p.lng += res;
  return { lat: round6(p.lat), lng: round6(p.lng) };
}
function readLocation(raw) {
  let t = String(raw || "").trim();
  if (!t) return { error: "Paste a location, or type a place name." };
  const own = t.match(/#pin=([\w-]+)/);
  if (own) {
    try {
      return { reply: unpack(own[1]) };
    } catch (e) {
      return { error: "That pin link is incomplete. Ask the customer to send it again." };
    }
  }
  if (/(maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/)/i.test(t)) return { error: "Short Google links hide the coordinates. Open the link, press and hold the pin, then copy the numbers that appear (like 5.55602, -0.18243) and paste them here." };
  if (/^https?:/i.test(t)) try {
    t = decodeURIComponent(t.replace(/\+(?=-?\d)/g, " "));
  } catch (e) {
  }
  const n = "(-?\\d{1,3}\\.\\d+)", sep = "\\s*,\\s*", mk = (m2, exact, why) => {
    let p = { lat: +m2[1], lng: +m2[2] };
    if (!okLL(p.lat, p.lng)) return { error: "Those numbers are not a valid location." };
    if (!inGhana(p) && inGhana({ lat: p.lng, lng: p.lat })) return { point: { lat: p.lng, lng: p.lat }, exact: false, why: "The two numbers were the wrong way round, so they have been swapped. Check the pin." };
    return { point: p, exact: exact && inGhana(p), why: inGhana(p) ? why : "This point is outside Ghana. Check it." };
  };
  let m;
  if (m = t.match(new RegExp("!3d" + n + "!4d" + n))) return mk(m, true);
  if (m = t.match(new RegExp("[?&](?:q|query|destination|daddr|ll)=(?:loc:)?" + n + sep + n))) return mk(m, true);
  if (m = t.match(new RegExp("/(?:search|place|dir)/(?:[^/]*/)?" + n + sep + n))) return mk(m, true);
  if (m = t.match(new RegExp("@" + n + sep + n))) return mk(m, false, "This link only gives the middle of someone's screen, not a pin. Move the pin to the right gate.");
  if (m = t.match(new RegExp("(?:^|[^\\d.-])" + n + "\\s*[, ]\\s*" + n))) return mk(m, true);
  if (m = t.match(/(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]\s*([NS])[\s,]*(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]\s*([EW])/i)) {
    const f = (d, mi, s, q) => (+d + mi / 60 + s / 3600) * (/[SW]/i.test(q) ? -1 : 1);
    return mk([0, f(m[1], m[2], m[3], m[4]), f(m[5], m[6], m[7], m[8])], true);
  }
  if (m = t.match(/(?:^|\s)([23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,4})(?=$|[\s,])/i)) {
    const c = m[1].toUpperCase();
    if (c.indexOf("+") === 8) {
      const p = olcDecode(c);
      return mk([0, p.lat, p.lng], true);
    }
    if (c.indexOf("+") % 2 === 0) return { shortCode: c, near: t.replace(m[1], "").replace(/^[\s,]+|[\s,]+$/g, "") };
  }
  if (/^[A-Z][A-Z0-9]-?\d{3,5}-?\d{4}$/i.test(t)) return { error: "GhanaPostGPS codes cannot be turned into a map point outside the GhanaPost app. Save the code below for reference, and ask the customer for a pin.", ghpost: t.toUpperCase() };
  if (/^https?:/i.test(t)) return { error: "No coordinates found in that link. Ask the customer for a pin, or point on the map." };
  return { search: t };
}
const AREA = { name: "Winneba and Swedru", box: "5.30,-0.78,5.60,-0.55" };
let saved = null, savedAttach = /* @__PURE__ */ new Set();
function idb(mode, fn) {
  return new Promise((res, rej) => {
    const o = indexedDB.open("g2g", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("maps");
    o.onerror = () => rej(o.error);
    o.onsuccess = () => {
      const db = o.result, t = db.transaction("maps", mode), q = fn(t.objectStore("maps"));
      t.oncomplete = () => {
        db.close();
        res(q.result);
      };
      t.onabort = t.onerror = () => {
        db.close();
        rej(t.error);
      };
    };
  });
}
const savedReady = (async () => {
  try {
    saved = await idb("readonly", (s) => s.get("area")) || null;
  } catch (e) {
  }
})();
async function downloadArea(tell) {
  const b = "(" + AREA.box + ")", q = '[out:json][timeout:120];way[highway][highway!~"^(proposed|construction|corridor)$"]' + b + ';out tags geom qt;way[waterway~"^(river|stream)$"]' + b + ";out tags geom qt;way[natural=coastline]" + b + ";out tags geom qt;nwr[name][!highway][!waterway][!boundary]" + b + ";out tags center qt;";
  let data = null;
  for (const u of ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"]) {
    try {
      tell("Downloading. This can take a minute…");
      const c = new AbortController(), t = setTimeout(() => c.abort(), 15e4);
      const r = await fetch(u, { method: "POST", body: new URLSearchParams({ data: q }), signal: c.signal });
      if (r.ok) data = await r.json();
      clearTimeout(t);
      if (data && data.elements && data.elements.length && !data.remark) break;
      data = null;
    } catch (e) {
      data = null;
    }
  }
  if (!data) throw new Error("The map could not be downloaded. The free map server may be busy. Check your internet and try again in a few minutes.");
  const roads = [], places = [], f = (x) => Math.round(x * 1e5) / 1e5;
  for (const e of data.elements) {
    const t = e.tags || {};
    if (e.geometry && (t.highway || t.waterway || t.natural === "coastline")) {
      const k = t.highway ? /^(motorway|trunk|primary|secondary|tertiary)/.test(t.highway) ? 2 : /^(path|footway|steps|track|cycleway|bridleway)$/.test(t.highway) ? 0 : 1 : 3;
      roads.push([k, e.geometry.filter(Boolean).map((p) => [f(p.lat), f(p.lon)])]);
    } else if (t.name) {
      const p = e.center || e;
      if (okLL(p.lat, p.lon)) places.push([t.name, f(p.lat), f(p.lon), t.place ? 1 : 0]);
    }
  }
  if (!roads.some((x) => x[0] < 3)) throw new Error("The download came back empty. Try again in a few minutes.");
  const got = { roads, places, when: Date.now() };
  try {
    await idb("readwrite", (s) => s.put(got, "area"));
  } catch (e) {
    throw new Error("This browser would not store the map. Private browsing or a full phone can cause this.");
  }
  saved = got;
  try {
    navigator.storage && navigator.storage.persist && navigator.storage.persist();
  } catch (e) {
  }
  savedAttach.forEach((f2) => f2());
}
const savedText = () => saved ? "Saved on this phone " + new Date(saved.when).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ": " + saved.roads.filter((x) => x[0] < 3).length.toLocaleString("en-GB") + " roads and paths, " + saved.places.length.toLocaleString("en-GB") + " named places." : "Not on this phone yet. Save it on Wi-Fi so the map still shows with no signal.";
function areaBox() {
  const p = el("p", { class: "hint", "aria-live": "polite" }, savedText()), b = el("button", { type: "button", onclick: async () => {
    b.disabled = true;
    try {
      await downloadArea((t) => p.textContent = t);
      p.textContent = savedText();
      b.textContent = "Update map";
    } catch (e) {
      p.textContent = e.message;
    }
    b.disabled = false;
  } }, saved ? "Update map" : "Download map");
  return el("div", { class: "loc" }, el("b", {}, "Map of " + AREA.name), p, b);
}
const plain = (t) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "");
let names = [], lists = {};
const placeList = (n) => lists[n] = lists[n] || getJSON(appUrl("places/" + n + ".json?v=" + PLACES_V), 6e4).then((l) => {
  names = names.concat(l);
}).catch(() => {
  lists[n] = null;
});
const allPlaces = () => names.length ? names : saved ? saved.places : [];
const placesReady = () => placeList("winneba"), inAccra = (p) => !!p && (areaOf(p) || {}).name === "Accra";
const words = (t) => plain(t.replace(/[-\/,.&()]/g, " ")).split(/\s+/).filter(Boolean);
const SAME = { jxn: "junction", junc: "junction", st: "street", rd: "road", ave: "avenue", sch: "school", uni: "university", hosp: "hospital", supermarkt: "supermarket", sec: "senior", shs: "senior", snr: "senior" };
function typo(q, w) {
  var _a;
  const max = q.length > 7 ? 2 : 1;
  w = w.slice(0, q.length + 1);
  let p2 = null, p = [...Array(w.length + 1).keys()];
  for (let i = 1; i <= q.length; i++) {
    const c = [i];
    let lo = i;
    for (let j = 1; j <= w.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (q[i - 1] === w[j - 1] ? 0 : 1));
      if (p2 && j > 1 && q[i - 1] === w[j - 2] && q[i - 2] === w[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
      lo = Math.min(lo, c[j]);
    }
    if (lo > max) return false;
    p2 = p;
    p = c;
  }
  return Math.min(p[w.length], (_a = p[w.length - 1]) != null ? _a : 9) <= max;
}
function look(p) {
  if (!p._) {
    const w = words(p[0]);
    p._ = { w, all: w.join(" "), alt: words(p[6] || ""), near: words(p[5] || ""), kind: words(p[4] || ""), ini: w.filter((x) => !/^(of|and|the|for)$/.test(x)).map((x) => x[0]).join("") };
    Object.defineProperty(p, "_", { enumerable: false });
  }
  return p._;
}
function suggest(q, near, n = 7) {
  const t = words(q);
  if (!t.length) return [];
  const full = t.join(" "), hit = (loose) => {
    const out = [];
    for (const p of allPlaces()) {
      const k = look(p);
      let s = 0, own = 0;
      for (const x of t) {
        let b = 9;
        const y = SAME[x];
        for (const w of k.w) {
          const v = w === x || w === y ? 0 : w.startsWith(x) || y && w.startsWith(y) ? 1 : x.length > 2 && w.includes(x) ? 3 : 9;
          if (v < b) b = v;
        }
        if (b === 9 && k.alt.some((w) => w.startsWith(x))) b = 1.5;
        if (b === 9 && x.length > 2 && k.ini === x) b = 0.5;
        if (b < 9) own++;
        else if (k.near.some((w) => w.startsWith(x)) || x.length > 3 && k.kind.some((w) => w.startsWith(x))) b = 2.5;
        else if (loose && x.length > 3 && k.w.some((w) => w.length > 2 && typo(x, w))) {
          b = 5;
          own++;
        }
        if (b === 9) {
          s = -1;
          break;
        }
        s += b;
      }
      if (s < 0 || !own || !areaOf({ lat: p[1], lng: p[2] })) continue;
      if (k.all === full) s -= 6;
      else if (t.length === 1 && k.ini === full && full.length > 2) s -= 3.5;
      else if (k.all.startsWith(full)) s -= 3;
      else if (k.all.includes(" " + full)) s -= 1;
      const d = near ? metres(near, { lat: p[1], lng: p[2] }) : 0;
      s += Math.min(5, d / 2500) + (p[3] ? -0.8 : p[4] === "Street" ? 0.8 : p[4] ? 0 : 0.6) + k.w.length * 0.05;
      out.push({ p, s });
    }
    return out.sort((a, b) => a.s - b.s);
  };
  let l = hit(false);
  if (l.length < 2) {
    const g = new Set(l.map((x) => x.p));
    l = l.concat(hit(true).filter((x) => !g.has(x.p)));
  }
  const seen = /* @__PURE__ */ new Set();
  return l.filter(({ p }) => {
    const k = plain(p[0]) + "|" + (p[5] || "");
    return !seen.has(k) && seen.add(k);
  }).slice(0, n).map(({ p }) => ({ short: p[0], name: p[0], kind: p[4] || "", sub: [p[4], p[5]].filter(Boolean).join(" in ") || (areaOf({ lat: p[1], lng: p[2] }) || {}).name, at: { lat: p[1], lng: p[2] }, point: async () => ({ lat: p[1], lng: p[2] }) }));
}
const searchSaved = (q) => suggest(q, HERE);
function drawSaved(map) {
  map.createPane("saved").style.zIndex = 150;
  const cv = L.canvas({ pane: "saved", padding: 0.3 }), big = L.layerGroup(), small = L.layerGroup(), names2 = L.layerGroup().addTo(map);
  const look2 = [{ color: "#a8927a", weight: 1.5, dashArray: "3 4" }, { color: "#ffffff", weight: 4 }, { color: "#f0b955", weight: 6 }, { color: "#86b9d3", weight: 4 }];
  for (const [k, g] of [...saved.roads].sort((a, b) => (a[0] === 3 ? -1 : a[0]) - (b[0] === 3 ? -1 : b[0]))) (k > 1 ? big : small).addLayer(L.polyline(g, { ...look2[k], renderer: cv, interactive: false }));
  const upd = () => {
    const z = map.getZoom();
    if (z >= 13) {
      if (!map.hasLayer(small)) {
        map.addLayer(small);
        small.eachLayer((l) => l.bringToBack());
      }
    } else map.removeLayer(small);
    names2.clearLayers();
    const b = map.getBounds();
    let n = 0;
    for (const p of saved.places) {
      if (n >= 45) break;
      if ((p[3] ? z >= 11 : z >= 16) && b.contains([p[1], p[2]])) {
        n++;
        names2.addLayer(L.marker([p[1], p[2]], { pane: "saved", interactive: false, zIndexOffset: 1e4, keyboard: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: el("div", { class: "nm" + (p[3] ? " big" : "") }, p[0]) }) }));
      }
    }
  };
  map.addLayer(big);
  map.on("moveend", upd);
  upd();
  map.attributionControl.addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors');
}
let gState = "off", gWait = null;
function loadGoogle() {
  if (!settings.googleKey) return Promise.resolve(false);
  if (gWait) return gWait;
  return gWait = new Promise((res) => {
    const fail = () => {
      if (gState === "failed") return;
      const was = gState;
      gState = "failed";
      if (window.onGoogleFail) onGoogleFail("Google did not accept the map key, so the free map is being used. Check that billing is on, that Maps JavaScript API, Routes API and Places API (New) are enabled, and that this website is allowed for the key.");
      res(false);
      if (was === "ok") location.reload();
    };
    window.gm_authFailure = fail;
    window.__g2g = () => {
      if (gState !== "failed") {
        gState = "ok";
        res(true);
      }
    };
    document.head.append(el("script", { src: "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(settings.googleKey) + "&v=weekly&loading=async&region=GH&callback=__g2g", async: true, onerror: fail }));
    setTimeout(() => {
      if (gState === "off") fail();
    }, 12e3);
  });
}
const G = () => gState === "ok";
const GH = { lat: 5.352, lng: -0.625 };
const areaBox_ = () => {
  const A = RULES.areas, d = (a) => a.km / 111;
  return [Math.min(...A.map((a) => a.lng - d(a))), Math.max(...A.map((a) => a.lat + d(a))), Math.max(...A.map((a) => a.lng + d(a))), Math.min(...A.map((a) => a.lat - d(a)))].map((n) => +n.toFixed(3));
};
async function makeMap(host, { center, zoom, sat } = {}) {
  const start = center || GH, z = zoom || (center ? 15 : 13);
  await savedReady;
  if (await loadGoogle() && G()) return googleMap(host, start, z, sat);
  return leafletMap(host, start, z, sat);
}
function leafletMap(host, c, z, sat) {
  const map = L.map(host, { zoomControl: false }).setView([c.lat, c.lng], z);
  L.control.zoom({ position: "bottomright" }).addTo(map);
  const street = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { className: "street", maxZoom: 20, maxNativeZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' });
  const image = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 20, maxNativeZoom: 18, attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics" });
  let bad = 0, good = 0, warned, shown = false, need = !navigator.onLine;
  const under = () => {
    if (!shown && saved && need) {
      shown = true;
      warned && warned.remove();
      drawSaved(map);
    }
  };
  for (const l of [street, image]) {
    l.on("tileload", () => {
      good++;
      warned && warned.remove();
      warned = null;
    });
    l.on("tileerror", () => {
      need = true;
      under();
      if (++bad > 3 && !good && !warned && !saved) {
        warned = el("div", { class: "offmap msg" }, "The map picture could not load. Check your internet. If you are viewing this inside a preview, open the hosted page instead.");
        host.parentElement.append(warned);
      }
    });
  }
  (sat ? image : street).addTo(map);
  under();
  savedAttach.add(under);
  const marks = L.layerGroup().addTo(map), lines = L.layerGroup().addTo(map), pins = /* @__PURE__ */ new Map();
  let me, meMark = null, meRing = null;
  map.on("zoomstart", () => host.classList.add("zooming"));
  map.on("zoomend", () => setTimeout(() => host.classList.remove("zooming"), 80));
  new ResizeObserver(() => map.invalidateSize()).observe(host);
  /* driving view: the map turns with the driver, who stays at one fixed spot on the screen */
  const box = host.parentElement, HANDS = ["dragging", "touchZoom", "doubleClickZoom", "scrollWheelZoom"];
  /* phones too old to turn the map keep north up */
  const TURNS = !!(window.CSS && CSS.supports && CSS.supports("rotate", "1deg"));
  let N = null;
  const turnBy = (was, d) => was + ((d - was) % 360 + 540) % 360 - 180;
  function navEnd() {
    if (!N) return;
    const at = N.at;
    N.car.remove();
    N.att.remove();
    N = null;
    host.classList.remove("driving");
    for (const k of ["left", "top", "right", "bottom", "width", "height", "rotate"]) host.style[k] = "";
    host.style.removeProperty("--hd");
    HANDS.forEach((k) => map[k] && map[k].enable());
    map.invalidateSize({ animate: false, pan: false });
    map.setView(at, map.getZoom(), { animate: false });
  }
  /* a finger on the turned map gives the driver a normal map to look around in */
  let grab = null;
  box.addEventListener("pointerdown", (e) => {
    if (N) grab = { x: e.clientX, y: e.clientY, id: e.pointerId, free: false };
  });
  addEventListener("pointermove", (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    if (!grab.free) {
      if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) < 9) return;
      grab.free = true;
      navEnd();
      map.fire("dragstart");
    }
    map.panBy([grab.x - e.clientX, grab.y - e.clientY], { animate: false });
    grab.x = e.clientX;
    grab.y = e.clientY;
  });
  for (const k of ["pointerup", "pointercancel"]) addEventListener(k, () => grab = null);
  const bends = L.layerGroup().addTo(map);
  return {
    /* p: driver. z: zoom. deg: which way is up. car: which way the vehicle points */
    nav(p, { z: z2, deg, car, vehicle }) {
      const W = box.clientWidth, H = box.clientHeight, q = this.pad(), fresh = !N;
      if (!W || !H) return;
      if (fresh) {
        map.stop();
        N = { deg, size: "", car: el("div", { class: "navcar", "aria-hidden": "true" }), att: el("div", { class: "navatt" }) };
        N.car.append(topView(vehicle, 0));
        N.dir = car;
        N.att.innerHTML = map.attributionControl.getContainer().innerHTML;
        box.append(N.car, N.att);
        host.classList.add("driving");
        HANDS.forEach((k) => map[k] && map[k].disable());
      }
      const x = Math.round(q.l + (W - q.l - q.r) / 2), y = Math.round(q.t + (H - q.t - q.b) * 0.74), R = Math.ceil(Math.hypot(Math.max(x, W - x), Math.max(y, H - y))) + 8, size = [x, y, R].join();
      if (N.size !== size) {
        N.size = size;
        Object.assign(host.style, { left: x - R + "px", top: y - R + "px", right: "auto", bottom: "auto", width: 2 * R + "px", height: 2 * R + "px" });
        Object.assign(N.car.style, { left: x + "px", top: y + "px" });
        map.invalidateSize({ animate: false, pan: false });
      }
      if (!TURNS) deg = 0;
      N.at = [p.lat, p.lng];
      this.head(deg, car);
      const zz = z2 || map.getZoom(), far = fresh || map.project(N.at, zz).distanceTo(map.project(map.getCenter(), zz)) > R;
      map.setView(N.at, zz, far ? { animate: false } : { animate: true, duration: 1, easeLinearity: 1 });
    },
    /* turn the map without moving it */
    head(deg, car) {
      if (!N) return;
      N.deg = turnBy(N.deg, TURNS ? deg : 0);
      N.dir = turnBy(N.dir, car);
      host.style.rotate = -N.deg.toFixed(1) + "deg";
      host.style.setProperty("--hd", N.deg.toFixed(1) + "deg");
      N.car.firstElementChild.style.rotate = (N.dir - N.deg).toFixed(1) + "deg";
    },
    free: navEnd,
    /* white arrow drawn over the next turn */
    bend(path) {
      bends.clearLayers();
      if (!path || path.length < 2) return;
      const q = path.map((p) => [p.lat, p.lng]), a = path[path.length - 2], b = path[path.length - 1];
      bends.addLayer(L.polyline(q, { color: "#141416", weight: 13, interactive: false }));
      bends.addLayer(L.polyline(q, { color: "#fff", weight: 8, interactive: false }));
      const tip = el("div", { class: "bendtip" });
      tip.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 3 36 30 20 24 4 30Z" fill="#fff" stroke="#141416" stroke-width="3" stroke-linejoin="round"/></svg>';
      tip.style.rotate = Math.round(bearing(a, b)) + "deg";
      bends.addLayer(L.marker(q[q.length - 1], { interactive: false, keyboard: false, zIndexOffset: 400, icon: L.divIcon({ className: "", html: tip, iconSize: [40, 40], iconAnchor: [20, 20] }) }));
    },
    sat(on) {
      map.removeLayer(on ? street : image);
      map.addLayer(on ? image : street);
    },
    view(p, zz) {
      navEnd();
      map.setView([p.lat, p.lng], zz || map.getZoom());
    },
    center() {
      const q = map.getCenter();
      return { lat: round6(q.lat), lng: round6(q.lng) };
    },
    zoom() {
      return map.getZoom();
    },
    onMove(f) {
      map.on("moveend zoomend", f);
    },
    marks(list) {
      var _a, _b;
      const live = /* @__PURE__ */ new Set();
      for (const m of list) {
        const key = m.key || [m.kind, m.label, m.lat, m.lng].join(), look2 = [m.kind, m.label, m.vehicle, m.icon].join();
        live.add(key);
        let k = pins.get(key);
        if (k && k.look === look2) {
          if (m.kind === "van" && m.deg != null) {
            this.turn(k, m.deg);
          } else if (m.kind === "van") {
            const o = k.getLatLng();
            if (metres(o, m) > 4) {
              const t = (_a = k.getElement()) == null ? void 0 : _a.querySelector(".tv");
              if (t) {
                const b = bearing(o, m), was = (_b = k.deg) != null ? _b : bearing(o, m);
                k.deg = was + ((b - was + 540) % 360 - 180);
                t.style.rotate = Math.round(k.deg) + "deg";
              }
            }
          }
          k.m = m;
          k.setLatLng([m.lat, m.lng]);
          continue;
        }
        if (k) marks.removeLayer(k);
        k = L.marker([m.lat, m.lng], { keyboard: false, zIndexOffset: m.kind === "van" ? 900 : m.kind === "now" || m.kind === "gate" ? 500 : m.kind === "cam" ? -100 : 0, icon: L.divIcon({ className: m.kind === "van" ? "glide" : "", html: pinNode(m), iconSize: [32, 32], iconAnchor: m.kind === "gate" ? [16, 36] : [16, 16] }) });
        k.m = m;
        k.look = look2;
        k.deg = m.kind === "van" && m.to ? bearing(m, m.to) : void 0;
        k.on("click", () => k.m.click && k.m.click());
        pins.set(key, k);
        marks.addLayer(k);
      }
      for (const [key, k] of pins) if (!live.has(key)) {
        marks.removeLayer(k);
        pins.delete(key);
      }
    },
    turn(k, deg) {
      var _a, _b;
      const t = (_a = k.getElement()) == null ? void 0 : _a.querySelector(".tv,.beam");
      if (!t) return;
      const was = (_b = k.deg) != null ? _b : deg, step = ((deg - was + 540) % 360 + 360) % 360 - 180;
      if (k.turned && Math.abs(step) < 2) return;
      k.turned = true;
      k.deg = was + step;
      t.style.rotate = Math.round(k.deg) + "deg";
    },
    /* turn the marker with the phone */
    spin(who, deg) {
      var _a;
      if (who === "me") {
        if (meMark) {
          (_a = meMark.getElement()) == null ? void 0 : _a.classList.add("aim");
          this.turn(meMark, deg);
        }
      } else {
        const k = pins.get(who);
        k && this.turn(k, deg);
      }
    },
    pad: () => ({ l: 36, r: 36, t: 36, b: 36 }),
    focus(p, z2) {
      navEnd();
      const q = this.pad(), zz = z2 || map.getZoom(), c2 = map.project([p.lat, p.lng], zz).add([(q.r - q.l) / 2, (q.b - q.t) / 2]);
      map.setView(map.unproject(c2, zz), zz, { animate: true, duration: 0.8 });
    },
    onDrag(f) {
      map.on("dragstart", f);
    },
    areas() {
      for (const a of RULES.areas) L.circle([a.lat, a.lng], { radius: a.km * 1e3, color: "#8a8a8a", weight: 2, dashArray: "6 8", fill: false, interactive: false }).addTo(map);
    },
    line(path, gaps, draw, color, next) {
      lines.clearLayers();
      const edge = document.body.classList.contains("rider") && !document.documentElement.classList.contains("light") ? "#111110" : "#fff";
      if (next && next.length) {
        const n = next.map((p) => [p.lat, p.lng]);
        lines.addLayer(L.polyline(n, { color: edge, weight: 9 }));
        lines.addLayer(L.polyline(n, { color: ROUTE.trip, weight: 5, opacity: 0.85 }));
      }
      if (path && path.length) {
        const q = path.map((p) => [p.lat, p.lng]);
        lines.addLayer(L.polyline(q, { color: edge, weight: 11 }));
        const l = L.polyline(q, { color: color || "#d99b00", weight: 6.5 });
        lines.addLayer(l);
        if (draw && l._path) {
          l._path.setAttribute("pathLength", "1");
          l._path.classList.add("draw");
          l._path.addEventListener("animationend", () => {
            l._path && l._path.classList.remove("draw");
          });
        }
      }
      for (const g of gaps || []) lines.addLayer(L.polyline(g.map((p) => [p.lat, p.lng]), { color: "#9a4300", weight: 4, dashArray: "4 8" }));
    },
    me(p) {
      if (meMark) {
        meMark.setLatLng([p.lat, p.lng]);
        meRing.setLatLng([p.lat, p.lng]).setRadius(p.acc);
        return;
      }
      meRing = L.circle([p.lat, p.lng], { radius: p.acc, color: "#1a5fd0", weight: 1, fillOpacity: 0.1, interactive: false }).addTo(map);
      meMark = L.marker([p.lat, p.lng], { keyboard: false, interactive: false, zIndexOffset: 300, icon: L.divIcon({ className: "mewrap", html: el("div", { class: "meloc" }, el("i", { class: "beam" }), el("b", {})), iconSize: [32, 32], iconAnchor: [16, 16] }) }).addTo(map);
    },
    fit(ps) {
      navEnd();
      if (ps.length === 1) this.focus(ps[0], 16);
      else if (ps.length) {
        const q = this.pad();
        map.fitBounds(ps.map((p) => [p.lat, p.lng]), { paddingTopLeft: [q.l, q.t], paddingBottomRight: [q.r, q.b], maxZoom: 17 });
      }
    },
    destroy() {
      savedAttach.delete(under);
      setTimeout(() => map.remove(), 500);
    }
  };
}
const pinNode = (m) => {
  var _a;
  return el("div", { class: "pin " + (m.kind || ""), title: m.title || "" }, m.vehicle ? m.kind === "van" || m.kind === "free" ? topView(m.vehicle, m.kind === "free" ? Math.abs(Math.round(m.lat * 1e3) * 37 + Math.round(m.lng * 1e3) * 53) % 360 : m.to ? bearing(m, m.to) : 0) : vehicleIcon(m.vehicle) : m.icon ? ic(m.icon) : String((_a = m.label) != null ? _a : ""));
};
function vehicleIcon(v) {
  const s = el("span", { class: "vi", "aria-hidden": "true" });
  s.innerHTML = v === "car" ? '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="M5.5 10 7 5.8a2 2 0 0 1 1.9-1.3h6.2A2 2 0 0 1 17 5.8L18.5 10a2.5 2.5 0 0 1 2.5 2.5V18h-2v1.4a1.1 1.1 0 0 1-1.1 1.1h-.8a1.1 1.1 0 0 1-1.1-1.1V18H8v1.4a1.1 1.1 0 0 1-1.1 1.1h-.8A1.1 1.1 0 0 1 5 19.400V18H3v-5.500A2.500 2.500 0 0 1 5.500 10Zm2.200 0h8.600l-1.200-3.500H8.900ZM6.700 12.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600Zm10.600 0a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600Z"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="16.500" r="3.200"/><circle cx="19" cy="16.500" r="3.200"/><path d="M19 16.500 15.200 6.500h2.600"/><path d="M3.500 10h5l2 1.500h6.300l-3 5H8.200" fill="currentColor"/></svg>';
  return s;
}
async function googleMap(host, c, z, sat) {
  const { Map: GMap } = await google.maps.importLibrary("maps");
  const map = new GMap(host, { center: c, zoom: z, mapTypeId: sat ? "hybrid" : "roadmap", mapTypeControl: false, streetViewControl: false, fullscreenControl: false, gestureHandling: "greedy", clickableIcons: false, rotateControl: false, tilt: 0 });
  class Pin extends google.maps.OverlayView {
    constructor(m) {
      super();
      this.m = m;
      this.setMap(map);
    }
    onAdd() {
      this.n = pinNode(this.m);
      this.n.style.position = "absolute";
      this.n.style.transform = "translate(-50%,-50%)";
      if (this.m.click) this.n.addEventListener("click", this.m.click);
      this.getPanes().overlayMouseTarget.append(this.n);
    }
    draw() {
      const q = this.getProjection().fromLatLngToDivPixel(new google.maps.LatLng(this.m.lat, this.m.lng));
      if (q && this.n) {
        this.n.style.left = q.x + "px";
        this.n.style.top = q.y + "px";
      }
    }
    onRemove() {
      this.n && this.n.remove();
    }
  }
  let pins = [], lines = [], mine = [];
  const off = (a) => a.forEach((x) => x.setMap(null));
  return {
    spin() {
    },
    nav(p, o) {
      this.focus(p, o.z);
    },
    head() {
    },
    free() {
    },
    bend() {
    },
    sat(on) {
      map.setMapTypeId(on ? "hybrid" : "roadmap");
    },
    view(p, zz) {
      map.setCenter({ lat: p.lat, lng: p.lng });
      if (zz) map.setZoom(zz);
    },
    center() {
      const q = map.getCenter();
      return { lat: round6(q.lat()), lng: round6(q.lng()) };
    },
    zoom() {
      return map.getZoom();
    },
    onMove(f) {
      map.addListener("idle", f);
    },
    marks(l) {
      off(pins);
      pins = l.map((m) => new Pin(m));
    },
    pad: () => ({ l: 36, r: 36, t: 36, b: 36 }),
    focus(p, z2) {
      if (z2) map.setZoom(z2);
      map.setCenter({ lat: p.lat, lng: p.lng });
      const q = this.pad();
      map.panBy((q.r - q.l) / 2, (q.b - q.t) / 2);
    },
    onDrag(f) {
      map.addListener("dragstart", f);
    },
    areas() {
      for (const a of RULES.areas) new google.maps.Circle({ map, center: { lat: a.lat, lng: a.lng }, radius: a.km * 1e3, strokeColor: "#14201b", strokeWeight: 2, fillOpacity: 0, clickable: false });
    },
    line(path, gaps, draw, color, next) {
      off(lines);
      lines = [];
      if (next && next.length) lines.push(new google.maps.Polyline({ map, path: next, strokeColor: ROUTE.trip, strokeWeight: 5 }));
      if (path && path.length) {
        lines.push(new google.maps.Polyline({ map, path, strokeColor: "#fff", strokeWeight: 9, strokeOpacity: 0.9, zIndex: 1 }), new google.maps.Polyline({ map, path, strokeColor: color || "#d99b00", strokeWeight: 6, zIndex: 2 }));
      }
      for (const g of gaps || []) lines.push(new google.maps.Polyline({ map, path: g, strokeOpacity: 0, icons: [{ icon: { path: "M 0,-1 0,1", strokeOpacity: 1, strokeColor: "#a84300", scale: 3 }, offset: "0", repeat: "12px" }] }));
    },
    me(p) {
      off(mine);
      mine = [new google.maps.Circle({ map, center: { lat: p.lat, lng: p.lng }, radius: p.acc, strokeColor: "#1a5fd0", strokeWeight: 1, fillColor: "#1a5fd0", fillOpacity: 0.12, clickable: false }), new Pin({ lat: p.lat, lng: p.lng, kind: "me", label: "" })];
    },
    fit(ps) {
      if (ps.length === 1) {
        map.setCenter({ lat: ps[0].lat, lng: ps[0].lng });
        map.setZoom(15);
      } else if (ps.length) {
        const b = new google.maps.LatLngBounds();
        const q = this.pad();
        ps.forEach((p) => b.extend({ lat: p.lat, lng: p.lng }));
        map.fitBounds(b, { left: q.l, right: q.r, top: q.t, bottom: q.b });
      }
    },
    destroy() {
      off(pins);
      off(lines);
      off(mine);
    }
  };
}
async function getJSON(url, ms = 2e4) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { signal: c.signal });
    if (!r.ok) throw new Error("The map service answered with error " + r.status + ". Try again in a minute.");
    return await r.json();
  } catch (e) {
    if (e.name === "AbortError" || e instanceof TypeError) throw new Error("No answer from the map service. Check your internet and try again.");
    throw e;
  } finally {
    clearTimeout(t);
  }
}
const searchCache = {};
async function searchPlace(q) {
  if (G()) {
    const { AutocompleteSuggestion, AutocompleteSessionToken } = await google.maps.importLibrary("places");
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({ input: q, includedRegionCodes: ["gh"], locationRestriction: { south: 5.3, west: -0.76, north: 5.59, east: -0.57 }, sessionToken: new AutocompleteSessionToken() });
    return suggestions.filter((s) => s.placePrediction).slice(0, 5).map((s) => ({ name: s.placePrediction.text.toString(), point: async () => {
      const p = s.placePrediction.toPlace();
      await p.fetchFields({ fields: ["location"] });
      return { lat: p.location.lat(), lng: p.location.lng() };
    } }));
  }
  const mine = searchSaved(q);
  if (mine.length) return mine;
  const k = q.toLowerCase();
  const r = searchCache[k] || (searchCache[k] = await getJSON("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=10&countrycodes=gh&viewbox=" + areaBox_().join() + "&bounded=1&q=" + encodeURIComponent(q)));
  const near = HERE || GH;
  return r.filter((x) => areaOf({ lat: +x.lat, lng: +x.lon })).sort((a, b) => metres(near, { lat: +a.lat, lng: +a.lon }) - metres(near, { lat: +b.lat, lng: +b.lon })).slice(0, 5).map((x) => ({ short: x.name || x.display_name.split(",")[0], name: x.display_name, point: async () => ({ lat: +x.lat, lng: +x.lon }) }));
}
const factor = () => 1 + Math.max(0, +settings.allow || 0) / 100;
const VAL = "https://valhalla1.openstreetmap.de/", osrm = "https://router.project-osrm.org/", OSRM_SLOW = 1.8;
const coords = (ps) => ps.map((p) => p.lng.toFixed(6) + "," + p.lat.toFixed(6)).join(";");
const vPts = (ps) => ps.map((p) => ({ lat: round6(p.lat), lon: round6(p.lng), ...p.hd != null ? { heading: Math.round(p.hd) % 360, heading_tolerance: 60 } : {} }));
const SAY = { 8: "Continue", 9: "Keep right", 10: "Turn right", 11: "Turn sharp right", 12: "Make a U-turn", 13: "Make a U-turn", 14: "Turn sharp left", 15: "Turn left", 16: "Keep left", 17: "Go straight", 18: "Keep right", 19: "Keep left", 20: "Exit right", 21: "Exit left", 22: "Go straight", 23: "Keep right", 24: "Keep left", 25: "Join the road", 26: "Enter the roundabout", 27: "Leave the roundabout" };
const turnText = (m) => {
  if (m.type > 3 && m.type < 7) return "Arrive at the destination";
  const n = (m.street_names || [])[0];
  return (SAY[m.type] || "Continue") + (n && m.type !== 26 ? (m.type === 8 || m.type === 22 || m.type === 17 ? " on " : " onto ") + n : "");
};
const cost = (v) => v === "bike" ? "motorcycle" : "auto";
function unshape(s) {
  const out = [];
  let i = 0, a = 0, b = 0;
  const n = () => {
    let r = 0, k = 0, c;
    do {
      c = s.charCodeAt(i++) - 63;
      r |= (c & 31) << k;
      k += 5;
    } while (c >= 32);
    return r & 1 ? ~(r >> 1) : r >> 1;
  };
  while (i < s.length) {
    a += n();
    b += n();
    out.push({ lat: a / 1e6, lng: b / 1e6 });
  }
  return out;
}
const gMode = (v) => v === "bike" ? "TWO_WHEELER" : "DRIVING";
const when = (t) => t > Date.now() + 12e4 ? { departureTime: new Date(t) } : {};
async function matrix(ps, leave, vehicle = settings.vehicle) {
  if (G()) {
    const { RouteMatrix } = await google.maps.importLibrary("routes"), w = ps.map((p) => ({ lat: p.lat, lng: p.lng }));
    const base = { origins: w, destinations: w, fields: ["durationMillis", "distanceMeters", "condition"] };
    const { matrix: mx } = await RouteMatrix.computeRouteMatrix(settings.liveOrder ? { ...base, travelMode: gMode(vehicle), routingPreference: "TRAFFIC_AWARE", ...when(leave) } : { ...base, travelMode: "DRIVING", routingPreference: "TRAFFIC_UNAWARE" });
    return { t: mx.rows.map((r, i) => r.items.map((x, j) => i === j ? 0 : x.condition === "ROUTE_NOT_FOUND" || x.durationMillis == null ? Infinity : x.durationMillis / 1e3)), d: mx.rows.map((r) => r.items.map((x) => {
      var _a;
      return (_a = x.distanceMeters) != null ? _a : 0;
    })) };
  }
  try {
    const l = vPts(ps), r = await getJSON(VAL + "sources_to_targets?json=" + encodeURIComponent(JSON.stringify({ sources: l, targets: l, costing: cost(vehicle) })));
    return { t: r.sources_to_targets.map((a, i) => a.map((x, j) => i === j ? 0 : x.time == null ? Infinity : x.time * factor())), d: r.sources_to_targets.map((a) => a.map((x) => (x.distance || 0) * 1e3)) };
  } catch (e) {
    const r = await getJSON(osrm + "table/v1/driving/" + coords(ps) + "?annotations=duration,distance");
    if (r.code !== "Ok") throw new Error("The road service could not measure these stops.");
    return { t: r.durations.map((a) => a.map((v) => v == null ? Infinity : v * OSRM_SLOW * factor())), d: r.distances };
  }
}
const asLL = (o) => {
  if (!o) return null;
  const q = o.latLng || o.location || o;
  const a = typeof q.lat === "function" ? q.lat() : q.lat, b = typeof q.lng === "function" ? q.lng() : q.lng;
  return okLL(a, b) ? { lat: a, lng: b } : null;
};
async function drive(ps, leave, vehicle = settings.vehicle, turns = false, wait = 2e4) {
  var _a, _b;
  if (G() && !turns) {
    const { Route } = await google.maps.importLibrary("routes"), w = ps.map((p) => ({ lat: p.lat, lng: p.lng }));
    const req = { origin: w[0], destination: w[w.length - 1], intermediates: w.slice(1, -1).map((q) => ({ location: q })), routingPreference: "TRAFFIC_AWARE", fields: ["path", "legs", "distanceMeters", "durationMillis"], ...when(leave) };
    let note2 = "", out;
    try {
      out = await Route.computeRoutes({ ...req, travelMode: gMode(vehicle) });
      if (!((_a = out.routes) == null ? void 0 : _a.length)) throw 0;
    } catch (e) {
      if (vehicle !== "bike") throw e || new Error("Google found no road route between these stops.");
      note2 = "Google had no motorbike route here, so car roads are used.";
      out = await Route.computeRoutes({ ...req, travelMode: "DRIVING" });
    }
    const r = (_b = out.routes) == null ? void 0 : _b[0];
    if (!r) throw new Error("Google found no road route between these stops.");
    return { legs: r.legs.map((l) => {
      var _a2;
      return { s: ((_a2 = l.durationMillis) != null ? _a2 : l.staticDurationMillis) / 1e3, m: l.distanceMeters };
    }), path: r.path.map(asLL), snaps: [asLL(r.legs[0].startLocation), ...r.legs.map((l) => asLL(l.endLocation))], live: true, note: note2 };
  }
  try {
    const r = await getJSON(VAL + "route?json=" + encodeURIComponent(JSON.stringify({ locations: vPts(ps), costing: cost(vehicle), directions_type: turns ? "maneuvers" : "none" })), wait), t = r.trip.legs.map((l) => unshape(l.shape));
    return { legs: r.trip.legs.map((l) => ({ s: l.summary.time * factor(), m: l.summary.length * 1e3 })), path: t.flat(), snaps: [t[0][0], ...t.map((x) => x[x.length - 1])], live: false, note: "", turns: turns ? (r.trip.legs[0].maneuvers || []).map((m) => ({ i: m.begin_shape_index, type: m.type, text: turnText(m) })) : [] };
  } catch (e) {
    const r = await getJSON(osrm + "route/v1/driving/" + coords(ps) + "?overview=full&geometries=geojson");
    if (r.code !== "Ok") throw new Error("The road service found no route between these stops.");
    const q = r.routes[0];
    return { legs: q.legs.map((l) => ({ s: l.duration * OSRM_SLOW * factor(), m: l.distance })), path: q.geometry.coordinates.map((c) => ({ lat: c[1], lng: c[0] })), snaps: r.waypoints.map((w) => ({ lat: w.location[1], lng: w.location[0] })), live: false, rough: true, note: vehicle === "bike" ? "The motorbike road service is not answering, so car roads are used." : "Using the backup road service." };
  }
}
function locate(onUpdate, { good = 12, max = 12e3 } = {}) {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("This phone or browser does not share location."));
    if (HERE && Date.now() - HERE.t < 25e3 && HERE.acc <= 35) {
      const q = { lat: HERE.lat, lng: HERE.lng, acc: HERE.acc };
      onUpdate && onUpdate(q);
      return res(q);
    }
    let best = null, id, done = false;
    const end = () => {
      if (done) return;
      done = true;
      navigator.geolocation.clearWatch(id);
      best ? res(best) : HERE && Date.now() - HERE.t < 12e4 ? res({ lat: HERE.lat, lng: HERE.lng, acc: HERE.acc }) : rej(new Error("Could not find your position. Go outside or near a window and try again."));
    };
    id = navigator.geolocation.watchPosition(
      (p) => {
        const q = { lat: round6(p.coords.latitude), lng: round6(p.coords.longitude), acc: Math.round(p.coords.accuracy) };
        if (!best || q.acc < best.acc) {
          best = q;
          onUpdate && onUpdate(q);
        }
        if (best.acc <= good) end();
      },
      (e) => {
        if (done) return;
        if (e.code === 1) {
          done = true;
          navigator.geolocation.clearWatch(id);
          rej(new Error(hosted() ? "Location is blocked. Allow it for this page in your browser settings." : "Location only works once this page is on your website (https)."));
        } else end();
      },
      { enableHighAccuracy: true, maximumAge: 2e3, timeout: max }
    );
    setTimeout(end, max);
  });
}
function openDialog(title, body, foot, cls) {
  var _a;
  const d = el("dialog", { class: cls || "", "aria-label": title }), close = () => d.close();
  smooth(d);
  d.append(el("div", { class: "dh" }, el("h2", {}, title), el("button", { class: "quiet round", type: "button", "aria-label": "Close", onclick: close }, ic("x"))), body, foot || "");
  d.addEventListener("close", () => d.remove());
  d.tabIndex = -1;
  document.body.append(d);
  d.showModal();
  if (document.activeElement === d || ((_a = document.activeElement) == null ? void 0 : _a.getAttribute("aria-label")) === "Close") d.focus();
  return d;
}
const CROSS = '<svg class="cross" viewBox="0 0 36 48" aria-hidden="true"><path d="M18 47C18 47 34 29 34 17A16 16 0 0 0 2 17C2 29 18 47 18 47Z" fill="#ffc800" stroke="#18181a" stroke-width="2.5"/><circle cx="18" cy="17" r="6" fill="#18181a"/></svg>';
async function pinMap(box, from) {
  const host = el("div", { class: "map" });
  box.append(host);
  box.insertAdjacentHTML("beforeend", CROSS);
  let sat = !!from;
  const map = await makeMap(host, { center: from, zoom: from ? 18 : null, sat });
  map.areas();
  map.onDrag(() => box.classList.add("moving"));
  map.onMove(() => box.classList.remove("moving"));
  const satBtn = el("button", { type: "button", onclick: () => {
    sat = !sat;
    map.sat(sat);
    satBtn.textContent = sat ? "Street map" : "Satellite";
  } }, sat ? "Street map" : "Satellite");
  box.append(el("div", { class: "mapbtns" }, satBtn));
  return { map, showSat() {
    if (!sat) satBtn.click();
  } };
}
async function pickOnMap(title, from, why, label = "Set pin here") {
  return new Promise(async (done) => {
    let out = null;
    const box = el("div", { class: "pickmap" });
    const info = el("p", { class: "hint", "aria-live": "polite" }, why || "Move the map until the pin tip is on the gate or door.");
    const ok = el("button", { class: "primary", type: "button", disabled: true }, label), gps = el("button", { type: "button" }, ic("locate-fixed"), "Use my location");
    const d = openDialog(title, box, el("div", {}, el("div", { style: "padding:10px 16px 0" }, info), el("div", { class: "foot", style: "border:0" }, gps, ok)), "pick");
    d.addEventListener("close", () => {
      pm && pm.map.destroy();
      done(out);
    });
    let pm = await pinMap(box, from), acc = null, base = info.textContent;
    const check = () => {
      const near = pm.map.zoom() >= 17, a = areaOf(pm.map.center());
      ok.disabled = !near || !a;
      info.textContent = !a ? OUT + " Move the map inside the dashed circle." : near ? base : "Zoom in until you can see single buildings. Then you can set the pin.";
    };
    pm.map.onMove(check);
    check();
    gps.onclick = async () => {
      gps.disabled = true;
      gps.textContent = "Finding you…";
      try {
        const p = await locate((q) => {
          pm.map.me(q);
          pm.map.view(q, 18);
        });
        acc = p.acc;
        pm.showSat();
        base = p.acc <= 20 ? "Found you to within " + p.acc + " m. Move the map if the pin is not on the gate." : "Your phone is only sure to within " + p.acc + " m. Move the map so the pin is on the gate.";
        check();
      } catch (e) {
        info.textContent = e.message;
      }
      gps.disabled = false;
      gps.replaceChildren(ic("locate-fixed"), "Use my location");
    };
    ok.onclick = () => {
      out = { ...pm.map.center(), acc };
      d.close();
    };
  });
}
async function rpc(fn, args = {}, signed) {
  const h = { "Content-Type": "application/json", apikey: CONFIG.dbKey };
  if (signed) {
    const t2 = await auth.token();
    if (!t2) {
      const e = new Error("Sign in first.");
      e.signin = true;
      throw e;
    }
    h.Authorization = "Bearer " + t2;
  }
  let r;
  const c = new AbortController(), t = setTimeout(() => c.abort(), 2e4);
  try {
    const go = () => fetch(CONFIG.db + "/rest/v1/rpc/" + fn, { method: "POST", headers: h, body: JSON.stringify(args), signal: c.signal });
    r = await go();
    if (r.status === 401 && signed) {
      /* a phone with the wrong time does not notice that its sign-in needs renewing */
      const s = (await (await auth.client()).auth.refreshSession()).data.session;
      if (s) {
        h.Authorization = "Bearer " + s.access_token;
        r = await go();
      }
    }
  } catch (e) {
    const e2 = new Error("No connection. Check your internet and try again.");
    e2.offline = true;
    throw e2;
  } finally {
    clearTimeout(t);
  }
  const j = await r.json().catch(() => null);
  if (!r.ok) {
    const e = new Error(r.status >= 500 || !j || !j.message ? "The server is not answering. Try again in a minute." : j.message);
    e.offline = r.status >= 500;
    throw e;
  }
  return j;
}
const authKey = () => document.body.classList.contains("office") ? "g2g-office" : "g2g-account";
const auth = {
  c: null,
  load: null,
  client() {
    return this.load = this.load || new Promise((ok, no) => document.head.append(el("script", { src: appUrl("supabase.js"), onload: () => {
      this.c = supabase.createClient(CONFIG.db, CONFIG.dbKey, { auth: { storageKey: authKey(), ...NATIVE ? { flowType: "pkce", detectSessionInUrl: false } : {} } });
      ok(this.c);
    }, onerror: () => {
      this.load = null;
      no(new Error("The sign-in service could not load. Check your internet."));
    } })));
  },
  async token() {
    if (!store.has(authKey()) && !/access_token/.test(location.hash)) return null;
    const weak = () => {
      const e = new Error("Your internet is weak. You are still signed in. Try again.");
      e.offline = true;
      return e;
    };
    const { data } = await Promise.race([(await this.client()).auth.getSession(), new Promise((_, no) => setTimeout(() => no(weak()), 15e3))]);
    if (data.session) return data.session.access_token;
    /* the library forgets the sign-in only when the server refuses it. Still saved means the hourly renewal did not get through */
    if (store.has(authKey())) throw weak();
    return null;
  },
  /* asks the browser not to clear the sign-in when it tidies up */
  keep() {
    if (!NATIVE && !/Firefox/.test(navigator.userAgent) && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {
    });
  },
  /* leaves nothing personal on the phone: saved trips, drafts and places go too */
  async out() {
    await Promise.race([alerts.off(authKey() === "g2g-office" ? ["office"] : ["customer", "rider"]).catch(() => {
    }), new Promise((k) => setTimeout(k, 4e3))]);
    try {
      await (await this.client()).auth.signOut({ scope: "local" });
    } catch (e) {
    }
    try {
      localStorage.removeItem(authKey());
      if (authKey() !== "g2g-office") {
        for (const k of Object.keys(localStorage)) if (/^g2g\.(ride\.|draft|recent|back)/.test(k)) localStorage.removeItem(k);
      }
    } catch (e) {
    }
  }
};
store.has = (k) => {
  try {
    return !!localStorage.getItem(k);
  } catch (e) {
    return false;
  }
};
window.dropinAuth = () => auth.client();
function accountForm(role, done) {
  let mode = "in";
  const box = el("form", { class: "stack", novalidate: true }), msg = el("div", { class: "stack", "aria-live": "polite" });
  const f = (label, p) => {
    const i = el("input", p);
    return { i, n: el("label", {}, label, i) };
  };
  const name = f("Your name", { autocomplete: "name", maxLength: 60 }), phone = f("Phone", { type: "tel", autocomplete: "tel" }), mail = f("Email", { type: "email", autocomplete: "email" }), pass = f("Password", { type: "password", autocomplete: "current-password" });
  const say = (t, c, ...x) => msg.replaceChildren(el("p", { class: "msg " + (c || "") }, t), ...x), go = el("button", { class: "primary", type: "submit" }), swap = el("button", { class: "quiet", type: "button", onclick: () => {
    mode = mode === "in" ? "up" : "in";
    msg.replaceChildren();
    draw();
  } });
  const goog = el("button", { type: "button", onclick: async () => {
    goog.disabled = true;
    store.set("back", { h: /^#t=/.test(location.hash) ? location.hash : "", go: auth.then || "", at: Date.now() });
    try {
      const { data, error } = await (await auth.client()).auth.signInWithOAuth({ provider: "google", options: { redirectTo: NATIVE ? NATIVE.site + "app/" : webUrl(), skipBrowserRedirect: !!NATIVE, queryParams: { prompt: "select_account" } } });
      if (error) throw error;
      if (NATIVE) {
        await NATIVE.open(data.url);
        goog.disabled = false;
      }
    } catch (e) {
      goog.disabled = false;
      say(e.message || "Google sign-in did not open. Try again.", "bad");
    }
  } }, "Continue with Google");
  const mailOk = () => /^\S+@\S+\.\S+$/.test(mail.i.value.trim()) || (say("Type your email first."), mail.i.focus(), false);
  const later = async (b, fn, ok) => {
    if (!mailOk()) return;
    b.disabled = true;
    try {
      const { error } = await fn((await auth.client()).auth, mail.i.value.trim());
      if (error) throw error;
      say(ok, "ok");
    } catch (e) {
      say(/rate|seconds|limit/i.test(e.message || "") ? "Too many emails were asked for. Wait a few minutes, then try again." : e.message || "The email could not be sent.", "bad");
    }
    setTimeout(() => b.disabled = false, 3e4);
  };
  const forgot = el("button", { class: "quiet", type: "button", onclick: () => later(forgot, (a, m) => a.resetPasswordForEmail(m, { redirectTo: CONFIG.reset }), "If this email has an account, a link to set a password is on its way from ATMAX STUDIOS. Check Spam too. Set the password there, then come back here and sign in.") }, "Forgot or never set a password?");
  const resend = el("button", { type: "button", onclick: () => later(resend, (a, m) => a.resend({ type: "signup", email: m, options: { emailRedirectTo: webUrl() } }), "Sent again. Check Spam too.") }, "Send the email again");
  function draw() {
    const up = mode === "up";
    go.textContent = up ? "Create account" : "Sign in";
    swap.textContent = up ? "I already have an account" : "Create an account with email";
    pass.i.autocomplete = up ? "new-password" : "current-password";
    box.replaceChildren(...[...NATIVE && !NATIVE.google ? [] : [goog, el("p", { class: "hint or" }, "or use your email")], up && name.n, up && phone.n, mail.n, pass.n, msg, go, role && swap, !up && forgot].filter(Boolean));
  }
  const have = () => {
    mode = "in";
    draw();
    say("This email already has an ATMAX account, so no email was sent. If you joined with Google, " + (NATIVE && !NATIVE.google ? "tap Forgot or never set a password, and set one." : "tap Continue with Google.") + " If not, sign in with your password.");
  };
  box.onsubmit = async (e) => {
    e.preventDefault();
    const up = mode === "up";
    if (!mailOk()) return;
    if (!pass.i.value) return say("Enter your password.");
    if (up && !name.i.value.trim()) return say("Enter your name.");
    if (up && pass.i.value.length < 8) return say("Use at least 8 characters for the password.");
    go.disabled = true;
    try {
      const c = await auth.client(), cred = { email: mail.i.value.trim(), password: pass.i.value };
      if (up) {
        const me2 = await rpc("dl_me");
        if (!me2.open) throw new Error("New accounts are closed for now.");
        store.set("back", { h: /^#t=/.test(location.hash) ? location.hash : "", go: auth.then || "", at: Date.now() });
        const { data, error } = await c.auth.signUp({ ...cred, options: { emailRedirectTo: webUrl(), data: { app: "delivery", name: name.i.value.trim(), phone: phoneIntl(phone.i.value) } } });
        if (error) throw error;
        if (!data.session) {
          if (data.user && data.user.identities && !data.user.identities.length) {
            const r = await c.auth.signInWithPassword(cred);
            if (r.error) {
              go.disabled = false;
              return have();
            }
          } else {
            mode = "in";
            draw();
            say("We sent an email to " + cred.email + " from ATMAX STUDIOS. Tap the link in it to confirm. Check Spam too.", "ok", resend);
            go.disabled = false;
            return;
          }
        }
      } else {
        const { error } = await c.auth.signInWithPassword(cred);
        if (error) {
          if (/confirm/i.test(error.message)) {
            say("Confirm your email first. Open the link we sent you.", "", resend);
            go.disabled = false;
            return;
          }
          throw new Error(/invalid/i.test(error.message) ? "That email and password do not match. If you joined ATMAX with Google, tap Continue with Google." : error.message);
        }
      }
      const u = (await c.auth.getSession()).data.session.user.user_metadata || {};
      const me = await joinAs(role, name.i.value.trim(), phoneIntl(phone.i.value), u);
      done(me.me);
    } catch (e2) {
      say(e2.message || "That did not work. Try again.", "bad");
    }
    go.disabled = false;
  };
  draw();
  return box;
}
async function begin(boot) {
  const h = location.hash + location.search, tk = h.match(/^#t=(\w{32})$/);
  setTimeout(() => alerts.fresh(tk ? tk[1] : void 0), 3e3);
  if (!/access_token=|error=|error_description=/.test(h)) return boot();
  auth.busy = true;
  const b = store.get("back", null), back = b && Date.now() - b.at < 864e5 ? b : { h: "", go: "" }, role = document.body.classList.contains("rider") ? "rider" : document.body.classList.contains("customer") ? "customer" : "";
  let ok = false, why = "";
  $("#app").replaceChildren(el("main", { class: "home" }, el("p", { class: "row" }, el("span", { class: "spin" }), "Signing you in…")));
  if (/access_token=/.test(h)) try {
    const s = (await (await auth.client()).auth.getSession()).data.session;
    if (!s) throw new Error("Sign-in did not finish. Try again.");
    const u = s.user.user_metadata || {};
    await joinAs(role, "", "", u);
    ok = true;
  } catch (e) {
    why = e.message;
  }
  else why = /expired|invalid/i.test(h) ? "That email link has expired or was already used. Sign in, or ask for a new link." : /error=signin/.test(h) ? "Sign-in did not finish. Check your internet, then try again." : "Sign-in was cancelled.";
  store.set("back", null);
  history.replaceState(null, "", pageUrl() + (back.h || ""));
  auth.back = ok ? back.go : "";
  await boot();
  ok ? toast("You are signed in", { kind: "ok" }) : toast(why, { kind: "bad", ms: 7e3 });
  setTimeout(() => auth.busy = false, 800);
}
async function joinAs(role, name, phone, u) {
  if (!role) return rpc("dl_me", {}, true);
  const me = (await rpc("dl_me", {}, true)).me || {};
  return rpc("dl_join", { role, name: name || (me.name ? "" : (u.app === "delivery" ? u.name : u.full_name || u.name) || ""), phone: phone || (me.phone ? "" : u.phone || "") }, true);
}
async function signedIn(role) {
  try {
    if (!await auth.token()) return null;
    const m = await rpc("dl_me", {}, true);
    auth.keep();
    if (m.me && m.me.roles.includes(role)) return m.me;
    return (await rpc("dl_join", { role }, true)).me;
  } catch (e) {
    if (e.offline || store.has(authKey())) throw e;
    return null;
  }
}
function needAccount(role, title) {
  return new Promise(async (res) => {
    let me = null;
    try {
      me = await signedIn(role);
    } catch (e) {
      toast(e.message, { kind: "bad", ms: 6e3 });
      return res(null);
    }
    if (me) return res(me);
    const d = openDialog(title, el("div", { class: "db" }, accountForm(role, (m) => {
      me = m;
      d.close();
    })));
    d.addEventListener("close", () => res(me));
  });
}
function inbox() {
  const m = /* @__PURE__ */ new Map();
  let max = 0;
  return { since: () => Math.max(0, max - 30), add(list) {
    let fresh = [];
    for (const x of list || []) if (!m.has(x.id)) {
      m.set(x.id, x);
      fresh.push(x);
      max = Math.max(max, x.id);
    }
    return fresh;
  }, of: (s) => [...m.values()].filter((x) => !s || x.s === s).sort((a, b) => a.id - b.id) };
}
const WHO = { customer: "Customer", rider: "Rider", office: "Office" };
const EV_ICON = [[/call/i, "phone"], [/accepted|correct|finished|received/i, "check"], [/coming|on the way|started/i, "navigation"], [/picked up|photo/i, "package"], [/pickup point|arrived|pin/i, "map-pin"], [/problem|cancel|gave up|not delivered|stopped/i, "triangle-alert"]];
function tidy(l, me) {
  const out = [];
  for (const m of l) {
    if (m.k !== "event") {
      out.push(m);
      continue;
    }
    let b = m.b;
    if (me !== "office") {
      if (/^Rider pressed arrived, but/.test(b)) continue;
      b = b.replace(/ Photo taken [^.]* from the pickup point/, "").replace(/, (an unknown distance|[\d.]+ k?m) from the (pin|pickup point)/, "").replace(/\. Rider was .* from the pin/, "").replace(/\.$/, "");
    }
    const p = out[out.length - 1];
    if (p && p.k === "event" && p.b === b) {
      p.n = (p.n || 1) + 1;
      p.at = m.at;
    } else out.push({ ...m, b });
  }
  return out;
}
function chatView({ me, quick = [], send }) {
  const log = el("div", { class: "log", role: "log", "aria-label": "Messages", tabIndex: 0 }), err = el("p", { class: "msg bad", hidden: true, role: "alert" }), open = /* @__PURE__ */ new Set();
  let sig = "", last = [], seenAt = 0, n0 = 0;
  const box = el("textarea", { rows: 1, maxLength: 500, placeholder: "Message", "aria-label": "Message", enterKeyHint: "send", oninput: () => btn.disabled = !box.value.trim() }), btn = el("button", { class: "primary round", type: "submit", "aria-label": "Send", disabled: true }, ic("send"));
  let busy = false;
  const go = async (t) => {
    t = t.trim();
    if (!t || busy) return;
    busy = btn.disabled = true;
    err.hidden = true;
    try {
      await send(t);
      if (box.value.trim() === t) box.value = "";
    } catch (e) {
      err.textContent = "Not sent. " + e.message;
      err.hidden = false;
      if (!box.value) box.value = t;
    }
    busy = false;
    btn.disabled = !box.value.trim();
  };
  const form = el("form", { class: "say", onsubmit: (e) => {
    e.preventDefault();
    go(box.value);
  } }, box, btn);
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      go(box.value);
    }
  });
  const node = el("div", { class: "chat" }, log, err, quick.length ? el("div", { class: "quick" }, quick.map((q) => el("button", { type: "button", onclick: () => go(q) }, q))) : null, form);
  const event = (m) => el("p", { class: "ev" }, ic((EV_ICON.find((x) => x[0].test(m.b)) || [0, "clock"])[1]), el("span", {}, m.b + (m.n > 1 ? " (" + m.n + " times)" : "")), el("time", {}, clock(m.at)));
  function render() {
    const l = tidy(last, me), out = [];
    let i = 0;
    while (i < l.length) {
      if (l[i].k === "event") {
        let j = i;
        while (j < l.length && l[j].k === "event") j++;
        const run = l.slice(i, j), id = run[0].id, fold = me !== "office" && run.length > 2 && !open.has(id);
        if (fold) out.push(el("button", { class: "more", type: "button", onclick: () => {
          open.add(id);
          render();
        } }, "Show " + (run.length - 1) + " earlier updates"));
        out.push(...(fold ? run.slice(-1) : run).map(event));
        i = j;
        continue;
      }
      const m = l[i], mine = m.w === me, p = l[i - 1], x = l[i + 1], first = !p || p.k === "event" || p.w !== m.w, end = !x || x.k === "event" || x.w !== m.w || new Date(x.at) - new Date(m.at) > 3e5;
      out.push(el("div", { class: "bub " + (mine ? "mine" : "by-" + m.w) + (first ? " first" : "") }, !mine && first && (m.w === "office" || me === "office") && el("span", { class: "by" }, WHO[m.w]), el("span", { class: "tx" }, m.b)));
      if (end) out.push(el("span", { class: "tm" + (mine ? " mine" : "") }, clock(m.at) + (mine && seenAt >= m.id && !l.slice(i + 1).some((y) => y.k === "msg" && y.w === me) ? ", seen" : "")));
      i++;
    }
    log.replaceChildren(...out.length ? out : [el("p", { class: "none hint" }, "No messages yet. Everything you write here is kept with the trip, so problems can be settled fairly.")]);
  }
  return { node, set(list, seenTo) {
    var _a;
    seenAt = seenTo || 0;
    last = list;
    const k = list.length + ":" + (list.length ? list[list.length - 1].id : 0) + ":" + seenAt;
    if (k === sig) return;
    const end = !sig || log.scrollHeight - log.scrollTop - log.clientHeight < 90 || list.length > n0 && ((_a = list[list.length - 1]) == null ? void 0 : _a.w) === me;
    sig = k;
    n0 = list.length;
    render();
    if (end) requestAnimationFrame(() => log.scrollTop = log.scrollHeight);
  } };
}
function chatHead(d, name, sub, onCall) {
  d.querySelector(".dh").prepend(el("div", { class: "face" }, (name || "?").charAt(0).toUpperCase()));
  d.querySelector(".dh h2").replaceWith(el("div", { class: "grow" }, el("b", { class: "cut" }, name), el("span", { class: "hint cut" }, sub)));
  if (onCall) d.querySelector(".dh .round").before(el("button", { class: "round soft", type: "button", "aria-label": "Call " + name, onclick: onCall }, ic("phone")));
  return d;
}
let beepCtx = null;
addEventListener("pointerdown", () => {
  try {
    beepCtx = beepCtx || new (window.AudioContext || webkitAudioContext)();
    beepCtx.resume();
  } catch (e) {
  }
});
function ping(soft) {
  try {
    soft !== true && navigator.vibrate && navigator.vibrate(200);
    if (beepCtx) {
      const o = beepCtx.createOscillator(), g = beepCtx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.15, beepCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(1e-3, beepCtx.currentTime + 0.35);
      o.connect(g).connect(beepCtx.destination);
      o.start();
      o.stop(beepCtx.currentTime + 0.35);
    }
  } catch (e) {
  }
}
function poll(fn, ms) {
  let t, stop = false, busy = null, again = false;
  const run = () => {
    if (stop) return Promise.resolve();
    if (busy) {
      again = true;
      return busy.then(() => busy || null);
    }
    clearTimeout(t);
    busy = (async () => {
      try {
        do {
          again = false;
          await fn();
        } while (again && !stop);
      } finally {
        busy = null;
        if (!stop) t = setTimeout(run, document.hidden ? ms * 5 : ms);
      }
    })();
    return busy;
  };
  const wake = () => {
    if (!document.hidden) run();
  };
  document.addEventListener("visibilitychange", wake);
  run();
  return { now: run, end() {
    stop = true;
    clearTimeout(t);
    document.removeEventListener("visibilitychange", wake);
  } };
}
const ago = (t) => {
  const m = Math.round((Date.now() - new Date(t)) / 6e4);
  return m < 1 ? "just now" : m < 60 ? m + " min ago" : "at " + clock(t);
};
if (!NATIVE && "serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register(appUrl("sw.js")).catch(() => {
});
/* phone notifications when Dropin is closed (web push). The installed Android app has its own */
const alerts = {
  ios: /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1,
  home: () => navigator.standalone === true || !!window.matchMedia && matchMedia("(display-mode: standalone)").matches,
  page: () => ["rider", "office"].find((k) => document.body.classList.contains(k)) || "customer",
  /* on, off, blocked, install (iPhone, not yet opened from the Home Screen) or "" when this browser cannot do it */
  state() {
    if (NATIVE) return "";
    if (!("serviceWorker" in navigator) || !window.PushManager || !window.Notification) return this.ios && !this.home() ? "install" : "";
    return Notification.permission === "denied" ? "blocked" : Notification.permission === "granted" && store.get("alerts", {})[this.page()] ? "on" : "off";
  },
  mark(page, v) {
    store.set("alerts", { ...store.get("alerts", {}), [page]: v });
  },
  async link(token) {
    const key = await rpc("dl_push_key");
    if (!key) throw new Error("Notifications are not ready yet. Try again later.");
    const sw = await navigator.serviceWorker.ready, raw = Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    let s = await sw.pushManager.getSubscription();
    if (s && s.options && s.options.applicationServerKey && String(new Uint8Array(s.options.applicationServerKey)) !== String(raw)) {
      await s.unsubscribe();
      s = null;
    }
    s = s || await sw.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
    const j = s.toJSON();
    await rpc("dl_push_on", { p: { page: this.page(), endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, token } }, store.has(authKey()));
    return j.endpoint;
  },
  async on(token) {
    if (await Notification.requestPermission() !== "granted") throw new Error(Notification.permission === "denied" ? "Your phone is blocking Dropin. Allow notifications in the phone settings, then try again." : "You did not allow notifications.");
    try {
      await this.link(token);
    } catch (e) {
      throw e.name === "AbortError" || e.name === "NotAllowedError" ? new Error("This browser could not turn on notifications. Try Chrome, or Safari on iPhone.") : e;
    }
    this.mark(this.page(), true);
  },
  /* phones change their address now and then, so tell the server again each time the page opens */
  fresh(token) {
    if (this.state() === "on") this.link(token).catch(() => {
    });
  },
  async off(pages) {
    for (const p of pages) this.mark(p, false);
    if (NATIVE || !("serviceWorker" in navigator) || !window.PushManager) return;
    const sw = await navigator.serviceWorker.getRegistration(), s = sw && await sw.pushManager.getSubscription();
    if (!s) return;
    try {
      await rpc("dl_push_off", { endpoint: s.endpoint, pages });
    } catch (e) {
      await s.unsubscribe();
    }
  },
  WHY: { customer: "Know when your driver accepts, arrives, calls or sends a message, even when Dropin is closed.", rider: "Get new requests, messages and calls, even when Dropin is closed.", office: "Know when a driver needs checking, a problem is reported or nobody takes a request." },
  howto() {
    openDialog("Notifications on iPhone", el("div", { class: "db stack" }, el("p", {}, "iPhone allows notifications only when Dropin is on your Home Screen."), el("ol", { class: "steps1" }, el("li", {}, "In Safari, tap ", el("b", {}, "Share"), " ", ic("share")), el("li", {}, "Tap ", el("b", {}, "Add to Home Screen"), " ", ic("square-plus")), el("li", {}, "Open Dropin from the new icon and sign in"), el("li", {}, "Tap ", el("b", {}, "Turn on"), " next to Notifications")), el("p", { class: "hint" }, "If you do not see Add to Home Screen, scroll down in the Share list, or open this page in Safari.")));
  },
  /* one row that says how things are and offers the next step */
  row(token, onlyOff) {
    const box = el("div", { class: "alerts" });
    const draw = () => {
      const st = this.state();
      if (!st || onlyOff && st !== "off" && st !== "install") return box.replaceChildren();
      const b = el("button", { class: st === "on" || st === "blocked" ? "quiet" : "", type: "button", onclick: async () => {
        if (st === "install") return this.howto();
        if (st === "on") return this.manage(draw);
        if (st === "blocked") return popup({ title: "Notifications are blocked", text: this.ios ? "Open iPhone Settings, then Notifications, then Dropin, and turn on Allow Notifications." : "Tap the icon beside the web address, then Permissions, then Notifications, and choose Allow. Then open Dropin again." });
        b.disabled = true;
        try {
          await this.on(token);
          toast("Notifications are on", { kind: "ok" });
        } catch (e) {
          toast(e.message, { kind: "bad", ms: 7e3 });
        }
        draw();
      } }, { on: "Change", off: "Turn on", blocked: "Fix", install: "Show me" }[st]);
      box.replaceChildren(el("div", { class: "pack" }, el("span", { class: "post" }, ic("bell")), el("div", {}, el("b", { class: "cut" }, "Notifications"), el("span", { class: "hint" }, st === "on" ? "On for this phone." : st === "blocked" ? "Blocked in your phone settings." : this.WHY[this.page()])), b));
    };
    draw();
    return box;
  },
  manage(done) {
    const d = openDialog("Notifications", el("div", { class: "db stack" }, el("p", {}, this.WHY[this.page()]), el("button", { type: "button", onclick: async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      try {
        await rpc("dl_push_test", { endpoint: await this.link(), page: this.page() });
        toast("Sent. It should show in a few seconds.", { kind: "ok" });
      } catch (x) {
        toast(x.message, { kind: "bad" });
      }
      setTimeout(() => b.disabled = false, 15e3);
    } }, "Send a test"), el("button", { class: "danger", type: "button", onclick: async () => {
      d.close();
      await this.off([this.page()]).catch(() => {
      });
      toast("Notifications are off on this phone");
      done();
    } }, "Turn off")));
  }
};
addEventListener("hashchange", () => {
  if (!auth.busy && !/access_token/.test(location.hash)) location.reload();
});
const docUrl = (p) => CONFIG.db + "/storage/v1/object/" + p, docHead = async () => ({ apikey: CONFIG.dbKey, Authorization: "Bearer " + await auth.token() }), docSeen = {};
const docGet = (p) => docSeen[p] = docSeen[p] || (async () => {
  const r = await fetch(docUrl("authenticated/driver-docs/" + p), { headers: await docHead() });
  if (!r.ok) throw new Error("The photo did not open.");
  return URL.createObjectURL(await r.blob());
})().catch((e) => {
  delete docSeen[p];
  throw e;
});
function docImg(p, alt, cls) {
  const im = el("img", { alt, class: cls || "" });
  docGet(p).then((u) => {
    im.src = u;
  }, () => {
    im.replaceWith(el("span", { class: "hint" }, "The photo did not open. Check your internet."));
  });
  return im;
}
const dayTime = (t) => new Date(t).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + ", " + clock(t);
const faces = {};
function faceOf(token, proof, name, cls) {
  const box = el("button", { class: "face" + (cls ? " " + cls : ""), type: "button", "aria-label": "Photo of " + (name || "your driver"), disabled: true }, ic("user"));
  if (!(proof == null ? void 0 : proof.face)) return box;
  const k = token + proof.face;
  (faces[k] = faces[k] || rpc("dl_face", { t: token }, false)).then((u) => {
    if (!/^data:image\/jpeg;base64,/.test(u || "")) return;
    box.disabled = false;
    box.replaceChildren(el("img", { src: u, alt: "" }));
    box.onclick = () => openDialog(name || "Your driver", el("div", { class: "db" }, el("img", { class: "full", src: u, alt: "Photo of " + (name || "your driver") })));
  }).catch(() => {
    delete faces[k];
  });
  return box;
}
const checked_ = (p) => (p == null ? void 0 : p.ok) ? el("span", { class: "okd" }, ic("shield-check"), "Checked by the office") : el("span", { class: "hint" }, (p == null ? void 0 : p.face) ? "Vehicle is being checked again" : "No photo yet. Check the plate.");
const ICONS = { "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />', "share": '<path d="M12 2v13" /> <path d="m16 6-4-4-4 4" /> <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />', "square-plus": '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M8 12h8" /> <path d="M12 8v8" />', "map": '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /> <path d="M15 5.764v15" /> <path d="M9 3.236v15" />', "bus": '<path d="M8 6v6" /> <path d="M15 6v6" /> <path d="M2 12h19.6" /> <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /> <circle cx="7" cy="18" r="2" /> <path d="M9 18h5" /> <circle cx="16" cy="18" r="2" />', "sun": '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />', "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />', "mic": '<path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" />', "mic-off": '<path d="M12 19v3" /> <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" /> <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" /> <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" /> <path d="m2 2 20 20" /> <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />', "phone-off": '<path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" /> <path d="M22 2 2 22" /> <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />', "send": '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /> <path d="M20.7 3.3 9.34 14.66" />', "clock": '<circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" />', "camera": '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />', "message-circle": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />', "phone": '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', "check": '<path d="M20 6 9 17l-5-5" />', "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" />', "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />', "package": '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />', "route": '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" /> <circle cx="18" cy="19" r="3" /> <circle cx="6" cy="5" r="3" />', "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />', "list": '<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />', "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />', "volume-x": '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" />', "grip-vertical": '<circle cx="9" cy="12" r="1" /> <circle cx="9" cy="5" r="1" /> <circle cx="9" cy="19" r="1" /> <circle cx="15" cy="12" r="1" /> <circle cx="15" cy="5" r="1" /> <circle cx="15" cy="19" r="1" />', "x": '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />', "arrow-up": '<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />', "corner-up-left": '<path d="M20 20v-7a4 4 0 0 0-4-4H4" /> <path d="M9 14 4 9l5-5" />', "corner-up-right": '<path d="m15 14 5-5-5-5" /> <path d="M4 20v-7a4 4 0 0 1 4-4h12" />', "move-up-left": '<path d="M5 11V5h6" /> <path d="m5 5 14 14" />', "move-up-right": '<path d="M13 5h6v6" /> <path d="M19 5 5 19" />', "undo-2": '<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />', "flag": '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />', "navigation": '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />', "locate-fixed": '<line x1="2" x2="5" y1="12" y2="12" /> <line x1="19" x2="22" y1="12" y2="12" /> <line x1="12" x2="12" y1="2" y2="5" /> <line x1="12" x2="12" y1="19" y2="22" /> <circle cx="12" cy="12" r="7" /> <circle cx="12" cy="12" r="3" />', "wifi-off": '<path d="M12 20h.01" /> <path d="M8.5 16.429a5 5 0 0 1 7 0" /> <path d="M5 12.859a10 10 0 0 1 5.17-2.69" /> <path d="M19 12.859a10 10 0 0 0-2.007-1.523" /> <path d="M2 8.82a15 15 0 0 1 4.177-2.643" /> <path d="M22 8.82a15 15 0 0 0-11.288-3.764" /> <path d="m2 2 20 20" />', "circle-check": '<circle cx="12" cy="12" r="10" /> <path d="m16 9-5.5 5.5L8 12" />', "plus": '<path d="M5 12h14" /> <path d="M12 5v14" />', "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />', "rotate-cw": '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" />', "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />', "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />', "chevron-right": '<path d="m9 18 6-6-6-6" />', "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />', "search": '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />', "arrow-left": '<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />' };
function ic(n) {
  const s = el("span", { class: "ic", "aria-hidden": "true" });
  s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + "</svg>";
  if (n === "check") s.classList.add("tick"), s.querySelector("path").setAttribute("pathLength", "1");
  return s;
}
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
let toastBox = null;
function toast(text, { kind = "", icon, ms = 4200, act, sub } = {}) {
  document.querySelectorAll(".toast").forEach((x) => x.remove());
  if (!toastBox) {
    toastBox = el("div", { class: "toasts", popover: "manual", role: "status", "aria-live": "polite" });
    document.body.append(toastBox);
  }
  try {
    if (toastBox.matches(":popover-open")) toastBox.hidePopover();
    toastBox.showPopover();
  } catch (e) {
  }
  for (const x of [...toastBox.children]) if (x.dataset.t === text) x.remove();
  while (toastBox.children.length > 2) toastBox.firstChild.remove();
  const t = el("div", { class: "toast " + kind }, ic(icon || (kind === "bad" ? "triangle-alert" : kind === "ok" ? "circle-check" : "flag")), el("span", { class: "grow" }, text, sub && el("small", {}, sub)));
  t.dataset.t = text;
  const go = () => {
    if (!t.isConnected) return;
    t.classList.add("out");
    setTimeout(() => t.remove(), 220);
  };
  if (act) t.append(el("button", { type: "button", onclick: () => {
    go();
    act.on();
  } }, act.label));
  toastBox.append(t);
  setTimeout(go, act ? ms + 3e3 : ms);
  return go;
}
const phoneVoice = NATIVE ? NATIVE.voice : (() => {
  const sy = window.speechSynthesis, subs = /* @__PURE__ */ new Set();
  let ok = false, tapped = false, cur = null, next = null, late = null, dog = 0;
  const set = (v) => {
    if (ok !== v) {
      ok = v;
      subs.forEach((f) => f());
    }
  }, pick = () => {
    const l = sy.getVoices().filter((v) => /^en/i.test(v.lang)), f = (r) => l.find((v) => r.test(v.lang) && v.localService) || l.find((v) => r.test(v.lang));
    return f(/GB/i) || f(/US/i) || l[0] || null;
  };
  const hold_ = (t) => {
    next = { t, at: Date.now() };
  }, take_ = () => {
    const n = next;
    next = null;
    return n && Date.now() - n.at < 15e3 ? n.t : "";
  };
  function start(t, again) {
    clearTimeout(dog);
    const u = new SpeechSynthesisUtterance(t || "."), me = cur = { u, at: Date.now(), on: false };
    u.lang = "en-GB";
    const v = pick();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    }
    if (!t) u.volume = 0;
    const end = () => {
      if (cur !== me) return;
      clearTimeout(dog);
      cur = null;
      const n = take_();
      if (n) start(n);
    };
    u.onstart = () => {
      if (cur !== me) return;
      me.on = true;
      set(true);
      clearTimeout(dog);
      dog = setTimeout(() => {
        sy.cancel();
        end();
      }, 4e3 + t.length * 130);
    };
    u.onend = end;
    u.onerror = () => {
      if (cur !== me) return;
      if (me.on) return end();
      clearTimeout(dog);
      cur = null;
      if (t) hold_(t);
      set(false);
    };
    try {
      sy.resume();
      sy.speak(u);
    } catch (e) {
      cur = null;
      return;
    }
    dog = setTimeout(() => {
      if (cur !== me || me.on) return;
      sy.cancel();
      cur = null;
      if (t && !again) {
        later(t, true);
      } else {
        if (t) hold_(t);
        set(false);
        subs.forEach((f) => f());
      }
    }, 2200);
  }
  function later(t, again) {
    clearTimeout(late && late.id);
    late = { t, id: setTimeout(() => {
      late = null;
      start(t, again);
    }, 160) };
  }
  function say(t, now) {
    if (!sy || !t) return;
    if (!tapped) return hold_(t);
    if (late) return now ? later(t) : hold_(t);
    if (!cur) return start(t);
    if (!now) return hold_(t);
    next = null;
    cur = null;
    clearTimeout(dog);
    sy.cancel();
    later(t);
  }
  function tap() {
    if (!sy || ok || cur && Date.now() - cur.at < 1500) return;
    tapped = true;
    if (cur) {
      cur = null;
      sy.cancel();
    }
    start(take_());
  }
  if (sy) {
    for (const e of ["touchend", "pointerup", "click", "keydown"]) addEventListener(e, tap, { capture: true, passive: true });
    sy.getVoices();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        try {
          sy.resume();
        } catch (e) {
        }
      }
    });
  }
  return { say, tap, subs, ready: () => !sy || ok, stop() {
    next = null;
    cur = null;
    clearTimeout(dog);
    if (late) clearTimeout(late.id);
    late = null;
    sy && sy.cancel();
  } };
})();
/* recorded directions in a natural voice (voice.json). The phone's own voice is only the backup */
const voice = (() => {
  const AC = window.AudioContext || window.webkitAudioContext, KM = [50, 100, 150, 200, 300, 400, 500, 600, 700, 800, 900, 1e3, 1500, 2e3, 3e3, 4e3, 5e3, 7e3, 1e4], subs = /* @__PURE__ */ new Set();
  let ctx = null, clips = null, loading = null, playing = [], until = 0, next = null, timer = 0;
  const tell = () => subs.forEach((f) => f());
  const PLAIN = { "go pickup": "Head to the pickup", "go dropoff": "Head to the drop-off", "go trip": "Trip started", "go stop": "Head to the next stop" };
  phoneVoice.subs.add(tell);
  function load() {
    if (!ctx || loading) return loading;
    loading = fetch(appUrl("voice.json?v=42")).then((r) => {
      if (!r.ok) throw 0;
      return r.json();
    }).then(async (j) => {
      const m = {};
      for (const k of Object.keys(j)) {
        const b = atob(j[k]), u = new Uint8Array(b.length);
        for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
        m[k] = await new Promise((ok, no) => ctx.decodeAudioData(u.buffer, ok, no));
      }
      clips = m;
      tell();
    }).catch(() => {
      setTimeout(() => loading = null, 15e3);
    });
    return loading;
  }
  /* which recordings make up this sentence */
  function parts(t) {
    let s = t.toLowerCase().trim();
    if (clips["x" + s]) return ["x" + s];
    const out = [], d = /^in ([\d.]+) (metres|kilometres?), /.exec(s);
    if (d) {
      const m = +d[1] * (d[2] === "metres" ? 1 : 1e3);
      out.push("d" + KM.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a));
      s = s.slice(d[0].length);
    }
    s = s.replace(/ (onto|on) .*$/, "");
    return clips["m" + s] ? [...out, "m" + s] : null;
  }
  const hush = () => {
    playing.forEach((n) => {
      try {
        n.stop();
      } catch (e) {
      }
    });
    playing = [];
    until = 0;
  };
  const up = () => ctx && ctx.state === "running";
  function play(l) {
    let at = ctx.currentTime + 0.03;
    for (const k of l) {
      const n = ctx.createBufferSource();
      n.buffer = clips[k];
      n.connect(ctx.destination);
      n.start(at);
      at += clips[k].duration - (k[0] === "d" ? 0.03 : 0);
      playing.push(n);
    }
    until = at;
    clearTimeout(timer);
    timer = setTimeout(() => {
      playing = [];
      const n = next;
      next = null;
      if (n && Date.now() - n.at < 8e3) say(n.t);
    }, (at - ctx.currentTime) * 1e3 + 120);
  }
  function say(t, now) {
    if (!t) return;
    const l = up() && clips && !document.hidden && parts(t);
    if (!l) return phoneVoice.say(PLAIN[t] || t, now);
    if (until > ctx.currentTime) {
      if (!now) return void (next = { t, at: Date.now() });
      hush();
    }
    next = null;
    phoneVoice.stop();
    play(l);
  }
  function tap() {
    phoneVoice.tap();
    if (!AC || !document.body.classList.contains("rider")) return;
    if (!ctx) {
      try {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
        ctx = new AC();
        ctx.onstatechange = tell;
      } catch (e) {
        return;
      }
    }
    if (ctx.state !== "running") ctx.resume().then(tell, () => {
    });
    load();
  }
  for (const e of ["touchend", "pointerup", "click", "keydown"]) addEventListener(e, () => (!up() || !clips) && tap(), { capture: true, passive: true });
  return { say, tap, subs, ready: () => !!(up() && clips) || phoneVoice.ready(), stop() {
    next = null;
    if (ctx) hush();
    phoneVoice.stop();
  } };
})();
const popQ = [];
let popNow = null;
function popup(o) {
  popQ.push(o);
  nextPop();
}
function nextPop() {
  if (popNow || !popQ.length) return;
  const o = popQ.shift();
  const d = el("dialog", { class: "pop " + (o.kind === "bad" || o.kind === "warn" ? "bad" : ""), "aria-label": o.title });
  smooth(d);
  d.append(el("div", { class: "in" }, el("h2", {}, o.title), o.text && el("p", {}, o.text), o.body, el("div", { class: "acts" }, (o.actions || [{ label: "OK", primary: true }]).map((a) => el(a.href ? "a" : "button", { class: (a.primary ? "primary " : a.quiet ? "quiet " : "") + "btn", type: a.href ? null : "button", href: a.href, target: a.href && /^https/.test(a.href) ? "_blank" : null, rel: a.href ? "noopener" : null, onclick: () => {
    d.close();
    a.on && a.on();
  } }, a.icon && ic(a.icon), a.label)))));
  d.addEventListener("close", () => {
    d.remove();
    popNow = null;
    o.gone && o.gone();
    setTimeout(nextPop, 120);
  });
  d.addEventListener("click", (e) => {
    if (e.target === d && !o.must) d.close();
  });
  d.tabIndex = -1;
  document.body.append(d);
  d.showModal();
  d.focus();
  popNow = d;
  if (o.buzz && NATIVE) NATIVE.notify(o.title, o.text || "");
  if (o.ms) setTimeout(() => d.isConnected && d.close(), o.ms);
  if (o.buzz) ping();
}
function dropPop() {
  popQ.length = 0;
  if (popNow) popNow.close();
}
function smooth(d) {
  const real = HTMLDialogElement.prototype.close;
  d.close = () => {
    if (d._c) return;
    d._c = 1;
    d.classList.add("closing");
    setTimeout(() => real.call(d), calm() ? 0 : 160);
  };
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    d.close();
  });
}
function shell(snap = 0.55) {
  const host = el("div", { class: "map" }), mapbox = el("div", { class: "mapbox" }, host), over = el("div", { class: "over" }), panel = el("div", { class: "panel" }), grab = el("button", { class: "grab", type: "button", "aria-label": "Make the panel bigger or smaller" }), sheet = el("section", { class: "sheet" }, grab, panel), root = el("div", { class: "shell" }, mapbox, over, sheet);
  let s = snap;
  const wide = () => innerWidth >= 860, set = (v) => {
    s = v;
    root.style.setProperty("--s", v);
  };
  set(snap);
  const SN = [0.3, 0.55, 0.9];
  let y0 = null, s0, moved = false;
  grab.onpointerdown = (e) => {
    y0 = e.clientY;
    s0 = s;
    moved = false;
    grab.setPointerCapture(e.pointerId);
    sheet.classList.add("drag");
  };
  grab.onpointermove = (e) => {
    if (y0 == null) return;
    const d = (y0 - e.clientY) / innerHeight;
    if (Math.abs(d) > 0.012) moved = true;
    if (moved) set(Math.min(0.93, Math.max(0.18, s0 + d)));
  };
  grab.onpointerup = grab.onpointercancel = () => {
    if (y0 == null) return;
    y0 = null;
    sheet.classList.remove("drag");
    if (moved) {
      const up = s > s0;
      set(SN.filter((v) => up ? v >= s - 0.08 : v <= s + 0.08).sort((a, b) => Math.abs(a - s) - Math.abs(b - s))[0] || s);
    }
  };
  grab.onclick = () => {
    if (!moved) set(s >= 0.8 ? 0.3 : s >= 0.5 ? 0.9 : 0.55);
    moved = false;
  };
  return { root, host, over, panel, set, pad: () => wide() ? { l: 470, t: 40, r: 40, b: 40 } : { l: 36, r: 36, t: 96, b: root.classList.contains("peek") ? 250 : Math.round(Math.min(s, 0.62) * innerHeight) + 30 } };
}
const money = (n) => "GH₵" + (Math.round(n * 100) % 100 ? (+n).toFixed(2) : Math.round(n).toLocaleString("en-GB"));
let RULES = store.get("rules", null) || { fee: 10, areas: [{ name: "Winneba", lat: 5.355, lng: -0.628, km: 6 }, { name: "Swedru", lat: 5.534, lng: -0.7, km: 6 }] };
rpc("dl_rules").then((r) => {
  if (r && r.areas) {
    RULES = r;
    store.set("rules", r);
  }
}).catch(() => {
});
const areaOf = (p) => p && okLL(p.lat, p.lng) && RULES.areas.find((a) => metres(a, p) <= a.km * 1e3) || null;
const areaNames = () => RULES.areas.map((a) => a.name).join(", ").replace(/, ([^,]*)$/, " and $1"), OUT = { toString: () => "We deliver only in " + areaNames() + "." };
const feeFor = (m) => Math.round(Math.round(m / 100) / 10 * RULES.fee * 100) / 100;
let SKEW = 0;
const setClock = (n) => {
  if (n) SKEW = Date.parse(n) - Date.now();
};
const waitText = (t, pay) => {
  var _a, _b, _c;
  const pack2 = pay === "pack";
  const sec = Math.max(0, Math.floor((Date.now() + SKEW - Date.parse(t)) / 1e3)), free = pack2 ? (_a = RULES.pack_free) != null ? _a : 10 : (_b = RULES.wait_free) != null ? _b : 5, rate = (_c = RULES.wait_rate) != null ? _c : 0, m = Math.floor(sec / 60), over = Math.min(60, Math.max(0, m - free));
  return [m + ":" + String(sec % 60).padStart(2, "0"), !pay || !rate ? "" : sec < free * 60 ? "The first " + free + " minutes are free, then " + money(rate) + " a minute" : money(over * rate) + " added so far, " + money(rate) + " a minute"];
};
const paintWait = (n) => {
  const [a, b] = waitText(n.dataset.since, n.dataset.pay);
  n.querySelector(".wt").textContent = a;
  const h = n.querySelector(".hint");
  if (h.textContent !== b) h.textContent = b;
};
const waitBox = (t, pay) => {
  const n = el("div", { class: "waitbox", "data-since": t, "data-pay": pay === true ? "1" : pay || "" }, el("span", { class: "grow" }, el("b", {}, "Waiting time"), el("span", { class: "hint", style: "display:block" })), el("b", { class: "disp num wt", role: "timer" }));
  paintWait(n);
  return n;
};
setInterval(() => document.querySelectorAll("[data-since]").forEach(paintWait), 1e3);
const viaAt = (s) => (s.via || []).findIndex((v) => !v.out);
const atPick = (s) => (s.pay_by === "sender" ? +s.fee || 0 : 0) + (s.kind !== "ride" ? +s.wait_fee || 0 : 0);
const toPay = (s) => (+s.cash || 0) + (s.fee_paid ? 0 : +s.fee || 0);
const isLight = () => document.documentElement.classList.contains("light"), modes = /* @__PURE__ */ new Set();
const modeSaved = () => {
  try {
    return JSON.parse(localStorage.getItem("g2g-mode")) || {};
  } catch (e) {
    return {};
  }
};
const modeNow = () => {
  const s = modeSaved();
  return s.m && !s.until ? s.m : "auto";
};
function nextSwitch() {
  const now = /* @__PURE__ */ new Date(), at = (h, m, d) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, h, m).getTime();
  return [at(6, 0, 0), at(18, 30, 0), at(6, 0, 1)].find((t) => t > now.getTime());
}
function applyMode() {
  const on = wantLight();
  if (on !== isLight()) {
    document.documentElement.classList.toggle("light", on);
    const m = document.querySelector("meta[name=theme-color]");
    if (m) m.content = on ? "#ffffff" : "#222224";
  }
  modes.forEach((f) => f());
}
function setMode(m, until) {
  try {
    m === "auto" ? localStorage.removeItem("g2g-mode") : localStorage.setItem("g2g-mode", JSON.stringify(until ? { m, until } : { m }));
  } catch (e) {
  }
  applyMode();
}
function modeBtn(cls) {
  const b = el("button", { class: "round mode " + (cls || ""), type: "button", onclick: () => setMode(isLight() ? "dark" : "light", nextSwitch()) });
  let was = null;
  const p = () => {
    if (was === isLight()) return;
    was = isLight();
    b.replaceChildren(ic(was ? "moon" : "sun"));
    b.setAttribute("aria-label", was ? "Switch to dark mode" : "Switch to light mode");
  };
  modes.add(p);
  p();
  return b;
}
function modeRow() {
  const s = el("div", { class: "seg three", role: "group", "aria-label": "Screen colours" });
  let was = "";
  const p = () => {
    const k = modeNow();
    if (was === k) return;
    was = k;
    s.replaceChildren(...[["auto", "Auto", "clock"], ["light", "Light", "sun"], ["dark", "Dark", "moon"]].map(([v, t, i]) => el("button", { type: "button", "aria-pressed": String(k === v), onclick: () => setMode(v) }, ic(i), t)));
  };
  modes.add(p);
  p();
  return el("div", { class: "stack", style: "gap:8px" }, s, el("p", { class: "hint" }, "Auto is light from 6:00 am and dark from 6:30 pm."));
}
setInterval(() => {
  if (wantLight() !== isLight()) applyMode();
}, 15e3);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) applyMode();
});
{
  const b = modeBtn();
  b.id = "theme";
  document.body.append(b);
}
const logo = () => {
  const s = el("div", { class: "brand", role: "img", "aria-label": NAME });
  s.innerHTML = '<svg aria-hidden="true" viewBox="0 -38 398.0 168"><path d="M0 100V0H38Q51.1 0 60.4 4.2Q69.7 8.4 75.6 15.6Q81.4 22.8 84.1 31.7Q86.9 40.6 86.9 50Q86.9 58.5 84.2 67.3Q81.6 76.1 75.9 83.5Q70.1 90.9 60.7 95.5Q51.2 100 37.4 100ZM22.6 78.4H39.6Q46.1 78.4 50.6 75.9Q55.1 73.4 58 69.1Q60.8 64.9 62.1 59.9Q63.4 54.9 63.4 50Q63.4 44.9 62.1 39.8Q60.8 34.7 58.1 30.6Q55.4 26.4 51.1 23.9Q46.9 21.4 41.1 21.4H22.6Z" fill="currentColor"/><path d="M94.9 100V27H116.3V33.7Q117.9 30.4 122.1 27.8Q126.4 25.3 130.3 25.3Q138.8 25.3 144.6 31.7L141.7 51.1Q138.4 48.2 135.5 47Q132.5 45.9 128.9 45.9Q124.8 45.9 122 47.6Q119.2 49.3 117.8 52.6Q116.3 56 116.3 60.9V100Z" fill="currentColor"/><path d="M186.4 101.7Q170.7 101.7 161.6 91.5Q152.6 81.4 152.6 63.6Q152.6 51.9 156.7 43.3Q160.9 34.6 168.5 30Q176.1 25.3 186.4 25.3Q196.7 25.3 204.2 30Q211.8 34.6 215.9 43.2Q220 51.8 220 63.6Q220 75.4 216 84Q211.9 92.5 204.4 97.1Q196.9 101.7 186.4 101.7ZM186.4 81Q192.4 81 195.5 76.5Q198.7 71.9 198.7 63.6Q198.7 55.2 195.5 50.6Q192.2 46 186.4 46Q180.6 46 177.3 50.7Q174 55.4 174 63.6Q174 71.7 177.3 76.4Q180.6 81 186.4 81Z" fill="currentColor"/><path d="M228 129V27H249.4V31.9Q254.2 25.3 263.7 25.3Q273.1 25.3 279.9 29.9Q286.7 34.5 290.4 43.1Q294 51.6 294 63.6Q294 74.9 290.1 83.5Q286.3 92.1 279.4 96.9Q272.5 101.7 263.4 101.7Q258.9 101.7 255.3 100.1Q251.8 98.5 249.4 95.4V119.4ZM260 81Q266 81 269.3 76.4Q272.6 71.8 272.6 63.6Q272.6 55 269.4 50.5Q266.1 46 260 46Q256.5 46 254 46.9Q251.6 47.9 249.4 50V76.7Q250.1 78.5 253.1 79.8Q256.1 81 260 81Z" fill="currentColor"/><path d="M302 100V27H323.4V100Z" fill="currentColor"/><g transform="translate(291.0 -34.7) scale(0.435)"><path d="M50 128C50 128 96 82 96 48A46 46 0 0 0 4 48C4 82 50 128 50 128Z" fill="#ffc800"/><circle class="hole" cx="50" cy="48" r="17" fill="#18181a"/></g><path d="M331.4 100V27H352.9V33.7Q356.4 29.5 361.4 27.4Q366.4 25.3 372.9 25.3Q384.4 25.3 391.2 32.5Q398 39.7 398 52.1V100H376.6V62.7Q376.6 53.6 374 49.8Q371.5 46 365.3 46Q358.8 46 355.8 49.9Q352.9 53.9 352.9 62.4V100Z" fill="currentColor"/></svg>';
  return s;
};
const RIDE_STATE = { "Finding a rider": "Finding a driver", "Rider coming to pickup": "Driver is coming", "On the way": "On the trip", "At the drop-off": "Arrived", "Delivered": "Trip finished", "Not delivered": "Trip stopped", "No rider found": "No driver found" };
const stateOf = (state, kind) => kind === "ride" && RIDE_STATE[state] || state, vehName = (v, kind) => v === "car" ? "Car" : kind === "ride" ? "Okada" : "Motorbike";
const note = (t, o = {}) => {
  NATIVE && NATIVE.notify(t, o.sub || "");
  ping();
  toast(t, { icon: o.icon || "flag", ms: o.ms || 6e3, ...o });
};
const plate_ = (p, lg) => p ? el("span", { class: "plate num" + (lg ? " lg" : "") }, p) : null;
const byHow = (h) => h === "momo" ? "by MoMo" : "in cash", howOf = (s, end) => (s.pay_how || {})[end] || "cash", paidOf = (s, end) => (s.paid || {})[end], local0 = (n) => "0" + String(n).replace(/^233/, "");
const howSeg = (v, label, on) => el("div", { class: "seg", role: "group", "aria-label": label }, [["cash", "Cash"], ["momo", "MoMo"]].map(([k, t]) => el("button", { type: "button", "aria-pressed": String(v === k), onclick: () => v !== k && on(k) }, t)));
const momoCard = (m) => el("div", { class: "momo" }, el("span", { class: "hint" }, m.net + ", " + m.name), el("b", { class: "disp num" }, local0(m.no).replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3")));
const photoUrl = (id) => CONFIG.db + "/storage/v1/object/public/delivery-proof/" + id + ".jpg";
const PHOTO = { pickup: "Picked up", delivery: "Delivered" };
function showPhoto(p, name) {
  openDialog(PHOTO[p.k] + (name ? ": " + name : ""), el("div", { class: "db stack" }, el("img", { class: "full", src: p.src || photoUrl(p.id), alt: "Package at " + (p.k === "pickup" ? "pickup" : "delivery") }), el("p", {}, "Taken at " + clock(p.at) + ", " + (p.far != null ? fmtD(p.far) + " from the " + (p.k === "pickup" ? "pickup point" : "customer's pin") : "") + (p.acc ? " (GPS accurate to " + p.acc + " m)" : "") + "."), el("a", { class: "btn", target: "_blank", href: "https://www.google.com/maps/search/?api=1&query=" + p.la + "%2C" + p.lo }, ic("map-pin"), "Open the spot in Google Maps")));
}
const shot = (p, name) => el("button", { class: "shot", type: "button", "aria-label": "See the " + (p.k === "pickup" ? "pickup" : "delivery") + " photo", onclick: () => showPhoto(p, name) }, el("img", { src: p.src || photoUrl(p.id), alt: "", loading: "lazy" }), el("span", {}, (p.k === "pickup" ? "Pickup " : "Delivery ") + clock(p.at)));
const camMark = (p, name) => ({ key: "cam" + p.id, lat: p.la, lng: p.lo, kind: "cam", icon: "camera", title: PHOTO[p.k] + " photo", click: () => showPhoto(p, name) });
function onRoad(L2, p) {
  const kx = 111320 * Math.cos(p.lat * Math.PI / 180), ky = 110574;
  let best = { d: Infinity };
  for (let i = 0; i < L2.path.length - 1; i++) {
    const a = L2.path[i], b = L2.path[i + 1], ax = (a.lng - p.lng) * kx, ay = (a.lat - p.lat) * ky, dx = (b.lng - a.lng) * kx, dy = (b.lat - a.lat) * ky, n = dx * dx + dy * dy, t = n ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / n)) : 0, d = Math.hypot(ax + t * dx, ay + t * dy);
    if (d < best.d) best = { d, i, at: L2.cum[i] + t * (L2.cum[i + 1] - L2.cum[i]) };
  }
  return best;
}
const addUp = (path) => {
  const c = [0];
  path.forEach((p, i) => {
    if (i) c.push(c[i - 1] + metres(path[i - 1], p));
  });
  return c;
};
const turn180 = (d) => ((d % 360) + 540) % 360 - 180;
const compass = {
  deg: null,
  on: false,
  bad: false,
  /* how far the phone sits from straight ahead in its holder, learned while driving */
  off: 0,
  sure: 0,
  raw: null,
  subs: /* @__PURE__ */ new Set(),
  /* GPS knows the true direction while moving, so it corrects the compass */
  learn(head) {
    if (this.raw == null) return;
    const d = turn180(head - this.raw - this.off);
    this.off = turn180(this.off + d * (this.sure < 4 ? 0.6 : 0.15));
    this.sure = Math.abs(d) < 30 ? Math.min(20, this.sure + 1) : Math.max(0, this.sure - 2);
  },
  /* must first run from a tap: iPhone asks the person for permission */
  async start() {
    if (this.on) return true;
    const D = window.DeviceOrientationEvent;
    if (!D) return false;
    try {
      if (D.requestPermission && await D.requestPermission() !== "granted" && "webkitCompassHeading" in D.prototype) return false;
    } catch (e) {
      return false;
    }
    if (this.on) return true;
    this.on = true;
    let last = 0;
    const got = (e) => {
      var _a;
      let h = null;
      if (typeof e.webkitCompassHeading === "number" && e.webkitCompassHeading >= 0) {
        h = e.webkitCompassHeading;
        this.bad = e.webkitCompassAccuracy < 0 || e.webkitCompassAccuracy > 40;
      } else if (typeof e.webkitCompassHeading === "number") this.bad = true;
      else if ((e.absolute || e.type === "deviceorientationabsolute") && e.alpha != null) {
        /* works with the phone flat in the hand and standing up in a holder */
        const k = Math.PI / 180, A = e.alpha * k, B = (e.beta || 0) * k, C = (e.gamma || 0) * k;
        const x = -Math.sin(A) * Math.cos(B) - (Math.cos(A) * Math.sin(C) + Math.sin(A) * Math.sin(B) * Math.cos(C));
        const y = Math.cos(A) * Math.cos(B) - (Math.sin(A) * Math.sin(C) - Math.cos(A) * Math.sin(B) * Math.cos(C));
        if (Math.hypot(x, y) > 0.15) h = Math.atan2(x, y) / k;
      }
      if (h == null) return;
      h = (h + (((_a = screen.orientation) == null ? void 0 : _a.angle) || 0) + 720) % 360;
      this.raw = this.raw == null ? h : (this.raw + turn180(h - this.raw) * 0.35 + 360) % 360;
      this.deg = (this.raw + this.off + 360) % 360;
      const t = Date.now();
      if (t - last < 90) return;
      last = t;
      this.subs.forEach((f) => f(this.deg));
    };
    addEventListener("ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation", got);
    return true;
  }
};
let HERE = null;
function meButton(getMap) {
  var _a;
  let watch = null;
  const b = el("button", { class: "round locme", type: "button", "aria-label": "Show where I am" }, ic("locate-fixed"));
  const stop = () => {
    navigator.geolocation.clearWatch(watch);
    watch = null;
  };
  compass.subs.add((d) => {
    const m = getMap();
    if (b.isConnected && m) m.spin("me", d);
  });
  b.show = (center) => {
    if (watch != null || !navigator.geolocation) return;
    let first = center;
    const paint = () => {
      const m = getMap();
      if (!m) return void setTimeout(paint, 400);
      m.me(HERE);
      if (compass.deg != null) m.spin("me", compass.deg);
      if (first) {
        first = false;
        m.focus(HERE, 15);
      }
      b.classList.add("on");
    };
    if (HERE && Date.now() - HERE.t < 3e5) paint();
    watch = navigator.geolocation.watchPosition((p) => {
      if (b.isConnected) b.was = true;
      else if (b.was) return stop();
      HERE = { lat: round6(p.coords.latitude), lng: round6(p.coords.longitude), acc: Math.round(p.coords.accuracy), t: Date.now() };
      paint();
    }, (e) => {
      stop();
      if (e.code === 1 && !b.quiet) toast("Location is blocked. Allow it for this page in your browser settings.", { kind: "bad", icon: "locate-fixed" });
    }, { enableHighAccuracy: true, maximumAge: 5e3 });
  };
  b.onclick = () => {
    var _a2;
    b.quiet = false;
    compass.start();
    if (HERE && watch != null) (_a2 = getMap()) == null ? void 0 : _a2.focus(HERE, 16);
    else b.show(true);
  };
  (_a = navigator.permissions) == null ? void 0 : _a.query({ name: "geolocation" }).then((s) => {
    if (s.state === "granted") {
      b.quiet = true;
      b.show(b.dataset.center === "1");
    }
  }).catch(() => {
  });
  return b;
}
let CALL = null;
const callSeen = /* @__PURE__ */ new Set();
const ICE = () => CONFIG.ice && CONFIG.ice.length ? CONFIG.ice : [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
function callMenu(name, phone, start) {
  popup({ icon: "phone", title: "Call " + name, text: "An in-app call is free and uses your internet.", actions: [{ label: "Call in the app", icon: "phone", primary: true, on: start }, phone && { label: "Normal phone call", href: "tel:+" + phone }, { label: "Close", quiet: true }].filter(Boolean) });
}
function callScreen(name, phone, incoming) {
  const st = el("p", { class: "cst num", "aria-live": "polite" }, incoming ? "is calling you" : "Calling…"), row = el("div", { class: "cbtns" }), alt = el("div"), d = el("dialog", { class: "callbox", tabIndex: -1, "aria-label": "Call with " + name }, el("div", { class: "cface" }, (name || "?").charAt(0).toUpperCase()), el("h2", {}, name), st, alt, row);
  d.addEventListener("cancel", (e) => e.preventDefault());
  const b = (icon, label, cls, on) => el("div", { class: "cb" }, el("button", { class: "round " + cls, type: "button", "aria-label": label, onclick: on }, ic(icon)), el("span", {}, label));
  document.body.append(d);
  d.showModal();
  d.focus();
  return { d, row, b, say: (t) => st.textContent = t, fallback: (t) => {
    st.textContent = t;
    if (phone) alt.replaceChildren(el("a", { class: "btn primary", href: "tel:+" + phone }, ic("phone"), "Normal phone call"));
  } };
}
function makeCall({ api, name, phone, id }) {
  if (CALL) return toast("You are already in a call.", { kind: "bad" });
  const incoming = !!id, ui = callScreen(name, phone, incoming), audio = el("audio", { autoplay: true });
  audio.setAttribute("playsinline", "");
  document.body.append(audio);
  let pc = null, mic = null, t0 = 0, tick = null, loop = null, bell = null, over = false, wait = null;
  const me = CALL = {};
  const quiet = () => {
    clearInterval(bell);
    bell = null;
  };
  const finish = (why, tell) => {
    if (over) return;
    over = true;
    quiet();
    clearInterval(tick);
    clearTimeout(loop);
    clearTimeout(wait);
    mic && mic.getTracks().forEach((t) => t.stop());
    try {
      pc && pc.close();
    } catch (e) {
    }
    audio.remove();
    if (CALL === me) CALL = null;
    if (tell && id) api("end", { call: id }).catch(() => {
    });
    ui.say(why);
    ui.row.replaceChildren();
    setTimeout(() => {
      ui.d.close();
      ui.d.remove();
    }, 1100);
  };
  const stuck = (t) => {
    quiet();
    clearTimeout(loop);
    clearInterval(tick);
    mic && mic.getTracks().forEach((t2) => t2.stop());
    try {
      pc && pc.close();
    } catch (e) {
    }
    if (id) api("end", { call: id }).catch(() => {
    });
    ui.fallback(t);
    ui.row.replaceChildren(ui.b("x", "Close", "", () => {
      over = true;
      audio.remove();
      if (CALL === me) CALL = null;
      ui.d.close();
      ui.d.remove();
    }));
  };
  const live = () => {
    if (t0) return;
    t0 = Date.now();
    quiet();
    clearTimeout(wait);
    const f = () => {
      const s = Math.floor((Date.now() - t0) / 1e3);
      ui.say(Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"));
    };
    f();
    tick = setInterval(f, 1e3);
  };
  async function peer() {
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    pc = new RTCPeerConnection({ iceServers: ICE() });
    mic.getTracks().forEach((t) => pc.addTrack(t, mic));
    pc.ontrack = (e) => {
      audio.srcObject = e.streams[0];
      audio.play().catch(() => {
      });
    };
    pc.onconnectionstatechange = () => {
      const s = pc.connectionState;
      if (over) return;
      if (s === "connected") live();
      else if (s === "failed") stuck(t0 ? "The call dropped." : "The internet connection would not carry the call.");
      else if (s === "disconnected" && t0) ui.say("Weak connection…");
    };
  }
  const ready = () => new Promise((ok) => {
    if (pc.iceGatheringState === "complete") return ok();
    const t = setTimeout(ok, 2500);
    pc.addEventListener("icegatheringstatechange", () => {
      if (pc.iceGatheringState === "complete") {
        clearTimeout(t);
        ok();
      }
    });
  });
  const controls = () => {
    const m = ui.b("mic", "Mute", "soft", (e) => {
      const t = mic.getAudioTracks()[0];
      t.enabled = !t.enabled;
      const b = e.currentTarget;
      b.replaceChildren(ic(t.enabled ? "mic" : "mic-off"));
      b.classList.toggle("on", !t.enabled);
      b.nextSibling.textContent = t.enabled ? "Mute" : "Muted";
    });
    ui.row.replaceChildren(m, ui.b("phone-off", "End", "end", () => finish("Call ended", true)));
  };
  const watch = () => {
    clearTimeout(loop);
    loop = setTimeout(async () => {
      if (over) return;
      try {
        const r = await api("get", { call: id });
        if (over) return;
        if (r.answer && pc && !pc.currentRemoteDescription) {
          quiet();
          ui.say("Connecting…");
          await pc.setRemoteDescription({ type: "answer", sdp: r.answer });
          wait = setTimeout(() => !t0 && stuck("The internet connection would not carry the call."), 18e3);
        }
        if (["ended", "missed", "declined"].includes(r.state)) return finish({ ended: "Call ended", missed: incoming ? "Missed call" : "No answer", declined: "They are busy" }[r.state]);
      } catch (e) {
        if (!e.offline && !t0) return finish("Call ended");
      }
      watch();
    }, t0 ? 3e3 : 1e3);
  };
  const noMic = (e) => /NotAllowed|Permission/i.test(e.name + e.message) ? "Your microphone is blocked. Allow it for this page in your browser settings." : /NotFound/i.test(e.name) ? "No microphone was found." : e.message || "The call could not start.";
  if (!incoming) {
    controls();
    (async () => {
      try {
        await peer();
        await pc.setLocalDescription(await pc.createOffer());
        await ready();
        if (over) return;
        id = (await api("start", { sdp: pc.localDescription.sdp })).id;
        if (over) return api("end", { call: id });
        ui.say("Ringing…");
        bell = setInterval(() => ping(true), 2600);
        wait = setTimeout(() => !t0 && !pc.currentRemoteDescription && finish("No answer", true), 45e3);
        watch();
      } catch (e) {
        stuck(noMic(e));
      }
    })();
  } else {
    const ring = () => {
      ping();
      setTimeout(ping, 280);
    };
    ring();
    bell = setInterval(ring, 2e3);
    watch();
    ui.row.replaceChildren(ui.b("phone-off", "Decline", "end", () => finish("Call declined", true)), ui.b("phone", "Answer", "yes", async () => {
      quiet();
      controls();
      ui.say("Connecting…");
      try {
        const o = (await api("get", { call: id })).offer;
        if (!o) return finish("Call ended");
        await peer();
        await pc.setRemoteDescription({ type: "offer", sdp: o });
        await pc.setLocalDescription(await pc.createAnswer());
        await ready();
        await api("answer", { call: id, sdp: pc.localDescription.sdp });
        wait = setTimeout(() => !t0 && stuck("The internet connection would not carry the call."), 18e3);
      } catch (e) {
        stuck(noMic(e));
      }
    }));
  }
}
function ringing(c, make) {
  if (!c || CALL || callSeen.has(c.id)) return;
  callSeen.add(c.id);
  makeCall({ ...make(c), id: c.id });
}
async function placeName(p) {
  const near = allPlaces().map((x) => ({ n: x[0], big: x[3], st: x[4], d: metres(p, { lat: x[1], lng: x[2] }) })).filter((x) => !x.big && x.st !== "Street" && x.d < 90).sort((a, b) => a.d - b.d)[0];
  if (near) return (near.d > 30 ? "Near " : "") + near.n;
  try {
    const r = await getJSON("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=17&lat=" + p.lat + "&lon=" + p.lng), a = r.address || {}, n = [r.name || a.road, a.neighbourhood || a.suburb || a.village || a.town].filter((x, i, l) => x && l.indexOf(x) === i).join(", ");
    if (n) return n;
  } catch (e) {
  }
  return "Pin in " + ((areaOf(p) || {}).name || "the area");
}
const recents = () => store.get("recent", []).filter(areaOf);
function pickPlace(kind, other) {
  return new Promise((done) => {
    let out = null, timer;
    const A = kind === "from", X = kind === "stop", field = el("input", { placeholder: X ? "Search the stop" : A ? "Search pickup place" : "Search drop-off place", "aria-label": X ? "Extra stop" : A ? "Pickup place" : "Drop-off place", autocomplete: "off", enterKeyHint: "search" }), list = el("div", { class: "found" }), note2 = el("div", { "aria-live": "polite" });
    const settle = async (p, label, why) => {
      const q = await pickOnMap(X ? "Confirm the stop" : A ? "Confirm the pickup spot" : "Confirm the drop-off spot", p, why, X ? "Confirm stop" : A ? "Confirm pickup" : "Confirm drop-off");
      if (!q) return;
      note2.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "One moment…"));
      const n = label && metres(p, q) < 120 ? label : await placeName(q);
      out = { lat: q.lat, lng: q.lng, place: n };
      store.set("recent", [out, ...recents().filter((x) => metres(x, out) > 40)].slice(0, 6));
      d.close();
    };
    const row = (icon, a, b, on) => el("button", { class: "hit", type: "button", onclick: on }, el("span", { class: "hi" }, ic(icon)), el("span", { class: "grow" }, el("b", { class: "cut" }, a), b && el("span", { class: "hint cut" }, b)));
    const base = () => list.replaceChildren(
      row("locate-fixed", "My current location", "Best if you are there now", async (e) => {
        const b = e.currentTarget;
        b.disabled = true;
        note2.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Finding you…"));
        try {
          const p = await locate();
          note2.replaceChildren();
          if (!areaOf(p)) note2.replaceChildren(el("p", { class: "msg" }, "You are outside our area. " + OUT));
          else await settle(p, null, p.acc > 25 ? "Your phone is only sure to within " + p.acc + " m. Move the map so the pin is on the gate." : void 0);
        } catch (x) {
          note2.replaceChildren(el("p", { class: "msg" }, x.message));
        }
        b.disabled = false;
      }),
      row("map-pin", "Choose on the map", "Move the map to the exact spot", () => settle(other || (HERE && areaOf(HERE) ? HERE : GH))),
      ...recents().filter((x) => !other || metres(x, other) > 40).map((x) => row("clock", x.place, (areaOf(x) || {}).name, () => {
        out = x;
        d.close();
      }))
    );
    const from_ = () => !A && other || (HERE && areaOf(HERE) ? HERE : other) || null, far = (x) => {
      const h = HERE && areaOf(HERE) && x.at ? metres(HERE, x.at) : 0;
      return h > 150 ? fmtD(h) + " away" : "";
    };
    const hits = (l) => l.map((x) => row({ Street: "route", "Bus stop or station": "bus" }[x.kind] || "map-pin", x.short || x.name, x.sub ? [x.sub, far(x)].filter(Boolean).join(", ") : x.name === x.short ? "" : x.name.replace(x.short + ", ", ""), async () => {
      field.blur();
      try {
        await settle(await x.point(), x.short || x.name, "Move the map until the pin is on the exact gate or door.");
      } catch (e) {
        note2.replaceChildren(el("p", { class: "msg" }, e.message));
      }
    }));
    const onMap = () => row("map-pin", "Choose on the map", "Move the map to the exact spot", () => settle(from_() || GH));
    let asked = 0;
    const show = async () => {
      const v = field.value.trim(), me = ++asked;
      note2.replaceChildren();
      if (v.length < 2) return base();
      if (/^https?:|\d\.\d|\+[A-Z0-9]{2}/i.test(v)) {
        const r = readLocation(v);
        if (r.point || r.shortCode || /^https?:/i.test(v)) return online();
      }
      if (G()) {
        list.replaceChildren(...hits(suggest(v, from_(), 4)), onMap());
        await new Promise((r) => setTimeout(r, 250));
        if (me !== asked) return;
        try {
          const l = await searchPlace(v);
          if (me === asked) list.replaceChildren(...hits(l), onMap());
        } catch (e) {
        }
        return;
      }
      const put = () => {
        const l = suggest(v, from_());
        list.replaceChildren(...hits(l), ...l.length ? [] : [el("p", { class: "hint none" }, "“" + v + "” is not on the map yet. Try a place close to it, or choose the exact spot on the map.")], ...l.length > 4 ? [] : [onMap()], ...l.length > 2 || v.length < 4 ? [] : [row("search", "Search online", "", online)]);
        return l.length;
      };
      const wait = [];
      if (!lists.winneba || !names.length) wait.push(placesReady());
      if (inAccra(from_())) wait.push(placeList("accra"));
      const n = names.length ? put() : 0;
      if (!names.length) list.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Finding places…"));
      const had = names.length;
      await Promise.all(wait);
      if (me !== asked) return;
      let k = names.length !== had || !n ? put() : n;
      if (k < 3 && v.length > 2 && !inAccra(from_()) && RULES.areas.some((a) => a.name === "Accra")) {
        const h = names.length;
        await placeList("accra");
        if (me === asked && names.length !== h) put();
      }
    };
    const online = async () => {
      const v = field.value.trim();
      if (!v) return;
      note2.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Searching…"));
      try {
        let r = readLocation(v);
        if (r.shortCode) r = { point: olcRecover(r.shortCode, GH) };
        if (r.error) {
          note2.replaceChildren(el("p", { class: "msg" }, r.error.replace("ask the customer for a pin", "choose the spot on the map").replace("Ask the customer for a pin, or point on the map.", "Choose the spot on the map.")));
          return;
        }
        if (r.point) {
          note2.replaceChildren(areaOf(r.point) ? "" : el("p", { class: "msg" }, String(OUT)));
          if (areaOf(r.point)) await settle(r.point);
          return;
        }
        const l = await searchPlace(v);
        note2.replaceChildren(l.length ? "" : el("p", { class: "msg" }, "No match in " + areaNames() + ". Many places are not on the map, so choose the spot on the map instead."));
        list.replaceChildren(...hits(l), row("map-pin", "Choose on the map", "", () => settle(other || (HERE && areaOf(HERE) ? HERE : GH))));
      } catch (e) {
        note2.replaceChildren(el("p", { class: "msg" }, e.message));
      }
    };
    field.oninput = () => {
      clearTimeout(timer);
      timer = setTimeout(show, 70);
    };
    const d = openDialog(X ? "Where do you want to stop?" : A ? "Where from?" : "Where to?", el("form", { class: "db stack", onsubmit: (e) => {
      e.preventDefault();
      clearTimeout(timer);
      list.querySelector(".hit") && !/^https?:|\d\.\d/.test(field.value) && suggest(field.value, from_()).length ? field.blur() : online();
    } }, field, note2, list), "", "tall");
    base();
    placesReady();
    if (inAccra(from_())) placeList("accra");
    d.addEventListener("close", () => done(out));
    setTimeout(() => field.focus(), 200);
  });
}
const SITE_ = "https://atmaxstudios.com/delivery/";
function deleteAccount() {
  popup({ title: "Delete your account?", kind: "warn", text: "Your name, phone and saved places are removed. Past trips, their messages and payments stay on record without your name. This cannot be undone.", actions: [{ label: "Delete my account", on: async () => {
    var _a;
    try {
      const o = (_a = (await rpc("dl_me", {}, true).catch(() => ({}))).me) == null ? void 0 : _a.docs, h = o && await docHead();
      await rpc("dl_delete_me", {}, true);
      if (o) for (const p of [o.face, o.car, o.plate_pic, o.licence]) await fetch(docUrl("driver-docs/" + p), { method: "DELETE", headers: h }).catch(() => {
      });
      await auth.out();
      toast("Your account is deleted", { kind: "ok" });
      setTimeout(() => {
        location.replace(pageUrl());
        location.reload();
      }, 1600);
    } catch (e) {
      popup({ title: "Not deleted", kind: "warn", text: e.message });
    }
  } }, { label: "Keep my account", primary: true }] });
}
async function accountMenu(role, run) {
  let me;
  try {
    me = await signedIn(role);
  } catch (e) {
    return toast(e.message, { kind: "bad", ms: 6e3 });
  }
  if (!me) {
    if (await needAccount(role, "Sign in")) location.reload();
    return;
  }
  const d = openDialog("Your account", el("div", { class: "db stack" }, el("div", { class: "row nowrap" }, el("div", { class: "face" }, (me.name || "?").charAt(0).toUpperCase()), el("div", { class: "grow" }, el("b", { class: "cut" }, me.name || "No name"), el("span", { class: "hint" }, me.phone ? "+" + me.phone : ""))), alerts.row(), modeRow(), role !== "rider" && el("a", { class: "btn", href: appUrl("rider/") }, "Drive with us"), role === "rider" && el("a", { class: "btn", href: appUrl("") }, "Book a ride or send a package"), el("button", { type: "button", onclick: async () => {
    if (run && run.busy()) return toast("End your current trip before you sign out.", { kind: "bad" });
    try {
      run && await run.off();
    } catch (e) {
    }
    await auth.out();
    location.replace(pageUrl());
    location.reload();
  } }, "Sign out"), LEGAL && el("div", { class: "row fill" }, el("a", { class: "btn quiet", href: SITE_ + "privacy/", target: "_blank", rel: "noopener" }, "Privacy"), el("button", { class: "quiet danger", type: "button", onclick: () => {
    d.close();
    deleteAccount();
  } }, "Delete my account"))));
}
