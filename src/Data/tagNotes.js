// Extra notes for the important HTML tags, keyed by element name.
// attrs: [attribute, meaning]   rules: short rules   mistake / remember: one line each

const html = {
  doctype: {
    rules: [
      "It must be the very first line of the file.",
      "It is not case sensitive and has no closing tag.",
    ],
    mistake:
      "Writing anything before it can switch the browser into quirks mode.",
    remember: "One line at the very top: <!DOCTYPE html>.",
  },
  html: {
    attrs: [
      ["lang", "Language of the page, for example en."],
      ["dir", "Text direction: ltr or rtl."],
    ],
    rules: [
      "It is the root element: everything else goes inside it.",
      "It contains exactly one head and one body.",
    ],
    mistake:
      "Forgetting the lang attribute, which helps search engines and screen readers.",
    remember: "html wraps head and body.",
  },
  head: {
    rules: [
      "Holds information about the page, not visible content.",
      "Goes before body.",
    ],
    mistake: "Putting visible content like headings inside head.",
    remember: "head is for the browser, body is for the visitor.",
  },
  meta: {
    attrs: [
      ["charset", "Character encoding, usually UTF-8."],
      ["name", "Kind of information, for example viewport or description."],
      ["content", "The value for the name."],
    ],
    rules: ["Goes inside head.", "It is a void element: no closing tag."],
    mistake: "Missing the viewport meta tag, so the page looks tiny on phones.",
    remember: "Always add charset and viewport.",
  },
  title: {
    rules: [
      "Only inside head, only one per page.",
      "Shown on the browser tab and in search results.",
    ],
    mistake: "Leaving it empty or using the same title on every page.",
    remember: "Keep it clear and under about 60 characters.",
  },
  link: {
    attrs: [
      ["rel", "Relationship, for example stylesheet or icon."],
      ["href", "Address of the file to link."],
    ],
    rules: ["Goes inside head.", "It is a void element."],
    mistake: 'Forgetting rel="stylesheet", so the CSS never loads.',
    remember: "link connects an outside file, usually CSS.",
  },
  style: {
    rules: [
      "Holds CSS written directly in the page.",
      "Usually placed inside head.",
    ],
    mistake: "Writing HTML inside style.",
    remember: "For bigger projects use a separate CSS file.",
  },
  script: {
    attrs: [
      ["src", "Address of an external JavaScript file."],
      ["defer", "Run the script after the page is parsed."],
      ["type", "Use module for ES modules."],
    ],
    rules: [
      "Can hold code directly or point to a file with src.",
      "Placing it at the end of body or using defer avoids blocking the page.",
    ],
    mistake: "Putting code that needs the page elements in head without defer.",
    remember: "Use defer for scripts in head.",
  },
  body: {
    rules: ["Holds everything the visitor sees.", "Only one per page."],
    mistake: "Adding a second body tag.",
    remember: "Visible content lives in body.",
  },
  h1: {
    attrs: [
      ["class / id", "Hooks for CSS and JavaScript."],
      ["style", "Inline styling (better to use CSS files)."],
    ],
    rules: [
      "h1 is the most important heading, h6 the least.",
      "Use one h1 per page and keep the order logical.",
    ],
    mistake: "Choosing a heading level only because of its size.",
    remember: "Headings give structure, CSS gives size.",
  },
  p: {
    rules: [
      "A block element: it starts on a new line.",
      "Browsers add space above and below it.",
    ],
    mistake: "Using several br tags instead of separate paragraphs.",
    remember: "One idea per paragraph.",
  },
  br: {
    rules: [
      "Adds a line break inside text.",
      "It is a void element: write <br> only.",
    ],
    mistake: "Using br to create spacing. Use CSS margin instead.",
    remember: "br breaks a line, it does not make space.",
  },
  hr: {
    rules: [
      "Draws a horizontal line that separates topics.",
      "It is a void element.",
    ],
    mistake: "Using it only as decoration.",
    remember: "hr marks a change of topic.",
  },
  strong: {
    rules: [
      "Marks text as important (usually shown bold).",
      "Screen readers can stress it.",
    ],
    mistake: "Using it only to make text bold.",
    remember: "strong means important, not just bold.",
  },
  em: {
    rules: [
      "Marks emphasized text (usually shown italic).",
      "Changes the meaning by stressing a word.",
    ],
    mistake: "Using it only for italics.",
    remember: "em means stress.",
  },
  span: {
    attrs: [["class", "Name used to style this piece of text."]],
    rules: [
      "An inline element: it stays in the same line.",
      "Has no meaning of its own, it is only a hook for CSS.",
    ],
    mistake: "Using span where a meaningful tag like strong or em fits better.",
    remember: "span styles a small part of a line.",
  },
  div: {
    attrs: [["class / id", "Names used by CSS and JavaScript."]],
    rules: [
      "A block element used to group other elements.",
      "Has no meaning of its own.",
    ],
    mistake:
      "Using div for everything instead of semantic tags like header and section.",
    remember: "div is a generic box.",
  },
  a: {
    attrs: [
      ["href", "Destination of the link."],
      ["target", "_blank opens the link in a new tab."],
      ["rel", "Use noopener noreferrer with _blank."],
      ["download", "Downloads the file instead of opening it."],
    ],
    rules: [
      "Without href it is not a link.",
      "href can be a page, #section, mailto: or tel:.",
    ],
    mistake: 'Using target="_blank" without rel="noopener noreferrer".',
    remember: "a plus href equals a link.",
  },
  img: {
    attrs: [
      ["src", "Address of the image."],
      ["alt", "Text shown if the image fails and read by screen readers."],
      ["width / height", "Size of the image."],
      ["loading", "lazy loads the image only when needed."],
    ],
    rules: ["It is a void element.", "alt is required for accessibility."],
    mistake: "Leaving out alt, or using a wrong file path.",
    remember: "Always write src and alt.",
  },
  video: {
    attrs: [
      ["src", "Video file."],
      ["controls", "Shows play and pause buttons."],
      [
        "autoplay / muted / loop",
        "Plays automatically (needs muted), silent, repeating.",
      ],
      ["poster", "Image shown before playing."],
    ],
    rules: [
      "Add controls or the user cannot play it.",
      "Write fallback text between the tags.",
    ],
    mistake: "Using autoplay without muted: browsers block it.",
    remember: "video + controls.",
  },
  audio: {
    attrs: [
      ["src", "Audio file."],
      ["controls", "Shows the player."],
      ["loop", "Repeat the audio."],
    ],
    rules: [
      "Add controls to show the player.",
      "Write fallback text between the tags.",
    ],
    mistake: "Forgetting controls, so nothing is visible.",
    remember: "audio + controls.",
  },
  iframe: {
    attrs: [
      ["src", "Page to embed."],
      ["title", "Describes the content (accessibility)."],
      ["width / height", "Size of the frame."],
      ["loading", "lazy delays loading."],
    ],
    rules: [
      "Embeds another page inside this one.",
      "Some sites block being embedded.",
    ],
    mistake: "Forgetting the title attribute.",
    remember: "iframe is a window to another page.",
  },
  ul: {
    rules: [
      "Unordered list: items are shown with bullets.",
      "Only li elements go directly inside.",
    ],
    mistake: "Putting text directly inside ul without li.",
    remember: "ul for bullets, ol for numbers.",
  },
  ol: {
    attrs: [
      ["type", "Numbering style: 1, a, A, i, I."],
      ["start", "Number to begin with."],
      ["reversed", "Count backwards."],
    ],
    rules: [
      "Ordered list: items are numbered.",
      "Only li elements go directly inside.",
    ],
    mistake: "Using ol when the order does not matter.",
    remember: "Order matters, use ol.",
  },
  li: {
    rules: ["A list item.", "Must be inside ul or ol."],
    mistake: "Using li outside a list.",
    remember: "li lives inside ul or ol.",
  },
  table: {
    rules: [
      "Shows data in rows and columns.",
      "Use tr for rows and td or th for cells.",
    ],
    mistake: "Using a table for page layout.",
    remember: "table for data, not for layout.",
  },
  tr: {
    rules: ["A table row.", "Holds td and th cells."],
    mistake: "Putting text directly inside tr.",
    remember: "tr = row.",
  },
  th: {
    attrs: [
      ["colspan", "Cells to span across."],
      ["scope", "col or row: what it is a header for."],
    ],
    rules: [
      "A header cell, bold and centered by default.",
      "Helps screen readers.",
    ],
    mistake: "Using td for headings.",
    remember: "th = header cell.",
  },
  td: {
    attrs: [
      ["colspan", "Number of columns to span."],
      ["rowspan", "Number of rows to span."],
    ],
    rules: ["A normal data cell.", "Must be inside tr."],
    mistake: "Wrong number of cells in a row.",
    remember: "td = data cell.",
  },
  form: {
    attrs: [
      ["action", "Where the data is sent."],
      ["method", "GET or POST."],
      ["autocomplete", "on or off."],
    ],
    rules: ["Wraps the form controls.", "A submit button sends the data."],
    mistake:
      "Forgetting the name attribute on inputs, so their data is not sent.",
    remember: "form collects and sends data.",
  },
  input: {
    attrs: [
      ["type", "text, email, password, number, checkbox, radio, date..."],
      ["name", "Name used when the data is sent."],
      ["placeholder", "Hint text."],
      ["required", "Must be filled."],
      ["value", "Starting value."],
    ],
    rules: [
      "It is a void element.",
      "The type attribute changes how it behaves.",
    ],
    mistake: "Missing name, or no label connected to it.",
    remember: "input + type + name.",
  },
  label: {
    attrs: [["for", "The id of the input it describes."]],
    rules: [
      "Gives an input a text name.",
      "Clicking the label focuses the input.",
    ],
    mistake: "A for value that does not match the input id.",
    remember: "label for = input id.",
  },
  button: {
    attrs: [
      ["type", "submit, button or reset."],
      ["disabled", "Turns the button off."],
    ],
    rules: [
      "Inside a form, the default type is submit.",
      "Can hold text or icons.",
    ],
    mistake: 'Not setting type="button" for buttons that should not submit.',
    remember: "Set the type every time.",
  },
  select: {
    attrs: [
      ["name", "Name used when the data is sent."],
      ["multiple", "Allow several choices."],
    ],
    rules: ["A drop-down list.", "Each choice is an option element."],
    mistake: "Forgetting the value on option.",
    remember: "select holds options.",
  },
  textarea: {
    attrs: [
      ["rows / cols", "Visible size."],
      ["placeholder", "Hint text."],
      ["maxlength", "Maximum characters."],
      ["required", "Must be filled."],
    ],
    rules: [
      "A multi-line text box.",
      "The starting text goes between the tags.",
    ],
    mistake: "Using input for long text.",
    remember: "textarea for long text.",
  },
  header: {
    rules: [
      "Introductory content for a page or section.",
      "Often holds the logo, title and navigation.",
    ],
    mistake:
      "Thinking there can be only one: sections can have their own header.",
    remember: "header = the top part.",
  },
  nav: {
    rules: [
      "A group of main navigation links.",
      "Not every list of links needs nav.",
    ],
    mistake: "Wrapping every link group in nav.",
    remember: "nav = main menu.",
  },
  main: {
    rules: ["The main content of the page.", "Only one per page."],
    mistake: "Putting the header or footer inside main.",
    remember: "main = the page's core.",
  },
  section: {
    rules: [
      "A themed group of content, usually with a heading.",
      "Better than div when the content has a topic.",
    ],
    mistake: "Using section with no heading.",
    remember: "section = a topic.",
  },
  article: {
    rules: [
      "Content that stands on its own, like a blog post.",
      "Could be shared or reused alone.",
    ],
    mistake: "Using article for ordinary layout boxes.",
    remember: "article = self-contained.",
  },
  aside: {
    rules: [
      "Content related to, but separate from, the main content.",
      "Often a sidebar.",
    ],
    mistake: "Putting main content inside aside.",
    remember: "aside = side note.",
  },
  footer: {
    rules: [
      "Closing content for a page or section.",
      "Often holds copyright and links.",
    ],
    mistake: "Putting the main content inside footer.",
    remember: "footer = the bottom part.",
  },
};

["h2", "h3", "h4", "h5", "h6"].forEach((h) => (html[h] = html.h1));

export default { html };
