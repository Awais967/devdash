import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/nodeTags";

const nodeVsBrowser = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>Node.js vs Browser JavaScript</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>In the browser</h4>
        <p>
          JavaScript changes the page: buttons, clicks and the DOM. It cannot
          read files on your computer.
          <br />
          <code>{"document.getElementById(...)"}</code>
        </p>
      </div>
      <div>
        <h4>In Node.js</h4>
        <p>
          JavaScript runs on your computer or a server: files, databases and web
          servers. There is no page or DOM.
          <br />
          <code>{'require("fs")'}</code>
        </p>
      </div>
    </div>
  </div>
);

function NodeGuide() {
  return (
    <Guide
      id="node"
      title="Node.js"
      accent="Topics Guide"
      tag="LEARN NODE.JS"
      unit="topics"
      lead="The most important Node.js topics used to build servers and tools: what each one does, where it is used and how to write it. Read the examples, type the code yourself and mark each topic as learned."
      starter={starter}
      starterTitle="Your First Node File"
      starterText="Create a file called app.js, paste this code and run it in the terminal with node app.js."
      starterLang="JavaScript"
      extra={nodeVsBrowser}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default NodeGuide;
