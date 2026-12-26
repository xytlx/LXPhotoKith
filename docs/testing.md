# Verification for 0.1.0

The app itself needs only the HTML file. Development tests use Node.js 24 and, for the desktop checks, Playwright 1.62.1 with local Chrome and Edge installations. Provide Playwright separately on the Node module search path. No dependencies need to be added to the release folder.

Run these commands in the extracted source directory. The HTML argument can also be an absolute path to the standalone release.

```sh
node tests/core.cjs LXPhotoKith.html
node tests/browser.cjs LXPhotoKith.html chrome
node tests/disk.cjs LXPhotoKith.html chrome
node tests/browser.cjs LXPhotoKith.html msedge
node tests/disk.cjs LXPhotoKith.html msedge
```

For screenshots, pass an existing output directory as the last argument to a browser or disk test. The disk test leaves a unique synthetic fixture directory under the output directory or the system temporary directory. It does not require personal photos.

## Coverage

- **Core** loads the engine from the actual HTML. Nine cases cover size filtering, bounded reads, different tails, differences outside all samples, a deliberate sample collision, read errors during grouping, empty inputs, 20 sets with attachments, shared directories, guarded CSV text and preview limits.
- **Browser** opens a local file with networking disabled. It exercises the generated JPEG example, English startup in a Chinese browser locale, both language changes, reload, unavailable and invalid storage, navigation, zoom, search, keyboard activation and cancellation of dialogs. It feeds 20 generated sets through a synthetic file list, checks the translated folder summary and downloaded CSV, and checks markup-like filenames. Layout assertions cover desktop windows from 680 to 1440 CSS pixels wide and CSS zoom at 125%, 150% and 200%.
- **Disk** drives the directory picker through Playwright using 63 synthetic files. It includes renamed copies, a recompressed JPEG, a modified same-name JPEG, XMP and JSON, a zero-length photo, repeated and distinct roots, long names, pagination, changes to an existing group and exported row counts. SHA-256 values are compared before and after review. Separate in-memory candidates exercise cancellation using twelve references to a 32 MiB Blob. This is a responsiveness check, not a disk throughput benchmark.
- **Manual review** covers sample, empty, working, skipped-file and export layouts. Check focus visibility, selection continuity and path wrapping. No mobile, screen-reader certification, native browser zoom controls or full accessibility conformance claim is implied.

## Desktop environment

| System | Browser | Evidence |
| --- | --- | --- |
| Windows 11 Pro, build 22631 | Google Chrome 158.0.8127.108 | Offline file, synthetic browser and disk suites |
| Windows 11 Pro, build 22631 | Microsoft Edge 159.0.4402.78 | Offline file, synthetic browser and disk suites |
| macOS | No native test | Unverified |

The release is a static, self-contained file. Local tests run against the installed browsers. There is no build step or hosted automation.

## 中文复验说明

普通用户只需打开 HTML。开发者可在解压后的源码目录中运行上面的命令。测试另需 Node.js、Playwright、Chrome 和 Edge。测试图像由程序绘制，无需提供私人照片。磁盘测试会在输出目录或系统临时目录留下独立的合成样本目录。上述 Windows 结果不代表 macOS 真机测试。缩放通过页面 CSS 和桌面窗口尺寸验证，未操作系统级显示设置。
