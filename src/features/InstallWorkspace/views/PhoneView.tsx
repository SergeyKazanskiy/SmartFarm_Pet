"use client";

import type { RoleTask } from "../types";
import { Phone } from "../widgets/Phone";

interface Props {
  role?: RoleTask;
}

export function PhoneView({ role }: Props) {
  return (
    <div className="flex-1 min-h-0 flex">
      <Phone role={role} />
    </div>
  );
}