"use strict";
(self["webpackChunkshoeApp"] = self["webpackChunkshoeApp"] || []).push([["main"],{

/***/ 4114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _core_guards_admin_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/guards/admin.guard */ 7823);
/* harmony import */ var _layouts_main_layout_home_home_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./layouts/main-layout/home/home.component */ 2489);
/* harmony import */ var _layouts_main_layout_contact_contact_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layouts/main-layout/contact/contact.component */ 1961);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);






const routes = [{
  path: '',
  component: _layouts_main_layout_home_home_component__WEBPACK_IMPORTED_MODULE_1__.HomeComponent
}, {
  path: 'home',
  component: _layouts_main_layout_home_home_component__WEBPACK_IMPORTED_MODULE_1__.HomeComponent
}, {
  path: 'contact',
  component: _layouts_main_layout_contact_contact_component__WEBPACK_IMPORTED_MODULE_2__.ContactComponent
}, {
  path: 'shop',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_products_products_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/products/products.module */ 6187)).then(m => m.ProductsModule)
}, {
  path: 'orders',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_orders_orders_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/orders/orders.module */ 6597)).then(m => m.OrdersModule)
}, {
  path: 'auth',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_auth_auth_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/auth/auth.module */ 663)).then(m => m.AuthModule)
}, {
  path: 'cart',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_cart_cart_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/cart/cart.module */ 2167)).then(m => m.CartModule)
}, {
  path: 'checkout',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_checkout_checkout_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/checkout/checkout.module */ 6279)).then(m => m.CheckoutModule)
}, {
  path: 'admin',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_admin_admin_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/admin/admin.module */ 6269)).then(m => m.AdminModule),
  canActivate: [_core_guards_admin_guard__WEBPACK_IMPORTED_MODULE_0__.AdminGuard]
}, {
  path: '**',
  redirectTo: '',
  pathMatch: 'full'
}];
class AppRoutingModule {
  static {
    this.ɵfac = function AppRoutingModule_Factory(t) {
      return new (t || AppRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
      type: AppRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forRoot(routes, {
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
        scrollOffset: [0, 0] // <-- FIX: remove gap caused by Angular
      }), _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
    });
  }
}

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](AppRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
  });
})();

/***/ }),

/***/ 92:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_animations__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/animations */ 7172);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _shared_components_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./shared/components/header/header.component */ 9381);
/* harmony import */ var _shared_components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./shared/components/footer/footer.component */ 1765);
/* harmony import */ var _shared_components_mini_cart_mini_cart_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shared/components/mini-cart/mini-cart.component */ 2518);






class AppComponent {
  constructor() {
    this.title = 'shoeverse';
  }
  prepareRoute(outlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
  static {
    this.ɵfac = function AppComponent_Factory(t) {
      return new (t || AppComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      decls: 6,
      vars: 1,
      consts: [[1, "min-h-screen", "pt-[72px]", "bg-[#0b0f12]", "text-gray-100"], ["outlet", "outlet"]],
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "main", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "router-outlet", null, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "app-footer")(5, "app-mini-cart");
        }
        if (rf & 2) {
          const _r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("@routeAnimations", ctx.prepareRoute(_r0));
        }
      },
      dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterOutlet, _shared_components_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent, _shared_components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent, _shared_components_mini_cart_mini_cart_component__WEBPACK_IMPORTED_MODULE_2__.MiniCartComponent],
      styles: ["@charset \"UTF-8\";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100%;\n  background: linear-gradient(180deg, #071018 0%, #0b1216 100%);\n  color: #dff6e1;\n  font-family: Inter, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial;\n}\n\nmain[_ngcontent-%COMP%] {\n  padding-bottom: 48px;\n}\n\n\n\n[_ngcontent-%COMP%]:root {\n  --header-height: 72px;\n}\n\n\n\n.app-content[_ngcontent-%COMP%] {\n  padding-top: var(--header-height);\n  min-height: calc(100vh - var(--header-height));\n  background: var(--bg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFwcC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEIscURBQUE7QUFDQTtFQUNJLGNBQUE7RUFDQSxnQkFBQTtFQUNBLDZEQUFBO0VBQ0EsY0FBQTtFQUNBLHlGQUFBO0FBRUo7O0FBQUU7RUFDRSxvQkFBQTtBQUdKOztBQURFLCtCQUFBO0FBRUY7RUFDRSxxQkFBQTtBQUdGOztBQUFBLGtEQUFBO0FBQ0E7RUFDRSxpQ0FBQTtFQUNBLDhDQUFBO0VBQ0EscUJBQUE7QUFHRiIsImZpbGUiOiJhcHAuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIvKiBCYXNpYyBhcHAtbGV2ZWwgdGhlbWluZyBzY2FmZm9sZGluZyAoZGFyayBzaGVsbCkgKi9cclxuOmhvc3Qge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbiAgICBtaW4taGVpZ2h0OiAxMDAlO1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywjMDcxMDE4IDAlLCAjMGIxMjE2IDEwMCUpO1xyXG4gICAgY29sb3I6ICNkZmY2ZTE7XHJcbiAgICBmb250LWZhbWlseTogSW50ZXIsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgXCJTZWdvZSBVSVwiLCBSb2JvdG8sIFwiSGVsdmV0aWNhIE5ldWVcIiwgQXJpYWw7XHJcbiAgfVxyXG4gIG1haW4ge1xyXG4gICAgcGFkZGluZy1ib3R0b206IDQ4cHg7XHJcbiAgfVxyXG4gIC8qIHNyYy9hcHAvYXBwLmNvbXBvbmVudC5zY3NzICovXHJcblxyXG46cm9vdCB7XHJcbiAgLS1oZWFkZXItaGVpZ2h0OiA3MnB4O1xyXG59XHJcblxyXG4vKiBQdXNoIE9OTFkgcm91dGVkIHZpZXdzIGRvd24g4oCUIG5vdCBlbnRpcmUgYm9keSAqL1xyXG4uYXBwLWNvbnRlbnQge1xyXG4gIHBhZGRpbmctdG9wOiB2YXIoLS1oZWFkZXItaGVpZ2h0KTtcclxuICBtaW4taGVpZ2h0OiBjYWxjKDEwMHZoIC0gdmFyKC0taGVhZGVyLWhlaWdodCkpO1xyXG4gIGJhY2tncm91bmQ6IHZhcigtLWJnKTtcclxufVxyXG4iXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvYXBwLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLGdCQUFnQjtBQUFoQixxREFBQTtBQUNBO0VBQ0ksY0FBQTtFQUNBLGdCQUFBO0VBQ0EsNkRBQUE7RUFDQSxjQUFBO0VBQ0EseUZBQUE7QUFFSjs7QUFBRTtFQUNFLG9CQUFBO0FBR0o7O0FBREUsK0JBQUE7QUFFRjtFQUNFLHFCQUFBO0FBR0Y7O0FBQUEsa0RBQUE7QUFDQTtFQUNFLGlDQUFBO0VBQ0EsOENBQUE7RUFDQSxxQkFBQTtBQUdGO0FBQ0EsdzBDQUF3MEMiLCJzb3VyY2VzQ29udGVudCI6WyIvKiBCYXNpYyBhcHAtbGV2ZWwgdGhlbWluZyBzY2FmZm9sZGluZyAoZGFyayBzaGVsbCkgKi9cclxuOmhvc3Qge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbiAgICBtaW4taGVpZ2h0OiAxMDAlO1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywjMDcxMDE4IDAlLCAjMGIxMjE2IDEwMCUpO1xyXG4gICAgY29sb3I6ICNkZmY2ZTE7XHJcbiAgICBmb250LWZhbWlseTogSW50ZXIsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgXCJTZWdvZSBVSVwiLCBSb2JvdG8sIFwiSGVsdmV0aWNhIE5ldWVcIiwgQXJpYWw7XHJcbiAgfVxyXG4gIG1haW4ge1xyXG4gICAgcGFkZGluZy1ib3R0b206IDQ4cHg7XHJcbiAgfVxyXG4gIC8qIHNyYy9hcHAvYXBwLmNvbXBvbmVudC5zY3NzICovXHJcblxyXG46cm9vdCB7XHJcbiAgLS1oZWFkZXItaGVpZ2h0OiA3MnB4O1xyXG59XHJcblxyXG4vKiBQdXNoIE9OTFkgcm91dGVkIHZpZXdzIGRvd24gw6LCgMKUIG5vdCBlbnRpcmUgYm9keSAqL1xyXG4uYXBwLWNvbnRlbnQge1xyXG4gIHBhZGRpbmctdG9wOiB2YXIoLS1oZWFkZXItaGVpZ2h0KTtcclxuICBtaW4taGVpZ2h0OiBjYWxjKDEwMHZoIC0gdmFyKC0taGVhZGVyLWhlaWdodCkpO1xyXG4gIGJhY2tncm91bmQ6IHZhcigtLWJnKTtcclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"],
      data: {
        animation: [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.trigger)('routeAnimations', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.transition)('* <=> *', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.style)({
          position: 'relative'
        }), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.query)(':enter, :leave', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.style)({
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%'
        })], {
          optional: true
        }), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.query)(':enter', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.style)({
          opacity: 0,
          transform: 'translateY(10px)'
        })], {
          optional: true
        }), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.group)([(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.query)(':leave', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.animate)('200ms ease', (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.style)({
          opacity: 0,
          transform: 'translateY(-8px)'
        }))], {
          optional: true
        }), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.query)(':enter', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.animate)('360ms 80ms cubic-bezier(.2,.9,.2,1)', (0,_angular_animations__WEBPACK_IMPORTED_MODULE_5__.style)({
          opacity: 1,
          transform: 'translateY(0)'
        }))], {
          optional: true
        })])])])]
      }
    });
  }
}


/***/ }),

/***/ 635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/platform-browser/animations */ 3835);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app-routing.module */ 4114);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component */ 92);
/* harmony import */ var _shared_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shared/shared.module */ 3887);
/* harmony import */ var _layouts_main_layout_main_layout_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./layouts/main-layout/main-layout.module */ 2035);
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngrx/store-devtools */ 1925);
/* harmony import */ var _state_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./state/store */ 4430);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);

















class AppModule {
  static {
    this.ɵfac = function AppModule_Factory(t) {
      return new (t || AppModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
      type: AppModule,
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent]
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
      providers: [{
        provide: _angular_common__WEBPACK_IMPORTED_MODULE_6__.LocationStrategy,
        useClass: _angular_common__WEBPACK_IMPORTED_MODULE_6__.HashLocationStrategy
      }],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__.BrowserModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClientModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_10__.BrowserAnimationsModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_2__.SharedModule, _layouts_main_layout_main_layout_module__WEBPACK_IMPORTED_MODULE_3__.MainLayoutModule, _ngrx_store__WEBPACK_IMPORTED_MODULE_11__.StoreModule.forRoot(_state_store__WEBPACK_IMPORTED_MODULE_4__.appReducers), _ngrx_effects__WEBPACK_IMPORTED_MODULE_12__.EffectsModule.forRoot(_state_store__WEBPACK_IMPORTED_MODULE_4__.appEffects), _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_13__.StoreDevtoolsModule.instrument({
        maxAge: 25,
        logOnly: false
      })]
    });
  }
}

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](AppModule, {
    declarations: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__.BrowserModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClientModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_10__.BrowserAnimationsModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_2__.SharedModule, _layouts_main_layout_main_layout_module__WEBPACK_IMPORTED_MODULE_3__.MainLayoutModule, _ngrx_store__WEBPACK_IMPORTED_MODULE_11__.StoreRootModule, _ngrx_effects__WEBPACK_IMPORTED_MODULE_12__.EffectsRootModule, _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_13__.StoreDevtoolsModule]
  });
})();

/***/ }),

/***/ 7823:
/*!********************************************!*\
  !*** ./src/app/core/guards/admin.guard.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdminGuard: () => (/* binding */ AdminGuard)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var src_app_core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/core/services/auth.service */ 8010);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);






