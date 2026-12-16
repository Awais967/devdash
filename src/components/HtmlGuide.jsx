import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/htmlTags";

const blockInline = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>Block vs Inline</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>Block elements</h4>
        <p>
          Start on a new line and take the full width.
          <br />
          <code>div, p, h1-h6, ul, ol, section, header, footer, form</code>
        </p>
      </div>
      <div>
        <h4>Inline elements</h4>
        <p>
          Stay in the same line and take only the space they need.
          <br />
          <code>span, a, strong, em, img, button, input</code>
        </p>
      </div>
    </div>
  </div>
);

function HtmlGuide() {
  return (
    <Guide
      id="html"
      title="HTML"
      accent="Tags Guide"
      tag="LEARN HTML"
      unit="tags"
      lead="The most important HTML tags used on almost every website: what each one does, where it is used and how to write it. Try the examples, copy the code and mark each tag as learned."
      starter={starter}
      starterTitle="Starter Template"
      starterText="Every HTML page starts like this. Copy it as the base of your projects."
      starterLang="HTML"
      extra={blockInline}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default HtmlGuide;
