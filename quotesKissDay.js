const quotesDiv = document.querySelector(".quotes");
const fpName = document.querySelector("#fpname");
const spName = document.querySelector("#spname");

const kissDayQuotes = [
  `A kiss from you speaks what words never can,
  Straight from your heart to mine.
  Happy Kiss Day, my love!`,

  `I still remember our first kiss in Matkazari,
  A moment that changed everything for me.
  Happy Kiss Day, sweetheart!`,

  `Your kiss has a way of calming my soul,
  Making me feel completely yours.
  Happy Kiss Day, darling!`,

  `That first kiss in Matkazari still lingers,
  Soft, pure, and unforgettable.
  Happy Kiss Day, my love!`,

  `Your kiss turns ordinary moments
  Into memories I’ll cherish forever.
  Happy Kiss Day, sweetheart!`,

  `With every kiss, you pull me closer,
  Not just to you, but to love itself.
  Happy Kiss Day, darling!`,

  `Your kiss feels like a promise,
  Silent, deep, and forever.
  Happy Kiss Day, my love!`,

  `No matter how many kisses we share,
  Each one still feels like the first.
  Happy Kiss Day, sweetheart!`
];

fetch('config.json')
  .then(response => response.json())
  .then(config => {
    // Set names from configuration
    fpName.innerText = config.fpName;
    spName.innerText = config.spName;

    // Update Instagram profile link and name.
    const instagramProfileLink = document.getElementById('instagramProfileLink');
    const instagramProfileNameElement = document.getElementById('instagramProfileName');
    if(instagramProfileLink && instagramProfileNameElement){
      instagramProfileLink.href = `https://instagram.com/${config.instagramUsername}`;
      instagramProfileNameElement.textContent = config.instagramProfileName;
    }
    
    // Build quote links from kissDayQuotes
    const quotesNr = kissDayQuotes.length;
    for (let i = 0; i < quotesNr; i++) {
      const link = document.createElement('a');
      link.setAttribute('href', 'card.html?source=kiss');
      const para = document.createElement("p");
      para.classList.add("quote");
      para.innerText = kissDayQuotes[i];
      link.appendChild(para);
      quotesDiv.appendChild(link);
    }

    // Add click listener on each quote to save the chosen quote to localStorage.
    const quoteDivs = document.querySelectorAll(".quote");
    quoteDivs.forEach(quote => {
      quote.addEventListener('click', function (e) {
        const chosenQuote = e.target.innerText;
        localStorage.setItem("chosenQuote", chosenQuote);
      });
    });
  })
  .catch(error => console.error('Error loading config:', error));