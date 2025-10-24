function crearElemento(tag) {
    return document.createElement(tag);
}

function adicionarTextoAtag(texto, tag) {
    tag.innerText = texto;
}

function adicionarTagABody(tag) {
    document.body.appendChild(tag);
}

function crearTagConTexto(tag, texto) {
    var elemento = crearElemento(tag);
    adicionarTextoAtag(texto, elemento);
    return elemento;
}

function crearTagConTextoAdicionarBody(tag, texto) {
    var elemento = crearTagConTexto(tag, texto);
    adicionarTagABody(elemento);
}
