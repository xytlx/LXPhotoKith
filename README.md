# LXPhotoKith 0.1.0

Review exact photo copies across folders, see the possible sidecars beside each one, and simulate keeping a single path. Nothing is moved, written back or deleted.

## Start on Windows

Download **[LXPhotoKith.html](LXPhotoKith.html)** as a file and open the saved copy in Edge or Chrome. No installation, server, internet or account is needed. The source ZIP is for developers. SHA256SUMS.txt lists the two release file digests.

1. Try the sample library. The first set has an example choice. Use **Undo** to clear it. Choose **简体中文** in the header for Chinese.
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

## 简体中文

下载 **[LXPhotoKith.html](LXPhotoKith.html)**，在 Windows 上双击，用 Edge 或 Chrome 打开。无需安装、联网、账号或服务器。首次打开为英文，右上角可切换简体中文。源代码压缩包供开发者使用，SHA256SUMS.txt 记录两个附件的校验值。

1. 示例首组演示了一次保留选择，可先试用“撤销”。逐个“添加文件夹”，第一个会替换示例。浏览器的“上传”提示用于授予页面本地读取权限。请把附件和子目录一起选入。
2. 在重复组中手选保留位置，检查哪些目录将失去这张照片，以及其余副本旁的同名附件。再次点击已选项可取消，支持撤销。程序不会移动、修改或删除照片和附件。
3. “导出核对表”可查看目录影响汇总。“保存 CSV”会导出所有重复组，包括未选择、被筛选隐藏的组和跳过的照片。单独存在的照片不列入。关闭或重新开始前请导出，分享前检查路径隐私。

按扩展名筛选，先比较大小并抽样排除差异，再以不超过 1 MiB 的分块逐字节确认。空文件跳过。重编码或元数据变化都可能让画面相同的文件不匹配。程序不找相似图，也不配对 RAW 和 JPG。仅预览部分 JPEG、PNG，限制为 24 MiB、1,800 万像素且单边不超过 12,000 像素。没有预览仍可比对字节。

同目录下与照片主名或完整名匹配的非照片附件仅供提示，忽略名称大小写，不核验内容或归属。请选互不重叠的目录。浏览器仅提供相对路径，父子目录重复选入或硬链接可能指向同一实体。同名根目录请改选不同的上级或共同上级目录。请另行核实原件与备份。

一次最多 20,000 个文件、50,000 条关联。浏览器先枚举文件，慢盘建议分批选择。停止比对会保留上次结果。追加目录会清空撤销历史，成员变化的组需重新选择。UTF-8 CSV 对常见公式前缀加英文单引号，同一单元格内用换行分隔附件。建议按文本导入。文件和选择只在当前页面保留，存储可用时只记住明确设置的语言。

[Testing / 测试](docs/testing.md) · [Rights / 权利说明](RIGHTS.md) · [MIT](LICENSE)
