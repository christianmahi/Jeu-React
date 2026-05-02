export default class Mobile {
    #x;
    #y;
    #deltaX;
    #deltaY;
    #image;

    #createImage(imageSource) {
        const img = new Image();
        img.src = imageSource;
        return img;
    }

    constructor(x, y, imageSrc, deltaX = 0, deltaY = 0) {
        this.#x = x;
        this.#y = y;
        this.#deltaX = deltaX;
        this.#deltaY = deltaY;
        this.#image = this.#createImage(imageSrc);
    }

    get x() {
        return this.#x;
    }

    set x(value) {
        this.#x = value;
    }

    get y() {
        return this.#y;
    }

    set y(value) {
        this.#y = value;
    }

    get deltaX() {
        return this.#deltaX;
    }

    set deltaX(value) {
        this.#deltaX = value;
    }

    get deltaY() {
        return this.#deltaY;
    }

    set deltaY(value) {
        this.#deltaY = value;
    }

    get image() {
        return this.#image;
    }

    get width() {
        return this.#image.width;
    }

    get height() {
        return this.#image.height;
    }

    draw(context) {
        context.drawImage(this.image, this.x, this.y);
    }

    move() {
        this.x += this.deltaX;
        this.y += this.deltaY;
    }
    collisionWith(other) {
        const x1 = this.x;
        const y1 = this.y;
        const x2 = this.x + this.width;
        const y2 = this.y + this.height;

        const ox1 = other.x;
        const oy1 = other.y;
        const ox2 = other.x + other.width;
        const oy2 = other.y + other.height;

        const p1x = Math.max(x1, ox1);
        const p1y = Math.max(y1, oy1);
        const p2x = Math.min(x2, ox2);
        const p2y = Math.min(y2, oy2);

        return p1x < p2x && p1y < p2y;
        }
}