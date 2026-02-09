const shapeContainer = document.getElementById("background-shapes");

function createShapes(count = 25) {
  for (let i = 0; i < count; i++) {
    const shape = document.createElement("div");
    shape.className = "shape";
    shape.style.left = Math.random() * 100 + "vw";
    shape.style.top = Math.random() * 100 + "vh";
    shape.style.animationDuration = 5 + Math.random() * 5 + "s";
    shapeContainer.appendChild(shape);
  }
}

createShapes();
