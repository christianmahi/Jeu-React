import Mobile from './Mobile.js';
import rocketImgSrc from './assets/images/rocket.png';

export default class Rocket extends Mobile {
  constructor(x, y) {
    super(x, y, rocketImgSrc, 2, 0);
  }
  draw(context) {
    if (this.deltaX < 0) {
      context.save();
      context.scale(-1, 1);
      context.drawImage(this.image, -this.x - this.width, this.y);
      context.restore();
    } else {
      context.drawImage(this.image, this.x, this.y);
    }
  }
}