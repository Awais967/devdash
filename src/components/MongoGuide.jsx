import Guide from "./RefGuide";
import { starter, categories, mistakes, practice } from "../Data/mongoTags";

const sqlVsMongo = (
  <div className="hg-card">
    <div className="hg-card-head">
      <h3>MongoDB vs a Normal SQL Database</h3>
    </div>
    <div className="hg-two">
      <div>
        <h4>SQL database (MySQL)</h4>
        <p>
          Data lives in tables with fixed columns and rows.
          <br />
          <code>{"table  ->  row  ->  column"}</code>
        </p>
      </div>
      <div>
        <h4>MongoDB</h4>
        <p>
          Data lives in collections of flexible documents that look like
          JavaScript objects.
          <br />
          <code>{"collection  ->  document  ->  field"}</code>
        </p>
      </div>
    </div>
  </div>
);

function MongoGuide() {
  return (
    <Guide
      id="mongodb"
      title="MongoDB"
      accent="Topics Guide"
      tag="LEARN MONGODB"
      unit="topics"
      lead="The most important MongoDB topics used to store and search data in real apps: what each one does, where it is used and how to write it. Read the examples, type the code yourself and mark each topic as learned."
      starter={starter}
      starterTitle="Your First Commands"
      starterText="Open the terminal, start the shell with mongosh and run these commands to create a database and save your first document."
      starterLang="mongosh"
      extra={sqlVsMongo}
      categories={categories}
      mistakes={mistakes}
      practice={practice}
    />
  );
}

export default MongoGuide;
