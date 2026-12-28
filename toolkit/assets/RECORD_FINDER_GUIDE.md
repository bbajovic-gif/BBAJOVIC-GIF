# Record Finder

Open **Record Finder** under **MASTER TOOLS**. Choose **Music**, **DVD & Blu-ray** or **Comics & Books**. Check the workbook and exact copy before **View selected copy**. The examples below use Music. On Video you can also narrow the results with **Concerts / music videos only**.

Browsing and exporting leave the workbook unchanged. **Edit / Add Actual Photos…** and **Add / Replace Reference Cover…** are separate editing actions. Check the copy ID and preview before saving, then reopen the copy to verify the image.

## Which copy is the buyer asking about?

1. Open **Record Finder → Music**. Search for an artist, album, label or local number. Follow **Artist → Titles → Label / Studio → Physical copies**. Two LPs can share a release and cover but have different grades and prices.
2. For example, if LP-001 is your keeper and LP-002 is for sale, check the sleeve label, location, condition and status against LP-002. Use **View selected copy**. Keep its Copy ID handy when you switch to Master Editor. Search again there and verify the ID before changing a field.
3. For **DVD & Blu-ray**, search by title or barcode and narrow by format. For **Comics & Books**, compare publisher, issue and format to distinguish a single issue from a collected edition. Make comic changes in **MOD3 → Comics Master**.
4. Use Ctrl or Shift to select several copies for a shelf check. **Copy selected rows** or **Export selected CSV…** leaves the master unchanged. Open the export and compare IDs and row count. After editing elsewhere, reopen Record Finder and verify the same copy.
5. For images, choose **Edit / Add Actual Photos…** for the physical copy or **Add / Replace Reference Cover…** for reference artwork. Check the copy ID and preview before saving, then reopen to verify the image.

## Why a separate Finder exists

A collection can contain the same album on CD and vinyl, several editions, or several copies of one edition. A title search alone cannot tell you which physical item is on Shelf B, has the best sleeve, or has already sold.

Record Finder lets you browse **Artist → Album → Physical copy**, recognize an item by its saved cover, and compare copy numbers, format, year, conditions, location and status. You can find the copy you mean without entering an editing workflow or changing the master.

Use Finder to answer “Which copy do I have?”, “Where is it?”, “How many copies share this release ID?”, or “Can I export these specific records?” Use Master Editor when a value needs correcting. Use the inventory and sales workflows to record sales or manage listings.

## Understand the screen

![Record Finder overview with numbered controls](guide/01-release-copies-annotated.svg)

1. **Source and search:** read the displayed workbook path, then search by artist, album title or Local Copy #.
2. **Matching-result summary:** see the number of physical copies in the current search and selected albums, the distinct Discogs release IDs, and any copies with missing IDs.
3. **Artist:** choose one artist. Its matching titles appear in the next column.
4. **Albums:** select the album you want. In the standalone Finder, Ctrl/Shift can select more than one title for that artist.
5. **Physical copies:** inspect each copy's Local Copy #, format, year, media condition, sleeve condition, location and availability. Hover over a long row for its full text.
6. **Cover and selected-copy details:** the preview follows one selected physical copy. Its caption identifies the artist, title, copy number, format and status.
7. **Copies of the release:** read the count and list beneath the cover. With a release ID, this lists copies of that exact Discogs release across the loaded master, including sold copies. Click a row to select that physical copy.
8. **Selection actions:** export selected copies, copy their rows to the clipboard, or inspect exactly one selected copy. Selecting several copies enables export/copy actions and disables the single-copy action.

Master tools are available whenever you need them; they are not extra numbered workflow stages. The Toolkit consists of six workflow modules, two master tools and one Control Center.

## Find a record by artist and album

1. Confirm the source workbook shown at the top.
2. Type part of the artist or title, or browse the Artist column directly.
3. Choose the artist, then the album. The first matching artist and album are selected automatically, so check that they are the ones you intend.
4. Select the physical copy in column 3. Compare its copy number, format, conditions, location and status.
5. Check the cover as a recognition aid, then use View selected copy for its text details in the standalone tool.

Searching is case-insensitive and ignores accents. Multiple search words must all appear somewhere in the combined Artist, Title and Local Copy # text; their order does not have to match the record. Search is not a general search of every master field: price, notes, condition, location, barcode and release ID are not searched.

Artist and album lists group stored names and titles. Searching does not normalize spelling variants or merge differently written artist names. Unknown names and blank titles appear as Unknown artist or Untitled album placeholders.

## Search an exact copy without losing its other copies

![Exact-copy search still shows all copies of the release](guide/04-exact-copy-search-annotated.svg)

1. **Exact copy query:** enter the Local Copy #, such as CD-0101. The left-side search results narrow to that copy when the identifier is unique. The match is text-based, so a partial number may find several records.
2. **Current search count:** this example has one matching copy in the main columns.
3. **Full-master release count:** the selected record's release ID still finds three physical copies in the loaded master. This count is not restricted to the search results.
4. **Jump to a related copy:** click CD-0102 or another row beneath the cover. If the target is hidden by the search, Finder clears that query and navigates to the target artist, album and exact physical copy.

There are two scopes: the summary near the search describes current results; the list beneath the cover describes the selected release across the loaded master. Neither count searches other workbooks or live marketplace stock.

