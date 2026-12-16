export const starter = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Styled Page</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Hello, CSS!</h1>
    <p>This page is styled by style.css</p>
  </body>
</html>`;

export const categories = [
  {
    id: "selectors",
    title: "Selectors",
    tags: [
      {
        tag: "p { }",
        name: "Element Selector",
        what: "Selects every element of one type, like all p tags or all h1 tags.",
        use: "Styling all paragraphs or all headings the same way.",
        code: `p {
  color: tomato;
}`,
        html: `<p>Hello CSS</p>
<p>I am also red.</p>`,
        tip: "One rule styles every matching element on the page.",
      },
      {
        tag: ".box",
        name: "Class Selector",
        what: "Selects every element that has a given class. A class name starts with a dot.",
        use: "Styling a group of elements that are not the same tag.",
        code: `.box {
  background: gold;
  color: black;
  padding: 10px;
}`,
        html: `<div class="box">Box one</div>
<div class="box">Box two</div>`,
        tip: "A class can be reused on as many elements as you like.",
      },
      {
        tag: "#title",
        name: "ID Selector",
        what: "Selects the one element that has a given id. An id starts with a hash.",
        use: "Styling one unique element, like the main heading.",
        code: `#title {
  color: royalblue;
}`,
        html: `<h2 id="title">Unique title</h2>
<h2>Normal title</h2>`,
        tip: "An id must be used only once on a page.",
      },
      {
        tag: "div p",
        name: "Descendant Selector",
        what: "Selects elements that are inside another element.",
        use: "Styling paragraphs only inside a certain section.",
        code: `div p {
  color: limegreen;
}`,
        html: `<div><p>Inside a div</p></div>
<p>Outside a div</p>`,
        tip: "Read it from right to left: a p that lives inside a div.",
      },
      {
        tag: "a:hover",
        name: "Hover State",
        what: "Applies styles only while the mouse is over an element.",
        use: "Changing the color of links and buttons on hover.",
        code: `a:hover {
  color: orange;
  text-decoration: none;
}`,
        html: `<a href="#">Hover over me</a>`,
        tip: "Move your mouse over the link in the Result box to test it.",
      },
    ],
  },

  {
    id: "text",
    title: "Text & Colors",
    tags: [
      {
        tag: "color",
        name: "Text Color",
        what: "Sets the color of the text. You can use names, hex codes or rgb values.",
        use: "Making headings and text match your brand colors.",
        code: `h1 {
  color: crimson;
}`,
        html: `<h1>Colored heading</h1>`,
        tip: "Hex codes look like #ff9500 and give you millions of colors.",
      },
      {
        tag: "font-size",
        name: "Font Size",
        what: "Sets how big the text is, usually in px or rem.",
        use: "Making headings bigger and small notes smaller.",
        code: `p {
  font-size: 24px;
}`,
        html: `<p>Bigger text</p>`,
        tip: "rem is relative to the page font size and is better for accessibility.",
      },
      {
        tag: "font-weight",
        name: "Font Weight",
        what: "Controls how thick or thin the letters are.",
        use: "Making important words bold.",
        code: `p {
  font-weight: bold;
}`,
        html: `<p>Bold text</p>`,
        tip: "You can also use numbers from 100 to 900.",
      },
      {
        tag: "text-align",
        name: "Text Alignment",
        what: "Aligns text to the left, center, right or justify.",
        use: "Centering titles and hero text.",
        code: `h1 {
  text-align: center;
}`,
        html: `<h1>Centered title</h1>`,
        tip: "It aligns the text inside the element, not the element itself.",
      },
      {
        tag: "text-transform",
        name: "Text Transform",
        what: "Changes text to uppercase, lowercase or capitalized without editing the HTML.",
        use: "Styling buttons and small labels.",
        code: `h2 {
  text-transform: uppercase;
}`,
        html: `<h2>make me loud</h2>`,
        tip: "The original text in your HTML does not change.",
      },
      {
        tag: "background-color",
        name: "Background Color",
        what: "Sets the color behind an element.",
        use: "Cards, banners and highlighted text.",
        code: `.card {
  background-color: lightblue;
  color: black;
}`,
        html: `<p class="card">Blue background</p>`,
        tip: "Always check that your text color is easy to read on the background.",
      },
    ],
  },

  {
    id: "box",
    title: "Box Model",
    tags: [
      {
        tag: "padding",
        name: "Padding",
        what: "The space inside an element, between its content and its border.",
        use: "Giving text breathing room inside buttons and cards.",
        code: `.box {
  padding: 20px;
  background: gold;
  color: black;
}`,
        html: `<div class="box">Space inside</div>`,
        tip: "padding: 10px 20px means 10px top and bottom, 20px left and right.",
      },
      {
        tag: "margin",
        name: "Margin",
        what: "The space outside an element, between it and its neighbours.",
        use: "Pushing elements away from each other.",
        code: `.box {
  margin-left: 40px;
  background: gold;
  color: black;
}`,
        html: `<div class="box">Box one</div>
