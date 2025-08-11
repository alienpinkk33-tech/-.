
// รายการการ์ด (คุณใส่รูปเองได้)
const cards = [
    front:'image/card1' + i + '-front1.jpg',
    back:'image/card1' + i + '-back1.jpg',
    front:'image/card2' + i + '-front2.jpg',
    back:'image/card2' + i + '-back2.jpg',
    front:'image/card3' + i + '-front3.jpg',
    back:'image/card3' + i + '-back3.jpg',
    front:'image/card4' + i + '-front4.jpg',
    back:'image/card4' + i + '-back4.jpg',
    front:'images/card5' + i + '-front5.jpg',
    back:'images/card5' + i + '-back5.jpg',
    front:'images/card6' + i + '-front6.jpg',
    back:'images/card6' + i + '-back6.jpg',
    front:'images/card7' + i + '-front7.jpg',
    back:'images/card7' + i + '-back7.jpg',
    front:'images/card8' + i + '-front8.jpg',
    back:'images/card8' + i + '-back8.jpg',
    front:'images/card9' + i + '-front9.jpg',
    back:'images/card9' + i + '-back9.jpg',
    front:'images/card10' + i + '-front10.jpg',
    back:'images/card10' + i + '-back10.jpg',
    front:'images/card11' + i + '-front11.jpg',
    back:'images/card11' + i + '-back11.jpg',
    front:'images/card12' + i + '-front12.jpg',
    back:'images/card12' + i + '-back12.jpg',
    front:'images/card13' + i + '-front13.jpg',
    back:'images/card13' + i + '-back13.jpg',
    front:'images/card14' + i + '-front14.jpg',
    back:'images/card14' + i + '-back14.jpg',
    front:'images/card15' + i + '-front15.jpg',
    back:'images/card15' + i + '-back15.jpg',
    front:'images/card16' + i + '-front16.jpg',
    back:'images/card16' + i + '-back16.jpg',
    front:'images/card17' + i + '-front17.jpg',
    back:'images/card17' + i + '-back17.jpg',
    front:'images/card18' + i + '-front18.jpg',
    back:'images/card18' + i + '-back18.jpg',
    front:'images/card19' + i + '-front19.jpg',
    back:'images/card19' + i + '-back19.jpg',
    front:'images/card20' + i + '-front20.jpg',
    back:'images/card20' + i + '-back20.jpg',

    // เพิ่มได้เรื่อยๆ
];

const cardContainer = document.getElementById("card-container");
const shuffleBtn = document.getElementById("shuffle-btn");
const startBtn = document.getElementById("start-btn");
const coverScreen = document.getElementById("cover-screen");
const gameScreen = document.getElementById("game-screen");

// เริ่มเกม
startBtn.addEventListener("click", () => {
    coverScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    renderCards();
});

// สุ่มการ์ด
shuffleBtn.addEventListener("click", () => {
    shuffle(cards);
    renderCards();
});

// ฟังก์ชันสุ่ม
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// แสดงการ์ด
function renderCards() {
    cardContainer.innerHTML = "";
    cards.forEach(card => {
        const cardElement = document.createElement("div");
        cardElement.classList.add("card");
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-front" style="background-image: url('${card.front}')"></div>
                <div class="card-back" style="background-image: url('${card.back}')"></div>
            </div>
        `;
        cardElement.addEventListener("click", () => {
            cardElement.classList.toggle("flipped");
        });
        cardContainer.appendChild(cardElement);
    });
}