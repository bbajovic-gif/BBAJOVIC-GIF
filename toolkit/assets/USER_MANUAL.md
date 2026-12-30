# Discogs Toolkit v2 — User manual

Choose a task below. Keep the same physical copy in view by checking its identifier after each save.

- **MOD0 — Control Center** · Music · Video · Comics & Books — Check workbook locations, accounts and backups before opening a collection.
- **MOD1 — Import & Reconcile** · Music · Video · Comics & Books — Compare Discogs data or a CLZ XML export with saved copies and decide what to add or update.
- **MOD2 — Normalize & Assign Sort** · Music — Review artist sort rules and preview Music shelf numbers before committing a batch.
- **MOD3 — Master Enrichment** · Music · Video · Comics & Books — Research Music prices with Discogs or eBay, compare Video and Comics listings, correct labels and replace covers.
- **MOD4 — Inventory & Sales Cockpit** · Music — Move Music copies into inventory, manage listings and record completed sales.
- **MOD5 — Market Research & Monetization** · Music · Video · Comics & Books — Compare market evidence, organize photos of the actual copy and prepare marketplace drafts.
- **MOD6 — Catalog & Publishing** · Music · Video · Comics & Books — Build and review three separate catalogs in Publishing Studio. Copy, commit and push each reviewed build separately.
- **Master Editor** · Music · Video — Edit individual fields, round asking prices, apply percentage discounts and manage promotions.
- **Record Finder** · Music · Video · Comics & Books — Locate a physical copy, compare editions and export selected rows.

## Check the master before you change anything

1. Start **run_modules.py** from Discogs_Toolkit_v2. The icons in the upper right show which masters each card supports. Paired notes mean Music, a filmstrip means Video, and an open book with a speech bubble means Comics & Books. Hover for the full names. The icons describe the card as a whole. Individual actions can have narrower scope.
2. Open **MOD0 → Paths & Locations**, check the listed workbooks and run **System Check**. Compare the configured master with the path shown when you open a module. This installation uses Music_Master.xlsx, Video_Master.xlsx and Comics_Books_Master.xlsx under the same 01_Masters folder. Another installation can use different paths. The separate Other Items profile is outside these three catalogs.
3. Close Excel and save pending work in other modules. Make a backup before a batch edit. If you change paths, use **Save Central Paths**, reopen the module and check the filename and a familiar copy. A changed-file warning means you should reload and compare again.

## Reconcile a Discogs collection

1. Open **MOD1 → Music / Discogs**. Check the MASTER count. Use **Load Export** for a Discogs collection CSV or **Discogs API** for the connected collection. Verify the source account, export count and folder before selecting records.
2. Compare MASTER, EXPORT and DIFF. Use **Compare Collection Copies…** and **Review Copy Links** when two copies share a release. Compare instance ID, folder and notes. Leave uncertain links unresolved. A copy absent from the export may be local or outside the export scope.
3. Check the full NEW group before **Promote NEW**. For existing rows, select the exact copies, use **Update Master from Export** and check each field direction. Keep locally verified grades, labels and prices unless the incoming values are intentional. Use **Local Repairs** for repairable fields.
4. Use **SAVE MASTER**, check the backup and saved count, then **Reload MASTER** and find a changed copy. **Update Discogs** is a separate outward operation. Review its targets before making any remote changes.

## Compare a CLZ export and save selected copies

