import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/jsTags";

const varTypes = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>let vs const vs var</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>const and let (use these)</h4>
        <p>
          const is for values that never change. let is for values that will
          change later.
          <br />
          <code>{'const name = "Ali"; let score = 0;'}</code>
        </p>
      </div>
      <div>
        <h4>var (old way)</h4>
        <p>
          It works, but it can cause confusing bugs. Avoid it in new code.
          <br />
          <code>{"var old = 1;"}</code>
        </p>
      </div>
    </div>
  </div>
);

function JsGuide() {
  return (
    <Guide
      id="javascript"
      title="JavaScript"
      accent="Topics Guide"
      tag="LEARN JAVASCRIPT"
      unit="topics"
      lead="The most important JavaScript topics used on almost every website: what each one does, where it is used and how to write it. Run the examples, type the code yourself and mark each topic as learned."
      starter={starter}
      starterTitle="Add JavaScript to a Page"
      starterText="Link your script at the end of the body with defer. Your code goes inside app.js."
      starterLang="HTML"
      extra={varTypes}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default JsGuide;
