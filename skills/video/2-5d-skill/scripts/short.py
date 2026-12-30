#!/usr/bin/env python3
"""short.py: make a true-story animated Short, stage by stage.

  check                                   what is installed, battery, disk
  setup [--install]                       download the engine; --install also builds its Python environment
  new PROJECT [--from simples|emus|otis]  start a story
  voice PROJECT FILE [--lang en]          clean the voice, find the frame of every word
  proof PROJECT A:20,60 B:150             a few stills on one sheet
  sound PROJECT                           music and effects under the voice
  draft PROJECT                           every 3rd frame, small, with sound
  final PROJECT [--redo A,B]              1080x1920; run again to continue where it stopped
  sheet PROJECT [--from final|draft] [A:70 ...]   contact sheet of finished frames
  qa PROJECT                              check the finished film
  character PROJECT NAME [--face F] [--turn DEG] [--out FILE.png]   transparent PNG

Options: --lanes N (scenes rendered at once, default 2)  --gpu (experimental on Windows/Linux)"""
import argparse, ctypes, glob, json, os, re, shutil, subprocess as sp, sys, tempfile, time, urllib.request, zipfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
HOME = os.path.abspath(os.environ.get("SHORTS_HOME") or os.path.join(os.path.expanduser("~"), ".2-5d-skill"))
ENG = os.path.join(HOME, "engine"); MOT = os.path.join(ENG, "motor")
COMMIT = "684de45f493fdefe72446da9e629aa25aa410715"
URL = f"https://codeload.github.com/paullabs/historias-em-codigo/zip/{COMMIT}"
LOW = getattr(sp, "BELOW_NORMAL_PRIORITY_CLASS", 0)
if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8", errors="replace")
say = lambda *a: print(*a, flush=True)
ENV = dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONUTF8="1")

def venv_python(): return os.path.join(HOME, "venv", *(("Scripts", "python.exe") if os.name == "nt" else ("bin", "python")))
def blender():
    c = [os.environ.get("BLENDER"), shutil.which("blender"), "/Applications/Blender.app/Contents/MacOS/Blender", "/snap/bin/blender"]
    found = glob.glob("C:/Program Files/Blender Foundation/*/blender.exe")
    found.sort(key=lambda p: [int(x) for x in re.findall(r"\d+", os.path.basename(os.path.dirname(p)))], reverse=True)
    return next((x for x in c[:3] + found + c[3:] if x and os.path.exists(x)), None)
def need_engine():
    if not os.path.exists(os.path.join(ENG, "historia.py")): sys.exit("The engine is not here yet. Run: short.py setup --install")
def project(p):
    need_engine(); p = os.path.abspath(p)
    if not os.path.exists(os.path.join(p, "plano.py")): sys.exit(f"No plano.py in {p}. Start one with: short.py new {p}")
    return p
def replace_once(path, old, new, mark):
    t = open(path, encoding="utf-8").read()
    if mark in t: return
    if t.count(old) != 1: sys.exit(f"Could not patch {os.path.basename(path)}: the engine changed. Nothing was modified.")
    t = t.replace(old, new); compile(t, path, "exec"); open(path, "w", encoding="utf-8", newline="\n").write(t)

GPU_PATCH = """
    if sys.platform=='darwin': p.compute_device_type='METAL'; p.get_devices(); [setattr(d,'use',d.type=='METAL') for d in p.devices]
    else:   # 2-5d-skill: the processor unless a graphics card is asked for and found
        achou=False
        if os.environ.get('SHORTS_GPU'):
            for t_ in ('OPTIX','CUDA','HIP','ONEAPI'):
                try: p.compute_device_type=t_; p.get_devices()
                except Exception: continue
                u_=[d for d in p.devices if d.type==t_]
                if u_: [setattr(d,'use',d.type==t_) for d in p.devices]; achou=True; break
        if not achou: os.environ['CPU']='1'
    sc.render.engine='CYCLES'"""
