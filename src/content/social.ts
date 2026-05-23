export const social = [
  { url: "mailto:ramcesvedes@gmail.com", name: "mail" },
  { url: "https://github.com/Yak036", name: "github" },
  // Espacios reservados para activar redes cuando Ramces comparta sus perfiles.
  // { url: "https://www.linkedin.com/in/tu-usuario/", name: "linkedin" },
  // { url: "https://x.com/tu_usuario", name: "x" },
  // { url: "https://www.instagram.com/tu_usuario/", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
