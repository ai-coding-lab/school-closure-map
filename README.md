# school-closure-map

少子化で学校の光が消えていく様子を可視化するWebアプリ。2025→2050年のタイムラプスで都道府県別閉校リスクを表示。

## Quick Start

```bash
docker compose up -d
# http://localhost:8887
```

## Data Notice

本アプリはMEXT学校基本調査・社人研将来推計人口を参考にした**サンプルデータ**を使用しています。
将来の閉校を断定するものではなく、条件付き推計として参照してください。

## Structure

```
src/
├── index.html          # Main app (Canvas animation)
├── data.js             # Prefecture data & projection logic
├── summary.html        # Data table (auxiliary)
└── narration-script.json
```