class AdminGuard {
  constructor(store, authService, router) {
    this.store = store;
    this.authService = authService;
    this.router = router;
  }
  canActivate() {
    // Try to use NgRx selector if present: attempt to select current user role from store.
    // We try common selector names. If none exist, fallback to AuthService.isAdmin().
    // This guard never throws; on failure, navigates to home.
    try {
      // Attempt common selector import dynamically (safe): select from store state directly
      return this.store.select(state => {
        // check a few plausible places for the current user or role
        if (state?.auth?.user) {
          return state.auth.user;
        }
        if (state?.authState?.user) {
          return state.authState.user;
        }
        if (state?.user?.currentUser) {
          return state.user.currentUser;
        }
        // fallback undefined -> will trigger fallback to AuthService below
        return undefined;
      }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(user => {
        if (user && (user.role === 'admin' || user?.isAdmin === true)) {
          return true;
        }
        // fallback to AuthService
        const fallback = this.authService?.isAdmin?.();
        if (fallback) return true;
        // redirect
        return this.router.createUrlTree(['/']);
      }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => {
        const fallback = this.authService?.isAdmin?.();
        if (fallback) return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(true);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(this.router.createUrlTree(['/']));
      }));
    } catch (err) {
      // If anything goes wrong, use the AuthService fallback
      const ok = this.authService?.isAdmin?.();
      if (ok) return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(true);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(this.router.createUrlTree(['/']));
    }
  }
  static {
    this.ɵfac = function AdminGuard_Factory(t) {
      return new (t || AdminGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_ngrx_store__WEBPACK_IMPORTED_MODULE_6__.Store), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](src_app_core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_7__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: AdminGuard,
      factory: AdminGuard.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 8010:
/*!***********************************************!*\
  !*** ./src/app/core/services/auth.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _user_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user.service */ 3443);



const CURRENT_USER_KEY = 'sv_current_user';
// Master admin override (NEVER removed)
const MASTER_ADMIN_EMAIL = 'admin@shoeverse.local';
const MASTER_ADMIN_PASSWORD = 'admin123';
class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
    this.currentUserSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(this.loadCurrentUser());
    this.currentUser$ = this.currentUserSubject.asObservable();
    // Ensure at least one admin exists at startup
    this.usersService.ensureAdminExists();
  }
  // --------------------------------
  // Helpers to load / save session
  // --------------------------------
  loadCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');
    } catch {
      return null;
    }
  }
  saveCurrentUser(user) {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }
  // Convert UserService result → AppUser safely
  toAppUser(u) {
    return {
      id: String(u.id),
      name: String(u.name || ''),
      email: String(u.email || ''),
      role: u.role === 'admin' ? 'admin' : 'user'
    };
  }
  // --------------------------------
  // Register (UserService stores it)
  // --------------------------------
  register(name, email, password, role = 'user') {
    this.usersService.addOrUpdateUser({
      id: 'u-' + Date.now(),
      name,
      email,
      role
    });
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(true);
  }
  // --------------------------------
  // LOGIN
  // --------------------------------
  login(email, password) {
    const allUsers = this.usersService.getSnapshot();
    // 1) MASTER ADMIN ALWAYS WORKS
    if (email === MASTER_ADMIN_EMAIL && password === MASTER_ADMIN_PASSWORD) {
      const ensured = this.toAppUser(this.usersService.ensureAdminExists());
      this.saveCurrentUser(ensured);
      this.currentUserSubject.next(ensured);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(true);
    }
    // 2) NORMAL USER LOGIN (password ignored)
    const found = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(false);
    const safe = this.toAppUser(found);
    this.saveCurrentUser(safe);
    this.currentUserSubject.next(safe);
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(true);
  }
  // --------------------------------
  // LOGOUT & HELPERS
  // --------------------------------
  logout() {
    this.saveCurrentUser(null);
    this.currentUserSubject.next(null);
  }
  getCurrentUser() {
    return this.currentUserSubject.value;
  }
  isLoggedIn() {
    return !!this.currentUserSubject.value;
  }
  isAdmin() {
    return this.currentUserSubject.value?.role === 'admin';
  }
  static {
    this.ɵfac = function AuthService_Factory(t) {
      return new (t || AuthService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_user_service__WEBPACK_IMPORTED_MODULE_0__.UsersService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: AuthService,
      factory: AuthService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 9191:
/*!**************************************************!*\
  !*** ./src/app/core/services/cart-ui.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CartUiService: () => (/* binding */ CartUiService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


class CartUiService {
  constructor() {
    // public observable other components can subscribe to
    this._open$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(false);
    this.open$ = this._open$.asObservable();
  }
  // Open the mini-cart
  open() {
    this._open$.next(true);
  }
  // Close the mini-cart
  close() {
    this._open$.next(false);
  }
  // Toggle open state. If `value` provided, set explicitly.
  toggle(value) {
    if (typeof value === 'boolean') {
      this._open$.next(value);
    } else {
      this._open$.next(!this._open$.value);
    }
  }
  // Immediate sync check
  isOpen() {
    return this._open$.value;
  }
  static {
    this.ɵfac = function CartUiService_Factory(t) {
      return new (t || CartUiService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: CartUiService,
      factory: CartUiService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 3661:
/*!***********************************************!*\
  !*** ./src/app/core/services/cart.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CartService: () => (/* binding */ CartService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


const CART_KEY = 'sv_cart';
class CartService {
  constructor() {
    this.cartSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(this.loadFromStorage());
    this.cart$ = this.cartSubject.asObservable();
    // keep storage and subject in sync
    this.cart$.subscribe(items => {
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(items || []));
      } catch {}
    });
  }
  loadFromStorage() {
    try {
      const raw = localStorage.getItem(CART_KEY) || '[]';
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(it => ({
        product: it.product,
        qty: Number(it.qty || 1)
      }));
    } catch {
      return [];
    }
  }
  /** Find index by id (supports string or number ids) */
  findIndex(id) {
    const items = this.cartSubject.value || [];
    return items.findIndex(i => String(i.product?.id) === String(id));
  }
  getSnapshot() {
    return this.cartSubject.value || [];
  }
  getTotalPrice() {
    const items = this.getSnapshot();
    return items.reduce((sum, it) => sum + Number(it.product?.price ?? 0) * (it.qty || 0), 0);
  }
  add(product, qty = 1) {
    if (!product) return;
    const items = [...this.getSnapshot()];
    const idx = this.findIndex(product.id);
    if (idx >= 0) {
      items[idx].qty = (items[idx].qty || 0) + qty;
    } else {
      items.push({
        product,
        qty
      });
    }
    this.cartSubject.next(items);
  }
  updateQty(id, qty) {
    const items = [...this.getSnapshot()];
    const idx = this.findIndex(id);
    if (idx === -1) return;
    if (qty <= 0) {
      items.splice(idx, 1);
    } else {
      items[idx].qty = qty;
    }
    this.cartSubject.next(items);
  }
  remove(id) {
    const items = (this.getSnapshot() || []).filter(i => String(i.product?.id) !== String(id));
    this.cartSubject.next(items);
  }
  clear() {
    this.cartSubject.next([]);
  }
  static {
    this.ɵfac = function CartService_Factory(t) {
      return new (t || CartService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: CartService,
      factory: CartService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 8544:
/*!************************************************!*\
  !*** ./src/app/core/services/order.service.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderService: () => (/* binding */ OrderService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


const ORDERS_KEY = 'sv_orders';
class OrderService {
  constructor() {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
  }
  loadAll() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY) || '[]';
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }
  saveAll(list) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
  }
  getAllOrders() {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.loadAll());
  }
  getOrdersForUser(userId) {
    const all = this.loadAll().filter(o => String(o.userId) === String(userId));
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(all);
  }
  getOrderById(id) {
    return this.loadAll().find(o => String(o.id) === String(id));
  }
  createOrder(items, shipping, payment, total, userId) {
    const all = this.loadAll();
    // normalize items: allow either CartItem-like product objects or simple OrderItem
    const normalized = (items || []).map(it => {
      const qty = Number(it.qty) || 1;
      return {
        productId: it.productId ?? it.product?.id ? String(it.product?.id) : undefined,
        product: it.product ?? undefined,
        qty,
        image: it.image ?? it.product?.image ?? undefined,
        name: it.name ?? it.product?.name ?? undefined,
        price: Number(it.price ?? it.product?.price ?? 0)
      };
    });
    const computedTotal = Number(total) || normalized.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);
    const newOrder = {
      id: 'ord-' + Date.now().toString(10),
      userId: userId ?? undefined,
      items: normalized,
      total: computedTotal,
      status: 'Placed',
      createdAt: Date.now(),
      date: new Date().toISOString(),
      shipping: shipping || null,
      payment: payment || null
    };
    all.unshift(newOrder);
    this.saveAll(all);
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(newOrder);
  }
  deleteOrder(id) {
    const all = this.loadAll();
    const idx = all.findIndex(o => String(o.id) === String(id));
    if (idx === -1) return false;
    all.splice(idx, 1);
    this.saveAll(all);
    return true;
  }
  markShipped(id) {
    const all = this.loadAll();
    const idx = all.findIndex(o => String(o.id) === String(id));
    if (idx === -1) return false;
    if (all[idx].status === 'Shipped') return false;
    all[idx].status = 'Shipped';
    this.saveAll(all);
    return true;
  }
  updateOrder(updated) {
    const all = this.loadAll();
    const idx = all.findIndex(o => String(o.id) === String(updated.id));
    if (idx === -1) return false;
    all[idx] = updated;
    this.saveAll(all);
    return true;
  }
  static {
    this.ɵfac = function OrderService_Factory(t) {
      return new (t || OrderService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: OrderService,
      factory: OrderService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 7359:
/*!**************************************************!*\
  !*** ./src/app/core/services/product.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductService: () => (/* binding */ ProductService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 3942);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);


class ProductService {
  constructor() {
    this.realImages = ['assets/images/stridex-runner-22.png', 'assets/images/citywalk-casual-40.png', 'assets/images/aeroflex-trainer-62.png', 'assets/images/mountaingrip-boot-31.png', 'assets/images/comfortease-slipon-21.png', 'assets/images/urbansprint-sneaker-18.png', 'assets/images/flexlite-runner-37.png', 'assets/images/waveform-sandal-10.png'];
    this.products = [{
      id: 1,
      name: 'Trail Runner XT - Black',
      brand: 'ShoeVerse',
      category: 'Running',
      description: 'Durable trail running shoe with breathable mesh upper and multi-grip outsole.',
      price: 89.99,
      sizes: [7, 8, 9, 10, 11, 12],
      inStock: true,
      image: 'assets/images/stridex-runner-22.png',
      gender: 'men',
      discount: 0,
      isNew: false
    }, {
      id: 2,
      name: 'Tempo Glide - Blue',
      brand: 'StrideX',
      category: 'Running',
      description: 'Lightweight speed trainer with responsive foam for tempo sessions.',
      price: 119.99,
      sizes: [6, 7, 8, 9, 10, 11],
      inStock: true,
      image: 'assets/images/citywalk-casual-40.png',
      gender: 'men',
      discount: 10,
      isNew: false
    }, {
      id: 3,
      name: 'Everyday Flex - White',
      brand: 'StrideX',
      category: 'Casual',
      description: 'All-day comfort sneaker with breathable knit upper.',
      price: 99.99,
      sizes: [6, 7, 8, 9, 10, 11],
      inStock: true,
      image: 'assets/images/aeroflex-trainer-62.png',
      gender: 'unisex',
      discount: 0,
      isNew: true
    }, {
      id: 4,
      name: 'Summit Trek - Olive',
      brand: 'TerraStep',
      category: 'Hiking',
      description: 'Water-resistant hiking boot with Vibram® sole and ankle support.',
      price: 149.0,
      sizes: [8, 9, 10, 11, 12],
      inStock: true,
      image: 'assets/images/mountaingrip-boot-31.png',
      gender: 'men',
      discount: 15,
      isNew: false
    }, {
      id: 5,
      name: 'Urban Move - Blue',
      brand: 'CityWalk',
      category: 'Lifestyle',
      description: 'Minimalist street sneaker built for comfort and style.',
      price: 119.99,
      sizes: [6, 7, 8, 9, 10],
      inStock: true,
      image: 'assets/images/comfortease-slipon-21.png',
      gender: 'women',
      discount: 0,
      isNew: false
    },
    // sample generated products
    ...Array.from({
      length: 70
    }).map((_, i) => ({
      id: 6 + i,
      name: `Fusion Runner ${i + 1}`,
      brand: ['ShoeVerse', 'StrideX', 'TerraStep', 'PowerForm', 'CityWalk'][i % 5],
      category: ['Running', 'Training', 'Casual', 'Hiking', 'Lifestyle'][i % 5],
      description: 'High-performance footwear designed for comfort, grip, and modern style.',
      price: 79 + i % 5 * 10 + i % 3 * 5,
      sizes: [7, 8, 9, 10, 11],
      inStock: i % 8 !== 0,
      stock: i % 8 !== 0 ? 10 + i % 7 : 0,
      image: this.realImages[i % this.realImages.length],
      gender: i % 3 === 0 ? 'women' : i % 3 === 1 ? 'men' : 'unisex',
      discount: i % 10 === 0 ? 20 : 0,
      isNew: i % 7 === 0
    }))];
  }
  getAllProducts() {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.products);
  }
  getProductById(id) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.products.find(p => p.id == id));
  }
  getProduct(id) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.products.find(p => p.id == id));
  }
  getProductsByCategory(category) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.products.filter(p => (p.category || '').toLowerCase() === (category || '').toLowerCase()));
  }
  getProductsByBrand(brand) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.products.filter(p => (p.brand || '').toLowerCase() === (brand || '').toLowerCase()));
  }
  // Convert a File to base64 data URL
  fileToBase64(file) {
    return new rxjs__WEBPACK_IMPORTED_MODULE_1__.Observable(subscriber => {
      const reader = new FileReader();
      reader.onload = () => {
        subscriber.next(reader.result);
        subscriber.complete();
      };
      reader.onerror = err => subscriber.error(err);
      reader.readAsDataURL(file);
    });
  }
  addProduct(product) {
    const nextId = this.products.length ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      ...product,
      id: nextId
    };
    this.products = [newProduct, ...this.products];
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(newProduct);
  }
  updateProduct(updated) {
    this.products = this.products.map(p => p.id === updated.id ? {
      ...updated
    } : p);
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(updated);
  }
  deleteProduct(id) {
    this.products = this.products.filter(p => p.id !== id);
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(id);
  }
  static {
    this.ɵfac = function ProductService_Factory(t) {
      return new (t || ProductService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: ProductService,
      factory: ProductService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 476:
/*!*****************************************************!*\
  !*** ./src/app/core/services/size-guide.service.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SizeGuideService: () => (/* binding */ SizeGuideService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


class SizeGuideService {
  constructor() {
    this._open$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(false);
    this.open$ = this._open$.asObservable();
  }
  open() {
    this._open$.next(true);
  }
  close() {
    this._open$.next(false);
  }
  toggle() {
    this._open$.next(!this._open$.value);
  }
  static {
    this.ɵfac = function SizeGuideService_Factory(t) {
      return new (t || SizeGuideService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: SizeGuideService,
      factory: SizeGuideService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 3443:
/*!***********************************************!*\
  !*** ./src/app/core/services/user.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UsersService: () => (/* binding */ UsersService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


const USERS_KEY = 'sv_users';
const DEFAULT_ADMIN_EMAIL = 'admin@shoeverse.local';
class UsersService {
  constructor() {
    const raw = this.loadRaw();
    const cleaned = this.normalizeUsers(raw);
    // persist normalized shape at startup to avoid mixing shapes across app
    this.persistRaw(cleaned);
    this.usersSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(cleaned);
    this.users$ = this.usersSubject.asObservable();
    // ensure at least one admin exists
    this.ensureAdminExists();
  }
  /* ---------------------------
     Low-level storage helpers
     --------------------------- */
  loadRaw() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  /**
   * Persist a safe array of users (ensures union role and strings).
   * This writes the canonical shape to localStorage.
   */
  persistRaw(users) {
    const toSave = (users || []).map(u => ({
      id: String(u.id ?? ''),
      name: String(u.name ?? ''),
      email: String(u.email ?? ''),
      password: String(u.password ?? ''),
      role: u.role === 'admin' ? 'admin' : 'user'
    }));
    localStorage.setItem(USERS_KEY, JSON.stringify(toSave));
    // push to subject if initialized
    try {
      this.usersSubject?.next(toSave);
    } catch {}
  }
  /* ---------------------------
     Normalization
     --------------------------- */
  /**
   * Convert legacy/dirty shapes to canonical User[].
   */
  normalizeUsers(raw) {
    const arr = (raw || []).filter(Boolean);
    const normalized = arr.map((p, idx) => {
      const id = String(p?.id ?? p?._id ?? `u-${Date.now()}-${idx}`);
      const email = String(p?.email ?? p?.userEmail ?? '');
      const name = String(p?.name ?? p?.fullName ?? p?.displayName ?? '');
      const password = typeof p?.password === 'string' ? String(p.password) : String(p?.pwd ?? '');
      const roleVal = typeof p?.role === 'string' ? p.role.toLowerCase() : '';
      const role = roleVal === 'admin' ? 'admin' : 'user';
      return {
        id,
        name,
        email,
        password,
        role
      };
    });
    return normalized;
  }
  /* ---------------------------
     Public API
     --------------------------- */
  /**
   * Expose users observable
   */
  getUsers() {
    return this.users$;
  }
  /**
   * Snapshot current users
   */
  getSnapshot() {
    return this.usersSubject?.value ?? [];
  }
  /**
   * Add or update user (preserves password when updating unless provided).
   */
  addOrUpdateUser(user) {
    const users = [...this.getSnapshot()];
    const idx = users.findIndex(u => String(u.id) === String(user.id));
    const safe = {
      id: String(user.id),
      name: String(user.name ?? ''),
      email: String(user.email ?? ''),
      password: String(user.password ?? ''),
      role: user.role === 'admin' ? 'admin' : 'user'
    };
    if (idx === -1) {
      users.unshift(safe);
    } else {
      // merge but do not drop existing password if none provided
      const existing = users[idx];
      users[idx] = {
        ...existing,
        ...safe,
        password: safe.password || existing.password || ''
      };
    }
    this.persistRaw(users);
  }
  /**
   * Toggle admin role for a user.
   * Returns true when applied, false if blocked (e.g. would remove last admin or user not found).
   */
  toggleAdmin(id) {
    const users = [...this.getSnapshot()];
    const idx = users.findIndex(u => String(u.id) === String(id));
    if (idx === -1) return false;
    const target = users[idx];
    // if demoting and last admin -> block
    if (target.role === 'admin') {
      const adminCount = users.filter(u => u.role === 'admin').length;
      if (adminCount <= 1) return false;
    }
    const newRole = target.role === 'admin' ? 'user' : 'admin';
    users[idx] = {
      ...users[idx],
      role: newRole
    };
    this.persistRaw(users);
    return true;
  }
  /**
   * Delete a user by id.
   * Returns true when deleted, false if blocked (e.g. last admin or not found).
   */
  deleteUser(id) {
    const users = [...this.getSnapshot()];
    const idx = users.findIndex(u => String(u.id) === String(id));
    if (idx === -1) return false;
    const target = users[idx];
    if (target.role === 'admin') {
      const adminCount = users.filter(u => u.role === 'admin').length;
      if (adminCount <= 1) return false;
    }
    const updated = users.filter(u => String(u.id) !== String(id));
    this.persistRaw(updated);
    return true;
  }
  /**
   * Ensure at least one admin exists.
   * If none, promote default email if present, or create a default admin user.
   * Returns the admin user that exists or was created.
   */
  ensureAdminExists() {
    const users = [...this.getSnapshot()];
    const existing = users.find(u => u.role === 'admin');
    if (existing) return existing;
    // try to find default admin by email
    const found = users.find(u => (u.email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase());
    if (found) {
      const promoted = {
        ...found,
        role: 'admin'
      };
      const idx = users.findIndex(u => u.id === found.id);
      if (idx >= 0) users[idx] = promoted;
      this.persistRaw(users);
      return promoted;
    }
    // create a default admin
    const newAdmin = {
      id: 'u-admin-1',
      name: 'Meow ser',
      email: DEFAULT_ADMIN_EMAIL,
      password: 'admin123',
      role: 'admin'
    };
    this.persistRaw([newAdmin, ...users]);
    return newAdmin;
  }
  static {
    this.ɵfac = function UsersService_Factory(t) {
      return new (t || UsersService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: UsersService,
      factory: UsersService.ɵfac,
      providedIn: 'root'
    });
  }
}


/***/ }),

/***/ 4001:
/*!**************************************************************!*\
  !*** ./src/app/layouts/main-layout/about/about.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutComponent: () => (/* binding */ AboutComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

class AboutComponent {
  static {
    this.ɵfac = function AboutComponent_Factory(t) {
      return new (t || AboutComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: AboutComponent,
      selectors: [["app-about"]],
      decls: 2,
      vars: 0,
      template: function AboutComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "about works!");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
      },
      styles: ["/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhYm91dC5jb21wb25lbnQuc2NzcyJ9 */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0cy9tYWluLWxheW91dC9hYm91dC9hYm91dC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQ0EsZ0tBQWdLIiwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ }),

/***/ 1961:
/*!******************************************************************!*\
  !*** ./src/app/layouts/main-layout/contact/contact.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ContactComponent: () => (/* binding */ ContactComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);



function ContactComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 13)(1, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, " Thanks \u2014 your message was sent (demo). ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
class ContactComponent {
  constructor() {
    this.name = '';
    this.email = '';
    this.message = '';
    this.submitted = false;
  }
  submit() {
    // demo stub (no backend) — set submitted to true to show success UI
    this.submitted = true;
    // reset form fields after submit (small delay for UX)
    setTimeout(() => {
      this.name = '';
      this.email = '';
      this.message = '';
    }, 200);
    // in a real app, wire to API here
  }

  static {
    this.ɵfac = function ContactComponent_Factory(t) {
      return new (t || ContactComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ContactComponent,
      selectors: [["app-contact"]],
      decls: 25,
      vars: 4,
      consts: [[1, "contact-page"], [1, "max-w-3xl", "mx-auto", "px-6", "py-20"], [1, "contact-title", "text-3xl", "mb-4"], [1, "text-muted", "mb-6"], ["class", "mb-4 p-4 rounded surface-panel", 4, "ngIf"], [1, "contact-form", "space-y-4", "p-6", "surface-panel", 3, "ngSubmit"], [1, "block", "text-sm", "font-medium", "mb-1"], ["name", "name", "required", "", 1, "form-input", "w-full", 3, "ngModel", "ngModelChange"], ["name", "email", "type", "email", "required", "", 1, "form-input", "w-full", 3, "ngModel", "ngModelChange"], ["name", "message", "rows", "6", "required", "", 1, "form-textarea", "w-full", 3, "ngModel", "ngModelChange"], [1, "flex", "items-center", "gap-4"], ["type", "submit", 1, "btn", "btn-primary"], ["type", "button", 1, "btn", "btn-ghost", 3, "click"], [1, "mb-4", "p-4", "rounded", "surface-panel"], [1, "text-sm", 2, "color", "#0b1418", "font-weight", "700"]],
      template: function ContactComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "section", 0)(1, "div", 1)(2, "h1", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Contact Us");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Questions, partnership inquiries, or feedback \u2014 we\u2019re here to help.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, ContactComponent_div_6_Template, 3, 0, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "form", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngSubmit", function ContactComponent_Template_form_ngSubmit_7_listener() {
            return ctx.submit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div")(9, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function ContactComponent_Template_input_ngModelChange_11_listener($event) {
            return ctx.name = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div")(13, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function ContactComponent_Template_input_ngModelChange_15_listener($event) {
            return ctx.email = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "div")(17, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "Message");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "textarea", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function ContactComponent_Template_textarea_ngModelChange_19_listener($event) {
            return ctx.message = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "div", 10)(21, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Send Message");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ContactComponent_Template_button_click_23_listener() {
            ctx.name = "";
            ctx.email = "";
            return ctx.message = "";
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "Reset");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.submitted);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngModel", ctx.name);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngModel", ctx.email);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngModel", ctx.message);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgForm],
      styles: ["\n\n.contact-page[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, #050708, #091215);\n  color: #cbd5db;\n  min-height: 70vh;\n  padding-bottom: 40px;\n}\n.contact-page[_ngcontent-%COMP%]   .contact-title[_ngcontent-%COMP%] {\n  color: #fff;\n  font-weight: 800;\n  letter-spacing: -0.4px;\n}\n.contact-page[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%] {\n  color: rgba(203, 213, 219, 0.8);\n}\n.contact-page[_ngcontent-%COMP%]   .contact-form[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));\n  border: 1px solid rgba(255, 255, 255, 0.03);\n  border-radius: 12px;\n}\n.contact-page[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%], .contact-page[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {\n  background: rgba(10, 12, 14, 0.6);\n  border: 1px solid rgba(255, 255, 255, 0.04);\n  color: #fff;\n  padding: 10px 12px;\n  border-radius: 8px;\n  width: 100%;\n}\n.contact-page[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus, .contact-page[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  box-shadow: 0 8px 30px rgba(176, 39, 255, 0.06);\n  border-color: rgba(176, 39, 255, 0.6);\n}\n.contact-page[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #00E5FF, #B026FF);\n  color: #041014;\n  border: none;\n  font-weight: 700;\n  box-shadow: 0 12px 36px rgba(0, 229, 255, 0.06);\n  padding: 10px 14px;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.contact-page[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  filter: brightness(1.04);\n}\n.contact-page[_ngcontent-%COMP%]   .btn-ghost[_ngcontent-%COMP%] {\n  background: transparent;\n  color: #cbd5db;\n  border: 1px solid rgba(255, 255, 255, 0.04);\n  padding: 10px 12px;\n  border-radius: 10px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbnRhY3QuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsK0JBQUE7QUFFQTtFQUNFLHFEQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0VBQ0Esb0JBQUE7QUFBRjtBQUVFO0VBQ0UsV0FBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7QUFBSjtBQUdFO0VBQWMsK0JBQUE7QUFBaEI7QUFFRTtFQUNFLHlGQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtBQUFKO0FBR0U7RUFDRSxpQ0FBQTtFQUNBLDJDQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBREo7QUFHSTtFQUNFLGFBQUE7RUFDQSwrQ0FBQTtFQUNBLHFDQUFBO0FBRE47QUFLRTtFQUNFLG9EQUFBO0VBQ0EsY0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLCtDQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFISjtBQUtJO0VBQ0UsMkJBQUE7RUFDQSx3QkFBQTtBQUhOO0FBT0U7RUFDRSx1QkFBQTtFQUNBLGNBQUE7RUFDQSwyQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFMSiIsImZpbGUiOiJjb250YWN0LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogZGFyayBjb250YWN0IHBhZ2UgKHNjb3BlZCkgKi9cclxuXHJcbi5jb250YWN0LXBhZ2Uge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsICMwNTA3MDgsICMwOTEyMTUpO1xyXG4gIGNvbG9yOiAjY2JkNWRiO1xyXG4gIG1pbi1oZWlnaHQ6IDcwdmg7XHJcbiAgcGFkZGluZy1ib3R0b206IDQwcHg7XHJcblxyXG4gIC5jb250YWN0LXRpdGxlIHtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC40cHg7XHJcbiAgfVxyXG5cclxuICAudGV4dC1tdXRlZCB7IGNvbG9yOiByZ2JhKDIwMywyMTMsMjE5LDAuOCk7IH1cclxuXHJcbiAgLmNvbnRhY3QtZm9ybSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDIpLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDEpKTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLmZvcm0taW5wdXQsIC5mb3JtLXRleHRhcmVhIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTAsMTIsMTQsMC42KTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIHBhZGRpbmc6IDEwcHggMTJweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG5cclxuICAgICY6Zm9jdXMge1xyXG4gICAgICBvdXRsaW5lOiBub25lO1xyXG4gICAgICBib3gtc2hhZG93OiAwIDhweCAzMHB4IHJnYmEoMTc2LCAzOSwgMjU1LCAwLjA2KTtcclxuICAgICAgYm9yZGVyLWNvbG9yOiByZ2JhKDE3NiwgMzksIDI1NSwgMC42KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idG4tcHJpbWFyeSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsICMwMEU1RkYsICNCMDI2RkYpO1xyXG4gICAgY29sb3I6ICMwNDEwMTQ7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDM2cHggcmdiYSgwLDIyOSwyNTUsMC4wNik7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDE0cHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTNweCk7XHJcbiAgICAgIGZpbHRlcjogYnJpZ2h0bmVzcygxLjA0KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idG4tZ2hvc3Qge1xyXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgICBjb2xvcjogI2NiZDVkYjtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDEycHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIH1cclxufVxyXG4iXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0cy9tYWluLWxheW91dC9jb250YWN0L2NvbnRhY3QuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsK0JBQUE7QUFFQTtFQUNFLHFEQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0VBQ0Esb0JBQUE7QUFBRjtBQUVFO0VBQ0UsV0FBQTtFQUNBLGdCQUFBO0VBQ0Esc0JBQUE7QUFBSjtBQUdFO0VBQWMsK0JBQUE7QUFBaEI7QUFFRTtFQUNFLHlGQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtBQUFKO0FBR0U7RUFDRSxpQ0FBQTtFQUNBLDJDQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBREo7QUFHSTtFQUNFLGFBQUE7RUFDQSwrQ0FBQTtFQUNBLHFDQUFBO0FBRE47QUFLRTtFQUNFLG9EQUFBO0VBQ0EsY0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLCtDQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFISjtBQUtJO0VBQ0UsMkJBQUE7RUFDQSx3QkFBQTtBQUhOO0FBT0U7RUFDRSx1QkFBQTtFQUNBLGNBQUE7RUFDQSwyQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFMSjtBQUNBLHcxRkFBdzFGIiwic291cmNlc0NvbnRlbnQiOlsiLyogZGFyayBjb250YWN0IHBhZ2UgKHNjb3BlZCkgKi9cclxuXHJcbi5jb250YWN0LXBhZ2Uge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsICMwNTA3MDgsICMwOTEyMTUpO1xyXG4gIGNvbG9yOiAjY2JkNWRiO1xyXG4gIG1pbi1oZWlnaHQ6IDcwdmg7XHJcbiAgcGFkZGluZy1ib3R0b206IDQwcHg7XHJcblxyXG4gIC5jb250YWN0LXRpdGxlIHtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC40cHg7XHJcbiAgfVxyXG5cclxuICAudGV4dC1tdXRlZCB7IGNvbG9yOiByZ2JhKDIwMywyMTMsMjE5LDAuOCk7IH1cclxuXHJcbiAgLmNvbnRhY3QtZm9ybSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDIpLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDEpKTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLmZvcm0taW5wdXQsIC5mb3JtLXRleHRhcmVhIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTAsMTIsMTQsMC42KTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIHBhZGRpbmc6IDEwcHggMTJweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG5cclxuICAgICY6Zm9jdXMge1xyXG4gICAgICBvdXRsaW5lOiBub25lO1xyXG4gICAgICBib3gtc2hhZG93OiAwIDhweCAzMHB4IHJnYmEoMTc2LCAzOSwgMjU1LCAwLjA2KTtcclxuICAgICAgYm9yZGVyLWNvbG9yOiByZ2JhKDE3NiwgMzksIDI1NSwgMC42KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idG4tcHJpbWFyeSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsICMwMEU1RkYsICNCMDI2RkYpO1xyXG4gICAgY29sb3I6ICMwNDEwMTQ7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDM2cHggcmdiYSgwLDIyOSwyNTUsMC4wNik7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDE0cHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTNweCk7XHJcbiAgICAgIGZpbHRlcjogYnJpZ2h0bmVzcygxLjA0KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idG4tZ2hvc3Qge1xyXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgICBjb2xvcjogI2NiZDVkYjtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDEycHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ }),

/***/ 2489:
/*!************************************************************!*\
  !*** ./src/app/layouts/main-layout/home/home.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomeComponent: () => (/* binding */ HomeComponent)
/* harmony export */ });
/* harmony import */ var gsap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! gsap */ 9582);
/* harmony import */ var gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! gsap/ScrollTrigger */ 2393);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var src_app_core_services_product_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/core/services/product.service */ 7359);
/* harmony import */ var src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/core/services/size-guide.service */ 476);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _shared_components_size_guide_size_guide_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../shared/components/size-guide/size-guide.component */ 5683);









function HomeComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Loading featured products... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_36_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const p_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", p_r4.discount, "% OFF");
  }
}
function HomeComponent_div_36_div_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const p_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("$", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](2, 1, p_r4.price, "1.2-2"), "");
  }
}
const _c0 = function () {
  return [];
};
function HomeComponent_div_36_div_1_span_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const p_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"]((p_r4.sizes || _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](1, _c0)).join(", "));
  }
}
function HomeComponent_div_36_div_1_span_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "\u2014");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_36_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 27)(1, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HomeComponent_div_36_div_1_Template_div_click_1_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r13);
      const p_r4 = restoredCtx.$implicit;
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r12.gotoDetail(p_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 29)(3, "img", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("error", function HomeComponent_div_36_div_1_Template_img_error_3_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r13);
      const p_r4 = restoredCtx.$implicit;
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](p_r4.image = "assets/images/placeholder.png");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 31)(5, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](10, HomeComponent_div_36_div_1_span_10_Template, 2, 1, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, HomeComponent_div_36_div_1_span_13_Template, 3, 4, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, " Sizes: ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](16, HomeComponent_div_36_div_1_span_16_Template, 2, 2, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](17, HomeComponent_div_36_div_1_span_17_Template, 2, 0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const p_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", p_r4.image || "assets/images/placeholder.png", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"])("alt", p_r4.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](p_r4.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](p_r4.brand);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", p_r4.discount && p_r4.discount > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" $", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](12, 9, p_r4.price * (1 - (p_r4.discount || 0) / 100), "1.2-2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", p_r4.discount && p_r4.discount > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", p_r4.sizes && p_r4.sizes.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !p_r4.sizes || p_r4.sizes.length === 0);
  }
}
function HomeComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, HomeComponent_div_36_div_1_Template, 18, 12, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r1.filteredFeatured)("ngForTrackBy", ctx_r1.trackById);
  }
}
function HomeComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " No products match these filters. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
const _c1 = function () {
  return {
    gender: "men"
  };
};
const _c2 = function () {
  return {
    gender: "women"
  };
};
gsap__WEBPACK_IMPORTED_MODULE_4__["default"].registerPlugin(gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__["default"]);
class HomeComponent {
  constructor(productService, router, sizeGuide) {
    this.productService = productService;
    this.router = router;
    this.sizeGuide = sizeGuide;
    this.featured = [];
    this.loading = false;
    // filters (kept for UI but home shows the 6 featured)
    this.selectedGender = 'all';
    this.showOnlyOnSale = false;
    this.showOnlyNew = false;
    this.selectedSize = null;
  }
  ngOnInit() {
    this.loading = true;
    // Fetch products and pick the first 6 as featured (dynamic but deterministic)
    this.productService.getAllProducts().subscribe({
      next: list => {
        const arr = Array.isArray(list) ? list : [];
        // take first 6 (or fewer if not available)
        this.featured = arr.slice(0, 6).map(p => ({
          ...p,
          // keep properties safe even if product model doesn't have them
          gender: p.gender ?? 'unisex',
          discount: p.discount ?? 0,
          isNew: !!p.isNew,
          sizes: p.sizes ?? []
        }));
        this.loading = false;
      },
      error: err => {
        console.error('Failed to load featured products', err);
        this.featured = [];
        this.loading = false;
      }
    });
    // refresh ScrollTrigger on navigation end so animations restart correctly
    this.routerSub = this.router.events.subscribe(evt => {
      if (evt instanceof _angular_router__WEBPACK_IMPORTED_MODULE_6__.NavigationEnd) {
        setTimeout(() => gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__["default"].refresh(), 120);
      }
    });
  }
  ngAfterViewInit() {
    this.initScrollRotate();
  }
  ngOnDestroy() {
    this.routerSub?.unsubscribe();
    try {
      gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__["default"].getAll().forEach(t => t.kill());
    } catch {}
  }
  initScrollRotate() {
    const img = document.querySelector('.scroll-rotate-image');
    if (!img) return;
    // remove previous triggers for this section (defensive)
    gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__["default"].getAll().forEach(tr => {
      try {
        const trigger = tr.vars?.trigger;
        if (trigger && trigger.toString && trigger.toString().includes('#scroll-rotate')) tr.kill();
      } catch {}
    });
    gsap__WEBPACK_IMPORTED_MODULE_4__["default"].set(img, {
      rotate: 0
    });
    gsap__WEBPACK_IMPORTED_MODULE_4__["default"].to(img, {
      rotate: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: '#scroll-rotate',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  }
  // smooth scroll that respects header height (no double offsets)
  scrollToSection(sectionId) {
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
      setTimeout(() => gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_5__["default"].refresh(), 160);
    }, 60);
  }
  // navigation helpers
  gotoDetail(p) {
    const id = p?.id;
    if (id === undefined || id === null) return;
    const url = `/shop/${encodeURIComponent(String(id))}`;
    this.router.navigateByUrl(url).catch(err => console.error('Navigation to product failed', url, err));
  }
  trackById(index, item) {
    return item?.id ?? index;
  }
  // simple filter toggles (kept for UI consistency)
  setGender(g) {
    this.selectedGender = g;
  }
  toggleOnSale() {
    this.showOnlyOnSale = !this.showOnlyOnSale;
  }
  toggleNew() {
    this.showOnlyNew = !this.showOnlyNew;
  }
  selectSize(size) {
    this.selectedSize = size ?? null;
  }
  // filtered getter if you later want to filter the 6 on UI
  get filteredFeatured() {
    return this.featured.filter(p => {
      if (this.selectedGender !== 'all' && p.gender !== this.selectedGender) return false;
      if (this.showOnlyOnSale && (!p.discount || p.discount <= 0)) return false;
      if (this.showOnlyNew && !p.isNew) return false;
      if (this.selectedSize && (!p.sizes || !p.sizes.includes(this.selectedSize))) return false;
      return true;
    });
  }
  get newArrivals() {
    return this.featured.filter(p => !!p.isNew);
  }
  openSizeGuide() {
    this.sizeGuide.open();
  }
  static {
    this.ɵfac = function HomeComponent_Factory(t) {
      return new (t || HomeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_core_services_product_service__WEBPACK_IMPORTED_MODULE_0__.ProductService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_1__.SizeGuideService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: HomeComponent,
      selectors: [["app-home"]],
      decls: 39,
      vars: 7,
      consts: [["id", "hero", 1, "home-hero", "relative", "flex", "flex-col", "md:flex-row", "items-center", "justify-between", "px-8", "md:px-16", "lg:px-24", "py-10", "md:py-16", "overflow-hidden"], [1, "absolute", "bottom-0", "left-0", "translate-x-[-50%]", "w-72", "h-72", "accent-blob-1"], [1, "absolute", "top-6", "right-6", "w-56", "h-56", "accent-blob-2"], [1, "relative", "flex-1", "space-y-6", "text-center", "md:text-left", "hero-copy"], [1, "hero-title"], [1, "hero-title-accent"], [1, "hero-sub"], [1, "hero-ctas", "flex", "justify-center", "md:justify-start", "gap-4"], ["routerLink", "/shop", "role", "button", 1, "hero-cta-primary"], ["type", "button", 1, "hero-cta-secondary", 3, "click"], [1, "relative", "flex-1", "flex", "justify-center", "mt-8", "md:mt-0", "z-10", "hero-art"], ["aria-hidden", "true", 1, "art-frame"], [1, "art-glow"], [1, "gender-split-section"], ["role", "link", "tabindex", "0", 1, "gender-card", "men-card"], [1, "gender-overlay"], ["routerLink", "/shop", 1, "gender-btn", 3, "queryParams"], ["role", "link", "tabindex", "0", 1, "gender-card", "women-card"], ["id", "our-products", 1, "featured-products-section"], [1, "max-w-7xl", "mx-auto", "px-6", "lg:px-8"], [1, "section-title"], ["class", "text-muted py-10 text-center", 4, "ngIf"], ["class", "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8", 4, "ngIf"], ["class", "text-center py-10 text-muted", 4, "ngIf"], [1, "text-muted", "py-10", "text-center"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3", "gap-8"], ["class", "product-card-wrapper", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "product-card-wrapper"], ["role", "button", "tabindex", "0", 1, "product-card", 3, "click"], [1, "product-img"], ["loading", "lazy", 3, "src", "alt", "error"], [1, "product-info"], [1, "product-name"], [1, "product-brand"], [1, "product-price"], ["class", "sale-badge", 4, "ngIf"], ["class", "was-price", 4, "ngIf"], [1, "product-sizes"], [4, "ngIf"], [1, "sale-badge"], [1, "was-price"], [1, "text-center", "py-10", "text-muted"]],
      template: function HomeComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 3)(4, "h1", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, " Step Into ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Comfort");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "p", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, " Explore our latest collection of shoes designed for freedom, comfort, and style. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div", 7)(11, "a", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Shop Now");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HomeComponent_Template_button_click_13_listener() {
            return ctx.scrollToSection("our-products");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "Our Products");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "div", 10)(16, "div", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](17, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "section", 13)(19, "div", 14)(20, "div", 15)(21, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](22, "Men");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "a", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24, "Shop Men");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "div", 17)(26, "div", 15)(27, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28, "Women");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](29, "a", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](30, "Shop Women");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "section", 18)(32, "div", 19)(33, "h2", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34, "Our Products");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](35, HomeComponent_div_35_Template, 2, 0, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](36, HomeComponent_div_36_Template, 2, 2, "div", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](37, HomeComponent_div_37_Template, 2, 0, "div", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](38, "app-size-guide");
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("queryParams", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](5, _c1));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("queryParams", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](6, _c2));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.loading && (ctx.filteredFeatured == null ? null : ctx.filteredFeatured.length));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.loading && (!ctx.filteredFeatured || ctx.filteredFeatured.length === 0));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLink, _shared_components_size_guide_size_guide_component__WEBPACK_IMPORTED_MODULE_2__.SizeGuideComponent, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DecimalPipe],
      styles: ["@charset \"UTF-8\";\n\n\n\n\n\n\n.home-hero[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, rgba(8, 11, 13, 0.98), rgba(6, 8, 10, 0.98));\n  color: #dbeefd;\n  position: relative;\n  overflow: visible;\n  \n\n  \n\n  \n\n  \n\n\n\n  \n\n}\n.home-hero[_ngcontent-%COMP%]   .accent-blob-1[_ngcontent-%COMP%] {\n  background: radial-gradient(circle at 20% 30%, rgba(0, 229, 255, 0.035), transparent 25%), radial-gradient(circle at 85% 60%, rgba(176, 38, 255, 0.02), transparent 18%);\n  border-radius: 999px;\n  filter: blur(28px);\n  transform: translateY(20px);\n  pointer-events: none;\n  z-index: 0;\n}\n.home-hero[_ngcontent-%COMP%]   .accent-blob-2[_ngcontent-%COMP%] {\n  background: radial-gradient(circle at 50% 50%, rgba(176, 38, 255, 0.03), transparent 30%);\n  border-radius: 999px;\n  filter: blur(36px);\n  opacity: 0.7;\n  pointer-events: none;\n  z-index: 0;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-copy[_ngcontent-%COMP%] {\n  z-index: 5;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-title[_ngcontent-%COMP%] {\n  font-size: 2.75rem;\n  line-height: 1.02;\n  font-weight: 800;\n  color: #f5fbff;\n  margin: 0 0 6px 0;\n  letter-spacing: -0.6px;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-title-accent[_ngcontent-%COMP%] {\n  \n\n  background: linear-gradient(90deg, #00E5FF 0%, #B026FF 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n  font-weight: 900;\n  display: inline-block;\n  text-shadow: 0 6px 24px rgba(0, 229, 255, 0.03), 0 6px 24px rgba(176, 38, 255, 0.02);\n}\n.home-hero[_ngcontent-%COMP%]   .hero-sub[_ngcontent-%COMP%] {\n  color: rgba(219, 238, 253, 0.85);\n  max-width: 56ch;\n  margin-bottom: 14px;\n  font-size: 1.05rem;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-ctas[_ngcontent-%COMP%] {\n  z-index: 6;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-cta-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 12px 22px;\n  border-radius: 12px;\n  font-weight: 800;\n  font-size: 0.98rem;\n  color: #03121a;\n  text-decoration: none;\n  \n\n  background: linear-gradient(135deg, #00E5FF, #B026FF);\n  box-shadow: 0 12px 40px rgba(0, 229, 255, 0.06), 0 8px 30px rgba(176, 38, 255, 0.035), inset 0 -2px 6px rgba(0, 0, 0, 0.15);\n  transition: transform 180ms ease, filter 160ms ease, box-shadow 160ms ease;\n  border: none;\n  cursor: pointer;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-cta-primary[_ngcontent-%COMP%]:hover, .home-hero[_ngcontent-%COMP%]   .hero-cta-primary[_ngcontent-%COMP%]:focus {\n  transform: translateY(-4px);\n  filter: brightness(1.06);\n  box-shadow: 0 18px 60px rgba(0, 229, 255, 0.08), 0 12px 40px rgba(176, 38, 255, 0.06);\n}\n.home-hero[_ngcontent-%COMP%]   .hero-cta-secondary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 10px 18px;\n  border-radius: 12px;\n  font-weight: 700;\n  font-size: 0.95rem;\n  color: #dbeefd;\n  background: transparent;\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  transition: background 140ms ease, transform 140ms ease, box-shadow 140ms ease;\n  cursor: pointer;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-cta-secondary[_ngcontent-%COMP%]:hover, .home-hero[_ngcontent-%COMP%]   .hero-cta-secondary[_ngcontent-%COMP%]:focus {\n  background: rgba(255, 255, 255, 0.02);\n  transform: translateY(-3px);\n  box-shadow: 0 10px 30px rgba(0, 229, 255, 0.03);\n}\n.home-hero[_ngcontent-%COMP%]   .hero-img[_ngcontent-%COMP%] {\n  width: 420px;\n  max-width: 90%;\n  object-fit: contain;\n  z-index: 4;\n  transform-origin: center;\n  transition: transform 450ms cubic-bezier(0.2, 0.9, 0.3, 1), filter 350ms ease;\n  will-change: transform, filter;\n  \n\n  filter: drop-shadow(0 12px 30px rgba(0, 229, 255, 0.02)) drop-shadow(0 6px 18px rgba(176, 38, 255, 0.01));\n  \n\n  animation: _ngcontent-%COMP%_heroFloat 6s ease-in-out infinite alternate;\n}\n.home-hero[_ngcontent-%COMP%]   .hero-img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px) scale(1.06) rotate(-0.6deg);\n  filter: drop-shadow(0 18px 60px rgba(0, 229, 255, 0.06)) drop-shadow(0 10px 40px rgba(176, 38, 255, 0.03));\n}\n\n\n\n@keyframes _ngcontent-%COMP%_heroFloat {\n  0% {\n    transform: translateY(0) rotate(0deg) scale(1);\n  }\n  100% {\n    transform: translateY(-12px) rotate(-0.6deg) scale(1.02);\n  }\n}\n\n\n@media (max-width: 767px) {\n  .home-hero[_ngcontent-%COMP%] {\n    padding-left: 18px;\n    padding-right: 18px;\n  }\n  .home-hero[_ngcontent-%COMP%]   .hero-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n  .home-hero[_ngcontent-%COMP%]   .hero-img[_ngcontent-%COMP%] {\n    width: 300px;\n  }\n  .home-hero[_ngcontent-%COMP%]   .hero-sub[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n#hero[_ngcontent-%COMP%] {\n  background: url(\"/assets/images/hero-bg.png\") center/cover no-repeat;\n  background-attachment: fixed;\n  min-height: 75vh;\n}\n\n.hero-btn-primary[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #00e5ff, #b026ff);\n  color: #041014;\n  padding: 12px 28px;\n  border-radius: 10px;\n  font-weight: 700;\n  box-shadow: 0 8px 25px rgba(0, 229, 255, 0.25);\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n\n.hero-btn-primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px) scale(1.03);\n  box-shadow: 0 12px 40px rgba(0, 229, 255, 0.35);\n}\n\n.hero-btn-outline[_ngcontent-%COMP%] {\n  padding: 12px 28px;\n  border-radius: 10px;\n  border: 1px solid #2a2f35;\n  background: rgba(255, 255, 255, 0.05);\n  color: #dfe7f0;\n  font-weight: 600;\n  transition: background 0.25s, transform 0.25s;\n}\n\n.hero-btn-outline[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n  transform: translateY(-3px);\n}\n\n\n\n\n\n.scroll-rotate-wrapper[_ngcontent-%COMP%] {\n  height: 250vh; \n\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  position: relative;\n  padding: 0;\n}\n\n.scroll-rotate-inner[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 1300px;\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n@media (max-width: 768px) {\n  .scroll-rotate-inner[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 40px;\n  }\n}\n\n.scroll-rotate-image[_ngcontent-%COMP%] {\n  width: 450px;\n  position: sticky;\n  top: 20%;\n  transform-origin: center;\n  z-index: 2;\n}\n@media (max-width: 768px) {\n  .scroll-rotate-image[_ngcontent-%COMP%] {\n    width: 300px;\n  }\n}\n\n.scroll-rotate-text[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 60px;\n  z-index: 3;\n}\n.scroll-rotate-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  margin-bottom: 20px;\n}\n.scroll-rotate-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  color: #666;\n  max-width: 440px;\n  margin-bottom: 20px;\n}\n.scroll-rotate-text[_ngcontent-%COMP%]   .scroll-rotate-btn[_ngcontent-%COMP%] {\n  padding: 12px 28px;\n  background: black;\n  color: white;\n  border-radius: 8px;\n  font-weight: 600;\n  text-decoration: none;\n}\n.scroll-rotate-text[_ngcontent-%COMP%]   .scroll-rotate-btn[_ngcontent-%COMP%]:hover {\n  background: #222;\n}\n\n\n\n\n\n.gender-split-section[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  height: 80vh;\n}\n@media (max-width: 768px) {\n  .gender-split-section[_ngcontent-%COMP%] {\n    flex-direction: column;\n    height: auto;\n  }\n}\n\n.gender-card[_ngcontent-%COMP%] {\n  flex: 1;\n  background-size: cover;\n  background-position: center;\n  position: relative;\n  transition: 0.4s ease;\n}\n.gender-card[_ngcontent-%COMP%]:hover {\n  flex: 1.15;\n}\n\n.men-card[_ngcontent-%COMP%] {\n  background-image: url(\"/assets/images/mountaingrip-boot-31.png\");\n}\n\n.women-card[_ngcontent-%COMP%] {\n  background-image: url(\"/assets/images/comfortease-slipon-21.png\");\n}\n\n.gender-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 40px;\n  left: 40px;\n  color: #fff;\n}\n.gender-overlay[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  font-weight: 800;\n}\n.gender-overlay[_ngcontent-%COMP%]   .gender-btn[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 12px;\n  padding: 10px 26px;\n  border: 2px solid white;\n  border-radius: 6px;\n  color: white;\n  text-decoration: none;\n  font-weight: 600;\n}\n.gender-overlay[_ngcontent-%COMP%]   .gender-btn[_ngcontent-%COMP%]:hover {\n  background: white;\n  color: black;\n}\n\n\n\n\n\n.men-card[_ngcontent-%COMP%] {\n  background-image: linear-gradient(rgba(2, 6, 10, 0.45), rgba(2, 6, 10, 0.45)), url(\"/assets/images/men-cyber.png\");\n  background-position: center right;\n  background-size: cover;\n  transition: flex 360ms ease, transform 360ms ease;\n}\n\n.women-card[_ngcontent-%COMP%] {\n  background-image: linear-gradient(rgba(2, 6, 10, 0.45), rgba(2, 6, 10, 0.45)), url(\"/assets/images/women-cyber.png\");\n  background-position: center left;\n  background-size: cover;\n  transition: flex 360ms ease, transform 360ms ease;\n}\n\n\n\n.gender-overlay[_ngcontent-%COMP%] {\n  bottom: 36px;\n  left: 36px;\n  color: #fff;\n  text-shadow: 0 8px 28px rgba(0, 0, 0, 0.55);\n}\n.gender-overlay[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 3.2rem;\n  letter-spacing: -0.6px;\n  margin: 0;\n}\n.gender-overlay[_ngcontent-%COMP%]   .gender-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 14px;\n  padding: 12px 26px;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  background: rgba(0, 0, 0, 0.18);\n  color: #fff;\n  font-weight: 700;\n  transition: transform 160ms linear, background 160ms;\n}\n.gender-overlay[_ngcontent-%COMP%]   .gender-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  background: rgba(255, 255, 255, 0.92);\n  color: #000;\n}\n\n\n\n.gender-card[_ngcontent-%COMP%]:hover::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  border-radius: 0;\n  box-shadow: 0 30px 80px rgba(0, 229, 255, 0.06);\n  pointer-events: none;\n}\n\n\n\n@media (max-width: 768px) {\n  .gender-overlay[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 2.2rem;\n  }\n  .gender-overlay[_ngcontent-%COMP%]   .gender-btn[_ngcontent-%COMP%] {\n    padding: 10px 18px;\n  }\n}\n\n\n\n\n.product-card-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%] {\n  flex: 1;\n  background: #111418;\n  border-radius: 20px;\n  overflow: hidden;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 229, 255, 0.1), 0 12px 32px rgba(176, 39, 255, 0.06);\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 220px;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.08);\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%] {\n  padding: 1rem;\n  color: #e4e9ef;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%]   .product-name[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 1rem;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%]   .product-brand[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  opacity: 0.6;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%]   .product-price[_ngcontent-%COMP%] {\n  margin-top: 0.4rem;\n  font-size: 0.9rem;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%]   .product-price[_ngcontent-%COMP%]   .sale-badge[_ngcontent-%COMP%] {\n  background: #ff2965;\n  color: white;\n  padding: 2px 6px;\n  border-radius: 4px;\n  margin-right: 6px;\n  font-size: 0.75rem;\n}\n.product-card-wrapper[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]   .product-info[_ngcontent-%COMP%]   .product-price[_ngcontent-%COMP%]   .was-price[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  text-decoration: line-through;\n  font-size: 0.8rem;\n  margin-left: 4px;\n}\n\n\n\n\n\n\n\n\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 3rem !important; \n\n  font-weight: 900;\n  text-align: center;\n  margin-bottom: 2.5rem;\n  letter-spacing: -0.6px;\n  color: #f5fbff;\n}\n\n\n\n#our-products[_ngcontent-%COMP%] {\n  padding-top: 2rem;\n}\n#our-products[_ngcontent-%COMP%]   .product-card-wrapper[_ngcontent-%COMP%] {\n  background: transparent;\n}\n#our-products[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));\n  border: 1px solid rgba(255, 255, 255, 0.04);\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n#our-products[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 16px 50px rgba(0, 229, 255, 0.12);\n  border-color: rgba(0, 229, 255, 0.25);\n}\n#our-products[_ngcontent-%COMP%]   .product-img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transition: transform 0.3s ease;\n}\n#our-products[_ngcontent-%COMP%]   .product-card[_ngcontent-%COMP%]:hover   .product-img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImhvbWUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCLHNFQUFBO0FBRUEsa0NBQUE7QUFNQSxxQkFBQTtBQUNBO0VBQ0UsZ0ZBQUE7RUFDQSxjQU5ZO0VBT1osa0JBQUE7RUFDQSxpQkFBQTtFQUVBLDBDQUFBO0VBcUJBLHNCQUFBO0VBNEJBLFNBQUE7RUF3REE7O0dBQUE7RUFtQkEsOENBQUE7QUEzSEY7QUFBRTtFQUNFLHdLQUFBO0VBRUEsb0JBQUE7RUFDQSxrQkFBQTtFQUNBLDJCQUFBO0VBQ0Esb0JBQUE7RUFDQSxVQUFBO0FBQ0o7QUFDRTtFQUNFLHlGQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxvQkFBQTtFQUNBLFVBQUE7QUFDSjtBQUVFO0VBQWEsVUFBQTtBQUNmO0FBRUU7RUFDRSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsaUJBQUE7RUFDQSxzQkFBQTtBQUFKO0FBR0U7RUFDRSw4Q0FBQTtFQUNBLDREQUFBO0VBQ0EsNkJBQUE7RUFDQSxxQkFBQTtFQUNBLG9DQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUNBLG9GQUFBO0FBREo7QUFJRTtFQUNFLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFGSjtBQU1FO0VBQ0UsVUFBQTtBQUpKO0FBT0U7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxxQkFBQTtFQUVBLHlCQUFBO0VBQ0EscURBQUE7RUFDQSwySEFDRTtFQUdGLDBFQUFBO0VBQ0EsWUFBQTtFQUNBLGVBQUE7QUFUSjtBQVdFOztFQUVFLDJCQUFBO0VBQ0Esd0JBQUE7RUFDQSxxRkFDRTtBQVZOO0FBY0U7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBdEdVO0VBdUdWLHVCQUFBO0VBQ0EsMkNBQUE7RUFDQSw4RUFBQTtFQUNBLGVBQUE7QUFaSjtBQWNFOztFQUVFLHFDQUFBO0VBQ0EsMkJBQUE7RUFDQSwrQ0FBQTtBQVpKO0FBa0JFO0VBQ0UsWUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUNBLFVBQUE7RUFDQSx3QkFBQTtFQUNBLDZFQUFBO0VBQ0EsOEJBQUE7RUFFQSx5RUFBQTtFQUNBLHlHQUFBO0VBRUEsZ0NBQUE7RUFDQSxzREFBQTtBQWxCSjtBQXNCRTtFQUNFLHdEQUFBO0VBQ0EsMEdBQUE7QUFwQko7O0FBd0JBLDhDQUFBO0FBQ0E7RUFDRTtJQUFLLDhDQUFBO0VBcEJMO0VBcUJBO0lBQU8sd0RBQUE7RUFsQlA7QUFDRjtBQW9CQSxxQ0FBQTtBQUNBO0VBQ0U7SUFBYSxrQkFBQTtJQUFvQixtQkFBQTtFQWhCakM7RUFpQkE7SUFBeUIsZUFBQTtFQWR6QjtFQWVBO0lBQXVCLFlBQUE7RUFadkI7RUFhQTtJQUF1QixlQUFBO0VBVnZCO0FBQ0Y7QUFZQTtFQUNFLG9FQUFBO0VBQ0EsNEJBQUE7RUFDQSxnQkFBQTtBQVZGOztBQWFBO0VBQ0UscURBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsOENBQUE7RUFDQSx1REFBQTtBQVZGOztBQWFBO0VBQ0UsdUNBQUE7RUFDQSwrQ0FBQTtBQVZGOztBQWFBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLHlCQUFBO0VBQ0EscUNBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQVZGOztBQWFBO0VBQ0UscUNBQUE7RUFDQSwyQkFBQTtBQVZGOztBQWNBOztxQ0FBQTtBQUlHO0VBQ0MsYUFBQSxFQUFBLDJCQUFBO0VBQ0EsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFaSjs7QUFlRTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDhCQUFBO0FBWko7QUFjSTtFQVRGO0lBVUksc0JBQUE7SUFDQSxTQUFBO0VBWEo7QUFDRjs7QUFjRTtFQUNFLFlBQUE7RUFDQSxnQkFBQTtFQUNBLFFBQUE7RUFDQSx3QkFBQTtFQUNBLFVBQUE7QUFYSjtBQWFJO0VBUEY7SUFRSSxZQUFBO0VBVko7QUFDRjs7QUFhRTtFQUNFLE9BQUE7RUFDQSxhQUFBO0VBQ0EsVUFBQTtBQVZKO0FBWUk7RUFDRSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFWTjtBQWFJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0FBWE47QUFjSTtFQUNFLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBWk47QUFjTTtFQUNFLGdCQUFBO0FBWlI7O0FBa0JFOzttQ0FBQTtBQUlGO0VBQ0UsYUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBaEJGO0FBa0JFO0VBTEY7SUFNSSxzQkFBQTtJQUNBLFlBQUE7RUFmRjtBQUNGOztBQWtCQTtFQUNFLE9BQUE7RUFDQSxzQkFBQTtFQUNBLDJCQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQkFBQTtBQWZGO0FBaUJFO0VBQ0UsVUFBQTtBQWZKOztBQW1CQTtFQUNFLGdFQUFBO0FBaEJGOztBQW1CQTtFQUNFLGlFQUFBO0FBaEJGOztBQW1CQTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0FBaEJGO0FBa0JFO0VBQ0UsaUJBQUE7RUFDQSxnQkFBQTtBQWhCSjtBQW1CRTtFQUNFLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0VBQ0EscUJBQUE7RUFDQSxnQkFBQTtBQWpCSjtBQW1CSTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtBQWpCTjs7QUFzQkEsd0NBQUE7QUFDQSxzREFBQTtBQUNBO0VBQ0Usa0hBQUE7RUFFQSxpQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsaURBQUE7QUFwQkY7O0FBdUJBO0VBQ0Usb0hBQUE7RUFFQSxnQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsaURBQUE7QUFyQkY7O0FBd0JBLDRDQUFBO0FBQ0E7RUFDRSxZQUFBO0VBQ0EsVUFBQTtFQUNBLFdBQUE7RUFDQSwyQ0FBQTtBQXJCRjtBQXVCRTtFQUNFLGlCQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBckJKO0FBd0JFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsMkNBQUE7RUFDQSwrQkFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLG9EQUFBO0FBdEJKO0FBeUJFO0VBQ0UsMkJBQUE7RUFDQSxxQ0FBQTtFQUNBLFdBQUE7QUF2Qko7O0FBMkJBLHFDQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsZ0JBQUE7RUFDQSwrQ0FBQTtFQUNBLG9CQUFBO0FBeEJGOztBQTJCQSxvQkFBQTtBQUNBO0VBQ0U7SUFBcUIsaUJBQUE7RUF2QnJCO0VBd0JBO0lBQThCLGtCQUFBO0VBckI5QjtBQUNGO0FBdUJBLG9FQUFBO0FBQ0EsaUZBQUE7QUFDQTtFQUNFLGFBQUE7QUFyQkY7QUF1QkU7RUFDRSxPQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsdURBQUE7QUFyQko7QUF1Qkk7RUFDRSwyQkFBQTtFQUNBLG9GQUNFO0FBdEJSO0FBMEJJO0VBQ0UsV0FBQTtFQUNBLGFBQUE7RUFDQSxpQkFBQTtFQUNBLCtCQUFBO0FBeEJOO0FBMkJJO0VBQ0Usc0JBQUE7QUF6Qk47QUE0Qkk7RUFDRSxhQUFBO0VBQ0EsY0FBQTtBQTFCTjtBQTRCTTtFQUNFLGdCQUFBO0VBQ0EsZUFBQTtBQTFCUjtBQTRCTTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtBQTFCUjtBQTRCTTtFQUNFLGtCQUFBO0VBQ0EsaUJBQUE7QUExQlI7QUE0QlE7RUFDRSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQTFCVjtBQTZCUTtFQUNFLFlBQUE7RUFDQSw2QkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7QUEzQlY7O0FBaUNBLHlEQUFBO0FBRUEsMENBQUE7QUFDQSwyQ0FBQTtBQUdBLDJCQUFBO0FBQ0E7RUFDRSwwQkFBQSxFQUFBLHlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0Esc0JBQUE7RUFDQSxjQUFBO0FBakNGOztBQXFDQSxzQ0FBQTtBQUNBO0VBQ0UsaUJBQUE7QUFsQ0Y7QUFvQ0U7RUFDRSx1QkFBQTtBQWxDSjtBQXFDRTtFQUNFLG1CQUFBO0VBQ0EseUZBQUE7RUFDQSwyQ0FBQTtFQUNBLHVEQUFBO0FBbkNKO0FBcUNJO0VBQ0UsMkJBQUE7RUFDQSwrQ0FBQTtFQUNBLHFDQUFBO0FBbkNOO0FBdUNFO0VBQ0UsK0JBQUE7QUFyQ0o7QUF3Q0U7RUFDRSxzQkFBQTtBQXRDSiIsImZpbGUiOiJob21lLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogU2NvcGVkIGhvbWUgaGVybyBzdHlsZXMg4oCUIHNhZmUgYW5kIGZvY3VzZWQgdG8gdGhpcyBjb21wb25lbnQgb25seSAqL1xyXG5cclxuLyogQ29sb3IgdG9rZW5zIChjb21wb25lbnQgb25seSkgKi9cclxuJG5lb24tYmx1ZTogIzAwRTVGRjtcclxuJG5lb24tcHVycGxlOiAjQjAyNkZGO1xyXG4kbXV0ZWQtd2hpdGU6ICNkYmVlZmQ7XHJcbiRiZy1kYXJrLWhlcm86ICMwYjExMTQ7XHJcblxyXG4vKiBDb250YWluZXIgdHdlYWtzICovXHJcbi5ob21lLWhlcm8ge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoOCwxMSwxMywwLjk4KSwgcmdiYSg2LDgsMTAsMC45OCkpO1xyXG4gIGNvbG9yOiAkbXV0ZWQtd2hpdGU7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiB2aXNpYmxlO1xyXG5cclxuICAvKiBkZWNvcmF0aXZlIGFjY2VudCBibG9icyAodmVyeSBzdWJ0bGUpICovXHJcbiAgLmFjY2VudC1ibG9iLTEge1xyXG4gICAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCAyMCUgMzAlLCByZ2JhKCRuZW9uLWJsdWUsMC4wMzUpLCB0cmFuc3BhcmVudCAyNSUpLFxyXG4gICAgICAgICAgICAgICAgcmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCA4NSUgNjAlLCByZ2JhKCRuZW9uLXB1cnBsZSwwLjAyKSwgdHJhbnNwYXJlbnQgMTglKTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xyXG4gICAgZmlsdGVyOiBibHVyKDI4cHgpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDIwcHgpO1xyXG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XHJcbiAgICB6LWluZGV4OiAwO1xyXG4gIH1cclxuICAuYWNjZW50LWJsb2ItMiB7XHJcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDUwJSA1MCUsIHJnYmEoJG5lb24tcHVycGxlLDAuMDMpLCB0cmFuc3BhcmVudCAzMCUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogOTk5cHg7XHJcbiAgICBmaWx0ZXI6IGJsdXIoMzZweCk7XHJcbiAgICBvcGFjaXR5OiAwLjc7XHJcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgfVxyXG5cclxuICAuaGVyby1jb3B5IHsgei1pbmRleDogNTsgfVxyXG5cclxuICAvKiBUaXRsZSAvIHBhcmFncmFwaCAqL1xyXG4gIC5oZXJvLXRpdGxlIHtcclxuICAgIGZvbnQtc2l6ZTogMi43NXJlbTtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjAyO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGNvbG9yOiAjZjVmYmZmO1xyXG4gICAgbWFyZ2luOiAwIDAgNnB4IDA7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuNnB4O1xyXG4gIH1cclxuXHJcbiAgLmhlcm8tdGl0bGUtYWNjZW50IHtcclxuICAgIC8qIGdyYWRpZW50IGNsaXBwZWQgdGV4dCBmb3IgYSBuZW9uIGJpLWNvbG9yICovXHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsICRuZW9uLWJsdWUgMCUsICRuZW9uLXB1cnBsZSAxMDAlKTtcclxuICAgIC13ZWJraXQtYmFja2dyb3VuZC1jbGlwOiB0ZXh0O1xyXG4gICAgYmFja2dyb3VuZC1jbGlwOiB0ZXh0O1xyXG4gICAgLXdlYmtpdC10ZXh0LWZpbGwtY29sb3I6IHRyYW5zcGFyZW50O1xyXG4gICAgZm9udC13ZWlnaHQ6IDkwMDtcclxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcclxuICAgIHRleHQtc2hhZG93OiAwIDZweCAyNHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wMyksIDAgNnB4IDI0cHggcmdiYSgkbmVvbi1wdXJwbGUsIDAuMDIpO1xyXG4gIH1cclxuXHJcbiAgLmhlcm8tc3ViIHtcclxuICAgIGNvbG9yOiByZ2JhKCRtdXRlZC13aGl0ZSwgMC44NSk7XHJcbiAgICBtYXgtd2lkdGg6IDU2Y2g7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNHB4O1xyXG4gICAgZm9udC1zaXplOiAxLjA1cmVtO1xyXG4gIH1cclxuXHJcbiAgLyogQ1RBcyAqL1xyXG4gIC5oZXJvLWN0YXMge1xyXG4gICAgei1pbmRleDogNjtcclxuICB9XHJcblxyXG4gIC5oZXJvLWN0YS1wcmltYXJ5IHtcclxuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgcGFkZGluZzogMTJweCAyMnB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBmb250LXNpemU6IDAuOThyZW07XHJcbiAgICBjb2xvcjogIzAzMTIxYTtcclxuICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuXHJcbiAgICAvKiBuZW9uIGdyYWRpZW50ICsgZ2xvdyAqL1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgJG5lb24tYmx1ZSwgJG5lb24tcHVycGxlKTtcclxuICAgIGJveC1zaGFkb3c6XHJcbiAgICAgIDAgMTJweCA0MHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wNiksXHJcbiAgICAgIDAgOHB4IDMwcHggcmdiYSgkbmVvbi1wdXJwbGUsIDAuMDM1KSxcclxuICAgICAgaW5zZXQgMCAtMnB4IDZweCByZ2JhKDAsMCwwLDAuMTUpO1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE4MG1zIGVhc2UsIGZpbHRlciAxNjBtcyBlYXNlLCBib3gtc2hhZG93IDE2MG1zIGVhc2U7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgfVxyXG4gIC5oZXJvLWN0YS1wcmltYXJ5OmhvdmVyLFxyXG4gIC5oZXJvLWN0YS1wcmltYXJ5OmZvY3VzIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNHB4KTtcclxuICAgIGZpbHRlcjogYnJpZ2h0bmVzcygxLjA2KTtcclxuICAgIGJveC1zaGFkb3c6XHJcbiAgICAgIDAgMThweCA2MHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wOCksXHJcbiAgICAgIDAgMTJweCA0MHB4IHJnYmEoJG5lb24tcHVycGxlLCAwLjA2KTtcclxuICB9XHJcblxyXG4gIC5oZXJvLWN0YS1zZWNvbmRhcnkge1xyXG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDE4cHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcclxuICAgIGNvbG9yOiAkbXV0ZWQtd2hpdGU7XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNik7XHJcbiAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDE0MG1zIGVhc2UsIHRyYW5zZm9ybSAxNDBtcyBlYXNlLCBib3gtc2hhZG93IDE0MG1zIGVhc2U7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgfVxyXG4gIC5oZXJvLWN0YS1zZWNvbmRhcnk6aG92ZXIsXHJcbiAgLmhlcm8tY3RhLXNlY29uZGFyeTpmb2N1cyB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDIpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMHB4IDMwcHggcmdiYSgkbmVvbi1ibHVlLCAwLjAzKTtcclxuICB9XHJcblxyXG4gIC8qIEhFUk8gSU1BR0UgYW5pbWF0aW9uOiBnZW50bGUgZmxvYXQgKyBhdXRvIFwiaG92ZXJcIiBsaWZ0LlxyXG4gICAgIFNjb3BlZCB0byAuaG9tZS1oZXJvIHRvIGF2b2lkIGFmZmVjdGluZyBvdGhlciBpbWFnZXMuXHJcbiAgKi9cclxuICAuaGVyby1pbWcge1xyXG4gICAgd2lkdGg6IDQyMHB4O1xyXG4gICAgbWF4LXdpZHRoOiA5MCU7XHJcbiAgICBvYmplY3QtZml0OiBjb250YWluO1xyXG4gICAgei1pbmRleDogNDtcclxuICAgIHRyYW5zZm9ybS1vcmlnaW46IGNlbnRlcjtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSA0NTBtcyBjdWJpYy1iZXppZXIoLjIsLjksLjMsMSksIGZpbHRlciAzNTBtcyBlYXNlO1xyXG4gICAgd2lsbC1jaGFuZ2U6IHRyYW5zZm9ybSwgZmlsdGVyO1xyXG5cclxuICAgIC8qIHN1YnRsZSBuZW9uIHJpbSB1c2luZyBkcm9wLXNoYWRvdyAoZG9lc24ndCByZXF1aXJlIGV4dGVybmFsIGZpbHRlcnMpICovXHJcbiAgICBmaWx0ZXI6IGRyb3Atc2hhZG93KDAgMTJweCAzMHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wMikpIGRyb3Atc2hhZG93KDAgNnB4IDE4cHggcmdiYSgkbmVvbi1wdXJwbGUsIDAuMDEpKTtcclxuXHJcbiAgICAvKiBmbG9hdCBhbmltYXRpb24gKGF1dG8tcGxheSkgKi9cclxuICAgIGFuaW1hdGlvbjogaGVyb0Zsb2F0IDZzIGVhc2UtaW4tb3V0IGluZmluaXRlIGFsdGVybmF0ZTtcclxuICB9XHJcblxyXG4gIC8qIEhvdmVyIChtYW51YWwgaG92ZXIgYWxzbyBnaXZlcyBleHRyYSBwb3ApICovXHJcbiAgLmhlcm8taW1nOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMTBweCkgc2NhbGUoMS4wNikgcm90YXRlKC0wLjZkZWcpO1xyXG4gICAgZmlsdGVyOiBkcm9wLXNoYWRvdygwIDE4cHggNjBweCByZ2JhKCRuZW9uLWJsdWUsIDAuMDYpKSBkcm9wLXNoYWRvdygwIDEwcHggNDBweCByZ2JhKCRuZW9uLXB1cnBsZSwgMC4wMykpO1xyXG4gIH1cclxufVxyXG5cclxuLyogS2V5ZnJhbWVzIG9ubHkgdXNlZCBpbnNpZGUgdGhpcyBjb21wb25lbnQgKi9cclxuQGtleWZyYW1lcyBoZXJvRmxvYXQge1xyXG4gIDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApIHJvdGF0ZSgwZGVnKSBzY2FsZSgxKTsgfVxyXG4gIDEwMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTEycHgpIHJvdGF0ZSgtMC42ZGVnKSBzY2FsZSgxLjAyKTsgfVxyXG59XHJcblxyXG4vKiBFbnN1cmUgbW9iaWxlIHNpemluZyBmZWVscyByaWdodCAqL1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY3cHgpIHtcclxuICAuaG9tZS1oZXJvIHsgcGFkZGluZy1sZWZ0OiAxOHB4OyBwYWRkaW5nLXJpZ2h0OiAxOHB4OyB9XHJcbiAgLmhvbWUtaGVybyAuaGVyby10aXRsZSB7IGZvbnQtc2l6ZTogMnJlbTsgfVxyXG4gIC5ob21lLWhlcm8gLmhlcm8taW1nIHsgd2lkdGg6IDMwMHB4OyB9XHJcbiAgLmhvbWUtaGVybyAuaGVyby1zdWIgeyBmb250LXNpemU6IDFyZW07IH1cclxufVxyXG5cclxuI2hlcm8ge1xyXG4gIGJhY2tncm91bmQ6IHVybCgnL2Fzc2V0cy9pbWFnZXMvaGVyby1iZy5wbmcnKSBjZW50ZXIvY292ZXIgbm8tcmVwZWF0O1xyXG4gIGJhY2tncm91bmQtYXR0YWNobWVudDogZml4ZWQ7XHJcbiAgbWluLWhlaWdodDogNzV2aDtcclxufVxyXG5cclxuLmhlcm8tYnRuLXByaW1hcnkge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwMGU1ZmYsICNiMDI2ZmYpO1xyXG4gIGNvbG9yOiAjMDQxMDE0O1xyXG4gIHBhZGRpbmc6IDEycHggMjhweDtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgYm94LXNoYWRvdzogMCA4cHggMjVweCByZ2JhKDAsMjI5LDI1NSwwLjI1KTtcclxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjI1cyBlYXNlLCBib3gtc2hhZG93IC4yNXMgZWFzZTtcclxufVxyXG5cclxuLmhlcm8tYnRuLXByaW1hcnk6aG92ZXIge1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtM3B4KSBzY2FsZSgxLjAzKTtcclxuICBib3gtc2hhZG93OiAwIDEycHggNDBweCByZ2JhKDAsMjI5LDI1NSwwLjM1KTtcclxufVxyXG5cclxuLmhlcm8tYnRuLW91dGxpbmUge1xyXG4gIHBhZGRpbmc6IDEycHggMjhweDtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkICMyYTJmMzU7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjA1KTtcclxuICBjb2xvcjogI2RmZTdmMDtcclxuICBmb250LXdlaWdodDogNjAwO1xyXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgLjI1cywgdHJhbnNmb3JtIC4yNXM7XHJcbn1cclxuXHJcbi5oZXJvLWJ0bi1vdXRsaW5lOmhvdmVyIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMTIpO1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtM3B4KTtcclxufVxyXG5cclxuXHJcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgIFNDUk9MTCBST1RBVEUgU0VDVElPTlxyXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xyXG5cclxuICAgLnNjcm9sbC1yb3RhdGUtd3JhcHBlciB7XHJcbiAgICBoZWlnaHQ6IDI1MHZoOyAgICAgICAgICAgICAgICAgICAvKiBsb25nIHNjcm9sbCB0byBhbmltYXRlICovXHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgcGFkZGluZzogMDtcclxuICB9XHJcbiAgXHJcbiAgLnNjcm9sbC1yb3RhdGUtaW5uZXIge1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBtYXgtd2lkdGg6IDEzMDBweDtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgXHJcbiAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgICAgZ2FwOiA0MHB4O1xyXG4gICAgfVxyXG4gIH1cclxuICBcclxuICAuc2Nyb2xsLXJvdGF0ZS1pbWFnZSB7XHJcbiAgICB3aWR0aDogNDUwcHg7XHJcbiAgICBwb3NpdGlvbjogc3RpY2t5O1xyXG4gICAgdG9wOiAyMCU7XHJcbiAgICB0cmFuc2Zvcm0tb3JpZ2luOiBjZW50ZXI7XHJcbiAgICB6LWluZGV4OiAyO1xyXG4gIFxyXG4gICAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgICAgIHdpZHRoOiAzMDBweDtcclxuICAgIH1cclxuICB9XHJcbiAgXHJcbiAgLnNjcm9sbC1yb3RhdGUtdGV4dCB7XHJcbiAgICBmbGV4OiAxO1xyXG4gICAgcGFkZGluZzogNjBweDtcclxuICAgIHotaW5kZXg6IDM7XHJcbiAgXHJcbiAgICBoMiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMi40cmVtO1xyXG4gICAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gICAgfVxyXG4gIFxyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMXJlbTtcclxuICAgICAgY29sb3I6ICM2NjY7XHJcbiAgICAgIG1heC13aWR0aDogNDQwcHg7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICB9XHJcbiAgXHJcbiAgICAuc2Nyb2xsLXJvdGF0ZS1idG4ge1xyXG4gICAgICBwYWRkaW5nOiAxMnB4IDI4cHg7XHJcbiAgICAgIGJhY2tncm91bmQ6IGJsYWNrO1xyXG4gICAgICBjb2xvcjogd2hpdGU7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG4gIFxyXG4gICAgICAmOmhvdmVyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kOiAjMjIyO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG5cclxuICAvKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICBNRU4gLyBXT01FTiBTUExJVCBTRUNUSU9OXHJcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXHJcblxyXG4uZ2VuZGVyLXNwbGl0LXNlY3Rpb24ge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgaGVpZ2h0OiA4MHZoO1xyXG5cclxuICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBoZWlnaHQ6IGF1dG87XHJcbiAgfVxyXG59XHJcblxyXG4uZ2VuZGVyLWNhcmQge1xyXG4gIGZsZXg6IDE7XHJcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHRyYW5zaXRpb246IC40cyBlYXNlO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGZsZXg6IDEuMTU7XHJcbiAgfVxyXG59XHJcblxyXG4ubWVuLWNhcmQge1xyXG4gIGJhY2tncm91bmQtaW1hZ2U6IHVybCgnL2Fzc2V0cy9pbWFnZXMvbW91bnRhaW5ncmlwLWJvb3QtMzEucG5nJyk7XHJcbn1cclxuXHJcbi53b21lbi1jYXJkIHtcclxuICBiYWNrZ3JvdW5kLWltYWdlOiB1cmwoJy9hc3NldHMvaW1hZ2VzL2NvbWZvcnRlYXNlLXNsaXBvbi0yMS5wbmcnKTtcclxufVxyXG5cclxuLmdlbmRlci1vdmVybGF5IHtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgYm90dG9tOiA0MHB4O1xyXG4gIGxlZnQ6IDQwcHg7XHJcbiAgY29sb3I6ICNmZmY7XHJcblxyXG4gIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMi44cmVtO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICB9XHJcblxyXG4gIC5nZW5kZXItYnRuIHtcclxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcclxuICAgIG1hcmdpbi10b3A6IDEycHg7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDI2cHg7XHJcbiAgICBib3JkZXI6IDJweCBzb2xpZCB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDZweDtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcblxyXG4gICAgJjpob3ZlciB7XHJcbiAgICAgIGJhY2tncm91bmQ6IHdoaXRlO1xyXG4gICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4vKiA9PT0gY3liZXJwdW5rIE1FTi9XT01FTiBpbWFnZXJ5ID09PSAqL1xyXG4vKiBVc2UgdGhlIGltYWdlIGZpbGVzIHlvdSBwbGFjZWQgaW50byBhc3NldHMvaW1hZ2VzICovXHJcbi5tZW4tY2FyZCB7XHJcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHJnYmEoMiw2LDEwLDAuNDUpLCByZ2JhKDIsNiwxMCwwLjQ1KSksXHJcbiAgICAgICAgICAgICAgICAgICAgdXJsKCcvYXNzZXRzL2ltYWdlcy9tZW4tY3liZXIucG5nJyk7XHJcbiAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyIHJpZ2h0O1xyXG4gIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgdHJhbnNpdGlvbjogZmxleCAzNjBtcyBlYXNlLCB0cmFuc2Zvcm0gMzYwbXMgZWFzZTtcclxufVxyXG5cclxuLndvbWVuLWNhcmQge1xyXG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChyZ2JhKDIsNiwxMCwwLjQ1KSwgcmdiYSgyLDYsMTAsMC40NSkpLFxyXG4gICAgICAgICAgICAgICAgICAgIHVybCgnL2Fzc2V0cy9pbWFnZXMvd29tZW4tY3liZXIucG5nJyk7XHJcbiAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyIGxlZnQ7XHJcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICB0cmFuc2l0aW9uOiBmbGV4IDM2MG1zIGVhc2UsIHRyYW5zZm9ybSAzNjBtcyBlYXNlO1xyXG59XHJcblxyXG4vKiBvdmVybGF5IHN0eWxlIHR3ZWFrIGZvciBiZXR0ZXIgY29udHJhc3QgKi9cclxuLmdlbmRlci1vdmVybGF5IHtcclxuICBib3R0b206IDM2cHg7XHJcbiAgbGVmdDogMzZweDtcclxuICBjb2xvcjogI2ZmZjtcclxuICB0ZXh0LXNoYWRvdzogMCA4cHggMjhweCByZ2JhKDAsMCwwLDAuNTUpO1xyXG5cclxuICBoMiB7XHJcbiAgICBmb250LXNpemU6IDMuMnJlbTtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC42cHg7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgfVxyXG5cclxuICAuZ2VuZGVyLWJ0biB7XHJcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIG1hcmdpbi10b3A6IDE0cHg7XHJcbiAgICBwYWRkaW5nOiAxMnB4IDI2cHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMTIpO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLDAsMCwwLjE4KTtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAxNjBtcyBsaW5lYXIsIGJhY2tncm91bmQgMTYwbXM7XHJcbiAgfVxyXG5cclxuICAuZ2VuZGVyLWJ0bjpob3ZlciB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTRweCk7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuOTIpO1xyXG4gICAgY29sb3I6ICMwMDA7XHJcbiAgfVxyXG59XHJcblxyXG4vKiBzdWJ0bGUgYWNjZW50IG5lb24gcmltcyBvbiBob3ZlciAqL1xyXG4uZ2VuZGVyLWNhcmQ6aG92ZXI6OmFmdGVyIHtcclxuICBjb250ZW50OiAnJztcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgaW5zZXQ6IDA7XHJcbiAgYm9yZGVyLXJhZGl1czogMDtcclxuICBib3gtc2hhZG93OiAwIDMwcHggODBweCByZ2JhKDAsMjI5LDI1NSwwLjA2KTtcclxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxufVxyXG5cclxuLyogc21hbGxlciBzY3JlZW5zICovXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC5nZW5kZXItb3ZlcmxheSBoMiB7IGZvbnQtc2l6ZTogMi4ycmVtOyB9XHJcbiAgLmdlbmRlci1vdmVybGF5IC5nZW5kZXItYnRuIHsgcGFkZGluZzogMTBweCAxOHB4OyB9XHJcbn1cclxuXHJcbi8qIG90aGVyIHBpZWNlcyBhbHJlYWR5IGluY2x1ZGVkIGVhcmxpZXIgaW4geW91ciBzY3NzIHJlbWFpbiB2YWxpZCAqL1xyXG4vKiBpZiB5b3UgYXBwZW5kZWQgdGhlc2UgYmxvY2tzIHRoZSBzcGxpdCB3aWxsIGFkb3B0IHRoZSBuZW9uIGJhY2tncm91bmQgaW1hZ2VzICovXHJcbi5wcm9kdWN0LWNhcmQtd3JhcHBlciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuXHJcbiAgLnByb2R1Y3QtY2FyZCB7XHJcbiAgICBmbGV4OiAxO1xyXG4gICAgYmFja2dyb3VuZDogIzExMTQxODtcclxuICAgIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4yNXMgZWFzZSwgYm94LXNoYWRvdyAuMjVzIGVhc2U7XHJcblxyXG4gICAgJjpob3ZlciB7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNnB4KTtcclxuICAgICAgYm94LXNoYWRvdzpcclxuICAgICAgICAwIDEycHggMzJweCByZ2JhKDAsMjI5LDI1NSwwLjEwKSxcclxuICAgICAgICAwIDEycHggMzJweCByZ2JhKDE3NiwzOSwyNTUsMC4wNik7XHJcbiAgICB9XHJcblxyXG4gICAgLnByb2R1Y3QtaW1nIGltZyB7XHJcbiAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgICBoZWlnaHQ6IDIyMHB4O1xyXG4gICAgICBvYmplY3QtZml0OiBjb3ZlcjtcclxuICAgICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4zcyBlYXNlO1xyXG4gICAgfVxyXG5cclxuICAgICY6aG92ZXIgaW1nIHtcclxuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcclxuICAgIH1cclxuXHJcbiAgICAucHJvZHVjdC1pbmZvIHtcclxuICAgICAgcGFkZGluZzogMXJlbTtcclxuICAgICAgY29sb3I6ICNlNGU5ZWY7XHJcblxyXG4gICAgICAucHJvZHVjdC1uYW1lIHtcclxuICAgICAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMXJlbTtcclxuICAgICAgfVxyXG4gICAgICAucHJvZHVjdC1icmFuZCB7XHJcbiAgICAgICAgZm9udC1zaXplOiAuOHJlbTtcclxuICAgICAgICBvcGFjaXR5OiAuNjtcclxuICAgICAgfVxyXG4gICAgICAucHJvZHVjdC1wcmljZSB7XHJcbiAgICAgICAgbWFyZ2luLXRvcDogLjRyZW07XHJcbiAgICAgICAgZm9udC1zaXplOiAuOXJlbTtcclxuXHJcbiAgICAgICAgLnNhbGUtYmFkZ2Uge1xyXG4gICAgICAgICAgYmFja2dyb3VuZDogI2ZmMjk2NTtcclxuICAgICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgICAgIHBhZGRpbmc6IDJweCA2cHg7XHJcbiAgICAgICAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICAgICAgICBtYXJnaW4tcmlnaHQ6IDZweDtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogLjc1cmVtO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLndhcy1wcmljZSB7XHJcbiAgICAgICAgICBvcGFjaXR5OiAuNTtcclxuICAgICAgICAgIHRleHQtZGVjb3JhdGlvbjogbGluZS10aHJvdWdoO1xyXG4gICAgICAgICAgZm9udC1zaXplOiAuOHJlbTtcclxuICAgICAgICAgIG1hcmdpbi1sZWZ0OiA0cHg7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcbi8qIHNyYy9hcHAvbGF5b3V0cy9tYWluLWxheW91dC9ob21lL2hvbWUuY29tcG9uZW50LnNjc3MgKi9cclxuXHJcbi8qIC0tLSBIRVJPIFNFQ1RJT04gKG5vIGNoYW5nZSBoZXJlKSAtLS0gKi9cclxuLyogKHlvdXIgZXhpc3RpbmcgaGVybyBjb2RlIHN0YXlzIGludGFjdCkgKi9cclxuXHJcblxyXG4vKiAtLS0gU0VDVElPTiBUSVRMRVMgLS0tICovXHJcbi5zZWN0aW9uLXRpdGxlIHtcclxuICBmb250LXNpemU6IDNyZW0gIWltcG9ydGFudDsgICAgICAvKiDwn5SlIExhcmdlciwgaW1wYWN0ZnVsICovXHJcbiAgZm9udC13ZWlnaHQ6IDkwMDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWFyZ2luLWJvdHRvbTogMi41cmVtO1xyXG4gIGxldHRlci1zcGFjaW5nOiAtMC42cHg7XHJcbiAgY29sb3I6ICNmNWZiZmY7XHJcbn1cclxuXHJcblxyXG4vKiAtLS0gT1VSIFBST0RVQ1RTIEdSSUQgU1BBQ0lORyAtLS0gKi9cclxuI291ci1wcm9kdWN0cyB7XHJcbiAgcGFkZGluZy10b3A6IDJyZW07XHJcblxyXG4gIC5wcm9kdWN0LWNhcmQtd3JhcHBlciB7XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICB9XHJcblxyXG4gIC5wcm9kdWN0LWNhcmQge1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMjU1LDI1NSwyNTUsMC4wMiksIHJnYmEoMjU1LDI1NSwyNTUsMC4wMSkpO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA0KTtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMjVzIGVhc2UsIGJveC1zaGFkb3cgLjI1cyBlYXNlO1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCk7XHJcbiAgICAgIGJveC1zaGFkb3c6IDAgMTZweCA1MHB4IHJnYmEoMCwgMjI5LCAyNTUsIDAuMTIpO1xyXG4gICAgICBib3JkZXItY29sb3I6IHJnYmEoMCwyMjksMjU1LDAuMjUpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnByb2R1Y3QtaW1nIGltZyB7XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGVhc2U7XHJcbiAgfVxyXG5cclxuICAucHJvZHVjdC1jYXJkOmhvdmVyIC5wcm9kdWN0LWltZyBpbWcge1xyXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxLjA1KTtcclxuICB9XHJcbn1cclxuIl19 */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbGF5b3V0cy9tYWluLWxheW91dC9ob21lL2hvbWUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCLHNFQUFBO0FBRUEsa0NBQUE7QUFNQSxxQkFBQTtBQUNBO0VBQ0UsZ0ZBQUE7RUFDQSxjQU5ZO0VBT1osa0JBQUE7RUFDQSxpQkFBQTtFQUVBLDBDQUFBO0VBcUJBLHNCQUFBO0VBNEJBLFNBQUE7RUF3REE7O0dBQUE7RUFtQkEsOENBQUE7QUEzSEY7QUFBRTtFQUNFLHdLQUFBO0VBRUEsb0JBQUE7RUFDQSxrQkFBQTtFQUNBLDJCQUFBO0VBQ0Esb0JBQUE7RUFDQSxVQUFBO0FBQ0o7QUFDRTtFQUNFLHlGQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxvQkFBQTtFQUNBLFVBQUE7QUFDSjtBQUVFO0VBQWEsVUFBQTtBQUNmO0FBRUU7RUFDRSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsaUJBQUE7RUFDQSxzQkFBQTtBQUFKO0FBR0U7RUFDRSw4Q0FBQTtFQUNBLDREQUFBO0VBQ0EsNkJBQUE7RUFDQSxxQkFBQTtFQUNBLG9DQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUNBLG9GQUFBO0FBREo7QUFJRTtFQUNFLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFGSjtBQU1FO0VBQ0UsVUFBQTtBQUpKO0FBT0U7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxxQkFBQTtFQUVBLHlCQUFBO0VBQ0EscURBQUE7RUFDQSwySEFDRTtFQUdGLDBFQUFBO0VBQ0EsWUFBQTtFQUNBLGVBQUE7QUFUSjtBQVdFOztFQUVFLDJCQUFBO0VBQ0Esd0JBQUE7RUFDQSxxRkFDRTtBQVZOO0FBY0U7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBdEdVO0VBdUdWLHVCQUFBO0VBQ0EsMkNBQUE7RUFDQSw4RUFBQTtFQUNBLGVBQUE7QUFaSjtBQWNFOztFQUVFLHFDQUFBO0VBQ0EsMkJBQUE7RUFDQSwrQ0FBQTtBQVpKO0FBa0JFO0VBQ0UsWUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUNBLFVBQUE7RUFDQSx3QkFBQTtFQUNBLDZFQUFBO0VBQ0EsOEJBQUE7RUFFQSx5RUFBQTtFQUNBLHlHQUFBO0VBRUEsZ0NBQUE7RUFDQSxzREFBQTtBQWxCSjtBQXNCRTtFQUNFLHdEQUFBO0VBQ0EsMEdBQUE7QUFwQko7O0FBd0JBLDhDQUFBO0FBQ0E7RUFDRTtJQUFLLDhDQUFBO0VBcEJMO0VBcUJBO0lBQU8sd0RBQUE7RUFsQlA7QUFDRjtBQW9CQSxxQ0FBQTtBQUNBO0VBQ0U7SUFBYSxrQkFBQTtJQUFvQixtQkFBQTtFQWhCakM7RUFpQkE7SUFBeUIsZUFBQTtFQWR6QjtFQWVBO0lBQXVCLFlBQUE7RUFadkI7RUFhQTtJQUF1QixlQUFBO0VBVnZCO0FBQ0Y7QUFZQTtFQUNFLG9FQUFBO0VBQ0EsNEJBQUE7RUFDQSxnQkFBQTtBQVZGOztBQWFBO0VBQ0UscURBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsOENBQUE7RUFDQSx1REFBQTtBQVZGOztBQWFBO0VBQ0UsdUNBQUE7RUFDQSwrQ0FBQTtBQVZGOztBQWFBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLHlCQUFBO0VBQ0EscUNBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQVZGOztBQWFBO0VBQ0UscUNBQUE7RUFDQSwyQkFBQTtBQVZGOztBQWNBOztxQ0FBQTtBQUlHO0VBQ0MsYUFBQSxFQUFBLDJCQUFBO0VBQ0EsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFaSjs7QUFlRTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDhCQUFBO0FBWko7QUFjSTtFQVRGO0lBVUksc0JBQUE7SUFDQSxTQUFBO0VBWEo7QUFDRjs7QUFjRTtFQUNFLFlBQUE7RUFDQSxnQkFBQTtFQUNBLFFBQUE7RUFDQSx3QkFBQTtFQUNBLFVBQUE7QUFYSjtBQWFJO0VBUEY7SUFRSSxZQUFBO0VBVko7QUFDRjs7QUFhRTtFQUNFLE9BQUE7RUFDQSxhQUFBO0VBQ0EsVUFBQTtBQVZKO0FBWUk7RUFDRSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFWTjtBQWFJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0FBWE47QUFjSTtFQUNFLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBWk47QUFjTTtFQUNFLGdCQUFBO0FBWlI7O0FBa0JFOzttQ0FBQTtBQUlGO0VBQ0UsYUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBaEJGO0FBa0JFO0VBTEY7SUFNSSxzQkFBQTtJQUNBLFlBQUE7RUFmRjtBQUNGOztBQWtCQTtFQUNFLE9BQUE7RUFDQSxzQkFBQTtFQUNBLDJCQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQkFBQTtBQWZGO0FBaUJFO0VBQ0UsVUFBQTtBQWZKOztBQW1CQTtFQUNFLGdFQUFBO0FBaEJGOztBQW1CQTtFQUNFLGlFQUFBO0FBaEJGOztBQW1CQTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0FBaEJGO0FBa0JFO0VBQ0UsaUJBQUE7RUFDQSxnQkFBQTtBQWhCSjtBQW1CRTtFQUNFLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0VBQ0EscUJBQUE7RUFDQSxnQkFBQTtBQWpCSjtBQW1CSTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtBQWpCTjs7QUFzQkEsd0NBQUE7QUFDQSxzREFBQTtBQUNBO0VBQ0Usa0hBQUE7RUFFQSxpQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsaURBQUE7QUFwQkY7O0FBdUJBO0VBQ0Usb0hBQUE7RUFFQSxnQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsaURBQUE7QUFyQkY7O0FBd0JBLDRDQUFBO0FBQ0E7RUFDRSxZQUFBO0VBQ0EsVUFBQTtFQUNBLFdBQUE7RUFDQSwyQ0FBQTtBQXJCRjtBQXVCRTtFQUNFLGlCQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FBckJKO0FBd0JFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsMkNBQUE7RUFDQSwrQkFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLG9EQUFBO0FBdEJKO0FBeUJFO0VBQ0UsMkJBQUE7RUFDQSxxQ0FBQTtFQUNBLFdBQUE7QUF2Qko7O0FBMkJBLHFDQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsZ0JBQUE7RUFDQSwrQ0FBQTtFQUNBLG9CQUFBO0FBeEJGOztBQTJCQSxvQkFBQTtBQUNBO0VBQ0U7SUFBcUIsaUJBQUE7RUF2QnJCO0VBd0JBO0lBQThCLGtCQUFBO0VBckI5QjtBQUNGO0FBdUJBLG9FQUFBO0FBQ0EsaUZBQUE7QUFDQTtFQUNFLGFBQUE7QUFyQkY7QUF1QkU7RUFDRSxPQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsdURBQUE7QUFyQko7QUF1Qkk7RUFDRSwyQkFBQTtFQUNBLG9GQUNFO0FBdEJSO0FBMEJJO0VBQ0UsV0FBQTtFQUNBLGFBQUE7RUFDQSxpQkFBQTtFQUNBLCtCQUFBO0FBeEJOO0FBMkJJO0VBQ0Usc0JBQUE7QUF6Qk47QUE0Qkk7RUFDRSxhQUFBO0VBQ0EsY0FBQTtBQTFCTjtBQTRCTTtFQUNFLGdCQUFBO0VBQ0EsZUFBQTtBQTFCUjtBQTRCTTtFQUNFLGlCQUFBO0VBQ0EsWUFBQTtBQTFCUjtBQTRCTTtFQUNFLGtCQUFBO0VBQ0EsaUJBQUE7QUExQlI7QUE0QlE7RUFDRSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBQTFCVjtBQTZCUTtFQUNFLFlBQUE7RUFDQSw2QkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7QUEzQlY7O0FBaUNBLHlEQUFBO0FBRUEsMENBQUE7QUFDQSwyQ0FBQTtBQUdBLDJCQUFBO0FBQ0E7RUFDRSwwQkFBQSxFQUFBLHlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0Esc0JBQUE7RUFDQSxjQUFBO0FBakNGOztBQXFDQSxzQ0FBQTtBQUNBO0VBQ0UsaUJBQUE7QUFsQ0Y7QUFvQ0U7RUFDRSx1QkFBQTtBQWxDSjtBQXFDRTtFQUNFLG1CQUFBO0VBQ0EseUZBQUE7RUFDQSwyQ0FBQTtFQUNBLHVEQUFBO0FBbkNKO0FBcUNJO0VBQ0UsMkJBQUE7RUFDQSwrQ0FBQTtFQUNBLHFDQUFBO0FBbkNOO0FBdUNFO0VBQ0UsK0JBQUE7QUFyQ0o7QUF3Q0U7RUFDRSxzQkFBQTtBQXRDSjtBQUNBLG81dEJBQW81dEIiLCJzb3VyY2VzQ29udGVudCI6WyIvKiBTY29wZWQgaG9tZSBoZXJvIHN0eWxlcyDDosKAwpQgc2FmZSBhbmQgZm9jdXNlZCB0byB0aGlzIGNvbXBvbmVudCBvbmx5ICovXHJcblxyXG4vKiBDb2xvciB0b2tlbnMgKGNvbXBvbmVudCBvbmx5KSAqL1xyXG4kbmVvbi1ibHVlOiAjMDBFNUZGO1xyXG4kbmVvbi1wdXJwbGU6ICNCMDI2RkY7XHJcbiRtdXRlZC13aGl0ZTogI2RiZWVmZDtcclxuJGJnLWRhcmstaGVybzogIzBiMTExNDtcclxuXHJcbi8qIENvbnRhaW5lciB0d2Vha3MgKi9cclxuLmhvbWUtaGVybyB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgcmdiYSg4LDExLDEzLDAuOTgpLCByZ2JhKDYsOCwxMCwwLjk4KSk7XHJcbiAgY29sb3I6ICRtdXRlZC13aGl0ZTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IHZpc2libGU7XHJcblxyXG4gIC8qIGRlY29yYXRpdmUgYWNjZW50IGJsb2JzICh2ZXJ5IHN1YnRsZSkgKi9cclxuICAuYWNjZW50LWJsb2ItMSB7XHJcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDIwJSAzMCUsIHJnYmEoJG5lb24tYmx1ZSwwLjAzNSksIHRyYW5zcGFyZW50IDI1JSksXHJcbiAgICAgICAgICAgICAgICByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDg1JSA2MCUsIHJnYmEoJG5lb24tcHVycGxlLDAuMDIpLCB0cmFuc3BhcmVudCAxOCUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogOTk5cHg7XHJcbiAgICBmaWx0ZXI6IGJsdXIoMjhweCk7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMjBweCk7XHJcbiAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxuICAgIHotaW5kZXg6IDA7XHJcbiAgfVxyXG4gIC5hY2NlbnQtYmxvYi0yIHtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgNTAlIDUwJSwgcmdiYSgkbmVvbi1wdXJwbGUsMC4wMyksIHRyYW5zcGFyZW50IDMwJSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiA5OTlweDtcclxuICAgIGZpbHRlcjogYmx1cigzNnB4KTtcclxuICAgIG9wYWNpdHk6IDAuNztcclxuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG4gICAgei1pbmRleDogMDtcclxuICB9XHJcblxyXG4gIC5oZXJvLWNvcHkgeyB6LWluZGV4OiA1OyB9XHJcblxyXG4gIC8qIFRpdGxlIC8gcGFyYWdyYXBoICovXHJcbiAgLmhlcm8tdGl0bGUge1xyXG4gICAgZm9udC1zaXplOiAyLjc1cmVtO1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuMDI7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgY29sb3I6ICNmNWZiZmY7XHJcbiAgICBtYXJnaW46IDAgMCA2cHggMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC42cHg7XHJcbiAgfVxyXG5cclxuICAuaGVyby10aXRsZS1hY2NlbnQge1xyXG4gICAgLyogZ3JhZGllbnQgY2xpcHBlZCB0ZXh0IGZvciBhIG5lb24gYmktY29sb3IgKi9cclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgJG5lb24tYmx1ZSAwJSwgJG5lb24tcHVycGxlIDEwMCUpO1xyXG4gICAgLXdlYmtpdC1iYWNrZ3JvdW5kLWNsaXA6IHRleHQ7XHJcbiAgICBiYWNrZ3JvdW5kLWNsaXA6IHRleHQ7XHJcbiAgICAtd2Via2l0LXRleHQtZmlsbC1jb2xvcjogdHJhbnNwYXJlbnQ7XHJcbiAgICBmb250LXdlaWdodDogOTAwO1xyXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgNnB4IDI0cHggcmdiYSgkbmVvbi1ibHVlLCAwLjAzKSwgMCA2cHggMjRweCByZ2JhKCRuZW9uLXB1cnBsZSwgMC4wMik7XHJcbiAgfVxyXG5cclxuICAuaGVyby1zdWIge1xyXG4gICAgY29sb3I6IHJnYmEoJG11dGVkLXdoaXRlLCAwLjg1KTtcclxuICAgIG1heC13aWR0aDogNTZjaDtcclxuICAgIG1hcmdpbi1ib3R0b206IDE0cHg7XHJcbiAgICBmb250LXNpemU6IDEuMDVyZW07XHJcbiAgfVxyXG5cclxuICAvKiBDVEFzICovXHJcbiAgLmhlcm8tY3RhcyB7XHJcbiAgICB6LWluZGV4OiA2O1xyXG4gIH1cclxuXHJcbiAgLmhlcm8tY3RhLXByaW1hcnkge1xyXG4gICAgZGlzcGxheTogaW5saW5lLWZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiAxMnB4IDIycHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGZvbnQtc2l6ZTogMC45OHJlbTtcclxuICAgIGNvbG9yOiAjMDMxMjFhO1xyXG4gICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG5cclxuICAgIC8qIG5lb24gZ3JhZGllbnQgKyBnbG93ICovXHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAkbmVvbi1ibHVlLCAkbmVvbi1wdXJwbGUpO1xyXG4gICAgYm94LXNoYWRvdzpcclxuICAgICAgMCAxMnB4IDQwcHggcmdiYSgkbmVvbi1ibHVlLCAwLjA2KSxcclxuICAgICAgMCA4cHggMzBweCByZ2JhKCRuZW9uLXB1cnBsZSwgMC4wMzUpLFxyXG4gICAgICBpbnNldCAwIC0ycHggNnB4IHJnYmEoMCwwLDAsMC4xNSk7XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMTgwbXMgZWFzZSwgZmlsdGVyIDE2MG1zIGVhc2UsIGJveC1zaGFkb3cgMTYwbXMgZWFzZTtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICB9XHJcbiAgLmhlcm8tY3RhLXByaW1hcnk6aG92ZXIsXHJcbiAgLmhlcm8tY3RhLXByaW1hcnk6Zm9jdXMge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xyXG4gICAgZmlsdGVyOiBicmlnaHRuZXNzKDEuMDYpO1xyXG4gICAgYm94LXNoYWRvdzpcclxuICAgICAgMCAxOHB4IDYwcHggcmdiYSgkbmVvbi1ibHVlLCAwLjA4KSxcclxuICAgICAgMCAxMnB4IDQwcHggcmdiYSgkbmVvbi1wdXJwbGUsIDAuMDYpO1xyXG4gIH1cclxuXHJcbiAgLmhlcm8tY3RhLXNlY29uZGFyeSB7XHJcbiAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIHBhZGRpbmc6IDEwcHggMThweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgZm9udC1zaXplOiAwLjk1cmVtO1xyXG4gICAgY29sb3I6ICRtdXRlZC13aGl0ZTtcclxuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTtcclxuICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQgMTQwbXMgZWFzZSwgdHJhbnNmb3JtIDE0MG1zIGVhc2UsIGJveC1zaGFkb3cgMTQwbXMgZWFzZTtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICB9XHJcbiAgLmhlcm8tY3RhLXNlY29uZGFyeTpob3ZlcixcclxuICAuaGVyby1jdGEtc2Vjb25kYXJ5OmZvY3VzIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wMik7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTNweCk7XHJcbiAgICBib3gtc2hhZG93OiAwIDEwcHggMzBweCByZ2JhKCRuZW9uLWJsdWUsIDAuMDMpO1xyXG4gIH1cclxuXHJcbiAgLyogSEVSTyBJTUFHRSBhbmltYXRpb246IGdlbnRsZSBmbG9hdCArIGF1dG8gXCJob3ZlclwiIGxpZnQuXHJcbiAgICAgU2NvcGVkIHRvIC5ob21lLWhlcm8gdG8gYXZvaWQgYWZmZWN0aW5nIG90aGVyIGltYWdlcy5cclxuICAqL1xyXG4gIC5oZXJvLWltZyB7XHJcbiAgICB3aWR0aDogNDIwcHg7XHJcbiAgICBtYXgtd2lkdGg6IDkwJTtcclxuICAgIG9iamVjdC1maXQ6IGNvbnRhaW47XHJcbiAgICB6LWluZGV4OiA0O1xyXG4gICAgdHJhbnNmb3JtLW9yaWdpbjogY2VudGVyO1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDQ1MG1zIGN1YmljLWJlemllciguMiwuOSwuMywxKSwgZmlsdGVyIDM1MG1zIGVhc2U7XHJcbiAgICB3aWxsLWNoYW5nZTogdHJhbnNmb3JtLCBmaWx0ZXI7XHJcblxyXG4gICAgLyogc3VidGxlIG5lb24gcmltIHVzaW5nIGRyb3Atc2hhZG93IChkb2Vzbid0IHJlcXVpcmUgZXh0ZXJuYWwgZmlsdGVycykgKi9cclxuICAgIGZpbHRlcjogZHJvcC1zaGFkb3coMCAxMnB4IDMwcHggcmdiYSgkbmVvbi1ibHVlLCAwLjAyKSkgZHJvcC1zaGFkb3coMCA2cHggMThweCByZ2JhKCRuZW9uLXB1cnBsZSwgMC4wMSkpO1xyXG5cclxuICAgIC8qIGZsb2F0IGFuaW1hdGlvbiAoYXV0by1wbGF5KSAqL1xyXG4gICAgYW5pbWF0aW9uOiBoZXJvRmxvYXQgNnMgZWFzZS1pbi1vdXQgaW5maW5pdGUgYWx0ZXJuYXRlO1xyXG4gIH1cclxuXHJcbiAgLyogSG92ZXIgKG1hbnVhbCBob3ZlciBhbHNvIGdpdmVzIGV4dHJhIHBvcCkgKi9cclxuICAuaGVyby1pbWc6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMHB4KSBzY2FsZSgxLjA2KSByb3RhdGUoLTAuNmRlZyk7XHJcbiAgICBmaWx0ZXI6IGRyb3Atc2hhZG93KDAgMThweCA2MHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wNikpIGRyb3Atc2hhZG93KDAgMTBweCA0MHB4IHJnYmEoJG5lb24tcHVycGxlLCAwLjAzKSk7XHJcbiAgfVxyXG59XHJcblxyXG4vKiBLZXlmcmFtZXMgb25seSB1c2VkIGluc2lkZSB0aGlzIGNvbXBvbmVudCAqL1xyXG5Aa2V5ZnJhbWVzIGhlcm9GbG9hdCB7XHJcbiAgMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCkgcm90YXRlKDBkZWcpIHNjYWxlKDEpOyB9XHJcbiAgMTAwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMTJweCkgcm90YXRlKC0wLjZkZWcpIHNjYWxlKDEuMDIpOyB9XHJcbn1cclxuXHJcbi8qIEVuc3VyZSBtb2JpbGUgc2l6aW5nIGZlZWxzIHJpZ2h0ICovXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjdweCkge1xyXG4gIC5ob21lLWhlcm8geyBwYWRkaW5nLWxlZnQ6IDE4cHg7IHBhZGRpbmctcmlnaHQ6IDE4cHg7IH1cclxuICAuaG9tZS1oZXJvIC5oZXJvLXRpdGxlIHsgZm9udC1zaXplOiAycmVtOyB9XHJcbiAgLmhvbWUtaGVybyAuaGVyby1pbWcgeyB3aWR0aDogMzAwcHg7IH1cclxuICAuaG9tZS1oZXJvIC5oZXJvLXN1YiB7IGZvbnQtc2l6ZTogMXJlbTsgfVxyXG59XHJcblxyXG4jaGVybyB7XHJcbiAgYmFja2dyb3VuZDogdXJsKCcvYXNzZXRzL2ltYWdlcy9oZXJvLWJnLnBuZycpIGNlbnRlci9jb3ZlciBuby1yZXBlYXQ7XHJcbiAgYmFja2dyb3VuZC1hdHRhY2htZW50OiBmaXhlZDtcclxuICBtaW4taGVpZ2h0OiA3NXZoO1xyXG59XHJcblxyXG4uaGVyby1idG4tcHJpbWFyeSB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzAwZTVmZiwgI2IwMjZmZik7XHJcbiAgY29sb3I6ICMwNDEwMTQ7XHJcbiAgcGFkZGluZzogMTJweCAyOHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBib3gtc2hhZG93OiAwIDhweCAyNXB4IHJnYmEoMCwyMjksMjU1LDAuMjUpO1xyXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMjVzIGVhc2UsIGJveC1zaGFkb3cgLjI1cyBlYXNlO1xyXG59XHJcblxyXG4uaGVyby1idG4tcHJpbWFyeTpob3ZlciB7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpIHNjYWxlKDEuMDMpO1xyXG4gIGJveC1zaGFkb3c6IDAgMTJweCA0MHB4IHJnYmEoMCwyMjksMjU1LDAuMzUpO1xyXG59XHJcblxyXG4uaGVyby1idG4tb3V0bGluZSB7XHJcbiAgcGFkZGluZzogMTJweCAyOHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgIzJhMmYzNTtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDUpO1xyXG4gIGNvbG9yOiAjZGZlN2YwO1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAuMjVzLCB0cmFuc2Zvcm0gLjI1cztcclxufVxyXG5cclxuLmhlcm8tYnRuLW91dGxpbmU6aG92ZXIge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4xMik7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpO1xyXG59XHJcblxyXG5cclxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAgU0NST0xMIFJPVEFURSBTRUNUSU9OXHJcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXHJcblxyXG4gICAuc2Nyb2xsLXJvdGF0ZS13cmFwcGVyIHtcclxuICAgIGhlaWdodDogMjUwdmg7ICAgICAgICAgICAgICAgICAgIC8qIGxvbmcgc2Nyb2xsIHRvIGFuaW1hdGUgKi9cclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBwYWRkaW5nOiAwO1xyXG4gIH1cclxuICBcclxuICAuc2Nyb2xsLXJvdGF0ZS1pbm5lciB7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIG1heC13aWR0aDogMTMwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBcclxuICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgICBnYXA6IDQwcHg7XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG4gIC5zY3JvbGwtcm90YXRlLWltYWdlIHtcclxuICAgIHdpZHRoOiA0NTBweDtcclxuICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgICB0b3A6IDIwJTtcclxuICAgIHRyYW5zZm9ybS1vcmlnaW46IGNlbnRlcjtcclxuICAgIHotaW5kZXg6IDI7XHJcbiAgXHJcbiAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgICAgd2lkdGg6IDMwMHB4O1xyXG4gICAgfVxyXG4gIH1cclxuICBcclxuICAuc2Nyb2xsLXJvdGF0ZS10ZXh0IHtcclxuICAgIGZsZXg6IDE7XHJcbiAgICBwYWRkaW5nOiA2MHB4O1xyXG4gICAgei1pbmRleDogMztcclxuICBcclxuICAgIGgyIHtcclxuICAgICAgZm9udC1zaXplOiAyLjRyZW07XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICB9XHJcbiAgXHJcbiAgICBwIHtcclxuICAgICAgZm9udC1zaXplOiAxcmVtO1xyXG4gICAgICBjb2xvcjogIzY2NjtcclxuICAgICAgbWF4LXdpZHRoOiA0NDBweDtcclxuICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICAgIH1cclxuICBcclxuICAgIC5zY3JvbGwtcm90YXRlLWJ0biB7XHJcbiAgICAgIHBhZGRpbmc6IDEycHggMjhweDtcclxuICAgICAgYmFja2dyb3VuZDogYmxhY2s7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XHJcbiAgXHJcbiAgICAgICY6aG92ZXIge1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICMyMjI7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbiAgXHJcblxyXG4gIC8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgIE1FTiAvIFdPTUVOIFNQTElUIFNFQ1RJT05cclxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cclxuXHJcbi5nZW5kZXItc3BsaXQtc2VjdGlvbiB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICB3aWR0aDogMTAwJTtcclxuICBoZWlnaHQ6IDgwdmg7XHJcblxyXG4gIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGhlaWdodDogYXV0bztcclxuICB9XHJcbn1cclxuXHJcbi5nZW5kZXItY2FyZCB7XHJcbiAgZmxleDogMTtcclxuICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgdHJhbnNpdGlvbjogLjRzIGVhc2U7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgZmxleDogMS4xNTtcclxuICB9XHJcbn1cclxuXHJcbi5tZW4tY2FyZCB7XHJcbiAgYmFja2dyb3VuZC1pbWFnZTogdXJsKCcvYXNzZXRzL2ltYWdlcy9tb3VudGFpbmdyaXAtYm9vdC0zMS5wbmcnKTtcclxufVxyXG5cclxuLndvbWVuLWNhcmQge1xyXG4gIGJhY2tncm91bmQtaW1hZ2U6IHVybCgnL2Fzc2V0cy9pbWFnZXMvY29tZm9ydGVhc2Utc2xpcG9uLTIxLnBuZycpO1xyXG59XHJcblxyXG4uZ2VuZGVyLW92ZXJsYXkge1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICBib3R0b206IDQwcHg7XHJcbiAgbGVmdDogNDBweDtcclxuICBjb2xvcjogI2ZmZjtcclxuXHJcbiAgaDIge1xyXG4gICAgZm9udC1zaXplOiAyLjhyZW07XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gIH1cclxuXHJcbiAgLmdlbmRlci1idG4ge1xyXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgbWFyZ2luLXRvcDogMTJweDtcclxuICAgIHBhZGRpbmc6IDEwcHggMjZweDtcclxuICAgIGJvcmRlcjogMnB4IHNvbGlkIHdoaXRlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgYmFja2dyb3VuZDogd2hpdGU7XHJcbiAgICAgIGNvbG9yOiBibGFjaztcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi8qID09PSBjeWJlcnB1bmsgTUVOL1dPTUVOIGltYWdlcnkgPT09ICovXHJcbi8qIFVzZSB0aGUgaW1hZ2UgZmlsZXMgeW91IHBsYWNlZCBpbnRvIGFzc2V0cy9pbWFnZXMgKi9cclxuLm1lbi1jYXJkIHtcclxuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQocmdiYSgyLDYsMTAsMC40NSksIHJnYmEoMiw2LDEwLDAuNDUpKSxcclxuICAgICAgICAgICAgICAgICAgICB1cmwoJy9hc3NldHMvaW1hZ2VzL21lbi1jeWJlci5wbmcnKTtcclxuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXIgcmlnaHQ7XHJcbiAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICB0cmFuc2l0aW9uOiBmbGV4IDM2MG1zIGVhc2UsIHRyYW5zZm9ybSAzNjBtcyBlYXNlO1xyXG59XHJcblxyXG4ud29tZW4tY2FyZCB7XHJcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHJnYmEoMiw2LDEwLDAuNDUpLCByZ2JhKDIsNiwxMCwwLjQ1KSksXHJcbiAgICAgICAgICAgICAgICAgICAgdXJsKCcvYXNzZXRzL2ltYWdlcy93b21lbi1jeWJlci5wbmcnKTtcclxuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXIgbGVmdDtcclxuICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gIHRyYW5zaXRpb246IGZsZXggMzYwbXMgZWFzZSwgdHJhbnNmb3JtIDM2MG1zIGVhc2U7XHJcbn1cclxuXHJcbi8qIG92ZXJsYXkgc3R5bGUgdHdlYWsgZm9yIGJldHRlciBjb250cmFzdCAqL1xyXG4uZ2VuZGVyLW92ZXJsYXkge1xyXG4gIGJvdHRvbTogMzZweDtcclxuICBsZWZ0OiAzNnB4O1xyXG4gIGNvbG9yOiAjZmZmO1xyXG4gIHRleHQtc2hhZG93OiAwIDhweCAyOHB4IHJnYmEoMCwwLDAsMC41NSk7XHJcblxyXG4gIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMy4ycmVtO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IC0wLjZweDtcclxuICAgIG1hcmdpbjogMDtcclxuICB9XHJcblxyXG4gIC5nZW5kZXItYnRuIHtcclxuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgbWFyZ2luLXRvcDogMTRweDtcclxuICAgIHBhZGRpbmc6IDEycHggMjZweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4xMik7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsMCwwLDAuMTgpO1xyXG4gICAgY29sb3I6ICNmZmY7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDE2MG1zIGxpbmVhciwgYmFja2dyb3VuZCAxNjBtcztcclxuICB9XHJcblxyXG4gIC5nZW5kZXItYnRuOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNHB4KTtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC45Mik7XHJcbiAgICBjb2xvcjogIzAwMDtcclxuICB9XHJcbn1cclxuXHJcbi8qIHN1YnRsZSBhY2NlbnQgbmVvbiByaW1zIG9uIGhvdmVyICovXHJcbi5nZW5kZXItY2FyZDpob3Zlcjo6YWZ0ZXIge1xyXG4gIGNvbnRlbnQ6ICcnO1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICBpbnNldDogMDtcclxuICBib3JkZXItcmFkaXVzOiAwO1xyXG4gIGJveC1zaGFkb3c6IDAgMzBweCA4MHB4IHJnYmEoMCwyMjksMjU1LDAuMDYpO1xyXG4gIHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG59XHJcblxyXG4vKiBzbWFsbGVyIHNjcmVlbnMgKi9cclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmdlbmRlci1vdmVybGF5IGgyIHsgZm9udC1zaXplOiAyLjJyZW07IH1cclxuICAuZ2VuZGVyLW92ZXJsYXkgLmdlbmRlci1idG4geyBwYWRkaW5nOiAxMHB4IDE4cHg7IH1cclxufVxyXG5cclxuLyogb3RoZXIgcGllY2VzIGFscmVhZHkgaW5jbHVkZWQgZWFybGllciBpbiB5b3VyIHNjc3MgcmVtYWluIHZhbGlkICovXHJcbi8qIGlmIHlvdSBhcHBlbmRlZCB0aGVzZSBibG9ja3MgdGhlIHNwbGl0IHdpbGwgYWRvcHQgdGhlIG5lb24gYmFja2dyb3VuZCBpbWFnZXMgKi9cclxuLnByb2R1Y3QtY2FyZC13cmFwcGVyIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG5cclxuICAucHJvZHVjdC1jYXJkIHtcclxuICAgIGZsZXg6IDE7XHJcbiAgICBiYWNrZ3JvdW5kOiAjMTExNDE4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjI1cyBlYXNlLCBib3gtc2hhZG93IC4yNXMgZWFzZTtcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC02cHgpO1xyXG4gICAgICBib3gtc2hhZG93OlxyXG4gICAgICAgIDAgMTJweCAzMnB4IHJnYmEoMCwyMjksMjU1LDAuMTApLFxyXG4gICAgICAgIDAgMTJweCAzMnB4IHJnYmEoMTc2LDM5LDI1NSwwLjA2KTtcclxuICAgIH1cclxuXHJcbiAgICAucHJvZHVjdC1pbWcgaW1nIHtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgIGhlaWdodDogMjIwcHg7XHJcbiAgICAgIG9iamVjdC1maXQ6IGNvdmVyO1xyXG4gICAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGVhc2U7XHJcbiAgICB9XHJcblxyXG4gICAgJjpob3ZlciBpbWcge1xyXG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDgpO1xyXG4gICAgfVxyXG5cclxuICAgIC5wcm9kdWN0LWluZm8ge1xyXG4gICAgICBwYWRkaW5nOiAxcmVtO1xyXG4gICAgICBjb2xvcjogI2U0ZTllZjtcclxuXHJcbiAgICAgIC5wcm9kdWN0LW5hbWUge1xyXG4gICAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgICAgZm9udC1zaXplOiAxcmVtO1xyXG4gICAgICB9XHJcbiAgICAgIC5wcm9kdWN0LWJyYW5kIHtcclxuICAgICAgICBmb250LXNpemU6IC44cmVtO1xyXG4gICAgICAgIG9wYWNpdHk6IC42O1xyXG4gICAgICB9XHJcbiAgICAgIC5wcm9kdWN0LXByaWNlIHtcclxuICAgICAgICBtYXJnaW4tdG9wOiAuNHJlbTtcclxuICAgICAgICBmb250LXNpemU6IC45cmVtO1xyXG5cclxuICAgICAgICAuc2FsZS1iYWRnZSB7XHJcbiAgICAgICAgICBiYWNrZ3JvdW5kOiAjZmYyOTY1O1xyXG4gICAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICAgICAgcGFkZGluZzogMnB4IDZweDtcclxuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgICAgICAgIG1hcmdpbi1yaWdodDogNnB4O1xyXG4gICAgICAgICAgZm9udC1zaXplOiAuNzVyZW07XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAud2FzLXByaWNlIHtcclxuICAgICAgICAgIG9wYWNpdHk6IC41O1xyXG4gICAgICAgICAgdGV4dC1kZWNvcmF0aW9uOiBsaW5lLXRocm91Z2g7XHJcbiAgICAgICAgICBmb250LXNpemU6IC44cmVtO1xyXG4gICAgICAgICAgbWFyZ2luLWxlZnQ6IDRweDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn1cclxuLyogc3JjL2FwcC9sYXlvdXRzL21haW4tbGF5b3V0L2hvbWUvaG9tZS5jb21wb25lbnQuc2NzcyAqL1xyXG5cclxuLyogLS0tIEhFUk8gU0VDVElPTiAobm8gY2hhbmdlIGhlcmUpIC0tLSAqL1xyXG4vKiAoeW91ciBleGlzdGluZyBoZXJvIGNvZGUgc3RheXMgaW50YWN0KSAqL1xyXG5cclxuXHJcbi8qIC0tLSBTRUNUSU9OIFRJVExFUyAtLS0gKi9cclxuLnNlY3Rpb24tdGl0bGUge1xyXG4gIGZvbnQtc2l6ZTogM3JlbSAhaW1wb3J0YW50OyAgICAgIC8qIMOwwp/ClMKlIExhcmdlciwgaW1wYWN0ZnVsICovXHJcbiAgZm9udC13ZWlnaHQ6IDkwMDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWFyZ2luLWJvdHRvbTogMi41cmVtO1xyXG4gIGxldHRlci1zcGFjaW5nOiAtMC42cHg7XHJcbiAgY29sb3I6ICNmNWZiZmY7XHJcbn1cclxuXHJcblxyXG4vKiAtLS0gT1VSIFBST0RVQ1RTIEdSSUQgU1BBQ0lORyAtLS0gKi9cclxuI291ci1wcm9kdWN0cyB7XHJcbiAgcGFkZGluZy10b3A6IDJyZW07XHJcblxyXG4gIC5wcm9kdWN0LWNhcmQtd3JhcHBlciB7XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICB9XHJcblxyXG4gIC5wcm9kdWN0LWNhcmQge1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMjU1LDI1NSwyNTUsMC4wMiksIHJnYmEoMjU1LDI1NSwyNTUsMC4wMSkpO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA0KTtcclxuICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMjVzIGVhc2UsIGJveC1zaGFkb3cgLjI1cyBlYXNlO1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCk7XHJcbiAgICAgIGJveC1zaGFkb3c6IDAgMTZweCA1MHB4IHJnYmEoMCwgMjI5LCAyNTUsIDAuMTIpO1xyXG4gICAgICBib3JkZXItY29sb3I6IHJnYmEoMCwyMjksMjU1LDAuMjUpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnByb2R1Y3QtaW1nIGltZyB7XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjNzIGVhc2U7XHJcbiAgfVxyXG5cclxuICAucHJvZHVjdC1jYXJkOmhvdmVyIC5wcm9kdWN0LWltZyBpbWcge1xyXG4gICAgdHJhbnNmb3JtOiBzY2FsZSgxLjA1KTtcclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}


/***/ }),

