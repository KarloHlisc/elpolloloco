class MovableObject {
  x = 120;
  y = 270;
  img;
  height = 150;
  width = 100;
  imageCache ={};
  currentImage = 0;
  speed = 0.15;
  otherDirektion = false;

  loadImage(path) {
    this.img = new Image();
    this.img.src = path;
  }
  /**
   *
   * @param {Array} arr - ['img/image1.png','img/image1.png','img/image1.png',...]
   */
  loadImages(arr) {
    arr.forEach((path) => {
      let img = new Image();
      img.src = path;
     this.imageCache[path] = img;
    });
  }

  playAnimation(images){
     let interval = this.currentImage % this.IMAGES_WALKING.length;
        let path = images[interval];
        this.img = this.imageCache[path];
        this.currentImage++;
  }

  moveRight() {
    console.log("move right");
  }

 moveLeft(){
    setInterval( () => {
        this.x -= this.speed;
    },1000/60);
  }
}
