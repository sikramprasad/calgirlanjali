module.exports = [30023, e => {
  "use strict"; var t = e.i(89171), o = e.i(29508); let r = {}, a = 0; async function i(e) {
    try {
      let { name: i = "General Inquiry", city: n = "General", whatsappNumber: s = "919930508064", count: l } = await e.json(), d = `${i}_${s}`; r[d] = (r[d] || 0) + 1, a += 1; let p = l || r[d], c = process.env.EMAIL_USER || "homelander62056@gmail.com", u = process.env.EMAIL_PASS || "pntjwfycbxsblupn", h = process.env.EMAIL_TO || c, g = o.default.createTransport({ host: "smtp.gmail.com", port: 465, secure: !0, auth: { user: c, pass: u }, connectionTimeout: 1e4, greetingTimeout: 5e3, socketTimeout: 15e3 }), f = {
        from: `"CalGirl Anjali Alerts" <${c}>`, to: h, subject: `🔥 CalGirl Anjali: New WhatsApp Click - ${i} (${n})`, html: `
        <div style="font-family: Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #fed7aa; border-radius: 16px; background-color: #ffffff;">
          <div style="text-align: center; padding-bottom: 20px; border-bottom: 2px solid #fff1f2;">
            <h1 style="color: #e11d48; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">CalGirl Anjali</h1>
            <p style="color: #4b5563; font-size: 14px; margin: 6px 0 0 0;">📲 WhatsApp Click Notification</p>
          </div>

          <div style="margin: 20px 0; background-color: #fff1f2; border-left: 4px solid #e11d48; padding: 12px 16px; border-radius: 4px;">
            <p style="margin: 0; color: #9f1239; font-weight: 600; font-size: 14px;">
              A visitor just clicked the WhatsApp chat button on <strong>calgirlanjali</strong>!
            </p>
          </div>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 14px;">
            <tr style="background-color: #f9fafb;">
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb; width: 40%;">Website / Brand:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; color: #111827; font-weight: 600;">CalGirl Anjali (calgirlanjali)</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">Model / Profile Name:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; color: #e11d48; font-weight: bold;">${i}</td>
            </tr>
            <tr style="background-color: #f9fafb;">
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">City / Location:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; color: #111827;">${n || "N/A"}</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">Target WhatsApp Number:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; color: #059669; font-weight: bold;">+${s}</td>
            </tr>
            <tr style="background-color: #f9fafb;">
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">This Model Clicks:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; color: #d97706;">${p} clicks</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">Total Site WhatsApp Clicks:</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; color: #4f46e5;">${a} clicks</td>
            </tr>
            <tr style="background-color: #f9fafb;">
              <td style="padding: 12px; font-weight: bold; color: #374151; border: 1px solid #e5e7eb;">Time (IST):</td>
              <td style="padding: 12px; border: 1px solid #e5e7eb; color: #374151;">${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</td>
            </tr>
          </table>

          <div style="text-align: center; margin-top: 24px;">
            <a href="https://wa.me/${s}" style="display: inline-block; background-color: #25D366; color: #ffffff; padding: 12px 24px; border-radius: 8px; font-weight: bold; text-decoration: none; font-size: 14px;">
              💬 Open WhatsApp Chat
            </a>
          </div>
          
          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center;">
            This automated email was sent by <strong>CalGirl Anjali</strong> system upon a user WhatsApp button click.
          </div>
        </div>
      `}; return await g.sendMail(f), t.NextResponse.json({ success: !0, message: "Click tracked and email sent successfully", count: p, totalCount: a })
    } catch (e) { return console.error("Error in whatsapp-click route:", e), t.NextResponse.json({ success: !1, error: e.message || "Failed to send email" }, { status: 500 }) }
  } e.s(["POST", 0, i])
}, 8651, e => { "use strict"; var t = e.i(47909), o = e.i(74017), r = e.i(96250), a = e.i(59756), i = e.i(61916), n = e.i(74677), s = e.i(69741), l = e.i(16795), d = e.i(87718), p = e.i(95169), c = e.i(47587), u = e.i(66012), h = e.i(70101), g = e.i(26937), f = e.i(10372), b = e.i(93695); e.i(52474); var x = e.i(220); let m = new t.AppRouteRouteModule({ definition: { kind: o.RouteKind.APP_ROUTE, page: "/api/whatsapp-click/route", pathname: "/api/whatsapp-click", filename: "route", bundlePath: "" }, distDir: ".next", relativeProjectDir: "", resolvedPagePath: "[project]/app/api/whatsapp-click/route.ts", nextConfigOutput: "", userland: () => e.r(30023), ...{} }), { workAsyncStorage: v, workUnitAsyncStorage: w, serverHooks: R } = m; async function y(e, t, r) { r.requestMeta && (0, a.setRequestMeta)(e, r.requestMeta), m.isDev && (0, a.addRequestMeta)(e, "devRequestTimingInternalsEnd", process.hrtime.bigint()); let v = "/api/whatsapp-click/route"; v = v.replace(/\/index$/, "") || "/"; let w = await m.prepare(e, t, { srcPage: v, multiZoneDraftMode: !1 }); if (!w) return t.statusCode = 400, t.end("Bad Request"), null == r.waitUntil || r.waitUntil.call(r, Promise.resolve()), null; let { buildId: R, deploymentId: y, params: A, nextConfig: C, parsedUrl: E, isDraftMode: T, prerenderManifest: k, routerServerContext: S, isOnDemandRevalidate: N, revalidateOnlyGenerated: P, resolvedPathname: _, clientReferenceManifest: I, serverActionsManifest: O } = w, M = (0, s.normalizeAppPath)(v), j = !!(k.dynamicRoutes[M] || k.routes[_]), q = async () => ((null == S ? void 0 : S.render404) ? await S.render404(e, t, E, !1) : t.end("This page could not be found"), null); if (j && !T) { let e = !!k.routes[_], t = k.dynamicRoutes[M]; if (t && !1 === t.fallback && !e) { if (C.adapterPath) return await q(); throw new b.NoFallbackError } } let H = null; !j || m.isDev || T || (H = "/index" === (H = _) ? "/" : H); let $ = !0 === m.isDev || !j, U = j && !$; O && I && (0, n.setManifestsSingleton)({ page: v, clientReferenceManifest: I, serverActionsManifest: O }); let D = e.method || "GET", G = (0, i.getTracer)(), L = G.getActiveScopeSpan(), F = !!(null == S ? void 0 : S.isWrappedByNextServer), W = !!(0, a.getRequestMeta)(e, "minimalMode"), K = (0, a.getRequestMeta)(e, "incrementalCache") || await m.getIncrementalCache(e, C, k, W); null == K || K.resetRequestCache(), globalThis.__incrementalCache = K; let B = { params: A, previewProps: k.preview, renderOpts: { experimental: { authInterrupts: !!C.experimental.authInterrupts, useCacheTimeout: C.experimental.useCacheTimeout }, cacheComponents: !!C.cacheComponents, validationLevel: C.experimental.instantInsights.validationLevel, supportsDynamicResponse: $, incrementalCache: K, hmrRefreshHash: (0, a.getRequestMeta)(e, "hmrRefreshHash"), cacheLifeProfiles: C.cacheLife, staticPageGenerationTimeout: C.staticPageGenerationTimeout, waitUntil: r.waitUntil, onClose: e => { t.on("close", e) }, onAfterTaskError: void 0, onInstrumentationRequestError: (t, o, r, a) => m.onRequestError(e, t, r, a, S) }, sharedContext: { buildId: R, deploymentId: y } }, z = new l.NodeNextRequest(e), V = new l.NodeNextResponse(t), X = d.NextRequestAdapter.fromNodeNextRequest(z, (0, d.signalFromNodeResponse)(t)), Z = async ({ previousCacheEntry: o }) => { try { if (!W && N && P && !o) return t.statusCode = 404, t.setHeader("x-nextjs-cache", "REVALIDATED"), t.end("This page could not be found"), null; let a = await m.handle(X, B); e.fetchMetrics = B.renderOpts.fetchMetrics; let i = B.renderOpts.pendingWaitUntil; i && r.waitUntil && (r.waitUntil(i), i = void 0); let n = B.renderOpts.collectedTags; if (!j) return await (0, u.sendResponse)(z, V, a, i), null; { let e = await a.blob(), t = (0, h.toNodeOutgoingHttpHeaders)(a.headers); n && (t[f.NEXT_CACHE_TAGS_HEADER] = n), !t["content-type"] && e.type && (t["content-type"] = e.type); let o = void 0 !== B.renderOpts.collectedRevalidate && !(B.renderOpts.collectedRevalidate >= f.INFINITE_CACHE) && B.renderOpts.collectedRevalidate, r = void 0 === B.renderOpts.collectedExpire || B.renderOpts.collectedExpire >= f.INFINITE_CACHE ? !1 !== o && o > 0 ? C.expireTime : void 0 : B.renderOpts.collectedExpire; return { value: { kind: x.CachedRouteKind.APP_ROUTE, status: a.status, body: Buffer.from(await e.arrayBuffer()), headers: t }, cacheControl: { revalidate: o, expire: r } } } } catch (t) { throw (null == o ? void 0 : o.isStale) && await m.onRequestError(e, t, { routerKind: "App Router", routePath: v, routeType: "route", revalidateReason: (0, c.getRevalidateReason)({ isStaticGeneration: U, isOnDemandRevalidate: N }) }, !1, S), t } }, J = async (a, n) => { try { var s, l; let a = await m.handleResponse({ req: e, nextConfig: C, cacheKey: H, routeKind: o.RouteKind.APP_ROUTE, isFallback: !1, prerenderManifest: k, isRoutePPREnabled: !1, isOnDemandRevalidate: N, revalidateOnlyGenerated: P, responseGenerator: Z, waitUntil: r.waitUntil, isMinimalMode: W }); if (!j) return; if ((null == a || null == (s = a.value) ? void 0 : s.kind) !== x.CachedRouteKind.APP_ROUTE) throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null == a || null == (l = a.value) ? void 0 : l.kind}`), "__NEXT_ERROR_CODE", { value: "E701", enumerable: !1, configurable: !0 }); W || t.setHeader("x-nextjs-cache", N ? "REVALIDATED" : a.isMiss ? "MISS" : a.isStale ? "STALE" : "HIT"), T && t.setHeader("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate"); let i = (0, h.fromNodeOutgoingHttpHeaders)(a.value.headers); W && j || i.delete(f.NEXT_CACHE_TAGS_HEADER), !a.cacheControl || t.getHeader("Cache-Control") || i.get("Cache-Control") || i.set("Cache-Control", (0, g.getCacheControlHeader)(a.cacheControl)), await (0, u.sendResponse)(z, V, new Response(a.value.body, { headers: i, status: a.value.status || 200 })); return } catch (t) { if (t instanceof b.NoFallbackError || await m.onRequestError(e, t, { routerKind: "App Router", routePath: M, routeType: "route", revalidateReason: (0, c.getRevalidateReason)({ isStaticGeneration: U, isOnDemandRevalidate: N }) }, !1, S), j) throw t; await (0, u.sendResponse)(z, V, new Response(null, { status: 500 })); return } finally { (() => { if (!a) return; let e = t.statusCode; a.setAttributes({ "http.status_code": e, "next.rsc": !1 }), e && e >= 500 && (a.setStatus({ code: i.SpanStatusCode.ERROR }), a.setAttribute("error.type", e.toString())); let o = G.getRootSpanAttributes(); if (!o) return; if (o.get("next.span_type") !== p.BaseServerSpan.handleRequest) return console.warn(`Unexpected root span type '${o.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`); let r = o.get("next.route") || M, s = `${D} ${r}`; a.setAttributes({ "next.route": r, "http.route": r, "next.span_name": s }), a.updateName(s), n && n !== a && (n.setAttribute("http.route", r), n.updateName(s)) })() } }; if (F && L) await J(L, void 0); else { let t = G.getActiveScopeSpan(); await G.withPropagatedContext(e.headers, () => G.trace(p.BaseServerSpan.handleRequest, { spanName: `${D} ${v}`, kind: i.SpanKind.SERVER, attributes: { "http.method": D, "http.target": e.url } }, e => J(e, t)), void 0, !F) } } e.s(["handler", 0, y, "patchFetch", 0, function () { return (0, r.patchFetch)({ workAsyncStorage: v, workUnitAsyncStorage: w }) }, "routeModule", 0, m, "serverHooks", 0, R, "workAsyncStorage", 0, v, "workUnitAsyncStorage", 0, w]) }];

//# sourceMappingURL=_0tp09s5._.js.map