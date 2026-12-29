# Master Editor - Master Tool

Master Editor is the Toolkit's direct editing workspace for Music and Video master data. Open the **Master Editor** card under **MASTER TOOLS** in the launcher. Screenshots use fictional records.

## Change one field or run a sale

1. Open **Master Editor → Music Master** or **Video Master**. Match the copy IDs from Record Finder. Use **Search Columns** to show condition, location and prices. Narrow the rows with **Format Filter**. Sold rows are locked.
2. Correct an editable cell for one copy. If several LPs moved to the same shelf, select just those rows and use **Bulk Edit** to change their location together. Check the field and selection before applying a shared value.
3. Open the **Pricing** view and check both suggestions for the selected copies. Click **Asking Price**. For Music choose **Discogs**, **eBay**, **Average of both**, **Higher of both** or **Lower of both**. Combined choices skip copies missing either price. Video uses **eBay Suggested CAD**. Choose 0%, 10% or 20% off the selected reference. Review any skipped rows.
4. Check whole-dollar rounding. Even 0% turns CA$26.50 into CA$27. At 20% off, CA$30 becomes CA$24. For a specific amount such as CA$23.95, edit the asking field directly.
5. For a temporary sale, select the copies and choose **Promotion Price** if the workbook has that field. Choose 0%, 10% or 20%, check the count and click **Apply**. This uses the current asking price and rounds to cents. At 10% off CA$24, the promotion is CA$21.60 and the regular price stays CA$24.
6. For a Music catalog sale, check availability, **For Sale** = Yes and **On Promotion** = Yes. The promotional amount must be positive and below the regular price. A 0% promotion gives no reduction. Calculating the amount alone leaves the flag unchanged.
7. Review **Change History** and use **Undo Last** if necessary. Click **Save** and reopen the workbook. Compare both amounts and the flag on one changed copy and an untouched neighbor. **Save View** only saves the layout.
8. Rebuild in **MOD6** and preview the buyer price before publishing. To end the offer set **On Promotion** to No, save, rebuild and publish again. Check external listings separately.

## Why Master Editor exists

Importing and enrichment can supply release details, suggested prices and reference links. They cannot decide which shelf holds your copy, what condition that physical copy is in, which details you have personally verified, or what price you want to ask. Those decisions need your judgment.

Master Editor gives those deliberate corrections a home inside the Toolkit. You can inspect the actual master, compare related fields, change one cell, or apply the same decision to several selected copies. You do not have to open Excel or run an entire import or enrichment workflow for a small correction.

“Manual” means you choose the record, field and intended value. It does not mean typing everything one record at a time. Filters, reusable views, bulk edits, price calculations and shared artist-data fills reduce repetitive work while leaving you in control of the decision.

For example, you might move ten CDs to Shelf B, grade several DVD cases after inspection, choose asking prices from existing suggestions, or export a short list of available stock. These are direct data-maintenance tasks. External research still belongs in the research/enrichment modules; catalog generation belongs in Publishing Studio.

## Read the workspace before editing

![Music workspace with numbered controls](guide/01-music-overview-annotated.svg)

1. **Active master badge:** confirm Music or Video and read the full file path. The profile is detected from the fields, not the filename. Music uses teal; Video uses purple; other files use a neutral profile.
2. **Workbook:** Open chooses a file; Music Master and Video Master open the configured sources. Save updates the open source. Save As creates a separate Excel or CSV copy.
3. **Views:** use Search Columns, Format Filter, the View selector and Fit Fields to make a manageable working table. Save View keeps a reusable layout and its supported filters.
4. **Edit & Pricing:** change selected records with Bulk Edit, Asking Price or Promotion Price when that field is present.
5. **Search:** search the loaded records across fields; hidden columns are still searchable. The displayed table also reflects active status, format and platform filters.
6. **Status and platform controls:** focus the table on collection, available inventory, listed, sold or reserved records, or on a platform and listing state. These controls filter the view; they do not change a record's status.
7. **Edit History:** Change History reviews this session; Undo Last reverses the latest unsaved cell edit or grouped batch.
8. **Record & Export:** Export Visible creates a file from the filtered records and visible columns. In Music, reference buttons and Compare Export provide additional checks.

The screenshot shows the Pricing view. A selected row uses the profile's selection color; row colors describe status, and amber cells identify unsaved edits. Color alone does not establish that a listing is live.

## Choose Music or Video deliberately

Use **Music Master** or **Video Master** for the configured source. Use **Open** for a working copy or another supported Excel, CSV or SQLite file. Read the profile badge and path before editing. Microsoft Excel is not required to run the editor.

![Video workspace with numbered controls](guide/07-video-overview-annotated.svg)

