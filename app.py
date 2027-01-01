"""AGS Biyoloji programı - Streamlit sürümü. Çalıştırmak için: streamlit run app.py"""
import re
from pathlib import Path

import streamlit as st

SAYFA = Path(__file__).parent / "sayfa"

st.set_page_config(page_title="AGS Biyoloji programı", page_icon="🧬", layout="wide")

# Streamlit'in boşluklarını kaldır, sayfayı ekrana yay.
st.markdown(
    """<style>
    :root {color-scheme: light dark}
    html, body, .stApp, [data-testid="stAppViewContainer"] {background: light-dark(#fff, #0b1a15) !important}
    header[data-testid="stHeader"], footer {display: none}
    .block-container, [data-testid="stMainBlockContainer"] {padding: 0 !important; max-width: none !important}
    [data-testid="stMain"] {overflow: hidden}
    [data-testid="stVerticalBlock"] {gap: 0}
    iframe {position: fixed; inset: 0; z-index: 10; width: 100%; height: 100dvh !important; border: 0}
    </style>""",
    unsafe_allow_html=True,
)


def oku(ad: str) -> str:
    return (SAYFA / ad).read_text(encoding="utf-8")


def sayfa_kur() -> str:
    """index.html içindeki <script src> satırlarını dosyaların içeriğiyle değiştirir."""
    html = re.sub(
        r'<script src="([\w.-]+\.js)"></script>',
        lambda m: f"<script>{oku(m.group(1))}</script>",
        oku("index.html"),
    )
    return html.replace("</head>", f"<script>{oku('ek.js')}</script></head>", 1)


st.iframe(sayfa_kur(), height=900)