1. In **MOD1**, choose **Video / DVD & Blu-ray** for CLZ Movies or **Comics & Books** for CLZ Comics. Check the workbook above the list. Open **Import CLZ XML…** and use **Choose XML…** if the suggested export is wrong. Check the filename, count and dates. Previewing the XML leaves the workbook unchanged.
2. Read **Action**, **Full barcode** and **Proposed fields / reason**. Hover over the last column for details. **Current** means no change is proposed. **Update** targets an existing copy and starts checked. **Add** creates a copy. Video additions start checked. Comics additions start unchecked. **Select All Additions** checks every Add row.
3. **Review** means the importer cannot safely match or add that row automatically. Compare the actual copy, edition, barcode including any add-on, CLZ identity and existing master. Video Review rows cannot be applied. Resolve them at the source and preview again. For box sets check the physical set separately from its contents.
4. For a genuinely separate comic with an uncertain match, check its **Apply** box. **Select All Review Rows as New** checks every eligible Review row, including possible duplicates. Clear doubtful rows. A row without usable new-copy data, such as a missing title, cannot be checked. Checked Review rows become new **Unreviewed** copies with their own BBaya Item IDs. They do not overwrite the possible match.
5. Review all checked rows, including preselected updates. Choose whether to **Download missing CLZ covers**. Click **Apply & Save Master** to write the checked changes immediately. If the XML or master changed, reopen the preview. Read the added and updated counts, workbook and backup location. Cover failures can occur after a successful save.
6. Click **OK**, use **Reload Master** and find each new ID. Preview the same export again to check for unexpected additions. Skipped rows can reappear. Check Unreviewed copies for duplicates and fill in missing fields before pricing or publishing.

## Correct a comic and assign its shelf label

1. Open **MOD3 → Comics Master**, click **Load** if needed and select one editable copy. Check the Item ID, series, issue and variant. Sold or locked copies cannot be edited. The **BBaya Item ID** identifies the record. **Local Copy #** is the replaceable shelf label.
2. Use **Edit Format…** and choose the physical format. Use **Edit Issue / Volume…** to correct the issue, volume or arc, including a suffix where relevant. Confirm each dialog and check the pending row. **Date Added…** can set selected dates or fill blank dates from CLZ. Check the scope before proceeding.
3. Select the copies to fix and click **Local Copy #**. Choose **Assign or correct numbers for selected comics**. If this choice is missing, cancel and select rows first. The preview lists the whole master, with other copies disabled in this mode.
4. Compare **Current** and **Proposed**. Resolve **Choose format…** in **Label Format**. Single Issue uses **COM-**, Trade Paperback (TPB) **TPB-**, Graphic Novel **GN-**, Manga **MNG-**, Magazine **MAG-** and Hardcover **HC-**. Changing the selector also changes the format. For a magazine labelled COM-0002, expect a free MAG- number such as MAG-001. The numeric suffix can change.
5. Check the change count and unresolved formats. Selected correction preserves valid labels and replaces missing or mismatched ones. **Keep existing labels and append missing** fills gaps in coverage across the master. **Renumber by series and issue within each format** can replace existing shelf labels across the master. Cancel if the scope is wrong.
6. Click **Apply** to stage the proposal. Check the pending count, then **Save Master** to write it. Reload with **Load**, find the same Item ID, and verify format, issue and label before printing stickers. MOD1’s **Assign Copy Numbers in MOD3…** opens the numbering workspace. Recheck your selection there.

## Normalize Music and number Video

1. For Music, open **MOD2 → Load**. Filter **Needs Review**, **New Artists** and **Conflicts**. Compare spelling and sort names before **Mark Selected Safe / Create Rule**. Check other releases affected by a rule and use **Save**.
2. In the Music copy-number workspace choose **Refresh Preview**. Resolve duplicate numbers and format conflicts, inspect existing and proposed values, then **Commit Assignment**. Check the saved workbook and reload a sample. Avoid renumbering physical stock that already has valid labels.
3. For Video use **MOD3 → Video Master → Local Copy #**. **Keep existing labels — assign missing only** preserves old labels. **Alphabetical — renumber by title within format** can replace them. Both include filtered-out physical copies and exclude box-set contents. Check the full proposal, apply it, then **Save Master** and reload by Video ID.

## Fill missing metadata and covers

