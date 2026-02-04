<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex"> <!-- Prevents search engines from indexing for privacy -->
    <title>My Confession Letter</title>
    <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet"> <!-- Better cursive font -->
    <link rel="stylesheet" href="confession.css"> <!-- Link to external CSS -->
</head>
<body>
    <!-- Background music: Plays on button click; replace src with your hosted MP3 URL -->
    <!-- Background music: Updated with your Dropbox link -->
    <audio id="bg-music" loop>
        <source src="https://www.dropbox.com/scl/fi/u0ksc96m0g2snj0a42s46/cross-the-line.mp3?rlkey=wkv3z4um5m42w7aumrhfg6jgq&st=qymr1etu&dl=1" type="audio/mpeg">
        Your browser does not support the audio element.
    </audio>

    <div class="letter">
        <h1>Mwehehe</h1>
        <p>Hi… this might be a little unexpected.,</p>
        <p>After our last conversation, napaisip talaga ako about a lot of things.
There are some words I’ve been keeping for a long time, and this is probably the only way I found the courage to finally say them.
If you’re ready, you can read what I truly feel below.
Kahit medyo cringe gumawa ng ganito, after mo to basahin I swear okay na ako and I'll stop my feelings na kasi nasabi ko naman lahat.</p>
        <br>
        <button id="toggle-btn" onclick="toggleMessage()">Something I Need to Say</button>
        <br>
        <!-- Song title above the controls -->
        <p id="song-title">Cross the Line by Ai.D</p>
        
        <!-- Audio controls below the song title -->
        <div class="audio-controls" id="audio-controls" style="display: none;">
            <button id="play-pause-btn" onclick="togglePlayPause()">▶️ Play</button>
            <label for="volume">Volume:</label>
            <input type="range" id="volume" min="0" max="1" step="0.1" value="0.5" onchange="setVolume()">
        </div>
        
        <div id="hidden-message" style="display: none;">
            <br>
            <p>I don’t even know if you’ll actually get to read this, but if you are, congrats saken eme HAHAAH. Anways, after our last conversation, napaisip talaga ako about a lot of things. About us, about what I feel, and about the things I never had the courage to say before.</p>
            <br>
            <p>To be honest, I really like you. Matagal na actually, pero I kept it to myself kasi I didn’t want to make things complicated or awkward between us. Nung nalaman ko na may someone ka na before, I told myself na kailangan ko nang i-stop yung feelings ko. I tried to ignore it and act normal like nothing changed, pero apparently hindi pala ganun kadali. Kahit anong gawin ko, nandun pa rin siya.</p>
            <br>
            <p>There were so many times na gusto ko sabihin sayo yung totoo, especially nung nag-usap tayo before, pero I didn’t know how to start or if tama bang sabihin. Natakot din ako kasi ayokong masira yung connection na meron tayo.</p>
            <br>
            <p>Right now, okay naman ako. I’ve accepted that things are not always meant to go the way we want. Honestly, part of me thinks maybe I should start creating a little distance too, especially since you already have someone important in your life. Not because I’m angry or hurt, but because I want to respect you, your situation, and also give myself space to understand my feelings better.</p>
            <br>
            <p>I didn’t make this just to expect anything from you. Wala naman akong hinihinging kapalit or specific na sagot. I just wanted to be honest for once kasi you matter to me, and you deserve honesty. Whatever you feel after reading this is completely okay, and I respect that.</p>
            <br>
            <p>And still, thank you. Thank you for the conversations, the memories, and the small moments that probably meant more to me than you realize. You became someone special in my life in ways you might not even notice, and I will always be grateful for that.</p>
            <br>
            <p>No matter what happens after this, I genuinely wish you happiness and peace. I hope you continue being the person who made me smile more than you probably know.</p>
            <br>
            <p>So yeah… thank you, truly.</p>
            <br>
            <p class="signature">Acyy:></p>
        </div>
    </div>

    <script src="confession.js"></script> <!-- Link to external JS -->
</body>
</html>
