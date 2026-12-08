# Brandpakke – AI Automation Greenland

Offentlig, minimal brandpakke. Mappen er versionsstyret i dette repo, og alt her er offentligt tilgængeligt.
Retningslinjer for brug af brandet ligger i AIAG's interne dokumentation, ikke her.

| Fil | Indhold |
| --- | --- |
| `logo.svg` | Logoet (rundt mærke), identisk med `/logo.svg` |
| `logo-mono.svg` | Monokromt mærke i mørkeblå `#0a2a43` på transparent |
| `logo-256.png`, `logo-96.png` | Mærket som PNG, transparent baggrund |
| `wordmark-light.png` | Mærke + navn med hvid tekst – til mørke flader |
| `wordmark-dark.png` | Mærke + navn med mørkeblå tekst – til lyse flader |
| `tokens.json` | Design tokens (farver, typografi, afstande, radier) fra `site.css` |
| `company.json` | Firmaoplysninger, som de står offentligt på hjemmesiden |
| `email-signature.html`, `email-signature.txt` | E-mailsignatur (HTML og ren tekst) |

CRM, n8n og andre systemer må hente filerne direkte fra
`https://aiautomationgreenland.dk/brand/…` (fx `https://aiautomationgreenland.dk/brand/company.json`).

Filerne har et `version`-felt (JSON). Ændringer i priser, juridiske oplysninger, logo og farver
kræver Tobias' godkendelse, jf. `CLAUDE.md`. `robots.txt` beder søgemaskiner om ikke at crawle mappen. Det er ikke en garanti mod indeksering,
hvis andre sider linker til filerne.

## Farvenote: link i e-mailsignaturen

Signaturens linkfarve (`email-link`, `#2a7cb2`) har kontrast 4,5:1 på hvid og ca. 3,7:1 på mørk baggrund.
Det er et bevidst kompromis, da ingen farve kan nå 4,5:1 på både lys og mørk baggrund.
Mailprogrammer justerer desuden ofte selv farverne i mørk tilstand.
