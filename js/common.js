function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}
