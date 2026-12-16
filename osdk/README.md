<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-legal-aid-wasm-guest — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-aid-wasm-guest-v1`
- **Display Name**: Chigiri Legal Aid Intake Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `chigiriLegalAidGuestToRepositoryAnchor` -> `gov.RepositoryAnchor`, `chigiriLegalAidGuestToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IntakeRequest` (PK: `entityId`) — A free legal-aid intake submission evaluated by the WASM guest component against constitutional gates G14/G15/G16.
- `LegalAidMatter` (PK: `entityId`) — An asserted legal aid matter quad in the kotoba EAVT graph, created only after all constitutional gates pass.
- `JurisdictionPolicy` (PK: `entityId`) — Policy record governing whether a jurisdiction is enabled for legal aid intake, including verification requirements.
- `SupervisingAttorney` (PK: `entityId`) — A licensed attorney who supervises legal aid matters within a jurisdiction, required by gate G16.
- `WasmGuestComponent` (PK: `entityId`) — A kotoba WASM Component (wasm32-wasip2) that runs inside the kotoba node, enforcing constitutional gates and asserting legal aid matters via the KQE host ABI.
- `ConstitutionalGate` (PK: `entityId`) — A named constitutional gate (G14, G15, G16) enforced in WASM during intake evaluation.
