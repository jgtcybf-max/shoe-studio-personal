"""Desktop host for the public workbench shell."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def page():
    def read(name):
        return (ROOT / name).read_text(encoding="utf-8-sig")

    return (read("ui.html")
            .replace("/*STYLES*/", read("ui.css"))
            .replace("/*SCRIPT*/", read("ui.js")))


if __name__ == "__main__":
    import webview

    webview.settings["ALLOW_FILE_URLS"] = False
    webview.create_window("爆量工作台 · 公开框架", html=page(), width=1200,
                          height=800, min_size=(720, 520), text_select=True)
    webview.start(gui="edgechromium", private_mode=True)
