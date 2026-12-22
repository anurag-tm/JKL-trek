/* DOM features used by the app that older Android WebViews may lack. */
(function () {
  function append() {
    for (var i = 0; i < arguments.length; i++) {
      this.appendChild(arguments[i] instanceof Node ? arguments[i] : document.createTextNode(String(arguments[i])));
    }
  }
  function replaceChildren() {
    while (this.firstChild) this.removeChild(this.firstChild);
    append.apply(this, arguments);
  }
  [Element.prototype, DocumentFragment.prototype].forEach(function (p) {
    if (!p.append) p.append = append;
    if (!p.replaceChildren) p.replaceChildren = replaceChildren;
  });
  if (!Element.prototype.remove) Element.prototype.remove = function () {
    if (this.parentNode) this.parentNode.removeChild(this);
  };
  if (!NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;
  if (window.Blob && !Blob.prototype.text) Blob.prototype.text = function () {
    var blob = this;
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsText(blob);
    });
  };
})();
