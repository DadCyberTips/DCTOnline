/* Settings for the sample on dadcybertips.com. Harbor & Pine Supply is made up. */
window.SITE_CONFIG = {
  "company": "Harbor & Pine Supply",
  "emailDomain": "harborpine.example",
  "logo": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iOCIgZmlsbD0iIzFGNUI0NSIvPjxwYXRoIGQ9Ik0yNCA3bDkgMTJoLTVsNyA5SDEzbDctOWgtNXoiIGZpbGw9IiNGM0VCRDgiLz48cGF0aCBkPSJNOCAzNXE0LTQgOCAwdDggMCA4IDAgOCAwIiBzdHJva2U9IiNGMEE5M0IiIHN0cm9rZS13aWR0aD0iMy41IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=",
  "modules": ["finance", "it", "hr"],
  "hiddenScenarios": {},
  "customScenarios": [{
    "id": "sample-1", "target": "general", "v": "scam", "type": "email", "who": "f", "external": false,
    "name": "Fake warehouse closure notice", "place": "Work laptop, email",
    "ctx": "Snow is in the forecast. {first} sees this just before leaving for work.",
    "fromName": "Harbor & Pine Operations", "fromAddress": "[[closures@{slug}-alerts.com]]",
    "subject": "Warehouse closed today: confirm your status",
    "body": "Hi team,\n\nAll sites are closed today because of weather. [[Confirm within 30 minutes or today will count as an unpaid absence.]]\n\n[[Sign in with your work password to confirm]]\n\nOperations",
    "flags": [
      {"cat": "sender", "label": "Not a company address", "why": "Real notices come from harborpine.example. This address just borrows the company name."},
      {"cat": "urgency", "label": "A 30-minute threat", "why": "Losing pay is meant to make you act before you think."},
      {"cat": "data", "label": "Asks for your password", "why": "You never need to give a password to confirm a closure."}
    ],
    "do": "Don't sign in. Check the company's normal closure line or ask your manager, then report the email."
  }]
};
