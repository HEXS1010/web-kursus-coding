class LabelComponent extends HTMLElement {
  connectedCallback() {
    // Cegah render dobel kalau elemen dipindah di DOM
    if (this._siap) return;
    this._siap = true;

    const teks = this.textContent.trim();

    const dot = document.createElement("span");
    dot.className = "dot-label";
    dot.setAttribute("aria-hidden", "true");

    // Isi komponen: dot + teks, lalu elemen ini sendiri memakai class .label
    this.replaceChildren(dot, document.createTextNode(teks));
    this.classList.add("label");
  }
}

customElements.define("label-com", LabelComponent);