/***/ 2035:
/*!***********************************************************!*\
  !*** ./src/app/layouts/main-layout/main-layout.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MainLayoutModule: () => (/* binding */ MainLayoutModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/shared/shared.module */ 3887);
/* harmony import */ var _home_home_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home/home.component */ 2489);
/* harmony import */ var _about_about_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about/about.component */ 4001);
/* harmony import */ var _contact_contact_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact/contact.component */ 1961);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);








class MainLayoutModule {
  static {
    this.ɵfac = function MainLayoutModule_Factory(t) {
      return new (t || MainLayoutModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
      type: MainLayoutModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule]
    });
  }
}

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsetNgModuleScope"](MainLayoutModule, {
    declarations: [_home_home_component__WEBPACK_IMPORTED_MODULE_1__.HomeComponent, _about_about_component__WEBPACK_IMPORTED_MODULE_2__.AboutComponent, _contact_contact_component__WEBPACK_IMPORTED_MODULE_3__.ContactComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule],
    exports: [_home_home_component__WEBPACK_IMPORTED_MODULE_1__.HomeComponent, _about_about_component__WEBPACK_IMPORTED_MODULE_2__.AboutComponent, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _contact_contact_component__WEBPACK_IMPORTED_MODULE_3__.ContactComponent]
  });
})();

