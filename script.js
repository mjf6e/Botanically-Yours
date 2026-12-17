// Edit this block to update the site. Leave a value empty to hide it.
const CLUB = {
  email: "botanicallyyours2001@gmail.com"   // where letters are sent
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderSend() {
  const box = document.getElementById("join-links");
  if (!CLUB.email) {
    box.appendChild(el("p", "", "The mailbox opens soon. Check back in a few days."));
    return;
  }
  const a = el("a", "btn", "Send a letter");
  a.href = "mailto:" + CLUB.email + "?subject=" + encodeURIComponent("Letter to Botanically Yours");
  box.appendChild(a);
}

renderSend();
document.getElementById("year").textContent = new Date().getFullYear();