1. **Video identity:** the purple badge, title and path identify the Video source you opened.
2. **Bulk Edit:** update appropriate fields such as Disc Condition, Case Condition, Physical Condition, Condition Notes or a fixed asking price.
3. **Asking Price:** For Music choose Discogs, eBay, Average of both, Higher of both or Lower of both. Video uses eBay Suggested CAD.
4. **Video ID:** permanent Video IDs are read-only. Do not use this field for a shelf label.
5. **Local Copy #:** use the physical-copy label field when organizing your actual items.
6. **Platform controls:** availability and listing information remain separate. Select the platform/state you intend to inspect.

Video has its own Essentials, Conditions, Pricing, Collection and Enrichment views. Music reference and artist-sharing actions are hidden in Video. Add Record and Link Discogs are Music workbook operations, even if their buttons remain visible. Comics and Books profiles are not implemented.

## Build a view you can work with

![Search Columns dialog with numbered controls](guide/02-search-columns-annotated.svg)

1. **Search column names:** type part of a heading to find a field in a wide master.
2. **Checked fields:** tick the columns you want to see. Unticking hides a column; it does not remove its data.
3. **Apply:** update the working table after choosing the fields. Use Fit Fields if the visible columns need resizing; horizontal scrolling may still be necessary.

To make a shelf-check view:

1. Open the intended master and choose Search Columns.
2. Show Artist or Title, Local Copy #, the relevant condition fields, and Location Code if present. Apply the choice.
3. Use Format Filter to choose the formats you want, then Apply. Clear format filter restores every format.
4. Set any platform/listing-state filter needed for the task.
5. Adjust column widths, choose Save View, and give it a descriptive name such as **CD shelf check**.

Custom views are stored separately for Music, Video and other-file profiles. A saved view includes column choices and widths, format choices, and platform/listing-state choices. It does not save your current search text, status-button choice or selected records. The last saved custom view can be restored when you open a source of that profile.

If a file looks empty, clear the search, choose All statuses, clear Format Filter, and return the platform selector to All Platforms. Changing to a built-in view changes the columns; it does not automatically clear every filter. The **All** status button also leaves the other filters in place.

## Correct one value or several records

For one correction, find the physical copy, double-click the intended editable cell, enter the value and finish the edit. Check the field heading and Local Copy # before typing. Sold rows and permanent Video IDs are protected from ordinary editing.

For repeated changes, select the intended rows first. Use Ctrl-click for separate rows or Shift-click for a range. Filtering narrows what you see; it does not replace selecting the rows to update.

![Bulk Edit dialog with numbered controls](guide/03-bulk-edit-annotated.svg)

1. **Field:** choose the column to update. The capture opens on Artist; change it to the field required by your task.
2. **New value:** enter the shared value. For example, choose Location Code and enter Shelf B for copies you have actually moved.
3. **Apply:** proceed to the preview of old and proposed values. Review the field and record count, then Apply the preview only when correct. Cancel leaves the proposed change unapplied.

Clear Field proposes removing that field's value from the selected records. It is a data change, unlike hiding a column. After an applied bulk edit, inspect the amber cells and Change History. Undo Last reverses that unsaved batch; Save writes the master.

For Video grading, inspect the actual discs and cases, select the matching copies, and bulk-edit Disc Condition or Case Condition. The suggested grading terms are editable, so you can retain an established vocabulary. Do not assign a condition simply because an online release description uses it.

## Set asking and promotion prices

![Asking Price dialog with numbered controls](guide/04-asking-price-annotated.svg)

1. **Reference source:** confirm the prompt names the right suggested-price field for the active profile.
2. **Discount:** choose 0%, 10% or 20%. This calculates from values already loaded; it does not fetch new comparisons or prove a selling price.
3. **OK:** calculate Asking Price for the selected rows. Review the changed cells and Save when satisfied; Undo Last can reverse the unsaved batch.

Asking Price rounds the result to the nearest whole currency unit, with halves rounded upward. For example, a suggestion of CAD 26 with a 10% discount produces CAD 23, not CAD 23.40. A 0% choice can still round a fractional suggestion. Rows with nonnumeric suggestions are skipped; check your source values and results.

Promotion Price uses the current Asking Price, rather than the suggested reference. Select the copies, choose Promotion Price, choose the discount, and review its confirmation before applying. It rounds to two decimal places: an asking price of CAD 19.95 with 10% off produces CAD 17.96. The action appears only when a recognized promotion-price field exists.

Use Bulk Edit on the asking-price field when you want a specific fixed amount instead of a percentage calculation. Changing a local price does not update a live marketplace listing automatically.

## Add a copy without waiting for Discogs

You may own a copy before finding its exact Discogs release. Add Record lets you create a local Music record first and attach the release later, while keeping the copy's identity.

![Add Local Record form with numbered controls](guide/05-add-local-record-annotated.svg)

1. **Artist:** enter the artist you can identify from the item.
2. **Title:** enter the title. Artist, Title and Format are required.
3. **Format:** choose the physical format of this copy.
4. **Keep in:** choose Collection or Inventory. Add condition, location, price and notes as appropriate; Choose cover can attach a local image.
5. **Save:** create the copy in the open Music workbook. This form writes the record itself and reloads the table; it is not an ordinary unsaved cell-edit batch.

