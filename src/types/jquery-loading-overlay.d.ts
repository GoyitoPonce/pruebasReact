import * as JQuery from "jquery";

declare module "jquery" {
  interface JQuery {
    LoadingOverlay(action?: string | object, options?: object): JQuery;
  }
}
