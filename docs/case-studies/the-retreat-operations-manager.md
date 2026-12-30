# The Retreat Operations Manager

Status: DRAFT for Gourav's review. Not published. Pairs with [the-retreat-cottage.md](the-retreat-cottage.md).

## Notes (not part of the page)

**Confirm before publishing**

1. Engagement: same answer as The Retreat Cottage.
2. Which travel sites are connected today? The code mentions Goibibo and MakeMyTrip. The text says "travel sites" until you confirm the names.
3. Is the scheduled calendar import running? The function exists, but its schedule is not in the repository, so the text does not say how often it runs.
4. Anything staff say has become easier. Ask before quoting anyone.

**Where each statement comes from** (public repository `gouravkashiv7/the-retreat-operations-manager`, commit `1b67d70`)

| Statement | Source |
| --- | --- |
| Tracked by hand before; used for daily operations now | Existing project page |
| One database shared with the guest website | Existing project page; both apps use the same Supabase project |
| Calendar shows own and outside bookings | `src/features/calendar/CalendarBox.jsx`, `useExternalAvailability.js` |
| Block or open a day from the calendar; booked days refuse | `handleDayClick` in `CalendarBox.jsx`, `createBlock` in `src/services/apiBookings.js` |
| Calendar links in and out for each room | `src/features/calendar/CalendarSyncSettings.jsx`, `supabase/functions/ical` |
| Placeholder entries skipped, loops avoided, checkout dates corrected | Commits of 11 April 2026; `supabase/functions/sync-external-bookings` |
| Check-in, check-out, payments, orders, menu, receipts | `src/features/check-in-out`, `bookings`, `orders`, `menu`; `BookingReceipt.jsx` |

**Do not claim** that the app stops every double booking, or that calendars update instantly.

## Text to paste

```text
Who needed it:
The staff of The Retreat Cottage, a small place to stay near Kasauli. They look after bookings, arrivals, rooms and meals.

How it worked before:
Bookings came from the property's own site and from travel sites. Staff tracked availability, guests and meal orders by hand.

What we had to work with:
The travel sites offered calendar feeds and nothing more. A feed says which dates are taken. It does not send a message the moment something changes, and each site writes its feed a little differently.

What we recommended and why:
We recommended one staff app that uses the same booking records as the guest website, with outside calendars shown beside them. Staff can then answer "is this room free?" by looking in one place.

What we built:
- A calendar for each room showing direct bookings, blocked days and dates taken on connected travel sites.
- Blocking a day straight from the calendar to take a room off sale. A day that already has a booking cannot be blocked by mistake.
- A calendar link for each room, so travel sites can read the property's own bookings.
- Booking, check-in, check-out and payment records.
- Food orders, a guest menu, and receipts as PDF files.
- A dashboard of recent bookings, stays and sales.

What we left out:
The app does not change bookings on the travel sites. It reads their calendars and shares its own. Staff still manage each travel site booking on that site.

What changed:
The app is live and used for daily operations. The guest side of the same system is The Retreat Cottage, which has its own page among our projects.

What we learned:
Calendar feeds need more care than they first appear to. Some entries were placeholders, not real bookings. Dates we sent out could come back to us as if they were new. Checkout dates could shift by a day because of time zones. We fixed each of these after connecting real calendars, so we now allow time for that stage in any project that depends on another company's feed.
```
