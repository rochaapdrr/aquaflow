import { useState, useEffect, useCallback } from "react";
import api from '../services/api';

/* ─── Estilos base ─────────────────────────────────────────── */
const G = {
  waterBg: {
    minHeight: "100vh",
    background:
      "radial-gradient(ellipse at 30% 0%, #1a3a6e 0%, #0d1e42 40%, #060e21 100%)",
    position: "relative",
    overflow: "hidden",
  },
  loginBg: {
    minHeight: "100vh",
    background:
      "radial-gradient(ellipse at 50% 0%, #1565c0 0%, #0d47a1 30%, #01579b 60%, #006064 100%)",
    position: "relative",
    overflow: "hidden",
  },
  card: {
    background: "rgba(13,43,110,0.75)",
    border: "1px solid rgba(100,180,255,0.18)",
    borderRadius: 20,
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: 14,
    boxSizing: "border-box",
    outline: "none",
    transition: "border-color .2s",
  },
  btnPrimary: {
    width: "100%",
    padding: "13px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg,#00bcd4,#00897b)",
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    transition: "opacity .2s",
  },
  label: {
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    display: "block",
    marginBottom: 6,
  },
};

/* ─── Efeito de bolhas de fundo ────────────────────────────── */
function Bubbles() {
  const bs = [
    { size: 180, x: "5%",  y: "10%", op: 0.06 },
    { size: 300, x: "70%", y: "5%",  op: 0.05 },
    { size: 120, x: "85%", y: "60%", op: 0.07 },
    { size: 200, x: "15%", y: "70%", op: 0.05 },
    { size: 90,  x: "50%", y: "85%", op: 0.08 },
  ];
  return (
    <>
      {bs.map((b, i) => (
        <div key={i} style={{
          position: "fixed",
          width: b.size, height: b.size,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(0,188,212,0.6),transparent 70%)",
          left: b.x, top: b.y, opacity: b.op,
          pointerEvents: "none",
          filter: "blur(40px)",
        }} />
      ))}
    </>
  );
}

/* ─── Progresso circular SVG ───────────────────────────────── */
function CircularProgress({ consumido, meta }) {
  const r    = 88;
  const circ = 2 * Math.PI * r;
  const pct  = meta > 0 ? Math.min(consumido / meta, 1) : 0;
  const dash = circ * pct;
  const color = pct >= 1 ? "#00e5ff" : pct >= 0.5 ? "#26c6da" : "#0097a7";

  return (
    <div style={{ position: "relative", width: 220, height: 220, margin: "0 auto" }}>
      <svg width={220} height={220} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={110} cy={110} r={r} fill="none"
          stroke="rgba(255,255,255,0.08)" strokeWidth={14} />
        <circle cx={110} cy={110} r={r} fill="none"
          stroke={color} strokeWidth={14}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray .6s ease" }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{
          fontSize: 38, fontWeight: 800, color: "#fff",
          textShadow: "0 0 20px rgba(0,229,255,0.5)",
        }}>
          {consumido ?? 0}
        </span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>
          ml bebidos
        </span>
      </div>
    </div>
  );
}

/* ─── Toast de notificação ─────────────────────────────────── */
function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
      background: "rgba(0,188,212,0.97)", color: "#fff",
      padding: "10px 22px", borderRadius: 30, fontSize: 14,
      fontWeight: 600, zIndex: 200,
      boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
      pointerEvents: "none",
      animation: "fadeIn .2s ease",
    }}>
      {msg}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PÁGINA DE LOGIN
