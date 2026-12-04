"use client";

import { DocentContent } from "@/components/docent-content";
import { DocentUnlock } from "@/components/docent-unlock";

export function DocentGate() {
  return <DocentUnlock>{(data) => <DocentContent data={data} />}</DocentUnlock>;
}
