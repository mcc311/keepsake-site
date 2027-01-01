"""Draws the example photos in public/assets/shots/. Run: python3 tools/art.py"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public/assets/shots"
SUN = '<circle cx="150" cy="52" r="17" fill="#fa8f4e"/>'
HILLS = '<path fill="#b9718a" d="M-30 150 52 74l34 34 40-52 104 104v90H-30z"/><path fill="#8a4d72" d="M-30 176 28 118l40 36 62-58 100 84v60H-30z"/>'
OPEN = '<circle cx="89" cy="121" r="3.4"/><circle cx="111" cy="121" r="3.4"/>'
SHUT = '<path d="M83.500 121q5.500 4.500 11 0M105.500 121q5.500 4.500 11 0" fill="none" stroke="#3b1c33" stroke-width="2.800" stroke-linecap="round"/>'


def person(eyes=OPEN, mouth='<path d="M91 133q9 9 18 0" fill="none" stroke="#3b1c33" stroke-width="2.800" stroke-linecap="round"/>'):
    return ('<path fill="#3b1c33" d="M70 120c0-24 12-36 30-36s30 12 30 36c0 16 4 24 6 34H64c2-10 6-18 6-34z"/>'
            '<path fill="#fff6e9" d="M42 214c0-36 18-54 44-56h28c26 2 44 20 44 56z"/><path fill="#ef6a55" d="M66 162l12-3 6 50H68zM134 162l-12-3-6 50h16z"/>'
            '<path fill="#eab58c" d="M91 142h18v16q-9 10-18 0z"/><circle cx="100" cy="120" r="25" fill="#f8cfa8"/>'
            '<path fill="#3b1c33" d="M74 118c1-19 12-28 26-28s25 9 26 28c-12-2-22-7-28-16-5 8-13 14-24 16z"/>'
            f'<g fill="#3b1c33">{eyes}</g><circle cx="82" cy="130" r="4.500" fill="#f29b86" opacity=".7"/><circle cx="118" cy="130" r="4.500" fill="#f29b86" opacity=".7"/>{mouth}')


def view(front, sky="#fbdcb4"): return f'<path fill="{sky}" d="M-40-40h280v280H-40z"/>{SUN}{HILLS}{front}'


def sky(top, bottom): return f'<linearGradient id="s" x2="0" y2="1"><stop stop-color="{top}"/><stop offset="1" stop-color="{bottom}"/></linearGradient><path fill="url(#s)" d="M0 0h200v200H0z"/>'


def tree(x, y, size, color): return f'<path fill="{color}" d="M{x} {y - size * 2.6}l{size} {size * 1.5}h-{size * .4}l{size * .7} {size * 1.1}H{x - size * 1.3}l{size * .7}-{size * 1.1}h-{size * .4}z"/>'


windows = "".join(f'<path fill="#ffd27a" d="M{x} {y}h6v7h-6z"/>' for x, y in [(22, 110), (36, 126), (22, 142), (66, 92), (80, 108), (66, 124), (80, 140), (66, 156), (150, 100), (164, 116), (150, 132), (164, 148), (108, 140), (122, 156), (22, 160)])

SHOTS = {
    # The same view six times; only the third is a keeper
    "me-1": view(person(SHUT)),
    "me-2": f'<filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5.500 2.500"/></filter><g filter="url(#b)">{view(person())}</g>',
    "me-3": view(person(mouth='<path d="M89 131h22q-2 12-11 12t-11-12z" fill="#fff" stroke="#3b1c33" stroke-width="2.400" stroke-linejoin="round"/>')),
    "me-4": f'<g transform="rotate(-15 100 100) scale(1.120) translate(-10 -8)">{view(person())}</g>',
    "me-5": view(person() + '<path fill="#2c2740" d="M112 220c-4-60 4-92 26-98-18-10-16-52 14-52s34 40 16 52c26 6 38 40 36 98z"/>'),
    "me-6": view(f'<g transform="translate(-52 66)">{person(SHUT)}</g>'),
    "sea": sky("#8fd0e6", "#fdf0d8") + '<path fill="#2f86a6" d="M0 122h200v78H0z"/><path fill="#5fb0c6" d="M20 140h50v4H20zM100 156h64v4h-64zM40 176h40v4H40z"/><path fill="#5a4a5e" d="M112 128q24-22 48-14 26 0 40 14v14h-88z"/><path fill="#fff" d="M146 116l5-66h18l5 66z"/><path fill="#ef5a4c" d="M149.500 72h21l1.500 18h-24zM150 50v-10l10-9 10 9v10z"/>',
    "ramen": '<path fill="#c98a5b" d="M0 0h200v200H0z"/><path fill="#b97848" d="M0 62h200v5H0zM0 134h200v5H0z"/><circle cx="96" cy="106" r="74" fill="#fff"/><circle cx="96" cy="106" r="62" fill="#e8a24a"/><path d="M52 92q22-16 44 0t44 0M48 108q24-16 48 0t48 0M54 124q20-14 42 0t42 0" fill="none" stroke="#ffe3a0" stroke-width="7" stroke-linecap="round"/><ellipse cx="76" cy="80" rx="19" ry="15" fill="#fff"/><circle cx="76" cy="80" r="9" fill="#f58a2e"/><path fill="#26433a" d="M122 58l28 14-14 34-28-14z"/><path fill="#5aa469" d="M84 138l10-5 5 9-10 5zM102 146l10-3 3 9-10 3zM66 132l9-6 6 8-9 6z"/><path d="M150 14l36 150M166 10l28 142" stroke="#5d2f22" stroke-width="6" stroke-linecap="round"/>',
    "city": sky("#1d1b4b", "#8a3f7a") + f'<circle cx="150" cy="40" r="15" fill="#ffe9b8"/><path fill="#2a2150" d="M10 98h38v102H10zM58 78l17-20 17 20v122H58zM142 88h38v112h-38z"/><path fill="#3b2b66" d="M100 126h34v74h-34z"/>{windows}',
    "cat": '<path fill="#f6d9c8" d="M0 0h200v200H0z"/><path fill="#86b8c9" d="M20 14h160v116H20z"/><path fill="#d6edf0" d="M28 22h68v100H28zM104 22h68v100h-68z"/><path fill="#fff" d="M8 128h184v14H8z"/><path fill="#3f3442" d="M62 196c-6-46 8-62 38-64 30 2 44 18 38 64zM70 66l22 14h16l22-14 4 44c0 20-14 32-34 32s-34-12-34-32z"/><circle cx="87" cy="104" r="6" fill="#ffd25e"/><circle cx="113" cy="104" r="6" fill="#ffd25e"/><path d="M87 100v8M113 100v8" stroke="#1d1420" stroke-width="3" stroke-linecap="round"/><path fill="#f29b86" d="M96 116h8l-4 5z"/>',
    "lake": sky("#ffc9a3", "#ffeedd") + '<path fill="#7fa7b8" d="M0 110l46-56 38 40 34-48 82 70v14H0z"/><path fill="#a9d3d6" d="M0 124h200v76H0z"/><path fill="#8bbcc4" d="M0 124h200l-40 20-60-10-50 16z"/>' + tree(24, 146, 17, "#2f6b5a") + tree(52, 140, 12, "#3f806b") + tree(170, 152, 20, "#2f6b5a") + '<path fill="#8f3f2f" d="M84 164h54q-6 12-14 12H98q-8 0-14-12z"/>',
    "gate": sky("#f58d7a", "#ffd9a8") + '<circle cx="100" cy="112" r="30" fill="#fff1cf"/><path fill="#4f8ea3" d="M0 134h200v66H0z"/><path fill="#ffe2b5" opacity=".6" d="M78 146h44v4H78zM70 160h60v4H70zM82 174h36v4H82z"/><path fill="#c8322f" d="M36 54q64 14 128 0l4 14q-68 12-136 0zM52 84h96v10H52zM60 66h12l-4 92H56zM128 66h12l4 92h-12z"/>',
    "balloon": sky("#6fb7e0", "#fbe6c8") + '<path fill="#e0a35e" d="M0 164q50-32 100-8t100-16v60H0z"/><path fill="#c98446" d="M0 184q70-26 120-6t80-8v30H0z"/><path fill="#ef5a4c" d="M100 26c30 0 46 20 46 42 0 24-26 40-36 58H90C80 108 54 92 54 68c0-22 16-42 46-42z"/><path fill="#ffd27a" d="M100 26c14 0 20 20 20 42 0 24-8 40-14 58H94c-6-18-14-34-14-58 0-22 6-42 20-42z"/><path fill="#7a4630" d="M90 134h20v14H90z"/>',
    "snow": sky("#4d8fc4", "#d9ecf5") + '<path fill="#5d7fa8" d="M-10 180L96 40l114 140v30H-10z"/><path fill="#fff" d="M96 40l42 52-16-6-12 14-14-14-16 16-10-12-14 6z"/><path fill="#fff" d="M0 162q60-22 110-4t90-8v50H0z"/>' + tree(34, 176, 13, "#2d5b5f") + tree(160, 172, 15, "#2d5b5f") + tree(184, 182, 11, "#3b7072"),
    "tram": '<path fill="#fbe3bf" d="M0 0h200v200H0z"/><path fill="#d98f6b" d="M0 20h56v130H0z"/><path fill="#7fa58d" d="M144 6h56v144h-56z"/><path fill="#fff3df" d="M12 36h14v24H12zM34 36h14v24H34zM156 24h14v24h-14zM178 24h14v24h-14zM12 78h14v24H12zM178 66h14v24h-14z"/><path fill="#8d7f86" d="M0 150h200v50H0z"/><path d="M84 150L60 200M116 150l24 50" stroke="#e9dcd2" stroke-width="4"/><rect x="58" y="52" width="84" height="112" rx="14" fill="#f2b233"/><path fill="#fff" d="M58 114h84v10H58z"/><path fill="#35465c" d="M68 68h64v36H68z"/><circle cx="76" cy="142" r="6" fill="#fff"/><circle cx="124" cy="142" r="6" fill="#fff"/><path d="M100 52V24M80 24h40" stroke="#5b4a52" stroke-width="4"/>',
    "beach": sky("#ff9a76", "#ffe0a8") + '<circle cx="60" cy="98" r="22" fill="#fff0c4"/><path fill="#3f93a0" d="M0 106h200v50H0z"/><path fill="#ffe0a8" opacity=".7" d="M42 114h36v4H42zM36 128h48v4H36z"/><path fill="#f3cf9a" d="M0 150q90-18 200 6v44H0z"/><path d="M148 168q-10-60 4-104" fill="none" stroke="#6b3b3a" stroke-width="8" stroke-linecap="round"/><path fill="#2c5a55" d="M152 64q-30-22-58 2 32-8 58-2zM152 64q-26-2-40 28 20-22 40-28zM152 64q26-28 50-8-28 0-50 8zM152 64q28 0 36 32-14-24-36-32zM152 64q-10-30-34-36 20 14 34 36z"/>',
    "park": sky("#bfe3ee", "#fff4e0") + '<path fill="#8cc08a" d="M0 130q100-30 200 0v70H0z"/><path fill="#6b3b3a" d="M94 100h12v64H94z"/><g fill="#f4a3b8"><circle cx="74" cy="84" r="30"/><circle cx="126" cy="82" r="32"/><circle cx="100" cy="58" r="34"/></g><g fill="#f9c3d0"><circle cx="88" cy="56" r="12"/><circle cx="124" cy="70" r="12"/><circle cx="68" cy="86" r="10"/></g><path fill="#b9683f" d="M136 166h44v6h-44zM140 172h5v14h-5zM171 172h5v14h-5zM136 150h44v6h-44z"/>',
}

for name, drawing in SHOTS.items():
    (OUT / f"{name}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="600" height="600">{drawing}</svg>\n')
