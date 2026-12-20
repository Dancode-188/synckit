window.BENCHMARK_DATA = {
  "lastUpdate": 1797740117777,
  "repoUrl": "https://github.com/Dancode-188/synckit",
  "entries": {
    "Rust Benchmark": [
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "712e74ed5794114f0a61e25d5687e28fe42ca467",
          "message": "fix(ci): grant write permission for benchmark data push\n\nThe benchmark-action needs contents: write to push results to the\ngh-pages branch.",
          "timestamp": "2026-02-08T17:31:44Z",
          "url": "https://github.com/Dancode-188/synckit/commit/712e74ed5794114f0a61e25d5687e28fe42ca467"
        },
        "date": 1770572473720,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2147,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10573,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20673,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105123,
            "range": "± 4091",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1737,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17634,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134055,
            "range": "± 1574",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11606,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 231,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 524,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3311,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1870,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 690,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7100,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 70718,
            "range": "± 1373",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1397,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10579,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20797,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113934,
            "range": "± 488",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1456,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4900,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10636,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20646,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2132,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10084,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19904,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103645,
            "range": "± 932",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16465,
            "range": "± 336",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50157,
            "range": "± 2514",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 105984,
            "range": "± 1563",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2944,
            "range": "± 10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4f001bcd95df68c617cd5156088be0ddc57e915f",
          "message": "release: v0.3.0 — Production-Ready Multi-Language Servers\n\nv0.3.0: Production-Ready Multi-Language Servers",
          "timestamp": "2026-02-10T13:44:13Z",
          "url": "https://github.com/Dancode-188/synckit/commit/4f001bcd95df68c617cd5156088be0ddc57e915f"
        },
        "date": 1771123459231,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2207,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10675,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21475,
            "range": "± 455",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105605,
            "range": "± 1186",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1837,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18112,
            "range": "± 377",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136271,
            "range": "± 4017",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 102,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9468,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 39,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 234,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 519,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3348,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1916,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 706,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7083,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 70708,
            "range": "± 1790",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1401,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10757,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21245,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 116149,
            "range": "± 1347",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1470,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5379,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10772,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21238,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2177,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10314,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19921,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102099,
            "range": "± 2604",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16531,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50112,
            "range": "± 798",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107569,
            "range": "± 1320",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2942,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1771728003209,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 77,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2144,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10638,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20701,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 104742,
            "range": "± 1133",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1751,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18435,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136520,
            "range": "± 2780",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 106,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9226,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 229,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 495,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3243,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1837,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 700,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6931,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 70591,
            "range": "± 1374",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1395,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10644,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20882,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113048,
            "range": "± 580",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1543,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5018,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10572,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20640,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2108,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10123,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19772,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103108,
            "range": "± 957",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16387,
            "range": "± 391",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 49708,
            "range": "± 797",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 105713,
            "range": "± 1558",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2924,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1772333215829,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2218,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10733,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21104,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105824,
            "range": "± 2453",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1833,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18409,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 138461,
            "range": "± 1535",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 105,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10558,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 145,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 234,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 520,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3326,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1877,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 692,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7001,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69407,
            "range": "± 944",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1417,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10740,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20967,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115758,
            "range": "± 2200",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1458,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4965,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10779,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21084,
            "range": "± 3033",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2129,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10260,
            "range": "± 425",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20009,
            "range": "± 591",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103965,
            "range": "± 2711",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16865,
            "range": "± 369",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50768,
            "range": "± 864",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107927,
            "range": "± 1716",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2963,
            "range": "± 12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1772937453438,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2221,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10722,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21014,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106768,
            "range": "± 668",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1742,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18769,
            "range": "± 282",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 148058,
            "range": "± 2388",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11525,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 142,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 234,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 529,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3305,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1898,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 690,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6882,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68883,
            "range": "± 1244",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1426,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10799,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21279,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113632,
            "range": "± 722",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1470,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5023,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10851,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21246,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2179,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10351,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20398,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103601,
            "range": "± 1099",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16731,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50159,
            "range": "± 864",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 106832,
            "range": "± 1607",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2974,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1773543099764,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 84,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2215,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10699,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20965,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105493,
            "range": "± 621",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1794,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 19683,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 138902,
            "range": "± 2831",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10040,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 149,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 232,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 512,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3281,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1890,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 695,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6963,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69470,
            "range": "± 639",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1422,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10694,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20940,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 116595,
            "range": "± 1482",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1474,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4984,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10825,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21040,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2232,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10208,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20371,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104636,
            "range": "± 2031",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16776,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50557,
            "range": "± 790",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107169,
            "range": "± 1382",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2843,
            "range": "± 12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1774147409186,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2204,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10492,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20678,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105242,
            "range": "± 2259",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1814,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18198,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 137027,
            "range": "± 1819",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9820,
            "range": "± 431",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 113,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 248,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 534,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3399,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1870,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 689,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6831,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68524,
            "range": "± 2731",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1433,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10780,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21019,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113737,
            "range": "± 1136",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1466,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4940,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10820,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20983,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2153,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10316,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20189,
            "range": "± 350",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103828,
            "range": "± 2811",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16678,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 49983,
            "range": "± 804",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 106579,
            "range": "± 1313",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2953,
            "range": "± 21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1774752826695,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2211,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10758,
            "range": "± 182",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20964,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106169,
            "range": "± 622",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1797,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18491,
            "range": "± 330",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 142629,
            "range": "± 3629",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11923,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 149,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 230,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 485,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3268,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1903,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 684,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6735,
            "range": "± 166",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68778,
            "range": "± 533",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1453,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10817,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21435,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 116561,
            "range": "± 528",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1475,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4992,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10849,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21399,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2163,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10242,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20251,
            "range": "± 304",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104060,
            "range": "± 3773",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16737,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50887,
            "range": "± 785",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 108381,
            "range": "± 1020",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2888,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1775357766729,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2472,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 11832,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 23220,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 115985,
            "range": "± 710",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1953,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 19521,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 147584,
            "range": "± 2863",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 128,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11889,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 231,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 510,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3288,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1912,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 696,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7053,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69814,
            "range": "± 592",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1405,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10705,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20964,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113017,
            "range": "± 895",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1460,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4909,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10735,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20920,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2123,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10243,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20277,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102888,
            "range": "± 1089",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16690,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50376,
            "range": "± 741",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 106806,
            "range": "± 1673",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2903,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1775962922116,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 78,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2162,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10472,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20909,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 101041,
            "range": "± 1451",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1808,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17861,
            "range": "± 611",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136323,
            "range": "± 3728",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 107,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10438,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 151,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 231,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 514,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3270,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1871,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 689,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6924,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68736,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1446,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10628,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21027,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 110737,
            "range": "± 2893",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1500,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5022,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10762,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20889,
            "range": "± 428",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2132,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10195,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20682,
            "range": "± 394",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103224,
            "range": "± 1407",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16779,
            "range": "± 502",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 52341,
            "range": "± 1283",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 109929,
            "range": "± 1861",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2896,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8e6359b7cedbfcb795a85ee12cac394c4ebd40b4",
          "message": "fix(demo): allow typing \"?\" in editable areas (#112)\n\nSkip the help panel shortcut when focus is on an input, textarea,\nor contenteditable element so the character is inserted normally.\n\nFixes #109",
          "timestamp": "2026-02-17T00:37:42Z",
          "url": "https://github.com/Dancode-188/synckit/commit/8e6359b7cedbfcb795a85ee12cac394c4ebd40b4"
        },
        "date": 1776568008516,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2234,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 11216,
            "range": "± 366",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21838,
            "range": "± 598",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 108486,
            "range": "± 2926",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1500,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 15184,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 112831,
            "range": "± 2735",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9559,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 249,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 552,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3321,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 2042,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 645,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6441,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 64272,
            "range": "± 976",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1318,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10721,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21150,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 111432,
            "range": "± 3856",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1644,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5142,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10789,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21065,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2213,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10721,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 21459,
            "range": "± 383",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 108614,
            "range": "± 1087",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 17405,
            "range": "± 355",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 52689,
            "range": "± 1167",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 111594,
            "range": "± 1840",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2743,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1777174197947,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2262,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10632,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20820,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105928,
            "range": "± 619",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1718,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17447,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 133544,
            "range": "± 1055",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 8860,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 142,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 235,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 520,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3364,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1924,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 692,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6819,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69352,
            "range": "± 1213",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1433,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10832,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21205,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115737,
            "range": "± 2025",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1473,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5044,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10965,
            "range": "± 254",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21216,
            "range": "± 484",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2203,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10234,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20260,
            "range": "± 233",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103519,
            "range": "± 1037",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16889,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50622,
            "range": "± 3076",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107881,
            "range": "± 2070",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2959,
            "range": "± 15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1777779751504,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2256,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10801,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20960,
            "range": "± 582",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106499,
            "range": "± 1059",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1730,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17702,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 135639,
            "range": "± 1728",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10655,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 233,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 510,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3366,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1900,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 692,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6852,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68249,
            "range": "± 1401",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1434,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10703,
            "range": "± 310",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20992,
            "range": "± 183",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114842,
            "range": "± 869",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1461,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4961,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10822,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21042,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2130,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10302,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20468,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104356,
            "range": "± 974",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 17024,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50058,
            "range": "± 823",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107711,
            "range": "± 1608",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2944,
            "range": "± 10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1778384722740,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2189,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10642,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20937,
            "range": "± 423",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106688,
            "range": "± 1491",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1769,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17990,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 137289,
            "range": "± 2835",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10008,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 235,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 530,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3354,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1882,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 670,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6791,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69971,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1427,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10814,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20895,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114682,
            "range": "± 744",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1453,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5387,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10708,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20800,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2156,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10132,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19960,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102318,
            "range": "± 4968",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16866,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50228,
            "range": "± 2244",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107019,
            "range": "± 1211",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2967,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1778989971783,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 114,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2442,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 12783,
            "range": "± 550",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 24498,
            "range": "± 539",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105991,
            "range": "± 2216",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1901,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 19331,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 149913,
            "range": "± 4446",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 122,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 12829,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 227,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 512,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3419,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1935,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 687,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6888,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69003,
            "range": "± 533",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1465,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10609,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20976,
            "range": "± 254",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112172,
            "range": "± 2363",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1504,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4988,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10620,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20875,
            "range": "± 653",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2089,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10509,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20735,
            "range": "± 343",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 105868,
            "range": "± 1204",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16744,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50777,
            "range": "± 1717",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110742,
            "range": "± 2072",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2904,
            "range": "± 46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1779595472297,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2207,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10652,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20793,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106629,
            "range": "± 704",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1717,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17444,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 133006,
            "range": "± 1156",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9228,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 235,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 535,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3342,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1895,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 679,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6747,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69156,
            "range": "± 685",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1439,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10767,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20950,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114457,
            "range": "± 2610",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1494,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5001,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10790,
            "range": "± 383",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20994,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2139,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10206,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20222,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103276,
            "range": "± 871",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16750,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51964,
            "range": "± 2280",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107354,
            "range": "± 1297",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2883,
            "range": "± 26",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1780201002381,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2110,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10242,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20423,
            "range": "± 334",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 99140,
            "range": "± 883",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1703,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17791,
            "range": "± 495",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 132462,
            "range": "± 1191",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10166,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 234,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 509,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3246,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1908,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 691,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6886,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69097,
            "range": "± 931",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1464,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10657,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20708,
            "range": "± 769",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 111678,
            "range": "± 3559",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1512,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5030,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10663,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20792,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2102,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10501,
            "range": "± 514",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20971,
            "range": "± 911",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104865,
            "range": "± 8594",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16740,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51115,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110139,
            "range": "± 2412",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2894,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1780806147372,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 71,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2223,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 11186,
            "range": "± 332",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21612,
            "range": "± 434",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106416,
            "range": "± 1295",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1511,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 15180,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 112435,
            "range": "± 990",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 90,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9413,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 141,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 246,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 620,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3381,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 2028,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 669,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6676,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 66561,
            "range": "± 1476",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1331,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10771,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21525,
            "range": "± 450",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112628,
            "range": "± 2154",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1685,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5146,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10849,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21433,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2204,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10703,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 21423,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 108076,
            "range": "± 1170",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 17451,
            "range": "± 378",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 52918,
            "range": "± 1366",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 111718,
            "range": "± 2106",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2799,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1781411466148,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 79,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2099,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10409,
            "range": "± 280",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20643,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 102048,
            "range": "± 2213",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 2578,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 25820,
            "range": "± 1055",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 141434,
            "range": "± 3030",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 188,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10391,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 150,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 107,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 231,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 516,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3263,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1918,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 689,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6888,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68894,
            "range": "± 517",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1466,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10729,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21140,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112013,
            "range": "± 1760",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1509,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5013,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10618,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20829,
            "range": "± 286",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2133,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10286,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 21469,
            "range": "± 749",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103377,
            "range": "± 1165",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16720,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51032,
            "range": "± 1143",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110020,
            "range": "± 2382",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2910,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1782017334373,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2179,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10231,
            "range": "± 166",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20089,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 101157,
            "range": "± 1273",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1710,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17738,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 133493,
            "range": "± 984",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 105,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9197,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 40,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 148,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 229,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 510,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3391,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1957,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 686,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6870,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68601,
            "range": "± 783",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1423,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10657,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20758,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 110866,
            "range": "± 567",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1502,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5007,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10710,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20744,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2105,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10245,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20564,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102596,
            "range": "± 1348",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16753,
            "range": "± 180",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51204,
            "range": "± 1194",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110079,
            "range": "± 2332",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2896,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1782620115081,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2224,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10765,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21034,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106828,
            "range": "± 673",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1746,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17439,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 133875,
            "range": "± 1387",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 10520,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 233,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 494,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3362,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1920,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 685,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6869,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68908,
            "range": "± 906",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1500,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10888,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21354,
            "range": "± 536",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 116319,
            "range": "± 2130",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1493,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4964,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10695,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21253,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2174,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10248,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20153,
            "range": "± 370",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103894,
            "range": "± 2036",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16794,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51301,
            "range": "± 1047",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 109091,
            "range": "± 1628",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2936,
            "range": "± 9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1783223358722,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1379,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 6557,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 12888,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 66355,
            "range": "± 872",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 870,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 8907,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 66100,
            "range": "± 893",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 5581,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 82,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 155,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 389,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2235,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1488,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 407,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 3964,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 39704,
            "range": "± 576",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 737,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 6833,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 13560,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 70866,
            "range": "± 513",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 934,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 3179,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 6818,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 13451,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1440,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 6614,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 13094,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 64583,
            "range": "± 643",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 11331,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 32374,
            "range": "± 770",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 69035,
            "range": "± 1296",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1546,
            "range": "± 27",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1783826667686,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 77,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2180,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10671,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20861,
            "range": "± 444",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 107327,
            "range": "± 2999",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1730,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17987,
            "range": "± 787",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136643,
            "range": "± 6648",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 105,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9890,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 146,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 237,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 493,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3418,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1919,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 687,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6850,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69008,
            "range": "± 458",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1427,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10750,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21166,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115427,
            "range": "± 834",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1459,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4948,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10746,
            "range": "± 563",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20975,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2183,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10381,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20281,
            "range": "± 346",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103778,
            "range": "± 1604",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16820,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50608,
            "range": "± 980",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107214,
            "range": "± 1320",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2918,
            "range": "± 9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "dancode-188",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "82bff97d453ce0552fee5afb5490d52646b058ef",
          "message": "chore(wasm): rebuild artifacts for wasm-bindgen 0.2.118\n\nRegenerate JS bindings, TypeScript declarations, and gzipped binary\nfor both default and lite variants using wasm-bindgen 0.2.118.\n\nThe default variant .wasm.gz shrinks from 162KB to 145KB because\nwasm-opt now runs correctly with the fixed feature flags.",
          "timestamp": "2026-04-25T22:38:57Z",
          "url": "https://github.com/Dancode-188/synckit/commit/82bff97d453ce0552fee5afb5490d52646b058ef"
        },
        "date": 1784430329469,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2184,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10582,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20794,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106053,
            "range": "± 2459",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1743,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17601,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 135101,
            "range": "± 1714",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9185,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 145,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 109,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 234,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 494,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3394,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1884,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 687,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6829,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68220,
            "range": "± 1320",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1438,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10693,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21107,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114986,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1457,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4957,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10869,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20988,
            "range": "± 990",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2181,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10309,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20025,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103068,
            "range": "± 875",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16683,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50566,
            "range": "± 812",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107262,
            "range": "± 1550",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2939,
            "range": "± 13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1785036278112,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2094,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10400,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20439,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 101919,
            "range": "± 1031",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1703,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17489,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 133095,
            "range": "± 1489",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 102,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9480,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 147,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 228,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 474,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3387,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1877,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 700,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7016,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69572,
            "range": "± 765",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1493,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10655,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20790,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 110411,
            "range": "± 627",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1545,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5126,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10707,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20993,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2147,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10567,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20706,
            "range": "± 343",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104604,
            "range": "± 1400",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16811,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51417,
            "range": "± 1124",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110584,
            "range": "± 2178",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2905,
            "range": "± 17",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1785641012312,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2179,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10693,
            "range": "± 315",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21019,
            "range": "± 505",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106934,
            "range": "± 723",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1752,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17641,
            "range": "± 339",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134595,
            "range": "± 1616",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9676,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 233,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 482,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3297,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1886,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 682,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6776,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68090,
            "range": "± 749",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1384,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10698,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21149,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115196,
            "range": "± 2304",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1451,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4924,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10800,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21337,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2163,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10414,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20424,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102398,
            "range": "± 1071",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16998,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51107,
            "range": "± 835",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107792,
            "range": "± 1272",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2911,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1786241027277,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 60,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2196,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10660,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20986,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105983,
            "range": "± 530",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1444,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 14603,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 106548,
            "range": "± 927",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9906,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 130,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 99,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 248,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 564,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3379,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 2117,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 635,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6323,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 62898,
            "range": "± 5722",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1144,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10624,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20908,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 108192,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1581,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5328,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10626,
            "range": "± 307",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20683,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2206,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10347,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20621,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103340,
            "range": "± 690",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 17821,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 52302,
            "range": "± 1054",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110368,
            "range": "± 1939",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2537,
            "range": "± 48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1786844136683,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 80,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2176,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10373,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20480,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 103224,
            "range": "± 1134",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1724,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17828,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134017,
            "range": "± 934",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 106,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 8757,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 147,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 110,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 231,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 501,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3277,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1954,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 695,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6903,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69453,
            "range": "± 753",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1480,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10513,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20862,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 111339,
            "range": "± 724",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1538,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5029,
            "range": "± 236",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10692,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20729,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2136,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10196,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20563,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104085,
            "range": "± 1375",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16606,
            "range": "± 410",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50652,
            "range": "± 1723",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 110424,
            "range": "± 2167",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2910,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1787449078907,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 75,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2169,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10536,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20739,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 108542,
            "range": "± 736",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1805,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18134,
            "range": "± 2045",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134473,
            "range": "± 4887",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 105,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9167,
            "range": "± 227",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 229,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 527,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3301,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1893,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 691,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6927,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 69516,
            "range": "± 1272",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1429,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10623,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20780,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114989,
            "range": "± 1409",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1453,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4924,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10731,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20844,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2132,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10151,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19798,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 102752,
            "range": "± 1188",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16580,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50278,
            "range": "± 926",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107261,
            "range": "± 1248",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2959,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1788064372974,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 75,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2151,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10590,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20700,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106254,
            "range": "± 932",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1731,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17662,
            "range": "± 444",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136029,
            "range": "± 2063",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 104,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11517,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 108,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 233,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 522,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3312,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1896,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 688,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6905,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68916,
            "range": "± 598",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1425,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10645,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20608,
            "range": "± 465",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112546,
            "range": "± 1079",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1463,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4927,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10635,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20806,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2135,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10059,
            "range": "± 319",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20012,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103282,
            "range": "± 1422",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16456,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 49760,
            "range": "± 1155",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 106866,
            "range": "± 2350",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2940,
            "range": "± 39",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1788666239651,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 61,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 21,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1676,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 8399,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 16559,
            "range": "± 482",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 77431,
            "range": "± 549",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1314,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 13534,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 103350,
            "range": "± 1862",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 7043,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 112,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 94,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 217,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 472,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2633,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1541,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 560,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 5617,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 55925,
            "range": "± 776",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1170,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 8270,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 16188,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 85299,
            "range": "± 1033",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1223,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4035,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 8305,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 16154,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1676,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 7995,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 15793,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 79200,
            "range": "± 504",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 12966,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 38600,
            "range": "± 707",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 84948,
            "range": "± 1721",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2194,
            "range": "± 3",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1789272132227,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2191,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10625,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20914,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 107895,
            "range": "± 791",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1705,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17518,
            "range": "± 299",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134899,
            "range": "± 1861",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 109,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 12007,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 228,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 517,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3304,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1877,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 685,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6824,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68562,
            "range": "± 563",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1449,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10659,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20944,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 113971,
            "range": "± 1362",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1495,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4974,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10914,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21071,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2161,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10318,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20289,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 103926,
            "range": "± 1028",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16710,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50431,
            "range": "± 792",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107224,
            "range": "± 1701",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2975,
            "range": "± 9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1789877464638,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 75,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 29,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2190,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10575,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20789,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106819,
            "range": "± 644",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1741,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17758,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136878,
            "range": "± 2005",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 107,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9329,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 229,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 524,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3297,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1880,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 705,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 7025,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 70806,
            "range": "± 2422",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1433,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10845,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 21177,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115767,
            "range": "± 1064",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1474,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 5470,
            "range": "± 270",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10916,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 21235,
            "range": "± 335",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2213,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10258,
            "range": "± 317",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20233,
            "range": "± 566",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104910,
            "range": "± 2934",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16841,
            "range": "± 735",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 51030,
            "range": "± 983",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107756,
            "range": "± 1409",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2944,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1790483434243,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 45,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1648,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 7608,
            "range": "± 348",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 14620,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 73906,
            "range": "± 2548",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 965,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 10629,
            "range": "± 645",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 82272,
            "range": "± 2898",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 63,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 7360,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 97,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 76,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 178,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 471,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2382,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1491,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 469,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 4592,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 45654,
            "range": "± 2421",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 819,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 7742,
            "range": "± 408",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 15171,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 78896,
            "range": "± 4036",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1150,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 3682,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 7720,
            "range": "± 290",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 15084,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1550,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 7581,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 15208,
            "range": "± 607",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 74641,
            "range": "± 3686",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 13001,
            "range": "± 609",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 38337,
            "range": "± 881",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 81520,
            "range": "± 1915",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1805,
            "range": "± 88",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1791090293281,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 77,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 33,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2204,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10834,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 21267,
            "range": "± 384",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 106189,
            "range": "± 544",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1782,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17897,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 136025,
            "range": "± 4585",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11725,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 144,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 226,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 524,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3274,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1911,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 679,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6780,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 68028,
            "range": "± 1373",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1441,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10587,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20672,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 115672,
            "range": "± 877",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1446,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4867,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10579,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20609,
            "range": "± 445",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2166,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10200,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20206,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104116,
            "range": "± 953",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16528,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50361,
            "range": "± 794",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 106842,
            "range": "± 2850",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2904,
            "range": "± 36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1791694465286,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 76,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 2180,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10609,
            "range": "± 400",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20733,
            "range": "± 183",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 105411,
            "range": "± 1282",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1790,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 18400,
            "range": "± 439",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 134472,
            "range": "± 1630",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 107,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11686,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 225,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 524,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3270,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1896,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 674,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6800,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 67898,
            "range": "± 599",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1434,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10561,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20896,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 114372,
            "range": "± 968",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1459,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4913,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10619,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20757,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 2242,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 10272,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 20438,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 104430,
            "range": "± 1499",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 16723,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 50343,
            "range": "± 819",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 107574,
            "range": "± 1491",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2909,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1792295260458,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1694,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 8079,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 16026,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 77746,
            "range": "± 690",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1300,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 13520,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 102720,
            "range": "± 546",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 6696,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 97,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 223,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 490,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2686,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1535,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 567,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 5674,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 56782,
            "range": "± 1905",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1132,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 8277,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 16182,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 85361,
            "range": "± 451",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1180,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4040,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 8418,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 16105,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1709,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 8110,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 15997,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 79061,
            "range": "± 564",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 13264,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 39651,
            "range": "± 678",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 85286,
            "range": "± 1526",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2165,
            "range": "± 109",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1792900543240,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1428,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 8877,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 17833,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 91084,
            "range": "± 4481",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1110,
            "range": "± 182",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 11284,
            "range": "± 494",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 81015,
            "range": "± 705",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11192,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 78,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 185,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 705,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2528,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1560,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 483,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 4915,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 49210,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1158,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 8997,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 18142,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 95010,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1334,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4386,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 9056,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 18002,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1456,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 8711,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 17692,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 90849,
            "range": "± 482",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 14892,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 42860,
            "range": "± 325",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 87723,
            "range": "± 720",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2208,
            "range": "± 13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "id": "6516a70ceb2b522248e97db34b1ad3652bf386c8",
          "message": "docs: say how this was built, and drop the adjectives\n\nA \"How this was built\" section states the LLM's share and mine.\nThe production-ready and battle-tested labels are gone; the\nfeature lists and the test suites already say what works. The\ndata-integrity bullets now say what actually happens on conflict:\ntext merges through Fugue and Peritext, document fields resolve\nby LWW, and the TLA+ line points at the specs instead of an\nanecdote.",
          "timestamp": "2026-07-20T00:04:08Z",
          "url": "https://github.com/Dancode-188/synckit/commit/6516a70ceb2b522248e97db34b1ad3652bf386c8"
        },
        "date": 1793509725932,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 70,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1748,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10126,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 20055,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 103369,
            "range": "± 2673",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1788,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 17072,
            "range": "± 400",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 128596,
            "range": "± 2516",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 87,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 14304,
            "range": "± 442",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 191,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 557,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2669,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1432,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 598,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6008,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 60625,
            "range": "± 1451",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1597,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10143,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20028,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112881,
            "range": "± 560",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1681,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4989,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10160,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 19871,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1765,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 9513,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 18983,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 99319,
            "range": "± 1213",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 14749,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 47471,
            "range": "± 930",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 98522,
            "range": "± 7337",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2976,
            "range": "± 17",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1794114796845,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 32,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1143,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 6362,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 12854,
            "range": "± 213",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 66589,
            "range": "± 1259",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 895,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 7799,
            "range": "± 538",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 58453,
            "range": "± 3528",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 41,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 7438,
            "range": "± 245",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 79,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 135,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 525,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 1808,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1131,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 370,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 3581,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 37196,
            "range": "± 1261",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 886,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 6746,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 13713,
            "range": "± 529",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 74352,
            "range": "± 2571",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 982,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 3262,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 6821,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 13596,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1057,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 6249,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 12827,
            "range": "± 716",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 67472,
            "range": "± 2836",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 10941,
            "range": "± 727",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 31038,
            "range": "± 1874",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 63017,
            "range": "± 1022",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1581,
            "range": "± 119",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1794721077516,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1714,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 10034,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 19895,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 102798,
            "range": "± 790",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1818,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 16199,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 121263,
            "range": "± 2076",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 92,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 11754,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 86,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 190,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 388,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2627,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1431,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 598,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 6036,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 59310,
            "range": "± 742",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1561,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 10114,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 20044,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 112159,
            "range": "± 1153",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1647,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4963,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10132,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 20055,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1813,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 9742,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19163,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 99048,
            "range": "± 1043",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 14663,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 47336,
            "range": "± 700",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 99011,
            "range": "± 2085",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2946,
            "range": "± 45",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1795326726514,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1322,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 8091,
            "range": "± 334",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 16190,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 85931,
            "range": "± 5129",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1215,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 9863,
            "range": "± 861",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 74085,
            "range": "± 3216",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 52,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9575,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 97,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 173,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 351,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2251,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1440,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 455,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 4551,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 44859,
            "range": "± 764",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1058,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 8470,
            "range": "± 346",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 17053,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 91349,
            "range": "± 7629",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1236,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4167,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 8441,
            "range": "± 395",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 16782,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1297,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 7784,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 16029,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 83185,
            "range": "± 2025",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 13686,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 38741,
            "range": "± 582",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 79162,
            "range": "± 6192",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1924,
            "range": "± 43",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1795933600152,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1804,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 9949,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 19907,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 102002,
            "range": "± 821",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1785,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 15858,
            "range": "± 1360",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 118122,
            "range": "± 5469",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 13866,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 87,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 191,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 622,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2613,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1440,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 595,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 5985,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 59566,
            "range": "± 1097",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1542,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 9973,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 19719,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 109954,
            "range": "± 1079",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1652,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4929,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 9995,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 19598,
            "range": "± 292",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1777,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 9679,
            "range": "± 587",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19420,
            "range": "± 636",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 99770,
            "range": "± 2525",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 14812,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 46956,
            "range": "± 585",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 97905,
            "range": "± 1035",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2913,
            "range": "± 20",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1796539021493,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1297,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 7707,
            "range": "± 372",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 15518,
            "range": "± 776",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 77973,
            "range": "± 4268",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 862,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 9120,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 68677,
            "range": "± 2424",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 9510,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 99,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 159,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 623,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2200,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1293,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 448,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 4449,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 44603,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1035,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 7983,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 16069,
            "range": "± 275",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 84575,
            "range": "± 1373",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1184,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 3878,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 7948,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 16017,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1273,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 7554,
            "range": "± 267",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 15352,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 77809,
            "range": "± 2573",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 13075,
            "range": "± 564",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 38041,
            "range": "± 558",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 77525,
            "range": "± 1206",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1987,
            "range": "± 12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1797164820919,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 70,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1757,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 9968,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 19840,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 101651,
            "range": "± 1318",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1650,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 16762,
            "range": "± 822",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 123737,
            "range": "± 2697",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 12485,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 86,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 190,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 567,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 3569,
            "range": "± 493",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1426,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 581,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 5831,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 57740,
            "range": "± 2281",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 1572,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 9981,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 19955,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 110371,
            "range": "± 1312",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1644,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 4927,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 10053,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 19980,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1720,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 9581,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 19177,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 98823,
            "range": "± 1149",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 14725,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 46809,
            "range": "± 671",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 98678,
            "range": "± 1382",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 2906,
            "range": "± 53",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Daniel Bitengo",
            "username": "Dancode-188",
            "email": "danbitengo@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "00b059ca816eda2c4aa5d07a37e03f4e6d6057d8",
          "message": "docs: correct verification and stress-test claims (#132)\n\nCorrects docs that overstated what the TLA+ models and the stress test\nshow. The models check algorithm designs within small bounds, not the\nRust and TypeScript implementations, so \"zero data loss\" and \"TLA+ proof\"\nwere wrong. The stress-test figure also understated the recorded result\n(284 days, 24.5M operations, 99.99% acknowledged).\n\nDocs only, no code changes. Also removes the Yjs/Automerge/RGA\nverification comparison tables, and adds \"What verification covers\" to\nprotocol/tla/README.md.",
          "timestamp": "2026-11-05T07:53:58Z",
          "url": "https://github.com/Dancode-188/synckit/commit/00b059ca816eda2c4aa5d07a37e03f4e6d6057d8"
        },
        "date": 1797740116968,
        "tool": "cargo",
        "benches": [
          {
            "name": "single_field_update",
            "value": 42,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "field_get",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/10",
            "value": 1225,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/50",
            "value": 7578,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/100",
            "value": 14934,
            "range": "± 699",
            "unit": "ns/iter"
          },
          {
            "name": "document_merge/500",
            "value": 74385,
            "range": "± 3920",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/10",
            "value": 1042,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/100",
            "value": 8952,
            "range": "± 652",
            "unit": "ns/iter"
          },
          {
            "name": "batch_updates/1000",
            "value": 65777,
            "range": "± 3284",
            "unit": "ns/iter"
          },
          {
            "name": "conflict_resolution",
            "value": 46,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "document_to_json",
            "value": 8344,
            "range": "± 213",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_tick",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_compare",
            "value": 99,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/2",
            "value": 67,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/5",
            "value": 171,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/10",
            "value": 618,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_merge/50",
            "value": 2136,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_get",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "vector_clock_clone",
            "value": 1248,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/10",
            "value": 417,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/100",
            "value": 4288,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_ticks/1000",
            "value": 42453,
            "range": "± 1444",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/10",
            "value": 990,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/50",
            "value": 7577,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/100",
            "value": 15257,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "compute_delta/500",
            "value": 80056,
            "range": "± 1898",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/10",
            "value": 1139,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/25",
            "value": 3735,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/50",
            "value": 7576,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "compute_partial_delta/100",
            "value": 15190,
            "range": "± 682",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/10",
            "value": 1260,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/50",
            "value": 7158,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/100",
            "value": 14648,
            "range": "± 950",
            "unit": "ns/iter"
          },
          {
            "name": "apply_delta/500",
            "value": 74645,
            "range": "± 1711",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/2",
            "value": 12234,
            "range": "± 845",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/5",
            "value": 35477,
            "range": "± 1134",
            "unit": "ns/iter"
          },
          {
            "name": "merge_deltas/10",
            "value": 73526,
            "range": "± 6047",
            "unit": "ns/iter"
          },
          {
            "name": "empty_delta",
            "value": 1851,
            "range": "± 14",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}