module.exports = [
    "[project]/app/product/ProductClient.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
        "use strict";

        __turbopack_context__.s([
            "default",
            () => ProductClient
        ]);
        var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
        var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
        var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
        var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
        var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$product$2f$productsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/product/productsData.ts [app-ssr] (ecmascript)");
        var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$utils$2f$trackWhatsapp$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/utils/trackWhatsapp.ts [app-ssr] (ecmascript)");
        "use client";
        ;
        ;
        ;
        ;
        ;
        ;
        // Number of products to load per batch on scroll (renders all profiles so search crawlers discover all product links)
        const BATCH_SIZE = 40;
        function ProductContent() {
            const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
            const initialCity = searchParams.get("city") || "All";
            const [products] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$product$2f$productsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["initialProductsData"]);
            const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
            const [selectedCity, setSelectedCity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialCity);
            // Number of products currently visible (starts at 40)
            const [visibleCount, setVisibleCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(BATCH_SIZE);
            const observerTargetRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(() => {
                const cityParam = searchParams.get("city");
                if (cityParam) {
                    setSelectedCity(cityParam);
                }
            }, [
                searchParams
            ]);
            // Reset visible count whenever search or city filter changes
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(() => {
                setVisibleCount(BATCH_SIZE);
            }, [
                searchTerm,
                selectedCity
            ]);
            // List of all 30 Pune locations
            const citiesList = [
                "All",
                "Koregaon Park",
                "Kalyani Nagar",
                "Viman Nagar",
                "Hinjewadi",
                "Baner",
                "Wakad",
                "Kothrud",
                "Shivajinagar",
                "Aundh",
                "Magarpatta City",
                "Kharadi",
                "FC Road",
                "Pune Camp",
                "Senapati Bapat Road",
                "Balewadi",
                "Bavdhan",
                "Pimple Saudagar",
                "Pimpri Chinchwad",
                "Swargate",
                "Kondhwa",
                "Fatima Nagar",
                "Yerwada",
                "Pashan",
                "Mundhwa",
                "Lohegaon",
                "Katraj",
                "Model Colony",
                "Prabhat Road",
                "Deccan Gymkhana",
                "Wagholi"
            ];
            const filteredProducts = products.filter((item) => {
                const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase()) || item.city.toLowerCase().includes(searchTerm.toLowerCase()) || item.phone.includes(searchTerm);
                const matchesCity = selectedCity === "All" || item.city.toLowerCase().includes(selectedCity.toLowerCase());
                return matchesSearch && matchesCity;
            });
            const paginatedProducts = filteredProducts.slice(0, visibleCount);
            const hasMore = visibleCount < filteredProducts.length;
            // Infinite scroll observer: Automatically load more when scrolling to bottom
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(() => {
                const target = observerTargetRef.current;
                if (!target || !hasMore) return;
                const observer = new IntersectionObserver((entries) => {
                    if (entries[0].isIntersecting) {
                        setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, filteredProducts.length));
                    }
                }, {
                    threshold: 0.1,
                    rootMargin: "200px"
                });
                observer.observe(target);
                return () => observer.disconnect();
            }, [
                hasMore,
                filteredProducts.length
            ]);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-3 space-y-4",
                children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white p-3.5 sm:p-4 rounded-2xl shadow-xs border border-zinc-200 space-y-3",
                    children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-xl sm:text-2xl font-extrabold text-[#ff2d55] tracking-tight",
                                children: "Listings in Pune"
                            }, void 0, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 116,
                                columnNumber: 13
                            }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs sm:text-sm text-zinc-500 mt-0.5",
                                children: "Showing verified companion profiles in Pune. Click profile to view full details."
                            }, void 0, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-2 relative",
                            children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Search models, city, or profile in Pune...",
                                value: searchTerm,
                                onChange: (e) => setSearchTerm(e.target.value),
                                className: "w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#ff2d55] text-zinc-900 placeholder-zinc-400"
                            }, void 0, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-5 h-5 absolute left-3 top-3 text-zinc-400",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: 2,
                                    d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                }, void 0, false, {
                                    fileName: "[project]/app/product/ProductClient.tsx",
                                    lineNumber: 141,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 135,
                                columnNumber: 13
                            }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: selectedCity,
                                onChange: (e) => setSelectedCity(e.target.value),
                                className: "w-full px-4 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#ff2d55] text-zinc-900 cursor-pointer font-medium",
                                children: citiesList.map((city) =>/*#__PURE__*/(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: city,
                                    children: city === "All" ? "All Locations" : city
                                }, city, false, {
                                    fileName: "[project]/app/product/ProductClient.tsx",
                                    lineNumber: 158,
                                    columnNumber: 17
                                }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-thin",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-bold text-zinc-500 shrink-0",
                            children: "Top search location"
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 168,
                            columnNumber: 11
                        }, this),
                            citiesList.slice(0, 10).map((city) =>/*#__PURE__*/(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: () => setSelectedCity(city),
                                className: `px-3 py-1 text-xs rounded-full border shrink-0 transition-colors ${selectedCity === city ? "bg-[#ff2d55] text-white border-[#ff2d55] font-semibold" : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-rose-400"}`,
                                children: city
                            }, city, false, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/product/ProductClient.tsx",
                    lineNumber: 113,
                    columnNumber: 7
                }, this),
                    filteredProducts.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center py-16 bg-white rounded-2xl border border-zinc-200 p-8 space-y-3",
                        children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-16 h-16 bg-zinc-100 text-zinc-400 rounded-full flex items-center justify-center mx-auto text-2xl",
                            children: "🔍"
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 187,
                            columnNumber: 11
                        }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold text-zinc-800",
                            children: [
                                'No listings found for "',
                                selectedCity,
                                '"'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 190,
                            columnNumber: 11
                        }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-zinc-500",
                            children: "Try selecting another area in Pune or reset search filter."
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 193,
                            columnNumber: 11
                        }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: () => {
                                setSelectedCity("All");
                                setSearchTerm("");
                            },
                            className: "mt-2 px-4 py-2 bg-[#ff2d55] hover:bg-[#e02447] text-white font-semibold text-xs rounded-xl transition-colors",
                            children: "View All Locations"
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 196,
                            columnNumber: 11
                        }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8",
                            children: paginatedProducts.map((product, index) => {
                                const cleanPhone = product.phone.replace(/[^+\d]/g, "");
                                const numericId = typeof product.id === "number" ? product.id : index + 1;
                                const fallbackImg = `/images/image${(numericId - 1) % 16 + 1}.avif`;
                                const modelImg = product.image || fallbackImg;
                                const isVip = numericId % 2 === 0;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "group bg-white rounded-3xl border border-zinc-100 shadow-sm hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-500 flex flex-col overflow-hidden cursor-pointer hover:-translate-y-1 relative",
                                    children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-b from-transparent to-rose-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    }, void 0, false, {
                                        fileName: "[project]/app/product/ProductClient.tsx",
                                        lineNumber: 222,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/product/${product.id}`,
                                        className: "block relative w-full aspect-[4/4] sm:aspect-[4/5] overflow-hidden bg-zinc-100 cursor-pointer z-10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: modelImg,
                                            alt: `${product.name} - Cal Girl Pune & Escort in ${product.city}`,
                                            className: "w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out",
                                            onError: (e) => {
                                                e.currentTarget.src = fallbackImg;
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 226,
                                            columnNumber: 21
                                        }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10 pointer-events-none group-hover:from-black/70 transition-colors duration-500"
                                        }, void 0, false, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 236,
                                            columnNumber: 21
                                        }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md border border-blue-400/40 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded-full shadow-lg z-10 flex items-center gap-1.5",
                                            children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                                            }, void 0, false, {
                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                lineNumber: 240,
                                                columnNumber: 23
                                            }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: product.status || "Available Now"
                                            }, void 0, false, {
                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                lineNumber: 241,
                                                columnNumber: 23
                                            }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 239,
                                            columnNumber: 21
                                        }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-3 right-3 bg-gradient-to-r from-[#ff2d55] to-pink-600 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg shadow-rose-500/30 z-10 border border-white/20",
                                            children: isVip ? "VIP" : "Premium"
                                        }, void 0, false, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 245,
                                            columnNumber: 21
                                        }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/product/ProductClient.tsx",
                                        lineNumber: 225,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-4 sm:p-5 flex-1 flex flex-col justify-between relative z-10 bg-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between mb-1",
                                                children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/product/${product.id}`,
                                                    className: "group-hover:text-[#ff2d55] transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-xl font-extrabold text-zinc-900 leading-tight",
                                                        children: product.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/product/ProductClient.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/product/ProductClient.tsx",
                                                    lineNumber: 256,
                                                    columnNumber: 25
                                                }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm font-black text-blue-600 mt-0.5",
                                                    children: [
                                                        product.age,
                                                        " yrs"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/product/ProductClient.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 25
                                                }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                lineNumber: 255,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 254,
                                            columnNumber: 21
                                        }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pt-4 border-t border-zinc-100 flex items-center justify-between mt-auto",
                                            children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/product/${product.id}`,
                                                className: "text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group/btn",
                                                children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "View Profile"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/product/ProductClient.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 25
                                                }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-4 h-4 group-hover/btn:translate-x-1 transition-transform",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2.5,
                                                        d: "M9 5l7 7-7 7"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/product/ProductClient.tsx",
                                                        lineNumber: 277,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/product/ProductClient.tsx",
                                                    lineNumber: 276,
                                                    columnNumber: 25
                                                }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                lineNumber: 271,
                                                columnNumber: 23
                                            }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: `tel:${cleanPhone}`,
                                                    className: "w-10 h-10 rounded-full bg-[#ff2d55] hover:bg-rose-600 text-white flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-all",
                                                    title: "Call Now",
                                                    "aria-label": "Call Now",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-5 h-5 fill-current",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/product/ProductClient.tsx",
                                                            lineNumber: 293,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/product/ProductClient.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/product/ProductClient.tsx",
                                                    lineNumber: 283,
                                                    columnNumber: 25
                                                }, this),
                                                    product.hasWhatsapp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$utils$2f$trackWhatsapp$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createWhatsAppLink"])(product.name, product.city, product.whatsappNumber),
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        onClick: () => (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$utils$2f$trackWhatsapp$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])({
                                                            name: product.name,
                                                            city: product.city,
                                                            whatsappNumber: product.whatsappNumber
                                                        }),
                                                        className: "w-10 h-10 rounded-full bg-[#25D366] hover:bg-emerald-600 text-white flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition-all",
                                                        title: "Chat on WhatsApp",
                                                        "aria-label": "Chat on WhatsApp",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            className: "w-5 h-5 fill-current",
                                                            viewBox: "0 0 24 24",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                                lineNumber: 322,
                                                                columnNumber: 31
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/product/ProductClient.tsx",
                                                            lineNumber: 318,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/product/ProductClient.tsx",
                                                        lineNumber: 299,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/product/ProductClient.tsx",
                                                lineNumber: 281,
                                                columnNumber: 23
                                            }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/product/ProductClient.tsx",
                                            lineNumber: 270,
                                            columnNumber: 21
                                        }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/product/ProductClient.tsx",
                                        lineNumber: 251,
                                        columnNumber: 19
                                    }, this)
                                    ]
                                }, product.id, true, {
                                    fileName: "[project]/app/product/ProductClient.tsx",
                                    lineNumber: 217,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 208,
                            columnNumber: 11
                        }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pt-6 mt-6 border-t border-zinc-200 flex flex-col items-center justify-center gap-4 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs sm:text-sm text-zinc-600 font-medium",
                                children: [
                                    "Showing ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-zinc-900",
                                        children: Math.min(visibleCount, filteredProducts.length)
                                    }, void 0, false, {
                                        fileName: "[project]/app/product/ProductClient.tsx",
                                        lineNumber: 337,
                                        columnNumber: 23
                                    }, this),
                                    " of ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-bold text-zinc-900",
                                        children: filteredProducts.length
                                    }, void 0, false, {
                                        fileName: "[project]/app/product/ProductClient.tsx",
                                        lineNumber: 337,
                                        columnNumber: 125
                                    }, this),
                                    " listings"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/product/ProductClient.tsx",
                                lineNumber: 336,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/product/ProductClient.tsx",
                            lineNumber: 335,
                            columnNumber: 11
                        }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/product/ProductClient.tsx",
                lineNumber: 110,
                columnNumber: 5
            }, this);
        }
        function ProductClient() {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen flex flex-col bg-zinc-50 font-sans text-zinc-900",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex items-center justify-center py-20 text-zinc-500",
                        children: "Loading listings..."
                    }, void 0, false, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 350,
                        columnNumber: 9
                    }, this),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductContent, {}, void 0, false, {
                        fileName: "[project]/app/product/ProductClient.tsx",
                        lineNumber: 354,
                        columnNumber: 9
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/product/ProductClient.tsx",
                    lineNumber: 349,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/product/ProductClient.tsx",
                lineNumber: 348,
                columnNumber: 5
            }, this);
        }
    }),
    "[project]/app/product/productsData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
        "use strict";

        __turbopack_context__.s([
            "initialProductsData",
            () => initialProductsData
        ]);
        const initialProductsData = [
            // 1. Koregaon Park
            {
                id: "ananya-sharma-pune-koregaon-park",
                name: "Ananya Sharma",
                city: "Pune / Koregaon Park",
                title: "Hey I am Ananya provide all service Real meet and video call in Koregaon Park 💋✨",
                description: "I am high class independent companion with attractive figure in Koregaon Park. Sexy curvy figure will get u mad. Very neat and clean. Available 24/7 for luxury hotel and home visits with complete privacy guaranteed.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image1.avif",
                aboutMe: "GUARANTEE FULL SATISFACTION & IN CASE OF ANY UNHAPPY EXPERIENCE, WE WOULD REFUND YOUR FEES, WITHOUT ANY QUESTIONS ASKED 👉 WILL PROVIDE YOU WITH SEXY MODELS WHO WILL DANCE & DRINK WITH YOU AND ALSO PROVIDE YOU RELAXING COMPANIONSHIP. 👉YOU MAY TAKE THEM OUT FOR A PARTY OR PRIVATE DINNER. 👉THESE GIRLS ARE INTERESTED IN MAKING YOUR TIME IN PUNE SPECIAL.\n\nBookings Open Now! Excellent High profile Independent Female Model VIP High Class And Top Class Service with us in Koregaon Park Pune.",
                metaTitle: "Ananya Sharma – Call Girl in Koregaon Park Pune | 24/7 VIP Escort",
                metaDescription: "Book Ananya Sharma (23), verified VIP call girl & independent escort in Koregaon Park Pune. Available 24/7 for luxury hotel visits & real meets. Call: +91 9930508064.",
                postalCode: "411001",
                latitude: 18.5362,
                longitude: 73.8940,
                geoRegion: "IN-MH",
                geoPlacename: "Koregaon Park, Pune, Maharashtra, India",
                geoPosition: "18.5362;73.8940"
            },
            // 2. Kalyani Nagar
            {
                id: "pooja-hegde-pune-kalyani-nagar",
                name: "Pooja Hegde",
                city: "Pune / Kalyani Nagar",
                title: "VIP Companion & Model Service in Kalyani Nagar Pune 👑",
                description: "Charming and friendly VIP companion in Kalyani Nagar. Professional service for corporate events, dinner dates, and luxury hotel stays. Real meet available.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image2.avif",
                aboutMe: "High profile Independent Female Model VIP High Class Service in Kalyani Nagar Pune. Professional service provider with discrete companionship and entertainment guaranteed.",
                metaTitle: "Pooja Hegde – VIP Escorts in Kalyani Nagar Pune | Top Call Girl",
                metaDescription: "Pooja Hegde (24) offers VIP companion & escort services in Kalyani Nagar Pune. Available for 5-star hotel visits, dinner dates & real meets. Call: +91 9930508064.",
                postalCode: "411006",
                latitude: 18.5463,
                longitude: 73.9033,
                geoRegion: "IN-MH",
                geoPlacename: "Kalyani Nagar, Pune, Maharashtra, India",
                geoPosition: "18.5463;73.9033"
            },
            // 3. Viman Nagar
            {
                id: "priya-kulkarni-pune-viman-nagar",
                name: "Priya Kulkarni",
                city: "Pune / Viman Nagar",
                title: "Premium College Escort Service in Viman Nagar 🔥",
                description: "Sophisticated and educated companion available in Viman Nagar near Phoenix Marketcity. 100% genuine photos, sweet nature and fully confidential service guaranteed.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image3.avif",
                aboutMe: "100% genuine photos, sweet nature and fully confidential service guaranteed for luxury hotel outcalls and residential visits in Viman Nagar Pune.",
                metaTitle: "Priya Kulkarni – Call Girls in Viman Nagar Pune | College Escort",
                metaDescription: "Priya Kulkarni (22) is a verified college call girl in Viman Nagar Pune near Phoenix Marketcity. 100% genuine photos & 24/7 hotel outcalls. Call: +91 9930508064.",
                postalCode: "411014",
                latitude: 18.5679,
                longitude: 73.9143,
                geoRegion: "IN-MH",
                geoPlacename: "Viman Nagar, Pune, Maharashtra, India",
                geoPosition: "18.5679;73.9143"
            },
            // 4. Hinjewadi
            {
                id: "sneha-joshi-pune-hinjewadi",
                name: "Sneha Joshi",
                city: "Pune / Hinjewadi",
                title: "Independent IT Park Escort in Hinjewadi Phase 1 & 2 🌸",
                description: "Located near Hinjewadi Infotech Park. Sweet, friendly demeanor, instant booking for outcall and incall services with top hospitality for IT executives and travelers.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.7,
                status: "Available Now",
                image: "/images/image4.avif",
                aboutMe: "Sweet, friendly demeanor, instant booking for outcall and incall services with top hospitality in Hinjewadi Pune.",
                metaTitle: "Sneha Joshi – Escort Service in Hinjewadi IT Park Pune | 24/7",
                metaDescription: "Sneha Joshi (24) is an independent call girl near Hinjewadi Infotech Park Phase 1 & 2 Pune. Instant incall & outcall for IT executives. Call: +91 9930508064.",
                postalCode: "411057",
                latitude: 18.5913,
                longitude: 73.7389,
                geoRegion: "IN-MH",
                geoPlacename: "Hinjewadi, Pune, Maharashtra, India",
                geoPosition: "18.5913;73.7389"
            },
            // 5. Baner
            {
                id: "priya-sen-pune-baner",
                name: "Priya Sen",
                city: "Pune / Baner",
                title: "Celebrity & Model Escort Service in Baner High Street 💃",
                description: "High class model companion in Baner. Perfect for business travelers seeking premium companion experience with full privacy on Baner Road.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 21,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image5.avif",
                aboutMe: "High class model companion in Baner Pune. Perfect for business travelers seeking premium companion experience with full privacy.",
                metaTitle: "Priya Sen – Model Escorts in Baner Pune | VIP Call Girl Service",
                metaDescription: "Priya Sen (21) is a high-profile model escort on Baner Road & High Street Pune. Discreet companionship for luxury hotel stays & dinner dates. Call: +91 9930508064.",
                postalCode: "411045",
                latitude: 18.5590,
                longitude: 73.7868,
                geoRegion: "IN-MH",
                geoPlacename: "Baner, Pune, Maharashtra, India",
                geoPosition: "18.5590;73.7868"
            },
            // 6. Wakad
            {
                id: "kavya-verma-pune-wakad",
                name: "Kavya Verma",
                city: "Pune / Wakad",
                title: "Luxury Escort & Dating Partner in Wakad Pune 💕",
                description: "Gentle and attentive escort partner in Wakad near Mumbai-Pune Expressway. Fast response on call and WhatsApp for instant hotel visits.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 25,
                rating: 4.6,
                status: "Available Now",
                image: "/images/image6.avif",
                aboutMe: "Gentle and attentive escort partner in Wakad Pune. Fast response on call and WhatsApp for instant hotel visits.",
                metaTitle: "Kavya Verma – Luxury Escort in Wakad Pune | Call Girl 24/7",
                metaDescription: "Kavya Verma (25) is a luxury escort partner in Wakad near Mumbai-Pune Expressway. Fast WhatsApp response & instant hotel visit booking. Call: +91 9930508064.",
                postalCode: "411057",
                latitude: 18.5987,
                longitude: 73.7660,
                geoRegion: "IN-MH",
                geoPlacename: "Wakad, Pune, Maharashtra, India",
                geoPosition: "18.5987;73.7660"
            },
            // 7. Kothrud
            {
                id: "divya-deshmukh-pune-kothrud",
                name: "Divya Deshmukh",
                city: "Pune / Kothrud",
                title: "Independent Escort Companion in Kothrud ✨",
                description: "Quiet and respectful escort in Kothrud area. Direct call booking available with 100% privacy assurance for discreet gentlemen.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.8,
                status: "online",
                image: "/images/image7.avif",
                aboutMe: "Quiet and respectful escort in Kothrud Pune. Direct call booking available with 100% privacy assurance.",
                metaTitle: "Divya Deshmukh – Independent Call Girl in Kothrud Pune | Escort",
                metaDescription: "Divya Deshmukh (23) is a quiet & respectful independent escort in Kothrud Pune. Direct call booking with 100% privacy assurance. Call: +91 9930508064.",
                postalCode: "411038",
                latitude: 18.5074,
                longitude: 73.8077,
                geoRegion: "IN-MH",
                geoPlacename: "Kothrud, Pune, Maharashtra, India",
                geoPosition: "18.5074;73.8077"
            },
            // 8. Shivajinagar
            {
                id: "neha-singh-pune-shivajinagar",
                name: "Neha Singh",
                city: "Pune / Shivajinagar",
                title: "High Profile Call Girl Service in Shivajinagar 🌹",
                description: "Attractive and friendly companion in central Shivajinagar. Available for evening dates, luxury hotel visits and long drives across Pune.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image8.avif",
                aboutMe: "Attractive and friendly companion in Shivajinagar Pune. Available for evening dates, hotel visits and relaxing companionship.",
                metaTitle: "Neha Singh – High Profile Call Girl in Shivajinagar Pune | 24/7",
                metaDescription: "Neha Singh (22) is an attractive high-profile companion in central Shivajinagar Pune. Available for evening dates, hotel visits & city drives. Call: +91 9930508064.",
                postalCode: "411005",
                latitude: 18.5314,
                longitude: 73.8446,
                geoRegion: "IN-MH",
                geoPlacename: "Shivajinagar, Pune, Maharashtra, India",
                geoPosition: "18.5314;73.8446"
            },
            // 9. Aundh
            {
                id: "simran-gill-pune-aundh",
                name: "Simran Gill",
                city: "Pune / Aundh",
                title: "Independent Young Escort Girl in Aundh Pune 💋",
                description: "Beautiful independent girl in Aundh. Polite, punctual and committed to providing a peaceful and glamorous companion experience.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.7,
                status: "Available Now",
                image: "/images/image9.avif",
                aboutMe: "Beautiful independent girl in Aundh Pune. Polite, punctual and committed to providing a peaceful experience.",
                metaTitle: "Simran Gill – Young Independent Escort in Aundh Pune | Call Girl",
                metaDescription: "Simran Gill (24) is a beautiful independent escort in Aundh Pune. Polite, punctual & glamorous companionship. Book 24/7 via WhatsApp: +91 9930508064.",
                postalCode: "411007",
                latitude: 18.5580,
                longitude: 73.8074,
                geoRegion: "IN-MH",
                geoPlacename: "Aundh, Pune, Maharashtra, India",
                geoPosition: "18.5580;73.8074"
            },
            // 10. Magarpatta City
            {
                id: "aarti-patel-pune-magarpatta-city",
                name: "Aarti Patel",
                city: "Pune / Magarpatta City",
                title: "College Student Escort Service in Magarpatta Cybercity 🎓",
                description: "Fun-loving college student escort in Magarpatta City Hadapsar. Flexible timings, affordable packages, instant WhatsApp chat.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image10.avif",
                aboutMe: "Fun-loving college student escort in Magarpatta Cybercity Pune. Flexible timings, affordable packages, instant WhatsApp chat.",
                metaTitle: "Aarti Patel – College Escort in Magarpatta City Hadapsar Pune",
                metaDescription: "Aarti Patel (23) is a fun-loving college escort in Magarpatta Cybercity Hadapsar Pune. Affordable packages & instant hotel outcalls. Call: +91 9930508064.",
                postalCode: "411028",
                latitude: 18.5158,
                longitude: 73.9272,
                geoRegion: "IN-MH",
                geoPlacename: "Magarpatta City, Hadapsar, Pune, Maharashtra, India",
                geoPosition: "18.5158;73.9272"
            },
            // 11. Kharadi
            {
                id: "ishita-roy-pune-kharadi",
                name: "Ishita Roy",
                city: "Pune / Kharadi",
                title: "Corporate Companion & VIP Escort in Kharadi IT Hub 💼",
                description: "Elegant corporate companion in Kharadi near EON Free Zone. Professional, discrete and well-mannered for corporate executives.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.6,
                status: "Busy",
                image: "/images/image11.avif",
                aboutMe: "Elegant corporate companion in Kharadi EON IT Park Pune. Professional, discrete and well-mannered.",
                metaTitle: "Ishita Roy – Corporate VIP Escort in Kharadi Pune | EON IT Park",
                metaDescription: "Ishita Roy (22) is an elegant corporate VIP companion in Kharadi near EON Free Zone Pune. Discreet service for executives & travelers. Call: +91 9930508064.",
                postalCode: "411014",
                latitude: 18.5516,
                longitude: 73.9349,
                geoRegion: "IN-MH",
                geoPlacename: "Kharadi, Pune, Maharashtra, India",
                geoPosition: "18.5516;73.9349"
            },
            // 12. FC Road
            {
                id: "meera-joshi-pune-fc-road",
                name: "Meera Joshi",
                city: "Pune / FC Road",
                title: "Independent Escort Service on FC Road Pune 🌺",
                description: "Charming independent escort near Fergusson College Road. Ideal companion for relaxing cafe dates, city drives and hotel stays.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 25,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image12.avif",
                aboutMe: "Charming independent escort on FC Road Pune. Ideal companion for relaxing evenings and luxury hotel stays.",
                metaTitle: "Meera Joshi – Independent Escort on FC Road Pune | Call Girl",
                metaDescription: "Meera Joshi (25) is a charming companion near Fergusson College Road Pune. Perfect for cafe dates, city drives & luxury hotel stays. Call: +91 9930508064.",
                postalCode: "411004",
                latitude: 18.5246,
                longitude: 73.8415,
                geoRegion: "IN-MH",
                geoPlacename: "Fergusson College Road, Shivajinagar, Pune, Maharashtra, India",
                geoPosition: "18.5246;73.8415"
            },
            // 13. Pune Camp
            {
                id: "shreya-das-pune-camp",
                name: "Shreya Das",
                city: "Pune / Pune Camp",
                title: "Five Star Hotel Escort Partner in Pune Camp & MG Road ⭐",
                description: "Sophisticated escort girl in Pune Camp area. Specially available for luxury 5-star hotel outcalls and VIP heritage visits.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 21,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image13.avif",
                aboutMe: "Sophisticated escort girl in Pune Camp & MG Road. Specially available for luxury 5-star hotel outcalls.",
                metaTitle: "Shreya Das – 5-Star Hotel Escort in Pune Camp & MG Road | VIP",
                metaDescription: "Shreya Das (21) is a sophisticated escort in Pune Camp & MG Road. Specializes in luxury 5-star hotel outcalls & VIP visits. Call: +91 9930508064.",
                postalCode: "411001",
                latitude: 18.5132,
                longitude: 73.8767,
                geoRegion: "IN-MH",
                geoPlacename: "Pune Camp, MG Road, Pune, Maharashtra, India",
                geoPosition: "18.5132;73.8767"
            },
            // 14. Senapati Bapat Road
            {
                id: "natasha-malik-pune-senapati-bapat-road",
                name: "Natasha Malik",
                city: "Pune / Senapati Bapat Road",
                title: "Fashion Model Escort in Senapati Bapat Road Pune 💄",
                description: "Glamorous fashion model companion on SB Road near JW Marriott. Warm nature, hygienic, and committed to total discretion.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image14.avif",
                aboutMe: "Glamorous fashion model companion on Senapati Bapat Road Pune. Warm nature, hygienic, and committed to discretion.",
                metaTitle: "Natasha Malik – Model Escort on SB Road Pune | JW Marriott",
                metaDescription: "Natasha Malik (23) is a glamorous fashion model escort on Senapati Bapat Road near JW Marriott Pune. Warm, hygienic & discreet service. Call: +91 9930508064.",
                postalCode: "411016",
                latitude: 18.5362,
                longitude: 73.8302,
                geoRegion: "IN-MH",
                geoPlacename: "Senapati Bapat Road, Pune, Maharashtra, India",
                geoPosition: "18.5362;73.8302"
            },
            // 15. Balewadi
            {
                id: "sonal-chauhan-pune-balewadi",
                name: "Sonal Chauhan",
                city: "Pune / Balewadi",
                title: "Independent Escort & Companion in Balewadi High Street 🌟",
                description: "Friendly independent girl in Balewadi High Street. Quick response on WhatsApp with direct phone call support for dinner dates.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.7,
                status: "Available Now",
                image: "/images/image15.avif",
                aboutMe: "Friendly independent girl in Balewadi High Street Pune. Quick response on WhatsApp with direct phone call support.",
                metaTitle: "Sonal Chauhan – Escort in Balewadi High Street Pune | Call Girl",
                metaDescription: "Sonal Chauhan (24) is a friendly independent escort in Balewadi High Street Pune. Quick WhatsApp & call response for dinner dates. Call: +91 9930508064.",
                postalCode: "411045",
                latitude: 18.5752,
                longitude: 73.7715,
                geoRegion: "IN-MH",
                geoPlacename: "Balewadi High Street, Pune, Maharashtra, India",
                geoPosition: "18.5752;73.7715"
            },
            // 16. Bavdhan
            {
                id: "nisha-agarwal-pune-bavdhan",
                name: "Nisha Agarwal",
                city: "Pune / Bavdhan",
                title: "Desi College Girl Escort in Bavdhan Pune 💖",
                description: "Lovely desi college girl in Bavdhan near Chandani Chowk. Sweet conversationalist and attentive companion for private time.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image16.avif",
                aboutMe: "Lovely desi college girl in Bavdhan Pune. Sweet conversationalist and attentive companion.",
                metaTitle: "Nisha Agarwal – Desi College Escort in Bavdhan Pune | Call Girl",
                metaDescription: "Nisha Agarwal (22) is a lovely desi college girl escort in Bavdhan near Chandani Chowk Pune. Sweet conversationalist & private companion. Call: +91 9930508064.",
                postalCode: "411021",
                latitude: 18.5126,
                longitude: 73.7707,
                geoRegion: "IN-MH",
                geoPlacename: "Bavdhan, Chandani Chowk, Pune, Maharashtra, India",
                geoPosition: "18.5126;73.7707"
            },
            // 17. Pimple Saudagar
            {
                id: "tanvi-shah-pune-pimple-saudagar",
                name: "Tanvi Shah",
                city: "Pune / Pimple Saudagar",
                title: "High Class Escort in Pimple Saudagar Pune ✨",
                description: "Mature and caring companion in Pimple Saudagar. Safe, secure, and hassle-free meeting arrangements in PCMC.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.6,
                status: "Available Now",
                image: "/images/image17.avif",
                aboutMe: "Mature and caring companion in Pimple Saudagar Pune. Safe, secure, and hassle-free meeting arrangements.",
                metaTitle: "Tanvi Shah – High Class Escort in Pimple Saudagar PCMC Pune",
                metaDescription: "Tanvi Shah (23) is a mature high-class escort in Pimple Saudagar PCMC Pune. Safe, secure & hassle-free meeting arrangements. Call: +91 9930508064.",
                postalCode: "411027",
                latitude: 18.5987,
                longitude: 73.7978,
                geoRegion: "IN-MH",
                geoPlacename: "Pimple Saudagar, PCMC, Pune, Maharashtra, India",
                geoPosition: "18.5987;73.7978"
            },
            // 18. Pimpri Chinchwad
            {
                id: "maya-deshmukh-pune-pimpri-chinchwad",
                name: "Maya Deshmukh",
                city: "Pune / Pimpri Chinchwad",
                title: "Luxury VIP Escort in Pimpri Chinchwad (PCMC) 🏰",
                description: "High profile companion residing in Pimpri Chinchwad. Available for industrial executive meets and local weekend hotel stays.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image18.avif",
                aboutMe: "High profile companion in Pimpri Chinchwad Pune. Available for outstation travels and local weekend stays.",
                metaTitle: "Maya Deshmukh – VIP Escort in Pimpri Chinchwad PCMC Pune",
                metaDescription: "Maya Deshmukh (24) is a high-profile luxury escort in Pimpri Chinchwad PCMC Pune. Available for executive meets & weekend hotel stays. Call: +91 9930508064.",
                postalCode: "411017",
                latitude: 18.6279,
                longitude: 73.8009,
                geoRegion: "IN-MH",
                geoPlacename: "Pimpri Chinchwad, PCMC, Pune, Maharashtra, India",
                geoPosition: "18.6279;73.8009"
            },
            // 19. Swargate
            {
                id: "kriti-malhotra-pune-swargate",
                name: "Kriti Malhotra",
                city: "Pune / Swargate",
                title: "Independent High Class Escort in Swargate Pune 💫",
                description: "Elegant companion near Swargate transit hub. Top rated verified profile with excellent feedback.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image19.avif",
                aboutMe: "Elegant companion in Swargate Pune. Top rated verified profile with excellent feedback.",
                metaTitle: "Kriti Malhotra – High Class Call Girl in Swargate Pune | Escort",
                metaDescription: "Kriti Malhotra (22) is a top-rated elegant escort near Swargate Pune transit hub. Verified profile with instant call & WhatsApp booking: +91 9930508064.",
                postalCode: "411042",
                latitude: 18.5018,
                longitude: 73.8586,
                geoRegion: "IN-MH",
                geoPlacename: "Swargate, Pune, Maharashtra, India",
                geoPosition: "18.5018;73.8586"
            },
            // 20. Kondhwa
            {
                id: "payal-rajput-pune-kondhwa",
                name: "Payal Rajput",
                city: "Pune / Kondhwa",
                title: "Independent Escort Partner in Kondhwa & NIBM Road 🌸",
                description: "Polite independent profile in Kondhwa NIBM area. Simple booking process via direct phone call.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 25,
                rating: 4.7,
                status: "Offline",
                image: "/images/image20.avif",
                aboutMe: "Polite independent profile in Kondhwa & NIBM Road Pune. Simple booking process via direct phone call.",
                metaTitle: "Payal Rajput – Independent Escort in Kondhwa NIBM Road Pune",
                metaDescription: "Payal Rajput (25) is a polite independent escort in Kondhwa & NIBM Road Pune. Simple and quick booking process with 100% privacy. Call: +91 9930508064.",
                postalCode: "411048",
                latitude: 18.4739,
                longitude: 73.8967,
                geoRegion: "IN-MH",
                geoPlacename: "Kondhwa, NIBM Road, Pune, Maharashtra, India",
                geoPosition: "18.4739;73.8967"
            },
            // 21. Fatima Nagar
            {
                id: "swati-mishra-pune-fatima-nagar",
                name: "Swati Mishra",
                city: "Pune / Fatima Nagar",
                title: "High Profile Call Girl Service in Fatima Nagar & Wanowrie 💖",
                description: "Friendly companion in Fatima Nagar area. 100% real photos, safety first policy and privacy guaranteed.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image21.avif",
                aboutMe: "Friendly companion in Fatima Nagar Wanowrie Pune. 100% real photos, safety first policy and privacy guaranteed.",
                metaTitle: "Swati Mishra – Call Girl in Fatima Nagar Wanowrie Pune | Escort",
                metaDescription: "Swati Mishra (23) is a high-profile companion in Fatima Nagar & Wanowrie Pune. 100% real photos, safety-first policy and full privacy. Call: +91 9930508064.",
                postalCode: "411013",
                latitude: 18.5039,
                longitude: 73.8977,
                geoRegion: "IN-MH",
                geoPlacename: "Fatima Nagar, Wanowrie, Pune, Maharashtra, India",
                geoPosition: "18.5039;73.8977"
            },
            // 22. Yerwada
            {
                id: "rashmi-gautham-pune-yerwada",
                name: "Rashmi Gautham",
                city: "Pune / Yerwada",
                title: "Independent Escort Girl in Yerwada Near Airport Road 🔥",
                description: "Attractive girl available for home and luxury hotel outcall services in Yerwada Pune.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image22.avif",
                aboutMe: "Attractive girl available for home and hotel outcall services in Yerwada Pune.",
                metaTitle: "Rashmi Gautham – Escort in Yerwada Airport Road Pune | Call Girl",
                metaDescription: "Rashmi Gautham (24) is an attractive independent escort in Yerwada near Airport Road Pune. Available for home & luxury hotel outcalls. Call: +91 9930508064.",
                postalCode: "411006",
                latitude: 18.5529,
                longitude: 73.8796,
                geoRegion: "IN-MH",
                geoPlacename: "Yerwada, Airport Road, Pune, Maharashtra, India",
                geoPosition: "18.5529;73.8796"
            },
            // 23. Pashan
            {
                id: "deepika-nambiar-pune-pashan",
                name: "Deepika Nambiar",
                city: "Pune / Pashan",
                title: "College Student Escort in Pashan & Sus Road ⚾",
                description: "Young college escort near Pashan Lake and Sus Road. Fun, energetic and well-mannered companion for outings.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.7,
                status: "Available Now",
                image: "/images/image23.avif",
                aboutMe: "Young college escort near Pashan & Sus Road Pune. Fun, energetic and well-mannered companion for outings.",
                metaTitle: "Deepika Nambiar – College Escort in Pashan Sus Road Pune",
                metaDescription: "Deepika Nambiar (22) is a fun & energetic college escort near Pashan Lake & Sus Road Pune. Well-mannered companion for outings & hotel visits. Call: +91 9930508064.",
                postalCode: "411021",
                latitude: 18.5414,
                longitude: 73.7929,
                geoRegion: "IN-MH",
                geoPlacename: "Pashan, Sus Road, Pune, Maharashtra, India",
                geoPosition: "18.5414;73.7929"
            },
            // 24. Mundhwa
            {
                id: "shruti-iyer-pune-mundhwa",
                name: "Shruti Iyer",
                city: "Pune / Mundhwa",
                title: "Verified Independent Companion in Mundhwa Pune 🌷",
                description: "Sweet and honest companion in Mundhwa near Koregaon Park Annexe. Direct phone call booking and quick WhatsApp response.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image24.avif",
                aboutMe: "Sweet and honest companion in Mundhwa Pune. Direct phone call booking and quick WhatsApp response.",
                metaTitle: "Shruti Iyer – Verified Escort in Mundhwa Koregaon Park Annexe",
                metaDescription: "Shruti Iyer (23) is a verified sweet companion in Mundhwa near Koregaon Park Annexe Pune. Direct call booking & quick WhatsApp response. Call: +91 9930508064.",
                postalCode: "411036",
                latitude: 18.5367,
                longitude: 73.9217,
                geoRegion: "IN-MH",
                geoPlacename: "Mundhwa, Koregaon Park Annexe, Pune, Maharashtra, India",
                geoPosition: "18.5367;73.9217"
            },
            // 25. Lohegaon
            {
                id: "trisha-mukherjee-pune-lohegaon",
                name: "Trisha Mukherjee",
                city: "Pune / Lohegaon",
                title: "VIP Airport Transit & Hotel Escort in Lohegaon Dhanori 🏖️",
                description: "High class model companion for Pune Airport layovers and hotel visits in Lohegaon Dhanori.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 25,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image25.avif",
                aboutMe: "High class model companion for Pune Airport layovers and hotel visits in Lohegaon & Dhanori.",
                metaTitle: "Trisha Mukherjee – Airport Escort in Lohegaon Dhanori Pune | VIP",
                metaDescription: "Trisha Mukherjee (25) is a VIP model escort for Pune Airport layovers & hotel stays in Lohegaon Dhanori. Discreet 24/7 service. Call: +91 9930508064.",
                postalCode: "411047",
                latitude: 18.5913,
                longitude: 73.9184,
                geoRegion: "IN-MH",
                geoPlacename: "Lohegaon, Dhanori, Pune Airport, Pune, Maharashtra, India",
                geoPosition: "18.5913;73.9184"
            },
            // 26. Katraj
            {
                id: "aditi-bhatia-pune-katraj",
                name: "Aditi Bhatia",
                city: "Pune / Katraj",
                title: "Young Independent Girl Escort in Katraj Pune 🎀",
                description: "Polite young companion in Katraj area near Bharati Vidyapeeth. Available for daytime and overnight bookings.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 21,
                rating: 4.6,
                status: "Available Now",
                image: "/images/image26.avif",
                aboutMe: "Polite young companion in Katraj Pune. Available for daytime and overnight bookings.",
                metaTitle: "Aditi Bhatia – Young Escort in Katraj Bharati Vidyapeeth Pune",
                metaDescription: "Aditi Bhatia (21) is a polite young independent escort in Katraj near Bharati Vidyapeeth Pune. Daytime & overnight bookings available. Call: +91 9930508064.",
                postalCode: "411046",
                latitude: 18.4485,
                longitude: 73.8588,
                geoRegion: "IN-MH",
                geoPlacename: "Katraj, Bharati Vidyapeeth, Pune, Maharashtra, India",
                geoPosition: "18.4485;73.8588"
            },
            // 27. Model Colony
            {
                id: "radhika-merchant-pune-model-colony",
                name: "Radhika Merchant",
                city: "Pune / Model Colony",
                title: "VIP Escort & Dating Partner in Model Colony Shivajinagar ✈️",
                description: "Located in serene Model Colony Pune. Ideal companion for executives, fine dining and peaceful layovers.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 24,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image27.avif",
                aboutMe: "Located in Model Colony Pune. Ideal companion for travelers and executives with prompt service.",
                metaTitle: "Radhika Merchant – VIP Escort in Model Colony Shivajinagar Pune",
                metaDescription: "Radhika Merchant (24) is a VIP escort & dating partner in Model Colony Shivajinagar Pune. Ideal for executives & luxury hotel stays. Call: +91 9930508064.",
                postalCode: "411016",
                latitude: 18.5350,
                longitude: 73.8385,
                geoRegion: "IN-MH",
                geoPlacename: "Model Colony, Shivajinagar, Pune, Maharashtra, India",
                geoPosition: "18.5350;73.8385"
            },
            // 28. Prabhat Road
            {
                id: "jyoti-saxena-pune-prabhat-road",
                name: "Jyoti Saxena",
                city: "Pune / Prabhat Road",
                title: "Independent Escort & Dating Partner on Prabhat Road 💐",
                description: "Charming independent partner in Prabhat Road Deccan area. Clean, safe, and professional companion service.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.8,
                status: "Available Now",
                image: "/images/image28.avif",
                aboutMe: "Charming independent partner on Prabhat Road Pune. Clean, safe, and professional companion service.",
                metaTitle: "Jyoti Saxena – Independent Escort on Prabhat Road Deccan Pune",
                metaDescription: "Jyoti Saxena (22) is a charming independent escort on Prabhat Road Deccan Pune. Clean, safe & professional companion service. Call: +91 9930508064.",
                postalCode: "411004",
                latitude: 18.5123,
                longitude: 73.8370,
                geoRegion: "IN-MH",
                geoPlacename: "Prabhat Road, Deccan Gymkhana, Pune, Maharashtra, India",
                geoPosition: "18.5123;73.8370"
            },
            // 29. Deccan Gymkhana
            {
                id: "mansi-joshi-pune-deccan-gymkhana",
                name: "Mansi Joshi",
                city: "Pune / Deccan Gymkhana",
                title: "High Profile Call Girl Service in Deccan Gymkhana 🌺",
                description: "Respectful companion in Deccan Gymkhana Pune. Booking available directly via phone line and WhatsApp.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 23,
                rating: 4.7,
                status: "Busy",
                image: "/images/image29.avif",
                aboutMe: "Respectful companion in Deccan Gymkhana Pune. Booking available directly via phone line.",
                metaTitle: "Mansi Joshi – High Profile Escort in Deccan Gymkhana Pune",
                metaDescription: "Mansi Joshi (23) is a respectful high-profile companion in Deccan Gymkhana Pune. Direct WhatsApp & phone call booking. Discreet service. Call: +91 9930508064.",
                postalCode: "411004",
                latitude: 18.5167,
                longitude: 73.8417,
                geoRegion: "IN-MH",
                geoPlacename: "Deccan Gymkhana, Pune, Maharashtra, India",
                geoPosition: "18.5167;73.8417"
            },
            // 30. Wagholi
            {
                id: "sunita-rao-pune-wagholi",
                name: "Sunita Rao",
                city: "Pune / Wagholi",
                title: "Desi College Escort Service in Wagholi Pune 💋",
                description: "Sweet desi college girl in Wagholi on Nagar Road. High quality companion service for home and hotel outcalls.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image30.avif",
                aboutMe: "Sweet desi college girl in Wagholi Pune. High quality companion service for home and hotel outcalls.",
                metaTitle: "Sunita Rao – Desi College Escort in Wagholi Nagar Road Pune",
                metaDescription: "Sunita Rao (22) is a sweet desi college escort in Wagholi on Nagar Road Pune. High-quality home & hotel outcall service. Book via WhatsApp: +91 9930508064.",
                postalCode: "412207",
                latitude: 18.5793,
                longitude: 73.9809,
                geoRegion: "IN-MH",
                geoPlacename: "Wagholi, Nagar Road, Pune, Maharashtra, India",
                geoPosition: "18.5793;73.9809"
            },
            // 31. Wagholi - Sweeti Rao
            {
                id: "sweeti-rao-pune-wagholi",
                name: "Sweeti Rao",
                city: "Pune / Wagholi",
                title: "Hot Girl in Wagholi Pune 💋",
                description: "Sweeti desi college girl in Wagholi on Nagar Road. High quality companion service for home and hotel outcalls.",
                phone: "+91 9930508064",
                hasWhatsapp: true,
                whatsappNumber: "919930508064",
                age: 22,
                rating: 4.9,
                status: "Available Now",
                image: "/images/image31.avif",
                aboutMe: "Sweeti desi college girl in Wagholi Pune. High quality companion service for home and hotel outcalls.",
                metaTitle: "Sweeti Rao – Independent Call Girl in Wagholi Pune | 24/7 Outcall",
                metaDescription: "Sweeti Rao (22) is a genuine independent companion in Wagholi near Nagar Road Pune. Available 24/7 for hotel outcalls & private dinner dates. Call: +91 9930508064.",
                postalCode: "412207",
                latitude: 18.5793,
                longitude: 73.9809,
                geoRegion: "IN-MH",
                geoPlacename: "Wagholi, Nagar Road, Pune, Maharashtra, India",
                geoPosition: "18.5793;73.9809"
            }
        ];
    }),
];

//# sourceMappingURL=app_product_0asa7jl._.js.map