/***/ }),

/***/ 1765:
/*!**************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FooterComponent: () => (/* binding */ FooterComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/core/services/size-guide.service */ 476);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 4456);




class FooterComponent {
  constructor(sizeGuide, router) {
    this.sizeGuide = sizeGuide;
    this.router = router;
    this.year = new Date().getFullYear();
    this.newsletterEmail = '';
  }
  subscribe(event) {
    event?.preventDefault();
    console.log('Subscribe:', this.newsletterEmail);
    this.newsletterEmail = '';
  }
  // Smooth scroll to a section on the current page
  scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 96;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }
  openSizeGuide() {
    // opens the global size guide overlay / service
    this.sizeGuide.open();
  }
  // Navigate to /shop with query params (gender / sale / new)
  goToShop(gender, filter) {
    const query = {};
    if (gender) query.gender = gender;
    if (filter === 'sale') query.sale = 'true';
    if (filter === 'new') query.new = 'true';
    this.router.navigate(['/shop'], {
      queryParams: query
    });
  }
  static {
    this.ɵfac = function FooterComponent_Factory(t) {
      return new (t || FooterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_0__.SizeGuideService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: FooterComponent,
      selectors: [["app-footer"]],
      decls: 78,
      vars: 2,
      consts: [["role", "contentinfo", "aria-label", "ShoeVerse footer", 1, "footer-neon", "mt-20"], [1, "footer-inner", "max-w-7xl", "mx-auto", "px-6", "lg:px-8", "py-12", "grid", "grid-cols-1", "md:grid-cols-4", "gap-8"], [1, "footer-col"], [1, "footer-logo", "flex", "items-center", "gap-3"], ["aria-hidden", "true", 1, "logo-capsule", "footer-capsule"], [1, "footer-wordmark"], [1, "fw-shoe"], [1, "fw-verse"], [1, "text-sm", "text-muted", "mt-1"], [1, "footer-social", "mt-4", "flex", "gap-3"], ["aria-label", "Instagram", "href", "#", 1, "footer-icon"], ["aria-label", "Facebook", "href", "#", 1, "footer-icon"], ["aria-label", "Twitter", "href", "#", 1, "footer-icon"], [1, "footer-col-title"], [1, "footer-links"], [1, "link-btn", 3, "click"], ["routerLink", "/faq", 1, "link"], ["routerLink", "/shipping", 1, "link"], ["routerLink", "/contact", 1, "link"], [1, "text-sm", "text-muted", "mb-3"], [1, "newsletter-form", "flex", "gap-2", 3, "submit"], ["type", "email", "placeholder", "your@email.com", "name", "newsletterEmail", "required", "", 1, "newsletter-input", 3, "ngModel", "ngModelChange"], ["type", "submit", 1, "btn-join"], [1, "text-xs", "text-muted", "mt-3", "block"], ["routerLink", "/privacy", 1, "underline"], [1, "footer-bottom", "py-4", "border-t", "border-gray-700", "text-center"], [1, "max-w-7xl", "mx-auto", "px-6", "lg:px-8", "flex", "items-center", "justify-between", "text-sm"], ["routerLink", "/terms", 1, "link"], [1, "mx-3"], ["routerLink", "/sitemap", 1, "link"]],
      template: function FooterComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "SV");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div")(7, "div", 5)(8, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Shoe");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, "Verse");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, "Step into comfort and style \u2014 curated minimalist footwear.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 9)(15, "a", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, "IG");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "a", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, "FB");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "a", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "TW");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div", 2)(22, "h4", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](23, "Shop");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "ul", 14)(25, "li")(26, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function FooterComponent_Template_button_click_26_listener() {
            return ctx.goToShop("men");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](27, "Men");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "li")(29, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function FooterComponent_Template_button_click_29_listener() {
            return ctx.goToShop("women");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](30, "Women");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "li")(32, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function FooterComponent_Template_button_click_32_listener() {
            return ctx.goToShop(undefined, "new");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](33, "New Arrivals");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](34, "li")(35, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function FooterComponent_Template_button_click_35_listener() {
            return ctx.goToShop(undefined, "sale");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36, "Sale");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "div", 2)(38, "h4", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](39, "Support");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](40, "ul", 14)(41, "li")(42, "a", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](43, "FAQ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "li")(45, "a", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](46, "Shipping & Returns");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](47, "li")(48, "a", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](49, "Contact");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](50, "li")(51, "button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function FooterComponent_Template_button_click_51_listener() {
            return ctx.openSizeGuide();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](52, "Size Guide");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](53, "div", 2)(54, "h4", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](55, "Newsletter");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](56, "p", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](57, "Get 10% off your first order and be first to know about new drops.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](58, "form", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("submit", function FooterComponent_Template_form_submit_58_listener($event) {
            return ctx.subscribe($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](59, "input", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function FooterComponent_Template_input_ngModelChange_59_listener($event) {
            return ctx.newsletterEmail = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](60, "button", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](61, "Join");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](62, "small", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](63, " By subscribing you agree to our ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](64, "a", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](65, "Privacy Policy");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](66, ". ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](67, "div", 25)(68, "div", 26)(69, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](70);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](71, "div")(72, "a", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](73, "Terms");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](74, "span", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](75, "\u2022");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](76, "a", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](77, "Sitemap");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](59);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.newsletterEmail);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("\u00A9 ", ctx.year, " ShoeVerse \u2014 All rights reserved.");
        }
      },
      dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterLink, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgForm],
      styles: ["\n\n.footer-neon[_ngcontent-%COMP%] {\n  --accent-a: #00e5ff;\n  --accent-b: #9b4dff;\n  background: linear-gradient(180deg, rgba(2, 6, 8, 0.6), rgba(4, 6, 8, 0.4));\n  color: #dbe9f2;\n  font-family: inherit;\n  \n\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-inner[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.25rem;\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-capsule[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-col-title[_ngcontent-%COMP%] {\n  color: var(--accent-b);\n  font-weight: 800;\n  margin-bottom: 0.6rem;\n  text-shadow: 0 4px 30px rgba(var(--accent-b-r, 155), 77, 255, 0.06);\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-wordmark[_ngcontent-%COMP%] {\n  font-weight: 800;\n  font-size: 1.05rem;\n  display: flex;\n  gap: 6px;\n  align-items: baseline;\n}\n.footer-neon[_ngcontent-%COMP%]   .fw-shoe[_ngcontent-%COMP%] {\n  color: #fff;\n  text-shadow: 0 6px 24px rgba(255, 255, 255, 0.02);\n}\n.footer-neon[_ngcontent-%COMP%]   .fw-verse[_ngcontent-%COMP%] {\n  color: var(--accent-a);\n  text-shadow: 0 0 12px rgba(0, 229, 255, 0.12), 0 8px 32px rgba(155, 77, 255, 0.06);\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.footer-neon[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%], .footer-neon[_ngcontent-%COMP%]   .link-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  color: inherit;\n  border: none;\n  text-align: left;\n  padding: 6px 0;\n  cursor: pointer;\n  transition: all 0.16s ease;\n  font-weight: 600;\n}\n.footer-neon[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%]:hover, .footer-neon[_ngcontent-%COMP%]   .link-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  color: var(--accent-a);\n  text-shadow: 0 6px 30px rgba(0, 229, 255, 0.06);\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-social[_ngcontent-%COMP%]   a.footer-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));\n  border: 1px solid rgba(255, 255, 255, 0.03);\n  color: #cdeff8;\n}\n.footer-neon[_ngcontent-%COMP%]   .newsletter-form[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  display: flex;\n  gap: 8px;\n}\n.footer-neon[_ngcontent-%COMP%]   .newsletter-input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.04);\n  background: rgba(10, 12, 14, 0.6);\n  color: #e6eef2;\n}\n.footer-neon[_ngcontent-%COMP%]   .btn-join[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, var(--accent-a), var(--accent-b));\n  color: #03121a;\n  border-radius: 8px;\n  padding: 8px 12px;\n  border: none;\n  font-weight: 700;\n  box-shadow: 0 12px 36px rgba(0, 229, 255, 0.04);\n}\n.footer-neon[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.03);\n  margin-top: 18px;\n  color: rgba(230, 238, 246, 0.6);\n}\n@media (max-width: 768px) {\n  .footer-neon[_ngcontent-%COMP%]   .footer-inner[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImZvb3Rlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxtQ0FBQTtBQUNBO0VBQ0UsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLDJFQUFBO0VBQ0EsY0FBQTtFQUNBLG9CQUFBO0VBNEVBLHlCQUFBO0FBMUVGO0FBQUU7RUFBZ0IsYUFBQTtFQUFlLFlBQUE7QUFJakM7QUFGRTtFQUFrQixvQkFBQTtFQUFzQixtQkFBQTtFQUFvQixTQUFBO0FBTzlEO0FBQ0U7RUFDRSxzQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSxtRUFBQTtBQUNKO0FBRUU7RUFDRSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLFFBQUE7RUFDQSxxQkFBQTtBQUFKO0FBR0U7RUFDRSxXQUFBO0VBQ0EsaURBQUE7QUFESjtBQUdFO0VBQ0Usc0JBQUE7RUFDQSxrRkFBQTtBQURKO0FBSUU7RUFBZ0IsZ0JBQUE7RUFBaUIsVUFBQTtFQUFXLFNBQUE7RUFBVSxhQUFBO0VBQWMsc0JBQUE7RUFBdUIsUUFBQTtBQUk3RjtBQUZFO0VBQ0UsdUJBQUE7RUFDQSxjQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7RUFDQSwwQkFBQTtFQUNBLGdCQUFBO0FBSUo7QUFERTtFQUNFLDJCQUFBO0VBQ0Esc0JBQUE7RUFDQSwrQ0FBQTtBQUdKO0FBQUU7RUFDRSxvQkFBQTtFQUFxQixtQkFBQTtFQUFvQix1QkFBQTtFQUN6QyxXQUFBO0VBQVcsWUFBQTtFQUFZLGtCQUFBO0VBQ3ZCLHlGQUFBO0VBQ0EsMkNBQUE7RUFDQSxjQUFBO0FBTUo7QUFIRTtFQUFtQixlQUFBO0VBQWdCLGFBQUE7RUFBYyxRQUFBO0FBUW5EO0FBUEU7RUFDRSxPQUFBO0VBQVEsa0JBQUE7RUFBbUIsa0JBQUE7RUFBbUIsMkNBQUE7RUFDOUMsaUNBQUE7RUFBZ0MsY0FBQTtBQWFwQztBQVhFO0VBQ0Usb0VBQUE7RUFDQSxjQUFBO0VBQWUsa0JBQUE7RUFBbUIsaUJBQUE7RUFBa0IsWUFBQTtFQUFhLGdCQUFBO0VBQ2pFLCtDQUFBO0FBaUJKO0FBZEU7RUFBaUIsK0NBQUE7RUFBOEMsZ0JBQUE7RUFBa0IsK0JBQUE7QUFtQm5GO0FBaEJFO0VBQ0U7SUFBZ0IsMEJBQUE7RUFtQmxCO0FBQ0YiLCJmaWxlIjoiZm9vdGVyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogRm9vdGVyIE5lb24gKGNvbXBvbmVudC1zY29wZWQpICovXHJcbi5mb290ZXItbmVvbiB7XHJcbiAgLS1hY2NlbnQtYTogIzAwZTVmZjtcclxuICAtLWFjY2VudC1iOiAjOWI0ZGZmO1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMiw2LDgsMC42KSwgcmdiYSg0LDYsOCwwLjQpKTtcclxuICBjb2xvcjogI2RiZTlmMjtcclxuICBmb250LWZhbWlseTogaW5oZXJpdDtcclxuXHJcbiAgLmZvb3Rlci1pbm5lciB7IGRpc3BsYXk6IGdyaWQ7IGdhcDogMS4yNXJlbTsgfVxyXG5cclxuICAuZm9vdGVyLWNhcHN1bGUgeyBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6MTJweDsgfVxyXG5cclxuICAuZm9vdGVyLWNhcHN1bGUgLmxvZ28geyB9XHJcblxyXG4gIC5mb290ZXItY2Fwc3VsZSwgLmZvb3Rlci1sb2dvIHsgfVxyXG5cclxuICAuZm9vdGVyLWNhcHN1bGUgeyB9XHJcblxyXG4gIC5mb290ZXItY29sLXRpdGxlIHtcclxuICAgIGNvbG9yOiB2YXIoLS1hY2NlbnQtYik7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogLjZyZW07XHJcbiAgICB0ZXh0LXNoYWRvdzogMCA0cHggMzBweCByZ2JhKHZhcigtLWFjY2VudC1iLXIsMTU1KSw3NywyNTUsMC4wNik7XHJcbiAgfVxyXG5cclxuICAuZm9vdGVyLXdvcmRtYXJrIHtcclxuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBmb250LXNpemU6IDEuMDVyZW07XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZ2FwOiA2cHg7XHJcbiAgICBhbGlnbi1pdGVtczogYmFzZWxpbmU7XHJcbiAgfVxyXG5cclxuICAuZnctc2hvZSB7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIHRleHQtc2hhZG93OiAwIDZweCAyNHB4IHJnYmEoMjU1LDI1NSwyNTUsMC4wMik7XHJcbiAgfVxyXG4gIC5mdy12ZXJzZSB7XHJcbiAgICBjb2xvcjogdmFyKC0tYWNjZW50LWEpO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgMCAxMnB4IHJnYmEoMCwyMjksMjU1LDAuMTIpLCAwIDhweCAzMnB4IHJnYmEoMTU1LDc3LDI1NSwwLjA2KTtcclxuICB9XHJcblxyXG4gIC5mb290ZXItbGlua3MgeyBsaXN0LXN0eWxlOm5vbmU7IHBhZGRpbmc6MDsgbWFyZ2luOjA7IGRpc3BsYXk6ZmxleDsgZmxleC1kaXJlY3Rpb246Y29sdW1uOyBnYXA6OHB4OyB9XHJcblxyXG4gIC5saW5rLCAubGluay1idG4ge1xyXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgICBjb2xvcjogaW5oZXJpdDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIHRleHQtYWxpZ246IGxlZnQ7XHJcbiAgICBwYWRkaW5nOiA2cHggMDtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIHRyYW5zaXRpb246IGFsbCAuMTZzIGVhc2U7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gIH1cclxuXHJcbiAgLmxpbms6aG92ZXIsIC5saW5rLWJ0bjpob3ZlciB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTNweCk7XHJcbiAgICBjb2xvcjogdmFyKC0tYWNjZW50LWEpO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgNnB4IDMwcHggcmdiYSgwLDIyOSwyNTUsMC4wNik7XHJcbiAgfVxyXG5cclxuICAuZm9vdGVyLXNvY2lhbCBhLmZvb3Rlci1pY29uIHtcclxuICAgIGRpc3BsYXk6aW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsganVzdGlmeS1jb250ZW50OmNlbnRlcjtcclxuICAgIHdpZHRoOjM2cHg7aGVpZ2h0OjM2cHg7Ym9yZGVyLXJhZGl1czo4cHg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDIpLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDEpKTtcclxuICAgIGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjAzKTtcclxuICAgIGNvbG9yOiAjY2RlZmY4O1xyXG4gIH1cclxuXHJcbiAgLm5ld3NsZXR0ZXItZm9ybSB7IG1hcmdpbi10b3A6NnB4OyBkaXNwbGF5OmZsZXg7IGdhcDo4cHg7IH1cclxuICAubmV3c2xldHRlci1pbnB1dCB7XHJcbiAgICBmbGV4OjE7IHBhZGRpbmc6MTBweCAxMnB4OyBib3JkZXItcmFkaXVzOjhweDsgYm9yZGVyOjFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgxMCwxMiwxNCwwLjYpOyBjb2xvcjogI2U2ZWVmMjtcclxuICB9XHJcbiAgLmJ0bi1qb2luIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0tYWNjZW50LWEpLCB2YXIoLS1hY2NlbnQtYikpO1xyXG4gICAgY29sb3I6IzAzMTIxYTsgYm9yZGVyLXJhZGl1czo4cHg7IHBhZGRpbmc6OHB4IDEycHg7IGJvcmRlcjpub25lOyBmb250LXdlaWdodDo3MDA7XHJcbiAgICBib3gtc2hhZG93OiAwIDEycHggMzZweCByZ2JhKDAsMjI5LDI1NSwwLjA0KTtcclxuICB9XHJcblxyXG4gIC5mb290ZXItYm90dG9tIHsgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7IG1hcmdpbi10b3A6IDE4cHg7IGNvbG9yOiByZ2JhKDIzMCwyMzgsMjQ2LDAuNik7IH1cclxuXHJcbiAgLyogc21hbGwgcmVzcG9uc2l2ZW5lc3MgKi9cclxuICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgIC5mb290ZXItaW5uZXIgeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjsgfVxyXG4gIH1cclxufVxyXG4iXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvZm9vdGVyL2Zvb3Rlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxtQ0FBQTtBQUNBO0VBQ0UsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLDJFQUFBO0VBQ0EsY0FBQTtFQUNBLG9CQUFBO0VBNEVBLHlCQUFBO0FBMUVGO0FBQUU7RUFBZ0IsYUFBQTtFQUFlLFlBQUE7QUFJakM7QUFGRTtFQUFrQixvQkFBQTtFQUFzQixtQkFBQTtFQUFvQixTQUFBO0FBTzlEO0FBQ0U7RUFDRSxzQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSxtRUFBQTtBQUNKO0FBRUU7RUFDRSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLFFBQUE7RUFDQSxxQkFBQTtBQUFKO0FBR0U7RUFDRSxXQUFBO0VBQ0EsaURBQUE7QUFESjtBQUdFO0VBQ0Usc0JBQUE7RUFDQSxrRkFBQTtBQURKO0FBSUU7RUFBZ0IsZ0JBQUE7RUFBaUIsVUFBQTtFQUFXLFNBQUE7RUFBVSxhQUFBO0VBQWMsc0JBQUE7RUFBdUIsUUFBQTtBQUk3RjtBQUZFO0VBQ0UsdUJBQUE7RUFDQSxjQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7RUFDQSwwQkFBQTtFQUNBLGdCQUFBO0FBSUo7QUFERTtFQUNFLDJCQUFBO0VBQ0Esc0JBQUE7RUFDQSwrQ0FBQTtBQUdKO0FBQUU7RUFDRSxvQkFBQTtFQUFxQixtQkFBQTtFQUFvQix1QkFBQTtFQUN6QyxXQUFBO0VBQVcsWUFBQTtFQUFZLGtCQUFBO0VBQ3ZCLHlGQUFBO0VBQ0EsMkNBQUE7RUFDQSxjQUFBO0FBTUo7QUFIRTtFQUFtQixlQUFBO0VBQWdCLGFBQUE7RUFBYyxRQUFBO0FBUW5EO0FBUEU7RUFDRSxPQUFBO0VBQVEsa0JBQUE7RUFBbUIsa0JBQUE7RUFBbUIsMkNBQUE7RUFDOUMsaUNBQUE7RUFBZ0MsY0FBQTtBQWFwQztBQVhFO0VBQ0Usb0VBQUE7RUFDQSxjQUFBO0VBQWUsa0JBQUE7RUFBbUIsaUJBQUE7RUFBa0IsWUFBQTtFQUFhLGdCQUFBO0VBQ2pFLCtDQUFBO0FBaUJKO0FBZEU7RUFBaUIsK0NBQUE7RUFBOEMsZ0JBQUE7RUFBa0IsK0JBQUE7QUFtQm5GO0FBaEJFO0VBQ0U7SUFBZ0IsMEJBQUE7RUFtQmxCO0FBQ0Y7QUFDQSx3OEpBQXc4SiIsInNvdXJjZXNDb250ZW50IjpbIi8qIEZvb3RlciBOZW9uIChjb21wb25lbnQtc2NvcGVkKSAqL1xyXG4uZm9vdGVyLW5lb24ge1xyXG4gIC0tYWNjZW50LWE6ICMwMGU1ZmY7XHJcbiAgLS1hY2NlbnQtYjogIzliNGRmZjtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDIsNiw4LDAuNiksIHJnYmEoNCw2LDgsMC40KSk7XHJcbiAgY29sb3I6ICNkYmU5ZjI7XHJcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XHJcblxyXG4gIC5mb290ZXItaW5uZXIgeyBkaXNwbGF5OiBncmlkOyBnYXA6IDEuMjVyZW07IH1cclxuXHJcbiAgLmZvb3Rlci1jYXBzdWxlIHsgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgZ2FwOjEycHg7IH1cclxuXHJcbiAgLmZvb3Rlci1jYXBzdWxlIC5sb2dvIHsgfVxyXG5cclxuICAuZm9vdGVyLWNhcHN1bGUsIC5mb290ZXItbG9nbyB7IH1cclxuXHJcbiAgLmZvb3Rlci1jYXBzdWxlIHsgfVxyXG5cclxuICAuZm9vdGVyLWNvbC10aXRsZSB7XHJcbiAgICBjb2xvcjogdmFyKC0tYWNjZW50LWIpO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIG1hcmdpbi1ib3R0b206IC42cmVtO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgNHB4IDMwcHggcmdiYSh2YXIoLS1hY2NlbnQtYi1yLDE1NSksNzcsMjU1LDAuMDYpO1xyXG4gIH1cclxuXHJcbiAgLmZvb3Rlci13b3JkbWFyayB7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgZm9udC1zaXplOiAxLjA1cmVtO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGdhcDogNnB4O1xyXG4gICAgYWxpZ24taXRlbXM6IGJhc2VsaW5lO1xyXG4gIH1cclxuXHJcbiAgLmZ3LXNob2Uge1xyXG4gICAgY29sb3I6ICNmZmY7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCA2cHggMjRweCByZ2JhKDI1NSwyNTUsMjU1LDAuMDIpO1xyXG4gIH1cclxuICAuZnctdmVyc2Uge1xyXG4gICAgY29sb3I6IHZhcigtLWFjY2VudC1hKTtcclxuICAgIHRleHQtc2hhZG93OiAwIDAgMTJweCByZ2JhKDAsMjI5LDI1NSwwLjEyKSwgMCA4cHggMzJweCByZ2JhKDE1NSw3NywyNTUsMC4wNik7XHJcbiAgfVxyXG5cclxuICAuZm9vdGVyLWxpbmtzIHsgbGlzdC1zdHlsZTpub25lOyBwYWRkaW5nOjA7IG1hcmdpbjowOyBkaXNwbGF5OmZsZXg7IGZsZXgtZGlyZWN0aW9uOmNvbHVtbjsgZ2FwOjhweDsgfVxyXG5cclxuICAubGluaywgLmxpbmstYnRuIHtcclxuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gICAgY29sb3I6IGluaGVyaXQ7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xyXG4gICAgcGFkZGluZzogNnB4IDA7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICB0cmFuc2l0aW9uOiBhbGwgLjE2cyBlYXNlO1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICB9XHJcblxyXG4gIC5saW5rOmhvdmVyLCAubGluay1idG46aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpO1xyXG4gICAgY29sb3I6IHZhcigtLWFjY2VudC1hKTtcclxuICAgIHRleHQtc2hhZG93OiAwIDZweCAzMHB4IHJnYmEoMCwyMjksMjU1LDAuMDYpO1xyXG4gIH1cclxuXHJcbiAgLmZvb3Rlci1zb2NpYWwgYS5mb290ZXItaWNvbiB7XHJcbiAgICBkaXNwbGF5OmlubGluZS1mbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpjZW50ZXI7XHJcbiAgICB3aWR0aDozNnB4O2hlaWdodDozNnB4O2JvcmRlci1yYWRpdXM6OHB4O1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgcmdiYSgyNTUsMjU1LDI1NSwwLjAyKSwgcmdiYSgyNTUsMjU1LDI1NSwwLjAxKSk7XHJcbiAgICBib3JkZXI6MXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbiAgICBjb2xvcjogI2NkZWZmODtcclxuICB9XHJcblxyXG4gIC5uZXdzbGV0dGVyLWZvcm0geyBtYXJnaW4tdG9wOjZweDsgZGlzcGxheTpmbGV4OyBnYXA6OHB4OyB9XHJcbiAgLm5ld3NsZXR0ZXItaW5wdXQge1xyXG4gICAgZmxleDoxOyBwYWRkaW5nOjEwcHggMTJweDsgYm9yZGVyLXJhZGl1czo4cHg7IGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA0KTtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTAsMTIsMTQsMC42KTsgY29sb3I6ICNlNmVlZjI7XHJcbiAgfVxyXG4gIC5idG4tam9pbiB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWFjY2VudC1hKSwgdmFyKC0tYWNjZW50LWIpKTtcclxuICAgIGNvbG9yOiMwMzEyMWE7IGJvcmRlci1yYWRpdXM6OHB4OyBwYWRkaW5nOjhweCAxMnB4OyBib3JkZXI6bm9uZTsgZm9udC13ZWlnaHQ6NzAwO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDM2cHggcmdiYSgwLDIyOSwyNTUsMC4wNCk7XHJcbiAgfVxyXG5cclxuICAuZm9vdGVyLWJvdHRvbSB7IGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDMpOyBtYXJnaW4tdG9wOiAxOHB4OyBjb2xvcjogcmdiYSgyMzAsMjM4LDI0NiwwLjYpOyB9XHJcblxyXG4gIC8qIHNtYWxsIHJlc3BvbnNpdmVuZXNzICovXHJcbiAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgICAuZm9vdGVyLWlubmVyIHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7IH1cclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}


/***/ }),

