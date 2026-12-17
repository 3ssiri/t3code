import { DirectionProvider } from "@base-ui/react/direction-provider";
import { GTProvider, useLocaleDirection } from "gt-react";
import { useSyncExternalStore, type ReactNode } from "react";

import { getFormattingLocale, subscribeI18n } from "./runtime";

export function useFormattingLocale(): string | undefined {
  return useSyncExternalStore(subscribeI18n, getFormattingLocale);
}

// GTProvider keeps `<html lang dir>` current; Base UI reads the direction from context instead.
function LocaleDirectionProvider({ children }: { readonly children: ReactNode }) {
  return <DirectionProvider direction={useLocaleDirection()}>{children}</DirectionProvider>;
}

export function I18nProvider({ children }: { readonly children: ReactNode }) {
  return (
    <GTProvider>
      <LocaleDirectionProvider>{children}</LocaleDirectionProvider>
    </GTProvider>
  );
}
