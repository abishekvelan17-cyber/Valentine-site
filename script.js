function unlock() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");

    var music = document.getElementById("bgMusic");
    music.play();
}