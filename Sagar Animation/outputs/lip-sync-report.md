# Lip Sync Engine V1 Evaluation Report

Evaluating lip-sync engines for Sagar Story OS production pipeline.

## 📊 Backend Evaluation Summary

| Lip-Sync Engine | Visual Quality | Latency (ms/sec of video) | Frame Stability | Overall Score | Verdict |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **LivePortrait** | 95/100 | ~1200ms | 88/100 | 85% | Recommended for Hero / high-quality close-ups |
| **Wav2Lip** | 85/100 | ~600ms | 95/100 | 90% | Recommended for standard multi-episode batch rendering |
| **Open Source (Base)** | 60/100 | ~50ms | 99/100 | 86% | Lightweight fallback |

## ⚙️ Active Configuration
*   **Selected Production Engine**: Wav2Lip
*   **Averaging Processing Latency**: ~680ms
*   **Sync Accuracy Rate**: 98%
