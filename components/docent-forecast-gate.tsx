"use client";

import { DocentForecast } from "@/components/docent-forecast";
import { DocentUnlock } from "@/components/docent-unlock";

export function DocentForecastGate() {
  return <DocentUnlock>{() => <DocentForecast />}</DocentUnlock>;
}
