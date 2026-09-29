export function displayDialogue(text, onDisplayEnd) {
  const dialogueUI = document.getElementById("textbox-container");
  const dialogue = document.getElementById("dialogue");
  const closeBtn = document.getElementById("close");
  const textbox = document.getElementById("textbox");

  dialogueUI.style.display = "block";
  let index = 0;
  let currentText = "";
  let isTyping = true;

  const intervalRef = setInterval(() => {
    if (index < text.length) {
      if (text[index] === "<") {
        const closeTagIndex = text.indexOf(">", index);
        if (closeTagIndex !== -1) {
          currentText += text.slice(index, closeTagIndex + 1);
          index = closeTagIndex + 1;
        } else {
          currentText += text[index];
          index++;
        }
      } else {
        currentText += text[index];
        index++;
      }
      dialogue.innerHTML = currentText;
      return;
    }

    isTyping = false;
    clearInterval(intervalRef);
  }, 1);

  function finishTyping() {
    if (isTyping) {
      clearInterval(intervalRef);
      dialogue.innerHTML = text;
      isTyping = false;
      return true;
    }
    return false;
  }

  function onCloseBtnClick(e) {
    if (e) e.stopPropagation();
    clearInterval(intervalRef);
    dialogueUI.style.display = "none";
    dialogue.innerHTML = "";
    closeBtn.removeEventListener("click", onCloseBtnClick);
    if (textbox) textbox.removeEventListener("click", onTextboxClick);
    window.removeEventListener("keydown", onKeyDown);
    onDisplayEnd();
  }

  function onTextboxClick(e) {
    if (e.target.tagName === "A" || e.target.closest("a")) {
      return;
    }
    if (isTyping) {
      finishTyping();
    }
  }

  function onKeyDown(e) {
    if (e.code === "Enter" || e.code === "Space" || e.code === "Escape") {
      if (isTyping) {
        finishTyping();
      } else {
        onCloseBtnClick();
      }
    }
  }

  closeBtn.addEventListener("click", onCloseBtnClick);
  if (textbox) textbox.addEventListener("click", onTextboxClick);
  window.addEventListener("keydown", onKeyDown);
}

export function setCamScale(k) {
  const resizeFactor = k.width() / k.height();
  if (resizeFactor < 1) {
    k.camScale(k.vec2(1));
  } else {
    k.camScale(k.vec2(1.5));
  }
}
