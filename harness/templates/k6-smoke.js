// k6: 3 perfis em um arquivo. Rodar: `k6 run -e BASE=http://staging k6-smoke.js -e PERFIL=smoke|carga|estresse`
// PERF-11/12: rode contra ambiente REPRESENTATIVO (não a máquina do dev com banco local) e registre o ambiente no relatório.
import http from "k6/http";
import { check, sleep } from "k6";

const BASE = __ENV.BASE || "http://localhost:8000";
const PERFIL = __ENV.PERFIL || "smoke";

const perfis = {
  smoke:    { stages: [{ duration: "30s", target: 2 }] },                       // o script e o app funcionam?
  carga:    { stages: [{ duration: "1m", target: 50 }, { duration: "5m", target: 50 }, { duration: "1m", target: 0 }] },
  estresse: { stages: [{ duration: "2m", target: 100 }, { duration: "2m", target: 200 }, { duration: "2m", target: 400 }, { duration: "2m", target: 0 }] },
  // soak: carga moderada por horas — revela memory leak / pool / disco (PERF-12)
};

export const options = {
  ...perfis[PERFIL],
  thresholds: {                         // reprovam o CI (quality gate de performance)
    http_req_duration: ["p(95)<200"],   // ajuste à meta do SLO
    http_req_failed: ["rate<0.01"],
  },
};

export default function () {
  const res = http.get(`${BASE}/pedidos?cliente_id=42`);
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
