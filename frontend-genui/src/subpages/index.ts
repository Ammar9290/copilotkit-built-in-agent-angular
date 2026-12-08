// ADDED (harness): every Components and surfaces sub-page that runs in this app (src/main.ts).
import type { Subpage } from "./harness";
import { catalogsPage } from "../app/catalogs";
import { fromA2uiPage } from "../app/from-a2ui";
import { markdownModePage } from "../app/markdown-mode";
import { standardCatalogPage } from "../app/standard-catalog";
import { stateAndActionsPage } from "../app/state-and-actions";
import { surfacesPage } from "../app/surfaces";
import { themingPage } from "../app/theming";
import { transportsPage } from "../app/transports";

export const SUBPAGES: Subpage[] = [
  surfacesPage,
  catalogsPage,
  standardCatalogPage,
  stateAndActionsPage,
  themingPage,
  transportsPage,
  markdownModePage,
  fromA2uiPage,
];
