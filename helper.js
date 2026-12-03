const avatarCanvas = document.getElementById("avatar");
const avatarCanvasContext = avatarCanvas.getContext("2d");
const root = document.documentElement;
var pastProgress = 0;

const paralaxSpeeds = [0.2, 0.45];

const animations =
{
    idle: { image: loadImage("images/avatar.png"), frames: 1, fps: 4, scale: 1 },
    move: { image: loadImage("images/avatar.png"), frames: 3, fps: 4, scale: 1 },
}

var currentAnimationTag = "idle";

document.addEventListener("scroll", (event) =>
{
    var positionX = window.scrollX;
    var screenWidth = root.scrollWidth - window.innerWidth;
    var maxWidth = window.innerWidth - avatar.offsetWidth;
    var progress = (positionX / screenWidth) * maxWidth;

    if (progress < pastProgress)
        avatar.classList.remove("face-right");
    else if (progress > pastProgress)
        avatar.classList.add("face-right");

    var positions = "";
    for (var i = 0; i < paralaxSpeeds.length; i++)
    {
        if (i > 0)
            positions += ", ";

        positions += (-positionX * paralaxSpeeds[i]) + "px";
    }

    document.body.style.backgroundPositionX = positions;

    avatarCanvas.style.left = progress + "px";
    currentAnimationTag = "move";

    pastProgress = progress;
    
});      

document.addEventListener("scrollend", (event) =>
{         
    currentAnimationTag = "idle";
});

document.addEventListener("keydown", (event) =>
{
    if ((event.key === "ArrowLeft") || (event.key === "ArrowUp"))
    {
        currentAnimationTag = "move";
    }
    if ((event.key === "ArrowRight") || (event.key === "ArrowDown"))
    {
        currentAnimationTag = "move";
    }
});

document.addEventListener("keyup", (event) =>
{
    if ((event.key === "ArrowLeft") || (event.key === "ArrowUp"))
    {
        currentAnimationTag = "idle";
    }
    if ((event.key === "ArrowRight") || (event.key === "ArrowDown"))
    {
        currentAnimationTag = "idle";
    }
});

function loadImage(src)
{
    const img = new Image();
    img.src = src;
    return img;
}

function avatarAnimation(totalTimeMs)
{
    let totalTimeSec = totalTimeMs / 1000;
    const currentAnimation = animations[currentAnimationTag];
    const frame = Math.floor(totalTimeSec * currentAnimation.fps)
          % currentAnimation.frames;
    avatarCanvasContext.clearRect(0, 0, avatarCanvas.width, avatarCanvas.height);

    if (currentAnimation.image.complete)
    {
        const destinationWidth  = avatarCanvas.width * currentAnimation.scale;
        const destinationHeight = avatarCanvas.height * currentAnimation.scale;
        const destinationX      = (avatarCanvas.width - destinationWidth) / 2;
        const destinationY      = avatarCanvas.height - destinationHeight;

        avatarCanvasContext.drawImage(
            currentAnimation.image,
            frame * avatarCanvas.width,
            0,
            avatarCanvas.width,
            avatarCanvas.height,
            destinationX,
            destinationY,
            destinationWidth,
            destinationHeight);
    }

    requestAnimationFrame(avatarAnimation);
}

requestAnimationFrame(avatarAnimation);