1. In **MOD3 → Music Master**, use **Load MASTER**, then **Missing** or **Manual Review**. Check only the fields you need and try **Run Selected** on one release before **Run Current**. Check artist, pressing, year and source. Use **Missing Covers** or **Selected Covers** for artwork. Verify the preview, **Save MASTER** and reload the release.
2. In MOD1’s Video or Comics tab use **Download Missing CLZ Covers…**. In an XML preview, **Download Missing Covers Now…** can fetch artwork for matched records without applying additions. Inspect the result for missing URLs or failed downloads. Check both sides in MOD3. A missing back is not evidence that the front failed.
3. In **Video Master**, use **Download** for the cover cache. **Missing Backs** narrows the list and **Show All Rows** restores it. Check blank fronts separately. Select the right Video ID, copy your image to the clipboard and use **Paste Front Cover** or **Paste Back Cover**. Verify the side and orientation, **Save Master**, then **Load** and check both previews.
4. In **Comics Master**, try **Download CLZ Covers** for saved links. It checks selected copies, or all copies if none are selected. For one editable copy use **Add Front Cover…** or **Add Back Cover…** and choose a JPG, PNG or WebP file. Check the staged preview and **Save Master**. Reopen the same Item ID. These are reference images. Keep photographs showing wear or included extras with the sale copy.
5. For sale photos open **MOD5**. Use **Change Profile** and choose **Open Music**, **Open DVD & Blu-ray** or **Open Comics & Books**. Use **Reload Master**. Open **Photos**, select the copy, use **Add Photos**, **Set Role** and **Move Up** or **Move Down**. Check the first image, defects and identifiers before **Approve Photo Set**. Reopen the set to verify order. For Video or Comics use **Create Draft From Selected** in Research. For Music use **Add Selected to Draft Queue**. Check its photos, condition, shipping and price before any marketplace submission.

## Research a price and decide what to ask

### Music with a Discogs Release ID

1. Open **MOD3 → Music Master → Load MASTER**. Match the catalog number, pressing and format to the record. Select the copy, choose **PRICING ONLY** and click **Run Selected**.
2. Compare **Lowest (CAD)**, **Median (CAD)** and **Highest (CAD)** with **Discogs Suggested (CAD)**. The suggestion uses the median when available. A fallback based on Near Mint or Mint can repeat across the range. Inspect the vinyl and sleeve before using that figure. Existing prices may be retained.
3. Check the selected row, click **Save MASTER** and reload. Use Master Editor to decide what to ask.

### Fill missing eBay prices in one batch

1. In **MOD3 → Music Master**, save edition corrections first. Select the copies with Ctrl or Shift and open **eBay Pricing…**. Check **Master selection only** and the highlighted rows.
2. Click **Smart Average • Fill Missing** once. This button runs its own search and saves missing eBay suggestions together. You can leave the Medium checkbox alone. Existing suggestions, manual drafts, Discogs prices, asking prices and promotions stay unchanged.
3. The Toolkit compares each copy separately, checking artist, title and format. It prefers catalog matches. Previously checked sold comparisons take priority over active listings. Prices more than 50% above or below the group median are excluded. At least three listings and a majority of the group must remain. Up to ten prices nearest the median are averaged in CAD before shipping.
4. Check the summary. Choose **Smart Average review** in this dialog for unresolved copies. Check the edition with **Open ↗** or adjust the keywords. **Stop** finishes the current request and saves successful results. After a save failure, check the workbook before trying again.
5. Close the dialog. Verify **eBay Suggested (CAD)**, **eBay Comparisons**, and **eBay Basis** for a sample copy. Active listings are asking prices. Check condition and shipping before setting your own price.

### Compare Discogs and eBay for any eligible Music copy

