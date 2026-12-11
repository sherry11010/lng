// speaker.js
const FeaturedSpeaker = [
    {src: "../speakers/1.png", alt: ""},
    {src: "../speakers/2.png", alt: ""},
    {src: "../speakers/3.png", alt: ""},
    {src: "../speakers/4.png", alt: ""},
    {src: "../speakers/5.png", alt: ""},
    {src: "../speakers/6.png", alt: ""},
    {src: "../speakers/7.png", alt: ""},
    {src: "../speakers/8.png", alt: ""},
    {src: "../speakers/9.png", alt: ""},
    {src: "../speakers/10.png", alt: ""},
    {src: "../speakers/11.png", alt: ""},
    {src: "../speakers/12.png", alt: ""}
];

const speakerTrack = document.getElementById("speakerCards");

speakerTrack.innerHTML = FeaturedSpeaker.map(s => `
  <div class="speaker_photo">
    <img src="${s.src}" alt="${s.alt}" loading="lazy">
  </div>
`).join("");

speakerTrack.querySelectorAll(".featured_speaker_card").forEach(card => {
    speakerTrack.appendChild(card.cloneNode(true));
});
