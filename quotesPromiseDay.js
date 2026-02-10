const quotesDiv = document.querySelector(".quotes");
const fpName = document.querySelector("#fpname");
const spName = document.querySelector("#spname");

const promiseDayQuotes = [
  `I promise to love you forever,
  To choose you today and every tomorrow.
  Happy Promise Day, my love!`,

  `I promise to always listen to you,
  Respect your thoughts and value your suggestions.
  Happy Promise Day, sweetheart!`,

  `I promise to stand by you in every phase,
  In your smiles, your silence, and your storms.
  Happy Promise Day, darling!`,

  `I promise to hold your hand through highs and lows,
  And never let you feel alone.
  Happy Promise Day, my love!`,

  `I promise to understand you, not judge you,
  And love you just the way you are.
  Happy Promise Day, sweetheart!`,

  `I promise to be your strength when you feel weak,
  And your peace when life feels loud.
  Happy Promise Day, darling!`,

  `मैं वादा करता हूँ तुम्हारी हर बात सुनने का,
  तुम्हारे फैसलों की कद्र करने का।
  हैप्पी प्रॉमिस डे, मेरी जान!`,

  `मैं वादा करता हूँ हमेशा तुम्हें प्यार करने का,
  हर जन्म में सिर्फ तुम्हारा बनने का।
  हैप्पी प्रॉमिस डे, मेरी जान!`
];


fetch('config.json')
  .then(response => response.json())
  .then(config => {
    // Set names from the configuration
    fpName.innerText = config.fpName;
    spName.innerText = config.spName;
    
    // Update Instagram profile link and name.
    const instagramProfileLink = document.getElementById('instagramProfileLink');
    const instagramProfileNameElement = document.getElementById('instagramProfileName');
    if(instagramProfileLink && instagramProfileNameElement){
      instagramProfileLink.href = `https://instagram.com/${config.instagramUsername}`;
      instagramProfileNameElement.textContent = config.instagramProfileName;
    }
    
    const quotesNr = promiseDayQuotes.length;
    for (let i = 0; i < quotesNr; i++) {
      const link = document.createElement('a');
      link.setAttribute('href', 'card.html?source=promise');
      const para = document.createElement("p");
      para.classList.add("quote");
      para.innerText = promiseDayQuotes[i];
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