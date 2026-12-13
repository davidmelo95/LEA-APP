#!/usr/bin/env node
/**
 * LEA 2.0 — Generador por lotes y auditoría de paquetes de audio en español latinoamericano (es-MX).
 *
 * CERO servicios de pago recurrente ni claves de API requeridas.
 *
 * Uso:
 *   1) Generar reporte exacto de archivos grabados vs pendientes (sin sintetizar):
 *        node scripts/generate-audio-pack.mjs --report
 *
 *   2) Sintetizar clips faltantes para la voz prioritaria (Mujer es-MX) usando edge-tts (gratuito):
 *        pip install edge-tts
 *        node scripts/generate-audio-pack.mjs --voice=femenina-natural --engine=edge-tts
 *
 *   3) Sintetizar localmente 100% offline con Piper TTS (gratuito, open-source):
 *        node scripts/generate-audio-pack.mjs --voice=femenina-natural --engine=piper --model=./es_MX-ald-medium.onnx
 *
 *   4) Otras categorías de voz (después de completar Mujer al 100%):
 *        --voice=masculina            (Hombre: es-MX-JorgeNeural)
 *        --voice=infantil-femenina    (Niña: es-MX-MarinaNeural o grabación natural infantil)
 *        --voice=infantil-masculina   (Niño: es-MX-YagoNeural o grabación natural infantil)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const VOICE_CONFIG = {
  'femenina-natural': {
    category: 'Mujer',
    edgeVoice: 'es-MX-DaliaNeural',
    rate: '-8%',
    dir: path.join(ROOT, 'public/audio/femenina-natural'),
  },
  masculina: {
    category: 'Hombre',
    edgeVoice: 'es-MX-JorgeNeural',
    rate: '-8%',
    dir: path.join(ROOT, 'public/audio/masculina'),
  },
  'infantil-femenina': {
    category: 'Niña',
    edgeVoice: 'es-MX-MarinaNeural',
    rate: '-4%',
    dir: path.join(ROOT, 'public/audio/infantil-femenina'),
  },
  'infantil-masculina': {
    category: 'Niño',
    edgeVoice: 'es-MX-YagoNeural',
    rate: '-4%',
    dir: path.join(ROOT, 'public/audio/infantil-masculina'),
  },
};

function parseArgs(argv) {
  const args = { voice: 'femenina-natural', engine: 'none', report: false, model: '', limit: 0 };
  for (const a of argv) {
    if (a === '--report') args.report = true;
    else if (a.startsWith('--voice=')) args.voice = a.split('=')[1];
    else if (a.startsWith('--engine=')) args.engine = a.split('=')[1];
    else if (a.startsWith('--model=')) args.model = a.split('=')[1];
    else if (a.startsWith('--limit=')) args.limit = Number(a.split('=')[1]) || 0;
  }
  return args;
}

async function loadCatalog() {
  // Dynamically load the TypeScript catalog via tsx or compiled loader;
  // fallback gracefully by invoking npx tsx -e if run under plain node.
  const out = execFileSync(
    'npx',
    [
      'tsx',
      '-e',
      "import { buildFullAudioCatalog } from './src/audio/audioCatalog.ts'; console.log(JSON.stringify(buildFullAudioCatalog()));",
    ],
    { cwd: ROOT, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
  );
  return JSON.parse(out.trim());
}

function checkCliAvailable(bin) {
  try {
    execFileSync('which', [bin], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const cfg = VOICE_CONFIG[args.voice];
  if (!cfg) {
    console.error(`Voz desconocida: ${args.voice}. Opciones: ${Object.keys(VOICE_CONFIG).join(', ')}`);
    process.exit(1);
  }

  const catalog = await loadCatalog();
  fs.mkdirSync(cfg.dir, { recursive: true });
  const existingFiles = new Set(fs.readdirSync(cfg.dir).filter((f) => f.endsWith('.mp3')));

  const existing = [];
  const pending = [];

  for (const entry of catalog) {
    if (existingFiles.has(entry.fileName)) {
      existing.push({ ...entry, diskStatus: 'presente_por_auditar' });
    } else {
      pending.push({ ...entry, diskStatus: 'pendiente' });
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    voiceId: args.voice,
    category: cfg.category,
    recommendedEdgeVoice: cfg.edgeVoice,
    noteChildVoices:
      'Una voz infantil natural NO se fabrica subiendo el tono de una voz adulta; requiere voz infantil dedicada o grabación real.',
    summary: {
      totalCatalogClips: catalog.length,
      presentOnDisk: existing.length,
      pendingCount: pending.length,
      coveragePercent: Math.round((existing.length / Math.max(1, catalog.length)) * 100),
    },
    pendingByCategory: pending.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {}),
    pendingFiles: pending.map((p) => ({
      fileName: p.fileName,
      category: p.category,
      visibleText: p.visibleText,
      spokenText: p.spokenText,
      phoneticGuide: p.phoneticGuide,
    })),
  };

  const reportPath = path.join(ROOT, 'public/audio/pending-audio-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');

  console.log(`\n=== Reporte de Audio LEA 2.0 (${cfg.category} · ${args.voice}) ===`);
  console.log(`Total catálogo:      ${report.summary.totalCatalogClips} clips`);
  console.log(`Presentes en disco:  ${report.summary.presentOnDisk} clips (por auditar al oído)`);
  console.log(`Pendientes:          ${report.summary.pendingCount} clips (${100 - report.summary.coveragePercent}%)`);
  console.log(`Reporte guardado en: public/audio/pending-audio-report.json\n`);

  if (args.report || args.engine === 'none') {
    return;
  }

  const toGenerate = args.limit > 0 ? pending.slice(0, args.limit) : pending;
  if (toGenerate.length === 0) {
    console.log('¡Paquete completo al 100%! No faltan archivos por generar.');
    return;
  }

  if (args.engine === 'edge-tts') {
    if (!checkCliAvailable('edge-tts')) {
      console.error('edge-tts no está instalado en este entorno. Instálalo gratis con: pip install edge-tts');
      process.exit(2);
    }
    let ok = 0;
    for (const item of toGenerate) {
      const dest = path.join(cfg.dir, item.fileName);
      execFileSync(
        'edge-tts',
        ['--voice', cfg.edgeVoice, '--rate', cfg.rate, '--text', item.spokenText, '--write-media', dest],
        { stdio: 'inherit' },
      );
      ok++;
    }
    console.log(`Generados ${ok} archivos MP3 en ${cfg.dir}`);
  } else if (args.engine === 'piper') {
    if (!checkCliAvailable('piper') || !args.model) {
      console.error('Piper requiere el binario `piper` instalado y --model=/ruta/al/modelo-es_MX.onnx');
      process.exit(2);
    }
    let ok = 0;
    for (const item of toGenerate) {
      const destWav = path.join(cfg.dir, item.fileName.replace(/\.mp3$/, '.wav'));
      execFileSync('piper', ['--model', args.model, '--output_file', destWav], {
        input: item.spokenText,
        stdio: ['pipe', 'ignore', 'inherit'],
      });
      ok++;
    }
    console.log(`Generados ${ok} archivos WAV con Piper en ${cfg.dir}`);
  } else {
    console.error(`Motor no soportado: ${args.engine}. Usa --engine=edge-tts o --engine=piper`);
    process.exit(1);
  }

  // Update offline manifest for the voice directory
  const allMp3 = fs.readdirSync(cfg.dir).filter((f) => f.endsWith('.mp3')).sort();
  fs.writeFileSync(
    path.join(cfg.dir, 'manifest.json'),
    JSON.stringify({ voiceId: args.voice, category: cfg.category, count: allMp3.length, files: allMp3 }, null, 2),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
