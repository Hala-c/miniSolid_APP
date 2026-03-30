// 1.SRP
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
}

class Circle {
  constructor(radius) {
    this.radius = radius;
  }
}


class AreaCalculator {
  calculate(shape) {
    return shape.getArea();
  }
}
//=================================================
// 2.OCP 
class RectangleArea extends Rectangle {
  getArea() {
    return this.width * this.height;
  }
}

class CircleArea extends Circle {
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
}
//=================================================
// 3.LSP
function printArea(shape) {
  return shape.getArea();
}


//=================================================
// 4.ISP 
class Drawable {
  draw() {}
}

class RectangleDrawer extends RectangleArea {
  draw() {
    return "Drawing Rectangle...";
  }
}

class CircleDrawer extends CircleArea {
  draw() {
    return "Drawing Circle...";
  }
}

//=================================================
// 5.DIP 
class ShapeRenderer {
  constructor(shape) {
    this.shape = shape;
  }

  render() {
    return this.shape.draw();
  }
}


//=================================================
//main

const rec1=new RectangleDrawer(10,3);
const circle1=new CircleDrawer(5);

const calcArea=new AreaCalculator();

console.log(`Rectangle1 Area:${calcArea.calculate(rec1)}`);
console.log(`Circle1 Area:${calcArea.calculate(circle1)}`);


//LSP
console.log(`Print Area Rec:${printArea(rec1)}`);
console.log(`Print Area Circle:${printArea(circle1)}`);

//DIP

const render1=new ShapeRenderer(rec1);
const render2=new ShapeRenderer(circle1);

console.log(render1.render());
console.log(render2.render());
