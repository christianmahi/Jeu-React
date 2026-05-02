import Mobile from "./Mobile";
import basketImgSrc from './assets/images/basket.png';

export default class Basket extends Mobile {
    constructor(x, y) {
        super(x, y, basketImgSrc);
        this.moving = '';
    }

    moveLeft() {
        this.deltaX = -10;
        this.deltaY = 0;
        this.moving = 'left';
    }

    moveRight() {
        this.deltaX = 10;
        this.deltaY = 0;
        this.moving = 'right';
    }

    moveUp() {
        this.deltaX = 0;
        this.deltaY = -10;
        this.moving = 'up';
    }

    moveDown() {
        this.deltaX = 0;
        this.deltaY = 10;
        this.moving = 'down';
    }

    stopMovingHorizontally() {
        this.deltaX = 0;
        if (this.deltaY === 0) {
            this.moving = '';
        }
    }

    stopMovingVertically() {
        this.deltaY = 0;
        if (this.deltaX === 0) {
            this.moving = '';
        }
    }

    move(box) {
        this.x = Math.max(0, Math.min(box.width - this.width, this.x + this.deltaX));
        this.y = Math.max(0, Math.min(box.height - this.height, this.y + this.deltaY));
    }
}