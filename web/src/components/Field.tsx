"use client";

import { Input, Label, TextArea, TextField } from "@heroui/react";
import type { ComponentProps } from "react";

type Props = { label: string; multiline?: boolean } & ComponentProps<typeof TextField>;

export function Field({ label, multiline, ...props }: Props) {
  const border = "border border-neutral-400";
  return (
    <TextField isRequired {...props}>
      <Label>{label}</Label>
      {multiline ? <TextArea rows={4} className={border} /> : <Input className={border} />}
    </TextField>
  );
}
