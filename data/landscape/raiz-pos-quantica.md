# raiz-pos-quantica: PQC retrofit for grid field devices (landscape)

Research date 2026-11-28. Claims without a URL are marked "unverified".

## 1. Who already does it or something close
- **SEALSQ**: QS7001 secure chip, ML-KEM and ML-DSA in silicon, RISC-V core ~73 MHz, secure boot/root of trust, aimed at IoT/energy endpoints. https://www.globenewswire.com/news-release/2025/10/20/3169370/0/en/SEALSQ-Unveils-Industry-s-First-Hardware-Embedded-Post-Quantum-Chip-at-Q-AI-2025-Conference-in-New-York.html
- **Landis+Gyr x SEALSQ**: PKI certificates injected at manufacture (North America); Landis+Gyr "will evaluate hardware capabilities", so no PQC meter shipped yet. https://blog.landisgyr.com/en/us/the-quantum-risk-why-utilities-must-act-now-to-secure-the-grid ; https://www.sealsq.com/sealsq-blog/the-quantum-risk-securing-the-grid-in-the-post-quantum-era
- **Sitehop SAFEcore Edge** (May 2026): compact PQC encryptor for OT networks, i.e. a bump-in-the-wire box, the closest to the idea. https://thequantuminsider.com/2026/05/18/sitehop-post-quantum-encryption-pqc-device/
- **PQShield**: IP and commentary on PQC for smart meters; no grid product found. https://pqshield.com/?p=8227
- **Hitachi Energy**: only a QKD trial with Verbund/ID Quantique (not PQC). No PQC relay announcement found for Siemens Energy, SEL, GE Vernova, Schneider, Itron or SandboxAQ (unverified: absence of evidence from web search only).
- Brazil: no PQC-for-grid company found.

## 2. Who is planning
- NIST IR 8547 final (Oct 2026): quantum-vulnerable public-key crypto deprecated after 2030, disallowed after 2035. https://nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography
- EU roadmap (NIS Cooperation Group, June 2025): pilots by end 2026, high-risk/critical infrastructure by 2030, rest by 2035; non-binding. https://www.keyfactor.com/blog/the-clock-is-ticking-key-takeaways-from-the-eus-new-post-quantum-cryptography-roadmap/
- CISA PQC product-category guidance (Jan 2026) lists OT/grid components with decades-long lifecycles. https://arqitgroup.com/resources/blog/cisas-pqc-product-categories-progress-gaps-and-the-hard-work-ahead
- EPRI report "Post Quantum Cryptography in Operational Technology" (2023, contents not read). https://restservice.epri.com/publicdownload/000000003002027693/0/Product
- US Quantum-GUARD Act (bill, status unconfirmed) would direct FERC on PQC in OT. https://cyberscoop.com/quantum-guard-act-electric-grid-cybersecurity/
- Siemens (Steffen Fries, Sept 2025): IEC 62351 PQC work "started, needs refinement" (secondary summary; slide text could not be read directly). https://www.itu.int/en/ITU-T/Workshops-and-Seminars/2025/0509/Documents/Steffen%20Fries.pdf
- Brazil: ANEEL REN 964/2021 (in force 2022-07-01) requires a board-approved cyber policy; ONS routine RO-CB.BR.01 sets controls for the ARCiber environment. Neither mentions PQC in anything I found. https://www.mattosfilho.com.br/unico/aneel-politica-seguranca-cibernetica/ ; https://tozzinifreire.com.br/assets/conteudo/uploads/seguranca-cibernetica-62b4ca64dcfe3.pdf

## 3. Reviewer's question: why isn't a software update enough?
Plain version: a device trusts its firmware because a signature is checked at power-on by code that cannot be changed.
- **Where the algorithm lives**: boot ROM (mask, unchangeable), one-time-programmable fuses holding the hash of the trusted RSA/ECDSA public key, and secure elements or crypto accelerators that implement only RSA/ECC in hardware. Firmware cannot change any of these. If the root of trust only understands RSA, a new PQC signature cannot be verified at boot, and a firmware-only "fix" would be verified by the very RSA that a quantum computer breaks. (General engineering; unverified by a single source here.)
- **Size**: ECDSA P-256 signature is 64 bytes, RSA-2048 256 bytes. ML-DSA-44 is about 2.4 KB signature and 1.3 KB public key; ML-KEM-768 about 1.1 KB key and ciphertext (FIPS 203/204 values from memory, unverified here; check https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf). That is 20-40x larger.
- **Real-time**: GOOSE trip messages have a ~3 ms budget; a 2026 paper says memory-heavy PQC threatens substation determinism. https://eprint.iacr.org/2026/2384 Thales slides suggest PQC protects key distribution, not per-frame GOOSE/SV signing (secondary, via search summary).
- **Protocols**: PQC editions of IEC 62351, OPC UA profiles and DNP3-SA were not yet published per that Thales deck (unverified primary).
- **Lifetimes**: smart meters 10-20 years (https://www.ineltek.com/en/sealsq-qs7001-pqc-ready/); relays and RTUs commonly 15-30 years (unverified).
- **What CAN be updated by firmware**: devices whose root of trust is a re-programmable or software-verified chain, or which have spare CPU/flash and a general-purpose MCU or FPGA; TLS/VPN gateways and IT-class gateways (hybrid ML-KEM key exchange is already deployed in TLS; Sandia measured 0.29-0.43 ms handshake overhead on 256 B DNP3 traffic, https://energy.sandia.gov/app/uploads/sites/273/2026/05/12_Encryption-Effects-in-Short-Range-Communications.pdf). Which relay models qualify is vendor-specific and unpublished. Hardware-based chips are the argument SEALSQ itself makes ("software updates alone won't solve it", sealsq blog above), so treat it as partly vendor-interested.
- **Viability**: bump-in-the-wire is technically sound for confidentiality and authentication of links; it does not fix boot-time firmware verification, which needs a new daughterboard that the OEM must accept (warranty, certification, protection-relay type tests).

## 4. Gap
Unserved: a brownfield retrofit kit for installed relays/meters from several OEMs. But OEMs control boards, firmware and certification; retrofits by a third party face access and liability walls. Sitehop-style encryptors and chip makers cover the link layer and new builds.

## 5. Verdict
Reshape: the physics argument is real (immutable roots of trust, 20-40x larger signatures, 3 ms budgets), but the daughterboard/re-signing part depends on OEM cooperation and may be a feature of incumbents. Narrow to a Brazil-first PQC inventory, risk-triage and bump-in-the-wire service for the 2030 critical-infrastructure window, partnering with OEMs and chip vendors.
