"""P1 reference: validates the existing gtm.world_placement.v1 candidate envelope.
Not a canonical schema promotion; does not grant authority."""
import re
FIELDS=set("schema mode request_id nonce credential_ref credential_token mandate_id principal_id agent_id consent_ref anchor_ref observation_ref merchant_id campaign_id district_id placement_id billboard_id provider action amount_minor disclosure_label".split())
def validate(r):
    if not isinstance(r,dict) or set(r)!=FIELDS:return "SCHEMA_FIELDS"
    if r["schema"]!="gtm.world_placement.v1" or r["mode"]!="SYNTHETIC_OFFLINE":return "MODE_OR_SCHEMA"
    for key in FIELDS-{"amount_minor"}:
        if not isinstance(r[key],str) or not re.fullmatch(r"[A-Za-z0-9_.:-]{1,128}",r[key]):return "SCHEMA_TYPE"
    if type(r["amount_minor"]) is not int or not 0<=r["amount_minor"]<=1000000:return "SCHEMA_AMOUNT"
    return None