## Same title does not mean the same release

![Different release ID and format stay separate](guide/02-other-edition-annotated.svg)

1. **Album title:** the example title has five physical copies in the current results.
2. **Selected LP:** its format, year and copy number distinguish it from the three CDs.
3. **Separate release:** this LP has Discogs Release ID 200202, while the CDs share 100101. The preview lists one copy of 200202 rather than treating all five as duplicate copies of the same release.

Finder groups a verified release by the saved Release ID, with Discogs Release ID supported as an alternate heading. It reports what those stored IDs say; it does not verify the pressing or correct an incorrectly assigned ID.

Multiple physical copies are not automatically erroneous duplicate rows. They can be valid stock with different condition, location and sales history. Finder never merges or deletes them. Check the physical items and identity fields before correcting data in Master Editor or another appropriate workflow.

## Missing release IDs and covers

![Unverified edition and missing-cover example](guide/03-unverified-cover-annotated.svg)

1. **Missing cover:** a placeholder states that no local cover is registered. Missing or unreadable saved files have their own messages. The previous copy's image is cleared when you change selection.
2. **Unverified release:** this copy has no saved release ID. Finder shows album matches for the same stored artist and title and labels the editions unverified.
3. **Inspect the alternatives:** the list includes copy numbers and any known release IDs, so you can distinguish verified editions from the unverified copy. Hover over a clipped entry for the full text.

Cover preview uses the selected record's saved Cover Path, or Front Cover Local when Cover Path is empty. It reads an existing local file, including supported master-relative and Toolkit-relative paths. It does not download artwork, scan cover folders for a guessed match, or use the first album's image for every copy. Missing IDs are not inferred from a cover.

A cover helps recognition, but many editions share artwork. Verify Local Copy #, format, release identity, condition and location before choosing the item. With multiple copies selected, Finder clears the single-cover preview rather than choosing an arbitrary image.

To repair missing artwork, register or correct the cover using the appropriate master/enrichment workflow, then reopen the standalone Finder to reload the saved data. Replacing a missing cover does not assign a release ID.

## Export or copy only the selected records

![Multiple copies selected for export](guide/05-selection-export-annotated.svg)

1. **Selected copies:** green highlights in column 3 show which physical copies will be exported. Ctrl-click adds or removes individual copies; Shift-click selects a range.
2. **Select all copies:** select every copy currently shown in column 3. This does not select the entire workbook or every artist.
3. **Export selected CSV:** choose a separate destination file. The export contains just the selected copies with column headings and UTF-8 text. The source master cannot be the export destination.
4. **Copy selected rows:** place the same selected records on the clipboard as tab-separated rows with headings, suitable for pasting into Excel or a text editor.
5. **Single-copy action:** View selected copy is unavailable while multiple copies are selected. Reduce the selection to exactly one to inspect its details.

To export several albums for one artist, Ctrl/Shift-select the titles in column 2, then select the required physical copies in column 3. Changing the search or artist rebuilds the lists; do not assume it preserves an earlier export selection.

Finder uses a fixed export field set: Artist, Title, Local Copy #, Format, Year, Country, Label, Catalog #, Media condition, Sleeve condition, Folder Name, Status, Sale Platform, Sale Price (CAD), Date Added, Link and Notes. Format falls back to Simple Format when needed, and condition-heading variants are supported. Cover images and Cover Path are not exported. Location Code is shown in Finder but is not a separate field in this fixed CSV; Folder Name is included.

The export preserves the master. Text beginning with spreadsheet formula characters is prefixed with an apostrophe for safer opening in spreadsheet applications. After exporting, open the CSV to check the selected-copy count and fields before sharing it.

This differs from Master Editor's Export Visible, which exports every row passing its filters and the chosen visible columns. Finder exports the explicit copy selection using its fixed fields.

## Standalone Finder and embedded copy pickers

Choose Music, DVD & Blu-ray or Comics & Books and check the displayed source. To open a single file, use python utilities/record_finder.py --master followed by the quoted workbook path.

Reopen Finder after saving elsewhere. For Video compare the format and edition. For Comics check the issue and publisher before selecting a copy.

In MOD4, Record Finder browses the records supplied by that window, including its unsaved local edits. The action reads Show in MOD4 table and returns the chosen copy to the appropriate collection, inventory or sold view. Opening the picker does not create a sale.

The sales workflow also uses the shared picker to match an imported sale to a physical copy. That mode allows one copy at a time and requires a stable master link before Use selected copy is enabled. Selecting a copy returns the match to the surrounding review workflow; it does not by itself import or confirm the sale. Review the sale, amount, currency and exact copy in that workflow before using its import action.

The new cover and related-copy preview are shared with these embedded pickers. Previewing artwork does not bypass identity requirements or change the surrounding workflow's confirmation steps.

## A practical finding session

1. Read the source path and search for the artist, title or Local Copy #.
2. Choose the album and an exact physical copy.
3. Check the cover, copy number, format, conditions, location and availability.
4. Compare the release-copy list with other editions or unverified album matches.
5. View one copy, return it to the calling workflow, or select copies for export.
6. Use Master Editor or the relevant module for corrections, sales or publishing. Check photo changes in the separate editor.
