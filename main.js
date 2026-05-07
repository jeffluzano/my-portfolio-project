const words = ["UI/UX DESIGNER", "WEB DEVELOPER", "IT STUDENT"];
    let wordIndex = 0;
    let charIndex = 0;
    let Delete_text = false;
    const el = document.getElementById("typewriter");

    function type() {
      const current = words[wordIndex];

      if (Delete_text) {
        charIndex--;
        el.textContent = current.substring(0, charIndex);
      } else {
        charIndex++;
        el.textContent = current.substring(0, charIndex);
      }

      let speed = Delete_text ? 60 : 110;

      if (!Delete_text && charIndex === current.length) {
        speed = 1800;
        Delete_text = true;
      } else if (Delete_text && charIndex === 0) {
        Delete_text = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }
      setTimeout(type, speed);
    }
type();