/***/ 9381:
/*!**************************************************************!*\
  !*** ./src/app/shared/components/header/header.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeaderComponent: () => (/* binding */ HeaderComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 8537);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 2136);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _core_services_cart_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../core/services/cart.service */ 3661);
/* harmony import */ var _core_services_cart_ui_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../core/services/cart-ui.service */ 9191);
/* harmony import */ var _core_services_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../core/services/auth.service */ 8010);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 316);








function HeaderComponent_ng_container_18_a_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "a", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function HeaderComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, HeaderComponent_ng_container_18_a_3_Template, 2, 0, "a", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_ng_container_18_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r5.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, " Logout ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" Hi, ", ctx_r0.currentUser.name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", (ctx_r0.currentUser == null ? null : ctx_r0.currentUser.role) === "admin");
  }
}
function HeaderComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "a", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Login");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "a", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Sign Up");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function HeaderComponent_span_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r3.cartCount);
  }
}
const _c0 = function (a0, a1) {
  return {
    "-translate-y-full": a0,
    "header-scrolled": a1
  };
};
const _c1 = function (a0) {
  return {
    "open": a0
  };
};
class HeaderComponent {
  constructor(router, cart, ui, zone, auth) {
    this.router = router;
    this.cart = cart;
    this.ui = ui;
    this.zone = zone;
    this.auth = auth;
    /** UI States */
    this.isMenuOpen = false;
    this.mobileOpen = false;
    this.hidden = false;
    this.scrolled = false;
    this.atTop = true; // ← REQUIRED (fix)
    /** Data states */
    this.cartCount = 0;
    this.currentUser = null;
    /** Subscriptions */
    this.scrollSub = null;
    this.cartSub = null;
    this.authSub = null;
    /** Scroll logic */
    this.lastScroll = 0;
    this.SMALL_DELTA = 8;
    this.HIDE_AFTER = 80;
  }
  ngOnInit() {
    /** Detect when at top for glowing header */
    window.addEventListener('scroll', () => {
      this.atTop = window.scrollY < 30;
    });
    /** Cart count */
    this.cartSub = this.cart.cart$.subscribe(items => {
      this.cartCount = Array.isArray(items) ? items.reduce((sum, i) => sum + (i.qty || 0), 0) : 0;
      // Ensure cart icon remains visible
      const cartBtn = document.querySelector('.cart-btn');
      if (cartBtn) {
        cartBtn.style.opacity = this.cartCount > 0 ? '1' : '1'; // always visible
      }
    });
    /** Auth changes */
    this.authSub = this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    /** Scroll start position */
    this.lastScroll = typeof window !== 'undefined' ? window.scrollY || window.pageYOffset || 0 : 0;
    /** Smart header scroll logic */
    this.zone.runOutsideAngular(() => {
      this.scrollSub = (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.fromEvent)(window, 'scroll').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.throttleTime)(60)).subscribe(() => this.onWindowScroll());
    });
  }
  ngOnDestroy() {
    this.scrollSub?.unsubscribe();
    this.cartSub?.unsubscribe();
    this.authSub?.unsubscribe();
  }
  /** Hide/show header based on scroll direction */
  onWindowScroll() {
    this.zone.run(() => {
      const current = window.scrollY || window.pageYOffset || 0;
      this.scrolled = current > 8;
      if (this.isMenuOpen) {
        this.hidden = false;
        this.lastScroll = current;
        return;
      }
      const delta = current - this.lastScroll;
      if (Math.abs(delta) <= this.SMALL_DELTA) {
        this.lastScroll = current;
        return;
      }
      if (current < this.HIDE_AFTER) {
        this.hidden = false;
        this.lastScroll = current;
        return;
      }
      this.hidden = delta > 0;
      this.lastScroll = current;
    });
  }
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.isMenuOpen) this.hidden = false;
  }
  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
  }
  navigateTo(path) {
    this.isMenuOpen = false;
    this.router.navigateByUrl(path);
  }
  openMiniCart() {
    this.ui.toggle();
  }
  navigateToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) {
      this.router.navigateByUrl('/').then(() => {
        setTimeout(() => this.scrollToElementById(sectionId), 150);
      });
      return;
    }
    this.scrollToElementById(sectionId);
  }
  navigateToFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const top = footer.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }
  scrollToElementById(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 96;
    const rectTop = el.getBoundingClientRect().top + window.scrollY;
    const dest = Math.max(0, Math.floor(rectTop - headerHeight - 12));
    window.scrollTo({
      top: dest,
      behavior: 'smooth'
    });
  }
  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
  static {
    this.ɵfac = function HeaderComponent_Factory(t) {
      return new (t || HeaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_services_cart_service__WEBPACK_IMPORTED_MODULE_0__.CartService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_services_cart_ui_service__WEBPACK_IMPORTED_MODULE_1__.CartUiService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_core_services_auth_service__WEBPACK_IMPORTED_MODULE_2__.AuthService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: HeaderComponent,
      selectors: [["app-header"]],
      decls: 39,
      vars: 10,
      consts: [["role", "banner", 1, "site-header", "fixed", "top-0", "left-0", "w-full", "z-50", "header-glass", "transition-transform", "duration-300", 3, "ngClass"], [1, "container", "mx-auto", "px-6", "header-inner"], [1, "flex", "items-center", "justify-between", "h-[72px]"], ["routerLink", "/", "aria-label", "ShoeVerse home", 1, "flex", "items-center", "gap-3", "shrink-0", "logo-wrap"], [1, "logo-capsule", "header-capsule"], [1, "logo-title"], [1, "logo-accent"], ["role", "navigation", 1, "main-nav", "hidden", "md:flex", "items-center", "gap-8", "text-sm"], [1, "nav-link", 3, "click"], ["routerLink", "/orders", 1, "nav-link"], [1, "flex", "items-center", "gap-4", "actions-right"], [4, "ngIf", "ngIfElse"], ["guestLinks", ""], ["aria-label", "Open cart", 1, "cart-btn", "relative", "group", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "stroke-linecap", "round", "stroke-linejoin", "round", "viewBox", "0 0 24 24", 1, "cart-icon", "w-7", "h-7", "transition-all", "duration-200", "group-hover:scale-110", "group-hover:drop-shadow-neon"], ["d", "M3 3h2l3 12h10l3-8H6"], ["cx", "9", "cy", "20", "r", "1.7"], ["cx", "17", "cy", "20", "r", "1.7"], ["class", "cart-badge", 4, "ngIf"], [1, "mobile-nav", "md:hidden", 3, "ngClass"], [1, "mobile-item", 3, "click"], ["routerLink", "/orders", 1, "mobile-item"], ["routerLink", "/shop", 1, "mobile-item"], [1, "md:hidden", "cart-btn", 3, "click"], ["width", "26", "height", "26", "stroke", "currentColor", "fill", "none", "stroke-width", "2"], ["d", "M4 7h18M4 14h18M4 21h18"], ["aria-live", "polite", 1, "user-greeting", "neon-greet", "hidden", "sm:inline", "text-sm"], ["routerLink", "/admin", "class", "nav-link nav-admin", 4, "ngIf"], [1, "btn-logout-neon-red", 3, "click"], ["routerLink", "/admin", 1, "nav-link", "nav-admin"], ["routerLink", "/auth/login", 1, "nav-link"], ["routerLink", "/auth/register", 1, "btn-neon"], [1, "cart-badge"]],
      template: function HeaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "header", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3)(4, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "SV");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, " Shoe");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Verse");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "nav", 7)(11, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_11_listener() {
            return ctx.navigateToSection("hero");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Home");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "a", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "My Orders");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "button", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_15_listener() {
            return ctx.navigateToFooter();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16, "Contact");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](18, HeaderComponent_ng_container_18_Template, 6, 2, "ng-container", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](19, HeaderComponent_ng_template_19_Template, 4, 0, "ng-template", null, 12, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "button", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_21_listener() {
            return ctx.openMiniCart();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "svg", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](23, "path", 15)(24, "circle", 16)(25, "circle", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](26, HeaderComponent_span_26_Template, 2, 1, "span", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceHTML"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "div", 19)(28, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_28_listener() {
            return ctx.navigateToSection("hero");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](29, "Home");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_30_listener() {
            return ctx.navigateToFooter();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](31, "Contact");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](32, "a", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](33, "My Orders");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](34, "a", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](35, "Shop");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](36, "button", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_36_listener() {
            return ctx.toggleMobile();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](37, "svg", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](38, "path", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵreference"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction2"](5, _c0, ctx.hidden, ctx.scrolled));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.currentUser)("ngIfElse", _r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.cartCount > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](8, _c1, ctx.mobileOpen));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLink],
      styles: ["@charset \"UTF-8\";\n\n\n\n\n.header-glass[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, rgba(13, 16, 18, 0.98), rgba(9, 11, 13, 0.98));\n  border-bottom: 1px solid rgba(255, 255, 255, 0.03);\n  backdrop-filter: blur(8px);\n  color: #e6eef2;\n}\n\n.site-header[_ngcontent-%COMP%] {\n  height: 72px;\n  z-index: 60;\n}\n\n.header-inner[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 1rem;\n}\n\n\n\n.header-capsule[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.04));\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 1.05rem;\n  color: white;\n  text-shadow: 0 0 8px rgba(0, 238, 255, 0.8);\n}\n\n.logo-accent[_ngcontent-%COMP%] {\n  color: #00eaff !important;\n  text-shadow: 0 0 6px rgba(0, 255, 255, 0.8);\n}\n\n\n\n\n\n\n\n\n\n\n\n\n\n.neon-greet[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #5a2bd6;\n  letter-spacing: 0.2px;\n  line-height: 1;\n  text-shadow: 0 0 6px rgba(197, 150, 255, 0.55), 0 0 12px rgba(139, 92, 255, 0.28), 0 6px 18px rgba(0, 0, 0, 0.35);\n  display: inline-block;\n  transform-origin: center;\n  will-change: transform, text-shadow, opacity;\n  animation: _ngcontent-%COMP%_greetGlow 2.8s ease-in-out infinite, _ngcontent-%COMP%_greetDrift 10s ease-in-out infinite, _ngcontent-%COMP%_greetShimmer 7.5s ease-in-out infinite;\n}\n\n\n\n@keyframes _ngcontent-%COMP%_greetGlow {\n  0% {\n    text-shadow: 0 0 6px rgba(197, 150, 255, 0.45), 0 0 12px rgba(139, 92, 255, 0.18);\n    transform: translateY(0);\n    opacity: 0.96;\n  }\n  45% {\n    text-shadow: 0 0 18px rgba(197, 150, 255, 0.9), 0 0 28px rgba(139, 92, 255, 0.35);\n    transform: translateY(-1px);\n    opacity: 1;\n  }\n  100% {\n    text-shadow: 0 0 6px rgba(197, 150, 255, 0.45), 0 0 12px rgba(139, 92, 255, 0.18);\n    transform: translateY(0);\n    opacity: 0.96;\n  }\n}\n\n\n@keyframes _ngcontent-%COMP%_greetDrift {\n  0% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-0.6px);\n  }\n  100% {\n    transform: translateY(0);\n  }\n}\n\n\n@keyframes _ngcontent-%COMP%_greetShimmer {\n  0% {\n    filter: blur(0px);\n    opacity: 0.96;\n  }\n  48% {\n    opacity: 1;\n  }\n  50% {\n    filter: blur(0.6px);\n    opacity: 0.99;\n  }\n  100% {\n    filter: blur(0px);\n    opacity: 0.96;\n  }\n}\n\n\n\n\n\n\n.btn-logout-neon-red[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 40, 40, 0.32);\n  background: rgba(255, 0, 0, 0.08);\n  color: #ff7b8e;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  transition: transform 0.18s ease, box-shadow 0.2s ease, color 0.18s ease;\n  text-shadow: 0 0 6px rgba(255, 80, 80, 0.6);\n}\n\n.btn-logout-neon-red[_ngcontent-%COMP%]:hover {\n  color: #ff4f6a;\n  transform: translateY(-2px);\n  box-shadow: 0 0 18px rgba(255, 40, 40, 0.45);\n}\n\n.btn-logout-neon-red[_ngcontent-%COMP%]:active {\n  transform: translateY(1px);\n}\n\n\n\n.nav-link[_ngcontent-%COMP%] {\n  appearance: none;\n  background: transparent;\n  border: 1px solid rgba(255, 255, 255, 0.03);\n  color: rgba(230, 238, 242, 0.92);\n  font-weight: 600;\n  padding: 8px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: color 150ms ease, transform 150ms ease, box-shadow 150ms ease;\n  position: relative;\n  overflow: hidden;\n}\n\n.nav-link[_ngcontent-%COMP%]:hover, .nav-link[_ngcontent-%COMP%]:focus {\n  color: #00E5FF;\n  transform: translateY(-2px);\n  box-shadow: 0 8px 28px rgba(0, 229, 255, 0.03);\n}\n\n.nav-link[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  bottom: -3px;\n  left: 0;\n  width: 100%;\n  height: 2px;\n  background: linear-gradient(90deg, #00E5FF, #8b5cff);\n  transform: translateX(-100%);\n  transition: transform 0.28s ease;\n}\n\n.nav-link[_ngcontent-%COMP%]:hover::after {\n  transform: translateX(0);\n}\n\n\n\n.mobile-nav[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 72px;\n  left: 0;\n  width: 100%;\n  background: rgba(10, 14, 17, 0.96);\n  backdrop-filter: blur(8px);\n  transform: translateY(-120%);\n  transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.3, 1);\n  padding: 18px 0;\n  z-index: 40;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.04);\n}\n\n.mobile-nav.open[_ngcontent-%COMP%] {\n  transform: translateY(0);\n}\n\n.mobile-item[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 22px;\n  text-align: left;\n  color: #e6eef2;\n  background: transparent;\n  border: 0;\n  font-size: 1rem;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n\n.mobile-item[_ngcontent-%COMP%]:hover {\n  color: #00E5FF;\n  background: rgba(255, 255, 255, 0.03);\n}\n\n\n\n.header-scrolled[_ngcontent-%COMP%] {\n  height: 62px !important;\n  backdrop-filter: blur(10px);\n}\n\n.header-scrolled[_ngcontent-%COMP%]   .header-inner[_ngcontent-%COMP%] {\n  padding-top: 4px;\n  padding-bottom: 4px;\n}\n\n\n\n@keyframes _ngcontent-%COMP%_neonPulse {\n  0% {\n    transform: scale(1);\n    box-shadow: 0 0 0 rgba(0, 229, 255, 0.4);\n  }\n  50% {\n    transform: scale(1.18);\n    box-shadow: 0 0 12px rgba(0, 229, 255, 0.8);\n  }\n  100% {\n    transform: scale(1);\n    box-shadow: 0 0 0 rgba(0, 229, 255, 0.4);\n  }\n}\n.cart-badge[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_neonPulse 0.75s ease-out;\n}\n\n\n\n.close-btn[_ngcontent-%COMP%] {\n  color: #e6eef2;\n  transition: transform 0.2s ease, color 0.2s ease;\n}\n\n.close-btn[_ngcontent-%COMP%]:hover {\n  color: #00E5FF;\n  transform: rotate(90deg);\n}\n\n\n\n.header-capsule[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 10px;\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.04));\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 800;\n  font-size: 1.05rem;\n  color: white;\n  text-shadow: 0 0 8px rgba(0, 238, 255, 0.8);\n}\n\n\n\n.logo-accent[_ngcontent-%COMP%] {\n  color: #00eaff !important;\n  text-shadow: 0 0 6px rgba(0, 255, 255, 0.8);\n}\n\n.logo-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImhlYWRlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEIsMkRBQUE7QUFTQSxvQkFBQTtBQUNBO0VBQ0Usa0ZBQUE7RUFDQSxrREFBQTtFQUNBLDBCQUFBO0VBQ0EsY0FQVztBQUNiOztBQVNBO0VBQWUsWUFBQTtFQUFjLFdBQUE7QUFKN0I7O0FBS0E7RUFBZ0IsaUJBQUE7RUFBbUIsY0FBQTtFQUFlLGVBQUE7QUFDbEQ7O0FBQ0Esd0JBQUE7QUFDQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSx3RkFBQTtFQUNBLDJDQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLDJDQUFBO0FBRUY7O0FBQ0E7RUFDRSx5QkFBQTtFQUNBLDJDQUFBO0FBRUY7O0FBQ0E7O2dDQUFBO0FBSUE7Ozs7OztDQUFBO0FBUUE7RUFDRSxnQkFBQTtFQUNBLGNBbERpQjtFQW1EakIscUJBQUE7RUFDQSxjQUFBO0VBQ0EsaUhBQ0U7RUFJRixxQkFBQTtFQUNBLHdCQUFBO0VBQ0EsNENBQUE7RUFFQSwySEFDRTtBQU5KOztBQVdBLDZCQUFBO0FBQ0E7RUFDRTtJQUFPLGlGQUFBO0lBQStFLHdCQUFBO0lBQTBCLGFBQUE7RUFMaEg7RUFNQTtJQUFPLGlGQUFBO0lBQStFLDJCQUFBO0lBQTZCLFVBQUE7RUFEbkg7RUFFQTtJQUFPLGlGQUFBO0lBQStFLHdCQUFBO0lBQTBCLGFBQUE7RUFHaEg7QUFDRjtBQURBLGdEQUFBO0FBQ0E7RUFDRTtJQUFLLHdCQUFBO0VBSUw7RUFIQTtJQUFNLDZCQUFBO0VBTU47RUFMQTtJQUFPLHdCQUFBO0VBUVA7QUFDRjtBQU5BLDBDQUFBO0FBQ0E7RUFDRTtJQUFLLGlCQUFBO0lBQW1CLGFBQUE7RUFVeEI7RUFUQTtJQUFNLFVBQUE7RUFZTjtFQVhBO0lBQU0sbUJBQUE7SUFBcUIsYUFBQTtFQWUzQjtFQWRBO0lBQU8saUJBQUE7SUFBbUIsYUFBQTtFQWtCMUI7QUFDRjtBQWhCQSx1RUFBQTtBQUVBOztxQ0FBQTtBQUlBO0VBQ0UsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLHlDQUFBO0VBQ0EsaUNBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUVBLHdFQUFBO0VBQ0EsMkNBQUE7QUFlRjs7QUFaQTtFQUNFLGNBQUE7RUFDQSwyQkFBQTtFQUNBLDRDQUFBO0FBZUY7O0FBWkE7RUFDRSwwQkFBQTtBQWVGOztBQVpBLCtFQUFBO0FBQ0E7RUFDRSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0EsMkNBQUE7RUFDQSxnQ0FBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSx5RUFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFlRjs7QUFaQTs7RUFFRSxjQTNJVTtFQTRJViwyQkFBQTtFQUNBLDhDQUFBO0FBZUY7O0FBWkE7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFBbUIsWUFBQTtFQUFhLE9BQUE7RUFDaEMsV0FBQTtFQUFZLFdBQUE7RUFDWixvREFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0NBQUE7QUFrQkY7O0FBZkE7RUFBeUIsd0JBQUE7QUFtQnpCOztBQWpCQSw0QkFBQTtBQUNBO0VBQ0UsZUFBQTtFQUNBLFNBQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLGtDQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDBEQUFBO0VBQ0EsZUFBQTtFQUNBLFdBQUE7RUFDQSxrREFBQTtBQW9CRjs7QUFqQkE7RUFBbUIsd0JBQUE7QUFxQm5COztBQW5CQTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsY0EzS1c7RUE0S1gsdUJBQUE7RUFDQSxTQUFBO0VBQ0EsZUFBQTtFQUNBLGlEQUFBO0FBc0JGOztBQW5CQTtFQUNFLGNBeExVO0VBeUxWLHFDQUFBO0FBc0JGOztBQW5CQSx5QkFBQTtBQUNBO0VBQ0UsdUJBQUE7RUFDQSwyQkFBQTtBQXNCRjs7QUFuQkE7RUFDRSxnQkFBQTtFQUNBLG1CQUFBO0FBc0JGOztBQW5CQSx3QkFBQTtBQUNBO0VBQ0U7SUFBSyxtQkFBQTtJQUFxQix3Q0FBQTtFQXdCMUI7RUF2QkE7SUFBTSxzQkFBQTtJQUF3QiwyQ0FBQTtFQTJCOUI7RUExQkE7SUFBTyxtQkFBQTtJQUFxQix3Q0FBQTtFQThCNUI7QUFDRjtBQTVCQTtFQUNFLG1DQUFBO0FBOEJGOztBQTNCQSw2REFBQTtBQUNBO0VBQ0UsY0EvTVc7RUFnTlgsZ0RBQUE7QUE4QkY7O0FBNUJBO0VBQ0UsY0F4TlU7RUF5TlYsd0JBQUE7QUErQkY7O0FBNUJBLHdCQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0Esd0ZBQUE7RUFDQSwyQ0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSwyQ0FBQTtBQStCRjs7QUE1QkEsZ0NBQUE7QUFDQTtFQUNFLHlCQUFBO0VBQ0EsMkNBQUE7QUErQkY7O0FBNUJBO0VBQ0UsZ0JBQUE7QUErQkYiLCJmaWxlIjoiaGVhZGVyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogc3JjL2FwcC9zaGFyZWQvY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLmNvbXBvbmVudC5zY3NzICovXHJcblxyXG4kbmVvbi1ibHVlOiAjMDBFNUZGO1xyXG4kbmVvbi1saWxhYzogI2M1OTZmZjsgICAgICAgIC8vIGxpZ2h0ZXIgbGlsYWMgaGlnaGxpZ2h0XHJcbiRuZW9uLXZpb2xldDogIzhiNWNmZjsgICAgICAvLyBwcmltYXJ5IHZpb2xldC9saWxhYyBuZW9uXHJcbiRuZW9uLXZpb2xldC1kZWVwOiAjNWEyYmQ2OyAvLyBkYXJrZXIgbGlsYWMvdmlvbGV0IGZvciBkZXB0aFxyXG4kbmVvbi1yZWQ6ICNmZjJiNGY7XHJcbiR0ZXh0LWxpZ2h0OiAjZTZlZWYyO1xyXG5cclxuLyogSEVBREVSIEJBQ0tEUk9QICovXHJcbi5oZWFkZXItZ2xhc3Mge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMTMsMTYsMTgsMC45OCksIHJnYmEoOSwxMSwxMywwLjk4KSk7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDhweCk7XHJcbiAgY29sb3I6ICR0ZXh0LWxpZ2h0O1xyXG59XHJcblxyXG4uc2l0ZS1oZWFkZXIgeyBoZWlnaHQ6IDcycHg7IHotaW5kZXg6IDYwOyB9XHJcbi5oZWFkZXItaW5uZXIgeyBtYXgtd2lkdGg6IDEyMDBweDsgbWFyZ2luOjAgYXV0bzsgcGFkZGluZzowIDFyZW07IH1cclxuXHJcbi8qIEhFQURFUiBMT0dPIENBUFNVTEUgKi9cclxuLmhlYWRlci1jYXBzdWxlIHtcclxuICB3aWR0aDogNDJweDtcclxuICBoZWlnaHQ6IDQycHg7XHJcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwyNTUsMjU1LDAuMSksIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCkpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNik7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgZm9udC1zaXplOiAxLjA1cmVtO1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxuICB0ZXh0LXNoYWRvdzogMCAwIDhweCByZ2JhKDAsMjM4LDI1NSwwLjgpO1xyXG59XHJcblxyXG4ubG9nby1hY2NlbnQge1xyXG4gIGNvbG9yOiAjMDBlYWZmICFpbXBvcnRhbnQ7XHJcbiAgdGV4dC1zaGFkb3c6IDAgMCA2cHggcmdiYSgwLDI1NSwyNTUsMC44KTtcclxufVxyXG5cclxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgICDinKggTElMQUMgLyBWSU9MRVQgR1JFRVRJTkdcclxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09ICovXHJcblxyXG4vKlxyXG4gIG5lb24tZ3JlZXQ6XHJcbiAgIC0gcHJpbWFyeSBjb2xvciA9IGRhcmtlciBsaWxhYyBmb3IgYmFzZSB0ZXh0XHJcbiAgIC0gbGF5ZXJlZCBzb2Z0IGdsb3cgdXNpbmcgOiB0ZXh0LXNoYWRvdyBhbmQgcHNldWRvLWxheWVyXHJcbiAgIC0gYW5pbWF0aW9uczogYnJlYXRoaW5nIGdsb3cgKyBvY2Nhc2lvbmFsIHNoaW1tZXIgc3dlZXBcclxuICAgLSBzbWFsbCB0cmFuc2xhdGUgZm9yIG1pY3JvLW1vdGlvbiBzbyBpdCBcImZlZWxzIGFsaXZlXCJcclxuKi9cclxuXHJcbi5uZW9uLWdyZWV0IHtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGNvbG9yOiAkbmVvbi12aW9sZXQtZGVlcDtcclxuICBsZXR0ZXItc3BhY2luZzogMC4ycHg7XHJcbiAgbGluZS1oZWlnaHQ6IDE7XHJcbiAgdGV4dC1zaGFkb3c6XHJcbiAgICAwIDAgNnB4IHJnYmEoJG5lb24tbGlsYWMsIDAuNTUpLFxyXG4gICAgMCAwIDEycHggcmdiYSgkbmVvbi12aW9sZXQsIDAuMjgpLFxyXG4gICAgMCA2cHggMThweCByZ2JhKDAsMCwwLDAuMzUpO1xyXG5cclxuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XHJcbiAgdHJhbnNmb3JtLW9yaWdpbjogY2VudGVyO1xyXG4gIHdpbGwtY2hhbmdlOiB0cmFuc2Zvcm0sIHRleHQtc2hhZG93LCBvcGFjaXR5O1xyXG5cclxuICBhbmltYXRpb246XHJcbiAgICBncmVldEdsb3cgMi44cyBlYXNlLWluLW91dCBpbmZpbml0ZSxcclxuICAgIGdyZWV0RHJpZnQgMTBzIGVhc2UtaW4tb3V0IGluZmluaXRlLFxyXG4gICAgZ3JlZXRTaGltbWVyIDcuNXMgZWFzZS1pbi1vdXQgaW5maW5pdGU7XHJcbn1cclxuXHJcbi8qIGJyZWF0aGluZyBnbG93IChwcmltYXJ5KSAqL1xyXG5Aa2V5ZnJhbWVzIGdyZWV0R2xvdyB7XHJcbiAgMCUgICB7IHRleHQtc2hhZG93OiAwIDAgNnB4IHJnYmEoJG5lb24tbGlsYWMsMC40NSksIDAgMCAxMnB4IHJnYmEoJG5lb24tdmlvbGV0LDAuMTgpOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IG9wYWNpdHk6IC45NjsgfVxyXG4gIDQ1JSAgeyB0ZXh0LXNoYWRvdzogMCAwIDE4cHggcmdiYSgkbmVvbi1saWxhYywwLjkpLCAwIDAgMjhweCByZ2JhKCRuZW9uLXZpb2xldCwwLjM1KTsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpOyBvcGFjaXR5OiAxOyB9XHJcbiAgMTAwJSB7IHRleHQtc2hhZG93OiAwIDAgNnB4IHJnYmEoJG5lb24tbGlsYWMsMC40NSksIDAgMCAxMnB4IHJnYmEoJG5lb24tdmlvbGV0LDAuMTgpOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IG9wYWNpdHk6IC45NjsgfVxyXG59XHJcblxyXG4vKiB0aW55IHNsb3cgdmVydGljYWwgZHJpZnQgdG8ga2VlcCBpdCBvcmdhbmljICovXHJcbkBrZXlmcmFtZXMgZ3JlZXREcmlmdCB7XHJcbiAgMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IH1cclxuICA1MCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTAuNnB4KTsgfVxyXG4gIDEwMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IH1cclxufVxyXG5cclxuLyogc2hpbW1lciBzd2VlcCAoc3VidGxlIGhpZ2hsaWdodCBwYXNzKSAqL1xyXG5Aa2V5ZnJhbWVzIGdyZWV0U2hpbW1lciB7XHJcbiAgMCUgeyBmaWx0ZXI6IGJsdXIoMHB4KTsgb3BhY2l0eTogLjk2OyB9XHJcbiAgNDglIHsgb3BhY2l0eTogMTsgfVxyXG4gIDUwJSB7IGZpbHRlcjogYmx1cigwLjZweCk7IG9wYWNpdHk6IC45OTsgfVxyXG4gIDEwMCUgeyBmaWx0ZXI6IGJsdXIoMHB4KTsgb3BhY2l0eTogLjk2OyB9XHJcbn1cclxuXHJcbi8qIG1ha2Ugc3VyZSBzbWFsbC1zY3JlZW4gaGlkaW5nIHJlbWFpbnMgaW50YWN0IChjb250cm9sbGVkIHZpYSBIVE1MKSAqL1xyXG5cclxuLyogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICAg8J+UpSBMT0dPVVQg4oCUIERFRVAgUkVEIENZQkVSIE5FT05cclxuICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cclxuXHJcbi5idG4tbG9nb3V0LW5lb24tcmVkIHtcclxuICBwYWRkaW5nOiA2cHggMTRweDtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDQwLCA0MCwgMC4zMik7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDAsIDAsIDAuMDgpO1xyXG4gIGNvbG9yOiAjZmY3YjhlO1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG5cclxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjE4cyBlYXNlLCBib3gtc2hhZG93IC4ycyBlYXNlLCBjb2xvciAuMThzIGVhc2U7XHJcbiAgdGV4dC1zaGFkb3c6IDAgMCA2cHggcmdiYSgyNTUsIDgwLCA4MCwgMC42KTtcclxufVxyXG5cclxuLmJ0bi1sb2dvdXQtbmVvbi1yZWQ6aG92ZXIge1xyXG4gIGNvbG9yOiAjZmY0ZjZhO1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICBib3gtc2hhZG93OiAwIDAgMThweCByZ2JhKDI1NSwgNDAsIDQwLCAwLjQ1KTtcclxufVxyXG5cclxuLmJ0bi1sb2dvdXQtbmVvbi1yZWQ6YWN0aXZlIHtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMXB4KTtcclxufVxyXG5cclxuLyog4pqg77iPIFJlc3Qgb2YgeW91ciBleGlzdGluZyBTQ1NTIGJlbG93IHVuY2hhbmdlZCAoa2VwdCB0byBhdm9pZCBzaWRlIGVmZmVjdHMpICovXHJcbi5uYXYtbGluayB7XHJcbiAgYXBwZWFyYW5jZTpub25lO1xyXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbiAgY29sb3I6IHJnYmEoJHRleHQtbGlnaHQsIDAuOTIpO1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgcGFkZGluZzogOHB4IDEycHg7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIGN1cnNvcjpwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGNvbG9yIDE1MG1zIGVhc2UsIHRyYW5zZm9ybSAxNTBtcyBlYXNlLCBib3gtc2hhZG93IDE1MG1zIGVhc2U7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbn1cclxuXHJcbi5uYXYtbGluazpob3ZlcixcclxuLm5hdi1saW5rOmZvY3VzIHtcclxuICBjb2xvcjogJG5lb24tYmx1ZTtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XHJcbiAgYm94LXNoYWRvdzogMCA4cHggMjhweCByZ2JhKCRuZW9uLWJsdWUsIDAuMDMpO1xyXG59XHJcblxyXG4ubmF2LWxpbms6OmFmdGVyIHtcclxuICBjb250ZW50OlwiXCI7XHJcbiAgcG9zaXRpb246YWJzb2x1dGU7IGJvdHRvbTotM3B4OyBsZWZ0OjA7XHJcbiAgd2lkdGg6MTAwJTsgaGVpZ2h0OjJweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsICRuZW9uLWJsdWUsICRuZW9uLXZpb2xldCk7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC0xMDAlKTtcclxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjI4cyBlYXNlO1xyXG59XHJcblxyXG4ubmF2LWxpbms6aG92ZXI6OmFmdGVyIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDApOyB9XHJcblxyXG4vKiBtb2JpbGUgbmF2IHVuY2hhbmdlZC4uLiAqL1xyXG4ubW9iaWxlLW5hdiB7XHJcbiAgcG9zaXRpb246IGZpeGVkO1xyXG4gIHRvcDogNzJweDtcclxuICBsZWZ0OiAwO1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMTAsMTQsMTcsMC45Nik7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDhweCk7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMjAlKTtcclxuICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjI4cyBjdWJpYy1iZXppZXIoLjIsLjgsLjMsMSk7XHJcbiAgcGFkZGluZzogMThweCAwO1xyXG4gIHotaW5kZXg6IDQwO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpO1xyXG59XHJcblxyXG4ubW9iaWxlLW5hdi5vcGVuIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyB9XHJcblxyXG4ubW9iaWxlLWl0ZW0ge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIHBhZGRpbmc6IDE0cHggMjJweDtcclxuICB0ZXh0LWFsaWduOiBsZWZ0O1xyXG4gIGNvbG9yOiAkdGV4dC1saWdodDtcclxuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICBib3JkZXI6IDA7XHJcbiAgZm9udC1zaXplOiAxcmVtO1xyXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgLjJzIGVhc2UsIGNvbG9yIC4ycyBlYXNlO1xyXG59XHJcblxyXG4ubW9iaWxlLWl0ZW06aG92ZXIge1xyXG4gIGNvbG9yOiAkbmVvbi1ibHVlO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wMyk7XHJcbn1cclxuXHJcbi8qIEhlYWRlciBzaHJpbmsgZWZmZWN0ICovXHJcbi5oZWFkZXItc2Nyb2xsZWQge1xyXG4gIGhlaWdodDogNjJweCAhaW1wb3J0YW50O1xyXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMHB4KTtcclxufVxyXG5cclxuLmhlYWRlci1zY3JvbGxlZCAuaGVhZGVyLWlubmVyIHtcclxuICBwYWRkaW5nLXRvcDogNHB4O1xyXG4gIHBhZGRpbmctYm90dG9tOiA0cHg7XHJcbn1cclxuXHJcbi8qIE5lb24gcHVsc2Ugb24gYmFkZ2UgKi9cclxuQGtleWZyYW1lcyBuZW9uUHVsc2Uge1xyXG4gIDAlIHsgdHJhbnNmb3JtOiBzY2FsZSgxKTsgYm94LXNoYWRvdzogMCAwIDAgcmdiYSgkbmVvbi1ibHVlLDAuNCk7IH1cclxuICA1MCUgeyB0cmFuc2Zvcm06IHNjYWxlKDEuMTgpOyBib3gtc2hhZG93OiAwIDAgMTJweCByZ2JhKCRuZW9uLWJsdWUsMC44KTsgfVxyXG4gIDEwMCUgeyB0cmFuc2Zvcm06IHNjYWxlKDEpOyBib3gtc2hhZG93OiAwIDAgMCByZ2JhKCRuZW9uLWJsdWUsMC40KTsgfVxyXG59XHJcblxyXG4uY2FydC1iYWRnZSB7XHJcbiAgYW5pbWF0aW9uOiBuZW9uUHVsc2UgLjc1cyBlYXNlLW91dDtcclxufVxyXG5cclxuLyoga2VlcCBjbG9zZS1idG4gYW5kIGhlYWRlciBjYXBzdWxlIHN0eWxlcyB1bmNoYW5nZWQgYmVsb3cgKi9cclxuLmNsb3NlLWJ0biB7XHJcbiAgY29sb3I6ICR0ZXh0LWxpZ2h0O1xyXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMnMgZWFzZSwgY29sb3IgLjJzIGVhc2U7XHJcbn1cclxuLmNsb3NlLWJ0bjpob3ZlciB7XHJcbiAgY29sb3I6ICRuZW9uLWJsdWU7XHJcbiAgdHJhbnNmb3JtOiByb3RhdGUoOTBkZWcpO1xyXG59XHJcblxyXG4vKiBIRUFERVIgbG9nbyBjYXBzdWxlICovXHJcbi5oZWFkZXItY2Fwc3VsZSB7XHJcbiAgd2lkdGg6IDQycHg7XHJcbiAgaGVpZ2h0OiA0MnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgyNTUsMjU1LDI1NSwwLjEpLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpKTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDYpO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIGZvbnQtc2l6ZTogMS4wNXJlbTtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgdGV4dC1zaGFkb3c6IDAgMCA4cHggcmdiYSgwLDIzOCwyNTUsMC44KTtcclxufVxyXG5cclxuLyogU2FtZSBhY2NlbnQgY29sb3IgYXMgZm9vdGVyICovXHJcbi5sb2dvLWFjY2VudCB7XHJcbiAgY29sb3I6ICMwMGVhZmYgIWltcG9ydGFudDtcclxuICB0ZXh0LXNoYWRvdzogMCAwIDZweCByZ2JhKDAsMjU1LDI1NSwwLjgpO1xyXG59XHJcblxyXG4ubG9nby10aXRsZSB7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxufVxyXG4iXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvaGVhZGVyL2hlYWRlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEIsMkRBQUE7QUFTQSxvQkFBQTtBQUNBO0VBQ0Usa0ZBQUE7RUFDQSxrREFBQTtFQUNBLDBCQUFBO0VBQ0EsY0FQVztBQUNiOztBQVNBO0VBQWUsWUFBQTtFQUFjLFdBQUE7QUFKN0I7O0FBS0E7RUFBZ0IsaUJBQUE7RUFBbUIsY0FBQTtFQUFlLGVBQUE7QUFDbEQ7O0FBQ0Esd0JBQUE7QUFDQTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSx3RkFBQTtFQUNBLDJDQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLDJDQUFBO0FBRUY7O0FBQ0E7RUFDRSx5QkFBQTtFQUNBLDJDQUFBO0FBRUY7O0FBQ0E7O2dDQUFBO0FBSUE7Ozs7OztDQUFBO0FBUUE7RUFDRSxnQkFBQTtFQUNBLGNBbERpQjtFQW1EakIscUJBQUE7RUFDQSxjQUFBO0VBQ0EsaUhBQ0U7RUFJRixxQkFBQTtFQUNBLHdCQUFBO0VBQ0EsNENBQUE7RUFFQSwySEFDRTtBQU5KOztBQVdBLDZCQUFBO0FBQ0E7RUFDRTtJQUFPLGlGQUFBO0lBQStFLHdCQUFBO0lBQTBCLGFBQUE7RUFMaEg7RUFNQTtJQUFPLGlGQUFBO0lBQStFLDJCQUFBO0lBQTZCLFVBQUE7RUFEbkg7RUFFQTtJQUFPLGlGQUFBO0lBQStFLHdCQUFBO0lBQTBCLGFBQUE7RUFHaEg7QUFDRjtBQURBLGdEQUFBO0FBQ0E7RUFDRTtJQUFLLHdCQUFBO0VBSUw7RUFIQTtJQUFNLDZCQUFBO0VBTU47RUFMQTtJQUFPLHdCQUFBO0VBUVA7QUFDRjtBQU5BLDBDQUFBO0FBQ0E7RUFDRTtJQUFLLGlCQUFBO0lBQW1CLGFBQUE7RUFVeEI7RUFUQTtJQUFNLFVBQUE7RUFZTjtFQVhBO0lBQU0sbUJBQUE7SUFBcUIsYUFBQTtFQWUzQjtFQWRBO0lBQU8saUJBQUE7SUFBbUIsYUFBQTtFQWtCMUI7QUFDRjtBQWhCQSx1RUFBQTtBQUVBOztxQ0FBQTtBQUlBO0VBQ0UsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLHlDQUFBO0VBQ0EsaUNBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUVBLHdFQUFBO0VBQ0EsMkNBQUE7QUFlRjs7QUFaQTtFQUNFLGNBQUE7RUFDQSwyQkFBQTtFQUNBLDRDQUFBO0FBZUY7O0FBWkE7RUFDRSwwQkFBQTtBQWVGOztBQVpBLCtFQUFBO0FBQ0E7RUFDRSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0EsMkNBQUE7RUFDQSxnQ0FBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSx5RUFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFlRjs7QUFaQTs7RUFFRSxjQTNJVTtFQTRJViwyQkFBQTtFQUNBLDhDQUFBO0FBZUY7O0FBWkE7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFBbUIsWUFBQTtFQUFhLE9BQUE7RUFDaEMsV0FBQTtFQUFZLFdBQUE7RUFDWixvREFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0NBQUE7QUFrQkY7O0FBZkE7RUFBeUIsd0JBQUE7QUFtQnpCOztBQWpCQSw0QkFBQTtBQUNBO0VBQ0UsZUFBQTtFQUNBLFNBQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLGtDQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDBEQUFBO0VBQ0EsZUFBQTtFQUNBLFdBQUE7RUFDQSxrREFBQTtBQW9CRjs7QUFqQkE7RUFBbUIsd0JBQUE7QUFxQm5COztBQW5CQTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsY0EzS1c7RUE0S1gsdUJBQUE7RUFDQSxTQUFBO0VBQ0EsZUFBQTtFQUNBLGlEQUFBO0FBc0JGOztBQW5CQTtFQUNFLGNBeExVO0VBeUxWLHFDQUFBO0FBc0JGOztBQW5CQSx5QkFBQTtBQUNBO0VBQ0UsdUJBQUE7RUFDQSwyQkFBQTtBQXNCRjs7QUFuQkE7RUFDRSxnQkFBQTtFQUNBLG1CQUFBO0FBc0JGOztBQW5CQSx3QkFBQTtBQUNBO0VBQ0U7SUFBSyxtQkFBQTtJQUFxQix3Q0FBQTtFQXdCMUI7RUF2QkE7SUFBTSxzQkFBQTtJQUF3QiwyQ0FBQTtFQTJCOUI7RUExQkE7SUFBTyxtQkFBQTtJQUFxQix3Q0FBQTtFQThCNUI7QUFDRjtBQTVCQTtFQUNFLG1DQUFBO0FBOEJGOztBQTNCQSw2REFBQTtBQUNBO0VBQ0UsY0EvTVc7RUFnTlgsZ0RBQUE7QUE4QkY7O0FBNUJBO0VBQ0UsY0F4TlU7RUF5TlYsd0JBQUE7QUErQkY7O0FBNUJBLHdCQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG1CQUFBO0VBQ0Esd0ZBQUE7RUFDQSwyQ0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSwyQ0FBQTtBQStCRjs7QUE1QkEsZ0NBQUE7QUFDQTtFQUNFLHlCQUFBO0VBQ0EsMkNBQUE7QUErQkY7O0FBNUJBO0VBQ0UsZ0JBQUE7QUErQkY7QUFDQSw0MllBQTQyWSIsInNvdXJjZXNDb250ZW50IjpbIi8qIHNyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvaGVhZGVyL2hlYWRlci5jb21wb25lbnQuc2NzcyAqL1xyXG5cclxuJG5lb24tYmx1ZTogIzAwRTVGRjtcclxuJG5lb24tbGlsYWM6ICNjNTk2ZmY7ICAgICAgICAvLyBsaWdodGVyIGxpbGFjIGhpZ2hsaWdodFxyXG4kbmVvbi12aW9sZXQ6ICM4YjVjZmY7ICAgICAgLy8gcHJpbWFyeSB2aW9sZXQvbGlsYWMgbmVvblxyXG4kbmVvbi12aW9sZXQtZGVlcDogIzVhMmJkNjsgLy8gZGFya2VyIGxpbGFjL3Zpb2xldCBmb3IgZGVwdGhcclxuJG5lb24tcmVkOiAjZmYyYjRmO1xyXG4kdGV4dC1saWdodDogI2U2ZWVmMjtcclxuXHJcbi8qIEhFQURFUiBCQUNLRFJPUCAqL1xyXG4uaGVhZGVyLWdsYXNzIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDEzLDE2LDE4LDAuOTgpLCByZ2JhKDksMTEsMTMsMC45OCkpO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDMpO1xyXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cig4cHgpO1xyXG4gIGNvbG9yOiAkdGV4dC1saWdodDtcclxufVxyXG5cclxuLnNpdGUtaGVhZGVyIHsgaGVpZ2h0OiA3MnB4OyB6LWluZGV4OiA2MDsgfVxyXG4uaGVhZGVyLWlubmVyIHsgbWF4LXdpZHRoOiAxMjAwcHg7IG1hcmdpbjowIGF1dG87IHBhZGRpbmc6MCAxcmVtOyB9XHJcblxyXG4vKiBIRUFERVIgTE9HTyBDQVBTVUxFICovXHJcbi5oZWFkZXItY2Fwc3VsZSB7XHJcbiAgd2lkdGg6IDQycHg7XHJcbiAgaGVpZ2h0OiA0MnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgyNTUsMjU1LDI1NSwwLjEpLCByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpKTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDYpO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIGZvbnQtc2l6ZTogMS4wNXJlbTtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgdGV4dC1zaGFkb3c6IDAgMCA4cHggcmdiYSgwLDIzOCwyNTUsMC44KTtcclxufVxyXG5cclxuLmxvZ28tYWNjZW50IHtcclxuICBjb2xvcjogIzAwZWFmZiAhaW1wb3J0YW50O1xyXG4gIHRleHQtc2hhZG93OiAwIDAgNnB4IHJnYmEoMCwyNTUsMjU1LDAuOCk7XHJcbn1cclxuXHJcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PVxyXG4gICAgw6LCnMKoIExJTEFDIC8gVklPTEVUIEdSRUVUSU5HXHJcbiAgID09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xyXG5cclxuLypcclxuICBuZW9uLWdyZWV0OlxyXG4gICAtIHByaW1hcnkgY29sb3IgPSBkYXJrZXIgbGlsYWMgZm9yIGJhc2UgdGV4dFxyXG4gICAtIGxheWVyZWQgc29mdCBnbG93IHVzaW5nIDogdGV4dC1zaGFkb3cgYW5kIHBzZXVkby1sYXllclxyXG4gICAtIGFuaW1hdGlvbnM6IGJyZWF0aGluZyBnbG93ICsgb2NjYXNpb25hbCBzaGltbWVyIHN3ZWVwXHJcbiAgIC0gc21hbGwgdHJhbnNsYXRlIGZvciBtaWNyby1tb3Rpb24gc28gaXQgXCJmZWVscyBhbGl2ZVwiXHJcbiovXHJcblxyXG4ubmVvbi1ncmVldCB7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBjb2xvcjogJG5lb24tdmlvbGV0LWRlZXA7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xyXG4gIGxpbmUtaGVpZ2h0OiAxO1xyXG4gIHRleHQtc2hhZG93OlxyXG4gICAgMCAwIDZweCByZ2JhKCRuZW9uLWxpbGFjLCAwLjU1KSxcclxuICAgIDAgMCAxMnB4IHJnYmEoJG5lb24tdmlvbGV0LCAwLjI4KSxcclxuICAgIDAgNnB4IDE4cHggcmdiYSgwLDAsMCwwLjM1KTtcclxuXHJcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gIHRyYW5zZm9ybS1vcmlnaW46IGNlbnRlcjtcclxuICB3aWxsLWNoYW5nZTogdHJhbnNmb3JtLCB0ZXh0LXNoYWRvdywgb3BhY2l0eTtcclxuXHJcbiAgYW5pbWF0aW9uOlxyXG4gICAgZ3JlZXRHbG93IDIuOHMgZWFzZS1pbi1vdXQgaW5maW5pdGUsXHJcbiAgICBncmVldERyaWZ0IDEwcyBlYXNlLWluLW91dCBpbmZpbml0ZSxcclxuICAgIGdyZWV0U2hpbW1lciA3LjVzIGVhc2UtaW4tb3V0IGluZmluaXRlO1xyXG59XHJcblxyXG4vKiBicmVhdGhpbmcgZ2xvdyAocHJpbWFyeSkgKi9cclxuQGtleWZyYW1lcyBncmVldEdsb3cge1xyXG4gIDAlICAgeyB0ZXh0LXNoYWRvdzogMCAwIDZweCByZ2JhKCRuZW9uLWxpbGFjLDAuNDUpLCAwIDAgMTJweCByZ2JhKCRuZW9uLXZpb2xldCwwLjE4KTsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyBvcGFjaXR5OiAuOTY7IH1cclxuICA0NSUgIHsgdGV4dC1zaGFkb3c6IDAgMCAxOHB4IHJnYmEoJG5lb24tbGlsYWMsMC45KSwgMCAwIDI4cHggcmdiYSgkbmVvbi12aW9sZXQsMC4zNSk7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTsgb3BhY2l0eTogMTsgfVxyXG4gIDEwMCUgeyB0ZXh0LXNoYWRvdzogMCAwIDZweCByZ2JhKCRuZW9uLWxpbGFjLDAuNDUpLCAwIDAgMTJweCByZ2JhKCRuZW9uLXZpb2xldCwwLjE4KTsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyBvcGFjaXR5OiAuOTY7IH1cclxufVxyXG5cclxuLyogdGlueSBzbG93IHZlcnRpY2FsIGRyaWZ0IHRvIGtlZXAgaXQgb3JnYW5pYyAqL1xyXG5Aa2V5ZnJhbWVzIGdyZWV0RHJpZnQge1xyXG4gIDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyB9XHJcbiAgNTAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0wLjZweCk7IH1cclxuICAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApOyB9XHJcbn1cclxuXHJcbi8qIHNoaW1tZXIgc3dlZXAgKHN1YnRsZSBoaWdobGlnaHQgcGFzcykgKi9cclxuQGtleWZyYW1lcyBncmVldFNoaW1tZXIge1xyXG4gIDAlIHsgZmlsdGVyOiBibHVyKDBweCk7IG9wYWNpdHk6IC45NjsgfVxyXG4gIDQ4JSB7IG9wYWNpdHk6IDE7IH1cclxuICA1MCUgeyBmaWx0ZXI6IGJsdXIoMC42cHgpOyBvcGFjaXR5OiAuOTk7IH1cclxuICAxMDAlIHsgZmlsdGVyOiBibHVyKDBweCk7IG9wYWNpdHk6IC45NjsgfVxyXG59XHJcblxyXG4vKiBtYWtlIHN1cmUgc21hbGwtc2NyZWVuIGhpZGluZyByZW1haW5zIGludGFjdCAoY29udHJvbGxlZCB2aWEgSFRNTCkgKi9cclxuXHJcbi8qID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XHJcbiAgIMOwwp/ClMKlIExPR09VVCDDosKAwpQgREVFUCBSRUQgQ1lCRVIgTkVPTlxyXG4gICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xyXG5cclxuLmJ0bi1sb2dvdXQtbmVvbi1yZWQge1xyXG4gIHBhZGRpbmc6IDZweCAxNHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgNDAsIDQwLCAwLjMyKTtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMCwgMCwgMC4wOCk7XHJcbiAgY29sb3I6ICNmZjdiOGU7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcblxyXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMThzIGVhc2UsIGJveC1zaGFkb3cgLjJzIGVhc2UsIGNvbG9yIC4xOHMgZWFzZTtcclxuICB0ZXh0LXNoYWRvdzogMCAwIDZweCByZ2JhKDI1NSwgODAsIDgwLCAwLjYpO1xyXG59XHJcblxyXG4uYnRuLWxvZ291dC1uZW9uLXJlZDpob3ZlciB7XHJcbiAgY29sb3I6ICNmZjRmNmE7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gIGJveC1zaGFkb3c6IDAgMCAxOHB4IHJnYmEoMjU1LCA0MCwgNDAsIDAuNDUpO1xyXG59XHJcblxyXG4uYnRuLWxvZ291dC1uZW9uLXJlZDphY3RpdmUge1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgxcHgpO1xyXG59XHJcblxyXG4vKiDDosKawqDDr8K4wo8gUmVzdCBvZiB5b3VyIGV4aXN0aW5nIFNDU1MgYmVsb3cgdW5jaGFuZ2VkIChrZXB0IHRvIGF2b2lkIHNpZGUgZWZmZWN0cykgKi9cclxuLm5hdi1saW5rIHtcclxuICBhcHBlYXJhbmNlOm5vbmU7XHJcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjAzKTtcclxuICBjb2xvcjogcmdiYSgkdGV4dC1saWdodCwgMC45Mik7XHJcbiAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICBwYWRkaW5nOiA4cHggMTJweDtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgY3Vyc29yOnBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogY29sb3IgMTUwbXMgZWFzZSwgdHJhbnNmb3JtIDE1MG1zIGVhc2UsIGJveC1zaGFkb3cgMTUwbXMgZWFzZTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG5cclxuLm5hdi1saW5rOmhvdmVyLFxyXG4ubmF2LWxpbms6Zm9jdXMge1xyXG4gIGNvbG9yOiAkbmVvbi1ibHVlO1xyXG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICBib3gtc2hhZG93OiAwIDhweCAyOHB4IHJnYmEoJG5lb24tYmx1ZSwgMC4wMyk7XHJcbn1cclxuXHJcbi5uYXYtbGluazo6YWZ0ZXIge1xyXG4gIGNvbnRlbnQ6XCJcIjtcclxuICBwb3NpdGlvbjphYnNvbHV0ZTsgYm90dG9tOi0zcHg7IGxlZnQ6MDtcclxuICB3aWR0aDoxMDAlOyBoZWlnaHQ6MnB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgJG5lb24tYmx1ZSwgJG5lb24tdmlvbGV0KTtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwMCUpO1xyXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMjhzIGVhc2U7XHJcbn1cclxuXHJcbi5uYXYtbGluazpob3Zlcjo6YWZ0ZXIgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMCk7IH1cclxuXHJcbi8qIG1vYmlsZSBuYXYgdW5jaGFuZ2VkLi4uICovXHJcbi5tb2JpbGUtbmF2IHtcclxuICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgdG9wOiA3MnB4O1xyXG4gIGxlZnQ6IDA7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgxMCwxNCwxNywwLjk2KTtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoOHB4KTtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTEyMCUpO1xyXG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAuMjhzIGN1YmljLWJlemllciguMiwuOCwuMywxKTtcclxuICBwYWRkaW5nOiAxOHB4IDA7XHJcbiAgei1pbmRleDogNDA7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbn1cclxuXHJcbi5tb2JpbGUtbmF2Lm9wZW4geyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IH1cclxuXHJcbi5tb2JpbGUtaXRlbSB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgcGFkZGluZzogMTRweCAyMnB4O1xyXG4gIHRleHQtYWxpZ246IGxlZnQ7XHJcbiAgY29sb3I6ICR0ZXh0LWxpZ2h0O1xyXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xyXG4gIGJvcmRlcjogMDtcclxuICBmb250LXNpemU6IDFyZW07XHJcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAuMnMgZWFzZSwgY29sb3IgLjJzIGVhc2U7XHJcbn1cclxuXHJcbi5tb2JpbGUtaXRlbTpob3ZlciB7XHJcbiAgY29sb3I6ICRuZW9uLWJsdWU7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjAzKTtcclxufVxyXG5cclxuLyogSGVhZGVyIHNocmluayBlZmZlY3QgKi9cclxuLmhlYWRlci1zY3JvbGxlZCB7XHJcbiAgaGVpZ2h0OiA2MnB4ICFpbXBvcnRhbnQ7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEwcHgpO1xyXG59XHJcblxyXG4uaGVhZGVyLXNjcm9sbGVkIC5oZWFkZXItaW5uZXIge1xyXG4gIHBhZGRpbmctdG9wOiA0cHg7XHJcbiAgcGFkZGluZy1ib3R0b206IDRweDtcclxufVxyXG5cclxuLyogTmVvbiBwdWxzZSBvbiBiYWRnZSAqL1xyXG5Aa2V5ZnJhbWVzIG5lb25QdWxzZSB7XHJcbiAgMCUgeyB0cmFuc2Zvcm06IHNjYWxlKDEpOyBib3gtc2hhZG93OiAwIDAgMCByZ2JhKCRuZW9uLWJsdWUsMC40KTsgfVxyXG4gIDUwJSB7IHRyYW5zZm9ybTogc2NhbGUoMS4xOCk7IGJveC1zaGFkb3c6IDAgMCAxMnB4IHJnYmEoJG5lb24tYmx1ZSwwLjgpOyB9XHJcbiAgMTAwJSB7IHRyYW5zZm9ybTogc2NhbGUoMSk7IGJveC1zaGFkb3c6IDAgMCAwIHJnYmEoJG5lb24tYmx1ZSwwLjQpOyB9XHJcbn1cclxuXHJcbi5jYXJ0LWJhZGdlIHtcclxuICBhbmltYXRpb246IG5lb25QdWxzZSAuNzVzIGVhc2Utb3V0O1xyXG59XHJcblxyXG4vKiBrZWVwIGNsb3NlLWJ0biBhbmQgaGVhZGVyIGNhcHN1bGUgc3R5bGVzIHVuY2hhbmdlZCBiZWxvdyAqL1xyXG4uY2xvc2UtYnRuIHtcclxuICBjb2xvcjogJHRleHQtbGlnaHQ7XHJcbiAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4ycyBlYXNlLCBjb2xvciAuMnMgZWFzZTtcclxufVxyXG4uY2xvc2UtYnRuOmhvdmVyIHtcclxuICBjb2xvcjogJG5lb24tYmx1ZTtcclxuICB0cmFuc2Zvcm06IHJvdGF0ZSg5MGRlZyk7XHJcbn1cclxuXHJcbi8qIEhFQURFUiBsb2dvIGNhcHN1bGUgKi9cclxuLmhlYWRlci1jYXBzdWxlIHtcclxuICB3aWR0aDogNDJweDtcclxuICBoZWlnaHQ6IDQycHg7XHJcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwyNTUsMjU1LDAuMSksIHJnYmEoMjU1LDI1NSwyNTUsMC4wNCkpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNik7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgZm9udC1zaXplOiAxLjA1cmVtO1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxuICB0ZXh0LXNoYWRvdzogMCAwIDhweCByZ2JhKDAsMjM4LDI1NSwwLjgpO1xyXG59XHJcblxyXG4vKiBTYW1lIGFjY2VudCBjb2xvciBhcyBmb290ZXIgKi9cclxuLmxvZ28tYWNjZW50IHtcclxuICBjb2xvcjogIzAwZWFmZiAhaW1wb3J0YW50O1xyXG4gIHRleHQtc2hhZG93OiAwIDAgNnB4IHJnYmEoMCwyNTUsMjU1LDAuOCk7XHJcbn1cclxuXHJcbi5sb2dvLXRpdGxlIHtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}


/***/ }),

