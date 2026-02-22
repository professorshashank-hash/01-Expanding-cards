const matrix = document.querySelector(".matrix");

function makeId(){
    let characters = "ABC123あい25646516413うえおsghcjvblkgjkvkअआइईउ";
    return characters.charAt(
        Math.floor(Math.random() * characters.length)
    );
}

function generateText() {
    const w = 10;
    const h = 25;

    for (let i = 0; i < w; i++) {
        const column = document.createElement("p");
        let delay = 0;
        const timeout = Math.floor(Math.random() * 10) * 1000;

        for (let j = 0; j < h; j++) {
            const letter = document.createElement("span");
            letter.innerHTML = makeId();
            letter.style.animationDelay = delay + "ms";
            delay += 100;
            column.appendChild(letter);
        }

        setTimeout(() => {
            matrix.appendChild(column);
        }, timeout);
    }
}

generateText();
