import type { ComponentType } from "react";

/** React Bits components are plain JS; TS would otherwise infer every prop without a default as required. */
export type Loose = ComponentType<Record<string, unknown>>;
export const loose = (component: unknown) => component as Loose;
