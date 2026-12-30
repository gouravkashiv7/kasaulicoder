# Blog 23 draft: What to Check Before a Website Goes Live

Status: DRAFT for Gourav's review. Not published. Nothing here has been added to the database.

## Fields for the admin form

- **title:** What to Check Before a Website Goes Live
- **slug:** `what-to-check-before-website-goes-live`
- **tagline:** The checks we run before, during and after a release, and ten you can do yourself without any technical knowledge.
- **description (SEO, 155 chars max):** A plain-English website launch checklist: ten checks any owner can do on a phone, plus what your developer should check before and after release.
- **writtenBy:** Gourav Kashiv
- **mainImageUrl:** `/blog-covers/what-to-check-before-website-goes-live.png` (1600x900, editable source is the `.svg` beside it)
- **status:** inactive until approved
- **Primary keyword:** website launch checklist
- **Secondary keywords:** what to check before website goes live, pre-launch website checklist, website testing before launch
- **Publish:** 1 March 2027 or later (links to post 20, which goes live on 8 February)

## Research notes (not part of the post)

One search on 30 December 2026: website launch checklists for small businesses. I read the search summary, not the full pages. Results came from Shopify, Fiverr, Hostinger, InMotion Hosting, Elementor and others, with roughly 13 to 57 items each.

**Gap this post fills:** a short list split between the owner and the developer, with real examples, including what happens when a release goes wrong.

**Where the statements about our work come from:**
- Tests, code checks and a full build before release: this website, Best eSIM Provider and OffersNudge. OffersNudge's and Best eSIM Provider's release scripts are private.
- Refusing to release a build that points at a developer's own computer: OffersNudge.
- Health check and automatic return to the old version: Best eSIM Provider. OffersNudge has the health check, but going back is a manual step.
- Browser tests on desktop and phone sizes, with accessibility checks: Best eSIM Provider.
- Scheduled articles tested with the clock moved forward: this website, 30 December 2026.
- Broken calendar: The Retreat Cottage.

**Confirm before publishing:**
1. The checks are not the same on every project, and the post says so. Do not change the wording to "every project".
2. You are happy to describe the OffersNudge and Best eSIM Provider safeguards in general terms. No server details are given.

---

## Post content (paste this into the `content` field)

The contact form works on the developer's laptop. The site goes live, and for two weeks every enquiry goes nowhere. Nobody notices, because a missing enquiry makes no noise.

That is an imagined example, but most launch problems look like it. They are small, quiet and easy to catch if someone looks.

This post has two lists. The first is for you, the owner. The second is for whoever builds your site.

## Ten checks you can do yourself

You need a phone, a computer and about half an hour.

1. **Send a real enquiry.** Fill in the form as a customer would, then make sure the message reached the right person.
2. **Open the site on your phone, using mobile data.** Your office Wi-Fi hides a slow page.
3. **Tap every phone number, email address and map link.**
4. **Click every item in the menu and the footer.**
5. **Read the prices, hours and address aloud.** You notice mistakes when you hear them.
6. **Look for leftover sample text** and photos that are not yours.
7. **Type a wrong address,** such as yoursite.com/abc. You should see a helpful "not found" page.
8. **Share the link with yourself on WhatsApp.** Check the title and picture that appear.
9. **Read the privacy policy.** It should describe your business and the data you really collect.
10. **Ask someone who has never seen the site** to find your price or book a visit. Watch without helping.

If you only have time for two, do the first and the last.

## What your developer should check before release

Our list changes with the project. A one-page site does not need what a booking system needs. These are the checks we come back to most.

### The rules still hold

An **automatic test** is a small program that checks one rule, such as "a guest cannot book a room that is taken". The tests run again after a change, so a fix in one place does not quietly break another.

On this website, Best eSIM Provider and OffersNudge, we run the tests, a check of the code and a full build before a release. If one fails, we fix it first.

### It is set up for the real world

A site in development often points at the developer's own computer. If that setting goes live, links and forms break for everyone else.

The release script for [OffersNudge](/projects/recent-projects/offersnudge) looks for this mistake and refuses to continue.

### It works on a small screen, and without a mouse

For [Best eSIM Provider](/projects/recent-projects/best-esim-provider), a program opens the finished site at desktop and phone sizes and goes through the main journeys. It also looks for accessibility problems, such as text that is too faint to read.

A program cannot tell you that a page is confusing. A person still has to look.

### It behaves when something else fails

Ask what happens when a connected service is down. On a booking site we built, a travel calendar that cannot be read must never look like an empty one. We explain why in [how to avoid double bookings](/blogs/avoid-double-bookings-website-and-travel-sites).

### It behaves on another day

Some features depend on the date. This blog can hold an article until its publishing day. Before relying on that, we ran a copy of the site with its clock moved forward and watched the article appear.

Offers that expire, reminders and bookings deserve the same treatment.

## What happens during the release

Before you launch, ask one question: **if this goes wrong, how do we go back?**

There should be a clear answer. On Best eSIM Provider, the new version is prepared beside the old one while visitors keep using the site. After the switch, the server checks that pages open. If they do not, it puts the old version back.

A small site does not need all of that. It does need a copy of the last working version, and someone who knows how to restore it.

Choose the time with care too. A quiet weekday morning is better than Friday evening, because people are around to fix things.

## What to check in the first hour

Passing every test on a developer's computer does not prove that the live site works. Open the real address and check again:

- The home page and your most important page open.
- The form delivers a message.
- The padlock or "secure" sign shows in the browser.
- Pages that should be private ask for a login.
- Old links still work, if you replaced an older site.
- Search engines are allowed to read the site. Development sites often block them, and the block can be left on by mistake.

Look again the next day. Some pages are stored for a while to make them faster, so an old copy can hide a problem.

## Questions to ask your developer

1. What do you check before every release?
2. How will we know if the site stops working?
3. How do we go back to the previous version, and how long does it take?
4. Is there a backup of our data, and has anyone tried restoring it?
5. Who do I contact in the first week?

## Frequently asked questions

### Do small websites need all this?

No. For a single page, the ten owner checks and the first-hour list cover most of it. Add more when the site takes bookings, payments or logins.

### Can testing promise there will be no bugs?

No. Testing finds many problems before your customers do. A way to go back limits the damage from the ones it misses.

### Should these checks be repeated after launch?

Yes, after every change, even a small one. Send a test enquiry once a month as well.

## The takeaway

Send yourself a real enquiry, open the site on a phone, and know how to go back. Those three habits will protect you from many bad launches.

**Launching soon, or worried about a site that is already live?** See our [cloud and technical support](/services/cloud-support), or [ask us to take a look](/contact).

*Written by Gourav Kashiv, KasauliCoder.*
