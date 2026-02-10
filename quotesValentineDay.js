const quotesDiv = document.querySelector(".quotes");
const fpName = document.querySelector("#fpname");
const spName = document.querySelector("#spname");

const roseDay = [
  `You’re the person I want to tell everything to —
  about my bad day, my random thoughts, and my stupid jokes.
  Loving you feels easy and real.`,

  `It’s not just the big moments with you,
  it’s the chai breaks, the late-night calls,
  and the comfortable silence that mean the most to me.`,

  `With you, love isn’t dramatic or perfect —
  it’s patient, honest, and full of small efforts.
  And I wouldn’t trade that for anything.`,

  `तुम सिर्फ मेरा प्यार नहीं हो,
  तुम वो सुकून हो जो हर दिन चाहिए होता है।
  तुम्हारे साथ ज़िंदगी सच में आसान लगती है।`,

  `I love how we can laugh in the middle of stress,
  argue and still care,
  and always find our way back to each other.`,

  `You’ve seen me at my worst moods,
  my overthinking phases,
  and still chose to stay. That means everything.`,

  `तुम मेरे साथ हो तो future डरावना नहीं लगता,
  क्योंकि मुझे पता है हम साथ में handle कर लेंगे।`,

  `It’s not about perfect dates or fancy surprises.
  It’s about choosing each other,
  again and again, every single day.`,

  `I don’t just love you for who you are,
  I love how I feel when I’m with you —
  calm, understood, and safe.`,

  `You’re the person I want beside me
  when life is messy, confusing, and beautiful.
  Not just today — always.`,

  `I don’t need a fairy-tale love story.
  I just need you — real, imperfect, and mine.
  And honestly… I want this forever.`,

  `I don’t know what the future looks like,
  but I know I want you in it.
  So tell me… will you stay with me and build this life together?`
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
    
    const quotesNr = roseDay.length;
    for (let i = 0; i < quotesNr; i++) {
      const link = document.createElement('a');
      link.setAttribute('href', 'card.html?source=valentine');
      const para = document.createElement("p");
      para.classList.add("quote");
      para.innerText = roseDay[i];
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