import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/reactTags";

const propsState = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>Props vs State</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>Props</h4>
        <p>
          Data passed into a component from its parent. A component can read its
          props but never change them.
          <br />
          <code>{'<Card title="Hello" />'}</code>
        </p>
      </div>
      <div>
        <h4>State</h4>
        <p>
          Data a component owns and remembers. When it changes, React updates
          the screen.
          <br />
          <code>{"const [count, setCount] = useState(0);"}</code>
        </p>
      </div>
    </div>
  </div>
);

function ReactGuide() {
  return (
    <Guide
      id="react"
      title="React"
      accent="Topics Guide"
      tag="LEARN REACT"
      unit="topics"
      lead="The most important React topics used in almost every app: what each one does, where it is used and how to write it. Run the examples, type the code yourself and mark each topic as learned."
      starter={starter}
      starterTitle="Start Your React App"
      starterText="This is the entry file of a React app. It puts your App component inside the root element of the page."
      starterLang="React (JSX)"
      extra={propsState}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default ReactGuide;
