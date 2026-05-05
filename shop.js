let bought = false;
let poor = false;
function preload() {
    ShopKeeper = loadImage('assets/shopkeep.png'); 
    Shop = loadImage('assets/KebabShop.png');
}
function setup() {
    createCanvas(720, 720);
    let buttonA = createButton('Køb Ayran (hastighed +1) 15$');
    buttonA.position(350, 400);
    buttonA.mousePressed(buy2);

    let buttonB = createButton('Køb Kebabbox (max liv +10) 10$');
    buttonB.position(100, 400);
    buttonB.mousePressed(buy); 

    money = parseInt(localStorage.getItem('PlayerMoney')) || 0;
    PlayerMaxHealth = parseInt(localStorage.getItem('PlayerMaxHealth')) || 100;
    PlayerSpeed = parseInt(localStorage.getItem('PlayerSpeed')) || 5;
    Wave = parseInt(localStorage.getItem('Wave')) || 1;

    let buttonC = createButton('Tilbage til spillet');
    buttonC.position(0, 0 + 10);
    buttonC.mousePressed(resumegame);
}
function draw() {
    image(Shop,0,0,width,height);
    fill('White')
    rect(5, 25,150,60)
    textSize(50);
    image(ShopKeeper, 190, 200, 600, 600);
    fill('White')
    text("Shop", 720/2-25, 100);
    textSize(20)
    fill('DarkBlue')
    text("Dine penge: " + money, 10, 50);
    textSize(12)
    fill('Black')

    if (poor) {
        fill('White')
        textSize(25)
        text("Prøver du at scamme mig, shebab!? 😡", 275, 300);
    }
    if (bought) {
        fill('White')
        textSize(25)
        text("Here you go, Boss! 😁", 320, 300);
    }
    stroke(10)
    textSize(20)
    fill('DarkBlue')
    text("Wave: " + Wave, 10, 70);
}
function buy() {
    if (money >= 10) {
        money -= 10;
        PlayerMaxHealth += 10;
        localStorage.setItem('PlayerMaxHealth', PlayerMaxHealth);
        localStorage.setItem('PlayerMoney', money);
        bought = true;
        poor = false;
    } else {
        poor = true;
        bought = false;
    }
}
function buy2() {
    if (money >= 15) {
        money -= 15;
        PlayerSpeed++
        localStorage.setItem('PlayerSpeed', PlayerSpeed);
        localStorage.setItem('PlayerMoney', money);
        bought = true;
        poor = false;
    } else {
        poor = true;
        bought = false;
    }
}
function resumegame() {
    localStorage.setItem('PlayerMoney', money);
    localStorage.setItem('PlayerMaxHealth', PlayerMaxHealth);
    localStorage.setItem('Wave', Wave);
    localStorage.setItem('PlayerSpeed', PlayerSpeed);
    window.location.href = "Game.html";
}