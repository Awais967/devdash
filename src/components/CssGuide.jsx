import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/cssTags";

const threeWays = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>3 Ways to Add CSS</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>External file (best)</h4>
        <p>
          Write CSS in a separate file and connect it with a link tag.
          <br />
          <code>{'<link rel="stylesheet" href="style.css" />'}</code>
        </p>
      </div>
      <div>
        <h4>Style tag and inline style</h4>
        <p>
          A style tag inside the head, or a style attribute on one element.
          <br />
          <code>{'<p style="color:red">Hello</p>'}</code>
        </p>
      </div>
    </div>
  </div>
);

function CssGuide() {
  return (
    <Guide
      id="css"
      title="CSS"
      accent="Properties Guide"
      tag="LEARN CSS"
      unit="properties"
      lead="The most important CSS selectors and properties used on almost every website: what each one does, where it is used and how to write it. Try the examples, copy the code and mark each one as learned."
      starter={starter}
      starterTitle="Link Your CSS File"
      starterText="Every styled page connects to a CSS file like this. Copy it as the base of your projects."
      starterLang="HTML"
      extra={threeWays}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default CssGuide;
