# LXPhotoKith

**0.1.1**  In the offline page, press **Alt + /** to find a button or field. Enter moves focus without activating it. Esc returns to your work. Keyboard focus is easier to see and the page respects reduced motion.


Review exact photo copies across folders, see the possible sidecars beside each one, and simulate keeping a single path. Nothing is moved, written back or deleted.

[**Download LXPhotoKith.html**](https://github.com/xytlx/LXPhotoKith/releases/latest/download/LXPhotoKith.html) · [All downloads](https://github.com/xytlx/LXPhotoKith/releases/latest) · [Chinese guide](README.zh-CN.md)

![English workspace with the built-in example](docs/preview.png)

## Start on Windows

Download **LXPhotoKith.html** as a file and open the saved copy in Edge or Chrome. No installation, server, internet or account is needed. The source ZIP is for developers. SHA256SUMS.txt lists the two release file digests.

1. Try the sample library. The first set has an example choice. Use **Undo** to clear it. Switch languages in the header.
2. Use **Add folder** once for each archive. The first replaces the sample. Browser wording may say “Upload” when confirming local read access. Include subfolders and sidecars. Keep the files available during the review.
3. Pick a duplicate set. Choose one path to simulate retaining it. Look at the folders that would lose the image and check attachments beside other copies. Select the same path again to clear it. **Undo** reverses the last choice.
4. **Export report** summarizes the planned folder impact. **Save CSV** downloads all sets, including undecided or filtered ones, and skipped photo entries. Unique files are omitted. Export before closing or starting over. Check private names before sharing.

## Reading results

- A worker groups supported photo filenames by size, excludes empty files, samples bytes to rule out mismatches and compares surviving candidates in chunks of up to 1 MiB. Even a small metadata change can prevent a match. This is neither a visual similarity search nor a RAW/JPEG pairing tool.
- File types are inferred from extensions. See **How it works** for the full list. Previews are best effort for JPEG/PNG up to 24 MiB, 18 megapixels and 12,000 pixels per side. A missing preview does not invalidate a byte match.
- For `lake.jpg`, non-photo neighbors such as `lake.xmp` and `lake.jpg.json` in the same directory are possible attachments. The comparison ignores case in their names and does not inspect their contents. Shared edits and ambiguous names need manual review.
- Select disjoint folders. Browser paths are relative. Selecting a folder and its parent or using links may list a single physical file twice. Repeated root names are blocked. Select distinct parents or one common parent. No disk space estimate is implied.
- Each review allows up to 20,000 entries and 50,000 attachment associations. Folder enumeration is handled by the browser before scanning. Use smaller selections on slow drives. Stop keeps the last completed result. Adding a folder resets undo history and clears choices in changed sets.
- The UTF-8 CSV quotes text fields, guards common spreadsheet formula prefixes with an apostrophe and places multiple attachment paths on separate lines in one cell. Import as text to preserve filenames. Reports describe the selected snapshot. Verify actual files and backups before any manual changes.
- Only an explicit language choice is saved when browser storage permits. A new or invalid preference defaults to English. For a fresh copy, reopen the downloaded HTML. No project database or migration is needed.

[License](LICENSE) · [Rights and credits](RIGHTS.md)
