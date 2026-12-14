# Offline fixture checks
Run python tests/poag54_reference.py -v (Python 3.9+).
Local run: 12 unittest cases passed, including substitution subtests. Source SHA-256 from local run: 7effb5f5230cd8c834f3f8e631d41c6e77b1de7a19a29a60cb9cec520275e445.
These checks compare synthetic expected evidence with an envelope. They do not validate signatures, identity issuance, independent verifier trust, durable replay or revocation, evidence contents, concurrency, authorization at execution, or live runtime parity. No provider or settlement enabled. A structural PASS is not an agency proof or an authorization.
