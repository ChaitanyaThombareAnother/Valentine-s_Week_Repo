const quotesDiv = document.querySelector(".quotes");
const fpName = document.querySelector("#fpname");
const spName = document.querySelector("#spname");

const roseDay = [
  `You are the rose of my dreams,
  The smile of my heart,
  The reason of my happiness.
  Happy Rose Day, my love!`,

  `Roses speak the language of love,
  What words sometimes fail to say.
  Take this rose as a symbol of my heart.
  Happy Rose Day!`,

  `This Rose Day, I pray that your life
  Is filled with love, happiness, and joy,
  And every thorn turns into a beautiful petal.
  Happy Rose Day, sweetheart!`,

  `When I see red roses and then see you,
  I realize beauty has a definition.
  Happy Rose Day, my love!`,

  `People are lucky to find true love,
  And I’m the luckiest to have you.
  Happy Rose Day, darling!`,

  `Roses are timeless,
  Just like my love for you.
  Happy Rose Day, sweetheart!`,

  `You entered my life like a rose,
  Spreading fragrance, love, and happiness.
  Happy Rose Day, my love!`,

  `फूल खिलते रहें आपकी ज़िंदगी की राहों में,
  खुशियाँ बसी रहें आपकी साँसों में।
  गुलाब की तरह महकता रहे आपका हर पल,
  हैप्पी रोज़ डे, मेरी जान!`
];


// Fetch configuration from config.json to set names.
fetch('config.json')
  .then(response => response.json())
  .then(config => {
    fpName.innerText = config.fpName;
    spName.innerText = config.spName;

    // Update Instagram profile link and name.
    const instagramProfileLink = document.getElementById('instagramProfileLink');
    const instagramProfileNameElement = document.getElementById('instagramProfileName');
    instagramProfileLink.href = `https://instagram.com/${config.instagramUsername}`;
    instagramProfileNameElement.textContent = config.instagramProfileName;
    
  })
  .catch(error => console.error('Error loading config:', error));

const quotesNr = roseDay.length;

for (let i = 0; i < quotesNr; i++) {
  const link = document.createElement('a');
  link.setAttribute('href', 'card.html');
  const para = document.createElement("p");
  para.classList.add("quote");
  para.innerText = roseDay[i];
  link.appendChild(para);
  quotesDiv.appendChild(link);
}

// Add click listener to save the chosen quote to localStorage.
const quoteDivs = document.querySelectorAll(".quote");
quoteDivs.forEach(quote => {
  quote.addEventListener('click', function (e) {
    const chosenQuote = e.target.innerText;
    localStorage.setItem("chosenQuote", chosenQuote);
  });
});

