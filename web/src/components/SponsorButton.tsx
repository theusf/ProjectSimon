import { Button } from "@heroui/react";
import { CrownIcon } from "./CrownIcon";

export function SponsorButton() {
  return (
    <Button variant="ghost" size="lg" fullWidth isDisabled>
      Apadrinhar <CrownIcon /> (em breve)
    </Button>
  );
}
