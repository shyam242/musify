console.log("hello world");
let currentSong = new Audio();
let cardcontainer = document.querySelector(".cardcontainer");


async function fetchSongs() {
    try {
        const response = await fetch("http://127.0.0.1:3000/songs/");
        const text = await response.text();
        console.log("Fetched response:", text);

        const div = document.createElement("div");
        div.innerHTML = text;

        const anchors = div.getElementsByTagName("a");
        const songs = [];

        for (let anchor of anchors) {
            if (anchor.href.endsWith(".mp3")) {
                songs.push(anchor.href.split("/songs/")[1]);
            }
        }

        return songs;
    } catch (error) {
        console.error("Error fetching songs:", error);
        return [];
    }
}
//chat gpt used to create this function//
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
const playmusic = (track) => {
    // var audio=new Audio("/songs/"+track);
    currentSong.src = "/songs/" + track;
    currentSong.play();
    play.src = "pause.svg"
    document.querySelector(".songinfo").innerHTML = track
    document.querySelector(".songtime ").innerHTML = "00:00/00:00"
}
async function main() {
    const songs = await fetchSongs();
    console.log("Songs list:", songs);
    //for writing the songs in library//
    let songUL = document.querySelector(".songlists").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li>  <img class="invert size" src="music-solid-24.png" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")}</div>
                                </div>
                                <img class="music" src="play-circle-regular-24.png" alt="">
                                </li>`;
        previous.addEventListener("click", () => {
            currentSong.pause()
            console.log("Previous clicked")
            let music = song.replaceAll("%20", " ")
            let index = music.indexOf(currentSong.src.split("/").slice(-1)[0])
            if ((index - 1) >= 0) {
                playmusic(music[index - 1])
            }
        })
    }
    //chat gpt corrected code //
    // var audio=new Audio(songs[0]);
    //     // audio.play();

    //     audio.addEventListener("loadeddata", () => {
    //         let duration=audio.duration;
    //         console.log(duration);



    // addeventlistener to the songs in the library//
    Array.from(document.querySelector(".songlists").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "pause.svg"
        }
        else {
            currentSong.pause()
            play.src = "play.svg"
        }
    })
    // adding event listener to the current time//
    currentSong.addEventListener("timeupdate", () => {
        console.log(currentSong.currentTime, currentSong.duration)
        document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)}/${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    })
    //adding seekbar a event listener//
    document.querySelector(".seekbar").addEventListener("click", e => {
        //formula for moving in seekbar and to find its exact location//
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    })
    // adding event listener to the hamburger//
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%"
    })
    //adding event listener to the cards//
    document.getElementById("1").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[1])
    })
    document.getElementById("two").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[4])
    })
    document.getElementById("three").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[6])
    })
    document.getElementById("four").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[7])
    })
    document.getElementById("five").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[8])
    })
    document.getElementById("six").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[3])
    })
    document.getElementById("seven").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[2])
    })
    document.getElementById("eight").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[0])
    })
    document.getElementById("nine").addEventListener("click" , ()=>{
        //this line of code is used to remove %20 etc symbol from the array //
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        playmusic(shyam[5])
    })
    //adding event listener to previous button//
    previous.addEventListener("click", () => {
        currentSong.pause
        console.log("paused song")
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        if ((index - 1) >= 0) {
            playmusic(shyam[index - 1])
        }
    })
    //adding a event listener to the next//
    next.addEventListener("click", () => {
        currentSong.pause()
        console.log("Next clicked")
        const shyam = songs.map(song => song.replace(/%20/g, " "));
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index + 1) < songs.length) {
            playmusic(shyam[index + 1])
        }
    })
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        console.log("Setting volume to", e.target.value, "/ 100")
        currentSong.volume = parseInt(e.target.value) / 100
        if (currentSong.volume > 0) {
            document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg")
        }
    })
    //adding an event listener to the arrow//
    document.addEventListener("DOMContentLoaded", function () {
        const leftPanel = document.querySelector(".left"); // Sidebar
        const larrow = document.querySelector(".larrow"); // `<` button
        const rarrow = document.querySelector(".rarrow"); // `>` button
    
        larrow.addEventListener("click", function () {
            leftPanel.style.width = "0"; // Collapse sidebar
            leftPanel.style.overflow = "hidden"; // Hide overflow content
        });
    
        rarrow.addEventListener("click", function () {
            leftPanel.style.width = "250px"; // Expand back to original width
        });
    });
    

}

main();
