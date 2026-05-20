# AI Image Cleaner / AI 图片净化工具

A lightweight browser extension that automatically cleans metadata from AI-generated images, including EXIF and C2PA.  
一个轻量级浏览器插件，可自动清理 AI 生成图片中的元数据，包括 EXIF 和 C2PA。

Everything runs locally in your browser.  
整个过程完全在浏览器本地完成。

No upload. No server. No tracking.  
不会上传，不使用服务器，无追踪。

---

## Features / 功能

- **One-click clean download / 一键净化下载**  
- **Remove most EXIF metadata / 移除大部分 EXIF 元数据**  
- **Remove most C2PA metadata / 移除大部分 C2PA 元数据**  
- **Remove software export information / 移除软件导出信息**  
- **Local browser processing / 本地浏览器处理**  
- **Firefox support / 支持 Firefox**  
- **Chrome support / 支持 Chrome**  
- **Lightweight / 轻量级**  
- **No external dependencies / 无第三方依赖**

---

## How It Works / 工作原理

The extension:

1. Detects AI-generated images on the page  
2. Fetches the image locally  
3. Redraws the image into a browser canvas  
4. Exports a new clean PNG image  

插件流程：

1. 自动识别页面中的 AI 图片  
2. 在本地读取图片  
3. 使用 Canvas 重新绘制图像  
4. 导出新的净化 PNG 图片  

This removes most embedded metadata while preserving the visible image.  
最大程度移除元数据，同时保留图片可见内容。

---

## Demo Screenshot / 演示截图

![Preview Screenshot](screenshots/demo.png)

> ⚠️ 确保 `screenshots/demo.png` 文件已上传到仓库中，并且路径大小写完全一致。

---

## Installation / 安装方法

### Firefox

1. Open: `about:debugging#/runtime/this-firefox`  
2. Click: **Load Temporary Add-on / 临时载入附加组件**  
3. Select: `manifest.json`

### Chrome

1. Open: `chrome://extensions/`  
2. Enable: **Developer Mode / 开发者模式**  
3. Click: **Load unpacked / 加载已解压的扩展程序**  
4. Select the extension folder / 选择插件目录

---

## File Structure / 文件结构
ai-image-cleaner/
├── manifest.json
├── content.js
├── icon.png
├── README.md
└── screenshots/
└── demo.png

---

## Disclaimer / 免责声明

This tool removes most standard metadata such as:  
本工具移除大部分常规元数据：

- EXIF  
- GPS  
- C2PA  
- Software export information / 软件导出信息

It does NOT guarantee removal of:  
无法保证移除：

- Robust invisible watermarks / 鲁棒隐形水印  
- Frequency-domain watermarks / 频域隐形水印  
- Pixel-level AI signatures / AI 像素签名

---

## License / 许可协议

MIT License