/***/ 2518:
/*!********************************************************************!*\
  !*** ./src/app/shared/components/mini-cart/mini-cart.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MiniCartComponent: () => (/* binding */ MiniCartComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var src_app_core_services_cart_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/core/services/cart.service */ 3661);
/* harmony import */ var src_app_core_services_cart_ui_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/core/services/cart-ui.service */ 9191);
/* harmony import */ var src_app_core_services_order_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/core/services/order.service */ 8544);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);






function MiniCartComponent_div_0_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Your cart is empty ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 7)(3, "a", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function MiniCartComponent_div_0_div_6_Template_a_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r3.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Browse products");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
}
function MiniCartComponent_div_0_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "img", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 18)(3, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const it_r6 = ctx.$implicit;
    let tmp_3_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", (it_r6.product == null ? null : it_r6.product.image) || "assets/images/placeholder.png", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](it_r6.product == null ? null : it_r6.product.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("Qty: ", it_r6.qty, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" $", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](9, 4, ((tmp_3_0 = it_r6.product == null ? null : it_r6.product.price) !== null && tmp_3_0 !== undefined ? tmp_3_0 : 0) * it_r6.qty, "1.2-2"), " ");
  }
}
function MiniCartComponent_div_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, MiniCartComponent_div_0_div_7_div_1_Template, 10, 7, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 11)(3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](7, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 13)(9, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function MiniCartComponent_div_0_div_7_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r7.checkoutFromMiniCart());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "a", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function MiniCartComponent_div_0_div_7_Template_a_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r9.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Open cart");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r2.items);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" $", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](7, 4, ctx_r2.getTotal(), "1.2-2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r2.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r2.submitting ? "Processing\u2026" : "Checkout", " ");
  }
}
function MiniCartComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 1)(1, "div", 2)(2, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Cart");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function MiniCartComponent_div_0_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r11);
      const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r10.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "\u2715");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](6, MiniCartComponent_div_0_div_6_Template, 5, 0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, MiniCartComponent_div_0_div_7_Template, 13, 7, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.items.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.items.length > 0);
  }
}
class MiniCartComponent {
  constructor(cart, ui, orders, router) {
    this.cart = cart;
    this.ui = ui;
    this.orders = orders;
    this.router = router;
    this.open = false;
    this.items = [];
    this.subs = [];
    this.submitting = false;
  }
  ngOnInit() {
    // subscribe to UI open observable
    this.subs.push(this.ui.open$.subscribe(v => {
      this.open = !!v;
      // helpful debug log
      // console.log('[MiniCart] open$', v);
    }));
    // subscribe to cart items
    this.subs.push(this.cart.cart$.subscribe(items => {
      this.items = Array.isArray(items) ? items : [];
    }));
  }
  ngOnDestroy() {
    this.subs.forEach(s => s.unsubscribe());
    this.subs = [];
  }
  close() {
    this.ui.close();
  }
  openCart() {
    this.ui.open();
  }
  getTotal() {
    return this.items.reduce((sum, it) => sum + (it.product?.price ?? 0) * (it.qty ?? 1), 0);
  }
  checkoutFromMiniCart() {
    // Clear previous stored shipping and payment info to force re-entering checkout steps
    localStorage.removeItem('sv_checkout_shipping');
    localStorage.removeItem('sv_checkout_payment');
    const shipping = JSON.parse(localStorage.getItem('sv_checkout_shipping') || 'null');
    const paymentRaw = localStorage.getItem('sv_checkout_payment');
    let payment = paymentRaw;
    try {
      payment = paymentRaw ? JSON.parse(paymentRaw) : paymentRaw;
    } catch {}
    if (!shipping || !payment) {
      this.close();
      this.router.navigate(['/checkout/shipping']);
      return;
    }
    if (!this.items || this.items.length === 0) return;
    const total = this.getTotal();
    this.submitting = true;
    this.orders.createOrder(this.items, shipping, payment, total).subscribe({
      next: order => {
        this.cart.clear();
        this.close();
        this.router.navigate(['/checkout/success'], {
          state: {
            orderId: order.id
          }
        });
      },
      error: err => {
        console.error('Mini-cart checkout failed', err);
        this.submitting = false;
      },
      complete: () => {
        this.submitting = false;
      }
    });
  }
  static {
    this.ɵfac = function MiniCartComponent_Factory(t) {
      return new (t || MiniCartComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_core_services_cart_service__WEBPACK_IMPORTED_MODULE_0__.CartService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_core_services_cart_ui_service__WEBPACK_IMPORTED_MODULE_1__.CartUiService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_core_services_order_service__WEBPACK_IMPORTED_MODULE_2__.OrderService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: MiniCartComponent,
      selectors: [["app-mini-cart"]],
      decls: 1,
      vars: 1,
      consts: [["class", "mini-cart-panel", 4, "ngIf"], [1, "mini-cart-panel"], [1, "mini-cart-header"], [3, "click"], ["class", "empty-cart", 4, "ngIf"], ["class", "mini-cart-items", 4, "ngIf"], [1, "empty-cart"], [1, "mt-3"], ["routerLink", "/shop", 1, "empty-cart-link", 3, "click"], [1, "mini-cart-items"], ["class", "mini-cart-item", 4, "ngFor", "ngForOf"], [1, "mini-cart-total"], [1, "total-amount"], [1, "mini-cart-actions"], [1, "btn-checkout", 3, "disabled", "click"], ["routerLink", "/cart", 1, "btn-open-cart", 3, "click"], [1, "mini-cart-item"], [1, "item-img", 3, "src"], [1, "item-info"], [1, "item-name"], [1, "item-qty"], [1, "item-price"]],
      template: function MiniCartComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, MiniCartComponent_div_0_Template, 8, 2, "div", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.open);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_5__.DecimalPipe],
      styles: [".mini-cart-panel[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 90px;\n  right: 24px;\n  width: 350px;\n  padding: 16px;\n  z-index: 50;\n  border-radius: 16px;\n  background: rgba(15, 15, 20, 0.92);\n  backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  box-shadow: 0 0 22px rgba(0, 229, 255, 0.45), 0 0 18px rgba(176, 38, 255, 0.35);\n}\n\n\n\n.mini-cart-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n  color: #e2e2ff;\n}\n.mini-cart-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 600;\n  text-shadow: 0 0 6px #b026ff;\n}\n.mini-cart-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #aaa;\n  transition: 0.2s;\n}\n.mini-cart-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\n\n\n\n.empty-cart[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #bbb;\n}\n\n.empty-cart-link[_ngcontent-%COMP%] {\n  color: #00e5ff;\n  text-shadow: 0 0 6px #00e5ff;\n}\n\n\n\n.mini-cart-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n}\n\n.item-img[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 10px;\n  object-fit: cover;\n}\n\n.item-info[_ngcontent-%COMP%] {\n  flex: 1;\n  color: #ddddff;\n  font-size: 0.875rem;\n}\n\n.item-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n\n.item-qty[_ngcontent-%COMP%] {\n  color: #aaa;\n  font-size: 0.75rem;\n}\n\n.item-price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #00e5ff;\n  text-shadow: 0 0 8px #00e5ff;\n}\n\n\n\n.mini-cart-total[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 14px 0;\n  color: #ccc;\n  font-size: 0.95rem;\n}\n\n.total-amount[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #b026ff;\n  text-shadow: 0 0 10px #b026ff;\n}\n\n\n\n.mini-cart-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n\n.btn-checkout[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 10px;\n  border-radius: 10px;\n  background: linear-gradient(135deg, #00e5ff, #b026ff);\n  color: black;\n  font-weight: 600;\n  box-shadow: 0 0 12px #00e5ff, 0 0 12px #b026ff;\n  transition: 0.3s;\n}\n\n.btn-checkout[_ngcontent-%COMP%]:hover {\n  filter: brightness(1.15);\n}\n\n.btn-open-cart[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  padding: 10px;\n  color: #e2e2ff;\n  border-radius: 10px;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n\n.btn-open-cart[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.06);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1pbmktY2FydC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxTQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsV0FBQTtFQUNBLG1CQUFBO0VBRUEsa0NBQUE7RUFDQSwyQkFBQTtFQUNBLDJDQUFBO0VBRUEsK0VBQUE7QUFESjs7QUFLRSxXQUFBO0FBQ0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtBQUZKO0FBSUk7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSw0QkFBQTtBQUZOO0FBS0k7RUFDRSxXQUFBO0VBQ0EsZ0JBQUE7QUFITjtBQU1JO0VBQ0UsV0FBQTtBQUpOOztBQVFFLGVBQUE7QUFDQTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtBQUxKOztBQVFFO0VBQ0UsY0FBQTtFQUNBLDRCQUFBO0FBTEo7O0FBUUUsVUFBQTtBQUNBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLG9CQUFBO0VBQ0Esa0RBQUE7QUFMSjs7QUFRRTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxpQkFBQTtBQUxKOztBQVFFO0VBQ0UsT0FBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQUxKOztBQVFFO0VBQ0UsZ0JBQUE7QUFMSjs7QUFRRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtBQUxKOztBQVFFO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsNEJBQUE7QUFMSjs7QUFRRSxVQUFBO0FBQ0E7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0FBTEo7O0FBUUU7RUFDRSxpQkFBQTtFQUNBLGNBQUE7RUFDQSw2QkFBQTtBQUxKOztBQVFFLFlBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxTQUFBO0FBTEo7O0FBUUU7RUFDRSxPQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBRUEscURBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFFQSw4Q0FBQTtFQUNBLGdCQUFBO0FBUEo7O0FBVUU7RUFDRSx3QkFBQTtBQVBKOztBQVVFO0VBQ0UsT0FBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0FBUEo7O0FBVUU7RUFDRSxxQ0FBQTtBQVBKIiwiZmlsZSI6Im1pbmktY2FydC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5taW5pLWNhcnQtcGFuZWwge1xyXG4gICAgcG9zaXRpb246IGZpeGVkO1xyXG4gICAgdG9wOiA5MHB4O1xyXG4gICAgcmlnaHQ6IDI0cHg7XHJcbiAgICB3aWR0aDogMzUwcHg7XHJcbiAgICBwYWRkaW5nOiAxNnB4O1xyXG4gICAgei1pbmRleDogNTA7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gIFxyXG4gICAgYmFja2dyb3VuZDogcmdiYSgxNSwgMTUsIDIwLCAwLjkyKTtcclxuICAgIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxNnB4KTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNik7XHJcbiAgXHJcbiAgICBib3gtc2hhZG93OiAwIDAgMjJweCByZ2JhKDAsIDIyOSwgMjU1LCAwLjQ1KSxcclxuICAgICAgICAgICAgICAgIDAgMCAxOHB4IHJnYmEoMTc2LCAzOCwgMjU1LCAwLjM1KTtcclxuICB9XHJcbiAgXHJcbiAgLyogSEVBREVSICovXHJcbiAgLm1pbmktY2FydC1oZWFkZXIge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNHB4O1xyXG4gICAgY29sb3I6ICNlMmUyZmY7XHJcbiAgXHJcbiAgICBoMyB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMXJlbTtcclxuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgdGV4dC1zaGFkb3c6IDAgMCA2cHggI2IwMjZmZjtcclxuICAgIH1cclxuICBcclxuICAgIGJ1dHRvbiB7XHJcbiAgICAgIGNvbG9yOiAjYWFhO1xyXG4gICAgICB0cmFuc2l0aW9uOiAwLjJzO1xyXG4gICAgfVxyXG4gIFxyXG4gICAgYnV0dG9uOmhvdmVyIHtcclxuICAgICAgY29sb3I6ICNmZmY7XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG4gIC8qIEVNUFRZIENBUlQgKi9cclxuICAuZW1wdHktY2FydCB7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBjb2xvcjogI2JiYjtcclxuICB9XHJcbiAgXHJcbiAgLmVtcHR5LWNhcnQtbGluayB7XHJcbiAgICBjb2xvcjogIzAwZTVmZjtcclxuICAgIHRleHQtc2hhZG93OiAwIDAgNnB4ICMwMGU1ZmY7XHJcbiAgfVxyXG4gIFxyXG4gIC8qIElURU1TICovXHJcbiAgLm1pbmktY2FydC1pdGVtIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gICAgcGFkZGluZy1ib3R0b206IDEycHg7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KTtcclxuICB9XHJcbiAgXHJcbiAgLml0ZW0taW1nIHtcclxuICAgIHdpZHRoOiA2MHB4O1xyXG4gICAgaGVpZ2h0OiA2MHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIG9iamVjdC1maXQ6IGNvdmVyO1xyXG4gIH1cclxuICBcclxuICAuaXRlbS1pbmZvIHtcclxuICAgIGZsZXg6IDE7XHJcbiAgICBjb2xvcjogI2RkZGRmZjtcclxuICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XHJcbiAgfVxyXG4gIFxyXG4gIC5pdGVtLW5hbWUge1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICB9XHJcbiAgXHJcbiAgLml0ZW0tcXR5IHtcclxuICAgIGNvbG9yOiAjYWFhO1xyXG4gICAgZm9udC1zaXplOiAwLjc1cmVtO1xyXG4gIH1cclxuICBcclxuICAuaXRlbS1wcmljZSB7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgY29sb3I6ICMwMGU1ZmY7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAwIDhweCAjMDBlNWZmO1xyXG4gIH1cclxuICBcclxuICAvKiBUT1RBTCAqL1xyXG4gIC5taW5pLWNhcnQtdG90YWwge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgIHBhZGRpbmc6IDE0cHggMDtcclxuICAgIGNvbG9yOiAjY2NjO1xyXG4gICAgZm9udC1zaXplOiAwLjk1cmVtO1xyXG4gIH1cclxuICBcclxuICAudG90YWwtYW1vdW50IHtcclxuICAgIGZvbnQtc2l6ZTogMS4ycmVtO1xyXG4gICAgY29sb3I6ICNiMDI2ZmY7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAwIDEwcHggI2IwMjZmZjtcclxuICB9XHJcbiAgXHJcbiAgLyogQlVUVE9OUyAqL1xyXG4gIC5taW5pLWNhcnQtYWN0aW9ucyB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZ2FwOiAxMHB4O1xyXG4gIH1cclxuICBcclxuICAuYnRuLWNoZWNrb3V0IHtcclxuICAgIGZsZXg6IDE7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwMGU1ZmYsICNiMDI2ZmYpO1xyXG4gICAgY29sb3I6IGJsYWNrO1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICBcclxuICAgIGJveC1zaGFkb3c6IDAgMCAxMnB4ICMwMGU1ZmYsIDAgMCAxMnB4ICNiMDI2ZmY7XHJcbiAgICB0cmFuc2l0aW9uOiAwLjNzO1xyXG4gIH1cclxuICBcclxuICAuYnRuLWNoZWNrb3V0OmhvdmVyIHtcclxuICAgIGZpbHRlcjogYnJpZ2h0bmVzcygxLjE1KTtcclxuICB9XHJcbiAgXHJcbiAgLmJ0bi1vcGVuLWNhcnQge1xyXG4gICAgZmxleDogMTtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBjb2xvcjogI2UyZTJmZjtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5idG4tb3Blbi1jYXJ0OmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wNik7XHJcbiAgfVxyXG4gICJdfQ== */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvbWluaS1jYXJ0L21pbmktY2FydC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxTQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsV0FBQTtFQUNBLG1CQUFBO0VBRUEsa0NBQUE7RUFDQSwyQkFBQTtFQUNBLDJDQUFBO0VBRUEsK0VBQUE7QUFESjs7QUFLRSxXQUFBO0FBQ0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtBQUZKO0FBSUk7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSw0QkFBQTtBQUZOO0FBS0k7RUFDRSxXQUFBO0VBQ0EsZ0JBQUE7QUFITjtBQU1JO0VBQ0UsV0FBQTtBQUpOOztBQVFFLGVBQUE7QUFDQTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtBQUxKOztBQVFFO0VBQ0UsY0FBQTtFQUNBLDRCQUFBO0FBTEo7O0FBUUUsVUFBQTtBQUNBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLG9CQUFBO0VBQ0Esa0RBQUE7QUFMSjs7QUFRRTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxpQkFBQTtBQUxKOztBQVFFO0VBQ0UsT0FBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQUxKOztBQVFFO0VBQ0UsZ0JBQUE7QUFMSjs7QUFRRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtBQUxKOztBQVFFO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsNEJBQUE7QUFMSjs7QUFRRSxVQUFBO0FBQ0E7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0FBTEo7O0FBUUU7RUFDRSxpQkFBQTtFQUNBLGNBQUE7RUFDQSw2QkFBQTtBQUxKOztBQVFFLFlBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxTQUFBO0FBTEo7O0FBUUU7RUFDRSxPQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBRUEscURBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFFQSw4Q0FBQTtFQUNBLGdCQUFBO0FBUEo7O0FBVUU7RUFDRSx3QkFBQTtBQVBKOztBQVVFO0VBQ0UsT0FBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0FBUEo7O0FBVUU7RUFDRSxxQ0FBQTtBQVBKO0FBQ0EsNHRLQUE0dEsiLCJzb3VyY2VzQ29udGVudCI6WyIubWluaS1jYXJ0LXBhbmVsIHtcclxuICAgIHBvc2l0aW9uOiBmaXhlZDtcclxuICAgIHRvcDogOTBweDtcclxuICAgIHJpZ2h0OiAyNHB4O1xyXG4gICAgd2lkdGg6IDM1MHB4O1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICAgIHotaW5kZXg6IDUwO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcclxuICBcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTUsIDE1LCAyMCwgMC45Mik7XHJcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDYpO1xyXG4gIFxyXG4gICAgYm94LXNoYWRvdzogMCAwIDIycHggcmdiYSgwLCAyMjksIDI1NSwgMC40NSksXHJcbiAgICAgICAgICAgICAgICAwIDAgMThweCByZ2JhKDE3NiwgMzgsIDI1NSwgMC4zNSk7XHJcbiAgfVxyXG4gIFxyXG4gIC8qIEhFQURFUiAqL1xyXG4gIC5taW5pLWNhcnQtaGVhZGVyIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTRweDtcclxuICAgIGNvbG9yOiAjZTJlMmZmO1xyXG4gIFxyXG4gICAgaDMge1xyXG4gICAgICBmb250LXNpemU6IDFyZW07XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICAgIHRleHQtc2hhZG93OiAwIDAgNnB4ICNiMDI2ZmY7XHJcbiAgICB9XHJcbiAgXHJcbiAgICBidXR0b24ge1xyXG4gICAgICBjb2xvcjogI2FhYTtcclxuICAgICAgdHJhbnNpdGlvbjogMC4ycztcclxuICAgIH1cclxuICBcclxuICAgIGJ1dHRvbjpob3ZlciB7XHJcbiAgICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgfVxyXG4gIH1cclxuICBcclxuICAvKiBFTVBUWSBDQVJUICovXHJcbiAgLmVtcHR5LWNhcnQge1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgY29sb3I6ICNiYmI7XHJcbiAgfVxyXG4gIFxyXG4gIC5lbXB0eS1jYXJ0LWxpbmsge1xyXG4gICAgY29sb3I6ICMwMGU1ZmY7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAwIDZweCAjMDBlNWZmO1xyXG4gIH1cclxuICBcclxuICAvKiBJVEVNUyAqL1xyXG4gIC5taW5pLWNhcnQtaXRlbSB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogMTJweDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxMnB4O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5pdGVtLWltZyB7XHJcbiAgICB3aWR0aDogNjBweDtcclxuICAgIGhlaWdodDogNjBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICBvYmplY3QtZml0OiBjb3ZlcjtcclxuICB9XHJcbiAgXHJcbiAgLml0ZW0taW5mbyB7XHJcbiAgICBmbGV4OiAxO1xyXG4gICAgY29sb3I6ICNkZGRkZmY7XHJcbiAgICBmb250LXNpemU6IDAuODc1cmVtO1xyXG4gIH1cclxuICBcclxuICAuaXRlbS1uYW1lIHtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgfVxyXG4gIFxyXG4gIC5pdGVtLXF0eSB7XHJcbiAgICBjb2xvcjogI2FhYTtcclxuICAgIGZvbnQtc2l6ZTogMC43NXJlbTtcclxuICB9XHJcbiAgXHJcbiAgLml0ZW0tcHJpY2Uge1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgIGNvbG9yOiAjMDBlNWZmO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgMCA4cHggIzAwZTVmZjtcclxuICB9XHJcbiAgXHJcbiAgLyogVE9UQUwgKi9cclxuICAubWluaS1jYXJ0LXRvdGFsIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgICBwYWRkaW5nOiAxNHB4IDA7XHJcbiAgICBjb2xvcjogI2NjYztcclxuICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcclxuICB9XHJcbiAgXHJcbiAgLnRvdGFsLWFtb3VudCB7XHJcbiAgICBmb250LXNpemU6IDEuMnJlbTtcclxuICAgIGNvbG9yOiAjYjAyNmZmO1xyXG4gICAgdGV4dC1zaGFkb3c6IDAgMCAxMHB4ICNiMDI2ZmY7XHJcbiAgfVxyXG4gIFxyXG4gIC8qIEJVVFRPTlMgKi9cclxuICAubWluaS1jYXJ0LWFjdGlvbnMge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGdhcDogMTBweDtcclxuICB9XHJcbiAgXHJcbiAgLmJ0bi1jaGVja291dCB7XHJcbiAgICBmbGV4OiAxO1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgXHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMDBlNWZmLCAjYjAyNmZmKTtcclxuICAgIGNvbG9yOiBibGFjaztcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgXHJcbiAgICBib3gtc2hhZG93OiAwIDAgMTJweCAjMDBlNWZmLCAwIDAgMTJweCAjYjAyNmZmO1xyXG4gICAgdHJhbnNpdGlvbjogMC4zcztcclxuICB9XHJcbiAgXHJcbiAgLmJ0bi1jaGVja291dDpob3ZlciB7XHJcbiAgICBmaWx0ZXI6IGJyaWdodG5lc3MoMS4xNSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5idG4tb3Blbi1jYXJ0IHtcclxuICAgIGZsZXg6IDE7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgY29sb3I6ICNlMmUyZmY7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjEpO1xyXG4gIH1cclxuICBcclxuICAuYnRuLW9wZW4tY2FydDpob3ZlciB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDYpO1xyXG4gIH1cclxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ }),

/***/ 6071:
/*!**************************************************************************!*\
  !*** ./src/app/shared/components/product-card/product-card.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductCardComponent: () => (/* binding */ ProductCardComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);


class ProductCardComponent {
  constructor() {
    this.addToCartEvent = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  /**
   * ✅ Safe fallback for broken images
   * Prevents infinite reload loops by only swapping once.
   */
  onImgError(event) {
    const img = event.target;
    // prevent infinite loop if the placeholder also fails
    if (!img || img.src.includes('image-placeholder.png')) {
      return;
    }
    img.src = 'assets/images/image-placeholder.png';
  }
  addToCart() {
    this.addToCartEvent.emit(this.product);
  }
  static {
    this.ɵfac = function ProductCardComponent_Factory(t) {
      return new (t || ProductCardComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ProductCardComponent,
      selectors: [["app-product-card"]],
      inputs: {
        product: "product"
      },
      outputs: {
        addToCartEvent: "addToCartEvent"
      },
      decls: 9,
      vars: 5,
      consts: [[1, "product-card", "p-3", "rounded-lg", "bg-white/5", "border", "border-white/5"], [1, "image", "h-48", "w-full", "mb-3", "overflow-hidden", "rounded-md"], [1, "w-full", "h-full", "object-cover", 3, "src", "alt"], [1, "name", "text-sm", "font-semibold", "text-gray-100"], [1, "brand", "text-xs", "text-gray-400"], [1, "price", "text-sm", "font-bold", "text-accent"]],
      template: function ProductCardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "img", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx.product.image, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", ctx.product.name);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.product.name);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.product.brand);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("$", ctx.product.price, "");
        }
      },
      styles: ["@charset \"UTF-8\";\n\n\n.product-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  border-radius: 14px;\n  padding: 14px;\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.55);\n}\n\n.product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65);\n}\n\n.image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transition: transform 0.35s ease;\n}\n\n.image[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n\n.name[_ngcontent-%COMP%] {\n  color: #e8f5ff;\n}\n\n.brand[_ngcontent-%COMP%] {\n  color: #9fb4c1;\n}\n\n.price[_ngcontent-%COMP%] {\n  color: #00e5ff;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByb2R1Y3QtY2FyZC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEIsNkRBQUE7QUFFQTtFQUNJLHFDQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSx1REFBQTtFQUNBLDJDQUFBO0FBQ0o7O0FBRUU7RUFDRSwyQkFBQTtFQUNBLDJDQUFBO0FBQ0o7O0FBRUU7RUFDRSxnQ0FBQTtBQUNKOztBQUVFO0VBQ0Usc0JBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSiIsImZpbGUiOiJwcm9kdWN0LWNhcmQuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIvKiBEQVJLIE5FT04gUFJPRFVDVCBDQVJEIOKAlCBTQUZFLCBTQ09QRUQsIFpFUk8gU0lERSBFRkZFQ1RTICovXHJcblxyXG4ucHJvZHVjdC1jYXJkIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wNCk7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDYpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTRweDtcclxuICAgIHBhZGRpbmc6IDE0cHg7XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjI1cyBlYXNlLCBib3gtc2hhZG93IC4yNXMgZWFzZTtcclxuICAgIGJveC1zaGFkb3c6IDAgMTJweCAyNXB4IHJnYmEoMCwwLDAsMC41NSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5wcm9kdWN0LWNhcmQ6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCAxOHB4IDQwcHggcmdiYSgwLDAsMCwwLjY1KTtcclxuICB9XHJcbiAgXHJcbiAgLmltYWdlIGltZyB7XHJcbiAgICB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gLjM1cyBlYXNlO1xyXG4gIH1cclxuICBcclxuICAuaW1hZ2U6aG92ZXIgaW1nIHtcclxuICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wNSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5uYW1lIHtcclxuICAgIGNvbG9yOiAjZThmNWZmO1xyXG4gIH1cclxuICBcclxuICAuYnJhbmQge1xyXG4gICAgY29sb3I6ICM5ZmI0YzE7XHJcbiAgfVxyXG4gIFxyXG4gIC5wcmljZSB7XHJcbiAgICBjb2xvcjogIzAwZTVmZjtcclxuICB9XHJcbiAgIl19 */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvcHJvZHVjdC1jYXJkL3Byb2R1Y3QtY2FyZC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEIsNkRBQUE7QUFFQTtFQUNJLHFDQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSx1REFBQTtFQUNBLDJDQUFBO0FBQ0o7O0FBRUU7RUFDRSwyQkFBQTtFQUNBLDJDQUFBO0FBQ0o7O0FBRUU7RUFDRSxnQ0FBQTtBQUNKOztBQUVFO0VBQ0Usc0JBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSjs7QUFFRTtFQUNFLGNBQUE7QUFDSjtBQUNBLHdpREFBd2lEIiwic291cmNlc0NvbnRlbnQiOlsiLyogREFSSyBORU9OIFBST0RVQ1QgQ0FSRCDDosKAwpQgU0FGRSwgU0NPUEVELCBaRVJPIFNJREUgRUZGRUNUUyAqL1xyXG5cclxuLnByb2R1Y3QtY2FyZCB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgICBwYWRkaW5nOiAxNHB4O1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4yNXMgZWFzZSwgYm94LXNoYWRvdyAuMjVzIGVhc2U7XHJcbiAgICBib3gtc2hhZG93OiAwIDEycHggMjVweCByZ2JhKDAsMCwwLDAuNTUpO1xyXG4gIH1cclxuICBcclxuICAucHJvZHVjdC1jYXJkOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNHB4KTtcclxuICAgIGJveC1zaGFkb3c6IDAgMThweCA0MHB4IHJnYmEoMCwwLDAsMC42NSk7XHJcbiAgfVxyXG4gIFxyXG4gIC5pbWFnZSBpbWcge1xyXG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIC4zNXMgZWFzZTtcclxuICB9XHJcbiAgXHJcbiAgLmltYWdlOmhvdmVyIGltZyB7XHJcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpO1xyXG4gIH1cclxuICBcclxuICAubmFtZSB7XHJcbiAgICBjb2xvcjogI2U4ZjVmZjtcclxuICB9XHJcbiAgXHJcbiAgLmJyYW5kIHtcclxuICAgIGNvbG9yOiAjOWZiNGMxO1xyXG4gIH1cclxuICBcclxuICAucHJpY2Uge1xyXG4gICAgY29sb3I6ICMwMGU1ZmY7XHJcbiAgfVxyXG4gICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}


/***/ }),

/***/ 5683:
/*!**********************************************************************!*\
  !*** ./src/app/shared/components/size-guide/size-guide.component.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SizeGuideComponent: () => (/* binding */ SizeGuideComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/core/services/size-guide.service */ 476);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 316);



function SizeGuideComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function SizeGuideComponent_div_0_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function SizeGuideComponent_div_0_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function SizeGuideComponent_div_0_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r4.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "\u2715");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Size Guide");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Find your best fit \u2014 conversion table below.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "table", 4)(9, "thead")(10, "tr")(11, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "US");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "EU");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, "CM");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "tbody")(18, "tr")(19, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "6");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22, "39");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, "24.5");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "tr")(26, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](27, "7");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](29, "40");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](31, "25.5");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](32, "tr")(33, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34, "8");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36, "41");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](38, "26.5");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](39, "tr")(40, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](41, "9");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](42, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](43, "42");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](45, "27.5");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](46, "tr")(47, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](48, "10");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](49, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](50, "43");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](51, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](52, "28.5");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](53, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](54, " Tip: If you're between sizes, choose the larger size for comfort. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
}
class SizeGuideComponent {
  constructor(sg) {
    this.sg = sg;
    this.isOpen = false;
  }
  ngOnInit() {
    this.sub = this.sg.open$.subscribe(v => this.isOpen = v);
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
  close() {
    this.sg.close();
  }
  static {
    this.ɵfac = function SizeGuideComponent_Factory(t) {
      return new (t || SizeGuideComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_core_services_size_guide_service__WEBPACK_IMPORTED_MODULE_0__.SizeGuideService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: SizeGuideComponent,
      selectors: [["app-size-guide"]],
      decls: 1,
      vars: 1,
      consts: [["class", "sizeguide-overlay", "role", "dialog", "aria-modal", "true", 3, "click", 4, "ngIf"], ["role", "dialog", "aria-modal", "true", 1, "sizeguide-overlay", 3, "click"], [1, "sizeguide-panel", 3, "click"], ["aria-label", "Close size guide", 1, "sg-close", 3, "click"], ["aria-hidden", "false", 1, "sg-table"], [1, "sg-note"]],
      template: function SizeGuideComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, SizeGuideComponent_div_0_Template, 55, 0, "div", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isOpen);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf],
      styles: ["\n\n.sizeguide-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.65);\n  backdrop-filter: blur(6px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n\n\n\n.sizeguide-panel[_ngcontent-%COMP%] {\n  background: #0b0f13; \n\n  color: #e4e9ef; \n\n  width: 90%;\n  max-width: 580px;\n  padding: 2.2rem;\n  border-radius: 18px;\n  position: relative;\n  box-shadow: 0 18px 40px rgba(0, 229, 255, 0.08), 0 12px 30px rgba(176, 39, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.05);\n  animation: _ngcontent-%COMP%_sgPop 0.25s ease-out;\n}\n\n@keyframes _ngcontent-%COMP%_sgPop {\n  0% {\n    transform: scale(0.85) translateY(20px);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1) translateY(0);\n    opacity: 1;\n  }\n}\n\n\n.sg-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  right: 18px;\n  font-size: 1.25rem;\n  background: transparent;\n  border: none;\n  color: #9ca3af;\n  cursor: pointer;\n  transition: color 0.2s;\n}\n.sg-close[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\n\n\n\n.sizeguide-panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n  font-weight: 800;\n  margin-bottom: 0.4rem;\n  color: #f3f6fa;\n}\n\n.sizeguide-panel[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #aab4bf;\n  margin-bottom: 1.4rem;\n}\n\n\n\n.sg-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  margin-bottom: 1rem;\n}\n\n.sg-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .sg-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 14px 10px;\n  text-align: left;\n}\n\n.sg-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #c5ced8;\n  border-bottom: 2px solid rgba(255, 255, 255, 0.08);\n}\n\n.sg-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n  color: #d7dee7;\n}\n\n.sg-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04);\n}\n\n\n\n.sg-note[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #afb8c2;\n  margin-top: 1rem;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNpemUtZ3VpZGUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsdUJBQUE7QUFDQTtFQUNJLGVBQUE7RUFDQSxRQUFBO0VBQ0EsK0JBQUE7RUFDQSwwQkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsYUFBQTtBQUNKOztBQUVFLGdCQUFBO0FBQ0E7RUFDRSxtQkFBQSxFQUFBLHlCQUFBO0VBQ0EsY0FBQSxFQUFBLHdCQUFBO0VBQ0EsVUFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxxRkFDRTtFQUVGLDJDQUFBO0VBRUEsK0JBQUE7QUFGSjs7QUFLRTtFQUNFO0lBQUssdUNBQUE7SUFBeUMsVUFBQTtFQUFoRDtFQUNFO0lBQU8saUNBQUE7SUFBbUMsVUFBQTtFQUc1QztBQUNGO0FBREUsaUJBQUE7QUFDQTtFQUNFLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7RUFDQSxrQkFBQTtFQUNBLHVCQUFBO0VBQ0EsWUFBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0Esc0JBQUE7QUFHSjtBQURJO0VBQ0UsV0FBQTtBQUdOOztBQUNFLHVCQUFBO0FBQ0E7RUFDRSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSxjQUFBO0FBRUo7O0FBQ0U7RUFDRSxjQUFBO0VBQ0EscUJBQUE7QUFFSjs7QUFDRSxVQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtBQUVKOztBQUNFOztFQUVFLGtCQUFBO0VBQ0EsZ0JBQUE7QUFFSjs7QUFDRTtFQUNFLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGtEQUFBO0FBRUo7O0FBQ0U7RUFDRSxrREFBQTtFQUNBLGNBQUE7QUFFSjs7QUFDRTtFQUNFLHFDQUFBO0FBRUo7O0FBQ0UsU0FBQTtBQUNBO0VBQ0UsaUJBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7QUFFSiIsImZpbGUiOiJzaXplLWd1aWRlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogRnVsbHNjcmVlbiBvdmVybGF5ICovXHJcbi5zaXplZ3VpZGUtb3ZlcmxheSB7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICBpbnNldDogMDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC42NSk7XHJcbiAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoNnB4KTtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICB6LWluZGV4OiA5OTk5O1xyXG4gIH1cclxuICBcclxuICAvKiBNb2RhbCBQYW5lbCAqL1xyXG4gIC5zaXplZ3VpZGUtcGFuZWwge1xyXG4gICAgYmFja2dyb3VuZDogIzBiMGYxMzsgLyogZGVlcCBkYXJrIGJsdWUtYmxhY2sgKi9cclxuICAgIGNvbG9yOiAjZTRlOWVmOyAgICAgIC8qIHNvZnQgZ3JheS1ibHVlIHRleHQgKi9cclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBtYXgtd2lkdGg6IDU4MHB4O1xyXG4gICAgcGFkZGluZzogMi4ycmVtO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMThweDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGJveC1zaGFkb3c6XHJcbiAgICAgIDAgMThweCA0MHB4IHJnYmEoMCwgMjI5LCAyNTUsIDAuMDgpLFxyXG4gICAgICAwIDEycHggMzBweCByZ2JhKDE3NiwgMzksIDI1NSwgMC4wNik7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpO1xyXG4gIFxyXG4gICAgYW5pbWF0aW9uOiBzZ1BvcCAwLjI1cyBlYXNlLW91dDtcclxuICB9XHJcbiAgXHJcbiAgQGtleWZyYW1lcyBzZ1BvcCB7XHJcbiAgICAwJSB7IHRyYW5zZm9ybTogc2NhbGUoMC44NSkgdHJhbnNsYXRlWSgyMHB4KTsgb3BhY2l0eTogMDsgfVxyXG4gICAgMTAwJSB7IHRyYW5zZm9ybTogc2NhbGUoMSkgdHJhbnNsYXRlWSgwKTsgb3BhY2l0eTogMTsgfVxyXG4gIH1cclxuICBcclxuICAvKiBDbG9zZSBidXR0b24gKi9cclxuICAuc2ctY2xvc2Uge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAxNnB4O1xyXG4gICAgcmlnaHQ6IDE4cHg7XHJcbiAgICBmb250LXNpemU6IDEuMjVyZW07XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIGNvbG9yOiAjOWNhM2FmO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4ycztcclxuICBcclxuICAgICY6aG92ZXIge1xyXG4gICAgICBjb2xvcjogI2ZmZjtcclxuICAgIH1cclxuICB9XHJcbiAgXHJcbiAgLyogVGl0bGVzICYgU3VidGl0bGVzICovXHJcbiAgLnNpemVndWlkZS1wYW5lbCBoMyB7XHJcbiAgICBmb250LXNpemU6IDEuN3JlbTtcclxuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAwLjRyZW07XHJcbiAgICBjb2xvcjogI2YzZjZmYTtcclxuICB9XHJcbiAgXHJcbiAgLnNpemVndWlkZS1wYW5lbCBwIHtcclxuICAgIGNvbG9yOiAjYWFiNGJmO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMS40cmVtO1xyXG4gIH1cclxuICBcclxuICAvKiBUYWJsZSAqL1xyXG4gIC5zZy10YWJsZSB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGJvcmRlci1jb2xsYXBzZTogY29sbGFwc2U7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxcmVtO1xyXG4gIH1cclxuICBcclxuICAuc2ctdGFibGUgdGgsXHJcbiAgLnNnLXRhYmxlIHRkIHtcclxuICAgIHBhZGRpbmc6IDE0cHggMTBweDtcclxuICAgIHRleHQtYWxpZ246IGxlZnQ7XHJcbiAgfVxyXG4gIFxyXG4gIC5zZy10YWJsZSB0aCB7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgY29sb3I6ICNjNWNlZDg7XHJcbiAgICBib3JkZXItYm90dG9tOiAycHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTtcclxuICB9XHJcbiAgXHJcbiAgLnNnLXRhYmxlIHRkIHtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpO1xyXG4gICAgY29sb3I6ICNkN2RlZTc7XHJcbiAgfVxyXG4gIFxyXG4gIC5zZy10YWJsZSB0cjpob3ZlciB0ZCB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDQpO1xyXG4gIH1cclxuICBcclxuICAvKiBOb3RlICovXHJcbiAgLnNnLW5vdGUge1xyXG4gICAgZm9udC1zaXplOiAwLjlyZW07XHJcbiAgICBjb2xvcjogI2FmYjhjMjtcclxuICAgIG1hcmdpbi10b3A6IDFyZW07XHJcbiAgfVxyXG4gICJdfQ== */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBvbmVudHMvc2l6ZS1ndWlkZS9zaXplLWd1aWRlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLHVCQUFBO0FBQ0E7RUFDSSxlQUFBO0VBQ0EsUUFBQTtFQUNBLCtCQUFBO0VBQ0EsMEJBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLGFBQUE7QUFDSjs7QUFFRSxnQkFBQTtBQUNBO0VBQ0UsbUJBQUEsRUFBQSx5QkFBQTtFQUNBLGNBQUEsRUFBQSx3QkFBQTtFQUNBLFVBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EscUZBQ0U7RUFFRiwyQ0FBQTtFQUVBLCtCQUFBO0FBRko7O0FBS0U7RUFDRTtJQUFLLHVDQUFBO0lBQXlDLFVBQUE7RUFBaEQ7RUFDRTtJQUFPLGlDQUFBO0lBQW1DLFVBQUE7RUFHNUM7QUFDRjtBQURFLGlCQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSx1QkFBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLHNCQUFBO0FBR0o7QUFESTtFQUNFLFdBQUE7QUFHTjs7QUFDRSx1QkFBQTtBQUNBO0VBQ0UsaUJBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0VBQ0EsY0FBQTtBQUVKOztBQUNFO0VBQ0UsY0FBQTtFQUNBLHFCQUFBO0FBRUo7O0FBQ0UsVUFBQTtBQUNBO0VBQ0UsV0FBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7QUFFSjs7QUFDRTs7RUFFRSxrQkFBQTtFQUNBLGdCQUFBO0FBRUo7O0FBQ0U7RUFDRSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxrREFBQTtBQUVKOztBQUNFO0VBQ0Usa0RBQUE7RUFDQSxjQUFBO0FBRUo7O0FBQ0U7RUFDRSxxQ0FBQTtBQUVKOztBQUNFLFNBQUE7QUFDQTtFQUNFLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0FBRUo7QUFDQSxvc0lBQW9zSSIsInNvdXJjZXNDb250ZW50IjpbIi8qIEZ1bGxzY3JlZW4gb3ZlcmxheSAqL1xyXG4uc2l6ZWd1aWRlLW92ZXJsYXkge1xyXG4gICAgcG9zaXRpb246IGZpeGVkO1xyXG4gICAgaW5zZXQ6IDA7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuNjUpO1xyXG4gICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDZweCk7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgei1pbmRleDogOTk5OTtcclxuICB9XHJcbiAgXHJcbiAgLyogTW9kYWwgUGFuZWwgKi9cclxuICAuc2l6ZWd1aWRlLXBhbmVsIHtcclxuICAgIGJhY2tncm91bmQ6ICMwYjBmMTM7IC8qIGRlZXAgZGFyayBibHVlLWJsYWNrICovXHJcbiAgICBjb2xvcjogI2U0ZTllZjsgICAgICAvKiBzb2Z0IGdyYXktYmx1ZSB0ZXh0ICovXHJcbiAgICB3aWR0aDogOTAlO1xyXG4gICAgbWF4LXdpZHRoOiA1ODBweDtcclxuICAgIHBhZGRpbmc6IDIuMnJlbTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE4cHg7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBib3gtc2hhZG93OlxyXG4gICAgICAwIDE4cHggNDBweCByZ2JhKDAsIDIyOSwgMjU1LCAwLjA4KSxcclxuICAgICAgMCAxMnB4IDMwcHggcmdiYSgxNzYsIDM5LCAyNTUsIDAuMDYpO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KTtcclxuICBcclxuICAgIGFuaW1hdGlvbjogc2dQb3AgMC4yNXMgZWFzZS1vdXQ7XHJcbiAgfVxyXG4gIFxyXG4gIEBrZXlmcmFtZXMgc2dQb3Age1xyXG4gICAgMCUgeyB0cmFuc2Zvcm06IHNjYWxlKDAuODUpIHRyYW5zbGF0ZVkoMjBweCk7IG9wYWNpdHk6IDA7IH1cclxuICAgIDEwMCUgeyB0cmFuc2Zvcm06IHNjYWxlKDEpIHRyYW5zbGF0ZVkoMCk7IG9wYWNpdHk6IDE7IH1cclxuICB9XHJcbiAgXHJcbiAgLyogQ2xvc2UgYnV0dG9uICovXHJcbiAgLnNnLWNsb3NlIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMTZweDtcclxuICAgIHJpZ2h0OiAxOHB4O1xyXG4gICAgZm9udC1zaXplOiAxLjI1cmVtO1xyXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICBjb2xvcjogIzljYTNhZjtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIHRyYW5zaXRpb246IGNvbG9yIDAuMnM7XHJcbiAgXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgY29sb3I6ICNmZmY7XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG4gIC8qIFRpdGxlcyAmIFN1YnRpdGxlcyAqL1xyXG4gIC5zaXplZ3VpZGUtcGFuZWwgaDMge1xyXG4gICAgZm9udC1zaXplOiAxLjdyZW07XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMC40cmVtO1xyXG4gICAgY29sb3I6ICNmM2Y2ZmE7XHJcbiAgfVxyXG4gIFxyXG4gIC5zaXplZ3VpZGUtcGFuZWwgcCB7XHJcbiAgICBjb2xvcjogI2FhYjRiZjtcclxuICAgIG1hcmdpbi1ib3R0b206IDEuNHJlbTtcclxuICB9XHJcbiAgXHJcbiAgLyogVGFibGUgKi9cclxuICAuc2ctdGFibGUge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMXJlbTtcclxuICB9XHJcbiAgXHJcbiAgLnNnLXRhYmxlIHRoLFxyXG4gIC5zZy10YWJsZSB0ZCB7XHJcbiAgICBwYWRkaW5nOiAxNHB4IDEwcHg7XHJcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xyXG4gIH1cclxuICBcclxuICAuc2ctdGFibGUgdGgge1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjYzVjZWQ4O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCk7XHJcbiAgfVxyXG4gIFxyXG4gIC5zZy10YWJsZSB0ZCB7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KTtcclxuICAgIGNvbG9yOiAjZDdkZWU3O1xyXG4gIH1cclxuICBcclxuICAuc2ctdGFibGUgdHI6aG92ZXIgdGQge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA0KTtcclxuICB9XHJcbiAgXHJcbiAgLyogTm90ZSAqL1xyXG4gIC5zZy1ub3RlIHtcclxuICAgIGZvbnQtc2l6ZTogMC45cmVtO1xyXG4gICAgY29sb3I6ICNhZmI4YzI7XHJcbiAgICBtYXJnaW4tdG9wOiAxcmVtO1xyXG4gIH1cclxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ }),

/***/ 3887:
/*!*****************************************!*\
  !*** ./src/app/shared/shared.module.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SharedModule: () => (/* binding */ SharedModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _components_size_guide_size_guide_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/size-guide/size-guide.component */ 5683);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/header/header.component */ 9381);
/* harmony import */ var _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/footer/footer.component */ 1765);
/* harmony import */ var _components_mini_cart_mini_cart_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/mini-cart/mini-cart.component */ 2518);
/* harmony import */ var _components_product_card_product_card_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/product-card/product-card.component */ 6071);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);




