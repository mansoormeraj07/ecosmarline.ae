<?php
/**
 * PRIVATE settings for the enquiry form.
 * Copy to:  /home/<cpanel-user>/.ecosmartline/config.php   (OUTSIDE public_html)
 * Permissions: chmod 600. Never commit the real file to GitHub.
 */
return [
    // Where enquiries are delivered.
    'to' => ['info@ecopergola.ae', 'info@ecosmartline.com'],

    // Authenticated SMTP (recommended). Leave 'host' empty to fall back to the server's mail().
    'smtp' => [
        'host' => 'mail.ecosmartline.ae',      // or the host shown in cPanel > Email Accounts > Connect Devices
        'port' => 465,                          // 465 = SSL/TLS, 587 = STARTTLS
        'secure' => 'ssl',                      // 'ssl' for 465, 'tls' for 587
        'user' => 'no-reply@ecosmartline.ae',   // full mailbox address
        'pass' => 'CHANGE_ME',                  // mailbox password (set on the server only)
        'from' => 'no-reply@ecosmartline.ae',   // must be the authenticated mailbox or an allowed alias
        'from_name' => 'Eco Smart Line Website',
    ],

    // Spam/rate-limit state and a backup copy of every enquiry (JSON lines). Outside the web root.
    'storage' => __DIR__ . '/storage',

    // Hosts allowed to post the form.
    'allowed_hosts' => ['ecosmartline.ae', 'www.ecosmartline.ae'],
];
