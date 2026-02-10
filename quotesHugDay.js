// First, fetch the configuration data.
fetch('config.json')
  .then(response => response.json())
  .then(config => {
    // Use the configuration values
    const fpNameEl = document.querySelector("#fpname");
    const spNameEl = document.querySelector("#spname");

    // Update Instagram profile link and name.
    const instagramProfileLink = document.getElementById('instagramProfileLink');
    const instagramProfileNameElement = document.getElementById('instagramProfileName');
    if(instagramProfileLink && instagramProfileNameElement){
      instagramProfileLink.href = `https://instagram.com/${config.instagramUsername}`;
      instagramProfileNameElement.textContent = config.instagramProfileName;
    } 
    
    fpNameEl.innerText = config.fpName;
    spNameEl.innerText = config.spName;

    // Then generate the quotes for Hug Day
    const quotesDiv = document.querySelector(".quotes");

const hugDayQuotes = [
  `Your hug is my safest place,
  Where my heart finds peace.
  Happy Hug Day, my love!`,

  `I still remember our first hug in MATKAZARI,
  That moment is forever wrapped around my heart.
  Happy Hug Day, sweetheart!`,

  `A hug from you is all I need,
  To feel loved, calm, and complete.
  Happy Hug Day, darling!`,

  `Your hugs feel like home,
  Where my worries disappear.
  Happy Hug Day, my love!`,

  `That first hug in MATKAZARI still lives with me,
  A silent promise of us, forever.
  Happy Hug Day, sweetheart!`,

  `In your arms, the world feels right,
  Every fear fades away.
  Happy Hug Day, darling!`,

  `Your hug is my favorite memory,
  And my favorite feeling.
  Happy Hug Day, my love!`,

  `No matter where life takes us,
  I’ll always crave your hug.
  Happy Hug Day, sweetheart!`
];
  
    const quotesNr = hugDayQuotes.length;

    for (let i = 0; i < quotesNr; i++) {
      const link = document.createElement('a');
      link.setAttribute('href', 'card.html?source=hug');
      const para = document.createElement("p");
      para.classList.add("quote");
      para.innerText = hugDayQuotes[i];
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
  .catch(error => {
    console.error('Error loading config:', error);
  });