def patch():
    f = os.path.join(MOT, "refina.py")
    replace_once(f, "p.compute_device_type='METAL'; p.get_devices(); [setattr(d,'use',d.type=='METAL') for d in p.devices]; sc.render.engine='CYCLES'", GPU_PATCH, "2-5d-skill")
    t = open(f, encoding="utf-8").read()
    if "import sys\ndef ciclos(" not in t: open(f, "w", encoding="utf-8", newline="\n").write(t.replace("def ciclos(", "import sys\ndef ciclos(", 1))
    replace_once(os.path.join(MOT, "voz.py"), "language='pt'", "language=os.environ.get('VOICE_LANG','en')", "VOICE_LANG")
    # hand the recogniser plain samples: some PyAV versions cannot open files the way faster-whisper asks
    v = os.path.join(MOT, "voz.py")
    replace_once(v, "def ouve(f):", "def som16(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ar','16000','-ac','1','-'],check=True,capture_output=True).stdout,np.float32)\ndef ouve(f):", "def som16(")
    replace_once(v, ".transcribe(f,", ".transcribe(som16(f),", ".transcribe(som16(f),")
    replace_once(v, "Falta quem transcreva. Rode: pip install faster-whisper", "The speech model is not available. It downloads once from Hugging Face, so check the internet connection, or run: short.py setup --install", "The speech model is not available")

def setup(a):
    if os.path.exists(os.path.join(ENG, "historia.py")): say("engine already here:", ENG)
    else:
        os.makedirs(HOME, exist_ok=True); say("downloading the engine by paullabs from GitHub...")
        with tempfile.TemporaryDirectory(dir=HOME) as tmp:
            z = os.path.join(tmp, "e.zip")
            with urllib.request.urlopen(URL, timeout=120) as r, open(z, "wb") as f: shutil.copyfileobj(r, f)
            with zipfile.ZipFile(z) as x:
                root = os.path.realpath(tmp)
                for n in x.namelist():
                    if not os.path.realpath(os.path.join(tmp, n)).startswith(root + os.sep): sys.exit("Unsafe path in the download; stopped.")
                x.extractall(tmp)
            src = glob.glob(os.path.join(tmp, "historias-em-codigo-*"))[0]
            shutil.copy(os.path.join(src, "LICENSE"), os.path.join(src, "skills", "historias-em-codigo", "LICENSE"))
            shutil.move(os.path.join(src, "skills", "historias-em-codigo"), ENG)
    patch(); say("engine ready. License:", os.path.join(ENG, "LICENSE"))
    if a.install:
        py = venv_python()
        if not os.path.exists(py): sp.run([sys.executable, "-m", "venv", os.path.join(HOME, "venv")], check=True)
        sp.run([py, "-m", "pip", "install", "-q", "--disable-pip-version-check", "-r", os.path.join(MOT, "requirements.txt"), "faster-whisper"], check=True)
        say("use this Python from now on:", py)

def battery():
    if os.name != "nt": return None
    class P(ctypes.Structure): _fields_ = [("ac", ctypes.c_byte), ("flag", ctypes.c_byte), ("pct", ctypes.c_ubyte), ("x", ctypes.c_byte), ("life", ctypes.c_ulong), ("full", ctypes.c_ulong)]
    p = P()
    return (p.ac, p.pct) if ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(p)) and p.pct <= 100 else None
def warn_battery():
    b = battery()
    if b and b[0] == 0: say(f"WARNING  running on battery ({b[1]}%). Plug in before a long render.")
