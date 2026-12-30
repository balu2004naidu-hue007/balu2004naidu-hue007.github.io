# Balaji Naidu V · Engineering portfolio

[Open the website](https://balu2004naidu-hue007.github.io/) · [Interactive lab](https://balu2004naidu-hue007.github.io/#lab)

This static portfolio runs without external scripts or API keys. Run `python -m http.server 8000` in the root and open http://localhost:8000. The board viewer needs WebGL. Use the linked schematic PDF if it is unavailable.

## Evidence and scope

- [OBC6B](https://github.com/balu2004naidu-hue007/OBC6B/tree/32b07f655812e4a9e4238ffd252d667897248444) provides the standalone mission replay and board explorer. The cover illustration uses the KiCad Node front copper export with display colors changed. Board geometry and behavior are design artifacts. No flight or physical validation is claimed.
- [RISC-V DMA](https://github.com/balu2004naidu-hue007/riscv-dma-controller#cpu-vs-dma-simulator-cycle-results) provides the three recorded cycle comparisons. Each includes setup and polling for DMA.
- SPI, CAN and recovery examples are simplified teaching models in site.js. Follow the source links for the actual RTL and C++ test suites. The live microkernel lab is hosted by its own repository.
- Public résumé copies omit the phone number.

## Smoke tests

Check all project filters, the four lab tabs and direct links. Compare 16 and 256 bytes, change the SPI mode and byte, inject 32 CAN errors, then compare persistent and temporary faults. Verify the four PDFs, the six mission scenarios and board selection. Test narrow and wide screens.
The [sugarcane prototype photographs](https://github.com/balu2004naidu-hue007/Sugarcane-Maturity-Detector/tree/main/assets) show assembly, the OLED and two dashboard examples. They do not establish classification accuracy.

## Browser regression

Install Python Playwright and Chromium, then run `python tests/portfolio.py` from the site root to check mobile and desktop navigation, gallery images, downloads, lab controls and the OBC6B viewers.
