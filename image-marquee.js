  class ImageMarquee {
    constructor(options) {
      this.selector = options.selector;
      this.images = options.images || [];
      this.speed = options.speed || 1;
      this.direction = options.direction || "left";
      this.gap = options.gap || 20;

      this.pauseOnHover = options.pauseOnHover || false;

      this.imageWidth = options.imageWidth || null;
      this.imageHeight = options.imageHeight || null;

      this.container = document.querySelector(this.selector);

      if (!this.container) {
        throw new Error("container ne naiden");
      }

      if (this.images.length === 0) {
        throw new Error("Massiv pust");
      }

      this.position = 0;
      this.isRunning = false;

      this.init();
    }

    init() {
      this.render();

      window.addEventListener("load", () => {
        this.trackWidth = this.track.scrollWidth / 2;
        this.start();
      });

      if (this.pauseOnHover) {
        this.addHover();
      }
    }

    render() {
      this.container.innerHTML = "";

      this.track = document.createElement("div");
      this.track.className = "marquee-track";

      for (let i = 0; i < 2; i++) {
        this.images.forEach(src => {
          const img = document.createElement("img");

          img.src = src;
          img.className = "marquee-item";

          img.style.marginRight = this.gap + "px";

          if (this.imageWidth) {
            img.style.width = this.imageWidth + "px";
          }

          if (this.imageHeight) {
            img.style.height = this.imageHeight + "px";
          }

          this.track.appendChild(img);
        });
      }

      this.container.appendChild(this.track);
    }
  start() {
    if (this.isRunning) return;

    this.isRunning = true;

    const animate = () => {
      if (!this.isRunning) return;

      if (this.direction === "left") {
        this.position -= this.speed;

        if (Math.abs(this.position) >= this.trackWidth) {
          this.position = 0;
        }
      } else {
        this.position += this.speed;

        if (this.position >= 0) {
          this.position = -this.trackWidth;
        }
      }

      this.track.style.transform = `translateX(${this.position}px)`;

      this.animation = requestAnimationFrame(animate);
    };

    this.animation = requestAnimationFrame(animate);
  }

  stop() {
    this.isRunning = false;
    cancelAnimationFrame(this.animation);
  }

    destroy() {
      this.stop();
      this.container.innerHTML = "";
    }

    updateOptions(newOptions) {
      this.stop();

      this.speed = newOptions.speed || this.speed;
      this.direction = newOptions.direction || this.direction;
      this.gap = newOptions.gap || this.gap;

      this.init();
    }

  addHover() {
    this.container.addEventListener("mouseenter", () => {
      this.isRunning = false;
    });

    this.container.addEventListener("mouseleave", () => {
      if (!this.isRunning) {
        this.start();
      }
     }); 
    }
  }