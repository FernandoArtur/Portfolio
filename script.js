let indexImagens = 2;

const imagemInicial = document.getElementById("imagemInicial");
const imagemPrincipal = document.getElementById("imagemPrincipal");
const imagemFinal = document.getElementById("imagemFinal");

// teste animacao //



// index maximo 5 //

function MoverCarrossel(direcao) {
  let indexImagemInicial;
  let indexAdicional;
  let indexImagemFinal;

  if (direcao === true) {
    indexAdicional = 1;
  }
  if (direcao === false) {
    indexAdicional = -1;
  }

  imagemInicial.classList.add("esvaecer");
  imagemPrincipal.classList.add("esvaecer");
  imagemFinal.classList.add("esvaecer");

  indexImagens = indexImagens + indexAdicional;

  setTimeout(() => {
    // Tamanho do carrossel maximo editavel //

    if (indexImagens <= 0) {
      indexImagens = 3;
    }
    if (indexImagens >= 4) {
      indexImagens = 1;
    }

    indexImagemInicial = indexImagens - 1;

    if (indexImagemInicial <= 0) {
      indexImagemInicial = 3;
    }
    if (indexImagemInicial >= 4) {
      indexImagemInicial = 1;
    }

    indexImagemFinal = indexImagens + 1;

    if (indexImagemFinal <= 0) {
      indexImagemFinal = 3;
    }
    if (indexImagemFinal >= 4) {
      indexImagemFinal = 1;
    }

    imagemInicial.src = alterarImagem(indexImagemInicial);
    imagemPrincipal.src = alterarImagem(indexImagens);
    imagemFinal.src = alterarImagem(indexImagemFinal);

    imagemInicial.classList.remove("esvaecer");
    imagemPrincipal.classList.remove("esvaecer");
    imagemFinal.classList.remove("esvaecer");
  }, 300);

  setTimeout(() => {
    imagemInicial.classList.add("aparecer");
    imagemPrincipal.classList.add("aparecer");
    imagemFinal.classList.add("aparecer");
  }, 300);

  imagemInicial.classList.remove("aparecer");
  imagemPrincipal.classList.remove("aparecer");
  imagemFinal.classList.remove("aparecer");
  
}

function alterarImagem(codigoImagem) {
  // caminho para alterar imagens: Imagem central inicial = 2  //

  if (codigoImagem == 1) {
    return "./assets/imagem-1.png";
  }
  if (codigoImagem == 2) {
    return "./assets/imagem-2.png";
  }
  if (codigoImagem == 3) {
    return "./assets/imagem-3.png";
  }
}
