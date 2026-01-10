"use strict";
(self["webpackChunkshoeApp"] = self["webpackChunkshoeApp"] || []).push([["src_app_features_auth_auth_module_ts"],{

/***/ 663:
/*!**********************************************!*\
  !*** ./src/app/features/auth/auth.module.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthModule: () => (/* binding */ AuthModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _login_login_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login/login.component */ 461);
/* harmony import */ var _register_register_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./register/register.component */ 3165);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);







const routes = [{
  path: '',
  redirectTo: 'login',
  pathMatch: 'full'
}, {
  path: 'login',
  component: _login_login_component__WEBPACK_IMPORTED_MODULE_0__.LoginComponent
}, {
  path: 'register',
  component: _register_register_component__WEBPACK_IMPORTED_MODULE_1__.RegisterComponent
}];
class AuthModule {
  static {
    this.ɵfac = function AuthModule_Factory(t) {
      return new (t || AuthModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
      type: AuthModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule.forChild(routes)]
    });
  }
}

(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](AuthModule, {
    declarations: [_login_login_component__WEBPACK_IMPORTED_MODULE_0__.LoginComponent, _register_register_component__WEBPACK_IMPORTED_MODULE_1__.RegisterComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
  });
})();

/***/ }),

/***/ 461:
/*!********************************************************!*\
  !*** ./src/app/features/auth/login/login.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginComponent: () => (/* binding */ LoginComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../core/services/auth.service */ 8010);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);





function LoginComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.error);
  }
}
class LoginComponent {
  constructor(auth, router) {
    this.auth = auth;
    this.router = router;
    this.email = '';
    this.password = '';
    this.error = '';
    this.submitting = false;
  }
  login() {
    this.error = '';
    if (!this.email || !this.password) {
      this.error = 'Please enter email and password.';
      return;
    }
    this.submitting = true;
    this.auth.login(this.email.trim(), this.password).subscribe(ok => {
      this.submitting = false;
      if (!ok) {
        this.error = 'Invalid email or password.';
        return;
      }
      const user = this.auth.getCurrentUser();
      if (user?.role === 'admin') this.router.navigate(['/admin']);else this.router.navigate(['/']);
    }, () => {
      this.submitting = false;
      this.error = 'Login failed.';
    });
  }
  static {
    this.ɵfac = function LoginComponent_Factory(t) {
      return new (t || LoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: LoginComponent,
      selectors: [["app-login"]],
      decls: 25,
      vars: 5,
      consts: [[1, "max-w-md", "mx-auto", "p-6", "auth-card", "surface-panel", 2, "max-width", "420px"], [1, "title", 2, "text-align", "center", "font-weight", "700", "font-size", "1.6rem", "margin-bottom", "14px"], [1, "auth-form", 2, "display", "flex", "flex-direction", "column", "gap", "12px", 3, "ngSubmit"], [1, "floating"], [2, "display", "flex", "gap", "8px", "align-items", "center"], ["aria-hidden", "true"], [2, "font-weight", "600", "color", "var(--muted)", "font-size", ".95rem"], ["name", "email", "type", "email", "placeholder", "you@example.com", "required", "", 1, "input-dark", 3, "ngModel", "ngModelChange"], ["name", "password", "type", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "required", "", 1, "input-dark", 3, "ngModel", "ngModelChange"], ["class", "error", 4, "ngIf"], ["type", "submit", 1, "btn", "btn-primary", "full", 3, "disabled"], [1, "switch-text", 2, "text-align", "center", "margin-top", "12px", "color", "var(--muted)"], ["routerLink", "/auth/register", 1, "link", 2, "color", "var(--accent-a)", "text-decoration", "underline"], [1, "error"]],
      template: function LoginComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "h2", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Login");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "form", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function LoginComponent_Template_form_ngSubmit_3_listener() {
            return ctx.login();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "label", 3)(5, "div", 4)(6, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "\u2709\uFE0F");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function LoginComponent_Template_input_ngModelChange_10_listener($event) {
            return ctx.email = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "label", 3)(12, "div", 4)(13, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "\uD83D\uDD12");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, "Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function LoginComponent_Template_input_ngModelChange_17_listener($event) {
            return ctx.password = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, LoginComponent_div_18_Template, 2, 1, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "p", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22, " Don't have an account? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "a", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, "Register");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.email);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.password);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.error);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.submitting);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx.submitting ? "Processing\u2026" : "Login", " ");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgForm, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterLink],
      styles: ["\n\n.auth-card[_ngcontent-%COMP%] {\n  padding: 22px;\n  background: linear-gradient(180deg, #061017, #081019);\n  border-radius: 12px;\n  border: 1px solid rgba(255, 255, 255, 0.03);\n  color: #e6eef6;\n  box-shadow: 0 12px 40px rgba(2, 6, 8, 0.6);\n}\n\n.input-dark[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  background: #0b0f13;\n  color: #e6eef6;\n  outline: none;\n  font-size: 0.95rem;\n}\n\n.input-dark[_ngcontent-%COMP%]::placeholder {\n  color: rgba(220, 230, 240, 0.45);\n}\n\n.input-dark[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 8px 30px rgba(6, 182, 212, 0.06);\n  border-color: rgba(6, 182, 212, 0.6);\n}\n\n\n\n.error[_ngcontent-%COMP%] {\n  color: #ff7373;\n  font-size: 0.92rem;\n  margin-top: 4px;\n}\n\n\n\n.switch-text[_ngcontent-%COMP%] {\n  color: #9aa6af;\n  margin-top: 8px;\n}\n\n\n\n.floating[_ngcontent-%COMP%] {\n  display: block;\n  gap: 6px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxvZ2luLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLG1FQUFBO0FBQ0E7RUFDSSxhQUFBO0VBQ0EscURBQUE7RUFDQSxtQkFBQTtFQUNBLDJDQUFBO0VBQ0EsY0FBQTtFQUNBLDBDQUFBO0FBQ0o7O0FBRUU7RUFDRSxXQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7QUFDSjs7QUFFRTtFQUEyQixnQ0FBQTtBQUU3Qjs7QUFERTtFQUFvQiw4Q0FBQTtFQUE2QyxvQ0FBQTtBQU1uRTs7QUFKRSxVQUFBO0FBQ0E7RUFBUyxjQUFBO0VBQWUsa0JBQUE7RUFBbUIsZUFBQTtBQVU3Qzs7QUFSRSxrQkFBQTtBQUNBO0VBQWUsY0FBQTtFQUFlLGVBQUE7QUFhaEM7O0FBWEUsMkJBQUE7QUFDQTtFQUFZLGNBQUE7RUFBZSxRQUFBO0FBZ0I3QiIsImZpbGUiOiJsb2dpbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIGxvZ2luLmNvbXBvbmVudC5zY3NzIC0gZm9jdXNlZCwgbWluaW1hbCwgbWF0Y2hlcyByZWdpc3RlciBsb29rICovXHJcbi5hdXRoLWNhcmQge1xyXG4gICAgcGFkZGluZzogMjJweDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIzA2MTAxNywjMDgxMDE5KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDMpO1xyXG4gICAgY29sb3I6ICNlNmVlZjY7XHJcbiAgICBib3gtc2hhZG93OiAwIDEycHggNDBweCByZ2JhKDIsNiw4LDAuNik7XHJcbiAgfVxyXG4gIFxyXG4gIC5pbnB1dC1kYXJrIHtcclxuICAgIHdpZHRoOjEwMCU7XHJcbiAgICBwYWRkaW5nOjEycHg7XHJcbiAgICBib3JkZXItcmFkaXVzOjhweDtcclxuICAgIGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTtcclxuICAgIGJhY2tncm91bmQ6IzBiMGYxMztcclxuICAgIGNvbG9yOiNlNmVlZjY7XHJcbiAgICBvdXRsaW5lOm5vbmU7XHJcbiAgICBmb250LXNpemU6MC45NXJlbTtcclxuICB9XHJcbiAgXHJcbiAgLmlucHV0LWRhcms6OnBsYWNlaG9sZGVyIHsgY29sb3I6IHJnYmEoMjIwLDIzMCwyNDAsMC40NSk7IH1cclxuICAuaW5wdXQtZGFyazpmb2N1cyB7IGJveC1zaGFkb3c6IDAgOHB4IDMwcHggcmdiYSg2LDE4MiwyMTIsMC4wNik7IGJvcmRlci1jb2xvcjogcmdiYSg2LDE4MiwyMTIsMC42KTsgfVxyXG4gIFxyXG4gIC8qIGVycm9yICovXHJcbiAgLmVycm9yIHsgY29sb3I6I2ZmNzM3MzsgZm9udC1zaXplOjAuOTJyZW07IG1hcmdpbi10b3A6NHB4OyB9XHJcbiAgXHJcbiAgLyogc21hbGwgaGVscGVycyAqL1xyXG4gIC5zd2l0Y2gtdGV4dCB7IGNvbG9yOiM5YWE2YWY7IG1hcmdpbi10b3A6OHB4OyB9XHJcbiAgXHJcbiAgLyogZmxvYXRpbmcgbGFiZWwgLSBiYXNpYyAqL1xyXG4gIC5mbG9hdGluZyB7IGRpc3BsYXk6YmxvY2s7IGdhcDo2cHg7IH1cclxuICAiXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvZmVhdHVyZXMvYXV0aC9sb2dpbi9sb2dpbi5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxtRUFBQTtBQUNBO0VBQ0ksYUFBQTtFQUNBLHFEQUFBO0VBQ0EsbUJBQUE7RUFDQSwyQ0FBQTtFQUNBLGNBQUE7RUFDQSwwQ0FBQTtBQUNKOztBQUVFO0VBQ0UsV0FBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0FBQ0o7O0FBRUU7RUFBMkIsZ0NBQUE7QUFFN0I7O0FBREU7RUFBb0IsOENBQUE7RUFBNkMsb0NBQUE7QUFNbkU7O0FBSkUsVUFBQTtBQUNBO0VBQVMsY0FBQTtFQUFlLGtCQUFBO0VBQW1CLGVBQUE7QUFVN0M7O0FBUkUsa0JBQUE7QUFDQTtFQUFlLGNBQUE7RUFBZSxlQUFBO0FBYWhDOztBQVhFLDJCQUFBO0FBQ0E7RUFBWSxjQUFBO0VBQWUsUUFBQTtBQWdCN0I7QUFDQSxnaEVBQWdoRSIsInNvdXJjZXNDb250ZW50IjpbIi8qIGxvZ2luLmNvbXBvbmVudC5zY3NzIC0gZm9jdXNlZCwgbWluaW1hbCwgbWF0Y2hlcyByZWdpc3RlciBsb29rICovXHJcbi5hdXRoLWNhcmQge1xyXG4gICAgcGFkZGluZzogMjJweDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIzA2MTAxNywjMDgxMDE5KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDMpO1xyXG4gICAgY29sb3I6ICNlNmVlZjY7XHJcbiAgICBib3gtc2hhZG93OiAwIDEycHggNDBweCByZ2JhKDIsNiw4LDAuNik7XHJcbiAgfVxyXG4gIFxyXG4gIC5pbnB1dC1kYXJrIHtcclxuICAgIHdpZHRoOjEwMCU7XHJcbiAgICBwYWRkaW5nOjEycHg7XHJcbiAgICBib3JkZXItcmFkaXVzOjhweDtcclxuICAgIGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTtcclxuICAgIGJhY2tncm91bmQ6IzBiMGYxMztcclxuICAgIGNvbG9yOiNlNmVlZjY7XHJcbiAgICBvdXRsaW5lOm5vbmU7XHJcbiAgICBmb250LXNpemU6MC45NXJlbTtcclxuICB9XHJcbiAgXHJcbiAgLmlucHV0LWRhcms6OnBsYWNlaG9sZGVyIHsgY29sb3I6IHJnYmEoMjIwLDIzMCwyNDAsMC40NSk7IH1cclxuICAuaW5wdXQtZGFyazpmb2N1cyB7IGJveC1zaGFkb3c6IDAgOHB4IDMwcHggcmdiYSg2LDE4MiwyMTIsMC4wNik7IGJvcmRlci1jb2xvcjogcmdiYSg2LDE4MiwyMTIsMC42KTsgfVxyXG4gIFxyXG4gIC8qIGVycm9yICovXHJcbiAgLmVycm9yIHsgY29sb3I6I2ZmNzM3MzsgZm9udC1zaXplOjAuOTJyZW07IG1hcmdpbi10b3A6NHB4OyB9XHJcbiAgXHJcbiAgLyogc21hbGwgaGVscGVycyAqL1xyXG4gIC5zd2l0Y2gtdGV4dCB7IGNvbG9yOiM5YWE2YWY7IG1hcmdpbi10b3A6OHB4OyB9XHJcbiAgXHJcbiAgLyogZmxvYXRpbmcgbGFiZWwgLSBiYXNpYyAqL1xyXG4gIC5mbG9hdGluZyB7IGRpc3BsYXk6YmxvY2s7IGdhcDo2cHg7IH1cclxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ }),

/***/ 3165:
/*!**************************************************************!*\
  !*** ./src/app/features/auth/register/register.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RegisterComponent: () => (/* binding */ RegisterComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../core/services/auth.service */ 8010);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);





function RegisterComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.error);
  }
}
class RegisterComponent {
  constructor(auth, router) {
    this.auth = auth;
    this.router = router;
    this.name = '';
    this.email = '';
    this.password = '';
    this.confirm = '';
    this.error = '';
    this.success = '';
  }
  register() {
    this.error = '';
    this.success = '';
    if (!this.name || !this.email || !this.password || !this.confirm) {
      this.error = 'All fields are required.';
      return;
    }
    if (this.password !== this.confirm) {
      this.error = 'Passwords do not match.';
      return;
    }
    this.auth.register(this.name.trim(), this.email.trim(), this.password).subscribe(ok => {
      if (!ok) {
        this.error = 'Email already registered.';
        return;
      }
      this.success = 'Registration successful — redirecting to login...';
      setTimeout(() => this.router.navigate(['/auth/login']), 800);
    });
  }
  static {
    this.ɵfac = function RegisterComponent_Factory(t) {
      return new (t || RegisterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: RegisterComponent,
      selectors: [["app-register"]],
      decls: 23,
      vars: 5,
      consts: [[1, "auth-card", "surface-panel", "max-w-md", "mx-auto", "p-6"], [1, "auth-title"], [1, "auth-form", 3, "ngSubmit"], [1, "form-field"], [1, "icon"], ["name", "name", "type", "text", "placeholder", "Full Name", "required", "", 1, "input", 3, "ngModel", "ngModelChange"], ["name", "email", "type", "email", "placeholder", "Email", "required", "", 1, "input", 3, "ngModel", "ngModelChange"], ["name", "password", "type", "password", "placeholder", "Password", "required", "", 1, "input", 3, "ngModel", "ngModelChange"], ["name", "confirm", "type", "password", "placeholder", "Confirm Password", "required", "", 1, "input", 3, "ngModel", "ngModelChange"], ["class", "field-error", 4, "ngIf"], ["type", "submit", 1, "btn", "btn-primary", "btn-full"], [1, "field-error"]],
      template: function RegisterComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "h2", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Create account");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "form", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function RegisterComponent_Template_form_ngSubmit_3_listener() {
            return ctx.register();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 3)(5, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "\uD83D\uDC64");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "input", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function RegisterComponent_Template_input_ngModelChange_7_listener($event) {
            return ctx.name = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 3)(9, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "\u2709\uFE0F");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function RegisterComponent_Template_input_ngModelChange_11_listener($event) {
            return ctx.email = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 3)(13, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "\uD83D\uDD12");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function RegisterComponent_Template_input_ngModelChange_15_listener($event) {
            return ctx.password = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "div", 3)(17, "span", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, "\uD83D\uDD12");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function RegisterComponent_Template_input_ngModelChange_19_listener($event) {
            return ctx.confirm = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](20, RegisterComponent_div_20_Template, 2, 1, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22, "Register");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.name);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.email);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.password);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngModel", ctx.confirm);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.error);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgForm],
      styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  padding: 40px 16px;\n}\n\n.auth-card[_ngcontent-%COMP%] {\n  padding: 22px;\n  border-radius: 12px;\n  background: linear-gradient(180deg, #061017, #0b1216);\n  box-shadow: 0 12px 40px rgba(2, 6, 8, 0.6);\n  color: var(--text);\n  border: 1px solid rgba(255, 255, 255, 0.03);\n}\n\n.input-dark[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.06);\n  background: #0b0f13;\n  color: var(--text);\n}\n\n.input-dark[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 8px 30px rgba(6, 182, 212, 0.06);\n  border-color: rgba(6, 182, 212, 0.6);\n}\n\n.error[_ngcontent-%COMP%] {\n  color: #ff7373;\n  margin-top: 6px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlZ2lzdGVyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLDRCQUFBO0FBQ0E7RUFBUSxjQUFBO0VBQWUsa0JBQUE7QUFHdkI7O0FBRkE7RUFBYSxhQUFBO0VBQWMsbUJBQUE7RUFBb0IscURBQUE7RUFBcUQsMENBQUE7RUFBeUMsa0JBQUE7RUFBbUIsMkNBQUE7QUFXaEs7O0FBVkE7RUFBYyxXQUFBO0VBQVksYUFBQTtFQUFjLGtCQUFBO0VBQW1CLDJDQUFBO0VBQXlDLG1CQUFBO0VBQW9CLGtCQUFBO0FBbUJ4SDs7QUFsQkE7RUFBb0IsOENBQUE7RUFBNkMsb0NBQUE7QUF1QmpFOztBQXRCQTtFQUFTLGNBQUE7RUFBZSxlQUFBO0FBMkJ4QiIsImZpbGUiOiJyZWdpc3Rlci5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi8qIHJlZ2lzdGVyLmNvbXBvbmVudC5zY3NzICovXHJcbjpob3N0IHsgZGlzcGxheTpibG9jazsgcGFkZGluZzo0MHB4IDE2cHg7IH1cclxuLmF1dGgtY2FyZCB7IHBhZGRpbmc6MjJweDsgYm9yZGVyLXJhZGl1czoxMnB4OyBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCMwNjEwMTcsIzBiMTIxNik7IGJveC1zaGFkb3c6IDAgMTJweCA0MHB4IHJnYmEoMiw2LDgsMC42KTsgY29sb3I6dmFyKC0tdGV4dCk7IGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjAzKTsgfVxyXG4uaW5wdXQtZGFyayB7IHdpZHRoOjEwMCU7IHBhZGRpbmc6MTJweDsgYm9yZGVyLXJhZGl1czo4cHg7IGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTsgYmFja2dyb3VuZDojMGIwZjEzOyBjb2xvcjp2YXIoLS10ZXh0KTsgfVxyXG4uaW5wdXQtZGFyazpmb2N1cyB7IGJveC1zaGFkb3c6IDAgOHB4IDMwcHggcmdiYSg2LDE4MiwyMTIsMC4wNik7IGJvcmRlci1jb2xvcjogcmdiYSg2LDE4MiwyMTIsMC42KTsgfVxyXG4uZXJyb3IgeyBjb2xvcjojZmY3MzczOyBtYXJnaW4tdG9wOjZweDsgfVxyXG4iXX0= */\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvZmVhdHVyZXMvYXV0aC9yZWdpc3Rlci9yZWdpc3Rlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSw0QkFBQTtBQUNBO0VBQVEsY0FBQTtFQUFlLGtCQUFBO0FBR3ZCOztBQUZBO0VBQWEsYUFBQTtFQUFjLG1CQUFBO0VBQW9CLHFEQUFBO0VBQXFELDBDQUFBO0VBQXlDLGtCQUFBO0VBQW1CLDJDQUFBO0FBV2hLOztBQVZBO0VBQWMsV0FBQTtFQUFZLGFBQUE7RUFBYyxrQkFBQTtFQUFtQiwyQ0FBQTtFQUF5QyxtQkFBQTtFQUFvQixrQkFBQTtBQW1CeEg7O0FBbEJBO0VBQW9CLDhDQUFBO0VBQTZDLG9DQUFBO0FBdUJqRTs7QUF0QkE7RUFBUyxjQUFBO0VBQWUsZUFBQTtBQTJCeEI7QUFDQSx3MUNBQXcxQyIsInNvdXJjZXNDb250ZW50IjpbIi8qIHJlZ2lzdGVyLmNvbXBvbmVudC5zY3NzICovXHJcbjpob3N0IHsgZGlzcGxheTpibG9jazsgcGFkZGluZzo0MHB4IDE2cHg7IH1cclxuLmF1dGgtY2FyZCB7IHBhZGRpbmc6MjJweDsgYm9yZGVyLXJhZGl1czoxMnB4OyBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCMwNjEwMTcsIzBiMTIxNik7IGJveC1zaGFkb3c6IDAgMTJweCA0MHB4IHJnYmEoMiw2LDgsMC42KTsgY29sb3I6dmFyKC0tdGV4dCk7IGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjAzKTsgfVxyXG4uaW5wdXQtZGFyayB7IHdpZHRoOjEwMCU7IHBhZGRpbmc6MTJweDsgYm9yZGVyLXJhZGl1czo4cHg7IGJvcmRlcjoxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTsgYmFja2dyb3VuZDojMGIwZjEzOyBjb2xvcjp2YXIoLS10ZXh0KTsgfVxyXG4uaW5wdXQtZGFyazpmb2N1cyB7IGJveC1zaGFkb3c6IDAgOHB4IDMwcHggcmdiYSg2LDE4MiwyMTIsMC4wNik7IGJvcmRlci1jb2xvcjogcmdiYSg2LDE4MiwyMTIsMC42KTsgfVxyXG4uZXJyb3IgeyBjb2xvcjojZmY3MzczOyBtYXJnaW4tdG9wOjZweDsgfVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}


/***/ })

}]);
//# sourceMappingURL=src_app_features_auth_auth_module_ts.js.map