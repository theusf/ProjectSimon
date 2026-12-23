"use client";

import { Input, Label, TextField } from "@heroui/react";
import type { ComponentProps } from "react";

export function Field({ label, ...props }: { label: string } & ComponentProps<typeof TextField>) {
  return (
    <TextField isRequired {...props}>
      <Label>{label}</Label>
      <Input className="border border-neutral-400" />
    </TextField>
  );
}
