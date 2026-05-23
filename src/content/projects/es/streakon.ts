import streakon0 from "../../../assets/images/projects/streakon/streakon-0.webp";
import streakon1 from "../../../assets/images/projects/streakon/streakon-1.webp";
import streakon2 from "../../../assets/images/projects/streakon/streakon-2.webp";
import streakon3 from "../../../assets/images/projects/streakon/streakon-3.webp";

import type { ProjectContent } from "../../types";

export default {
  title: "StreakOn",
  theme: "dark",
  tags: ["next", "node", "postgresql", "redis"],
  videoBorder: false,
  live: "https://www.streakon.app",
  description:
    "StreakOn ayuda a pequenos grupos a mantener constancia con habitos diarios mediante rachas compartidas y check-ins simples.<br/><br/>La app fue pensada para interacciones rapidas, buena experiencia movil y funciones sociales ligeras usando Next.js, Node.js, PostgreSQL y Redis.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: streakon0,
        alt: "Rachas individuales y grupales",
        caption: "Rachas individuales y grupales",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon1,
        alt: "Progreso de rachas",
        caption: "Progreso de rachas",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon2,
        alt: "Apoyo entre amigos",
        caption: "Apoyo entre amigos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: streakon3,
        alt: "Flujo de invitacion",
        caption: "Flujo de invitacion",
      },
    },
  ],
} as const satisfies ProjectContent;
