# 手機／網頁上的菜單辨識模型（PaddleOCR PP-OCRv5）

獨立網頁版在頁面裡用 ONNX Runtime Web 執行這些模型；APK 用 Android 版 ONNX Runtime（`onnxruntime-android` 1.31.1，MIT）在手機上直接執行（`PaddleOcr.java`）。都不需要網路上的 AI 服務。

| 檔案 | 來源 | 授權 |
|---|---|---|
| ppocrv5_det.onnx | RapidAI/RapidOCR（ModelScope）`onnx/PP-OCRv5/det/ch_PP-OCRv5_det_mobile.onnx` | Apache-2.0（PaddleOCR） |
| ppocrv5_rec.onnx | RapidAI/RapidOCR（ModelScope）`onnx/PP-OCRv5/rec/ch_PP-OCRv5_rec_mobile.onnx` | Apache-2.0（PaddleOCR） |
| ppocrv5_dict.txt | RapidAI/RapidOCR（ModelScope）`paddle/PP-OCRv5/rec/ch_PP-OCRv5_rec_mobile/ppocrv5_dict.txt` | Apache-2.0（PaddleOCR） |
| ort.wasm.min.js、ort-wasm-simd-threaded.mjs、ort-wasm-simd-threaded.wasm | npm `onnxruntime-web@1.31.1` 的 `dist/` | MIT（Microsoft） |

打包時 `build_standalone.py` 會把這個資料夾複製到 `web/ocr/`；`build_apk.py` 只把三個模型檔放進 APK 的 `assets/paddle/`。

## 授權條款

- PaddleOCR 模型與字典：Copyright (c) PaddlePaddle Authors，依 Apache License 2.0 授權，全文見 https://www.apache.org/licenses/LICENSE-2.0 。本專案沒有修改模型。
- ONNX Runtime：

```
MIT License

Copyright (c) Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
