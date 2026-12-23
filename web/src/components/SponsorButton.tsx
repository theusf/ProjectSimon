"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { CrownIcon } from "./CrownIcon";

export function SponsorButton() {
  const [clicked, setClicked] = useState(false);
  return (
    <div>
      <Button size="lg" fullWidth onPress={() => setClicked(true)}>
        Apadrinhar <CrownIcon className="text-amber-400" />
      </Button>
      <p role="status" className="text-center">
        {clicked && "Em breve você vai poder apadrinhar esta ONG por aqui."}
      </p>
    </div>
  );
}
