#!/usr/bin/env python3
# 單字複習遊戲｜產檔後的自動檢查
#
# 用法（在 repo 根目錄執行）：
#   python3 scripts/audit.py                       # 跑四項不需要字表的檢查
#   python3 scripts/audit.py data/moe-2000-official.csv   # 六項全跑
#
# 規則出處是 data/_spec.md。這支腳本只檢查程式抓得到的部分。
# 抓不到的那一項要人工做：把每一組的組名念一遍，確認組裡每個字
# 都真的屬於那個名字（couch 擺進「寢具與布料」程式看不出問題）。

import csv
import glob
import os
import re
import sys
import collections

DATA = 'data'
DONE_TAGS_NOTE = '已經做成主題的字表標籤，用來檢查有沒有掉字'

def load():
    """讀 data/*.js，回傳 [(檔名, 主題名, [(組名, [(en, zh, tip)])])]"""
    out = []
    for f in sorted(glob.glob(os.path.join(DATA, '*.js'))):
        s = open(f, encoding='utf-8').read()
        m = re.search(r'title: "([^"]+)"', s)
        if not m:
            continue
        groups = []
        for g in re.finditer(r'\{ id: "[^"]+", name: "([^"]+)", items: \[(.*?)\n      \]\}', s, re.S):
            items = re.findall(r'en: "([^"]+)", zh: "([^"]+)"(?:, tip: (\w+))?', g.group(2))
            groups.append((g.group(1), items))
        out.append((os.path.basename(f), m.group(1), groups))
    return out

def check_size(topics, bad):
    print('## 一、尺（規格：一個主題 30-70 字、5-9 組，每組 5-10 對）')
    for f, title, gs in topics:
        n = sum(len(i) for _, i in gs)
        flags = []
        if not 30 <= n <= 70:
            flags.append('字數 %d' % n)
        if not 5 <= len(gs) <= 9:
            flags.append('組數 %d' % len(gs))
        for g, items in gs:
            if not 5 <= len(items) <= 10:
                flags.append('%s 有 %d 對' % (g, len(items)))
        if flags:
            bad.append(f)
            print('  [!] %-12s %s' % (f, ' / '.join(flags)))
    print('      檢查了 %d 個主題' % len(topics))

def check_dup_en(allw, bad):
    print('\n## 二、同一個英文被兩個主題重複收')
    c = collections.Counter(e.lower() for *_, e, z, t in allw)
    hit = False
    for e, n in c.items():
        if n > 1:
            hit = True
            bad.append('dup:' + e)
            where = ['%s/%s' % (t, g) for f, t, g, x, z, tip in allw if x.lower() == e]
            print('  [!] %-14s %s' % (e, ' '.join(where)))
    if not hit:
        print('      沒有')

def check_same_zh(allw, bad):
    print('\n## 三、中文完全相同（同組一定會壞配對；不同組也可能混淆）')
    byzh = collections.defaultdict(list)
    for f, t, g, e, z, tip in allw:
        byzh[z].append((t, g, e))
    hit = False
    for z, v in sorted(byzh.items()):
        if len(v) > 1:
            hit = True
            same_group = len({(t, g) for t, g, e in v}) == 1
            if same_group:
                bad.append('zh:' + z)
            print('  [%s] %-16s %s' % ('!' if same_group else ' ', z,
                  ' '.join('%s(%s/%s)' % (e, t, g) for t, g, e in v)))
    if not hit:
        print('      沒有')

def check_tips(topics, bad):
    print('\n## 四、tip 的兩個字有沒有在同一組')
    hit = False
    for f, title, gs in topics:
        bytip = collections.defaultdict(list)
        for g, items in gs:
            for e, z, tip in items:
                if tip:
                    bytip[tip].append((g, e))
        for tip, v in bytip.items():
            if len({g for g, _ in v}) > 1:
                hit = True
                bad.append('tip:' + f + tip)
                print('  [!] %-12s %-8s 被拆在 %s' % (f, tip,
                      ' / '.join('%s(%s)' % (e, g) for g, e in v)))
            elif len(v) == 1:
                hit = True
                bad.append('tip:' + f + tip)
                print('  [!] %-12s %-8s 只有 %s 一個字在用（對照的字可能被放到別的主題了）'
                      % (f, tip, v[0][1]))
    if not hit:
        print('      沒有')

def check_dropped(allw, rows, spec, bad):
    print('\n## 五、已做主題的標籤底下，沒收也沒寫進 _spec.md 的字')
    got = {e.lower() for *_, e, z, t in allw}
    # 哪些標籤已經做成主題了：看 _spec.md 的進度表
    tags = [t for t in ['職業', '交通', '身體部位', '健康', '家庭', '學校',
                        '動物與昆蟲', '時間', '房屋與居家', '運動與嗜好','食物與飲料', '餐具']
            if t in spec]
    miss = []
    for r in rows:
        w = r['英文'].split(' (')[0].strip().lower()
        if w in got or w in spec.lower():
            continue
        if not any(t in r['主題（課綱表三）'] for t in tags):
            continue
        miss.append((r['主題（課綱表三）'].split('、')[0], r['英文'].strip(),
                     r['中文'].strip(), r['級別'].strip()))
    for t, w, z, l in sorted(miss):
        bad.append('drop:' + w)
        print('  [!] [%s] %s %s %s' % (t, w, z, '（基本）' if l == '基本' else ''))
    if not miss:
        print('      沒有')

def check_dev(allw, rows, spec, bad):
    print('\n## 六、中文和字表不同，但沒記進偏離字表')
    src = {r['英文'].split(' (')[0].strip().lower(): r['中文'].strip() for r in rows}
    rec = spec.split('## 偏離字表')[1].lower() if '## 偏離字表' in spec else ''
    hit = False
    for f, t, g, e, z, tip in allw:
        k = e.lower()
        if k not in src or z == src[k]:
            continue
        base = re.split(r'[（(]', z)[0].strip()
        if base and (base in src[k] or src[k].startswith(base)):
            continue          # 只是取主義或加括號，不算偏離
        if k in rec:
            continue
        hit = True
        bad.append('dev:' + e)
        print('  [!] %-14s 字表:%-14s 卡片:%s' % (e, src[k], z))
    if not hit:
        print('      沒有')

def main():
    topics = load()
    if not topics:
        print('在 %s/ 下找不到題庫檔，請在 repo 根目錄執行' % DATA)
        return 1
    allw = [(f, t, g, e, z, tip) for f, t, gs in topics for g, items in gs for e, z, tip in items]
    bad = []
    check_size(topics, bad)
    check_dup_en(allw, bad)
    check_same_zh(allw, bad)
    check_tips(topics, bad)

    csv_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(DATA, 'moe-2000-official.csv')
    spec_path = os.path.join(DATA, '_spec.md')
    spec = open(spec_path, encoding='utf-8').read() if os.path.exists(spec_path) else ''
    if os.path.exists(csv_path):
        rows = list(csv.DictReader(open(csv_path, encoding='utf-8-sig')))
        check_dropped(allw, rows, spec, bad)
        check_dev(allw, rows, spec, bad)
    else:
        print('\n## 五、六 跳過：找不到字表 %s' % csv_path)

    total = sum(len(i) for _, _, gs in topics for _, i in gs)
    print('\n----')
    print('%d 個主題、%d 字' % (len(topics), total))
    print('有 %d 項要處理' % len(bad) if bad else '全部通過')
    print('程式抓不到的那一項還是要做：把每一組的組名念一遍，對一次內容。')
    return 1 if bad else 0

if __name__ == '__main__':
    sys.exit(main())
