import Basket from './Basket.js';
import Egg from './Egg.js';
import Rocket from './Rocket.js';
export default class Game {

   #canvas;
   #context;
   #player;
   #eggs;
   #rockets;
   #score;
   #raf;
   #eggTimer;
   #rocketTimer;
   #lives;
   
    constructor(canvas) {
      this.#canvas = canvas;
      this.#context = canvas.getContext('2d');
      this.#player = new Basket(
        canvas.width / 2,
        canvas.height / 2
      );
      this.#rockets = [];
      this.#score =0;
      document.getElementById('score').textContent = this.#score;
      this.#eggs = [];
      this.#raf = null;
      this.#eggTimer = null;
      this.animate = this.animate.bind(this);
      this.keyDownActionHandler = this.keyDownActionHandler.bind(this);
      this.keyUpActionHandler = this.keyUpActionHandler.bind(this);
      this.#rocketTimer = null;
      this.#lives = 3;
      document.getElementById('score').textContent = this.#score;
      this.updateLivesDisplay();
      

    }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
   get context(){
      return this.#context;
   }
   get player(){
      return this.#player;
   }
   get rockets(){
      return this.#rockets;
   }
   get eggs(){
      return this.#eggs
   }
   get score(){
      return this.#score
   }
   get raf(){
      return this.#raf
   }
   set eggs(value) {
      this.#eggs = value;
   }
   

  set rockets(value) {
    this.#rockets = value;
  }
   alea(n) {
    return Math.floor(Math.random() * n);
   }
   addEgg() {
    const x = this.alea(this.canvas.width - 48);
    this.eggs = [...this.eggs, new Egg(x, 0)];
  }

  animate() {
  this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  this.player.move(this.canvas);
  this.eggs.forEach(egg => egg.move());
  this.eggs = this.eggs.filter(egg => egg.y <= this.canvas.height);
  this.rockets.forEach(rocket => rocket.move());
  this.rockets = this.rockets.filter(
    rocket => rocket.x + rocket.width >= 0 && rocket.x <= this.canvas.width
  );
  const caughtEggs = this.eggs.filter(egg => egg.collisionWith(this.player));
  if (caughtEggs.length > 0) {
    this.#score += caughtEggs.length * 100;
    this.updateScoreDisplay();
  }
  this.eggs = this.eggs.filter(egg => !egg.collisionWith(this.player));
  this.rockets.forEach(rocket => {
    this.eggs = this.eggs.filter(egg => !egg.collisionWith(rocket));
  });
  const touchingRockets = this.rockets.filter(rocket => rocket.collisionWith(this.player));
  if (touchingRockets.length > 0) {
    this.#score -= touchingRockets.length * 500;
    if (this.#score < 0) {
      this.#score = 0;
    }
    this.updateScoreDisplay();

    this.#lives -= touchingRockets.length;
    if (this.#lives < 0) {
      this.#lives = 0;
    }
    this.updateLivesDisplay();

    this.rockets = this.rockets.filter(rocket => !rocket.collisionWith(this.player));
  }
  if (this.#lives <= 0) {
  this.stop();
  this.eggs = [];
  this.rockets = [];
  this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  setTimeout(() => {
    alert("Perdu !");
  }, 0);

  return;
}
  this.player.draw(this.context);
  this.eggs.forEach(egg => egg.draw(this.context));
  this.rockets.forEach(rocket => rocket.draw(this.context));
  this.#raf = window.requestAnimationFrame(this.animate);
}
   keyDownActionHandler(event) {
    switch (event.key) {
      case 'ArrowLeft':
      case 'Left':
        this.player.moveLeft();
        break;
      case 'ArrowRight':
      case 'Right':
        this.player.moveRight();
        break;
      case 'ArrowUp':
      case 'Up':
        this.player.moveUp();
        break;
      case 'ArrowDown':
      case 'Down':
        this.player.moveDown();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  keyUpActionHandler(event) {
    switch (event.key) {
      case 'ArrowLeft':
      case 'Left':
      case 'ArrowRight':
      case 'Right':
        this.player.stopMovingHorizontally();
        break;
      case 'ArrowUp':
      case 'Up':
      case 'ArrowDown':
      case 'Down':
        this.player.stopMovingVertically();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  startEggs() {
    if (this.#eggTimer === null) {
      this.#eggTimer = window.setInterval(() => {
        if (Math.random() < 0.75) {
          this.addEgg();
        }
      }, 1000);
    }
  }

  stopEggs() {
    if (this.#eggTimer !== null) {
      clearInterval(this.#eggTimer);
      this.#eggTimer = null;
    }
  }
  start() {
  if (this.#raf === null) {
    this.startEggs();
    this.startRockets();
    this.#raf = window.requestAnimationFrame(this.animate);
  }
}

  stop() {
    if (this.#raf !== null) {
      window.cancelAnimationFrame(this.#raf);
      this.#raf = null;
    }

    this.stopEggs();
    this.stopEggs();
    this.stopRockets();
    

    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  startAndStop() {
    if (this.#raf === null) {
      this.start();
    } else {
      this.stop();
    }
  }

  updateScoreDisplay() {
  document.getElementById('score').textContent = this.#score;
  }

  updateLivesDisplay() {
  for (let i = 1; i <= 3; i++) {
    const life = document.getElementById(`life-${i}`);
    if (life) {
      life.style.visibility = i <= this.#lives ? 'visible' : 'hidden';
    }
  }
  }
  addRocket() {
  const y = this.alea(this.canvas.height - 48);

  let rocket;

  if (Math.random() < 0.5) {
    rocket = new Rocket(0, y);
    rocket.deltaX = 4;
  } else {
    rocket = new Rocket(this.canvas.width, y);
    rocket.deltaX = -4;
  }

  this.rockets = [...this.rockets, rocket];
}

  startRockets() {
    if (this.#rocketTimer === null) {
      this.#rocketTimer = window.setInterval(() => {
        if (Math.random() < 0.5) {
          this.addRocket();
        }
      }, 1000);
    }
  }

  stopRockets() {
    if (this.#rocketTimer !== null) {
      clearInterval(this.#rocketTimer);
      this.#rocketTimer = null;
    }}


}




