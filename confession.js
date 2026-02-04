let audio = document.getElementById('bg-music');
let isPlaying = false;
let playPauseBtn = document.getElementById('play-pause-btn');
let toggleBtn = document.getElementById('toggle-btn');
let songTitle = document.getElementById('song-title');
let isOpen = false;

function toggleMessage() {
    const message = document.getElementById('hidden-message');
    const controls = document.getElementById('audio-controls');
    
    if (isOpen) {
        // Close: Hide message, controls, and song title, pause music
        message.style.display = 'none';
        controls.style.display = 'none';
        songTitle.style.display = 'none';
        audio.pause();
        isPlaying = false;
        updateButton();
        toggleBtn.innerHTML = 'Something I Need to Say';
        isOpen = false;
    } else {
        // Open: Show message, controls, and song title, play music
        message.style.display = 'block';
        controls.style.display = 'flex';
        songTitle.style.display = 'block';
        audio.play().catch(error => {
            console.log('Autoplay blocked; user interaction needed:', error);
        });
        isPlaying = true;
        updateButton();
        toggleBtn.innerHTML = 'Close My Heart';
        isOpen = true;
    }
}

function togglePlayPause() {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
    updateButton();
}

function updateButton() {
    if (isPlaying) {
        playPauseBtn.innerHTML = '⏸';
    } else {
        playPauseBtn.innerHTML = '▶';
    }
}

function setVolume() {
    audio.volume = document.getElementById('volume').value;
}