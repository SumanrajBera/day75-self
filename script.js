const canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d")

let mousePosObj = {
    x: canvas.width/2,
    y: canvas.height/2
}

const colors = ["#0F2854", "#1C4D8D", "#4988C4","#BDE8F5"]

class Particle {
    constructor(x, y, rad, color) {
        this.x = x;
        this.y = y;
        this.rad = rad;
        this.radians = Math.random()*Math.PI*2;
        this.velocity = 0.02;
        this.distance = Math.random()*100 + 100;
        this.centerX = canvas.width/2
        this.centerY = canvas.height/2;
        this.color = color;
    }

    draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.rad, 0, Math.PI*2, false)
        ctx.fillStyle = this.color
        ctx.fill()
        ctx.closePath()
    }

    update() {
        this.radians += this.velocity 
        this.x = this.centerX + (Math.cos(this.radians) * this.distance)
        this.y = this.centerY + (Math.sin(this.radians) * this.distance)
        this.draw()
    }
}

let particles = null;

function init() {
    particles = []
    let x = canvas.width / 2;
    let y = canvas.height / 2;
    let rad = 5;

    for(let i = 0; i < 50; i++) {
        let color = colors[Math.floor(Math.random()*colors.length)]
        particles.push(new Particle(x,y,rad, color))
    }  
}

init()

canvas.addEventListener("mouseleave", () => {
    mousePosObj.x = canvas.width/2,
    mousePosObj.y = canvas.height/2
})

canvas.addEventListener("mousemove", (e) => {
    mousePosObj.x = e.clientX,
    mousePosObj.y = e.clientY
})

function animate() {
    ctx.fillStyle="rgba(255,255,255, 0.05)"
    ctx.fillRect(0,0,canvas.width,canvas.height)

    requestAnimationFrame(animate)

    for(let i = 0; i < particles.length; i++) {
        particles[i].centerX = mousePosObj.x
        particles[i].centerY = mousePosObj.y
        particles[i].update()
    }
}

animate()

window.onresize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}