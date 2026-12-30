# The Retreat Cottage

Status: DRAFT for Gourav's review. Not published. Pairs with [the-retreat-operations-manager.md](the-retreat-operations-manager.md).

## Notes (not part of the page)

**Confirmed by Gourav, 30 December 2026**

- It is a family property, and the page says so.
- Connected travel sites: MakeMyTrip and Goibibo.
- Booking requests from the site arrive by email often. There is no count, so the text gives no number.

**Still open:** why guests send a request instead of paying online. The code shows the choice, not the reason, so the text gives none.

**Where each statement comes from** (public repository `gouravkashiv7/the-retreat-cottage`, commit `a4e4673`)

| Statement | Source |
| --- | --- |
| Relied on third-party listings before | Existing project page |
| Requests start as unconfirmed | `app/_lib/actions.js`, `createPackage.js`, `createCombo.js` |
| Own bookings and outside calendars shown together | `app/_lib/live-availability.js`, used by `Reservations.js`, `RetreatList.js` and `app/booking/villa/page.js` |
| Dates checked again on the server | `validateDateAvailability` in the same three booking files |
| Another guest's unconfirmed request does not hold the dates | The status filter in `validateDateAvailability` |
| Check-out day can be another guest's check-in day | `hasDateConflict` in `app/_lib/booking-helpers.js` |
| Rooms, floors, whole villa and combinations | `app/booking/*`, `app/combo/[comboId]` |
| Food orders and receipts for guests | `app/account/menu`, `app/account/receipts` |
| No online payment | No payment library in `package.json` |

**Do not claim** that double bookings are impossible. Outside calendars are read as feeds, so there is always some delay, and staff make the final decision.

## Text to paste

```text
Engagement: Built for a family property. The cottage belongs to the family of our co-founder, Gourav Kashiv.

Who needed it:
The Retreat Cottage is a small place to stay near Kasauli. Guests can book a single room or cabin, a whole floor, or the entire villa.

How it worked before:
The property relied on third-party listings. It had no site of its own where a guest could check dates and ask for a stay directly.

What we had to work with:
Bookings would keep coming from MakeMyTrip and Goibibo. Those sites share availability only as calendar feeds, which are simple lists of taken dates. Staff also needed to manage every stay in a separate app.

What we recommended and why:
We recommended one shared set of booking records for the guest website and the staff app. With two copies, someone has to keep them matching. With one, a booking confirmed by staff is the same record the website reads.

We also made each booking a request that staff confirm. A calendar feed can be behind, so a person makes the final decision.

What we built:
- A calendar for each room that combines the property's own bookings with dates taken on connected travel sites.
- Booking for a single room, a floor, the whole villa or a combination of rooms.
- A second check of the dates on the server when a guest sends a request.
- Guest accounts with bookings, receipts and food orders during a stay.
- Email confirmation when a request is sent.

How dates are handled:
A confirmed stay takes its dates off the calendar. A request that is still waiting does not hold the dates against other guests, so staff choose which one to confirm. The day one guest leaves is free for the next guest to arrive.

What we left out:
Guests do not pay on the website. They send a request, and staff record payments in their own app.

What changed:
The site is live at retreatcottage.in, and booking requests from it now arrive regularly by email. Staff manage those requests in The Retreat Operations Manager, which has its own page among our projects.

What we learned:
Showing the right dates on a calendar is only half the job. The dates need checking again when the request arrives, because something may have changed while the guest was filling in the form.
```
