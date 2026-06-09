const temaer = document.querySelectorAll(".tema");

temaer.forEach((tema) => {
  tema.addEventListener("toggle", () => {
    if (tema.open) {
      // luk alle andre temaer når ét åbnes
      temaer.forEach((andet) => {
        if (andet !== tema) andet.open = false;
      });
    } else {
      // når et tema lukkes, luk også dets "yderligere information"
      const yderligere = tema.querySelector("details");
      if (yderligere) yderligere.open = false;
    }
  });
});
