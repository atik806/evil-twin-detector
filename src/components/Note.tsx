import type { ReactNode } from "react";

import { Icon } from "./Icon";

export function Note({ warn = false, children }: { warn?: boolean; children: ReactNode }) {
  return (
    <div className={warn ? "note warn" : "note"}>
      <Icon name={warn ? "warning" : "info"} />
      <p>{children}</p>
    </div>
  );
}