<div class="box">Box two</div>`,
        tip: "margin: 0 auto centers a block that has a fixed width.",
      },
      {
        tag: "border",
        name: "Border",
        what: "Draws a line around an element. You set the width, style and color.",
        use: "Outlining cards, inputs and images.",
        code: `p {
  border: 2px solid orange;
  padding: 8px;
}`,
        html: `<p>I have a border</p>`,
        tip: "The three values are width, style (solid, dashed) and color.",
      },
      {
        tag: "border-radius",
        name: "Rounded Corners",
        what: "Rounds the corners of an element.",
        use: "Soft buttons, cards and round avatars.",
        code: `.btn {
  background: orange;
  color: black;
  padding: 10px 20px;
  border-radius: 20px;
}`,
        html: `<button class="btn">Rounded</button>`,
        tip: "border-radius: 50% turns a square image into a circle.",
      },
      {
        tag: "width / height",
        name: "Width and Height",
        what: "Sets the size of an element.",
        use: "Fixed size boxes, images and containers.",
        code: `.box {
  width: 200px;
  height: 80px;
  background: gold;
  color: black;
}`,
        html: `<div class="box">200 x 80</div>`,
        tip: "Use max-width: 100% on images so they never overflow.",
      },
      {
        tag: "box-shadow",
        name: "Box Shadow",
        what: "Adds a soft shadow behind an element.",
        use: "Making cards look raised above the page.",
        code: `.card {
  padding: 20px;
  background: white;
  color: black;
  box-shadow: 0 6px 16px rgba(0,0,0,0.5);
}`,
        html: `<div class="card">I have a shadow</div>`,
        tip: "The values are x offset, y offset, blur and color.",
      },
    ],
  },

  {
    id: "layout",
    title: "Layout",
    tags: [
      {
        tag: "display: flex",
        name: "Flexbox",
        what: "Puts the children of an element in a row and gives you tools to align them.",
        use: "Navbars, button rows and card lists.",
        code: `.row {
  display: flex;
}
.row div {
  background: gold;
  color: black;
  padding: 10px;
}`,
        html: `<div class="row">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>`,
        tip: "Flexbox is added to the parent, not to the children.",
      },
      {
        tag: "justify-content",
        name: "Justify Content",
        what: "Spreads flex items along the main (horizontal) axis.",
        use: "Pushing a logo left and links right in a navbar.",
        code: `.row {
  display: flex;
  justify-content: space-between;
}
.row div {
  background: gold;
  color: black;
  padding: 10px;
}`,
        html: `<div class="row">
  <div>Left</div>
  <div>Middle</div>
  <div>Right</div>
</div>`,
        tip: "Try center, flex-end and space-around too.",
      },
      {
        tag: "align-items",
        name: "Align Items",
        what: "Aligns flex items along the cross (vertical) axis.",
        use: "Centering content vertically inside a box.",
        code: `.row {
  display: flex;
  align-items: center;
  height: 100px;
  border: 1px solid orange;
}`,
        html: `<div class="row">
  <span>Centered vertically</span>
</div>`,
        tip: "Use justify-content and align-items together to center perfectly.",
      },
      {
        tag: "gap",
        name: "Gap",
        what: "Adds equal space between flex or grid items.",
        use: "Spacing cards without using margins.",
        code: `.row {
  display: flex;
  gap: 20px;
}
.row div {
  background: gold;
  color: black;
  padding: 10px;
}`,
        html: `<div class="row">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>`,
        tip: "gap is cleaner than adding a margin to every child.",
      },
      {
        tag: "display: grid",
        name: "CSS Grid",
        what: "Builds a layout with rows and columns.",
        use: "Photo galleries, dashboards and product lists.",
        code: `.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}
