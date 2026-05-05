//erklærer globale variabler
let Player = {
    MaxHealth: 100,
    Health: 100,
    Speed: 5,
    x: 360,
    y: 360,
    money: 0
} 
let Enemies = []; 
let Bullets = []; 
let Powerups = []; 
let lastShootTime = 0; 
let DeadEnemies = 0; 
let Wave = 1; 
let Shopbutton; 
let continueButton; 
let eating; 
let bgm; 
let paused;
let damage = 10 + Wave;
function preload() {
    BetterArena = loadImage('assets/BETTERarena.png'); 
    PlayerImg = loadImage('assets/rasild.png'); 
    EnemyImg = loadImage('assets/bacon.png'); 
    PasImg = loadImage('assets/pas.png'); 
    BulletImg = loadImage('assets/kebabbig.png'); 
    eating = loadSound('assets/eating.mp3'); 
    bgm = loadSound('assets/bgm.mp3');
    Mette = loadImage('assets/mettef.png')
}
//Sætter spawning rate for fjender og powerups, og henter værdier fra shoppen hvis tilgængelige. Sætter lyden og klargører shopbutton til senere
function setup(){
    createCanvas(720, 720);
    setInterval(spawnEnemy, 3000);
    setInterval(spawnPowerup, 12000);
    Shopbutton = createButton('Shop');
    Shopbutton.mousePressed(loadshop);
    Shopbutton.hide();
    bgm.setVolume(0.7)
    paused = false;
    Player.money = int(getItem('PlayerMoney') || 0);
    Player.Health = int(getItem('PlayerHealth') || Player.MaxHealth);	
    Player.MaxHealth = int(getItem('PlayerMaxHealth') || 100);
    Player.Speed = int(getItem('PlayerSpeed') || 5);
	Wave = int(getItem('Wave') || 1);
//healer spiller
if (Player.Health < Player.MaxHealth) {
    Player.Health = Player.MaxHealth;
}
}
function draw(){
    //tegner baggrund og spiller
    image(BetterArena, 0, 0, width, height);
    image(PlayerImg, Player.x, Player.y, 75, 75);
    //kører move og shoot hver frame
    move();
    shoot();
    //Kun en instance musik ad gangen
    if (!bgm.isPlaying()) {
        bgm.loop();
    }
    //hvis paused er sand, ignorer draw.
    if (paused) {
        NextWave();
        return;
    }
    // Bullets, Enemies og Powerups køres i for-løkke
    for (let i = Bullets.length - 1; i >= 0; i--) {
        image(BulletImg,Bullets[i].x, Bullets[i].y, 50, 50);
        moveBullet(Bullets[i], i);

        for (let j = Enemies.length - 1; j >= 0; j--) {
            let enemy = Enemies[j];
            let distance = dist(Bullets[i]?.x, Bullets[i]?.y, enemy.x, enemy.y);
            if (distance < 40) {
                enemy.Health -= 5;
                Bullets.splice(i, 1);
                i--;
                if (enemy.Health <= 0) {
                    Enemies.splice(j, 1);
                    Player.money++;
                    DeadEnemies++;
                }
                break;
            }
        }
    }
    for (let i = Powerups.length - 1; i >= 0; i--) {
        let powerup = Powerups[i];
        let distance = dist(Player.x, Player.y, powerup.x, powerup.y);
        image(PasImg, Powerups[i].x, Powerups[i].y, 30, 30);
        if (distance < 40) {
            powerup.active = true;
            Powerups.splice(i, 1);
            Player.Health = Player.MaxHealth;
        }
    }
    for (let i = Enemies.length - 1; i >= 0; i--) {
        let enemy = Enemies[i];
        image(EnemyImg, enemy.x, enemy.y, 50, 50);
        moveEnemy(enemy);
    }
    //Healthbaren tegnes som en rektangel, og map benyttes, så baren tilpasser sig værdierne. Derfor bliver baren ikke længere hvis den opgraderes
    let Healthwidth = map(Player.Health, 0, Player.MaxHealth, 0, 150);
    rect(10, 10, Healthwidth, 20);
    // Når nok Enemies er nede, nulstil DeadEnemies, Enemies, Powerups og Bullets.
    if (DeadEnemies >= 5 + Wave) {
        Wave++;
        paused = true;
        DeadEnemies = 0;
        Enemies = [];
        Powerups = [];
        Bullets = [];
    }

    if (Player.Health <= 0) {
        Gameover();
        return;
    }
    textSize(20)
	fill('White')
	text("Wave: " + Wave, 640, 30);
}
//vælg tilfældig position og push til arrayet.
function spawnPowerup() {
    let newPowerup = {
        x: random(0,720-30),
        y: random(0,720-30),
        active: false
    };
    Powerups.push(newPowerup);
}
//Skyde-funktionalitet hvis space trykkes og der er gået 500 ms siden sidste skud, nyt skud.
function shoot() {
    let currentTime = millis();
    if (keyIsPressed && keyCode === 32 && currentTime - lastShootTime > 500) {
        let dx = mouseX - (Player.x + 25);
        let dy = mouseY - (Player.y + 25);
        let distance = sqrt(dx * dx + dy * dy);
        let direction = { x: dx / distance, y: dy / distance };
        let newBullet = {
            x: Player.x + 25,
            y: Player.y + 25,
            Speed: 15,
            dir: direction
        };
        Bullets.push(newBullet);
        lastShootTime = currentTime;
    }
}
//Bevæg skuddet med dens hastighed.
function moveBullet(bullet, index) {
    bullet.x += bullet.dir.x * bullet.Speed;
    bullet.y += bullet.dir.y * bullet.Speed;
//hvis den når udenfor canvas
    if (
        bullet.x < 0 || bullet.x > width ||
        bullet.y < 0 || bullet.y > height
    ) {
        //fjern den
        Bullets.splice(index, 1);
    }
}
function spawnEnemy() {
    let positions = [
        { x: 20, y: 330 },
        { x: 20, y: 380 },
        { x: 20, y: 430 },
        { x: 340, y: 20 },
        { x: 380, y: 20 },
        { x: 425, y: 20 },
        { x: 340, y: 700 },
        { x: 380, y: 700 },
        { x: 425, y: 700 },
        { x: 700, y: 330 },
        { x: 700, y: 380 },
        { x: 700, y: 430 }
    ];
    //vælg en tilfældig postion
    let randomPosition = random(positions);
    let newEnemy = {
        x: randomPosition.x,
        y: randomPosition.y,
        Speed: 2,
        Health: 10,
        lastDamageTime: 0
    };
    //push til Enemies arrayet.
    Enemies.push(newEnemy);
}
//flyt fjenden hvis der er distance til spilleren
function moveEnemy(enemy) {
    let dx = Player.x - enemy.x+15;
    let dy = Player.y - enemy.y+15;
    let distance = sqrt(dx * dx + dy * dy + 1);

    if (distance > 0) {
        enemy.x += (dx / distance) * enemy.Speed;
        enemy.y += (dy / distance) * enemy.Speed;
    }
    //hvis den er tæt nok på, lad spilleren tage skade
    if (distance < 5) {
        let currentTime = millis();
        if (currentTime - enemy.lastDamageTime > 1000) {
            Player.Health -= damage;
            enemy.lastDamageTime = currentTime;
        }
        if (!eating.isPlaying()) {
            eating.play();
        }
    }
}
//bruger WASD til bevægelse, medmindre paused er sandt.
function move() {
    if (paused) return;
    if (keyIsDown(65)) {
        Player.x -= Player.Speed}
    if (keyIsDown(68)) {
        Player.x += Player.Speed}
    if (keyIsDown(87)) {
        Player.y -= Player.Speed}
    if (keyIsDown(83)) {
        Player.y += Player.Speed}
    Player.x = constrain(Player.x, 35, width - 75);
    Player.y = constrain(Player.y, 35, height - 75);
}
//set items til brug i shoppen
function loadshop(){
    localStorage.setItem('PlayerMoney', Player.money);
    localStorage.setItem('PlayerHealth', Player.Health);
    localStorage.setItem('PlayerMaxHealth', Player.MaxHealth);
    localStorage.setItem('PlayerSpeed', Player.Speed);
    localStorage.setItem('Wave', Wave);
    window.location.href = "shop.html";    
} 
//tegn Game over materiale og stop draw.
function Gameover(){
    background(255)
    Player.money = 0;
    localStorage.setItem('PlayerMoney', Player.money);
    Player.MaxHealth = 100;
    localStorage.setItem('PlayerMaxHealth', Player.MaxHealth);
    Player.Health = 100;
    localStorage.setItem('PlayerHealth', Player.Health);
    Wave = 1;
    localStorage.setItem('Wave', Wave);
    Player.Speed = 5;
    localStorage.setItem('PlayerSpeed', Player.Speed);
    image(Mette,0,0)
    textAlign(CENTER);
    textSize(32);
    fill(0);
    text('Game Over! Too much Haram.', width / 2, 200);
    noLoop()
}
//Tegn NextWave materiale
function NextWave() {
    background(0, 150);
    textAlign(CENTER);
    textSize(32);
    fill(255);
    text(`Wave ${Wave-1} Gennemført!`, width / 2, height / 2 - 50);
    if(!continueButton){
        continueButton = createButton('Continue');
        continueButton.position(width / 2 - 100, height / 2);
        continueButton.mousePressed(continueGame);
    }
    Shopbutton.show();
    Shopbutton.position(width / 2 + 20, height / 2); 
}
//sæt paused til false og fjern knapperne fra NextWave.
function continueGame() {
    paused = false;
    if (continueButton) {
        continueButton.remove();
        continueButton = 0;
    }
    Shopbutton.hide();
}
//Da automatisk lyd fra et browser vindue bliver blokeret, kaldes userStartAudio() fra p5.sound når brugeren trykker på en hvilken som helst tast.
function keyPressed(){
    userStartAudio()
}