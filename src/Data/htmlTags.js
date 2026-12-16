export const starter = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Hello, DevDash!</h1>
    <script src="app.js"></script>
  </body>
</html>`;

export const categories = [
    {
        id: "structure",
        title: "Page Structure",
        tags: [
            {
                tag: "<!DOCTYPE html>",
                name: "Document Type",
                what: "Tells the browser that this page is written in modern HTML5.",
                use: "It is the very first line of every HTML file on every website.",
                code: `<!DOCTYPE html>
<html lang="en">
  ...
</html>`,
                noPreview: true,
                tip: "Without it, browsers can switch to 'quirks mode' and your layout may break.",
            },
            {
                tag: "<html>",
                name: "Root Element",
                what: "Wraps the whole page. Everything else lives inside it.",
                use: "The lang attribute helps screen readers and search engines understand your language.",
                code: `<html lang="en">
  <head>...</head>
  <body>...</body>
</html>`,
                noPreview: true,
            },
            {
                tag: "<head>",
                name: "Page Information",
                what: "Holds information about the page that is not shown on the screen.",
                use: "Contains the title, meta tags and links to CSS files.",
                code: `<head>
  <meta charset="UTF-8" />
  <title>My Page</title>
  <link rel="stylesheet" href="style.css" />
</head>`,
                noPreview: true,
            },
            {
                tag: "<title>",
                name: "Page Title",
                what: "Sets the text shown on the browser tab.",
                use: "Also the blue headline in Google search results, so make it clear.",
                code: `<title>DevDash | Learn Web Development</title>`,
                noPreview: true,
            },
            {
                tag: "<meta>",
                name: "Meta Information",
                what: "Gives the browser and search engines extra details about the page.",
                use: "Used for character encoding, mobile responsiveness (viewport) and SEO descriptions.",
                code: `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="Learn web development step by step" />`,
                noPreview: true,
                tip: "Always add the viewport tag or your site will look tiny on phones.",
            },
            {
                tag: "<link>",
                name: "External Resource",
                what: "Connects your HTML to outside files like CSS, fonts and the favicon.",
                use: "Every website uses it to load its stylesheet.",
                code: `<link rel="stylesheet" href="style.css" />
<link rel="icon" href="favicon.ico" />`,
                noPreview: true,
            },
            {
                tag: "<script>",
                name: "JavaScript",
                what: "Adds JavaScript to the page, either inline or from a file.",
                use: "Powers menus, sliders, forms and everything interactive.",
                code: `<script src="app.js" defer></script>`,
                noPreview: true,
                tip: "Use defer so the page loads first and the script runs after.",
            },
            {
                tag: "<body>",
                name: "Visible Content",
                what: "Contains everything the user can actually see on the page.",
                use: "Text, images, buttons, forms: all of it goes inside body.",
                code: `<body>
  <h1>Hello!</h1>
  <p>This is visible content.</p>
</body>`,
            },
        ],
    },

    {
        id: "text",
        title: "Text",
        tags: [
            {
                tag: "<h1> to <h6>",
                name: "Headings",
                what: "Six heading levels. h1 is the biggest and most important, h6 the smallest.",
                use: "Titles and section names on blogs, news sites and landing pages.",
                code: `<h1>Main Heading</h1>
<h2>Sub Heading</h2>
<h3>Smaller Heading</h3>
<h4>Heading 4</h4>`,
                tip: "Use only one h1 per page and do not skip levels (h1 then h3).",
            },
            {
                tag: "<p>",
                name: "Paragraph",
                what: "Holds a block of normal text with space above and below it.",
                use: "Article text, descriptions and any paragraph on a website.",
                code: `<p>HTML is the skeleton of every web page.</p>
<p>CSS makes it beautiful.</p>`,
            },
            {
                tag: "<br> / <hr>",
                name: "Line Break / Divider",
                what: "<br> moves the text to the next line. <hr> draws a horizontal line.",
                use: "Addresses and poems use br. hr separates sections of content.",
                code: `<p>Line one<br />Line two</p>