1. In **MOD3 → Music Master**, select copies and open **eBay Pricing…**. The dialog opens with just your eligible selections, already highlighted for research. Clear **Master selection only** to browse the full list. With no rows selected it opens the full eligible list. Save any edition corrections first. **All eligible copies** includes Collection and Inventory copies with a permanent Copy ID, with or without a Discogs link. Choose **Missing Discogs suggestion** to fill gaps, **Missing eBay suggestion** for new research or **Both suggestions** to compare. Use **No Discogs Release ID** only to narrow the list to unlinked copies.
2. Choose **Missing eBay suggestion**. Leave **Auto-save Medium for missing eBay prices** checked. Select one or more rows and click **Research Selected on eBay**. When the search ends, the Toolkit writes the median of checked matches to each blank **eBay Suggested (CAD)** cell. Existing prices stay unchanged. The summary reports saved and unmatched copies. **Stop** saves completed matches after the current search finishes.
3. Active prices are asking prices. For completed sales use **Open Sold Search** and **Add Sold Comparable…**. Checked sold comparisons take priority over active listings.
4. With no checked matches the price stays blank. One match supplies the entire estimate. Check **All eligible copies** for saved results, especially when the comparison count is low. Clear **Use** for bundles, other formats or different editions. **Fast sell**, **Medium** and **High** represent the 25th, 50th and 75th percentiles.
5. To review before saving, uncheck automatic saving before the search. Clicking a tier immediately saves that price for the current copy. For a batch use **Save Selected Suggestions** and confirm. It uses Medium unless you entered a price with **Enter Manual Price…**.
6. Reopen Music Master. Check the gold **eBay Suggested (CAD)** beside the cyan **Discogs Suggested (CAD)**. Your selected tier or manual amount becomes the eBay suggestion. The workbook also keeps **eBay Fast Sell (CAD)**, **eBay Medium (CAD)**, **eBay High (CAD)**, **eBay Comparisons**, **eBay Research Date** and **eBay Basis**. Hover over the eBay suggestion to see the evidence count and date. A manual estimate without matches has no price range.
7. **eBay vs Discogs** compares the two suggestions relative to Discogs. CA$30 versus CA$24 shows +25% in green. A drop of 25% or more appears in red. Smaller changes appear in gold. A dash means a price is missing. The comparison is calculated on screen. Neither source changes your asking or promotion price.

### Check listings with a wide price range

1. In **Music Master → eBay Pricing…**, choose **Wide price range (3×+)**. The highest checked price must be at least three times the lowest within the source used for the estimate. This flags a copy for review and leaves automatic Medium pricing enabled.
2. Select a copy and click **Open ↗** beside any comparable. Check the edition, condition, format, quantity and shipping on eBay. A very low price could be for a sleeve alone. An active listing only tells you what the seller asks.
3. Clear **Use** for unsuitable listings. Watch Medium recalculate. For example, CA$1, $24, $30, $36 and $50 have a median of $30. Removing the $1 listing raises the median to $33. Check the $50 listing too before deciding.
4. Click **Medium** to replace the saved eBay suggestion for that copy. The asking price stays unchanged. To review before any automatic save, turn off **Auto-save Medium for missing eBay prices** before searching.
5. Reopen **Saved comparisons** to see the latest results, date, links and checkmarks. Keep the .ebay-research.sqlite3 file alongside the workbook. A new successful search with results replaces the active comparisons. Older research without stored links needs a new search. Listings may expire.

### Video and Comics & Books

1. In **MOD3 → Video Master** select the correct release, choose **eBay Pricing only** and **Enrich Selected**. For a known listing use **Paste eBay Listing Link…**. In **Comics Master**, select copies and choose **eBay Pricing: Selected**. Reserve **eBay Pricing: All** for an intentional full run.
2. In the pricing window use **Research Selected**. Match edition, format, region, issue, grade and bundle size. Check shipping, count and median. Use **Toggle Price Inclusion** to exclude unsuitable comparisons. Active listing prices show what sellers ask. They do not establish a completed sale.
3. Review **Description & Covers…** separately. Use **Use Selected Prices** to return reference results to MOD3. Check the suggested CAD amount and source, then **Save Master** and reload. The standalone pricing tool instead offers **Write Selected Prices to Master**. Check the target before confirming.
4. Set a separate asking price after inspection. In **Master Editor** choose **Music Master** or **Video Master**, find the exact copy and edit **Asking Price (CAD)** for Music or **Asking Price CAD** for Video. Check the status, use **Save** and reopen the file. **Save View** stores the view. **Save As** creates another file. For Comics verify **Approved Price (CAD)** in the configured workbook. If editing it directly, close Toolkit editors, back up the workbook, change only that copy, save and close Excel before reloading.

## Find a copy and manage Music inventory

### Which copy is the buyer asking about?

