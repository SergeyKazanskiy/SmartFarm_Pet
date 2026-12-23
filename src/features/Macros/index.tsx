"use client";

// Публичный API фичи «Макросы».

import { useEffect } from "react";
import type { MacrosProps } from "./types";
import { useMacrosData } from "./stores/useMacrosData";
import { mockMacrosData, mockPickerCatalog } from "./tests/mockData";
import { MacrosView } from "./views/MacrosView";

export { useMacrosData } from "./stores/useMacrosData";
export { useMacrosState } from "./stores/useMacrosState";
export type {
  MacrosProps,
  MacroShelfData,
  MacroBookData,
  MacroKind,
  MacroIndent,
  PickerCatalogData,
  MacroBookTarget,
} from "./types";

export function Macros(props: MacrosProps) {
  useEffect(() => {
    if (!props.macros && !useMacrosData.getState()._initialized) {
      useMacrosData.getState()._loadInitial(mockMacrosData, mockPickerCatalog);
    }
  }, [props.macros]);

  const catalog = props.catalog ?? mockPickerCatalog;

  return <MacrosView {...props} catalog={catalog} />;
}

export default Macros;