Open a compatible Music master in Excel-workbook format for Add Record or Link Discogs. Save or resolve ordinary unsaved edits first. The workbook needs the identity fields used by the local-record workflow, including Copy ID, Local Copy # and Release ID.

The local workflow assigns a unique Copy ID and a physical Local Copy #. Later, select exactly one copy and choose Link Discogs. Enter the verified release ID or release URL and confirm the result. The link operation retains the copy identity and existing copy information; it does not automatically import every release field or post the copy online.

## Reuse artist details you already verified

![Fill Shared Artist Data review with numbered controls](guide/06-artist-fill-review-annotated.svg)

1. **Scope:** read the count of proposed blank-cell fills and affected artists. This action scans the whole workbook, including rows hidden by filters, rather than only the selected rows.
2. **Fields:** review which artist fields will be filled. The example proposes Artist Country Code, Artist Origin and Artist Region.
3. **Apply or Cancel:** apply only after reviewing the scope, then inspect the result. Undo Last reverses the unsaved artist-fill batch; Save writes it.

For the same artist name, the tool reuses one consistent existing value for Artist Origin, Artist Region, Artist Country Code, MusicBrainz Artist ID/URL or RateYourMusic Artist URL. It fills blanks, preserves existing values, skips conflicting artist/field pairs, and excludes Various Artists. It does not copy release URLs across releases. This reuses local evidence; it is not an external artist lookup.

## Check posting plans and sold records

The read-only Posted On column summarizes the shared listing register. The platform selector and listing-state selector help you inspect particular channels. Queued and Draft describe preparation; Posted records a listing state. Unverified entries need review, and a planned posting date does not prove that a listing was published.

Select the copies and open **Posting Plans…** to inspect or record their platform plans. Choose the platform, state and any posting date. Listing URL and listing ID can be edited for one copy at a time. **Save Posting Plan / State** saves the listing register separately from ordinary master cell edits. Mark Posted only after confirming that the listing is live on that platform. Saving a plan does not publish it.

**Refresh Listings** rereads the shared register after another module changes it. **All Sold** clears the search, format and platform filters and shows sold records across those filters. The ordinary Sold status button leaves other filters active.

Sold records are read-only in the main table. Use **Sales History…** to work with the sales workflow and its adjustments, rather than changing a sold row or using Bulk Edit to record a transaction. Save or resolve unsaved cell edits before opening Sales History. Sale corrections, refunds and cancellations belong in the adjustment workflow so the original sale remains protected. These tools have their own save operations; Undo Last is not a global rollback for sales or listing-register changes.

## Save, copy or export the right thing

- **Save:** update the currently open source. When it writes changes, the editor creates a timestamped backup first. Close the workbook in Excel before saving here. After saving, reload it in other open modules that need the new values.
- **Save As:** create a separate Excel or CSV copy of all loaded records with their current values, including unsaved edits. This is not a filtered report, and creating a copy does not replace saving the original source. Treat it as a data copy rather than a full workbook-formatting backup.
- **Export Visible:** create an Excel or CSV file using all records that pass the current filters and only the visible columns. A highlighted row selection does not restrict this export to those selected rows.
- **Change History / Undo Last:** review and reverse unsaved table edits in the current session. After Save, use the backup/recovery workflow for earlier data; do not expect session undo to reverse a completed save.

For a short stock report, choose your fields, apply the required search/status/format/platform filters, check the visible rows, and choose Export Visible. Reopen the exported file to check its scope before sharing it.

In Music, Compare Export provides a read-only comparison of local Inventory counts with a Discogs CSV by Release ID. It is a diagnostic count comparison, not an import, copy-by-copy reconciliation or synchronization command. Discogs, MusicBrainz and RYM reference buttons open pages when the required identifiers or links exist.

## A practical daily session

1. Open the correct source and confirm its profile badge and path.
2. Clear unexpected filters, then choose a view suited to the task.
3. Check the physical copy identifiers and select only the copies you intend to edit.
4. Make the correction or calculation, then inspect the result and Change History.
5. Undo an unsaved mistake or Save the reviewed changes.
6. Reload the source in the next module, or Export Visible for a focused report.

Master Editor handles deliberate local changes between the specialized workflow steps. It makes those decisions easier to inspect, repeat and save without requiring a full import, enrichment or publishing run.

## Make a controlled bulk edit

1. In **Master Editor** choose **Music Master** or **Video Master**. Use **Search Columns** and **Format Filter** to bring the relevant fields into view. **Save View** keeps this layout for later.
2. Select only the intended editable copies. Use **Bulk Edit** for a shared value. Check the field and affected rows, including different editions of the same title. Inspect **Change History** and use **Undo Last** if necessary before **Save**.
3. Reopen the saved file and verify a changed row and an untouched neighbor. For Music, **Add Record…** can create a local entry. Check for an existing copy first. Use **Link Discogs…** only after verifying the release and copy identity.
