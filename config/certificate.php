<?php

/*
| Signatory block printed on structural-stability certificates
| (resources/views/certificates/pdf.blade.php).
|
| The engineer's personal PEC registration carries over; the company PEC
| licence and the company stamp must be EXA's own, so they are left blank
| until supplied. Set CERT_PEC_LICENSE in .env, and drop EXA's stamp image
| at public/certificate/stamp.png — it is printed automatically when present.
*/

return [
    'engineer_name'  => env('CERT_ENGINEER_NAME', 'Engineer Muhammad Faheem Kamal'),
    'qualification'  => env('CERT_ENGINEER_QUALIFICATION', 'B.Sc. Civil Engineering'),
    'pec_number'     => env('CERT_ENGINEER_PEC', 'PEC No. CIVIL/43054'),
    'company'        => env('CERT_COMPANY', 'Exa Engineering (Private) Limited'),
    'pec_license'    => env('CERT_PEC_LICENSE'),
];