def check(_):
    ok = True
    def line(good, name, fix=""):
        nonlocal ok; ok &= bool(good); say(("ok       " if good else "MISSING  ") + name + ("" if good else "  ->  " + fix))
    line(sys.version_info >= (3, 10), "Python " + sys.version.split()[0], "Python 3.10+ from python.org")
    b = blender(); v = "0"
    if b: v = (re.search(r"Blender (\d+\.\d+)", sp.run([b, "--version"], capture_output=True, text=True).stdout) or [0, "0"])[1]
    line(b and float(v) >= 5, f"Blender {v if b else ''}", "Blender 5+, free, blender.org/download (or set BLENDER to its path)")
    line(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg", "Windows: winget install ffmpeg | Mac: brew install ffmpeg | Linux: apt install ffmpeg")
    line(os.path.exists(os.path.join(ENG, "historia.py")), "engine " + ENG, "short.py setup --install")
    py = venv_python(); mods = "import skia,numpy,scipy,cv2,soundfile,PIL,faster_whisper"
    line(any(os.path.exists(p) and sp.run([p, "-c", mods], capture_output=True).returncode == 0 for p in (py, sys.executable)), "Python packages", "short.py setup --install")
    if os.path.exists(py): say("python   " + py)
    say(f"disk     {shutil.disk_usage(os.path.expanduser('~')).free / 1e9:.0f} GB free (allow about 10 GB per film)"); warn_battery()
    return 0 if ok else 1

def engine(*args, env=None): return sp.run([sys.executable, os.path.join(ENG, "historia.py"), *map(str, args)], env=dict(ENV, **(env or {}))).returncode
def load(h):
    sys.path[:0] = [MOT, h]; import plano; return plano
def ranges(pl):
    """frames that are seen: each scene trimmed to its transitions"""
    R = {}
    for c, p in pl.CLIPES.items():
        a, b = p["q"]
        for e in getattr(pl, "EMENDAS", []):
            if e[1] == c: a = max(a, e[2] - 8)
            if e[0] == c: b = min(b, e[2] + 8)
        R[c] = (a, b)
    return R

def render(a, h, kind):
    """kind draft: every 3rd frame, 30% sets. kind final: every frame, 50% sets. Characters are drawn separately and stay sharp."""
    pl = load(h); step, esc, smp, size = (3, 30, 4, .5) if kind == "draft" else (1, 50, 8, 1)
    out = os.path.join(h, "_" + kind); comp = os.path.join(out, "comp"); os.makedirs(comp, exist_ok=True); bl = blender()
    if not bl: sys.exit("Blender not found. Run: short.py check")
    full = {c: tuple(p["q"]) for c, p in pl.CLIPES.items()}; R = full if kind == "draft" else ranges(pl)
    for c in filter(None, (a.redo or "").split(",")):
        if c not in R: sys.exit(f"No scene {c}. Scenes: {', '.join(R)}")
        for d in (os.path.join(out, c), os.path.join(comp, c)): shutil.rmtree(d, ignore_errors=True)
        if os.path.exists(os.path.join(out, f"_visto_{c}.json")): os.remove(os.path.join(out, f"_visto_{c}.json"))
    want = lambda c: [q for q in range(R[c][0], R[c][1] + 1) if q % step == 0]
    env = dict(ENV, **({"SHORTS_GPU": "1"} if a.gpu else {})); kw = dict(cwd=MOT, env=env, creationflags=LOW)
    cap = dict(kw, capture_output=True, text=True, encoding="utf-8", errors="replace")
    workers = max(1, min(4, (os.cpu_count() or 4) // 3))
    def scene(c):
        Q = want(c); t = time.time(); log = os.path.join(out, c + ".log")
        if all(os.path.exists(os.path.join(comp, c, f"q{q:04d}.jpg")) for q in Q): return f"{c} ok: already done"
        rg = f"{Q[0]}-{Q[-1]}" + (f":{step}" if step > 1 else "")
        for _ in range(5):
            with open(log, "w", encoding="utf-8") as f:
                r = sp.run([bl, "-b", "--factory-startup", "-P", "cena3.py", "--", h, c, os.path.join(out, c), str(esc), str(smp), rg], stdout=f, stderr=sp.STDOUT, stdin=sp.DEVNULL, **kw)
            e = re.search(r"^\w*Error.*", open(log, encoding="utf-8", errors="replace").read(), re.M)
            if e or r.returncode: return f"{c} SET FAILED {e[0] if e else r.returncode} (see {log})"
            if kind == "draft": break
            x = sp.run([sys.executable, "ruins.py", out, c, "--apaga"], **cap)
            if x.returncode: return f"{c} FRAME CHECK FAILED {x.stderr[-400:]}"
            n = x.stdout.split()[:1]
            if n == ["0"]: break
            say(f"  {c}: rechecking {n[0] if n else '?'} frames with black patches")
        else: return f"{c} SET FAILED: broken frames remain"
        x = sp.run([sys.executable, "compoe.py", h, c, rg, str(size), out, comp, str(workers)], **cap)
        if x.returncode: return f"{c} CHARACTERS FAILED {x.stdout[-700:]}{x.stderr[-500:]}"
        return f"{c} ok: {len(Q)} frames in {(time.time() - t) / 60:.1f} min"
    warn_battery(); say(sum(len(want(c)) for c in R), "frames in", len(R), "scenes; started", time.strftime("%H:%M")); t0 = time.time(); bad = 0
    with ThreadPoolExecutor(max(1, a.lanes)) as ex:
        for r in ex.map(scene, sorted(R, key=lambda c: -len(want(c)))): say(time.strftime("%H:%M"), r); bad += "FAILED" in r
    miss = {c: n for c in R if (n := sum(not os.path.exists(os.path.join(comp, c, f"q{q:04d}.jpg")) for q in want(c)))}
    if bad or miss: sys.exit(f"Not finished. Missing frames: {miss}. Fix any error above and run the same command again; finished frames are kept.")
    say(f"rendered in {(time.time() - t0) / 60:.1f} min"); join(h, out, comp, kind, step, size)

def run(name, cmd):
    r = sp.run([sys.executable, *map(str, cmd)], cwd=MOT, env=ENV, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode: sys.exit(f"{name} failed:\n{r.stdout[-800:]}{r.stderr[-1200:]}")
    say(name, "ok")
def join(h, out, comp, kind, step, size):
    src = open(os.path.join(MOT, "monta.py"), encoding="utf-8").read(); le = "def le(c,q): a=cv2.imread("
    if src.count("ProcessPoolExecutor(10)") != 1 or src.count(le) != 1: sys.exit("The engine's join script changed; cannot continue.")
    src = src.replace("ProcessPoolExecutor(10)", f"ProcessPoolExecutor({max(2, min(6, (os.cpu_count() or 4) // 2))})")
    if step > 1: src = src.replace(le, f"def le(c,q): q0,q1=plano.CLIPES[c]['q']; q=min(max(q,q0),q1); q-=q%{step}; q=q if q>=q0 else q+{step}; a=cv2.imread(")
    m = os.path.join(MOT, f"monta_{kind}.py"); open(m, "w", encoding="utf-8").write(src)
    pic = os.path.join(out, "picture.mp4"); film = os.path.join(h, os.path.basename(h) + ("-draft" if kind == "draft" else "") + ".mp4"); mix = os.path.join(h, "som", "mix.wav")
    run("picture", [m, h, comp, pic, "--esc", size, "--sem-som"])
    voice = os.path.exists(os.path.join(h, "som", "voz.wav"))
    if kind == "final" and voice: run("camera speed", ["som/vel.py", h, pic]); run("sound", ["som/som.py", h])
    snd = os.path.exists(mix)
    if not snd: say("no som/mix.wav, so the film is silent. Run: short.py sound")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", pic] + (["-i", mix, "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "256k", "-shortest"] if snd else ["-map", "0:v"])
    sp.run(cmd + ["-c:v", "copy", "-map_metadata", "-1", "-movflags", "+faststart", film], check=True); say("film:", film)

def sheet(a, h):
    import cv2, numpy as np
    pl = load(h); import legendas
    comp = os.path.join(h, "_" + a.source, "comp"); step = 3 if a.source == "draft" else 1; R = ranges(pl); items = a.items
    if not items:      # start, middle and end of every scene
        items = [f"{c}:{q}" for c, (x, y) in R.items() for q in (x + 10, (x + y) // 2, y - 10)]
    cap = os.path.join(h, "som", "legendas.tsv"); L = [l.rstrip("\n").split("\t") for l in open(cap, encoding="utf-8")] if os.path.exists(cap) else []; F = []
    for it in items:
        c, q = it.split(":"); q = int(q); q -= q % step; im = cv2.imread(os.path.join(comp, c, f"q{q:04d}.jpg"))
        if im is None: say("missing", it); continue
        t = next((x[2] for x in L if len(x) > 2 and int(x[0]) <= q < int(x[1])), None)
        if t:
            x, y, rgb, al = legendas.desenha(t, im.shape[1] / 1080); hh, w = al.shape[:2]; r = im[y:y + hh, x:x + w].astype(np.float32)
            im[y:y + hh, x:x + w] = (r * (1 - al) + rgb[..., ::-1] * 255 * al).clip(0, 255).astype(np.uint8)
        im = cv2.resize(im, (270, 480), interpolation=cv2.INTER_AREA); [cv2.putText(im, f"{c} {q}", (8, 22), 0, .6, k, w) for k, w in (((0, 0, 0), 4), ((255, 255, 255), 1))]; F.append(im)
    if not F: sys.exit("No finished frames to show yet.")
    n = min(6, len(F)); F += [np.zeros_like(F[0])] * (-len(F) % n); o = os.path.join(h, f"sheet-{a.source}.jpg")
    cv2.imwrite(o, np.vstack([np.hstack(F[i:i + n]) for i in range(0, len(F), n)])); say("sheet:", o)

def qa(a, h):
    import cv2, numpy as np
    f = os.path.join(h, os.path.basename(h) + ".mp4"); pl = load(h); bad = []
    if not os.path.exists(f): sys.exit("No finished film yet: " + f)
    J = json.loads(sp.run(["ffprobe", "-v", "error", "-show_streams", "-of", "json", f], capture_output=True, text=True).stdout)["streams"]; v = next(s for s in J if s["codec_type"] == "video")
    c = cv2.VideoCapture(f); F = []
    while True:
        ok, im = c.read()
        if not ok: break
        F.append(cv2.resize(im, (54, 96), interpolation=cv2.INTER_AREA).astype(np.float32))
    n = len(F); d = lambda i, j: float(np.abs(F[i] - F[j]).mean())
    say(f"size {v['width']}x{v['height']}, {n} frames, {n / 30:.2f} s")
    if (v["width"], v["height"]) != (1080, 1920): bad.append("wrong size")
    if n != pl.NQ: bad.append(f"expected {pl.NQ} frames")
    black = [i for i in range(n) if F[i].mean() < 8]; still = [i for i in range(1, n) if d(i, i - 1) == 0]
    spikes = [i for i in range(1, n - 1) if (m := min(d(i, i - 1), d(i, i + 1))) > 3 and m > 1.6 * d(i - 1, i + 1)]
    if black: bad.append(f"black frames {black[:10]}")
    if still: bad.append(f"frozen frames {still[:10]}")
    if spikes: say("one-frame jumps to look at (camera shakes are normal):", spikes[:12])
    if any(s["codec_type"] == "audio" for s in J):
        e = sp.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True, errors="replace").stderr.split("Summary:")[-1]
        I, P = (float((re.search(k, e) or [0, "nan"])[1]) for k in (r"I:\s+(-?[\d.]+)", r"Peak:\s+(-?[\d.]+)")); say(f"loudness {I} LUFS, peak {P} dB")
        if not -16 <= I <= -12.5: bad.append("loudness is far from -14 LUFS")
        if P > -.5: bad.append("peak too high")
    else: bad.append("no sound")
    say("PASS" if not bad else "LOOK AT: " + "; ".join(bad)); return 1 if bad else 0

def character(a, h):
    import inspect, numpy as np, cv2
    pl = load(h); import ator, bonecos as B, cena2d; from fx import Quadro; from ator25 import Ator2
    if not a.items or a.items[0] not in B.EL: sys.exit("Name one of: " + ", ".join(sorted(B.EL)))
    n = a.items[0]
    if a.face not in ator.CARA: sys.exit("Faces: " + ", ".join(ator.CARA))
    def fix(name, *subs):          # clean joints and no lettering on the cap at large sizes
        t = inspect.getsource(getattr(B, name))
        for x, y in subs:
            if x not in t: return
            t = t.replace(x, y)
        exec(t, vars(B))
    def cap_oval(x, y, r, _): p = B.skia.Path(); p.addOval(B.skia.Rect.MakeLTRB(float(x - r), float(y - r), float(x + r), float(y + r)), B.skia.PathDirection.kCCW); return p
    B.cap_oval = cap_oval; o = lambda v, i: (f"{v}.addPath(el(*Q[{i}],w[{i}],w[{i}]))", f"{v}.addPath(cap_oval(*Q[{i}],w[{i}],w[{i}]))")
    fix("tubo2", o("base", 0), o("base", -1)); fix("tubo3", o("o", 0)); fix("quepe", ("t='EP'", "t=''")); B.HAT["quepe"] = B.quepe
    e = 2.; W, H = int(1200 * e), int(2000 * e); f = 5900.; cx = (600 - 540) / f * 8; R = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float); C = np.array([0, -8., 1.05])
    ator.CTX.clear(); ator.CTX.update(cam=lambda q: (C, R, f), z=None, sol=pl.SOL, tons=pl.TONS, boca=pl.BOCA, q=5, luz2d=(-.6, -.7))
    x = dict(hdy=.13, hp=-9) if B.EL[n].chapeu == "quepe" else None
    A = Ator2(n, [(0, (cx, 0))], {0: dict(E=(-.47, .98), D=(.47, .98), r=a.turn)}, [(0, a.face)], 0, 20, U=.60, sem=1, pisca=False, sombra=0, extra=x); r = []
    for b in (0., 1.): Q = Quadro(np.full((H, W, 3), b, np.float32), e); A.desenha(Q, 5); r.append(Q.a)
    al = np.clip(1 - (r[1] - r[0]).mean(2), 0, 1); co = np.where(al[..., None] > 1e-3, r[0] / np.maximum(al, 1e-3)[..., None], 0); im = np.dstack([np.clip(co[..., ::-1], 0, 1), al]); ys, xs = np.where(al > .01)
    if xs.min() < 2 or ys.min() < 2 or xs.max() > W - 3 or ys.max() > H - 3: sys.exit("The character does not fit the canvas.")
    im = np.pad(im[ys.min():ys.max() + 1, xs.min():xs.max() + 1], ((60, 60), (60, 60), (0, 0))); out = os.path.abspath(a.out or os.path.join(h, n + ".png"))
    if not cv2.imwrite(out, (im * 255 + .5).astype(np.uint8)): sys.exit("Could not save " + out)
    say("image:", out, f"{im.shape[1]}x{im.shape[0]}")

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("cmd", choices="check setup new voice proof sound draft final sheet qa character".split()); p.add_argument("project", nargs="?"); p.add_argument("items", nargs="*")
    p.add_argument("--install", action="store_true"); p.add_argument("--from", dest="source"); p.add_argument("--lang", default="en"); p.add_argument("--lanes", type=int, default=2); p.add_argument("--gpu", action="store_true"); p.add_argument("--redo"); p.add_argument("--face", default="sorri"); p.add_argument("--turn", type=float, default=0); p.add_argument("--out")
    if len(sys.argv) == 1: p.print_help(); return 0
    a = p.parse_args()
    if a.cmd == "check": return check(a)
    if a.cmd == "setup": return setup(a)
    if not a.project: p.error("which project folder?")
    if a.cmd == "new":
        need_engine(); d = os.path.abspath(a.project)
        if os.name == "nt" and len(d) > 110: sys.exit("That path is too long for Windows. Use something like C:\\shorts\\name")
        if a.source not in (None, "simples", "emus", "otis"): p.error("--from takes simples, emus or otis")
        return engine("nova", d, "--de", a.source or "simples")
    h = project(a.project)
    if a.cmd == "voice":
        if not a.items: p.error("which recording?")
        return engine("voz", h, os.path.abspath(a.items[0]), env={"VOICE_LANG": a.lang, "WHISPER": os.environ.get("WHISPER") or ("small.en" if a.lang == "en" else "small")})
    if a.cmd == "sound": return engine("som", h)
    if a.cmd == "proof": return engine("prova", h, *a.items, "--processos", 3, env={"SHORTS_GPU": "1"} if a.gpu else None)
    if a.cmd in ("draft", "final"): return render(a, h, a.cmd)
    if a.cmd == "sheet": a.source = a.source or "final"; return sheet(a, h)
    return qa(a, h) if a.cmd == "qa" else character(a, h)
if __name__ == "__main__": sys.exit(main())
