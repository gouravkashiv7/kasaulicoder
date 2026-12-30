# Blog 21 draft: How to Tell If You Can Trust a Price Comparison Site

Status: DRAFT for Gourav's review. Not published. Nothing here has been added to the database.

## Fields for the admin form

- **title:** How to Tell If You Can Trust a Price Comparison Site
- **slug:** `how-to-trust-a-price-comparison-site`
- **tagline:** Where did that price come from, and when was it checked? Six things to look for, from building a comparison site of our own.
- **description (SEO, 155 chars max):** Can you trust a price comparison site? Six checks for sources, dates, rankings and commission, learned from building our own eSIM comparison site.
- **writtenBy:** Gourav Kashiv
- **mainImageUrl:** `/blog-covers/how-to-trust-a-price-comparison-site.png` (1600x900, editable source is the `.svg` beside it)
- **status:** inactive until approved
- **Primary keyword:** can you trust price comparison sites
- **Secondary keywords:** eSIM comparison site, affiliate commission ranking, how comparison sites work, build a comparison website
- **Publish:** 15 February 2027 or later

## Research notes (not part of the post)

One search on 30 December 2026: how comparison sites check prices, and affiliate ranking. I read the search summary, not the full pages. Results were mostly comparison sites describing themselves (Saily, eSIMDB, esims.io, eSIM Radar).

**Gap this post fills:** checks a reader can do alone, explained by someone who built such a site and earns commission from it.

**Where the statements about our work come from:** the public pages [How we rank](https://www.bestesimprovider.com/how-we-rank), [Affiliate disclosure](https://www.bestesimprovider.com/affiliate-disclosure), [About](https://www.bestesimprovider.com/about) and [Price updates](https://www.bestesimprovider.com/price-updates), read on 30 December 2026.

**Confirm before publishing:**
1. The post says software reads most of the prices. The project's own notes confirm it, but the public pages do not say it clearly. The project is private, so approve this line.
2. The post says a page that cannot be read, or whose prices moved oddly, keeps its old price and date. This also comes from the private project. The exact limits are left out.
3. The post says "we" for the site. Check that you are happy to name it as your own and to say it can earn commission.
4. The site's figures change daily. Those in the post are dated 30 December 2026.

---

## Post content (paste this into the `content` field)

You search for the cheapest plan, open a comparison site and see a neat list with a winner at the top. Who decided the order? And is that still the price?

We had to answer both questions when we built [Best eSIM Provider](/projects/recent-projects/best-esim-provider), a site that compares travel eSIM plans. An **eSIM** is a SIM card you download, so you can use mobile data abroad without swapping a plastic card.

The site can earn a commission when someone buys through its links, so it has the same temptation as every other comparison site. Here is what I would check on any of them, ours included.

## 1. Can you see where each price came from?

A price on a comparison site is a copy. The original is on the seller's own page.

A careful site links to that page, so you can compare the two in a few seconds. On ours, every price links to the page it was read from.

## 2. Is there a date on it?

Prices move more than most people expect. On 30 December 2026 our site re-read more than 62,000 prices, and one provider alone had changed 810 of its own. Some of its plans had more than doubled.

"Updated daily" at the top of a page tells you little about the one plan you want. Look for a date beside the price itself. We show one on every plan, and add a warning when the last check is more than 30 days old.

## 3. Does it admit what it does not know?

Suppose a provider never says whether you can share your data with a laptop. A comparison table has a box to fill, and it is easy to put "No" there. That would be a guess.

We use three answers: yes, no and **not documented**. The third one looks less tidy, but it tells you to ask the provider before you pay.

If every box in a large table is filled in, ask how they found out.

## 4. Does it explain the order?

"Best" can mean cheapest, most popular or best paid. A site should tell you which.

Our order starts with your trip. A plan has to cover the country, last long enough and have enough data. The plans that pass are sorted by total price, lowest first. The rules for ties are on a [public page](https://www.bestesimprovider.com/how-we-rank).

You do not need to study a page like that. Check that it exists, and that the results match what it says.

## 5. Is it open about commission?

Commission is how many comparison sites stay free, and earning it is not a problem by itself. You should be told about it, and you should be told whether it changes the order.

On our site it does not. The plan data has no field for commission, so the code that sorts the results has nothing to read.

There is one place it could matter, and we say so on the [disclosure page](https://www.bestesimprovider.com/affiliate-disclosure): it could influence which providers we add next.

## 6. Does it claim more than it could have done?

Be careful with star ratings that have no explanation, "tested" labels with no test results, and countdown timers.

We have not tested the speed of any plan or collected reviews. So the site shows no speed figures and no ratings, and it says why.

## A two-minute test for any comparison site

1. Pick one plan and open the seller's page. Does the price match?
2. Look for a check date beside that price.
3. Find the page that explains the order.
4. Find the page that explains how the site earns money.
5. Look for one honest gap, such as "not documented" or "we did not test this".

Whatever the result, trust the seller's checkout page over any comparison site. That is the price you will pay.

## If you are building a comparison site

These choices are much easier to make at the start than to add later.

| Decision | What we did |
| --- | --- |
| Where a price lives | Every price is stored with its source page and check date |
| Missing facts | Stored as unknown, and shown as "Not documented" |
| Reading prices | Software reads the providers' pages, because there are more than 100,000 plans |
| A page that cannot be read, or prices that move oddly | The old price stays, with its old date, until it is checked |
| Currency | Results are sorted by the US dollar price. Other currencies are shown as estimates |
| Changes | Price changes of 2% or more go into a [public log](https://www.bestesimprovider.com/price-updates) |

The fourth row matters most to me. When a page fails to load, the easy mistake is to keep yesterday's price and put today's date on it. The site looks fresh, and the date is false.

## Frequently asked questions

### Do comparison sites always show the lowest price?

No. They can only show the sellers they cover. Our own site leaves out some providers, for example those whose prices change with the visitor's location.

### Why is the price different when I click through?

The seller may have changed it since the last check, or may be showing you another currency. Tax and card fees can also change the total.

### Is a site that earns commission biased?

It has a reason to be. Look for a published ranking rule and a clear disclosure, then check one or two results yourself.

## The takeaway

A trustworthy comparison site lets you check its work. Look for the source, the date, the ranking rule and the way it earns money. If you cannot find them, treat the list as advertising.

**Planning a site that depends on data people must trust?** See how we approach [product engineering](/services/product-engineering), or [tell us about your idea](/contact).

*Written by Gourav Kashiv, KasauliCoder.*
