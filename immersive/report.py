"""Before / after of the home page: an Excel window (made by hand, with its mistakes) and a Power BI report page.
Both are drawn in HTML and SVG from the same simulated figures, so the totals agree."""
D = [("Lyon", 412, 388, 401, 376, 455, 2000), ("Lille", 298, 305, 287, 342, 318, 1500), ("Nice", 264, 251, 279, 302, 344, 1500),
     ("Paris", 612, 598, 634, 587, 659, 3000), ("Nantes", 187, 201, 176, 214, 232, 1000), ("Rennes", 158, 149, 166, 171, 186, 900)]
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]
n = lambda v: f"{v:,}".replace(",", " ")
TOT = [sum(r[1:6]) for r in D]; ALL = sum(TOT); TGT = sum(r[6] for r in D); DAY = [sum(r[i] for r in D) for i in range(1, 6)]
S = lambda d, k="": f'<svg viewBox="0 0 20 20" class="{k}"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">{d}</g></svg>'

# ---------------------------------------------------------------- Excel
def excel():
    tabs = "".join(f'<span{" class=on" if t == "Home" else ""}>{t}</span>' for t in ("File", "Home", "Insert", "Page Layout", "Formulas", "Data", "Review", "View"))
    rib = ('<div class="xg"><span class="xb big">' + S('<rect x="4" y="3.5" width="12" height="14" rx="1.5"/><path d="M7.5 3.5V2h5v1.5zM7 9h6M7 12h6"/>') + '<em>Paste</em></span><span class="xc">' + S('<path d="M6 3l8 11M14 3L6 14"/><circle cx="5" cy="15.5" r="2"/><circle cx="15" cy="15.5" r="2"/>') + S('<rect x="3" y="3" width="10" height="11" rx="1"/><path d="M7 14v3h10V6h-4"/>') + '</span><small>Clipboard</small></div>'
      '<div class="xg"><span class="xr1"><i class="xs w">Aptos Narrow</i><i class="xs">11</i><i class="xt">A<sup>^</sup></i><i class="xt">A<sup>v</sup></i></span><span class="xr1"><b>B</b><i class="it">I</i><u>U</u>' + S('<rect x="3.5" y="3.5" width="13" height="13"/><path d="M10 3.5v13M3.5 10h13"/>') + '<i class="fl">' + S('<path d="M4 11l6-7 6 6-6 6z"/>') + '</i><i class="fc">A</i></span><small>Font</small></div>'
      '<div class="xg"><span class="xr1">' + S('<path d="M3 4h14M5 8h10M3 12h14M5 16h10"/>') + S('<path d="M3 4h14M3 8h9M3 12h14M3 16h9"/>') + S('<path d="M3 4h14M8 8h9M3 12h14M8 16h9"/>') + '</span><span class="xr1">' + S('<rect x="3" y="5" width="14" height="10"/><path d="M6 10h8M8 8l-2 2 2 2M12 8l2 2-2 2"/>') + '<em>Merge</em></span><small>Alignment</small></div>'
      '<div class="xg"><span class="xr1"><i class="xs w">General</i></span><span class="xr1"><i class="xt">€</i><i class="xt">%</i><i class="xt">000</i><i class="xt">,0</i></span><small>Number</small></div>'
      '<div class="xg h2"><span class="xb big">' + S('<rect x="3" y="3" width="14" height="14"/><path d="M3 8h14M3 13h14M8 3v14"/><path d="M9 9h7v3H9z" fill="#f4b183" stroke="none"/>') + '<em>Conditional formatting</em></span><span class="xb big">' + S('<rect x="3" y="3" width="14" height="14"/><path d="M3 7h14M3 12h14M8 3v14M13 3v14"/>') + '<em>Format as table</em></span><small>Styles</small></div>'
      '<div class="xg h3"><span class="xb big"><i class="sg">Σ</i><em>AutoSum</em></span><small>Editing</small></div>')
    cols = "".join(f"<th{' class=axc' if c == 'G' else ''}>{c}</th>" for c in "ABCDEFGHI")
    R = []
    def row(i, cells, cls=""): R.append(f'<tr class="{cls}"><th{" class=axc" if i == 10 else ""}>{i}</th>' + "".join(cells) + "</tr>")
    c = lambda v="", k="": f'<td class="{k}">{v}</td>'
    row(1, [c("Weekly sales, week 51", "tt")] + [c() for _ in range(8)])
    row(2, [c("to check with Nice!!", "nt")] + [c() for _ in range(8)])
    row(3, [c("Agency", "xhd")] + [c(d, "xhd r") for d in DAYS] + [c("Total", "xhd r"), c("Target", "xhd r"), c("Comment", "xhd")])
    for i, r in enumerate(D):
        cells = [c(n(v), "r") for v in r[1:6]]; t = c(n(TOT[i]), "r"); cm = c()
        if r[0] == "Lille": cells[2] = c("", "ye"); t = c(n(TOT[i] - r[3]), "r"); cm = c("Wednesday missing", "rd")
        if r[0] == "Nice": cells[4] = c("344 ?", "tx"); t = c("#VALUE!", "r er"); cm = c("typed by hand")
        if r[0] == "Paris": cells[1] = c("5 98", "tx ye"); t = c("#VALUE!", "r er")
        if r[0] == "Nantes": cm = c("old file?", "cmt")
        row(4 + i, [c(r[0])] + cells + [t, c(n(r[6]), "r"), cm])
    row(10, [c("Total", "bd")] + [c("#REF!" if i == 2 else n(DAY[i]) if i in (0, 3) else "#VALUE!", "r bd" + ("" if i in (0, 3) else " er")) for i in range(5)] + [c("#REF!", "r bd er sel"), c(n(TGT), "r bd"), c()])
    row(11, [c() for _ in range(9)]); row(12, [c("copy into the PowerPoint before 10:00", "nt")] + [c() for _ in range(8)])
    for i in range(13, 25): row(i, [c() for _ in range(9)])
    return (f'<div class="xl-w" dir="ltr"><div class="x-top"><span class="xi">X</span><span class="as">AutoSave <i></i></span><b>weekly_report_v3_FINAL (2).xlsx</b><span class="sr">{S("<circle cx=9 cy=9 r=5 /><path d=M13,13l4,4 />".replace("M13,13l4,4", chr(34)+"M13 13l4 4"+chr(34)))}Search</span><span class="wc"><i>&#8211;</i><i>&#9633;</i><i>&#215;</i></span></div>'
            f'<div class="x-tabs">{tabs}</div><div class="x-rib">{rib}</div>'
            f'<div class="x-fx"><span class="nb">G10</span><span class="fx">fx</span><span class="fm">=SUM(G4:G9)+\'[sales_old.xlsx]Week 50\'!#REF!</span></div>'
            f'<div class="x-g"><table><tr><th class="cn"></th>{cols}</tr>{"".join(R)}</table></div>'
            f'<div class="x-sh"><span>Week 49</span><span>Week 50 (2)</span><span class="on">Week 51 FINAL</span><span>Sheet4</span><i>+</i></div>'
            f'<div class="x-st"><span>Ready</span><span>Circular references: G10</span><span class="zm">100%</span></div></div>')

