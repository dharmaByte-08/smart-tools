# SmartToolsHub — Tool Documentation (Planning)

Each tool will document: purpose, inputs, processing, output, libraries, validation, errors, limitations, test scenarios. Implementation details are filled in during Phases 2–5.

---

## Image tools

### 1. Image Compressor

| Field | Detail |
|-------|--------|
| Route slug | `image-compressor` |
| Input | JPG, JPEG, PNG, WebP |
| Libraries | `browser-image-compression`, Canvas fallback |
| Options | Quality 0–1, optional target KB (best-effort loop) |
| Output | Same family format (user choice where applicable) |
| Limits | e.g. 25 MB per file; warn on very large dimensions |
| Tests | Valid compress; corrupt file; target size unreachable |

### 2. Image Resizer

| Input | Raster images |
| Options | W×H, aspect lock, % scale |
| Processing | Canvas drawImage |
| Tests | Aspect lock; only width; invalid dimensions |

### 3. JPG to PNG

| Processing | Canvas → `toBlob('image/png')` |

### 4. PNG to JPG

| Options | Background color for transparency |
| Processing | Fill bg → export JPEG quality |

### 5. Image Cropper

| Libraries | **react-easy-crop** (recommended) or custom canvas |
| Options | Aspect ratios + free crop |
| Tests | Crop bounds; full image crop |

### 6. Image Rotator & Flipper

| Processing | Canvas transforms |
| Output | User-selected format |

---

## PDF tools

### 7. PDF Merge

| Libraries | `pdf-lib` |
| UX | Drag reorder file list |
| Tests | 2+ PDFs; single PDF; encrypted PDF error |

### 8. PDF Split

| Options | Ranges, individual pages |
| Output | One or multiple PDF blobs (ZIP if many) |

### 9. PDF to JPG

| Libraries | `pdfjs-dist`, Canvas, optional JSZip |
| Options | Page selection, scale/DPI |
| Risk | Memory on large page count — batch with limits |

### 10. JPG to PDF

| Libraries | `pdf-lib` |
| Options | Page size, orientation, margins, image order |

### 11. PDF Compressor

| Reality | Often minimal savings; may only optimize structure |
| UX | Honest messaging; show before/after size |

### 12. PDF Rotate

| Libraries | `pdf-lib` `setRotation` per page |

### 13. PDF Page Extractor

| Libraries | `pdf-lib` copy pages |

### 14. PDF Page Organizer

| Libraries | PDF.js thumbnails + `pdf-lib` reorder |
| UX | Drag-drop thumbnail grid |

### 15. PDF Watermark

| Options | Text, size, opacity, position, rotation |
| Libraries | `pdf-lib` drawText on each page |

### 16. PDF Page Remover

| UX | Thumbnail select + confirm dialog |

---

## QR tools

### 17. QR Code Generator

| Libraries | `qrcode` |
| Types | URL, text, email, tel, custom |
| Output | PNG download; SVG if supported |

### 18. QR Code Scanner

| Libraries | `html5-qrcode` |
| Modes | File upload; camera (HTTPS/localhost) |
| Safety | Display decoded text; no auto-open URL |

### 19. Wi-Fi QR Generator

| Format | `WIFI:T:WPA;S:...;P:...;H:true;;` |

### 20. Contact QR (vCard)

| Format | vCard 3.0/4.0 string in QR |

---

## Document & text tools

### 21. Word Counter

| Metrics | Words, chars, chars no spaces, sentences, paragraphs, reading time |

### 22. Character Counter

| Real-time | On input change |

### 23. Text Case Converter

| Modes | upper, lower, title, sentence, toggle |
| Actions | Copy, download .txt |

### 24. Remove Extra Spaces

| Rules | Collapse spaces, trim lines, collapse 3+ newlines to 2 |

### 25. Text to PDF

| Critical | Embed Noto Gujarati / Devanagari for gu/hi content |
| Libraries | `pdf-lib` + font files |
| Options | Page size, font size, family (from embedded set), margins |
| Tests | Gujarati paragraph; Hindi paragraph; long Unicode |

---

## Shared validation matrix

| Check | Applied to |
|-------|------------|
| MIME + extension | File tools |
| Max size | All uploads |
| PDF encrypt/password | pdf-lib load failure → friendly message |
| Empty text | Text tools |
| Camera permission | QR scanner |

## Shared test scenarios (E2E smoke)

- Load tool route in `/en/`, switch to `/hi/`, strings change.
- Upload wrong type → error.
- Happy path → download file size > 0.
- Reset clears preview and revokes URLs.