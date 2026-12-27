import type { ReactNode } from "react";

import { Canvas3D } from "./Canvas3D";

export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="page-title">
      <Canvas3D mode="field" />
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </header>
  );
}