# ---------------------------------------------------------------- Power BI
def pbi():
    BL, NV, OR = "#118DFF", "#12239E", "#E66C37"
    def cols():
        W, H, b = 420, 190, 26; mx = 2500; o = ""
        for k in range(0, 2501, 500): y = H - b - (H - b - 8) * k / mx; o += f'<line x1="38" x2="{W}" y1="{y:.1f}" y2="{y:.1f}" stroke="#e6e6e6" stroke-dasharray="1 4"/><text x="32" y="{y+3.5:.1f}" text-anchor="end">{k/1000:g}K</text>'
        w = (W - 46) / 5
        for i, v in enumerate(DAY):
            h = (H - b - 8) * v / mx; x = 46 + i * w; o += f'<rect x="{x+w*.17:.1f}" y="{H-b-h:.1f}" width="{w*.66:.1f}" height="{h:.1f}" fill="{BL}"/><text x="{x+w/2:.1f}" y="{H-b-h-5:.1f}" text-anchor="middle" class="dl">{n(v)}</text><text x="{x+w/2:.1f}" y="{H-8}" text-anchor="middle">{DAYS[i]}</text>'
        return f'<svg viewBox="0 0 {W} {H}">{o}</svg>'
    def bars():
        W, H = 420, 190; o = ""; z = sorted(zip(D, TOT), key=lambda q: -q[1]); rh = H / 6; mx = 3300
        for i, (r, t) in enumerate(z):
            y = i * rh; f = (W - 100) / mx; o += f'<text x="56" y="{y+rh/2+4:.1f}" text-anchor="end">{r[0]}</text><rect x="64" y="{y+5:.1f}" width="{t*f:.1f}" height="{rh-11:.1f}" fill="{BL if t >= r[6] else OR}"/><line x1="{64+r[6]*f:.1f}" x2="{64+r[6]*f:.1f}" y1="{y+2:.1f}" y2="{y+rh-4:.1f}" stroke="{NV}" stroke-width="2.5"/><text x="{64+max(t,r[6])*f+7:.1f}" y="{y+rh/2+4:.1f}" class="dl">{n(t)}</text>'
        return f'<svg viewBox="0 0 {W} {H}">{o}</svg>'
    low = [r[0] for r, t in zip(D, TOT) if t < r[6]]
    pct = (ALL / TGT - 1) * 100
    tb = "".join(f'<tr><td>{r[0]}</td><td>{n(t)}</td><td>{n(r[6])}</td><td class="{"up" if t >= r[6] else "dn"}"><i></i>{(t/r[6]-1)*100:+.1f} %</td></tr>' for r, t in zip(D, TOT)).replace("+-", "-")
    nav = [("Home", '<path d="M3 9.5L10 4l7 5.5V17h-5v-4H8v4H3z"/>'), ("Create", '<circle cx="10" cy="10" r="7"/><path d="M10 6.5v7M6.5 10h7"/>'), ("Browse", '<path d="M3 5h5l2 2h7v9H3z"/>'), ("Apps", '<rect x="3.5" y="3.5" width="5" height="5"/><rect x="11.5" y="3.5" width="5" height="5"/><rect x="3.5" y="11.5" width="5" height="5"/><rect x="11.5" y="11.5" width="5" height="5"/>'), ("Workspaces", '<rect x="3" y="4" width="14" height="9" rx="1"/><path d="M7 17h6M10 13v4"/>')]
    act = [("File", '<path d="M5 2.5h7l3 3v12H5z"/>'), ("Export", '<path d="M10 12V3M7 6l3-3 3 3M4 11v6h12v-6"/>'), ("Share", '<path d="M12 5l5 4-5 4v-2.5c-4 0-6.500 1-9 4 .5-5 4-7.500 9-7.500z"/>'), ("Subscribe", '<rect x="3" y="5" width="14" height="10"/><path d="M3 6l7 5 7-5"/>')]
    v = lambda k, t, x: f'<div class="pv {k}"><h4>{t}</h4>{x}</div>'
    return (f'<div class="pb-w" dir="ltr"><div class="p-top">{S("<g fill=currentColor stroke=none>" + "".join(f"<circle cx={x} cy={y} r=1.4 />" for x in (5,10,15) for y in (5,10,15)) + "</g>")}<svg viewBox="0 0 20 20" class="pl0"><rect x="11" y="2" width="6" height="16" rx="1" fill="#E6AD10"/><rect x="7" y="6" width="6" height="12" rx="1" fill="#F2C811"/><rect x="3" y="10" width="6" height="8" rx="1" fill="#F9E589"/></svg><b>Power BI</b><span class="nm">Weekly sales</span><span class="sr">Search</span></div>'
            f'<div class="p-nav">{"".join(f"<span>{S(d)}<em>{t}</em></span>" for t, d in nav)}</div>'
            f'<div class="p-act">{"".join(f"<span>{S(d)}<em>{t}</em></span>" for t, d in act)}<span class="up1">Data updated today, 08:00</span></div>'
            f'<div class="p-pg"><b>Pages</b><span class="on">Overview</span><span>Agencies</span><span>Forecast</span></div>'
            f'<div class="p-cv"><div class="p-hd"><b>Weekly sales</b><span class="sl"><small>Week</small>51<i></i></span><span class="sl a"><small>Agency</small>All<i></i></span></div>'
            f'{v("k1", "Units sold", f"<p class=kv>{n(ALL)}</p>")}{v("k2", "Against target", f"<p class={chr(34)}kv up{chr(34)}>{pct:+.1f} %</p>")}{v("k3", "Agencies below target", f"<p class={chr(34)}kv dn{chr(34)}>{len(low)}</p>")}'
            f'{v("c1", "Units sold by day", cols())}{v("c2", "Units sold and target by agency", bars())}'
            f'{v("t1", "Detail by agency", "<table><tr><th>Agency</th><th>Units sold</th><th>Target</th><th>Gap</th></tr>" + tb + "</table>")}</div>'
            f'<div class="p-fl"><span>Filters</span></div></div>')
