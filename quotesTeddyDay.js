const quotesDiv = document.querySelector(".quotes");
const fpName = document.querySelector("#fpname");
const spName = document.querySelector("#spname");

const teddyDayQuotes = [
  `You are my cuddly teddy bear,
  Filling my life with love and care.
  Happy Teddy Day, my sweetheart!`,

  `Just like a teddy bear, you are soft and warm,
  Bringing comfort and calm to my heart.
  Happy Teddy Day, my love!`,

  `You are my teddy bear, my forever friend,
  With you, my happiness has no end.
  Happy Teddy Day, darling!`,

  `You are my safe place, my warm embrace,
  With you, I always feel at home.
  Happy Teddy Day, sweetheart!`,

  `You are my teddy bear, my forever hug,
  Holding my heart close with love.
  Happy Teddy Day, my love!`,

  `You make my life cute, cozy, and bright,
  Like a teddy bear holding me tight.
  Happy Teddy Day, sweetheart!`,

  `तुम मेरे प्यारे टेडी बियर हो,
  जो हर पल मुझे सुकून देता है।
  हैप्पी टेडी डे, मेरी जान!`,

  `टेडी बियर की तरह हो तुम,
  नरम, प्यारे और दिल के सबसे करीब।
  हैप्पी टेडी डे, मेरी जान!`
];


fetch('config.json')
  .then(response => response.json())
  .then(config => {
    // Set names from configuration.
    fpName.innerText = config.fpName;
    spName.innerText = config.spName;

    // Update Instagram profile link and name.
    const instagramProfileLink = document.getElementById('instagramProfileLink');
    const instagramProfileNameElement = document.getElementById('instagramProfileName');
    if(instagramProfileLink && instagramProfileNameElement){
      instagramProfileLink.href = `https://instagram.com/${config.instagramUsername}`;
      instagramProfileNameElement.textContent = config.instagramProfileName;
    }    
    const quotesCount = teddyDayQuotes.length;

    for (let i = 0; i < quotesCount; i++) {
      const link = document.createElement('a');
      link.setAttribute('href', 'card.html?source=teddy');
      const para = document.createElement("p");
      para.classList.add("quote");
      para.innerText = teddyDayQuotes[i];
      link.appendChild(para);
      quotesDiv.appendChild(link);
    }

    const quoteDivs = document.querySelectorAll(".quote");
    quoteDivs.forEach(quote => {
      quote.addEventListener('click', function (e) {
        const chosenQuote = e.target.innerText;
        localStorage.setItem("chosenQuote", chosenQuote);
      });
    });
  })
  .catch(error => console.error('Error loading config:', error));