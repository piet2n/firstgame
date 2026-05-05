let video;
function setup() {
    createCanvas(800, 600);
    video = createVideo('assets/intro.mp4');
    video.volume(0);
    video.loop(); 
    video.hide(); 
    let startbutton = createButton('Start');
    startbutton.position(width / 2, height / 2);
    startbutton.mousePressed(Start);
}
function draw() {
    image(video, 0, 0, width, height);
    fill(255);
    textSize(55);
    text('Immigration: The Game', width / 6, 50);
	textSize(25)
	text('Af Piet og Andreas',300, height-25);
    textSize(15)
    text('Controls: Bevægelse med WASD, skyd med Space, kuglen bevæger sig mod musens position',0,height-5)
}
function Start() {
    window.location.href = "Game.html";
}