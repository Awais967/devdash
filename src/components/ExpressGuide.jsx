import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/expressTags";

const nodeVsExpress = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>Plain Node.js vs Express</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>Plain Node.js</h4>
        <p>
          You check the address and method by hand inside one big function.
          <br />
          <code>{'if (req.url === "/about") { ... }'}</code>
        </p>
      </div>
      <div>
        <h4>Express</h4>
        <p>
          One short line per route, with built-in tools for JSON, files and
          errors.
          <br />
          <code>{'app.get("/about", (req, res) => { ... })'}</code>
        </p>
      </div>
    </div>
  </div>
);

function ExpressGuide() {
  return (
    <Guide
      id="express"
      title="Express"
      accent="Topics Guide"
      tag="LEARN EXPRESS"
      unit="topics"
      lead="The most important Express topics used to build web servers and REST APIs: what each one does, where it is used and how to write it. Read the examples, type the code yourself and mark each topic as learned."
      starter={starter}
      starterTitle="Your First Express Server"
      starterText="Install Express with npm install express, save this as app.js and run it with node app.js."
      starterLang="JavaScript"
      extra={nodeVsExpress}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default ExpressGuide;
