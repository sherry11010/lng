// speaker.js
const FeaturedSpeaker = [
    {src: "../speakers/1.jpg", alt: ""},
    {src: "../speakers/2.jpg", alt: ""},
    {src: "../speakers/3.jpg", alt: ""},
    {src: "../speakers/4.jpg", alt: ""},
    {src: "../speakers/5.jpg", alt: ""},
    {src: "../speakers/6.jpg", alt: ""},
    {src: "../speakers/7.jpg", alt: ""},
    {src: "../speakers/8.jpg", alt: ""},
    {src: "../speakers/9.jpg", alt: ""},
    {src: "../speakers/10.jpg", alt: ""},
    {src: "../speakers/11.jpg", alt: ""},
    {src: "../speakers/12.jpg", alt: ""}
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
