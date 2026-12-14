"""Offline PoAg-54 structural/binding checks; NOT an authorization or settlement engine."""
import hashlib
import json
import re
import unittest

FIELDS = {'version', 'agent_id', 'mission_id', 'authorization_id', 'nonce',
          'action_sha256', 'result_sha256', 'evidence_sha256', 'verifier_id',
          'compute_class', 'executed_at', 'expires_at'}
DIGESTS = ('action_sha256', 'result_sha256', 'evidence_sha256')
CLASSES = {'classical', 'classical_simulation', 'quantum_inspired', 'physical_quantum'}


def check(receipt, expected, *, revoked, seen, now):
    """Compare against trusted fixture expectations. No signature or atomic replay store."""
    if type(receipt) is not dict or set(receipt) != FIELDS:
        return False
    if type(expected) is not dict or set(expected) != FIELDS:
        return False
    if any(type(receipt[k]) is not str or not receipt[k] or len(receipt[k]) > 256
           for k in FIELDS - {'executed_at', 'expires_at'}):
        return False
    if receipt['version'] != 'poag54-p0' or receipt['compute_class'] not in CLASSES:
        return False
    if any(not re.fullmatch(r'[0-9a-f]{64}', receipt[k]) for k in DIGESTS):
        return False
    if any(type(x) is not int or x < 0 for x in (now, receipt['executed_at'], receipt['expires_at'])):
        return False
    if not receipt['executed_at'] <= now < receipt['expires_at']:
        return False
    if receipt['agent_id'] == receipt['verifier_id']:
        return False
    if receipt['authorization_id'] in revoked or receipt['nonce'] in seen:
        return False
    return receipt == expected


class Tests(unittest.TestCase):
    def setUp(self):
        self.r = dict(version='poag54-p0', agent_id='agent-a', mission_id='mission-a',
                      authorization_id='auth-a', nonce='nonce-a', action_sha256='a'*64,
                      result_sha256='b'*64, evidence_sha256='c'*64, verifier_id='verifier-b',
                      compute_class='classical', executed_at=10, expires_at=20)

    def check(self, r=None, **kw):
        return check(self.r if r is None else r, self.r,
                     **({'revoked': set(), 'seen': set(), 'now': 15} | kw))

    def test_valid_fixture(self): self.assertTrue(self.check())
    def test_missing(self): self.assertFalse(self.check({}))
    def test_extra(self): self.assertFalse(self.check(dict(self.r, authority=True)))
    def test_expired(self): self.assertFalse(self.check(now=20))
    def test_future(self): self.assertFalse(self.check(now=9))
    def test_revoked(self): self.assertFalse(self.check(revoked={'auth-a'}))
    def test_replayed(self): self.assertFalse(self.check(seen={'nonce-a'}))
    def test_substitution(self):
        for key in ('agent_id', 'mission_id', 'authorization_id', 'nonce', 'verifier_id', 'compute_class', *DIGESTS):
            with self.subTest(key=key):
                value = 'd'*64 if key in DIGESTS else ('physical_quantum' if key == 'compute_class' else 'other')
                self.assertFalse(self.check(dict(self.r, **{key: value})))
    def test_self_verifier(self):
        self.r['verifier_id'] = self.r['agent_id']
        self.assertFalse(self.check())
    def test_boolean_time(self):
        self.r['executed_at'] = True
        self.assertFalse(self.check())
    def test_invalid_digest(self):
        self.r['result_sha256'] = 'not-a-digest'
        self.assertFalse(self.check())
    def test_unknown_compute(self):
        self.r['compute_class'] = 'magic'
        self.assertFalse(self.check())


if __name__ == '__main__':
    unittest.main()