// components (adjust paths if yours differ)





class SharedModule {
  static {
    this.ɵfac = function SharedModule_Factory(t) {
      return new (t || SharedModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
      type: SharedModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule]
    });
  }
}

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](SharedModule, {
    declarations: [_components_size_guide_size_guide_component__WEBPACK_IMPORTED_MODULE_0__.SizeGuideComponent, _components_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__.FooterComponent, _components_mini_cart_mini_cart_component__WEBPACK_IMPORTED_MODULE_3__.MiniCartComponent, _components_product_card_product_card_component__WEBPACK_IMPORTED_MODULE_4__.ProductCardComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule],
    exports: [_components_size_guide_size_guide_component__WEBPACK_IMPORTED_MODULE_0__.SizeGuideComponent, _components_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__.FooterComponent, _components_mini_cart_mini_cart_component__WEBPACK_IMPORTED_MODULE_3__.MiniCartComponent, _components_product_card_product_card_component__WEBPACK_IMPORTED_MODULE_4__.ProductCardComponent]
  });
})();

/***/ }),

/***/ 5487:
/*!********************************************!*\
  !*** ./src/app/state/store/app.reducer.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appReducers: () => (/* binding */ appReducers)
/* harmony export */ });
/* harmony import */ var _auth_auth_reducer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth/auth.reducer */ 2969);
/* harmony import */ var _products_product_reducer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./products/product.reducer */ 2654);
/* harmony import */ var _user_user_reducer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./user/user.reducer */ 3551);