═══════════════════════════════════════════════════════════ */
function LoginPage({ onLogin, onGoRegister }) {
  const [email,   setEmail]   = useState("");
  const [senha,   setSenha]   = useState("");
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) { setError("Preencha todos os campos!"); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch(`${api}/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Credenciais inválidas");
      }
      onLogin(await res.json());
    } catch (e) {
      setError(e.message || "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      ...G.loginBg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      <Bubbles />
      {/* Shimmer de água */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: `
          repeating-linear-gradient(0deg,  transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px),
          repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.01)  60px, rgba(255,255,255,0.01)  61px)
        `,
      }} />

      <div style={{
        ...G.card,
        padding: "44px 36px", width: 340, maxWidth: "92vw",
        position: "relative", zIndex: 1,
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>💧</div>
          <h1 style={{ color: "#fff", fontSize: 26, fontWeight: 800, margin: 0 }}>
            Bem-vindo de volta
          </h1>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, marginTop: 8 }}>
            Sentiu sede? Entre e registre seu consumo.
          </p>
        </div>

        <label style={G.label}>Email</label>
        <input
          value={email} onChange={e => setEmail(e.target.value)}
          placeholder="Seu e-mail" type="email"
          style={{ ...G.input, marginBottom: 14 }}
        />

        <label style={G.label}>Senha</label>
        <input
          value={senha} onChange={e => setSenha(e.target.value)}
          placeholder="Sua senha" type="password"
          onKeyDown={e => e.key === "Enter" && handleLogin()}
          style={{ ...G.input, marginBottom: 20 }}
        />

        {error && (
          <div style={{
            background: "rgba(255,80,80,0.12)",
            border: "1px solid rgba(255,80,80,0.3)",
            borderRadius: 8, color: "#ff8a80",
            fontSize: 13, padding: "9px 13px",
            marginBottom: 14, textAlign: "center",
          }}>
            {error}
          </div>
        )}

        <button
          onClick={handleLogin} disabled={loading}
          style={{ ...G.btnPrimary, opacity: loading ? 0.7 : 1, marginBottom: 18 }}
        >
          {loading ? "Entrando…" : "Entrar"}
        </button>

        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.55)", fontSize: 13 }}>
          Não tem conta?{" "}
          <span onClick={onGoRegister}
            style={{ color: "#00e5ff", fontWeight: 700, cursor: "pointer" }}>
            Cadastre-se
          </span>
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PÁGINA DE CADASTRO
═══════════════════════════════════════════════════════════ */
function RegisterPage({ onGoLogin }) {
  const [nome,    setNome]    = useState("");
  const [email,   setEmail]   = useState("");
  const [senha,   setSenha]   = useState("");
  const [meta,    setMeta]    = useState("");
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !email || !senha) { setError("Preencha nome, e-mail e senha!"); return; }
    setLoading(true); setError("");
    try {
      const payload = { nome, email, senha };
      if (meta) payload.metaEmMl = parseInt(meta);
      const res = await fetch(`${api}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text() || "Erro ao cadastrar");
      setSuccess(true);
      setTimeout(() => onGoLogin(), 2200);
    } catch (e) {
      setError(e.message || "Erro ao cadastrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      ...G.loginBg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      <Bubbles />
      <div style={{
        ...G.card, padding: "44px 36px", width: 340, maxWidth: "92vw",
        position: "relative", zIndex: 1,
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}>
        {success ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 52 }}>✅</div>
            <h2 style={{ color: "#fff", marginTop: 16 }}>Conta criada!</h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 8 }}>
              Redirecionando para o login…
            </p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>💧</div>
              <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800, margin: 0 }}>
                Criar conta
              </h1>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, marginTop: 8 }}>
                Comece sua jornada de hidratação!
              </p>
            </div>

            <label style={G.label}>Nome</label>
            <input value={nome} onChange={e => setNome(e.target.value)}
              placeholder="Seu nome" style={{ ...G.input, marginBottom: 12 }} />

            <label style={G.label}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Seu e-mail" type="email" style={{ ...G.input, marginBottom: 12 }} />

            <label style={G.label}>Senha</label>
            <input value={senha} onChange={e => setSenha(e.target.value)}
              placeholder="Sua senha" type="password" style={{ ...G.input, marginBottom: 12 }} />

            <label style={G.label}>
              Meta diária (ml){" "}
              <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>— opcional</span>
            </label>
            <input value={meta} onChange={e => setMeta(e.target.value)}
              placeholder="Ex: 2000" type="number" style={{ ...G.input, marginBottom: 20 }} />

            {error && (
              <div style={{
                background: "rgba(255,80,80,0.12)", border: "1px solid rgba(255,80,80,0.3)",
                borderRadius: 8, color: "#ff8a80", fontSize: 13,
                padding: "9px 13px", marginBottom: 14, textAlign: "center",
              }}>
                {error}
              </div>
            )}

            <button onClick={handleRegister} disabled={loading}
              style={{ ...G.btnPrimary, opacity: loading ? 0.7 : 1, marginBottom: 18 }}>
              {loading ? "Criando…" : "Criar conta"}
            </button>

            <p style={{ textAlign: "center", color: "rgba(255,255,255,0.55)", fontSize: 13 }}>
              Já tem conta?{" "}
              <span onClick={onGoLogin}
                style={{ color: "#00e5ff", fontWeight: 700, cursor: "pointer" }}>
                Entrar
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── Modal definir meta ───────────────────────────────────── */
function MetaModal({ userId, metaAtual, onClose, onSave }) {
  const [valor,   setValor]   = useState(String(metaAtual || ""));
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const salvar = async () => {
    const v = parseInt(valor);
    if (!v || v <= 0) { setError("Digite um valor válido!"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${api}/usuarios/${userId}/meta`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      if (!res.ok) throw new Error("Erro ao salvar meta");
      const data = await res.json();
      onSave(data.metaEmMl ?? v);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)",
      zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        ...G.card, padding: 30, width: 300, maxWidth: "90vw",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      }}>
        <h3 style={{ color: "#fff", margin: "0 0 6px", fontSize: 19 }}>
          🎯 Definir Meta Diária
        </h3>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 18 }}>
          Quanto você quer beber por dia?
        </p>
        <input value={valor} onChange={e => setValor(e.target.value)}
          placeholder="Ex: 2000" type="number"
          onKeyDown={e => e.key === "Enter" && salvar()}
          style={{ ...G.input, marginBottom: 12 }} />
        {error && <p style={{ color: "#ff8a80", fontSize: 13, marginBottom: 10 }}>{error}</p>}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "11px", borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.2)",
            background: "transparent", color: "#fff", cursor: "pointer", fontSize: 14,
          }}>
            Cancelar
          </button>
          <button onClick={salvar} disabled={loading} style={{
            flex: 1, padding: "11px", borderRadius: 10, border: "none",
            background: "linear-gradient(90deg,#00bcd4,#00897b)",
            color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14,
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? "…" : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════════════════════ */
function Dashboard({ user: initialUser, onLogout }) {
  const [user,     setUser]     = useState(initialUser);
  const [historico,setHistorico]= useState([]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [showMeta, setShowMeta] = useState(false);
  const [toast,    setToast]    = useState("");

  const consumido = user.consumoAtual ?? 0;
  const meta      = user.metaEmMl    ?? 0;
  const pct       = meta > 0 ? Math.min(Math.round((consumido / meta) * 100), 100) : 0;
  const faltam    = meta > 0 ? Math.max(meta - consumido, 0) : 0;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const fetchHistorico = useCallback(async () => {
    try {
      const res = await fetch(`${api}/historicos/usuario/${user.id}`);
      if (res.ok) setHistorico(await res.json());
    } catch (_) {}
  }, [user.id]);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch(`${api}/usuarios/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setUser(data);
        localStorage.setItem("aquaflow_user", JSON.stringify(data));
      }
    } catch (_) {}
  }, [user.id]);

  useEffect(() => { fetchHistorico(); }, [fetchHistorico]);

  const beber = async (ml) => {
    const amount = parseInt(ml || input);
    if (!amount || amount <= 0) { showToast("⚠️ Digite uma quantidade válida!"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${api}/usuarios/${user.id}/beber/${amount}`, { method: "POST" });
      if (!res.ok) throw new Error("Erro ao registrar");
      const updated = await res.json();
      setUser(updated);
      localStorage.setItem("aquaflow_user", JSON.stringify(updated));
      setInput("");
      fetchHistorico();
      showToast(`💧 +${amount}ml registrado!`);
    } catch (e) {
      showToast(e.message);
    } finally {
      setLoading(false);
    }
  };

  const zerarDia = async () => {
    if (!window.confirm("Zerar o dia? O consumo atual será salvo no histórico.")) return;
    try {
      await fetch(`${api}/usuarios/${user.id}/zerar-dia`, { method: "POST" });
      await fetchUser();
      await fetchHistorico();
      showToast("✅ Dia zerado com sucesso!");
    } catch (_) {
      showToast("Erro ao zerar o dia");
    }
  };

  const formatarData = (d) => {
    if (!d) return "";
    try {
      return new Date(d + "T00:00:00")
        .toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
    } catch (_) { return d; }
  };

  const hoje        = new Date().toISOString().split("T")[0];
  const histHoje    = historico.filter(h => h.data === hoje);
  const histAntes   = historico.filter(h => h.data !== hoje).slice(0, 6);

  return (
    <div style={{
      ...G.waterBg,
      fontFamily: "system-ui, -apple-system, sans-serif",
      minHeight: "100vh",
    }}>
      <Bubbles />
      <Toast msg={toast} />

      {showMeta && (
        <MetaModal
          userId={user.id}
          metaAtual={user.metaEmMl}
          onClose={() => setShowMeta(false)}
          onSave={(novaMeta) => {
            setUser(u => ({ ...u, metaEmMl: novaMeta }));
            setShowMeta(false);
            showToast("🎯 Meta atualizada!");
          }}
        />
      )}

      {/* ── Header ─────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: 980, margin: "0 auto", padding: "28px 20px 0",
      }}>
        <div style={{
          display: "flex", alignItems: "flex-start",
          justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <div>
            <h1 style={{ color: "#fff", fontSize: 26, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>
              Olá {user.nome?.split(" ")[0]}, bem vindo de volta! 👋
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 7 }}>
              {pct >= 100
                ? "🎉 Sua hidratação está em 100% hoje. Parabéns!"
                : meta > 0
                  ? `💧 Sua hidratação está em ${pct}% hoje. Continue assim!`
                  : "📌 Defina sua meta diária para acompanhar sua hidratação."}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setShowMeta(true)} style={{
              padding: "8px 14px", borderRadius: 20,
              border: "1px solid rgba(0,229,255,0.4)",
              background: "rgba(0,188,212,0.15)", color: "#00e5ff",
              fontSize: 12, cursor: "pointer", fontWeight: 600,
            }}>
              🎯 Meta
            </button>
            <button onClick={zerarDia} style={{
              padding: "8px 14px", borderRadius: 20,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.05)",
              color: "rgba(255,255,255,0.6)", fontSize: 12, cursor: "pointer",
            }}>
              🔄 Zerar dia
            </button>
            <button onClick={onLogout} style={{
              padding: "8px 14px", borderRadius: 20,
              border: "1px solid rgba(255,80,80,0.3)",
              background: "rgba(255,80,80,0.08)",
              color: "#ff8a80", fontSize: 12, cursor: "pointer",
            }}>
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* ── Grid principal ────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: 980, margin: "22px auto 0", padding: "0 20px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))",
        gap: 16,
      }}>

        {/* Card: progresso circular */}
        <div style={{ ...G.card, padding: "30px 24px" }}>
          <CircularProgress consumido={consumido} meta={meta} />
          <div style={{ marginTop: 22, textAlign: "center" }}>
            {meta > 0 ? (
              <>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, margin: "5px 0" }}>
                  Meta Diária: <strong style={{ color: "#fff" }}>{meta} ml</strong>
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, margin: "5px 0" }}>
                  Faltam:{" "}
                  <strong style={{ color: faltam === 0 ? "#00e5ff" : "#fff" }}>
                    {faltam} ml
                  </strong>
                </p>
              </>
            ) : (
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>
                Clique em 🎯 Meta para definir sua meta diária
              </p>
            )}
            {meta > 0 && (
              <div style={{
                marginTop: 16, background: "rgba(255,255,255,0.08)",
                borderRadius: 10, height: 7, overflow: "hidden",
              }}>
                <div style={{
                  height: "100%", width: `${pct}%`, borderRadius: 10,
                  background: "linear-gradient(90deg,#00bcd4,#00e5ff)",
                  transition: "width .6s ease",
                }} />
              </div>
            )}
          </div>
        </div>

        {/* Card: registrar consumo */}
        <div style={{ ...G.card, padding: "30px 24px" }}>
          <h3 style={{
            color: "#fff", fontSize: 17, fontWeight: 700,
            margin: "0 0 18px", display: "flex", alignItems: "center", gap: 8,
          }}>
            Bebeu água? 💧
          </h3>

          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && beber()}
              placeholder="Ex: 250"
              type="number"
              style={{ ...G.input, flex: 1 }}
            />
            <button onClick={() => beber()} disabled={loading} style={{
              padding: "0 18px", borderRadius: 10, border: "none",
              background: "linear-gradient(135deg,#00bcd4,#00897b)",
              color: "#fff", fontWeight: 700, fontSize: 14,
              cursor: "pointer", whiteSpace: "nowrap",
              opacity: loading ? 0.7 : 1,
            }}>
              {loading ? "…" : "Registrar"}
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[150, 200, 350, 500, 750, 1000].map(v => (
              <button key={v} onClick={() => beber(v)} disabled={loading} style={{
                padding: "11px 0", borderRadius: 10,
                border: "1px solid rgba(0,229,255,0.22)",
                background: "rgba(0,188,212,0.08)",
                color: "#00e5ff", fontSize: 14, fontWeight: 600, cursor: "pointer",
              }}>
                +{v}ml
              </button>
            ))}
          </div>

          {meta > 0 && (
            <div style={{
              marginTop: 20, padding: "13px 15px",
              background: "rgba(0,229,255,0.05)",
              borderRadius: 12, border: "1px solid rgba(0,229,255,0.1)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>
                  Progresso de hoje
                </span>
                <span style={{ color: "#00e5ff", fontSize: 13, fontWeight: 700 }}>
                  {pct}%
                </span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, height: 6 }}>
                <div style={{
                  height: "100%", width: `${pct}%`, borderRadius: 10,
                  background: "linear-gradient(90deg,#00bcd4,#00e5ff)",
                  transition: "width .5s",
                }} />
              </div>
            </div>
          )}
        </div>

        {/* Card: histórico */}
        <div style={{ ...G.card, padding: "24px" }}>
          <h3 style={{ color: "#fff", fontSize: 17, fontWeight: 700, margin: "0 0 16px" }}>
            Histórico Recente 📋
          </h3>
          {histHoje.length === 0 && histAntes.length === 0 ? (
            <p style={{
              color: "rgba(255,255,255,0.4)", fontSize: 13,
              textAlign: "center", padding: "22px 0",
            }}>
              🌵 Nenhum registro encontrado.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {histHoje.length > 0 && (
                <>
                  <p style={{
                    color: "rgba(255,255,255,0.35)", fontSize: 11,
                    textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px",
                  }}>
                    Hoje
                  </p>
                  {histHoje.slice(0, 6).map((h, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "center", padding: "9px 13px",
                      background: "rgba(0,188,212,0.08)",
                      borderRadius: 10, border: "1px solid rgba(0,229,255,0.1)",
                    }}>
                      <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
                        💧 {formatarData(h.data)}
                      </span>
                      <span style={{ color: "#00e5ff", fontWeight: 700, fontSize: 14 }}>
                        {h.quantidadeConsumida} ml
                      </span>
                    </div>
                  ))}
                </>
              )}
              {histAntes.length > 0 && (
                <>
                  <p style={{
                    color: "rgba(255,255,255,0.35)", fontSize: 11,
                    textTransform: "uppercase", letterSpacing: 1, margin: "8px 0 4px",
                  }}>
                    Anteriores
                  </p>
                  {histAntes.map((h, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "center", padding: "9px 13px",
                      background: "rgba(255,255,255,0.04)",
                      borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)",
                    }}>
                      <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
                        📅 {formatarData(h.data)}
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.75)", fontWeight: 600, fontSize: 14 }}>
                        {h.quantidadeConsumida} ml
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Card: estatísticas */}
        <div style={{ ...G.card, padding: "24px" }}>
          <h3 style={{ color: "#fff", fontSize: 17, fontWeight: 700, margin: "0 0 18px" }}>
            Estatísticas 📊
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Bebido hoje",  value: `${consumido} ml`, color: "#00e5ff" },
              { label: "Meta diária",  value: meta > 0 ? `${meta} ml` : "—", color: "#80deea" },
              { label: "Progresso",    value: meta > 0 ? `${pct}%` : "—",
                color: pct >= 100 ? "#69f0ae" : "#80deea" },
              { label: "Faltam",       value: meta > 0 ? `${faltam} ml` : "—",
                color: faltam === 0 && meta > 0 ? "#69f0ae" : "#fff" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{
                padding: "15px 16px",
                background: "rgba(255,255,255,0.05)",
                borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)",
              }}>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "0 0 5px" }}>
                  {label}
                </p>
                <p style={{ color, fontSize: 20, fontWeight: 800, margin: 0 }}>{value}</p>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 14, padding: "13px 15px",
            background: "rgba(0,229,255,0.05)", borderRadius: 12,
          }}>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "0 0 4px" }}>
              Total de registros salvos
            </p>
            <p style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: 0 }}>
              {historico.length} registros
            </p>
          </div>
        </div>

      </div>
      <div style={{ height: 40 }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP — roteamento simples por estado
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("aquaflow_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
        setPage("dashboard");
      } catch (_) {}
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("aquaflow_user", JSON.stringify(userData));
    setPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("aquaflow_user");
    setPage("login");
  };

  if (page === "register") return <RegisterPage onGoLogin={() => setPage("login")} />;
  if (page === "dashboard" && user) return <Dashboard user={user} onLogout={handleLogout} />;
  return <LoginPage onLogin={handleLogin} onGoRegister={() => setPage("register")} />;
}
