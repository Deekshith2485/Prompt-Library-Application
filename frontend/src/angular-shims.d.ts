// These declarations are only to keep the IDE TypeScript server from erroring
// when `node_modules` are not installed locally. The Docker build installs
// dependencies correctly for runtime.

declare module "tslib" {
  // Minimal subset of tslib exports needed for Angular-compiled metadata.
  // This is only to prevent IDE/TypeScript-server errors when node_modules
  // are missing locally.
  export function __decorate(decorators: any[], target: any, key?: any, desc?: any): any;
  export function __metadata(metadataKey: any, metadataValue: any): any;
  export function __param(paramIndex: any, decorator: any): any;
  export function __awaiter(thisArg: any, _arguments: any, P: any, generator: any): any;
  export function __generator(thisArg: any, body: any): any;
}

declare module "rxjs" {
  export type Observable<T = any> = any;
}

declare module "@angular/platform-browser-dynamic" {
  export function platformBrowserDynamic(): any;
}

declare module "@angular/core" {
  export const Component: any;
  export const Injectable: any;
  export const NgModule: any;
  export type OnInit = any;
}

declare module "@angular/common/http" {
  export const HttpClientModule: any;
  export const HttpClient: any;
}

declare module "@angular/forms" {
  export const ReactiveFormsModule: any;
  export class FormBuilder {
    group(...args: any[]): any;
  }
  export const Validators: any;
}

declare module "@angular/platform-browser" {
  export const BrowserModule: any;
}

declare module "@angular/router" {
  export const RouterModule: any;
  export type Routes = any;
  export const ActivatedRoute: any;
  export const Router: any;
}

