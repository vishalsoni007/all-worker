# Product overview

The portfolio provides independent public information for residents looking up their representative, documented civic activity and official service channels. The first profile is **Dr. Neil Somaiya**, a BJP councillor elected in 2026 from **Ward 107, Mulund West**, in BMC's T Ward, Mumbai, Maharashtra. His previous municipal term was associated with Ward 108. [BMC Civic Diary 2026](https://portal.mcgm.gov.in/irj/go/km/docs/documents/HomePage%20Data/BMC%20Diary/BMC_English%20Diary_2026.pdf) [Ward 107 election result](https://indianexpress.com/article/cities/mumbai/bmc-municipal-corporation-election-results-2026-full-list-ward-wise-winners-10477032/) [Previous councillor directory](https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Municiple%20Secretory/Deliberative%20Wing/Councillors%20list.pdf)

## Audience and access

Anyone can read the same page, follow public source links, and open official municipal channels. The site does not have accounts, staff access or an administration interface. The [complaint tracker](../modules/COMPLAINTS.md) and [feedback form](../modules/CITIZEN_FEEDBACK.md) are local previews for sample input. The [contact section](../modules/CONTACT.md) identifies the office and official service handoffs.

## Product roadmap

| Status                        | Scope                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Implemented                   | [Profile and election record](../modules/REPRESENTATIVE_AND_IMPACT.md), [sourced civic activities](../modules/DEVELOPMENT_WORKS.md), [calendar](../modules/EVENTS_AND_NOTICES.md), [scheme guides](../modules/SCHEME_GUIDANCE.md), and public contact and social links. The [shell](../modules/PUBLIC_SHELL.md) provides navigation, theme and English, Hindi and Marathi UI choices. |
| Implemented with limited data | The portrait uses a neutral fallback. Activity photos, a published testimonial feed, and [verified ward funding figures](../modules/FUND_TRANSPARENCY.md) require evidence or reuse rights. Preview forms keep their original in-browser behavior.                                                                                                                                    |
| Future profile coverage       | The profile registry accepts another record and its associated civic dataset. The current release selects Dr. Somaiya at build time. Adding a record reuses the same sections. The repository has no schedule for additional profiles or a public profile picker.                                                                                                                     |

Activity status records the state attested by the cited source. A completed public event identifies a past event, with the representative's role stated in the description. A council motion marked `Proposed` has no completion claim. [Activity classification and evidence](../modules/DEVELOPMENT_WORKS.md)

## Resident journeys

1. Read the representative's biography, election result and sources. Open a social link or locate the listed public office.
2. Filter civic activities by category, review their type and status, and read the source coverage. Pick a date in the calendar to find a listed public event.
3. For a service request, follow the MyBMC link or the municipal WhatsApp assistant. The complaint preview creates a trackable ID valid only in the current tab.
4. Open a scheme guide and follow the government link for current eligibility, documents and instructions.
