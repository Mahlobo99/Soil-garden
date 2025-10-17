document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("askBtn").addEventListener("click", showTip);
});

function showTip() {
  const topic = document.getElementById("topic").value;
  const language = document.getElementById("language").value;
  const responseBox = document.getElementById("response");

  const tips = {
    drip: {
      english: "Drip irrigation delivers water directly to plant roots, reducing evaporation and runoff.",
      setswana: "Tsholo ya metsi ka diphaephe e romela metsi kwa metsong ya dimela, e fokotsa go latlhega ga metsi.",
      zulu: "Ukufafaza ngamanzi ngendlela ye-drip kuhambisa amanzi ngqo ezimpandeni, kunciphisa ukulahleka kwamanzi.",
      sepedi: "Go fafatša ka diphaephe go romela meetse ka go lebanya medu ya dimela, go fokotša tahlego ya meetse."
    },
    mulch: {
      english: "Mulching helps retain soil moisture and suppress weeds.",
      setswana: "Go dirisa mulch go thusa go boloka mongobo mo mmung le go thibela matlhare a se nang mosola.",
      zulu: "Ukusebenzisa i-mulch kusiza ukugcina umswakama phansi nokuvimbela ukhula.",
      sepedi: "Go diriša mulch go thuša go boloka mongobo le go thibela dimela tša go hloba."
    },
    timing: {
      english: "Water early morning or late afternoon to reduce evaporation.",
      setswana: "Nosetsa ka masa kgotsa maitsiboa go fokotsa go latlhega ga metsi.",
      zulu: "Fafaza ekuseni noma ntambama ukunciphisa ukushabalala kwamanzi.",
      sepedi: "Nosetsa mesong goba mathapama go fokotša tahlego ya meetse."
    },
    rainwater: {
      english: "Collect rainwater using tanks or barrels for dry seasons.",
      setswana: "Bokanya metsi a pula ka ditanka kgotsa dibarele go a dirisa mo nako ya kome.",
      zulu: "Qoqa amanzi emvula usebenzisa amathangi noma izigubhu ngesikhathi sokoma.",
      sepedi: "Boketša meetse a pula ka ditanka goba dibarele bakeng sa nako ya komello."
    },
    soil: {
      english: "Improve soil with compost to retain water better.",
      setswana: "Tokafatsa mmu ka komposete go boloka metsi sentle.",
      zulu: "Thuthukisa umhlabathi nge-compost ukuze ugcine amanzi kangcono.",
      sepedi: "Kaonafatša mobu ka compost go boloka meetse gabotse."
    }
  };

  if (!topic || !language) {
    responseBox.innerText = "⚠️ Please select both a topic and a language.";
    return;
  }

  const tip = tips[topic][language];
  responseBox.innerText = `💧 Tip:\n${tip}`;
}

function printAdvice() {
  const content = document.getElementById("response").innerText;
  const win = window.open('', '', 'width=600,height=400');
  win.document.write(`<pre style="font-family:Arial; font-size:16px;">${content}</pre>`);
  win.document.close();
  win.print();
}