let heroSec = document.querySelector(".hero-section");
let verseSec = document.querySelector(".chapter");

// 👉 Go to Chapters Screen
let goToChapters = () => {
    heroSec.style.display = "none";
    verseSec.style.display = "block";
    getChapters();
};

let goBackToChapters = () => {
    getChapters(); // reload chapter list
};

// 👉 Get ALL Chapters
let getChapters = async () => {

    let res = await fetch("https://vedicscriptures.github.io/chapters/");
    let data = await res.json();

    console.log(data);

    let container = document.getElementById("chapterContainer");

    let str = "";

    for (let ch of data) {
        str += `
            <div class="col-md-3 mb-4">
                <div class="chapter-card" onclick="showChapter(${ch.chapter_number})">
                    <div class="chapter-title">
                        Ch. ${ch.chapter_number}
                    </div>
                </div>
            </div>
        `;
    }

    container.innerHTML = str;
};


// 👉 Show Selected Chapter (ALL verses)
let showChapter = async (ch) => {

    let container = document.getElementById("chapterContainer");

    container.innerHTML = `<h3>Loading Chapter ${ch}...</h3>`;

    let str = "";

    for (let i = 1; i <= 50; i++) {
        try {
            let res = await fetch(`https://vedicscriptures.github.io/slok/${ch}/${i}`);
            let data = await res.json();

            if (!data || !data.slok) break;

            str += `
                <div class="col-12 mb-4">
                    <div class="chapter-card p-3">
                        <h5>Chapter ${ch} - Verse ${i}</h5>
                        <p><b>Sanskrit:</b> ${data.slok}</p>
                        <p><b>Meaning:</b> ${data.transliteration}</p>
                        <p><b>Translation:</b> ${data.tej?.ht || "No translation"}</p>
                    </div>
                </div>
            `;
        } catch (err) {
            break;
        }
    }

    // 👉 ADD BACK BUTTON AT BOTTOM
    str += `
        <div class="col-12 text-center mt-4">
            <button class="chapter-btn" onclick="goBackToChapters()">
                ⬅ Back to Chapters
            </button>
        </div>
    `;

    container.innerHTML = str;
};