1. Open **Record Finder → Music**. Search for an artist, album, label or local number. Follow **Artist → Titles → Label / Studio → Physical copies**. Two LPs can share a release and cover but have different grades and prices.
2. For example, if LP-001 is your keeper and LP-002 is for sale, check the sleeve label, location, condition and status against LP-002. Use **View selected copy**. Keep its Copy ID handy when you switch to Master Editor. Search again there and verify the ID before changing a field.
3. For **DVD & Blu-ray**, search by title or barcode and narrow by format. For **Comics & Books**, compare publisher, issue and format to distinguish a single issue from a collected edition. Make comic changes in **MOD3 → Comics Master**.
4. Use Ctrl or Shift to select several copies for a shelf check. **Copy selected rows** or **Export selected CSV…** leaves the master unchanged. Open the export and compare IDs and row count. After editing elsewhere, reopen Record Finder and verify the same copy.
5. For images, choose **Edit / Add Actual Photos…** for the physical copy or **Add / Replace Reference Cover…** for reference artwork. Check the copy ID and preview before saving, then reopen to verify the image.

### Check inventory and listings

1. In **MOD4**, find the Music copy and check its asking price and listing status. Use **Move to Inventory** where appropriate and **Save Master to Disk**. Reopen and verify availability. A reserved copy can remain reserved.
2. Before **Sell & Remove Discogs Listing…**, match the physical copy and listing to the sale. Confirm amount and removal only for a completed sale. Check sales history, the saved status and the remote listing before retrying any failure. Rebuild the catalog after a sale.

## Build a local catalog for each library

1. Open **MOD6 → Publishing Studio**. Pick the library first. Check **SOURCE MASTER**, count, output folder and destination. For a website update include both Website and JSON. Use **Configuration Studio** to inspect **Video Storefront**, **Comics Storefront** or **Website & Git**. Keep the preview folder separate from the website checkout. Disable **Publish After Build** for local review.
2. For **MUSIC LIBRARY**, select the publishing profile, use **Validate** and check **Physical Copies**. Inspect the template with **Quick Preview**. Choose **BUILD MUSIC CATALOG**, confirm the required outputs and include Website for a browser review. Check the build report and **Open Build Folder**.
3. For **VIDEO LIBRARY**, check movie, TV and box-set counts. Choose **BUILD VIDEO CATALOG**, select outputs and public detail fields, then confirm. Inspect a complete box set and its contents, both covers and the personal collection setting. Remove private fields from exports.
4. For **COMICS LIBRARY**, verify the source, covers folder and output. Use **BUILD COMICS CATALOG** for Website and JSON. Check a magazine, a priced issue and an inquiry-only item. Confirm each title and issue opens the intended card.
5. **GENERATE WEBSITE** builds a local website preview for the selected library. Open the generated files and check their timestamp. Review the actual results on a phone and desktop. A design preview alone cannot confirm buyer availability.

## Check what buyers see

- **Music** needs an available, for-sale copy and a positive asking price for **Add to Cart**. Grouped releases may show **Choose a copy**. A valid active promotion replaces the asking price and must be lower and positive. Sold, reserved, unavailable and personal copies cannot be bought. An unpriced copy may show its status or PERSONAL COLLECTION without a cart button.
- **Video** needs an available or for-sale status and a positive **Asking Price CAD**. A sold listing overrides availability. Expect **Sold**, **Personal collection** or **Price coming soon** for other cases. Personal copies may be hidden. For a promotion set **Promotion** to YES on an available priced copy. The asking price still applies. Box-set components are not independent sale cards. Check incomplete titles and images manually.
- **Comics** uses **Approved Price (CAD)** for a positive CA$ price. Otherwise buyers see **Inquire for price**. Both use **Inquire about this item**. A missing front shows **Cover unavailable**. A missing title or absent BB-COM- identifier can omit a row. Duplicate or malformed included IDs can stop a build.
- **Important for Comics** — the current builder does not filter sold, unavailable or Unreviewed copies by status. Even a sold copy can display its approved price. Review the published selection against the master. If a copy must be excluded, stop and prepare a separate, verified catalog workbook without it, point Comics Storefront to that file and rebuild. Keep the original inventory intact.

