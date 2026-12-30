# Legal and compliance checklist (owner actions)
 
This checklist is general information, not legal advice. Have a Kenyan lawyer review the policies before launch.
 
## Before going live
- [ ] Fill in `BUSINESS` in `js/data.js`: registered business name, registration number, physical address, ODPC registration number (if registered). Empty values are not shown.
- [ ] Check with the Office of the Data Protection Commissioner (www.odpc.go.ke) whether you must register as a data controller or processor. Registration depends on size and on the kind of data handled.
- [ ] Review the defaults in the Privacy Policy (24-month retention of unsuccessful enquiries) and Refund Policy (14-day fix window, 30-day support notice, refund timings). Change them to match what you really do.
- [ ] Replace the placeholder prices in `PRODUCTS` (`js/data.js`) with real starting prices.
- [ ] Replace "Full Name" in the management team with real people, or hide the section until you can.
- [ ] Add real project pictures (`work-N`). Do not show stock photos as if they were your projects.
- [ ] Get written permission from clients (church, school, others) and from partners (e.g. TechMunga Computers) before showing their names, logos or live systems.
- [ ] Confirm every description in "Our Work" is accurate. BizYangu OS and County Financial Database are described as concepts.
- [ ] Check you own or may use every image: the logo, hero illustration, partner logos and any stock photos (Unsplash licence terms apply).
 
- [ ] Add your real Facebook, Instagram and X page links to `SOCIAL` in `js/data.js`, and confirm the WhatsApp number is the one customers should use.
- [ ] The chat assistant repeats the prices in `PRODUCTS`, so make sure they are correct.
 
## Separate systems
The live systems you link to (for example Church Flow) collect their own personal data. They need their own privacy notice, secure login handling and, where they hold sensitive data such as religious affiliation or children's records, extra care under the Data Protection Act.
 
## If you add analytics, ads, maps, videos or chat widgets
Ask for consent before loading them, update the Cookie Policy and Privacy Policy, and add them to the security policy in `index.html`.
 