const appReducers = {
  auth: _auth_auth_reducer__WEBPACK_IMPORTED_MODULE_0__.authReducer,
  products: _products_product_reducer__WEBPACK_IMPORTED_MODULE_1__.productsReducer,
  user: _user_user_reducer__WEBPACK_IMPORTED_MODULE_2__.usersReducer
};

/***/ }),

/***/ 1830:
/*!******************************************!*\
  !*** ./src/app/state/store/app.state.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ 6078:
/*!**************************************************!*\
  !*** ./src/app/state/store/auth/auth.actions.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   login: () => (/* binding */ login),
/* harmony export */   loginFailure: () => (/* binding */ loginFailure),
/* harmony export */   loginSuccess: () => (/* binding */ loginSuccess),
/* harmony export */   logout: () => (/* binding */ logout)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ngrx/store */ 1383);

const login = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Auth] Login', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const loginSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Auth] Login Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const loginFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Auth] Login Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const logout = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Auth] Logout');

/***/ }),

/***/ 4203:
/*!**************************************************!*\
  !*** ./src/app/state/store/auth/auth.effects.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthEffects: () => (/* binding */ AuthEffects)
/* harmony export */ });
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var _auth_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.actions */ 6078);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 3255);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 271);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 1318);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 8764);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _core_services_auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../core/services/auth.service */ 8010);






class AuthEffects {
  constructor(actions$, authService) {
    this.actions$ = actions$;
    this.authService = authService;
    /** LOGIN EFFECT */
    this.login$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.login), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.mergeMap)(({
      email,
      password
    }) => this.authService.login(email, password).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(success => {
      if (!success) {
        return (0,_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginFailure)({
          error: 'Invalid email or password'
        });
      }
      const raw = this.authService.getCurrentUser();
      if (!raw) {
        return (0,_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginFailure)({
          error: 'Unable to load user session'
        });
      }
      // Convert to strict AuthUser shape
      const user = {
        id: String(raw.id),
        name: String(raw.name ?? ''),
        email: String(raw.email ?? ''),
        role: raw.role === 'admin' ? 'admin' : 'user'
      };
      return (0,_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginSuccess)({
        user
      });
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)((0,_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginFailure)({
      error: 'Unexpected error'
    })))))));
    /** LOGOUT EFFECT */
    this.logout$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.logout), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.tap)(() => this.authService.logout())), {
      dispatch: false
    });
  }
  static {
    this.ɵfac = function AuthEffects_Factory(t) {
      return new (t || AuthEffects)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.Actions), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_core_services_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
      token: AuthEffects,
      factory: AuthEffects.ɵfac
    });
  }
}


/***/ }),

/***/ 1207:
/*!*************************************************!*\
  !*** ./src/app/state/store/auth/auth.models.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initialAuthState: () => (/* binding */ initialAuthState)
/* harmony export */ });
const initialAuthState = {
  user: null,
  loading: false,
  error: null
};

/***/ }),

/***/ 2969:
/*!**************************************************!*\
  !*** ./src/app/state/store/auth/auth.reducer.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authReducer: () => (/* binding */ authReducer)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _auth_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.actions */ 6078);
/* harmony import */ var _auth_models__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth.models */ 1207);



const authReducer = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.createReducer)(_auth_models__WEBPACK_IMPORTED_MODULE_1__.initialAuthState, (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.login, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginSuccess, (state, {
  user
}) => ({
  ...state,
  user,
  loading: false,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.loginFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.logout, state => ({
  ...state,
  user: null,
  loading: false
})));

/***/ }),

/***/ 4430:
/*!**************************************!*\
  !*** ./src/app/state/store/index.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appEffects: () => (/* binding */ appEffects),
/* harmony export */   appReducers: () => (/* reexport safe */ _app_reducer__WEBPACK_IMPORTED_MODULE_3__.appReducers)
/* harmony export */ });
/* harmony import */ var _products_product_effects__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./products/product.effects */ 6580);
/* harmony import */ var _auth_auth_effects__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth/auth.effects */ 4203);
/* harmony import */ var _user_user_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./user/user.effects */ 9021);
/* harmony import */ var _app_reducer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.reducer */ 5487);
/* harmony import */ var _app_state__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./app.state */ 1830);
// central export for reducers/effects/state


 // <- added
// Export reducers from app.reducer

// Export effects array for easy registration
const appEffects = [_products_product_effects__WEBPACK_IMPORTED_MODULE_0__.ProductEffects, _auth_auth_effects__WEBPACK_IMPORTED_MODULE_1__.AuthEffects, _user_user_effects__WEBPACK_IMPORTED_MODULE_2__.UserEffects // <- ensure UserEffects is registered
];
// Optionally export other things used elsewhere


/***/ }),

/***/ 173:
/*!*********************************************************!*\
  !*** ./src/app/state/store/products/product.actions.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addProduct: () => (/* binding */ addProduct),
/* harmony export */   addProductFailure: () => (/* binding */ addProductFailure),
/* harmony export */   addProductSuccess: () => (/* binding */ addProductSuccess),
/* harmony export */   deleteProduct: () => (/* binding */ deleteProduct),
/* harmony export */   deleteProductFailure: () => (/* binding */ deleteProductFailure),
/* harmony export */   deleteProductSuccess: () => (/* binding */ deleteProductSuccess),
/* harmony export */   loadProducts: () => (/* binding */ loadProducts),
/* harmony export */   loadProductsFailure: () => (/* binding */ loadProductsFailure),
/* harmony export */   loadProductsSuccess: () => (/* binding */ loadProductsSuccess),
/* harmony export */   updateProduct: () => (/* binding */ updateProduct),
/* harmony export */   updateProductFailure: () => (/* binding */ updateProductFailure),
/* harmony export */   updateProductSuccess: () => (/* binding */ updateProductSuccess)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ngrx/store */ 1383);
// src/app/state/store/products/product.actions.ts

// Load
const loadProducts = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Load Products');
const loadProductsSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Load Products Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const loadProductsFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Load Products Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
// Add
const addProduct = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Add Product', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const addProductSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Add Product Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const addProductFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Add Product Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
// Update
const updateProduct = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Update Product', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const updateProductSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Update Product Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const updateProductFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Update Product Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
// Delete
const deleteProduct = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Delete Product', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const deleteProductSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Delete Product Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const deleteProductFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Products] Delete Product Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());

/***/ }),

/***/ 6580:
/*!*********************************************************!*\
  !*** ./src/app/state/store/products/product.effects.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductEffects: () => (/* binding */ ProductEffects)
/* harmony export */ });
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var _product_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./product.actions */ 173);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 6647);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 271);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 1318);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 7953);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 3255);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var src_app_core_services_product_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/core/services/product.service */ 7359);






class ProductEffects {
  constructor(actions$, productService) {
    this.actions$ = actions$;
    this.productService = productService;
    this.loadProducts$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.loadProducts), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.switchMap)(() => this.productService.getAllProducts().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(products => _product_actions__WEBPACK_IMPORTED_MODULE_0__.loadProductsSuccess({
      products
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.loadProductsFailure({
      error
    })))))));
    this.addProduct$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.addProduct), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.exhaustMap)(action => this.productService.addProduct(action.product).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(product => _product_actions__WEBPACK_IMPORTED_MODULE_0__.addProductSuccess({
      product
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.addProductFailure({
      error
    })))))));
    this.updateProduct$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.updateProduct), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.exhaustMap)(action => this.productService.updateProduct(action.product).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(product => _product_actions__WEBPACK_IMPORTED_MODULE_0__.updateProductSuccess({
      product
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.updateProductFailure({
      error
    })))))));
    this.deleteProduct$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.deleteProduct), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.mergeMap)(action => this.productService.deleteProduct(action.id).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(id => _product_actions__WEBPACK_IMPORTED_MODULE_0__.deleteProductSuccess({
      id
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(_product_actions__WEBPACK_IMPORTED_MODULE_0__.deleteProductFailure({
      error
    })))))));
  }
  static {
    this.ɵfac = function ProductEffects_Factory(t) {
      return new (t || ProductEffects)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinject"](_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.Actions), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinject"](src_app_core_services_product_service__WEBPACK_IMPORTED_MODULE_1__.ProductService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
      token: ProductEffects,
      factory: ProductEffects.ɵfac
    });
  }
}


/***/ }),

/***/ 7226:
/*!********************************************************!*\
  !*** ./src/app/state/store/products/product.models.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initialProductsState: () => (/* binding */ initialProductsState)
/* harmony export */ });
const initialProductsState = {
  products: [],
  loading: false,
  error: null
};

/***/ }),

/***/ 2654:
/*!*********************************************************!*\
  !*** ./src/app/state/store/products/product.reducer.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   productsReducer: () => (/* binding */ productsReducer)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _product_models__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./product.models */ 7226);
/* harmony import */ var _product_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./product.actions */ 173);
// src/app/state/store/products/product.reducer.ts



const productsReducer = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.createReducer)(_product_models__WEBPACK_IMPORTED_MODULE_0__.initialProductsState, (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.loadProducts, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.loadProductsSuccess, (state, {
  products
}) => ({
  ...state,
  loading: false,
  products
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.loadProductsFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.addProduct, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.addProductSuccess, (state, {
  product
}) => ({
  ...state,
  loading: false,
  products: [product, ...state.products]
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.addProductFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.updateProduct, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.updateProductSuccess, (state, {
  product
}) => ({
  ...state,
  loading: false,
  products: state.products.map(p => p.id === product.id ? product : p)
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.updateProductFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.deleteProduct, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.deleteProductSuccess, (state, {
  id
}) => ({
  ...state,
  loading: false,
  products: state.products.filter(p => p.id !== id)
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_product_actions__WEBPACK_IMPORTED_MODULE_1__.deleteProductFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})));

/***/ }),

/***/ 7048:
/*!**************************************************!*\
  !*** ./src/app/state/store/user/user.actions.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadUsers: () => (/* binding */ loadUsers),
/* harmony export */   loadUsersFailure: () => (/* binding */ loadUsersFailure),
/* harmony export */   loadUsersSuccess: () => (/* binding */ loadUsersSuccess)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ngrx/store */ 1383);

const loadUsers = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Users] Load Users');
const loadUsersSuccess = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Users] Load Users Success', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());
const loadUsersFailure = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createAction)('[Users] Load Users Failure', (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)());

/***/ }),

/***/ 9021:
/*!**************************************************!*\
  !*** ./src/app/state/store/user/user.effects.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserEffects: () => (/* binding */ UserEffects)
/* harmony export */ });
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var _user_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user.actions */ 7048);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 3255);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 271);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 1318);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _core_services_user_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../core/services/user.service */ 3443);






class UserEffects {
  constructor(actions$, usersService) {
    this.actions$ = actions$;
    this.usersService = usersService;
    this.loadUsers$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.ofType)(_user_actions__WEBPACK_IMPORTED_MODULE_0__.loadUsers), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.mergeMap)(() => this.usersService.getUsers().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(users => _user_actions__WEBPACK_IMPORTED_MODULE_0__.loadUsersSuccess({
      users
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(_user_actions__WEBPACK_IMPORTED_MODULE_0__.loadUsersFailure({
      error
    })))))));
  }
  static {
    this.ɵfac = function UserEffects_Factory(t) {
      return new (t || UserEffects)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_ngrx_effects__WEBPACK_IMPORTED_MODULE_2__.Actions), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinject"](_core_services_user_service__WEBPACK_IMPORTED_MODULE_1__.UsersService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
      token: UserEffects,
      factory: UserEffects.ɵfac
    });
  }
}


/***/ }),

/***/ 4669:
/*!*************************************************!*\
  !*** ./src/app/state/store/user/user.models.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initialUsersState: () => (/* binding */ initialUsersState)
/* harmony export */ });
const initialUsersState = {
  users: [],
  loading: false,
  error: null
};

/***/ }),

/***/ 3551:
/*!**************************************************!*\
  !*** ./src/app/state/store/user/user.reducer.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   usersReducer: () => (/* binding */ usersReducer)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _user_models__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user.models */ 4669);
/* harmony import */ var _user_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user.actions */ 7048);



const usersReducer = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.createReducer)(_user_models__WEBPACK_IMPORTED_MODULE_0__.initialUsersState, (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_user_actions__WEBPACK_IMPORTED_MODULE_1__.loadUsers, state => ({
  ...state,
  loading: true,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_user_actions__WEBPACK_IMPORTED_MODULE_1__.loadUsersSuccess, (state, {
  users
}) => ({
  ...state,
  users,
  loading: false
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.on)(_user_actions__WEBPACK_IMPORTED_MODULE_1__.loadUsersFailure, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error
})));

/***/ }),

/***/ 4429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 635);


_angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map