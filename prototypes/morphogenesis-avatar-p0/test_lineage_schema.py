import json, pathlib, unittest
from jsonschema import Draft202012Validator, FormatChecker

SCHEMA = pathlib.Path(__file__).resolve().parents[2] / "schemas" / "agent-entity-lineage-v1.schema.json"
class LineageShapeTests(unittest.TestCase):
    def test_shapes(self):
        schema=json.loads(SCHEMA.read_text())
        Draft202012Validator.check_schema(schema)
        v=Draft202012Validator(schema, format_checker=FormatChecker())
        b={"lineage_id":"L","agent_entity_id":"A","generation":1,"progenitor":{"kind":"generative_matrix","id":"M"},"ancestry_path":["M"],"blueprint_ref":"B","lifecycle_state":"genesis","birth_admission":None,"inheritance":{k:False for k in ["credentials_inherited","assets_inherited","mandates_inherited","permissions_inherited","reputation_inherited"]},"recorded_at":"2026-12-09T00:00:00Z"}
        b["inheritance"]["knowledge_refs"]=[]
        ad={"admitted_at":b["recorded_at"],"authorization_ref":"a","containment_ref":"c","credential_ref":"e"}
        child={"generation":2,"progenitor":{"kind":"agent_entity","id":"P"},"ancestry_path":["M","P"]}
        cases=[("seed",{},True),("birth missing admission",{"lifecycle_state":"birth"},False),("seed with admission",{"birth_admission":ad},False),("birth shape only",{"lifecycle_state":"birth","birth_admission":ad},True),("duplicate ancestry",{"ancestry_path":["M","M"]},False),("root generation mismatch",{"generation":999},False),("child missing proposal",child,False),("child shape",dict(child,creation_proposal_ref="proposal"),True),("inherited reputation",{"inheritance":dict(b["inheritance"],reputation_inherited=True)},False)]
        for name, patch, expected in cases:
            with self.subTest(name=name):
                self.assertEqual(v.is_valid(dict(b,**patch)),expected)
if __name__=="__main__": unittest.main()
