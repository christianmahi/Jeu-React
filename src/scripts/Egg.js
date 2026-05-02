import Mobile from './Mobile.js';
import blueEggImgSrc from './assets/images/blue-egg.png';
import greenEggImgSrc from './assets/images/green-egg.png';
import yellowEggImgSrc from './assets/images/yellow-egg.png';

const eggImages = [blueEggImgSrc, greenEggImgSrc, yellowEggImgSrc];

export default class Egg extends Mobile {
  constructor(x, y = 0) {
    const imageSrc = eggImages[Math.floor(Math.random() * eggImages.length)];
    super(x, y, imageSrc, 0, 2);
  }
}