## Publish only a reviewed build

1. In **MOD6**, confirm the selected library, repository, remote, branch and destination in **Website & Git**. Choose **UPDATE BBAYA.NET** to open review. Select each ADD or UPDATE file to see its differences. Stop if unrelated edits appear. Preserve existing work before accepting any replacement option.
2. **1 · Copy Approved Files** writes to the local checkout. Check the reported backup and inspect the copied pages. Enter a descriptive Git commit message. **2 · Commit Reviewed Changes** creates a local commit. Verify its identifier and files.
3. Only when authorized to publish, use **3 · Push Commit**. Check the success message and deployed library after deployment. Test a known item, an unavailable copy, images and navigation. Repeat for each library separately. If a step fails, inspect the local changes and commit history before retrying.

## Prepare and check a marketplace draft

1. In **MOD5 → Research**, check the profile and currency. For Music use **Load Master**, choose the release and use **Search**. For Video use **Research & Price Selected on eBay…** or **Research Kijiji / Facebook…**. For Comics use **Research Selected…**. Check that the listings refer to the same edition and quantity. Local comparisons do not set eBay reference fields.
2. Verify the copy and approved photos before adding it to a draft. In **Draft Package Editor** check the title, description, asking price, currency and image order. Reopen the package in **Posting Center** to check its contents before submitting anything. Check **Listing History** and the destination account before repeating a posting.
3. For Comics the profile also exposes **Refresh from CLZ…** and **Download CLZ Covers…**. If you already applied the XML in MOD1, reload the master and verify its IDs before considering more additions.

## Make a controlled bulk edit

### Change one field or run a sale

1. Open **Master Editor → Music Master** or **Video Master**. Match the copy IDs from Record Finder. Use **Search Columns** to show condition, location and prices. Narrow the rows with **Format Filter**. Sold rows are locked.
2. Correct an editable cell for one copy. If several LPs moved to the same shelf, select just those rows and use **Bulk Edit** to change their location together. Check the field and selection before applying a shared value.
3. Open the **Pricing** view and check both suggestions for the selected copies. Click **Asking Price**. For Music choose **Discogs**, **eBay**, **Average of both**, **Higher of both** or **Lower of both**. Combined choices skip copies missing either price. Video uses **eBay Suggested CAD**. Choose 0%, 10% or 20% off the selected reference. Review any skipped rows.
4. Check whole-dollar rounding. Even 0% turns CA$26.50 into CA$27. At 20% off, CA$30 becomes CA$24. For a specific amount such as CA$23.95, edit the asking field directly.
5. For a temporary sale, select the copies and choose **Promotion Price** if the workbook has that field. Choose 0%, 10% or 20%, check the count and click **Apply**. This uses the current asking price and rounds to cents. At 10% off CA$24, the promotion is CA$21.60 and the regular price stays CA$24.
6. For a Music catalog sale, check availability, **For Sale** = Yes and **On Promotion** = Yes. The promotional amount must be positive and below the regular price. A 0% promotion gives no reduction. Calculating the amount alone leaves the flag unchanged.
7. Review **Change History** and use **Undo Last** if necessary. Click **Save** and reopen the workbook. Compare both amounts and the flag on one changed copy and an untouched neighbor. **Save View** only saves the layout.
8. Rebuild in **MOD6** and preview the buyer price before publishing. To end the offer set **On Promotion** to No, save, rebuild and publish again. Check external listings separately.

### Other editing controls

1. In **Master Editor** choose **Music Master** or **Video Master**. Use **Search Columns** and **Format Filter** to bring the relevant fields into view. **Save View** keeps this layout for later.
2. Select only the intended editable copies. Use **Bulk Edit** for a shared value. Check the field and affected rows, including different editions of the same title. Inspect **Change History** and use **Undo Last** if necessary before **Save**.
3. Reopen the saved file and verify a changed row and an untouched neighbor. For Music, **Add Record…** can create a local entry. Check for an existing copy first. Use **Link Discogs…** only after verifying the release and copy identity.
