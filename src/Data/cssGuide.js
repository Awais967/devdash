export const starter = `/* 1. External file (best): in your HTML <head> */
<link rel="stylesheet" href="style.css" />

/* 2. Inside a <style> tag */
<style>
  p { color: #ff9500; }
</style>

/* 3. Inline on one element */
<p style="color: #ff9500;">Hello</p>`;

export const categories = [
    {
        id: "selectors",
        title: "Selectors",
        tags: [
            {
                tag: "p { }",
                name: "Element Selector",
                what: "Styles every element with that tag name.",
                use: "Set the base look of all paragraphs, headings or links.",
                code: `p {
  color: #ff9500;
}`,
                html: `<p>First paragraph</p>
<p>Second paragraph</p>`,
            },
            {
                tag: ".class",
                name: "Class Selector",
                what: "Styles every element that has this class. You can reuse a class anywhere.",
                use: "Buttons, cards and almost all real styling.",
                code: `.card {
  background: #1a2030;
  padding: 12px;
  border-radius: 8px;
}`,
                html: `<div class="card">Card one</div>
<div class="card" style="margin-top:8px">Card two</div>`,
                tip: "Prefer classes over ids for styling.",
            },
            {
                tag: "#id",
                name: "ID Selector",
                what: "Styles one unique element. An id should be used only once per page.",
                use: "Page sections and JavaScript hooks.",
                code: `#title {
  color: #ffc107;
  font-size: 24px;
}`,
                html: `<h2 id="title">Unique heading</h2>`,
            },
            {
                tag: "div p / div > p",
                name: "Combinators",
                what: "A space selects any p inside div. The > sign selects only direct children.",
                use: "Style things inside one specific section only.",
                code: `.box p {
  color: #3ddc84;
}
.box > span {
  color: #ff9500;
}`,
                html: `<div class="box">
  <p>Paragraph inside box</p>
  <span>Direct child span</span>
</div>`,
            },
            {
                tag: ":hover",
                name: "Pseudo-class",
                what: "Styles an element when something happens to it, like the mouse going over it.",
                use: "Button and link hover effects.",
                code: `.btn {
  background: #ff9500;
  color: #000;
  padding: 10px 20px;
  border-radius: 8px;
}
.btn:hover {
  background: #ffc107;
}`,
                html: `<span class="btn">Hover me</span>`,
                tip: "Also try :focus, :first-child and :nth-child().",
            },
        ],
    },

    {
        id: "text",
        title: "Colors & Text",
        tags: [
            {
                tag: "color / background",
                name: "Colors",
                what: "color changes the text colour. background changes the fill behind it.",
                use: "Every design uses colours. Write them as hex (#ff9500), rgb() or names.",
                code: `.title {
  color: #ff9500;
  background: #1a2030;
  padding: 10px;
}`,
                html: `<p class="title">Colourful text</p>`,
            },
            {
                tag: "font-family",
                name: "Font",
                what: "Sets the typeface. Add fallback fonts in case the first one is missing.",
                use: "Brand typography and readable text.",
                code: `.text {
  font-family: Georgia, serif;
}
.code {
  font-family: monospace;
}`,
                html: `<p class="text">Serif text</p>
<p class="code">Monospace text</p>`,
                tip: "Google Fonts gives you hundreds of free fonts.",
            },
            {
                tag: "font-size / font-weight",
                name: "Size & Weight",
                what: "font-size sets how big the text is. font-weight sets how bold it is.",
                use: "Headings, captions and visual hierarchy.",
                code: `h2 {
  font-size: 28px;
  font-weight: 800;
}
.small {
  font-size: 13px;
  font-weight: 400;
}`,
                html: `<h2>Big and bold</h2>
<p class="small">Small and light</p>`,
                tip: "Use rem instead of px so text respects the user's browser settings.",
            },
            {
                tag: "text-align",
                name: "Alignment",
                what: "Aligns text inside its box: left, center, right or justify.",
                use: "Centered headings, right-aligned prices.",
                code: `.left { text-align: left; }
.center { text-align: center; }
.right { text-align: right; }`,
                html: `<p class="left">Left</p>
<p class="center">Center</p>
<p class="right">Right</p>`,
            },
            {
                tag: "line-height / letter-spacing",
                name: "Spacing in Text",
                what: "line-height is the space between lines. letter-spacing is the space between letters.",
                use: "A good line-height (1.6 to 1.8) makes long paragraphs easy to read.",
                code: `.p {
  line-height: 1.8;
  letter-spacing: 1px;
}`,
                html: `<p class="p">Good line height makes long paragraphs much easier to read on any screen.</p>`,
            },
            {
                tag: "text-decoration / text-transform",
                name: "Text Style",
                what: "text-decoration adds or removes underline. text-transform changes the letter case.",
                use: "Removing link underlines and making UPPERCASE buttons.",
                code: `.link {
  text-decoration: none;
  text-transform: uppercase;
}`,
                html: `<a href="#" class="link">no underline link</a>`,
            },
        ],
    },

    {
        id: "box",
        title: "Box Model",
        tags: [
            {
                tag: "width / height",
                name: "Size",
                what: "Sets the width and height of an element.",
                use: "Cards, images, buttons and containers.",
                code: `.box {
  width: 200px;
  height: 80px;
  background: #ff9500;
}`,
                html: `<div class="box"></div>`,
                tip: "Use max-width: 100% on images so they never overflow on phones.",
            },
            {
                tag: "padding",
                name: "Inner Space",
                what: "The space between the content and the border, inside the box.",
                use: "Gives buttons and cards room to breathe.",
                code: `.box {
  background: #1a2030;
  padding: 24px;
}`,
                html: `<div class="box">Padding makes room inside</div>`,
            },
            {
                tag: "margin",
                name: "Outer Space",
                what: "The space outside the border, between this element and others.",
                use: "Spacing between sections, cards and paragraphs.",
                code: `.box {
  background: #1a2030;
  padding: 10px;
  margin-bottom: 20px;
}`,
                html: `<div class="box">Box one</div>
<div class="box">Box two</div>`,
                tip: "margin: 0 auto centers a block that has a fixed width.",
            },
            {
                tag: "border / border-radius",
                name: "Border & Rounded Corners",
                what: "border draws a line around the box. border-radius rounds its corners.",
                use: "Cards, inputs, buttons and round profile pictures (50%).",
                code: `.card {
  border: 2px solid #ff9500;
  border-radius: 16px;
  padding: 14px;
}
.circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #ff9500;
  margin-top: 10px;
}`,
                html: `<div class="card">Rounded card</div>
<div class="circle"></div>`,
            },
            {
                tag: "box-sizing",
                name: "Box Sizing",
                what: "With border-box, the width includes padding and border, so sizes are easier to predict.",
                use: "Almost every project starts with this reset.",
                code: `* {
  box-sizing: border-box;
}`,
                html: `<div style="width:160px;padding:20px;border:4px solid #ff9500">Total width stays 160px</div>`,
                tip: "Put this at the very top of your CSS file.",
            },
        ],
    },

    {
        id: "layout",
        title: "Layout",
        tags: [
            {
                tag: "display",
                name: "Display",
                what: "Controls how an element behaves: block, inline-block, flex, grid or none.",
                use: "Showing, hiding and arranging elements.",
                code: `span {
  background: #1a2030;
  padding: 6px;
}
.a { display: block; }
.b { display: inline-block; }
.hide { display: none; }`,
                html: `<span class="a">block</span>
<span class="b">inline-block</span>
<span class="b">inline-block</span>
<span class="hide">hidden</span>`,
            },
            {
                tag: "display: flex",
                name: "Flexbox",
                what: "Lays children out in a row (or column) and makes alignment easy.",
                use: "Navbars, card rows and centering anything.",
                code: `.row {
  display: flex;
  gap: 12px;
}
.row div {
  background: #ff9500;
  color: #000;
  padding: 12px;
}`,
                html: `<div class="row">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</div>`,
                tip: "gap adds space between flex items, no margins needed.",
            },
            {
                tag: "justify-content / align-items",
                name: "Flex Alignment",
                what: "justify-content aligns along the main axis (left to right). align-items aligns the other way (top to bottom).",
                use: "Spreading items apart and centering them vertically.",
                code: `.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 90px;
  background: #1a2030;
  padding: 0 12px;
}
.row div {
  background: #ff9500;
  color: #000;
  padding: 8px 14px;
}`,
                html: `<div class="row">
  <div>Logo</div>
  <div>Menu</div>
  <div>Button</div>
</div>`,
                tip: "Center anything: display:flex; justify-content:center; align-items:center.",
            },
            {
                tag: "flex-direction / flex-wrap",
                name: "Flex Direction",
                what: "flex-direction: column stacks items vertically. flex-wrap lets items move to the next line.",
                use: "Mobile menus and responsive card rows.",
                code: `.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.col div {
  background: #ff9500;
  color: #000;
  padding: 10px;
}`,
                html: `<div class="col">
  <div>First</div>
  <div>Second</div>
  <div>Third</div>
</div>`,
            },
            {
                tag: "display: grid",
                name: "Grid",
                what: "Creates rows and columns together. Great for page layouts and card grids.",
                use: "Product grids, galleries and dashboards.",
                code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.grid div {
  background: #ff9500;
  color: #000;
  padding: 14px;
  text-align: center;
}`,
                html: `<div class="grid">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>`,
                tip: "repeat(auto-fit, minmax(200px, 1fr)) makes a responsive grid without media queries.",
            },
            {
                tag: "position",
                name: "Position",
                what: "relative, absolute, fixed and sticky decide where an element sits on the page.",
                use: "Badges on cards, fixed navbars and sticky headers.",
                code: `.wrap {
  position: relative;
  height: 90px;
  background: #1a2030;
  padding: 12px;
}
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff9500;
  color: #000;
  padding: 4px 10px;
  border-radius: 20px;
}`,
                html: `<div class="wrap">
  Card
  <span class="badge">NEW</span>
</div>`,
                tip: "absolute is placed relative to the nearest parent that has position: relative.",
            },
        ],
    },

    {
        id: "effects",
        title: "Effects & Responsive",
        tags: [
            {
                tag: "box-shadow",
                name: "Shadow",
                what: "Adds a shadow or glow around a box.",
                use: "Cards that float and buttons that glow.",
                code: `.card {
  background: #1a2030;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(255, 149, 0, 0.35);
}`,
                html: `<div class="card">I have a glow</div>`,
            },
            {
                tag: "transition",
                name: "Smooth Changes",
                what: "Animates a change smoothly instead of making it jump.",
                use: "Hover effects on buttons, cards and links.",
                code: `.btn {
  display: inline-block;
  background: #ff9500;
  color: #000;
  padding: 10px 22px;
  border-radius: 8px;
  transition: 0.3s;
}
.btn:hover {
  transform: translateY(-4px);
  background: #ffc107;
}`,
                html: `<span class="btn">Hover me</span>`,
            },
            {
                tag: "transform",
                name: "Move, Rotate, Scale",
                what: "Moves, rotates, scales or skews an element without disturbing the layout.",
                use: "Hover lifts, icons that spin and zoom effects.",
                code: `.box {
  width: 70px;
  height: 70px;
  background: #ff9500;
  margin: 20px;
  transform: rotate(20deg) scale(1.2);
}`,
                html: `<div class="box"></div>`,
            },
            {
                tag: "@keyframes / animation",
                name: "Animation",
                what: "Define the steps with @keyframes and attach them with the animation property.",
                use: "Loaders, bouncing icons and attention effects.",
                code: `.dot {
  width: 40px;
  height: 40px;
  background: #ff9500;
  border-radius: 50%;
  animation: bounce 1s infinite;
}
@keyframes bounce {
  50% { transform: translateY(-20px); }
}`,
                html: `<div class="dot" style="margin-top:26px"></div>`,
            },
            {
                tag: "@media",
                name: "Responsive Design",
                what: "Applies styles only on certain screen sizes.",
                use: "Make one website work on phone, tablet and desktop.",
                code: `.box {
  background: #ff9500;
  color: #000;
  padding: 16px;
}

@media (max-width: 600px) {
  .box {
    background: #3ddc84;
  }
}`,
                noPreview: true,
                tip: "Try it in your editor and resize the browser window. Also add the viewport meta tag in HTML.",
            },
            {
                tag: "--variables",
                name: "CSS Variables",
                what: "Store a value once and reuse it everywhere. Change it in one place and the whole site updates.",
                use: "Theme colours, spacing and dark mode. This very website uses --orange.",
                code: `:root {
  --brand: #ff9500;
}
.btn {
  background: var(--brand);
  color: #000;
  padding: 10px 20px;
  border-radius: 8px;
}`,
                html: `<span class="btn">Uses --brand</span>`,
            },
        ],
    },
];

export const mistakes = [
    "Forgetting the semicolon at the end of a line.",
    "Mixing up class (.) and id (#) in selectors.",
    "Not setting box-sizing: border-box, so widths grow with padding.",
    "Using px everywhere instead of rem or % for responsive layouts.",
    "Using !important again and again instead of fixing the selector.",
    "Forgetting the viewport meta tag, so media queries do nothing on phones.",
    "Linking the stylesheet with a wrong file path.",
];

export const practice = [
    "Style your HTML profile page with a colour theme.",
    "Build a 3-column card grid that becomes 1 column on mobile.",
    "Make a button with hover and transition effects.",
];