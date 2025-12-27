let canvas = document.getElementById("canvas")
let context = canvas.getContext("2d")

let scoreElem = document.getElementById("score")
let bestScoreElem = document.getElementById("best_score")

let scoreValue = 0
let bestScoreValue = 0

canvas.width = 256
canvas.height = 512


let bird = new Image()
let back = new Image()
let road = new Image()
let pipeUp = new Image()
let pipeBottom = new Image()


bird.src = "img/bird.png"
back.src = "img/back.png"
road.src = "img/road.png"
pipeUp.src = "img/pipeUp.png"
pipeBottom.src = "img/pipeBottom.png"

let fly_audio = new Audio()
let score = new Audio()

fly_audio.src = "audio/fly.mp3"
score.src = "audio/score.mp3"

let velY = 0
let gravity = 0.2

let xPos = 10
let yPos = 0
let gap = 110

let pause = false

let pipe = []
pipe[0] = {
    x: canvas.width,
    y: 0
}

function draw() {
    if (!pause) {
        context.drawImage(back, 0, 0)
        context.drawImage(bird, xPos, yPos)

        if (yPos + bird.height >= canvas.height - road.height) {
            reset()
        }

        velY += gravity
        yPos += velY

        for (let i = 0; i < pipe.length; i++) {
            if (pipe[i].x < -pipeUp.width) {
                pipe.shift()
            } else {
                context.drawImage(pipeUp, pipe[i].x, pipe[i].y)
                context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap)

                pipe[i].x -= 2

                if (pipe[i].x == 80) {
                    pipe.push({
                        x: canvas.width,
                        y: Math.floor(Math.random() * pipeUp.height) - pipeUp.height
                    })
                }
            }

            if (xPos + bird.width >= pipe[i].x &&
                xPos <= pipe[i].x + pipeUp.width &&
                (yPos <= pipe[i].y + pipeUp.height ||
                    yPos + bird.height >= pipe[i].y + pipeUp.height + gap)) {
                reset()
            }

            if (pipe[i].x === 0) {
                scoreValue++
                score.play()
            }
        }
        context.drawImage(road, 0, canvas.height - road.height)
        scoreElem.innerHTML = "SCORE:" + scoreValue
        bestScoreElem.innerHTML = "BEST SCORE:" + bestScoreValue 
    } else {
        context.drawImage(back, 0, 0)
        context.drawImage(bird, xPos, yPos)
        for (let i = 0; i < pipe.length; i++) {
            context.drawImage(pipeUp, pipe[i].x, pipe[i].y)
            context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap)
        }
        context.drawImage(road, 0, canvas.height - road.height)
        context.fillStyle = 'rgba(0, 0, 0, .2)'
        context.fillRect(0, 0, canvas.width, canvas.height)
    }
}

canvas.addEventListener("mousedown", moveUp)

function moveUp() {
    velY = -4
    fly_audio.play()
}

function reset() {
    if (scoreValue > bestScoreValue) {
        bestScoreValue = scoreValue
    }

    scoreValue = 0
    xPos = 10
    yPos = 0
    velY = 0
    gravity = 0.2

    pipe = []
    pipe[0] = {
        x: canvas.width,
        y: 0
    }
}

function game_pause() {
    pause = !pause
}

setInterval(draw, 20)