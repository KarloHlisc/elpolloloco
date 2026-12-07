class Character extends MovableObject {
  height = 230;
  y = 200;
  speed = 10;
  IMAGES_IDLE = [
    "img/2_character_pepe/1_idle/idle/I-1.png",
    "img/2_character_pepe/1_idle/idle/I-2.png",
    "img/2_character_pepe/1_idle/idle/I-3.png",
    "img/2_character_pepe/1_idle/idle/I-4.png",
    "img/2_character_pepe/1_idle/idle/I-5.png",
    "img/2_character_pepe/1_idle/idle/I-6.png",
    "img/2_character_pepe/1_idle/idle/I-7.png",
    "img/2_character_pepe/1_idle/idle/I-8.png",
    "img/2_character_pepe/1_idle/idle/I-9.png",
    "img/2_character_pepe/1_idle/idle/I-10.png",
  ];
  world;

  IMAGES_WALKING = [
    "img/2_character_pepe/2_walk/W-21.png",
    "img/2_character_pepe/2_walk/W-22.png",
    "img/2_character_pepe/2_walk/W-23.png",
    "img/2_character_pepe/2_walk/W-24.png",
    "img/2_character_pepe/2_walk/W-25.png",
    "img/2_character_pepe/2_walk/W-26.png",
  ];

  constructor() {
    super().loadImage("img/2_character_pepe/1_idle/idle/I-1.png");
    this.loadImages(this.IMAGES_IDLE);
    this.loadImages(this.IMAGES_WALKING);
    this.standing();
    this.animate();
  }

  standing() {
    setInterval(() => {
      let interval = this.currentImage % this.IMAGES_IDLE.length; // let interval = 11 % 10; => 1, Rest 1
      let path = this.IMAGES_IDLE[interval];
      this.img = this.imageCache[path];
      this.currentImage++;
    }, 200);
  }

  animate() {
    setInterval(() => {
      if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x ) {
        this.x += this.speed;
        this.otherDirektion = false;
      }
      if (this.world.keyboard.LEFT && this.x > 0 ) {
        this.x -= this.speed;
        this.otherDirektion = true;
      }
      this.world.camera_x = -this.x+100;
    }, 1000 / 60);

    setInterval(() => {
      if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
        //Walk animation
       this.playAnimation(this.IMAGES_WALKING);
      }
    }, 50);
  }

  jump() {}
}
