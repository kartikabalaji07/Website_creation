// ===== EXPERIENCE SCRIPTS =====

const playBtn = document.getElementById("playBtn");
const music = document.getElementById("bgMusic");
const visualizer = document.getElementById("visualizer");

let isPlaying = false;

playBtn.addEventListener("click", () => {

    if(!isPlaying){

        music.play();

        visualizer.classList.add("active");

        playBtn.innerHTML = "⏸ Pause Soundtrack";

        isPlaying = true;

    }else{

        music.pause();

        visualizer.classList.remove("active");

        playBtn.innerHTML = "▶ Start Soundtrack";

        isPlaying = false;

    }

});