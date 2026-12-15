#!/usr/bin/env python3
"""예스24 리뷰어클럽의 서평단 모집을 읽어 reviews.js 를 새로 씁니다.

쓰는 법:  python3 tools/update_reviews.py
- 공개된 목록과 모집 글만 읽습니다. 로그인하지 않습니다.
- 이미 저장된 모집은 다시 열지 않고, 새 모집만 엽니다.
- source 가 "예스24" 가 아닌 항목(직접 추가한 것)은 마감 전까지 그대로 둡니다.
- 목록을 못 읽으면 reviews.js 를 건드리지 않고 오류로 끝납니다.
"""
import html
import json
import pathlib
import re
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
PAGE = "https://event.yes24.com/reviewerClub"
LIST = "https://event.yes24.com/custom/ajax/corp/2024/0617Reviewer_Ajax?CMD=GET_BOT&CATE1=0"
OUT = pathlib.Path(__file__).resolve().parent.parent / "reviews.js"
SOURCE = "예스24"

# 제목에 이런 말이 있으면 수험서·문제집으로 봅니다.
# (예스24의 '외국어ㅣ수험서' 분류에는 일반 도서도 섞여 있어 쓰지 않습니다)
EXAM = re.compile(
    r"필기|실기|기출|모의고사|문제집|수험서|필수서|기본서|자격증|공무원|공인중개사|주택관리사"
    r"|기능사|산업기사|기사\s|분석사|활용능력|초단기|끝장|토익|토플|텝스|오픽|수능|내신|검정고시"
    r"|한능검|능력검정|무료\s*동영상|기본응용|\d-\d\s*\(\d{4}년\)|\d+제(\s|$)"
)

HEAD = """/* 서평단 모집 목록 — tools/update_reviews.py 가 매일 새로 씁니다.
 *
 * 직접 추가하려면 아래 형식으로 한 줄을 넣고 source 를 "예스24" 말고 다른 이름으로 적으세요.
 * 그러면 자동 수집이 지우지 않고, 마감일이 지나면 사라집니다.
 *
 *  title 책 제목 / author 지은이 / publisher 출판사 / people 모집 인원(명, 모르면 0)
 *  start·end 신청 기간 (YYYY-MM-DD) / announce 발표일 / exam 수험서·문제집이면 true
 *  url 신청하는 글 / source 모집하는 곳
 */
"""


def get(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (book-contest; +https://jangkusic.github.io/book-contest/)",
        "Referer": PAGE,
    })
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "replace")


def day(ms):
    """/Date(1797260400000)/ → 2026-12-15 (한국 시간)"""
    n = int(re.search(r"\d+", ms).group())
    return datetime.fromtimestamp(n / 1000, KST).strftime("%Y-%m-%d")


def detail(url):
    """모집 글에서 지은이·출판사·인원·발표일을 읽습니다. 없으면 빈 값."""
    t = get(url).replace("\\u003C", "<").replace("\\u003E", ">").replace('\\"', '"')
    num = url.rsplit("/", 1)[1]
    # 같은 화면에 다른 모집 글도 실려 있어, 이 글 번호 뒤의 본문만 봅니다
    m = re.search(re.escape(num) + r',"reviewers","', t)
    if not m:
        return None
    body = t[m.end():m.end() + 12000]

    def pick(pattern):
        x = re.search(pattern, body, re.S)
        return html.unescape(re.sub(r"<[^>]+>", "", x.group(1))).strip() if x else ""

    people = pick(r"모집\s*인원\s*:\s*([\d,]+)")
    announce = pick(r"발표일자?\s*:\s*(\d{4}\.\d{1,2}\.\d{1,2})")
    return {
        "author": re.sub(r",(?=\S)", ", ", re.sub(r"\s+(등\s*)?(공|편|공편)?저$", "", pick(r"글쓴이</dt><dd>(.*?)</dd>"))),
        "publisher": pick(r"출판사</dt><dd>(.*?)</dd>"),
        "people": int(people.replace(",", "")) if people else 0,
        "announce": "-".join(p.zfill(2) for p in announce.split(".")) if announce else "",
    }


def load_old():
    if not OUT.exists():
        return []
    m = re.search(r"window\.REVIEWS = (\[.*\]);", OUT.read_text(encoding="utf-8"), re.S)
    return json.loads(m.group(1)) if m else []


def main():
    today = datetime.now(KST).strftime("%Y-%m-%d")
    rows = json.loads(get(LIST))
    if not rows:
        sys.exit("목록이 비어 있어 그대로 둡니다.")

    old = load_old()
    known = {r["url"]: r for r in old}
    new, failed, out = [], [], []
    for r in rows:
        url, end = r["LINK_URL"], day(r["END_DTS"])
        if not re.fullmatch(r"https://sarak\.yes24\.com/blog/reviewers/post-view/\d+", url) or end < today:
            continue
        title = html.unescape(r["GOODS_NM"]).strip()
        prev = known.get(url)
        if prev and prev.get("publisher"):
            d = {k: prev[k] for k in ("author", "publisher", "people", "announce")}
        else:
            time.sleep(1)
            try:
                d = detail(url)
            except OSError:
                d = None
            if not d or not d["publisher"]:
                failed.append(title)
            d = d or {"author": "", "publisher": "", "people": 0, "announce": ""}
        if not prev:
            new.append(title)
        out.append({"title": title, **d, "start": day(r["START_DTS"]), "end": end,
                    "exam": bool(EXAM.search(title)), "url": url, "source": SOURCE})

    if not out:
        sys.exit("읽은 모집이 없어 그대로 둡니다.")
    out += [r for r in old if r.get("source") != SOURCE and r["end"] >= today]
    out.sort(key=lambda r: (r["end"], r["title"]))

    lines = ",\n".join("  " + json.dumps(r, ensure_ascii=False) for r in out)
    OUT.write_text(f'{HEAD}window.REVIEWS_UPDATED = "{today}";\nwindow.REVIEWS = [\n{lines}\n];\n', encoding="utf-8")

    books = [r for r in out if not r["exam"]]
    print(f"모집 {len(out)}건 (일반 {len(books)} / 수험서 {len(out) - len(books)}), 새로 추가 {len(new)}건")
    for t in new:
        print("  새 모집:", t)
    for t in failed:
        print("  상세 정보를 못 읽음:", t)


if __name__ == "__main__":
    main()