<hr />
<p>New section</p>`,
                tip: "Do not use many <br> tags for spacing. Use CSS margin instead.",
            },
            {
                tag: "<strong> / <em>",
                name: "Important / Emphasis",
                what: "strong makes text bold and important. em makes text italic with emphasis.",
                use: "Highlight warnings, key words and important notes.",
                code: `<p>This is <strong>very important</strong> and this is <em>emphasized</em>.</p>`,
            },
            {
                tag: "<span>",
                name: "Inline Container",
                what: "A small container for a part of text. It has no look of its own.",
                use: "Used with CSS to colour or style one word inside a line.",
                code: `<p>Price: <span style="color:#ff9500">$20</span></p>`,
            },
            {
                tag: "<pre> / <code>",
                name: "Code Text",
                what: "code shows text in a code font. pre keeps spaces and line breaks.",
                use: "Programming blogs and documentation show code snippets with them.",
                code: `<pre><code>let name = "DevDash";
console.log(name);</code></pre>`,
            },
        ],
    },

    {
        id: "links",
        title: "Links & Media",
        tags: [
            {
                tag: "<a>",
                name: "Link (Anchor)",
                what: "Creates a clickable link to another page, file or section.",
                use: "Menus, buttons, footers and every link on the internet.",
                code: `<a href="https://example.com" target="_blank">Visit Example</a>`,
                tip: "With target=\"_blank\" also add rel=\"noopener\" for safety.",
            },
            {
                tag: "<img>",
                name: "Image",
                what: "Shows an image. It has no closing tag.",
                use: "Logos, product photos, banners and profile pictures.",
                code: `<img src="photo.jpg" alt="A student coding" width="300" />`,
                preview: `<img alt="A student coding" width="140" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='280' height='140'><rect width='280' height='140' fill='%23ff9500'/><text x='140' y='78' font-size='24' text-anchor='middle' fill='black' font-family='Arial'>Your image</text></svg>" />`,
                tip: "Always write the alt text. It helps blind users and SEO.",
            },
            {
                tag: "<video>",
                name: "Video",
                what: "Plays a video file right inside the page.",
                use: "Hero backgrounds, course lessons and product demos.",
                code: `<video src="clip.mp4" controls width="320"></video>`,
                noPreview: true,
            },
            {
                tag: "<iframe>",
                name: "Embedded Page",
                what: "Shows another web page inside your page.",
                use: "YouTube videos and Google Maps are embedded with iframe.",
                code: `<iframe src="https://www.youtube.com/embed/VIDEO_ID" width="400" height="225"></iframe>`,
                noPreview: true,
            },
        ],
    },

    {
        id: "lists",
        title: "Lists",
        tags: [
            {
                tag: "<ul> / <li>",
                name: "Unordered List",
                what: "A bullet list. ul is the list and each li is one item.",
                use: "Navigation menus, feature lists and footers.",
                code: `<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>`,
            },
            {
                tag: "<ol>",
                name: "Ordered List",
                what: "A numbered list where the order matters.",
                use: "Steps, rankings and instructions like recipes.",
                code: `<ol>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
  <li>Learn JavaScript</li>
</ol>`,
            },
        ],
    },

    {
        id: "tables",
        title: "Tables",
        tags: [
            {
                tag: "<table>",
                name: "Table",
                what: "table is the wrapper, tr is a row, th is a header cell and td is a normal cell.",
                use: "Timetables, price lists and reports.",
                code: `<table>
  <thead>
    <tr>
      <th>Day</th>
      <th>Topic</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Day 1</td>
      <td>HTML basics</td>
    </tr>
    <tr>
      <td>Day 2</td>
      <td>Forms</td>
    </tr>
  </tbody>
</table>`,
                tip: "Tables are for data only. Do not use them to design the page layout.",
            },
        ],
    },

    {
        id: "forms",
        title: "Forms",
        tags: [
            {
                tag: "<form>",
                name: "Form",
                what: "Wraps input fields and sends the data when submitted.",
                use: "Login, signup, contact and search forms.",
                code: `<form action="/login" method="post">
  <input type="text" placeholder="Username" />
  <button type="submit">Login</button>
</form>`,
            },
            {
                tag: "<label>",
                name: "Label",
                what: "Gives a name to an input. Clicking the label focuses the input.",
                use: "Every good form uses labels for accessibility.",
                code: `<label for="email">Email</label>
<input id="email" type="email" />`,
                tip: "The for value must match the input's id.",
            },
            {
                tag: "<input>",
                name: "Input Field",
                what: "A field where users type or choose something. The type attribute changes how it works.",
                use: "text, email, password, number, checkbox, radio and more.",
                code: `<input type="text" placeholder="Your name" />
<input type="email" placeholder="Email" />
<input type="password" placeholder="Password" />
<input type="checkbox" /> Remember me`,
            },
            {
                tag: "<textarea>",
                name: "Multi-line Text",
                what: "A bigger box for long text.",
                use: "Message boxes and comment fields.",
                code: `<textarea rows="3" placeholder="Write your message..."></textarea>`,
            },
            {
                tag: "<select> / <option>",
                name: "Dropdown",
                what: "A dropdown list. Each option is one choice.",
                use: "Country, level or category selectors.",
                code: `<select>
  <option>Beginner</option>
  <option>Intermediate</option>
  <option>Advanced</option>
</select>`,
            },
            {
                tag: "<button>",
                name: "Button",
                what: "A clickable button. type=\"submit\" sends the form.",
                use: "Submit, Buy Now, Sign Up and any action button.",
                code: `<button type="submit">Send</button>
<button type="button">Cancel</button>`,
            },
        ],
    },

    {
        id: "layout",
        title: "Layout & Semantic Tags",
        tags: [
            {
                tag: "<div>",
                name: "Generic Container",
                what: "An empty box used to group elements. It takes the full width.",
                use: "Cards, wrappers and layouts styled with CSS.",
                code: `<div class="card">
  <h3>Title</h3>
  <p>Some text</p>
</div>`,
                preview: `<div style="border:1px dashed #ff9500;padding:12px"><h3 style="margin:0 0 6px">Title</h3><p style="margin:0">Some text</p></div>`,
                tip: "Prefer semantic tags (header, nav, section) when they fit.",
            },
            {
                tag: "<header>",
                name: "Header",
                what: "The top part of a page or section, usually the logo and title.",
                use: "Top of almost every website.",
                code: `<header>
  <h1>DevDash</h1>
</header>`,
                preview: `<header style="border:1px dashed #ff9500;padding:12px"><h1 style="margin:0;font-size:22px">DevDash</h1></header>`,
            },
            {
                tag: "<nav>",
                name: "Navigation",
                what: "A group of main navigation links.",
                use: "The menu bar at the top of a site.",
                code: `<nav>
  <a href="#home">Home</a>
  <a href="#about">About</a>
</nav>`,
                preview: `<nav style="border:1px dashed #ff9500;padding:12px"><a href="#" style="margin-right:14px">Home</a><a href="#">About</a></nav>`,
            },
            {
                tag: "<main> / <section>",
                name: "Main Content",
                what: "main holds the central content (only once per page). section groups related content.",
                use: "Landing pages are built from many sections: Hero, About, Services.",
                code: `<main>
  <section>
    <h2>About</h2>
    <p>Hello!</p>
  </section>
</main>`,
                preview: `<main style="border:1px dashed #ff9500;padding:12px"><section style="border:1px dashed #3ddc84;padding:10px"><h2 style="margin:0 0 4px;font-size:18px">About</h2><p style="margin:0">Hello!</p></section></main>`,
            },
            {
                tag: "<article> / <aside>",
                name: "Article / Sidebar",
                what: "article is a standalone piece (blog post). aside is side content related to the page.",
                use: "Blog posts, news cards and sidebars.",
                code: `<article>
  <h3>My First Post</h3>
  <p>Learning HTML is fun.</p>
</article>
<aside>Related links</aside>`,
                preview: `<article style="border:1px dashed #ff9500;padding:10px"><h3 style="margin:0 0 4px;font-size:18px">My First Post</h3><p style="margin:0">Learning HTML is fun.</p></article><aside style="border:1px dashed #3ddc84;padding:10px;margin-top:8px">Related links</aside>`,
            },
            {
                tag: "<footer>",
                name: "Footer",
                what: "The bottom part of a page or section.",
                use: "Copyright text, links and social icons.",
                code: `<footer>
  <p>© 2026 DevDash</p>
</footer>`,
                preview: `<footer style="border:1px dashed #ff9500;padding:12px"><p style="margin:0">© 2026 DevDash</p></footer>`,
            },
        ],
    },
];

export const mistakes = [
    "Forgetting to close a tag (a missing </div> can break the whole layout).",
    "Using more than one <h1> on the same page.",
    "Leaving out the alt text on images.",
    "Using <br> again and again for spacing instead of CSS.",
    "Using <div> for everything instead of semantic tags like header, nav and footer.",
    "Wrong nesting, for example putting a <p> inside another <p>.",
    "Skipping <!DOCTYPE html> at the top of the file.",
];

export const practice = [
    "Build a profile page using header, nav, main and footer.",
    "Create a signup form with labels, inputs and a submit button.",
    "Make a weekly study timetable using a table.",
];