import { Button } from "@heroui/react";
import { CrownIcon } from "./CrownIcon";

// Fora da página até o apadrinhamento funcionar: volta no fim do primeiro Box de OngDetail.
export function SponsorButton() {
  return (
    <Button variant="ghost" size="lg" fullWidth isDisabled>
      Apadrinhar <CrownIcon variant="contorno" /> (em breve)
    </Button>
  );
}