.grid div {
  background: gold;
  color: black;
  padding: 12px;
}`,
        html: `<div class="grid">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>`,
        tip: "1fr means one equal share of the free space.",
      },
      {
        tag: "position",
        name: "Position",
        what: "Places an element exactly where you want it inside its parent.",
        use: "Badges, close buttons and overlays.",
        code: `.parent {
  position: relative;
  height: 80px;
  border: 1px solid orange;
}
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: orange;
  color: black;
  padding: 2px 8px;
}`,
        html: `<div class="parent">
  <span class="badge">NEW</span>
</div>`,
        tip: "An absolute child is placed relative to the nearest positioned parent.",
      },
    ],
  },

  {
    id: "effects",
    title: "Effects & Responsive",
    tags: [
      {
        tag: "transition",
        name: "Transition",
        what: "Makes a change between two styles happen smoothly instead of instantly.",
        use: "Smooth hover effects on buttons and cards.",
        code: `.btn {
  background: orange;
  color: black;
  padding: 10px 20px;
  border: 0;
  transition: 0.3s;
}
.btn:hover {
  background: tomato;
}`,
        html: `<button class="btn">Hover me</button>`,
        tip: "Put transition on the normal state, not on :hover.",
      },
      {
        tag: "transform",
        name: "Transform",
        what: "Moves, rotates or scales an element without changing the layout.",
        use: "Tilting cards and zooming images on hover.",
        code: `.box {
  width: 80px;
  height: 80px;
  background: gold;
  transform: rotate(15deg);
}`,
        html: `<div class="box"></div>`,
        tip: "Try scale(1.2) or translateX(20px) as well.",
      },
      {
        tag: "opacity",
        name: "Opacity",
        what: "Makes an element see-through. 1 is solid and 0 is invisible.",
        use: "Faded images and disabled buttons.",
        code: `.box {
  background: gold;
  color: black;
  padding: 20px;
  opacity: 0.5;
}`,
        html: `<div class="box">Half visible</div>`,
        tip: "Opacity also fades the text inside the element.",
      },
      {
        tag: "@media",
        name: "Media Query",
        what: "Applies styles only when the screen matches a condition, such as a small width.",
        use: "Making a website look good on phones.",
        code: `p {
  color: white;
}
@media (max-width: 600px) {
  p {
    color: orange;
  }
}`,
        html: `<p>Make the window narrow to see me change color.</p>`,
        tip: "Design for mobile first, then add media queries for bigger screens.",
      },
      {
        tag: "@keyframes",
        name: "Animation",
        what: "Describes the steps of an animation, which an element then plays.",
        use: "Loaders, pulsing buttons and attention effects.",
        code: `.dot {
  width: 30px;
  height: 30px;
  background: orange;
  border-radius: 50%;
  animation: pulse 1s infinite alternate;
}
@keyframes pulse {
  to {
    transform: scale(1.8);
  }
}`,
        html: `<div class="dot"></div>`,
        tip: "alternate makes the animation play forward, then backward.",
      },
      {
        tag: "var()",
        name: "CSS Variables",
        what: "Stores a value once and lets you reuse it everywhere.",
        use: "Keeping brand colors in one place so they are easy to change.",
        code: `:root {
  --main: orange;
}
h1 {
  color: var(--main);
}`,
        html: `<h1>Using a variable</h1>`,
        tip: "Change the value in :root and every place that uses it updates.",
      },
    ],
  },
];

export const mistakes = [
  "Forgetting the semicolon at the end of a property line.",
  "Forgetting to close a rule with a curly brace }.",
  "Using a class selector without the dot, or an id selector without the hash.",
  "Mixing up margin (outside space) and padding (inside space).",
  "Putting display: flex on the children instead of on the parent.",
  "Not linking the CSS file with a link tag, so no style is applied.",
];

export const practice = [
  "Style a card with a background, padding, border-radius and a shadow.",
  "Build a navbar with display: flex and justify-content: space-between.",
  "Make a button that smoothly changes color on hover using transition.",
  "Create a 3 column grid of cards that becomes 1 column on phones with @media.",
  "Store your brand colors in CSS variables and use them in three places.",
];
