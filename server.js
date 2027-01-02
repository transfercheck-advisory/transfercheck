const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const tls = require('tls');
const vm = require('vm');
const { createClient } = require('@supabase/supabase-js');

// Load .env variables without external dependencies
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  lines.forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim();
      process.env[key] = val;
    }
  });
}

// Initialize Supabase Admin Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
let supabaseAdmin = null;
if (supabaseUrl && supabaseServiceRoleKey) {
  supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false }
  });
} else {
  console.warn("Supabase configurations are missing in .env. Database operations might fail.");
}

const PORT = 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};

// Statistics helper functions
function getStatsPath() {
  const isVercel = process.env.VERCEL || process.env.NOW_REGION || (process.env.NODE_ENV === 'production' && !fs.existsSync(path.join(__dirname, 'write-test-dummy')));
  if (isVercel) {
    return path.join('/tmp', 'admin-stats.json');
  }
  return path.join(__dirname, 'admin-stats.json');
}

async function getStats() {
  const defaultStats = {
    totalVisits: 0,
    dailyVisits: {},
    nationalityAccess: { "Korea": 0, "USA": 0, "China": 0, "Other": 0 },
    planCounts: { "Free": 0, "Pro": 0, "Premium": 0 },
    usersCount: 0
  };

  // Try to load from Supabase database first
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from('schools')
        .select('short_name')
        .eq('id', 'telemetry_stats')
        .single();
      
      if (!error && data && data.short_name) {
        try {
          return JSON.parse(data.short_name);
        } catch (pe) {
          console.error("Failed to parse telemetry stats JSON from Supabase:", pe);
        }
      } else if (error && error.code !== 'PGRST116') { // PGRST116 is single row not found
        console.error("Supabase stats load error:", error);
      }
    } catch (e) {
      console.error("Supabase stats fetch exception:", e);
    }
  }

  // Local file fallback
  const statsPath = getStatsPath();
  if (!fs.existsSync(statsPath)) {
    try {
      fs.writeFileSync(statsPath, JSON.stringify(defaultStats, null, 2), 'utf8');
    } catch (e) {
      console.error("Failed to write initial stats:", e);
    }
    return defaultStats;
  }
  try {
    const raw = fs.readFileSync(statsPath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return defaultStats;
  }
}

async function saveStats(stats) {
  // Try to save to Supabase
  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin
        .from('schools')
        .upsert({
          id: 'telemetry_stats',
          name: 'Telemetry Stats Database Record',
          short_name: JSON.stringify(stats)
        });
      if (error) {
        console.error("Failed to upsert telemetry stats to Supabase:", error);
      } else {
        console.log("✅ Telemetry stats successfully persisted to Supabase");
      }
    } catch (e) {
      console.error("Supabase stats save exception:", e);
    }
  }

  // Save to local file as backup
  const statsPath = getStatsPath();
  try {
    fs.writeFileSync(statsPath, JSON.stringify(stats, null, 2), 'utf8');
  } catch (e) {
    console.error("Failed to save stats file:", e);
  }
}

function saveSchoolStatsToDisk(schoolId, statsPayload) {
  const statsFilePath = path.join(__dirname, 'transfer-stats.js');
  try {
    if (fs.existsSync(statsFilePath)) {
      const statsFileContent = fs.readFileSync(statsFilePath, 'utf8');
      const statsSandbox = { window: {} };
      vm.createContext(statsSandbox);
      vm.runInContext(statsFileContent, statsSandbox);
      const transferStats = statsSandbox.window.transferStats || {};
      
      transferStats[schoolId] = statsPayload;
      
      const outputStatsContent = `window.transferStats = ${JSON.stringify(transferStats, null, 2)};\n`;
      fs.writeFileSync(statsFilePath, outputStatsContent, 'utf8');
      console.log(`Saved generated stats for school ${schoolId} to transfer-stats.js`);
    }
  } catch (e) {
    console.error("Failed to save generated school stats to transfer-stats.js:", e.message);
  }
}

// Auth helper functions
function verifyAdmin(req) {
  const adminSecret = process.env.ADMIN_SECRET_KEY || "temp-admin-secret-key-12345";
  const authHeader = req.headers['authorization'] || req.headers['Authorization'] || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader;
  return token === adminSecret;
}

async function verifyUserSession(req) {
  if (!supabaseAdmin) return null;
  const authHeader = req.headers['authorization'] || req.headers['Authorization'] || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader;
  if (!token) return null;
  try {
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !user) return null;
    return user;
  } catch (e) {
    console.error("verifyUserSession error:", e);
    return null;
  }
}

const server = http.createServer(async (req, res) => {

  // Prevent path traversal
  const rawUrl = req.url || "";
  let safeUrl = rawUrl.split('?')[0];
  if (safeUrl === '/') safeUrl = '/index.html';

  /* P0 trust-debt removal (2026-12-25): AI requirement generation, AI essay/EC
     analysis, interview generation and admin stats are disabled. These paths
     fabricated figures on fallback (e.g. applicants 1500 / accepted 400).
     Requirements come only from verified data; no AI-generated claims.
     /admin.html is removed from the build; block direct requests too. */
  const DISABLED_API = ['/api/requirements/generate', '/api/essay', '/api/ec/analyze', '/api/interview/questions', '/api/admin-stats', '/admin.html', '/api/payments/verify', '/api/track-subscription'];
  if (DISABLED_API.includes(safeUrl)) {
    res.writeHead(410, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: false, message: 'This feature has been removed. TransferCheck requirements come only from data checked against official sources.' }));
    return;
  }

  /* P1: payment verification handler deleted. No paid features until legal clearance. */

  // API Route: Get Admin Stats
  if (req.method === 'GET' && safeUrl === '/api/admin-stats') {
    if (!verifyAdmin(req)) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
      return;
    }
    const stats = await getStats();
    
    // Fetch live data from Supabase to overwrite local/ephemeral values
    if (supabaseAdmin) {
      try {
        const { data: profiles, error } = await supabaseAdmin
          .from('profiles')
          .select('plan, nationality');
          
        if (!error && profiles) {
          stats.usersCount = profiles.length;
          
          // Count plan distribution
          const plans = { "Free": 0, "Pro": 0, "Premium": 0 };
          profiles.forEach(p => {
            const plan = p.plan || 'Free';
            if (plans[plan] !== undefined) {
              plans[plan]++;
            } else {
              plans['Free']++;
            }
          });
          stats.planCounts = plans;

          // Count nationality distribution
          const nationalities = { "Korea": 0, "USA": 0, "China": 0, "Other": 0 };
          profiles.forEach(p => {
            const nat = p.nationality || 'Other';
            if (nationalities[nat] !== undefined) {
              nationalities[nat]++;
            } else {
              nationalities['Other']++;
            }
          });
          stats.nationalityAccess = nationalities;
        } else if (error) {
          console.error("Supabase stats query error:", error);
        }
      } catch (dbErr) {
        console.error("Database query exception in admin-stats:", dbErr);
      }
    }
    
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(stats));
    return;
  }

  // API Route: Waitlist signup (email only, launch notice purpose)
  if (req.method === 'POST' && safeUrl === '/api/waitlist') {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 4096) req.destroy(); });
    req.on('end', async () => {
      const fail = (code, msg) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ success: false, message: msg })); };
      let parsed;
      try { parsed = JSON.parse(body); } catch (e) { return fail(400, 'Invalid payload'); }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fail(400, 'Invalid payload');
      const email = String(parsed.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail(400, 'Invalid email');
      const context = ['result','compare','freelimit','pricing'].includes(parsed.context) ? parsed.context : 'pricing';
      const lang = ['ko','en','zh'].includes(parsed.lang) ? parsed.lang : 'ko';
      const entry = { email, context, lang, at: new Date().toISOString() };
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
      global.__wlHits = global.__wlHits || new Map();
      const now = Date.now();
      const hits = (global.__wlHits.get(ip) || []).filter((t) => now - t < 3600000);
      if (hits.length >= 5) return fail(429, 'Too many requests');
      hits.push(now); global.__wlHits.set(ip, hits);
      try {
        let list = [];
        if (supabaseAdmin) {
          const { error } = await supabaseAdmin.from('waitlist_signups').insert({ email, context, lang });
          if (error && error.code !== '23505') throw error;
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          return res.end(JSON.stringify({ success: true }));
        }
        if (process.env.VERCEL || process.env.NOW_REGION) return fail(503, 'Storage unavailable');
        const logPath = path.join(__dirname, 'waitlist-signups.json');
        if (fs.existsSync(logPath)) { list = JSON.parse(fs.readFileSync(logPath, 'utf8') || '[]'); }
        const dup = list.some((x) => x && x.email === email);
        if (!dup) { list.push(entry); fs.writeFileSync(logPath, JSON.stringify(list, null, 2), 'utf8'); }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ success: true }));
      } catch (err) {
        console.error('Waitlist save failed:', err && err.message);
        return fail(503, 'Storage unavailable');
      }
    });
    return;
  }

  // API Route: Track Visit
  if (req.method === 'POST' && safeUrl === '/api/track-visit') {
    const stats = await getStats();
    stats.totalVisits = (stats.totalVisits || 0) + 1;
    
    const today = new Date().toISOString().split('T')[0];
    stats.dailyVisits = stats.dailyVisits || {};
    stats.dailyVisits[today] = (stats.dailyVisits[today] || 0) + 1;
    
    await saveStats(stats);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: true, totalVisits: stats.totalVisits }));
    return;
  }

  // API Route: Track Signup
  if (req.method === 'POST' && safeUrl === '/api/track-signup') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body);
        const nationality = parsed.nationality || 'Other';
        const stats = await getStats();
        
        stats.usersCount = (stats.usersCount || 0) + 1;
        stats.nationalityAccess = stats.nationalityAccess || { "Korea": 0, "USA": 0, "China": 0, "Other": 0 };
        stats.nationalityAccess[nationality] = (stats.nationalityAccess[nationality] || 0) + 1;
        
        stats.planCounts = stats.planCounts || { "Free": 0, "Pro": 0, "Premium": 0 };
        stats.planCounts["Free"] = (stats.planCounts["Free"] || 0) + 1;
        
        await saveStats(stats);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
      }
    });
    return;
  }

  // API Route: Track Login
  if (req.method === 'POST' && safeUrl === '/api/track-login') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body);
        const nationality = parsed.nationality || 'Other';
        const stats = await getStats();
        
        stats.nationalityAccess = stats.nationalityAccess || { "Korea": 0, "USA": 0, "China": 0, "Other": 0 };
        stats.nationalityAccess[nationality] = (stats.nationalityAccess[nationality] || 0) + 1;
        
        await saveStats(stats);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
      }
    });
    return;
  }

  // API Route: Track Subscription Plan Changes
  if (req.method === 'POST' && safeUrl === '/api/track-subscription') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body);
        const { oldPlan, newPlan } = parsed;
        const stats = await getStats();
        
        stats.planCounts = stats.planCounts || { "Free": 0, "Pro": 0, "Premium": 0 };
        if (stats.planCounts[oldPlan] !== undefined && stats.planCounts[oldPlan] > 0) {
          stats.planCounts[oldPlan]--;
        }
        if (stats.planCounts[newPlan] !== undefined) {
          stats.planCounts[newPlan]++;
        } else {
          stats.planCounts[newPlan] = 1;
        }
        
        await saveStats(stats);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
      }
    });
    return;
  }

  // API Route: Save transfer-data back to disk
  if (req.method === 'POST' && safeUrl === '/api/save') {
    if (!verifyAdmin(req)) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'Unauthorized' }));
      return;
    }
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        const outputContent = `window.transferDatabase = ${JSON.stringify(parsed, null, 2)};\n`;
        let writeSuccess = true;
        try {
          fs.writeFileSync(path.join(__dirname, 'transfer-data.js'), outputContent, 'utf8');
        } catch (writeErr) {
          console.warn("⚠️ Failed to write transfer-data.js to disk:", writeErr.message);
          writeSuccess = false;
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        if (writeSuccess) {
          res.end(JSON.stringify({ success: true, message: '데이터베이스가 성공적으로 저장되었습니다.' }));
        } else {
          res.end(JSON.stringify({ success: true, message: '데이터가 메모리에 임시 반영되었습니다. (읽기 전용 배포 환경)' }));
        }
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: '올바르지 않은 JSON 데이터입니다.' }));
      }
    });
    return;
  }

  /* P1: AI generation code (Gemini requirements/essay/EC/interview) deleted entirely.
     Requirements come only from data checked against official sources. */


  // API Route: Send Feedback Email via SMTP TLS
  if (req.method === 'POST' && safeUrl === '/api/feedback') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body);
        const { message } = parsed;

        if (!message) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ success: false, message: '피드백 내용을 입력해주세요.' }));
          return;
        }

        // Write to local feedback-logs.json for the autonomous crawler/developer loop
        try {
          const logPath = path.join(__dirname, 'feedback-logs.json');
          let currentLogs = [];
          if (fs.existsSync(logPath)) {
            try {
              currentLogs = JSON.parse(fs.readFileSync(logPath, 'utf8') || '[]');
            } catch (pe) {
              currentLogs = [];
            }
          }
          currentLogs.push({
            timestamp: new Date().toISOString(),
            message: message,
            status: 'pending_auto_resolve'
          });
          fs.writeFileSync(logPath, JSON.stringify(currentLogs, null, 2), 'utf8');
          console.log('📝 Feedback logged locally in feedback-logs.json');
        } catch (logErr) {
          console.error('Failed to write local feedback log:', logErr);
        }

        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;
        const smtpReceiver = process.env.SMTP_RECEIVER;

        if (!smtpUser || !smtpPass || !smtpReceiver) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ success: false, message: '서버 메일 설정(SMTP)이 올바르지 않습니다. .env 설정을 확인해주세요.' }));
          return;
        }

        const subject = '=?UTF-8?B?' + Buffer.from('[TransferCheck] 신규 익명 피드백 알림').toString('base64') + '?=';
        const mailBody = `안녕하세요. TransferCheck 시스템 알림입니다.

사용자로부터 새로운 피드백이 접수되었습니다:

---------------------------------
${message}
---------------------------------

전송 시각: ${new Date().toLocaleString()}
`;

        await sendEmailViaSmtp({
          user: smtpUser,
          pass: smtpPass,
          to: smtpReceiver,
          subject: subject,
          body: mailBody
        });

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true, message: '피드백이 이메일로 정상 전송되었습니다.' }));
      } catch (err) {
        console.error('Email send failed:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: `이메일 전송 실패: ${err.message}` }));
      }
    });
    return;
  }
  // API Route: Get College Scorecard data dynamically
  if (req.method === 'GET' && safeUrl.startsWith('/api/scorecard/')) {
    const schoolName = decodeURIComponent(safeUrl.substring('/api/scorecard/'.length));
    if (!schoolName) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'School name is required' }));
      return;
    }
    (async () => {
      try {
        const { fetchSchoolData } = require('./collegeScorecard');
        const data = await fetchSchoolData(schoolName);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true, data }));
      } catch (err) {
        console.error('Scorecard API fetch failed:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    })();
    return;
  }

  // API Route: Get specific Major Requirements dynamically from Supabase
  if (req.method === 'GET' && safeUrl.startsWith('/api/majors/')) {
    const majorId = decodeURIComponent(safeUrl.substring('/api/majors/'.length));
    if (!majorId) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'majorId is required' }));
      return;
    }
    
    if (!supabaseAdmin) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'Supabase is not initialized on the server.' }));
      return;
    }
    
    (async () => {
      try {
        const { data: major, error } = await supabaseAdmin
          .from('majors')
          .select('*')
          .eq('id', majorId)
          .single();
          
        if (error || !major) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ success: false, message: '전공 요건 정보를 데이터베이스에서 찾을 수 없습니다.' }));
          return;
        }
        
        const formattedMajor = {
          id: major.id,
          school_id: major.school_id,
          name: major.name,
          minGpa: major.min_gpa === null ? null : parseFloat(major.min_gpa),
          rawMinGpa: major.raw_min_gpa,
          minCredits: major.min_credits,
          rawMinCredits: major.raw_min_credits,
          requiredCourses: major.required_courses,
          recommendedCourses: major.recommended_courses,
          rawRequired: major.raw_required,
          rawRecommended: major.raw_recommended,
          english: major.english_reqs,
          englishExemption: major.english_exemption,
          note: major.note,
          sourceFile: major.source_file,
          confidence: major.confidence,
          rawOfficialText: major.raw_official_text,
          officialSourceUrl: major.official_source_url
        };
        
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: true, major: formattedMajor }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    })();
    return;
  }

  // SSR for /schools/:schoolId for SEO purposes.
  // P2 (2026-12-25): only the verified island (UCLA, UC Berkeley, UC San
  // Diego, UC Irvine, Georgia Tech, Michigan, University of Washington,
  // University of Virginia)
  // is indexable. Every other school page stays noindex and carries a
  // not-yet-verified notice instead of requirements. Verified majors
  // below mirror app.js VERIFIED_REQUIREMENT_OVERRIDES
  // (verified !== false) and VERIFIED_DATES as of 2026-12-27; keep the
  // two in sync when verification expands.
  // Rules: no statistic without a source, no residency-split admit rates,
  // no admission-probability or exaggerated claims, no freshman-only rules
  // applied to transfer, no language mixing (English-only data fields are
  // rendered on the English page only).
  if (req.method === 'GET' && (safeUrl.startsWith('/schools/') || safeUrl.includes('/schools/'))) {
    const parts = safeUrl.split('/');
    const schoolId = parts[parts.indexOf('schools') + 1];
    const escHtml = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const slugify = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    const VERIFIED_ISLAND = {
      "ucla": { date: "2026-12-21", majors: [
        ["Aerospace Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Bioengineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Biology", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-life-sciences-majors"],
        ["Business Economics", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-business-economics"],
        ["Chemical Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Chemistry", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-chemistry-majors"],
        ["Civil Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Communication", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-communication"],
        ["Computer Science", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Computer Science and Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Economics", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-economics"],
        ["Electrical Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["English", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-english"],
        ["History", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-history"],
        ["Mathematics", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-mathematics-majors"],
        ["Mechanical Engineering", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-engineering"],
        ["Neuroscience", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-life-sciences-majors"],
        ["Political Science", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-political-science"],
        ["Psychology", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-psychology"],
        ["Sociology", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-sociology"],
        ["Statistics", "https://admission.ucla.edu/apply/transfer/deciding-on-major/major-preparation-the-college/requirements-for-statistics"]
      ] },
      "uc-berkeley-362f972e": { date: "2026-12-22", majors: [
        ["Energy Engineering", "https://engineering.berkeley.edu/admissions/undergraduate/transfer-admissions/"],
        ["Engineering Math & Statistics", "https://engineering.berkeley.edu/admissions/undergraduate/transfer-admissions/"],
        ["Media Studies", "https://mediastudies.ugis.berkeley.edu/prerequisites-2/"],
        ["Sociology", "https://sociology.berkeley.edu/3-requirements-how-declare-sociology"]
      ] },
      "uc-san-diego-bc540bcb": { date: "2026-12-23", majors: [
        ["Bioengineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Biology", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Chemical & NanoEngineering — Chemical Engineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Computer Science & Engineering — Artificial Intelligence", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Computer Science & Engineering — Computer Engineering (CSE dept)", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Computer Science & Engineering — Computer Science", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Data Science", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Economics", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Electrical & Computer Engineering — Computer Engineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Electrical & Computer Engineering — EE & Society", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Electrical & Computer Engineering — Electrical Engineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Electrical & Computer Engineering — Engineering Physics", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Mechanical & Aerospace Engineering — Aerospace Engineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Mechanical & Aerospace Engineering — Mechanical Engineering", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"],
        ["Psychology", "https://admissions.ucsd.edu/transfer/transfer-major-preparation.html"]
      ] },
      "uc-irvine-a176fec7": { date: "2026-12-24", majors: [
        ["Aerospace Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Biomedical Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Business Administration", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Business Information Management", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Chemical Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Civil Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Computer Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Computer Science", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Computer Science & Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Data Science", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Economics", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Electrical Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Mechanical Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"],
        ["Software Engineering", "https://www.admissions.uci.edu/apply/transfer-students/requirements.php"]
      ] },
      "georgia-tech-776cb90e": { date: "2026-12-25", majors: [
        ["Aerospace Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Biomedical Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Business Administration", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Chemical & Biomolecular Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Chemistry", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Civil Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Computer Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Computer Science", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Economics", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Electrical Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Environmental Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Industrial Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Materials Science & Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Mathematics", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Mechanical Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Nuclear & Radiological Engineering", "https://admission.gatech.edu/transfer/course-requirements-major"],
        ["Physics", "https://admission.gatech.edu/transfer/course-requirements-major"]
      ] }      ,
      "university-of-michigan-cc40378b": { date: "2026-12-25", majors: [
        ["Aerospace Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Biomedical Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Business Administration", "https://michiganross.umich.edu/undergraduate/bba/admissions/transfer-applicants"],
        ["Chemical Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Civil Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Climate and Meteorology", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Computer Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Computer Science (CoE)", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Earth Systems Science & Eng.", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Electrical Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Engineering Physics", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Environmental Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Industrial and Operations Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Information", "https://www.si.umich.edu/admissions-aid/apply/bachelor-science-information/new-transfer-students-bsi"],
        ["Materials Science and Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Mechanical Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Naval Architecture and Marine Engineering", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"],
        ["Nuclear Eng. & Radiological Sci.", "https://www.engin.umich.edu/admissions/undergraduate-admissions/transfer-admissions/"]
      ] },
      "university-of-washington-2fde0bf4": { date: "2026-12-26", majors: [
        ["Aeronautics & Astronautics", "https://admit.washington.edu/majors/aeronautics-astronautics/"],
        ["Applied Mathematics", "https://admit.washington.edu/majors/applied-mathematics/"],
        ["Biochemistry", "https://admit.washington.edu/majors/biochemistry/"],
        ["Bioengineering", "https://admit.washington.edu/majors/bioengineering/"],
        ["Biology", "https://admit.washington.edu/majors/biology/"],
        ["Business Administration", "https://foster.uw.edu/academics/degree-programs/undergraduate-programs/admissions/standard-admission/"],
        ["Chemical Engineering", "https://admit.washington.edu/majors/chemical-engineering/"],
        ["Chemistry", "https://chem.washington.edu/undergraduate-admissions-chemistry"],
        ["Civil Engineering", "https://admit.washington.edu/majors/civil-engineering/"],
        ["Communication", "https://admit.washington.edu/majors/communication/"],
        ["Computer Engineering", "https://admit.washington.edu/majors/computer-engineering/"],
        ["Computer Science", "https://admit.washington.edu/majors/computer-science/"],
        ["Economics", "https://admit.washington.edu/majors/economics/"],
        ["Electrical & Computer Engineering", "https://admit.washington.edu/majors/electrical-and-computer-engineering/"],
        ["English", "https://admit.washington.edu/majors/english/"],
        ["Environmental Engineering", "https://admit.washington.edu/majors/environmental-engineering/"],
        ["History", "https://admit.washington.edu/majors/history/"],
        ["Human Centered Design & Engineering", "https://admit.washington.edu/majors/hcde/"],
        ["Industrial Engineering", "https://admit.washington.edu/majors/industrial-systems-engineering/"],
        ["Informatics", "https://admit.washington.edu/majors/informatics/"],
        ["Materials Science & Engineering", "https://admit.washington.edu/majors/materials-science-engineering/"],
        ["Mathematics", "https://admit.washington.edu/majors/mathematics/"],
        ["Mechanical Engineering", "https://admit.washington.edu/majors/mechanical-engineering/"],
        ["Philosophy", "https://admit.washington.edu/majors/philosophy/"],
        ["Physics", "https://admit.washington.edu/majors/physics/"],
        ["Political Science", "https://admit.washington.edu/majors/political-science/"],
        ["Psychology", "https://admit.washington.edu/majors/psychology/"],
        ["Sociology", "https://admit.washington.edu/majors/sociology/"]
      ] },
      "university-of-virginia-uva-d1b41986": { date: "2026-12-27", majors: [
        ["Aerospace Engineering (MAE)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Biology", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Chemical Engineering", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Chemistry", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Civil Engineering", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Computer Engineering (ECE)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Computer Science (B.A.)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Computer Science (BSCS)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Data Science", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Economics", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Electrical Engineering (ECE)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["English", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["History", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Materials Science & Engineering", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Mathematics", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Mechanical Engineering (MAE)", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Nursing", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Philosophy", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Physics", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Psychology", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Sociology", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Statistics", "https://admission.virginia.edu/transfer/transfer-course-requirements"],
        ["Systems Engineering", "https://admission.virginia.edu/transfer/transfer-course-requirements"]
      ] },
      "columbia-university-fafc3474": { date: "2026-12-28", majors: [
        ["Applied Mathematics", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Applied Physics", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Biomedical Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Chemical Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Civil Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Computer Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Computer Science", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Earth and Environmental Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Economics", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Electrical Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["English", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Financial Economics", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["History", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Industrial Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Materials Science and Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Mechanical Engineering", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Operations Research", "https://undergrad.admissions.columbia.edu/apply/transfer"],
        ["Philosophy", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Political Science", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Psychology", "https://undergrad.admissions.columbia.edu/faqview?page=2"],
        ["Sociology", "https://undergrad.admissions.columbia.edu/faqview?page=2"]
      ] },
      "uiuc-766d754c": { date: "2026-12-28", majors: [
        ["Accounting", "https://transferhandbook.illinois.edu/bus/accountancy/"],
        ["Aerospace Engineering", "https://transferhandbook.illinois.edu/eng/aerospace-engineering/"],
        ["Biochemistry", "https://transferhandbook.illinois.edu/las/biochemistry/"],
        ["Bioengineering", "https://transferhandbook.illinois.edu/eng/bioengineering/"],
        ["Chemical Engineering", "https://transferhandbook.illinois.edu/las/chemical-engineering/"],
        ["Chemistry", "https://transferhandbook.illinois.edu/las/chemistry/"],
        ["Civil Engineering", "https://transferhandbook.illinois.edu/eng/civil-engineering/"],
        ["Communications", "https://transferhandbook.illinois.edu/las/open-majors/"],
        ["Computer Engineering", "https://transferhandbook.illinois.edu/eng/computer-engineering/"],
        ["Computer Science", "https://transferhandbook.illinois.edu/eng/computer-science/"],
        ["Economics", "https://transferhandbook.illinois.edu/las/economics/"],
        ["Electrical Engineering", "https://transferhandbook.illinois.edu/eng/electrical-engineering/"],
        ["Finance", "https://transferhandbook.illinois.edu/bus/finance/"],
        ["Industrial Engineering", "https://transferhandbook.illinois.edu/eng/industrial-engineering/"],
        ["Management", "https://transferhandbook.illinois.edu/bus/management/"],
        ["Marketing", "https://transferhandbook.illinois.edu/bus/marketing/"],
        ["Mathematics", "https://transferhandbook.illinois.edu/las/mathematics-actuarial-science/"],
        ["Mechanical Engineering", "https://transferhandbook.illinois.edu/eng/mechanical-engineering/"],
        ["Physics", "https://transferhandbook.illinois.edu/eng/physics/"],
        ["Political Science", "https://transferhandbook.illinois.edu/las/open-majors/"],
        ["Psychology", "https://transferhandbook.illinois.edu/las/psychology/"],
        ["Public Health", "https://transferhandbook.illinois.edu/ahs/community-health/"],
        ["Statistics", "https://transferhandbook.illinois.edu/las/statistics/"]
      ] },
      "university-of-texas-at-austin-ed8d09cf": { date: "2026-12-29", majors: [
        ["Aerospace Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Architectural Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Biomedical Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Business Administration", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Chemical Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Chemistry", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Civil Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Computational Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Computer Science", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Economics", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Electrical & Computer Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Environmental Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Geosystems Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Mechanical Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Petroleum Engineering", "https://admissions.utexas.edu/explore/colleges-degrees"],
        ["Physics", "https://admissions.utexas.edu/explore/colleges-degrees"]
      ] },
      "purdue-39671bc6": { date: "2026-12-29", majors: [
        ["Accounting", "https://admission.purdue.edu/majors/accounting/"],
        ["Aeronautical & Astronautical Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Agricultural Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Biochemistry", "https://admissions.purdue.edu/majors/biochemistry-chemistry/"],
        ["Biological Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Biomedical Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Chemical Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Civil Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Communications", "https://admissions.purdue.edu/majors/communication"],
        ["Computer Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Computer Science (closed to transfer)", "https://www.cs.purdue.edu/future-students/faq.html"],
        ["Construction Engineering & Management (CEM)", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Data Science (closed to transfer)", "https://www.cs.purdue.edu/future-students/faq.html"],
        ["Economics", "https://admissions.purdue.edu/majors/economics-school-of-business/"],
        ["Electrical Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Environmental & Ecological Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Environmental & Natural Resources Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Finance", "https://admissions.purdue.edu/majors/finance"],
        ["History", "https://admissions.purdue.edu/majors/history"],
        ["Industrial Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Interdisciplinary Engineering (IDES)", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Management", "https://admissions.purdue.edu/majors/general-management"],
        ["Marketing", "https://admissions.purdue.edu/majors/marketing/"],
        ["Mathematics", "https://admissions.purdue.edu/majors/mathematics"],
        ["Mechanical Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Multidisciplinary Engineering (MDE)", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Nuclear Engineering", "https://admissions.purdue.edu/become-student/transfer/engineering-transfer-criteria/"],
        ["Nursing (closed to transfer)", "https://admission.purdue.edu/majors/nursing/"],
        ["Philosophy", "https://admissions.purdue.edu/majors/philosophy"],
        ["Political Science", "https://admissions.purdue.edu/majors/political-science"],
        ["Psychology", "https://admissions.purdue.edu/majors/psychological-sciences/"],
        ["Public Health", "https://admissions.purdue.edu/majors/public-health/"],
        ["Sociology", "https://admission.purdue.edu/majors/sociology/"],
        ["Statistics", "https://admissions.purdue.edu/majors/statistics-with-mathematics-option/"]
      ] },
      "cornell-university-30aa90f4": { date: "2026-12-30", majors: [
        ["Biological Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Biological Sciences (CALS route)", "https://cals.cornell.edu/education/degrees-programs/biological-sciences-major"],
        ["Biomedical Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Chemical Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Civil Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Communication (CALS)", "https://cals.cornell.edu/education/degrees-programs/communication-major-minor"],
        ["Computer Science (Engineering B.S. route)", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Earth and Climate Sciences", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Electrical & Computer Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Engineering Physics", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Environmental Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Materials Science & Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Mathematics (junior-entry prerequisites)", "https://math.cornell.edu/applying-math-major-transfer-student"],
        ["Mechanical Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"],
        ["Operations Research & Engineering", "https://www.duffield.cornell.edu/admissions/transfer-applicants/requirements"]
      ] },
      "new-york-university-4665a194": { date: "2026-12-30", majors: [
        ["Accounting (Stern BS in Business concentration)", "https://bulletins.nyu.edu/undergraduate/business/admissions"],
        ["Finance (Stern BS in Business concentration)", "https://bulletins.nyu.edu/undergraduate/business/admissions"],
        ["Management and Organizations (Stern BS in Business concentration)", "https://bulletins.nyu.edu/undergraduate/business/admissions"],
        ["Marketing (Stern BS in Business concentration)", "https://bulletins.nyu.edu/undergraduate/business/admissions"],
        ["Nursing (Meyers)", "https://nursing.nyu.edu/academics/undergraduate/transfer?tgid=nyunursing-tabs-49486&tid=nyunursing-tabs-49486-1-eligibility"],
        ["Statistics (Stern BS in Business concentration)", "https://bulletins.nyu.edu/undergraduate/business/admissions"]
      ] },
      "unc-chapel-hill-d480815f": { date: "2026-12-31", majors: [
        ["Applied Sciences B.S. — Environmental Engineering track", "https://aps.unc.edu/undergraduate-major/admission/"],
        ["Applied Sciences B.S. — Materials Engineering track", "https://aps.unc.edu/undergraduate-major/admission/"],
        ["Biomedical Engineering (UNC–NC State joint program)", "https://bme.unc.edu/undergraduate/undergraduate-admissions/"],
        ["Business Administration (Kenan-Flagler)", "https://www.kenan-flagler.unc.edu/programs/undergraduate-business/admissions/transfer-students/"],
        ["Computer Science", "https://cs.unc.edu/undergraduate/undergraduate-program-faq/"],
        ["Data Science (B.S.)", "https://sdis.unc.edu/academics/undergraduate/undergraduate-admissions/"],
        ["Nursing (B.S.N.)", "https://nursing.unc.edu/wp-content/uploads/2025/02/Proposed-Course-Evaluation-Worksheet-Fillable.pdf"]
      ] },
      "uw-madison-951baa16": { date: "2026-12-31", majors: [
        ["Biochemistry", "https://guide.wisc.edu/undergraduate/agricultural-life-sciences/biochemistry/biochemistry-bs/biochemistry-bs.pdf"],
        ["Biology", "http://guide.wisc.edu/undergraduate/agricultural-life-sciences/bacteriology/biology-bs/"],
        ["Business: Accounting (BBA)", "https://business.wisc.edu/undergraduate/admissions/transfer-students"],
        ["Business: Finance, Investment, and Banking (BBA)", "https://business.wisc.edu/undergraduate/admissions/transfer-students"],
        ["Business: Management (BBA)", "https://business.wisc.edu/undergraduate/admissions/transfer-students"],
        ["Business: Marketing (BBA)", "https://business.wisc.edu/undergraduate/admissions/transfer-students"],
        ["Chemistry", "https://chem.wisc.edu/declaring-the-major/"],
        ["Computer Science", "https://guide.wisc.edu/undergraduate/letters-science/computer-sciences/computer-sciences-bs/"],
        ["Data Science", "https://guide.wisc.edu/undergraduate/letters-science/statistics/data-science-bs/data-science-bs.pdf"],
        ["Economics", "https://econ.wisc.edu/undergraduate/transfer-students/"],
        ["English", "https://english.wisc.edu/undergraduate/major/declaring/"],
        ["History", "https://guide.wisc.edu/undergraduate/letters-science/history/history-bs/"],
        ["Mathematics", "https://www.math.wisc.edu/undergraduate/programs/undergraduate-declare"],
        ["Nursing (Traditional BSN, via Pre-Nursing)", "http://guide.wisc.edu/undergraduate/nursing/nursing/nursing-bsn/nursing-bsn.pdf"],
        ["Philosophy", "https://guide.wisc.edu/undergraduate/letters-science/philosophy/philosophy-bs/philosophy-bs.pdf"],
        ["Physics", "https://guide.wisc.edu/undergraduate/letters-science/physics/physics-bs/physics-bs.pdf"],
        ["Political Science", "https://polisci.wisc.edu/declare-major/"],
        ["Psychology", "https://psych.wisc.edu/undergraduate-program/major"],
        ["Sociology", "https://guide.wisc.edu/undergraduate/letters-science/sociology/sociology-bs/sociology-bs.pdf"],
        ["Statistics", "https://stat.wisc.edu/declaring-the-major/"]
      ] },
      "ohio-state-university-58aaadd5": { date: "2027-01-01", majors: [
        ["Aerospace Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Aviation (B.S.)", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Biochemistry", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Biology", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Biomedical Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Business Administration (Fisher B.S.B.A.)", "https://fisher.osu.edu/undergraduate/admissions/future-students"],
        ["Chemical Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Chemistry", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Civil Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Communication", "https://comm.osu.edu/undergraduate/pre-major/declaring"],
        ["Computer and Information Science (Arts and Sciences)", "https://cse.osu.edu/undergraduate/admission-major"],
        ["Computer Science and Engineering (College of Engineering)", "https://cse.osu.edu/undergraduate/admission-major"],
        ["Economics", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Electrical and Computer Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Engineering Physics", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["English", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Environmental Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Food, Ag & Biological Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["History", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Industrial and Systems Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Materials Science & Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Mathematics", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Mechanical Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"],
        ["Nursing (B.S.N.)", "https://nursing.osu.edu/academics/undergraduate/bachelor-science-nursing/bsn-admissions/traditional-bsn-pathway-admissions"],
        ["Philosophy", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Physics", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Political Science", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Psychology", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Public Health (B.S.P.H.)", "https://cph.osu.edu/students/undergraduate/student-handbook/admissions"],
        ["Sociology", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Statistics", "https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria"],
        ["Welding Engineering", "https://engineering.osu.edu/undergraduate/future-students/admissions/transfer-students"]
      ] },
      "texas-a-m-6e734225": { date: "2027-01-01", majors: [
        ["Biology", "https://www.bio.tamu.edu/undergraduate-advising/"],
        ["Biomedical Engineering", "https://engineering.tamu.edu/biomedical/admissions-and-aid/transferring.html"],
        ["Chemical Engineering", "https://engineering.tamu.edu/chemical/admissions-and-aid/undergraduate-admissions/transferring.html"],
        ["Chemistry", "https://artsci.tamu.edu/chemistry/academics/undergraduate/academic-requirements.html"],
        ["Civil Engineering", "https://engineering.tamu.edu/civil/admissions-and-aid/transferring.html"],
        ["Mathematics", "https://artsci.tamu.edu/mathematics/academics/undergraduate/2026-2027-mathematics-bs-and-ba-tcs-updated.pdf"],
        ["Mechanical Engineering", "https://engineering.tamu.edu/mechanical/admissions-and-aid/admission-guidelines.html"],
        ["Nursing", "https://catalog.tamu.edu/undergraduate/nursing/bsn/"],
        ["Petroleum Engineering", "https://engineering.tamu.edu/petroleum/academics/degrees/undergraduate/undergraduate-transfer-students.html"],
        ["Psychology", "https://artsci.tamu.edu/psychological-brain-sciences/_files/_documents/transfer/2026-2027-ba-psyc-transfer.pdf"],
        ["Public Health", "https://admissions.tamu.edu/resources/future-students/transfer-students.html"]
      ] },
      "virginia-tech-d6de387d": { date: "2027-01-02", majors: [
        ["Aerospace Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Aerospace.pdf"],
        ["Biological Systems Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biological%20Systems.pdf"],
        ["Biomedical Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Biomedical.pdf"],
        ["Building Construction", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Building%20Construction.pdf"],
        ["Chemical Engineering", "https://vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Chemical%20Engineering.pdf"],
        ["Chemistry", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Chemistry.pdf"],
        ["Civil Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Civil%20Engineering.pdf"],
        ["Computer Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Engineering.pdf"],
        ["Computer Science", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Computer%20Science.pdf"],
        ["Economics", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Economics.pdf"],
        ["Electrical Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Electrical%20Engineering.pdf"],
        ["Industrial & Systems Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Industrial%20and%20Systems.pdf"],
        ["Materials Science & Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Materials%20Science%20and%20Engineering.pdf"],
        ["Mechanical Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mechanical%20Engineering.pdf"],
        ["Mining Engineering", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-engineering/COE%20-%20Mining%20Engineering.pdf"],
        ["Physics", "https://www.vt.edu/content/dam/vt_edu/admissions/pr/2026-2027/college-of-science/COS%20-%20Physics.pdf"]
      ] },
      "penn-state-f1c5c43f": { date: "2027-01-02", majors: [
        ["Aerospace Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Agricultural, Food, and Biosystems Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Architectural Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Artificial Intelligence Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Biomedical Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Chemical Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Civil Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Computer Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Computer Science (University Park)", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Data Sciences (Computational option)", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Electrical Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Engineering Science", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Industrial Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Mechanical Engineering (University Park)", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"],
        ["Nuclear Engineering", "https://advising.engr.psu.edu/advising/entrance-to-major/transfer-summer-2020-or-later.aspx"]
      ] }
    };
    const island = VERIFIED_ISLAND[schoolId] || null;
    const isUC = ['ucla', 'uc-berkeley-362f972e', 'uc-san-diego-bc540bcb', 'uc-irvine-a176fec7'].includes(schoolId);

    // Read transfer-stats.js to get university details
    const statsFilePath = path.join(__dirname, 'transfer-stats.js');
    let schoolData = null;
    let schoolNameFormatted = "University";

    if (fs.existsSync(statsFilePath)) {
      try {
        const statsFileContent = fs.readFileSync(statsFilePath, 'utf8');
        const statsSandbox = { window: {} };
        vm.createContext(statsSandbox);
        vm.runInContext(statsFileContent, statsSandbox);
        const transferStats = statsSandbox.window.transferStats || {};
        schoolData = transferStats[schoolId];
      } catch (e) {
        console.error("Failed to parse school data on server:", e);
      }
    }

    if (schoolData) {
      const idParts = schoolId.split('-');
      const nameParts = /^[0-9a-f]{8}$/.test(idParts[idParts.length - 1]) ? idParts.slice(0, -1) : idParts;
      schoolNameFormatted = nameParts
        .map(word => {
          const lower = word.toLowerCase();
          if (lower === 'of' || lower === 'at' || lower === 'the') return lower;
          if (['uc','ucla','uiuc','nyu','usc','mit','uva','unc'].includes(lower)) return lower.toUpperCase();
          return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(' ');
      if (schoolId.startsWith('uiuc-')) {
        schoolNameFormatted = 'UIUC (University of Illinois Urbana-Champaign)';
      } else if (schoolId.startsWith('texas-a-m-')) {
        schoolNameFormatted = 'Texas A&M University';
      }

      const schoolLang = (rawUrl.match(/[?&]lang=(en|zh|ko)/) || [])[1] || 'ko';
      const SL = {
        ko: { back:'← 메인 페이지로 돌아가기', title:'편입 입학 요건 및 합격 통계', rank:'US News 대학 순위', gpa:'합격 GPA (공식 공개값)', applicants:'연간 편입 지원자 수', accepted:'편입 합격자 수', unit:'명', detail:'편입 통계', overall:'전체 편입 합격률', fall:'가을학기 마감일', spring:'봄학기 마감일', ap:'AP Credit 정책', note:'편입 지원 권장사항 및 주의사항', ctaTitle:'빠진 필수 과목이 몇 개인지 확인해 보세요', ctaBody:'목표 학교·전공 요건과 내가 들은 과목을 대조해 빠진 필수 과목을 무료로 확인합니다. 검증 완료로 표시한 요건은 공식 출처와 검증 날짜를 함께 보여드립니다.', ctaBtn:'무료 진단 시작하기', desc:'편입 요건, 합격자 GPA, 마감 정보를 공식 출처 기준으로 확인하세요.', verifiedMajors:'공식 출처와 대조한 전공', majorCol:'전공', dateCol:'검증일', diagCol:'진단', sourceCol:'공식 출처', diagLink:'빠진 과목 확인', officialLink:'공식 페이지', englishTitle:'영어 요건', deadlineTitle:'지원 마감', policyTitle:'지역·거주 정책', faqTitle:'자주 묻는 질문', sourcesTitle:'출처', sourceLabel:'출처', notPublished:'공식 미공개', fallOnly:'봄학기 편입 없음 (가을학기만 모집)', unverifiedTitle:'아직 공식 출처 대조 전입니다', unverifiedBody:'이 학교의 전공 요건은 아직 공식 출처와 대조를 마치지 않아 공식 확인 필요로 표시합니다. 확인하지 않은 요건은 보여드리지 않습니다.', alertBtn:'출시 알림 신청하기', moreVerified:'검증 완료 전공이 있는 학교', transferReq:'편입 요건', checkOfficial:'요건은 학년도마다 바뀔 수 있습니다. 지원 전 공식 페이지에서 최종 요건을 확인하세요.' },
        en: { back:'← Back to main page', title:'Transfer Admission Requirements & Statistics', rank:'US News Ranking', gpa:'Admitted GPA (officially published)', applicants:'Annual Transfer Applicants', accepted:'Transfer Admits', unit:'', detail:'Transfer Statistics', overall:'Overall Transfer Admit Rate', fall:'Fall Deadline', spring:'Spring Deadline', ap:'AP Credit Policy', note:'Advising Note', ctaTitle:'How many required courses am I missing?', ctaBody:'Compare your completed courses with the target school and major requirements to see which required courses are still missing, free of charge. Requirements marked verified are shown with their official source and verification date.', ctaBtn:'Start free diagnosis', desc:'Transfer requirements, admitted GPA and deadlines checked against official sources.', verifiedMajors:'Majors checked against official sources', majorCol:'Major', dateCol:'Verified', diagCol:'Diagnosis', sourceCol:'Official source', diagLink:'Check missing courses', officialLink:'Official page', englishTitle:'English Requirements', deadlineTitle:'Application Deadlines', policyTitle:'Regional & Residency Policy', faqTitle:'Frequently Asked Questions', sourcesTitle:'Sources', sourceLabel:'Source', notPublished:'Not officially published', fallOnly:'No spring transfer admission (fall only)', unverifiedTitle:'Not yet checked against official sources', unverifiedBody:'Major requirements for this school have not yet been checked against official sources, so they are marked as needing an official check. We do not show unchecked requirements.', alertBtn:'Get launch updates', moreVerified:'Schools with verified majors', transferReq:'transfer requirements', checkOfficial:'Requirements can change each academic year. Confirm the final requirements on the official page before applying.' },
        zh: { back:'← 返回主页', title:'转学录取要求与统计', rank:'US News 排名', gpa:'录取 GPA（官方公布值）', applicants:'每年转学申请人数', accepted:'转学录取人数', unit:'人', detail:'转学统计', overall:'总体转学录取率', fall:'秋季截止日期', spring:'春季截止日期', ap:'AP 学分政策', note:'转学建议与注意事项', ctaTitle:'我还缺几门必修课？', ctaBody:'将你已修的课程与目标学校·专业的要求对照，免费查看还缺哪些必修课。标为已核实的要求会附官方来源与核实日期。', ctaBtn:'开始免费诊断', desc:'按官方来源核对转学要求、录取 GPA 与截止日期。', verifiedMajors:'已与官方来源核对的专业', majorCol:'专业', dateCol:'核实日期', diagCol:'诊断', sourceCol:'官方来源', diagLink:'查看缺少的课程', officialLink:'官方页面', englishTitle:'英语要求', deadlineTitle:'申请截止日期', policyTitle:'地区与居住政策', faqTitle:'常见问题', sourcesTitle:'来源', sourceLabel:'来源', notPublished:'官方未公布', fallOnly:'不招春季转学生（仅秋季）', unverifiedTitle:'尚未与官方来源核对', unverifiedBody:'该校的专业要求尚未与官方来源核对完成，因此标为需官方确认。我们不展示未经核对的要求。', alertBtn:'申请上线通知', moreVerified:'有已核实专业的学校', transferReq:'转学要求', checkOfficial:'要求可能随学年变化。申请前请在官方页面确认最终要求。' }
      }[schoolLang];

      const diagHref = (majorName) => '/?' + (schoolLang === 'ko' ? '' : 'lang=' + schoolLang + '&') +
        'school=' + encodeURIComponent(schoolId) +
        (majorName ? '&major=' + slugify(majorName) : '') + '&utm_medium=seo';
      const langSuffix = schoolLang === 'ko' ? '' : '?lang=' + schoolLang;

      // Statistics render only when a source is recorded; residency-split
      // admit rates are never rendered.
      const hasSource = !!(schoolData.source && String(schoolData.source).trim());
      const gpaText = (() => {
        const raw = String(schoolData.avgGpa || '').trim();
        if (!raw || /미공개|undisclosed|not published/i.test(raw)) return null;
        if (schoolLang === 'ko') return raw;
        const m = raw.match(/^[0-9][0-9.\-]*/);
        return m ? m[0] : SL.notPublished;
      })();
      const localizeDates = (v) => {
        if (!v || schoolLang === 'en') return v;
        const months = { January:['1월','1月'], February:['2월','2月'], March:['3월','3月'], April:['4월','4月'], May:['5월','5月'], June:['6월','6月'], July:['7월','7月'], August:['8월','8月'], September:['9월','9月'], October:['10월','10月'], November:['11월','11月'], December:['12월','12月'] };
        let out = String(v);
        for (const [en, pair] of Object.entries(months)) out = out.replace(new RegExp(en + '\\s+(\\d{1,2})', 'g'), (schoolLang === 'ko' ? pair[0] : pair[1]) + ' $1' + (schoolLang === 'ko' ? '일' : '日'));
        out = out.replace(/Fall\s+(\d{4})/g, schoolLang === 'ko' ? '$1년 가을' : '$1年秋季');
        out = out.replace(/Spring\s+(\d{4})/g, schoolLang === 'ko' ? '$1년 봄' : '$1年春季');
        return out;
      };
      const isUW = schoolId === 'university-of-washington-2fde0bf4';
      const deadlineFall = isUW && hasSource
        ? { ko:'2월 15일', en:'February 15', zh:'2月15日' }[schoolLang]
        : hasSource && schoolData.deadlineFall && !String(schoolData.deadlineFall).startsWith('N/A') ? localizeDates(String(schoolData.deadlineFall)) : null;
      const deadlineSpringRaw = hasSource ? String(schoolData.deadlineSpring || '') : '';
      const deadlineSpring = isUW && hasSource
        ? { ko:'12월 15일 (봄학기, 공학·CS 특정 학과만) · 겨울학기 9월 1일 (미국 지원자만) · 여름학기 2월 15일', en:'December 15 (Spring, specific engineering/CS departments only); Winter September 1 (U.S. applicants only); Summer February 15', zh:'12月15日（春季，仅限部分工程·CS 学系）；冬季 9月1日（仅限美国申请者）；夏季 2月15日' }[schoolLang]
        : deadlineSpringRaw && !deadlineSpringRaw.startsWith('N/A') ? localizeDates(deadlineSpringRaw) : null;
      const fallOnly = /fall only/i.test(deadlineSpringRaw);

      // Island-only editorial sections. Every fact below comes from
      // transfer-stats.js (source recorded there), the verified-major
      // sources above, or the regional policy facts confirmed for P2.
      // Nothing is rendered for a school or field without such a basis.
      const UC_POLICY = {
        ko: ['캘리포니아 커뮤니티 칼리지(CCC) 출신 지원자를 최우선으로 선발하며, 편입 시점 기준 주니어 수준(60 semester / 90 quarter UC 인정 학점)이 필요합니다.',
             'UC 시스템 최소 GPA는 캘리포니아 거주자 2.4, 비거주자 2.8입니다. 이는 지원 자격 하한이며, 인기 전공 합격자 GPA는 이보다 훨씬 높습니다.',
             'CCC에서 들은 과목이 UC 과목으로 어떻게 인정되는지는 ASSIST.org의 연계표로 확인합니다.'],
        en: ['California Community College (CCC) applicants receive the highest priority, and junior standing (60 semester / 90 quarter UC-transferable units) is required by the time of transfer.',
             'The UC system minimum GPA is 2.4 for California residents and 2.8 for nonresidents. This is an eligibility floor; admitted GPAs in popular majors are far higher.',
             'How CCC courses articulate to UC courses is checked on ASSIST.org.'],
        zh: ['加州社区学院（CCC）申请者享有最高优先级，转学时需达到大三水平（60 学期学分 / 90 学季 UC 可转学分）。',
             'UC 系统最低 GPA 为加州居民 2.4、非居民 2.8。这只是申请资格下限，热门专业录取 GPA 远高于此。',
             'CCC 课程如何对应 UC 课程，可在 ASSIST.org 的衔接表中确认。']
      };
      const TAG_NOTE = {
        'ucla': { ko:'UCLA는 TAG(Transfer Admission Guarantee)에 참여하지 않습니다.', en:'UCLA does not participate in TAG (Transfer Admission Guarantee).', zh:'UCLA 不参加 TAG（转学录取保证）项目。' },
        'uc-berkeley-362f972e': { ko:'UC Berkeley는 TAG(Transfer Admission Guarantee)에 참여하지 않습니다. 공학 계열은 최소 GPA 3.5 기준이 적용됩니다.', en:'UC Berkeley does not participate in TAG (Transfer Admission Guarantee). Engineering applies a minimum GPA of 3.5.', zh:'UC Berkeley 不参加 TAG（转学录取保证）项目。工程类专业最低 GPA 为 3.5。' },
        'uc-san-diego-bc540bcb': { ko:'UC San Diego는 TAG(Transfer Admission Guarantee)에 참여하지 않습니다. Selective major와 listed major는 봄학기까지 최소 전공 준비 과목을 마쳐야 합니다.', en:'UC San Diego does not participate in TAG (Transfer Admission Guarantee). Selective and listed majors require minimum major preparation by spring.', zh:'UC San Diego 不参加 TAG（转学录取保证）项目。Selective major 与 listed major 需在春季前完成最低专业准备课程。' },
        'uc-irvine-a176fec7': { ko:'UC Irvine은 CCC 학생 대상 TAG에 참여합니다. 다만 2027년 가을 기준 Business Administration, Nursing Science, Donald Bren ICS 전공 등은 TAG 대상에서 제외됩니다.', en:'UC Irvine participates in TAG for CCC students. For fall 2027, however, Business Administration, Nursing Science and all Donald Bren ICS majors, among others, are excluded from TAG.', zh:'UC Irvine 参加面向 CCC 学生的 TAG。但 2027 年秋季 Business Administration、Nursing Science 及 Donald Bren ICS 全部专业等不在 TAG 范围内。' }
      };
      const GT_POLICY = {
        ko: ['최소 30 semester / 45 quarter 학점을 이수해야 하며, 필수 과목은 과목 이수 마감일까지 C 이상으로 마쳐야 합니다.',
             '최소 편입 GPA는 공학·컴퓨팅 계열 3.3, 그 외 계열 3.0입니다.',
             '조지아 거주 여부는 등록금 구분과 거주자 대상 별도 경로에 영향을 줍니다. 거주 구분 합격률은 공식 공개되지 않아 이 페이지에 표시하지 않습니다.'],
        en: ['A minimum of 30 semester / 45 quarter hours is required, and required courses must be completed with a C or better by the course-requirement deadline.',
             'The minimum transfer GPA is 3.3 for engineering and computing, and 3.0 for other colleges.',
             'Georgia residency affects tuition classification and separate resident pathways. Residency-split admit rates are not officially published, so they are not shown here.'],
        zh: ['需修满至少 30 学期学分 / 45 学季学分，必修课须在课程截止日期前以 C 以上成绩完成。',
             '最低转学 GPA：工程与计算机类 3.3，其他学院 3.0。',
             '是否为佐治亚州居民会影响学费类别及居民专属路径。按居住区分的录取率官方未公布，因此本页不予展示。']
      };

      const MICH_POLICY = {
        ko: ['공학대학(CoE) 편입은 미적분 I·II, 미적분 기반 물리 I(실험 포함), 일반화학(실험 포함), 컴퓨팅, 영어 작문 선수과목을 각 C 이상으로 마쳐야 하며, 경쟁 지원자 GPA 기준은 3.0 이상으로 안내됩니다.',
             'Ross 경영대(BBA)는 미적분 중 1과목, 미시경제학, First-Year Writing이 필요하고 최대 45학점까지 인정됩니다. School of Information(BSI)은 First-Year Writing과 편입 가능 24학점 이상이 필요합니다.',
             'LSA 전공은 공식 편입 선수과목 목록이 없어 이 페이지에서 검증 전공으로 표시하지 않습니다. 거주 구분 합격률은 공식 공개되지 않아 표시하지 않습니다.'],
        en: ['College of Engineering transfer requires Calculus I and II, calculus-based Physics I with lab, General Chemistry with labs, Computing, and English Composition, each with a C or better; competitive applicants have a GPA of 3.0 or higher.',
             'Ross BBA requires one calculus course, Microeconomics, and First-Year Writing, with a maximum of 45 transfer credits. The School of Information BSI requires First-Year Writing and at least 24 transferable credits.',
             'LSA majors have no official transfer prerequisite list, so they are not marked verified here. Residency-split admit rates are not officially published and are not shown.'],
        zh: ['工程学院（CoE）转学需完成微积分 I·II、微积分基础物理 I（含实验）、普通化学（含实验）、计算机与英语写作先修课，每门 C 以上；竞争申请者 GPA 参考线为 3.0 以上。',
             'Ross 商学院（BBA）需要一门微积分、微观经济学与 First-Year Writing，最多认可 45 学分。信息学院（BSI）需要 First-Year Writing 与至少 24 个可转学分。',
             'LSA 专业没有官方转学先修课清单，因此本页不标为已核实。按居住区分的录取率官方未公布，不予展示。']
      };
      const UW_POLICY = {
        ko: ['UW 편입은 전공별 선발 방식이 다릅니다. 정원 제한(capacity-constrained) 전공 중 direct option 전공은 UW 지원과 별도로 학과 지원을 해야 하고, 일부 정원 제한 전공은 입학 후 지원합니다. 최소 요건(minimum-requirements) 전공은 정해진 학점·GPA 기준을 채우면 선언할 수 있습니다. 편입 심사 최소 GPA는 2.50입니다.',
             '공학 정원 제한 전공은 선수과목을 과목별 2.0 이상, 선수과목 누적 GPA 2.5 이상으로 마쳐야 하며, 실제 합격 GPA는 이보다 높다고 대학이 안내합니다.',
             '거주 구분 합격률은 이 페이지에 표시하지 않습니다. Statistics 전공은 공식 페이지 간 요건 표기가 달라 검증 전공으로 표시하지 않습니다.'],
        en: ['UW transfer admission differs by major. Many capacity-constrained majors (direct option) require a separate department application in addition to the UW application, while some capacity-constrained majors are applied to after enrollment. Minimum-requirements majors can be declared once the stated credit and GPA standards are met. The minimum transfer GPA for comprehensive review is 2.50.',
             'Capacity-constrained engineering majors require each prerequisite at 2.0 or higher with a prerequisite cumulative GPA of 2.5 or higher, and the university notes that admitted GPAs are higher than this floor.',
             'Residency-split admit rates are not shown on this page. Statistics is not marked verified because official pages state its requirements differently.'],
        zh: ['UW 转学录取方式因专业而异。许多容量受限（capacity-constrained）专业（direct option）除 UW 申请外还需单独向学系申请，部分容量受限专业则在入学后申请。最低要求（minimum-requirements）专业达到规定的学分与 GPA 标准即可申报。转学综合审查最低 GPA 为 2.50。',
             '容量受限的工程专业要求每门先修课 2.0 以上、先修课累计 GPA 2.5 以上，大学同时说明实际录取 GPA 高于这一底线。',
             '本页不展示按居住区分的录取率。Statistics 专业因官方页面之间的要求表述不一致，未标为已核实。']
      };
      const UVA_POLICY = {
        ko: ['UVA 편입은 전공이 아니라 단과대(school of enrollment) 단위로 선발합니다. 인문과학대학(CAS)과 공학·응용과학대학(SEAS)은 전공으로 직접 선발하지 않으며, 입학 후 전공을 선언합니다.',
             'CAS는 영작문 전체 시퀀스, 외국어 중간 수준(202), QCD 2과목과 7개 영역 각 1과목 이수를 기대합니다(3학년 편입은 대부분 또는 전부, 2학년 편입은 최소 절반, 입학 학년에 따라 영역 추가 2-3과목). SEAS는 미적분 II·다변수 미적분, 미적분 기반 물리 2과목, 화학 1과목, 프로그래밍 입문, 영작문 전체 시퀀스가 기준입니다.',
             '버지니아 커뮤니티 칼리지(VCCS) 졸업생은 Guaranteed Admission Agreement 요건을 채우면 입학이 보장되는 경로가 있습니다. 거주 구분 합격률은 공식 공개되지 않아 이 페이지에 표시하지 않습니다. Biomedical Engineering은 학과 별도 선수요건이 공식 편입 페이지에 공개되지 않아 검증 전공으로 표시하지 않습니다.'],
        en: ['UVA admits transfer students to a school of enrollment, not to a major. The College of Arts and Sciences and the School of Engineering and Applied Science do not admit directly to a major; students declare a major after enrolling.',
             'The College expects the full writing sequence, world language through the intermediate (202) level, two QCD courses, and one course in each of seven Disciplines (most or all for third-year entry, at least half for second-year entry, plus two or three additional Disciplines courses depending on entry year). Engineering expects Calculus II, multivariable calculus, two calculus-based physics courses, one chemistry course, introductory programming, and the full writing sequence.',
             'Virginia Community College System graduates have a Guaranteed Admission Agreement pathway when its requirements are met. Residency-split admit rates are not officially published and are not shown here. Biomedical Engineering is not marked verified because its department-specific prerequisites are not published on the official transfer page.'],
        zh: ['UVA 转学按学院（school of enrollment）录取，而不是按专业。文理学院（CAS）与工程与应用科学学院（SEAS）不直接按专业录取，入学后再申报专业。',
             'CAS 期望完成完整的写作序列、外语中级（202）水平、两门 QCD 课程以及七个领域各一门（三年级入学需完成大部分或全部，二年级入学至少一半，并视入学年级另加两到三门领域课程）。SEAS 的标准为微积分 II、多变量微积分、两门微积分基础物理、一门化学、编程入门与完整的写作序列。',
             '弗吉尼亚社区学院系统（VCCS）毕业生满足 Guaranteed Admission Agreement 要求时有保证录取路径。按居住区分的录取率官方未公布，本页不予展示。Biomedical Engineering 因学系单独先修要求未在官方转学页面公布，未标为已核实。']
      };

      const COLUMBIA_POLICY = {
        ko: ['Columbia 편입은 전공이 아니라 단과대(Columbia College 또는 Columbia Engineering/SEAS) 단위로 선발하며, 가을 학기만 모집합니다. 대학은 필수 편입 과목이 없다고 공식 안내합니다.',
             'Columbia Engineering 지원자는 미적분 2학기, 물리 2학기, 화학 1학기를 마친 것이 합격자 대부분이 거친 패턴으로 안내되며 이는 필수가 아닌 권장입니다. Columbia College는 자교 과목과 내용이 비슷한 과목 수강만 권장합니다. 교수 추천서 2부가 필요하고 최소 24학점이 필요합니다.'],
        en: ['Columbia admits transfer students to a school (Columbia College or Columbia Engineering), not to a major, for fall entry only. Columbia states there are no courses strictly required for transfer admission.',
             'For Columbia Engineering, two semesters of calculus, two semesters of physics, and one semester of chemistry are the pattern of most successful applicants, presented as a recommendation, not a requirement. Columbia College recommends only courses similar in content to its own. Two faculty recommendations and a minimum of 24 credits are required.'],
        zh: ['Columbia 转学按学院（Columbia College 或 Columbia Engineering/SEAS）录取，而不是按专业，且仅秋季入学。大学官方说明没有严格必需的转学课程。',
             'Columbia Engineering 申请者修完两学期微积分、两学期物理与一学期化学是多数录取者的模式，属于建议而非必需。Columbia College 仅建议修读与本校课程内容相近的课程。需两封教授推荐信，最少 24 学分。']
      };
      const UIUC_POLICY = {
        ko: ['UIUC는 전공별 Transfer Handbook에 필수 과목과 권장 과목, 최소 GPA를 분리해 공개합니다. Grainger 공학대학과 Gies 경영대는 편입 시점에 해당 단과대로 직접 합격해야 하며, 다른 단과대로 입학한 뒤 이동할 수 없습니다.',
             'Grainger 핸드북 최소 GPA는 3.0(필수·기술 과목 각 B 이상)이고 입학처 가이드라인은 3.5 이상을 권장합니다. Gies는 가을 입학만 가능하고 최소 GPA 3.5입니다. 학점이 50학점 이상이면 일부 전공은 필수 과목이 추가됩니다. 거주 구분 합격률은 이 페이지에 표시하지 않습니다.'],
        en: ['UIUC publishes required courses, recommended courses, and minimum GPA by major in its Transfer Handbook. Grainger Engineering and Gies Business require direct admission to that college at transfer; students entering another UIUC college cannot later move into them.',
             'The Grainger handbook minimum is a 3.0 GPA with B or better in each required/technical course, while Admissions guidelines recommend 3.5 or higher. Gies admits for fall only with a 3.5 minimum GPA. Some majors add required courses for applicants with 50 or more credit hours. Residency-split admit rates are not shown on this page.'],
        zh: ['UIUC 在 Transfer Handbook 中按专业分别公布必修课、推荐课与最低 GPA。Grainger 工程学院与 Gies 商学院要求转学时直接被该学院录取，进入其他学院后不能再转入。',
             'Grainger 手册最低 GPA 为 3.0（每门必修·技术课 B 以上），招生办指南建议 3.5 以上。Gies 仅秋季入学，最低 GPA 3.5。学分达到 50 以上时部分专业会增加必修课。本页不展示按居住区分的录取率。']
      };

      const UT_POLICY = {
        ko: ['UT Austin은 단과대 단위로 선발하며, Cockrell 공학대학과 McCombs 경영대는 가을 학기만 편입을 받습니다. Cockrell은 특정 전공으로 선발하고, McCombs는 세부 전공이 아닌 unspecified business로 지원해 입학 후 세부 전공을 정합니다.',
             'Cockrell 필수 요건은 미적분(M 408L·408D·408M 동등 중 하나)과 대학물리 I·실험, 그리고 기술 과목 총 4과목입니다. 자연과학대학은 미적분 I과 1학년 수학·과학 6학점이 필요하고, Economics는 외부 편입 필수 과목이 공식적으로 없습니다. 편입 자격은 24 semester 학점입니다.'],
        en: ['UT Austin admits by college; Cockrell Engineering and McCombs Business admit transfers for fall only. Cockrell admits to a specific major, while McCombs applicants apply as unspecified business and choose a specific major after enrolling.',
             'Cockrell requires calculus (equivalent of M 408L, M 408D or M 408M), University Physics I with lab, and four technical courses in total. Natural Sciences requires Calculus I plus six credit hours of first-year mathematics and science; Economics publishes no required courses for external transfer. Transfer eligibility requires 24 semester hours.'],
        zh: ['UT Austin 按学院录取；Cockrell 工程学院与 McCombs 商学院仅秋季招收转学生。Cockrell 按具体专业录取，McCombs 申请者以 unspecified business 申请，入学后再选具体专业。',
             'Cockrell 要求微积分（M 408L、M 408D 或 M 408M 等同课程之一）、大学物理 I 及实验，并共修四门技术课。自然科学学院要求微积分 I 加一年级数学与科学 6 学分；Economics 没有官方公布的外部转学必修课。转学资格为 24 semester 学分。']
      };
      const PURDUE_POLICY = {
        ko: ['Purdue는 전공별 최소 GPA와 필수 과목을 공식 전공 페이지에 공개합니다. 공학 전공은 최소 GPA 3.0, 지원 전 24학점 완료, 미적분 I·II와 미적분 기반 화학·물리 등 필수 과목을 지원 시점에 마쳐야 하며 수강 중인 과목은 인정되지 않습니다.',
             'Computer Science, Data Science, Nursing은 현재 외부 편입생을 받지 않습니다. Mechanical Engineering과 Aeronautical & Astronautical Engineering은 articulation pathway와 Purdue 지역캠퍼스 편입만 허용됩니다. Daniels 경영대 전공은 최소 GPA 3.0과 대학 미적분 B 이상이 필요하고 pre-major로 입학합니다.'],
        en: ['Purdue publishes minimum GPA and required courses by major on its official major pages. Engineering majors require a 3.0 minimum GPA, 24 credits completed before applying, and required courses including Calculus I and II and calculus-based chemistry and physics completed at application; in-progress courses do not count.',
             'Computer Science, Data Science, and Nursing are currently closed to external transfer students. Mechanical Engineering and Aeronautical & Astronautical Engineering are open only to articulation pathway and Purdue regional campus transfers. Daniels School of Business majors require a 3.0 GPA and a B or better in college calculus, entering as pre-majors.'],
        zh: ['Purdue 在官方专业页面公布各专业的最低 GPA 与必修课。工程专业要求最低 GPA 3.0、申请前修完 24 学分，且包括微积分 I·II 与微积分基础化学·物理在内的必修课须在申请时已修完，在修课程不计。',
             'Computer Science、Data Science 与 Nursing 目前不接收外部转学生。Mechanical Engineering 与 Aeronautical & Astronautical Engineering 仅对 articulation pathway 与 Purdue 地区校区转学生开放。Daniels 商学院专业要求 GPA 3.0 与大学微积分 B 以上，以 pre-major 入学。']
      };

      const CORNELL_POLICY = {
        ko: ['Cornell은 단과대 단위로 선발합니다. Engineering은 기본 4과목(미적분 2과목, 미적분 기반 물리·화학 각 실험 포함)을 이수 완료했거나 수강 중이어야 지원서가 심사되며, 전공별 추가 과목은 2학년 지위에 필요한 과목의 근사치로 공개됩니다.', 'CALS는 전공을 직접 지정해 지원하고 최소 GPA 3.0(Biological Sciences 3.5)입니다. Arts and Sciences는 전공별 필수 과목과 최소 GPA를 공개하지 않으며, 3학년 편입은 희망 전공 선수과목 이수가 필요합니다. 이 페이지의 검증 전공은 공식 요건이 공개된 전공만 포함합니다.'],
        en: ['Cornell admits by college. Engineering applications are reviewed only when the four basic courses (two calculus courses, calculus-based physics and chemistry with labs) are completed or in progress; additional major courses are published as an approximation for sophomore standing.', 'CALS applicants apply directly to a major with a 3.0 minimum GPA (3.5 for Biological Sciences). Arts and Sciences publishes no major-specific required courses or minimum GPA, and junior-entry transfers must have fulfilled the prerequisite coursework for the intended major. Verified majors on this page are only those with published official requirements.'],
        zh: ['Cornell 按学院录取。Engineering 申请者须已修完或在修四门基础课（两门微积分、微积分基础物理与化学含实验），申请才会被审阅；各专业额外课程以二年级学业进度所需课程的近似清单形式公布。', 'CALS 申请者直接申请专业，最低 GPA 3.0（Biological Sciences 3.5）。Arts and Sciences 不公布各专业必修课与最低 GPA，三年级转入者须已修完目标专业的先修课。本页已核实专业仅包括官方要求已公布的专业。']
      };
      const NYU_POLICY = {
        ko: ['NYU는 단과대·프로그램 단위로 심사합니다. Stern은 가을 입학만 가능하고 Finance·Accounting·Marketing 등은 BS in Business의 concentration이며, 2학년 편입은 미적분 1학기와 작문 1학기, 3학년 편입은 통계·재무회계·미시경제가 추가로 필요합니다.', 'Meyers Nursing은 편입 입학 필수 선수과목이 없다고 공식 명시합니다. CAS와 Tandon은 전공별 필수 선수과목을 공개하지 않아 이 페이지의 검증 전공에 포함하지 않았습니다.'],
        en: ['NYU reviews transfer applicants by school and program. Stern admits for fall only; Finance, Accounting, Marketing and similar fields are concentrations within the BS in Business. Sophomore entry expects one semester of calculus and one of writing, and junior entry adds statistics, financial accounting and microeconomics.', 'Meyers Nursing states that no prerequisite courses are required for transfer admission. CAS and Tandon publish no major-specific required prerequisites, so their majors are not included in the verified list on this page.'],
        zh: ['NYU 按学院与项目审阅转学申请。Stern 仅秋季入学，Finance、Accounting、Marketing 等是 BS in Business 的 concentration；二年级转入需一学期微积分与一学期写作，三年级转入另需统计、财务会计与微观经济学。', 'Meyers Nursing 官方说明转学录取没有必需的先修课。CAS 与 Tandon 不公布各专业必修先修课，因此其专业未列入本页已核实清单。']
      };

      const UNC_POLICY = {
        ko: ['UNC-Chapel Hill 편입은 가을 학기만 가능하며, 대부분의 학생은 College of Arts and Sciences에서 시작해 2학년 말까지 전공을 선언합니다. Computer Science, Data Science, Biomedical Engineering, Kenan-Flagler Business Administration, Nursing, Applied Sciences처럼 별도 신청과 선수과목 게이트가 공개된 프로그램만 이 페이지의 검증 전공에 포함했습니다.', 'Kenan-Flagler는 3학년(60학점 이상) 편입만 직접 선발하고 선수과목은 첫 학기 전까지 대부분 이수하기를 기대합니다. Biomedical Engineering은 UNC와 NC State 공동 프로그램으로 학교별 정원이 있으며, 자격 과목 이수가 합격을 보장하지 않습니다.'],
        en: ['UNC-Chapel Hill admits transfer students for the fall term only, and most students begin in the College of Arts and Sciences and declare a major by the end of the second year. Only programs with a separate application and published prerequisite gates, such as Computer Science, Data Science, Biomedical Engineering, Kenan-Flagler Business Administration, Nursing, and Applied Sciences, are included in the verified majors on this page.', 'Kenan-Flagler admits junior transfers with at least 60 credits directly and expects most business prerequisites to be completed before the first semester. Biomedical Engineering is a joint UNC and NC State program with a per-school capacity, and completing the eligibility courses does not guarantee admission.'],
        zh: ['UNC-Chapel Hill 仅秋季学期接收转学生，多数学生从 College of Arts and Sciences 开始，并在二年级结束前申报专业。本页已核实专业仅包括有单独申请与已公布先修课门槛的项目，如 Computer Science、Data Science、Biomedical Engineering、Kenan-Flagler Business Administration、Nursing 与 Applied Sciences。', 'Kenan-Flagler 仅直接录取三年级（60 学分以上）转学生，并期望在第一学期前修完大部分商科先修课。Biomedical Engineering 是 UNC 与 NC State 的联合项目，各校有名额限制，修完资格课程并不保证录取。']
      };
      const UWMADISON_POLICY = {
        ko: ['UW-Madison 편입 입학 요건은 전공과 관계없이 공통이며, 최소 GPA는 공개되어 있지 않고 편입 가능 학점 24학점 이상이 필요합니다. Letters & Science 학생은 전원 전공 미정으로 입학해 이후 전공을 선언하며, 전공별 선언 과목과 GPA 조건이 공식 안내에 공개되어 있습니다.', 'Wisconsin School of Business 직접 편입은 Wisconsin 공립기관 출신 가을 편입생만 가능하고, 그 외 학생은 입학 후 pre-business 경쟁 선발을 거칩니다. Nursing은 Pre-Nursing으로 입학한 뒤 Traditional BSN에 별도로 선발됩니다. College of Engineering 전공은 필수 과목 목록이 아닌 준비 가이드라인만 공개되어 검증 전공에 포함하지 않았습니다.'],
        en: ['UW-Madison transfer admission requirements are the same regardless of major, with no published minimum GPA and at least 24 transferable credits required. Letters & Science students all enter undeclared and declare a major later, and the declaration courses and GPA conditions for each major are published in the official guide.', 'Direct transfer to the Wisconsin School of Business is open only to fall transfers from Wisconsin public institutions; other students compete in the pre-business application after enrolling. Nursing students enter as Pre-Nursing and are separately selected for the Traditional BSN. College of Engineering majors publish preparation guidelines rather than required-course lists, so they are not included in the verified majors.'],
        zh: ['UW-Madison 转学录取要求与专业无关，官方未公布最低 GPA，需至少 24 个可转学分。Letters & Science 学生全部以未申报专业状态入学，之后再申报专业，各专业的申报课程与 GPA 条件均在官方指南中公布。', 'Wisconsin School of Business 的直接转学仅对来自 Wisconsin 公立院校的秋季转学生开放，其他学生入学后需参加 pre-business 竞争选拔。Nursing 学生以 Pre-Nursing 身份入学，之后单独选拔进入 Traditional BSN。College of Engineering 各专业仅公布准备指南而非必修课清单，因此未列入已核实专业。']
      };

      const OHIO_POLICY = {
        ko: ['Ohio State 편입은 대학 합격 후 단과대·전공별 등록 심사를 거칩니다. 문리대(Arts and Sciences) 전공은 pre-major·선발형으로 명시된 프로그램을 제외하고 직접 등록이 공식 안내되어 있어, 이 페이지의 문리대 전공에는 별도 필수 선수과목 목록이 없습니다.', 'College of Engineering 등록 게이트는 편입 가능 학점 30학점 이상, 미적분 1과목, GPA 3.0 이상입니다. Aerospace, Biomedical, Computer Science and Engineering, Mechanical은 정원 제한 전공이라 지원서에 선택해야 하고 입학 후 전과할 수 없습니다. Fisher Business는 미적분·영작문 C 이상, 26학점, GPA 3.10이 직접 등록 기준입니다.'],
        en: ['Ohio State transfer students pass a college and major enrollment review after university admission. Arts and Sciences majors directly enroll unless the program is listed as pre-major or selective, so the Arts and Sciences majors on this page have no separate required prerequisite list.', 'The College of Engineering enrollment gate is at least 30 transferable hours including one calculus course with a GPA of 3.0 or higher. Aerospace, Biomedical, Computer Science and Engineering, and Mechanical Engineering are capacity-limited and must be selected on the application; students cannot switch into them after starting. Fisher Business direct enrollment requires calculus and English composition with a C or better, 26 hours, and a 3.10 GPA.'],
        zh: ['Ohio State 转学生需在大学录取后通过学院与专业的注册审核。Arts and Sciences 各专业除被列为 pre-major 或选拔型项目外均可直接注册，因此本页的文理专业没有单独的必修先修课清单。', 'College of Engineering 的注册门槛为至少 30 个可转学分、含一门微积分且 GPA 3.0 以上。Aerospace、Biomedical、Computer Science and Engineering 与 Mechanical 为名额限制专业，必须在申请时选择，入学后不能转入。Fisher Business 直接注册需微积分与英文写作 C 以上、26 学分与 GPA 3.10。']
      };
      const TEXASAM_POLICY = {
        ko: ['Texas A&M 편입은 전공별 Transfer Course Sheet 게이트형입니다. 대학 공통 최소는 GPA 2.5와 채점된 편입 가능 학점 24학점 이상이며, 전공별로 최소 GPA와 필수 과목이 더 높게 공개되어 있습니다. 이 페이지에는 공식 학과·입학처·카탈로그 페이지에서 게이트를 직접 확인한 전공만 검증 전공으로 포함했습니다.', 'Mays Business School은 lower-level Business(BUAD)로 신청해 희망 upper-level 전공을 에세이에 적는 구조이며 여름·가을 학기만 모집합니다. 최소 요건 충족이 합격을 보장하지 않습니다.'],
        en: ['Texas A&M transfer admission is gated by major-specific Transfer Course Sheets. The university-wide minimum is a 2.5 GPA on at least 24 graded transferable hours, and many majors publish higher minimum GPAs and required courses. Only majors whose gates were confirmed directly on official department, admissions, or catalog pages are included as verified on this page.', 'Mays Business School applicants apply to lower-level Business (BUAD) and name their intended upper-level major in the essay; Mays admits transfers for summer and fall only. Meeting minimum requirements does not guarantee admission.'],
        zh: ['Texas A&M 转学采用按专业的 Transfer Course Sheet 门槛制。大学统一最低要求为 GPA 2.5 与至少 24 个有成绩的可转学分，许多专业公布了更高的最低 GPA 与必修课。本页仅将已在官方学系·招生·目录页面直接确认门槛的专业列为已核实专业。', 'Mays Business School 申请者以 lower-level Business (BUAD) 申请，并在文书中写明希望进入的 upper-level 专业；Mays 仅夏季与秋季招收转学生。满足最低要求并不保证录取。']
      };

      const VT_POLICY = {
        ko: ['Virginia Tech 외부 편입은 General Engineering 경유가 아니라 신청한 전공으로 직접 선발됩니다. 전공별 기준은 입학처 Transfer Roadmap의 Required·Strongly Recommended·Recommended 3단계이며, Required 과목은 예외가 거의 없이 편입 전에 이수해야 경쟁력이 있습니다.', '대학 공통 최소 GPA는 없고 경쟁권은 누적 GPA 3.0 이상으로 공식 안내됩니다. 최소 요건 충족이 합격을 보장하지 않습니다.'],
        en: ['Virginia Tech external transfers are admitted directly into the major on the application, not through General Engineering. Major standards follow the Admissions Transfer Roadmaps in three levels, Required, Strongly Recommended, and Recommended; Required courses must be completed before transfer, with few to no exceptions, to be competitive.', 'There is no university-wide minimum GPA, and competitive applicants present a cumulative GPA of 3.0 or higher. Meeting minimum requirements does not guarantee admission.'],
        zh: ['Virginia Tech 外部转学生直接录取到申请的专业，而非经 General Engineering。专业标准依招生办 Transfer Roadmap 分为 Required、Strongly Recommended 与 Recommended 三级；Required 课程须在转学前修完，几乎没有例外，才具竞争力。', '大学没有统一最低 GPA，具竞争力的申请者累计 GPA 为 3.0 以上。满足最低要求并不保证录取。']
      };
      const PENNSTATE_POLICY = {
        ko: ['Penn State University Park 편입은 full-time 4학기 이상 이수와 최소 GPA 2.5가 필요하고, 입학 후 entrance-to-major 심사를 거쳐 전공에 진입합니다. 이 페이지의 공학 전공 과목은 입학 필수가 아니라 전공 진입 요건이라 권장 과목으로 표시했습니다.', 'Aerospace, Computer Engineering, Computer Science, Mechanical Engineering은 enrollment-controlled 전공이라 University Park로 직접 편입하는 경로가 사실상 없습니다. Smeal 경영 전공과 University Park Nursing은 외부 편입 경로가 없어 포함하지 않았습니다.'],
        en: ['Transfer to Penn State University Park requires at least four semesters of full-time college coursework and a minimum 2.5 GPA, and students then enter a major through entrance-to-major review. The engineering courses on this page are entrance requirements, not admission requirements, so they are shown as recommended.', 'Aerospace, Computer Engineering, Computer Science, and Mechanical Engineering are enrollment-controlled, so there is effectively no direct transfer route into them at University Park. Smeal business majors and University Park Nursing have no external transfer route and are not included.'],
        zh: ['转学至 Penn State University Park 需至少四个学期全日制大学课程与最低 GPA 2.5，入学后再经 entrance-to-major 审核进入专业。本页工程课程为专业进入要求而非录取要求，因此列为推荐课程。', 'Aerospace、Computer Engineering、Computer Science 与 Mechanical Engineering 为 enrollment-controlled 专业，实际上没有直接转入 University Park 的路径。Smeal 商科专业与 University Park Nursing 没有外部转学路径，故未列入。']
      };
      const ENGLISH_NOTE = {
        'ucla': { ko:'전공 준비 요건으로 인정 학점 English composition 2과목을 C 이상으로 이수해야 합니다. 시험 점수 기준은 공식 페이지에서 확인하세요.', en:'Major preparation requires two transferable English composition courses with a grade of C or better. Check the official page for test-score standards.', zh:'专业准备要求修完两门可转学分的 English composition 课程且成绩 C 以上。考试分数标准请查看官方页面。' },
        'uc-berkeley-362f972e': { ko:'7-course pattern을 이수하면 TOEFL/IELTS가 필요 없습니다. 이수하지 않은 경우 TOEFL iBT 90(신척도 4.5), IELTS 6.5, Duolingo English Test 115 기준이 적용됩니다.', en:'TOEFL/IELTS is not required if the 7-course pattern is completed. Otherwise TOEFL iBT 90 (4.5 on the new scale), IELTS 6.5, or Duolingo English Test 115 applies.', zh:'完成 7-course pattern 则无需 TOEFL/IELTS。未完成者适用 TOEFL iBT 90（新量表 4.5）、IELTS 6.5 或 Duolingo English Test 115。' },
        'uc-san-diego-bc540bcb': { ko:'UC 인정 English composition에서 B 이상을 받거나, TOEFL iBT 4.5(2026년 1월 이전 83), IELTS 7.0, Duolingo English Test 115 중 하나로 충족합니다.', en:'Satisfied by a B or better in UC-transferable English composition, or TOEFL iBT 4.5 (83 before January 2026), IELTS 7.0, or Duolingo English Test 115.', zh:'UC 可转 English composition 成绩 B 以上，或 TOEFL iBT 4.5（2026 年 1 月前为 83）、IELTS 7.0、Duolingo English Test 115 之一即可满足。' },
        'uc-irvine-a176fec7': { ko:'UC 인정 English composition 2과목을 C 이상으로 이수하거나, TOEFL iBT 4.5(2026년 1월 이전 80), IELTS 6.5, Duolingo English Test 115 중 하나로 충족합니다.', en:'Satisfied by two UC-transferable English composition courses with a C or better, or TOEFL iBT 4.5 (80 before January 2026), IELTS 6.5, or Duolingo English Test 115.', zh:'修完两门 UC 可转 English composition 且成绩 C 以上，或 TOEFL iBT 4.5（2026 年 1 月前为 80）、IELTS 6.5、Duolingo English Test 115 之一即可满足。' },
        'university-of-michigan-cc40378b': { ko:'공학대학은 English Composition 동등 과목, Ross와 School of Information은 First-Year Writing 이수를 요구합니다. 국제학생 영어 시험 기준은 공식 페이지에서 확인하세요.', en:'Engineering requires an English Composition equivalent; Ross and the School of Information require First-Year Writing. Check the official page for international English test standards.', zh:'工程学院要求英语写作等同课程，Ross 与信息学院要求 First-Year Writing。国际学生英语考试标准请查看官方页面。' },
        'georgia-tech-776cb90e': { ko:'모든 전공이 English Composition I·II 동등 과목(ENGL 1101/1102, 총 6 semester 학점)을 성적표로 확인합니다. TOEFL/IELTS 점수로는 이 요건을 대신할 수 없습니다.', en:'All majors require English Composition I and II equivalents (ENGL 1101/1102, 6 semester hours) on the transcript. TOEFL/IELTS scores do not satisfy this requirement.', zh:'所有专业都要求成绩单上有 English Composition I·II 等同课程（ENGL 1101/1102，共 6 学期学分）。TOEFL/IELTS 分数不能替代此要求。' },
        'university-of-virginia-uva-d1b41986': { ko:'영어 시험은 필수가 아니지만 강력히 권장되며, 공식 최소 점수는 없습니다. CAS·SEAS 이수 요건에는 영작문 전체 시퀀스가 포함됩니다.', en:'An English test is not required but is strongly recommended, and there is no official minimum score. College of Arts and Sciences and Engineering transfer requirements include the full English writing sequence.', zh:'英语考试不是必需的，但强烈建议提交，且没有官方最低分数。文理学院与工程学院的转学要求包括完整的英语写作序列。' },
        'columbia-university-fafc3474': { ko:'영어 기준은 TOEFL iBT 105(신척도 5.5), IELTS 7.5, Duolingo English Test 135입니다.', en:'The English standard is TOEFL iBT 105 (5.5 on the new scale), IELTS 7.5, or Duolingo English Test 135.', zh:'英语标准为 TOEFL iBT 105（新量表 5.5）、IELTS 7.5 或 Duolingo English Test 135。' },
        'uiuc-766d754c': { ko:'국제학생 영어 기준은 TOEFL iBT 100(신척도 5.0), IELTS 7.5, Duolingo English Test 130입니다. 추천서는 받지 않습니다.', en:'The international English standard is TOEFL iBT 100 (5.0 on the new scale), IELTS 7.5, or Duolingo English Test 130. Recommendation letters are not accepted.', zh:'国际学生英语标准为 TOEFL iBT 100（新量表 5.0）、IELTS 7.5 或 Duolingo English Test 130。不接受推荐信。' },
        'university-of-texas-at-austin-ed8d09cf': { ko:'국제학생 영어 기준은 TOEFL iBT 79, IELTS 6.5, Duolingo English Test 115입니다. 추천서는 Architecture만 필수이고 그 외에는 선택입니다.', en:'The international English standard is TOEFL iBT 79, IELTS 6.5, or Duolingo English Test 115. Recommendation letters are required only for Architecture and optional otherwise.', zh:'国际学生英语标准为 TOEFL iBT 79、IELTS 6.5 或 Duolingo English Test 115。推荐信仅 Architecture 必需，其他专业可选。' },
        'purdue-39671bc6': { ko:'국제학생 영어 기준은 TOEFL iBT 88(영역별 20 이상, 신척도 4.5·영역별 4.0 이상), IELTS 6.5(영역별 6.0 이상), Duolingo English Test 115(하위점수 110 이상)입니다.', en:'The international English standard is TOEFL iBT 88 with 20 or higher in each section (4.5 on the new scale, 4.0 per section), IELTS 6.5 with 6.0 in each section, or Duolingo English Test 115 with subscores of 110 or higher.', zh:'国际学生英语标准为 TOEFL iBT 88（各部分 20 以上，新量表 4.5、各部分 4.0 以上）、IELTS 6.5（各部分 6.0 以上）或 Duolingo English Test 115（子分数 110 以上）。' },
        'cornell-university-30aa90f4': { ko:'국제학생 영어 기준은 TOEFL iBT 100(신척도 5.0), IELTS 7.5, Duolingo English Test 130입니다. 교수 평가서 1부가 필요합니다.', en:'The international English standard is TOEFL iBT 100 (5.0 on the new scale), IELTS 7.5, or Duolingo English Test 130. One academic evaluation from a college instructor is required.', zh:'国际学生英语标准为 TOEFL iBT 100（新量表 5.0）、IELTS 7.5 或 Duolingo English Test 130。需一封大学教师学术评价。' },
        'new-york-university-4665a194': { ko:'영어 시험 최소 점수는 공식적으로 없으며, 경쟁력 있는 기준은 TOEFL iBT 100(신척도 5.0), IELTS 7.5, Duolingo English Test 135로 안내됩니다. 추천서 1부가 필요합니다.', en:'There is no official English test minimum; competitive scores are TOEFL iBT 100 (5.0 on the new scale), IELTS 7.5, or Duolingo English Test 135. One letter of recommendation is required.', zh:'英语考试没有官方最低分数；有竞争力的分数为 TOEFL iBT 100（新量表 5.0）、IELTS 7.5 或 Duolingo English Test 135。需一封推荐信。' },
        'unc-chapel-hill-d480815f': { ko:'영어 시험 최소 점수는 공식적으로 명시되어 있지 않으며, 강한 지원자 기준은 TOEFL iBT 100(신척도 5.0), IELTS 7.5, Duolingo English Test 130으로 안내됩니다. 추천서 1부가 필요합니다.', en:'No official English test minimum is stated; strong applicants typically present TOEFL iBT 100 (5.0 on the new scale), IELTS 7.5, or Duolingo English Test 130. One letter of recommendation is required.', zh:'官方未说明英语考试最低分数；有竞争力的申请者通常为 TOEFL iBT 100（新量表 5.0）、IELTS 7.5 或 Duolingo English Test 130。需一封推荐信。' },
        'uw-madison-951baa16': { ko:'국제학생 영어 기준은 TOEFL iBT 80(신척도 4.5), IELTS 6.5, Duolingo English Test 115입니다. 추천서 1부가 필요합니다.', en:'The international English standard is TOEFL iBT 80 (4.5 on the new scale), IELTS 6.5, or Duolingo English Test 115. One letter of recommendation is required.', zh:'国际学生英语标准为 TOEFL iBT 80（新量表 4.5）、IELTS 6.5 或 Duolingo English Test 115。需一封推荐信。' },
        'ohio-state-university-58aaadd5': { ko:'국제학생 영어 기준은 TOEFL iBT 79(신척도 4.0), IELTS 6.5, Duolingo English Test 120입니다. 일반 편입 추천서는 필요하지 않습니다.', en:'The international English standard is TOEFL iBT 79 (4.0 on the new scale), IELTS 6.5, or Duolingo English Test 120. Recommendation letters are not required for general transfer.', zh:'国际学生英语标准为 TOEFL iBT 79（新量表 4.0）、IELTS 6.5 或 Duolingo English Test 120。一般转学不需推荐信。' },
        'texas-a-m-6e734225': { ko:'국제학생 영어 기준은 TOEFL iBT 80(신척도 4.5), IELTS 6.0입니다. 추천서는 필요하지 않습니다.', en:'The international English standard is TOEFL iBT 80 (4.5 on the new scale) or IELTS 6.0. Recommendation letters are not required.', zh:'国际学生英语标准为 TOEFL iBT 80（新量表 4.5）或 IELTS 6.0。不需推荐信。' },
        'virginia-tech-d6de387d': { ko:'국제학생 영어 기준은 TOEFL iBT 80(신척도 4.5, 영역별 최소), IELTS 6.5, Duolingo English Test 115입니다. 추천서는 필요하지 않습니다.', en:'The international English standard is TOEFL iBT 80 (4.5 on the new scale, with section minimums), IELTS 6.5, or Duolingo English Test 115. Recommendation letters are not required.', zh:'国际学生英语标准为 TOEFL iBT 80（新量表 4.5，含各单项最低）、IELTS 6.5 或 Duolingo English Test 115。不需推荐信。' },
        'penn-state-f1c5c43f': { ko:'국제학생 영어 기준은 TOEFL iBT 80(신척도 4.5), IELTS 6.5, Duolingo English Test 120입니다. 추천서는 필요하지 않습니다.', en:'The international English standard is TOEFL iBT 80 (4.5 on the new scale), IELTS 6.5, or Duolingo English Test 120. Recommendation letters are not required.', zh:'国际学生英语标准为 TOEFL iBT 80（新量表 4.5）、IELTS 6.5 或 Duolingo English Test 120。不需推荐信。' },
        'university-of-washington-2fde0bf4': { ko:'국제학생 영어 기준은 TOEFL iBT 76(2026년 1월 21일부터 신척도 4.0), IELTS 6.0, Duolingo English Test 110입니다. 면제는 지정된 영어권 국가에서 초·중등 교육을 모두 마친 경우에만 적용됩니다. 여러 전공이 별도로 English Composition 이수를 요구합니다.', en:'The international English standard is TOEFL iBT 76 (4.0 on the new scale from January 21, 2026), IELTS 6.0, or Duolingo English Test 110. Exemption applies only if all primary and secondary education was completed in a listed English-speaking country. Several majors separately require English Composition coursework.', zh:'国际学生英语标准为 TOEFL iBT 76（2026 年 1 月 21 日起新量表 4.0）、IELTS 6.0 或 Duolingo English Test 110。仅当小学与中学教育全部在指定英语国家完成时才可豁免。多个专业还另行要求修完 English Composition 课程。' }
      };
      const policyBullets = island ? (isUC ? [...UC_POLICY[schoolLang], TAG_NOTE[schoolId][schoolLang]] : schoolId === 'university-of-michigan-cc40378b' ? MICH_POLICY[schoolLang] : isUW ? UW_POLICY[schoolLang] : schoolId === 'university-of-virginia-uva-d1b41986' ? UVA_POLICY[schoolLang] : schoolId === 'columbia-university-fafc3474' ? COLUMBIA_POLICY[schoolLang] : schoolId === 'uiuc-766d754c' ? UIUC_POLICY[schoolLang] : schoolId === 'university-of-texas-at-austin-ed8d09cf' ? UT_POLICY[schoolLang] : schoolId === 'purdue-39671bc6' ? PURDUE_POLICY[schoolLang] : schoolId === 'cornell-university-30aa90f4' ? CORNELL_POLICY[schoolLang] : schoolId === 'new-york-university-4665a194' ? NYU_POLICY[schoolLang] : schoolId === 'unc-chapel-hill-d480815f' ? UNC_POLICY[schoolLang] : schoolId === 'uw-madison-951baa16' ? UWMADISON_POLICY[schoolLang] : schoolId === 'ohio-state-university-58aaadd5' ? OHIO_POLICY[schoolLang] : schoolId === 'texas-a-m-6e734225' ? TEXASAM_POLICY[schoolLang] : schoolId === 'virginia-tech-d6de387d' ? VT_POLICY[schoolLang] : schoolId === 'penn-state-f1c5c43f' ? PENNSTATE_POLICY[schoolLang] : GT_POLICY[schoolLang]) : [];
      const englishNote = island && ENGLISH_NOTE[schoolId] ? ENGLISH_NOTE[schoolId][schoolLang] : null;
      const deadlineBullets = [];
      if (deadlineFall) deadlineBullets.push(SL.fall + ': ' + deadlineFall);
      const springLabel = isUW ? { ko:'기타 학기 마감', en:'Other quarter deadlines', zh:'其他学期截止日期' }[schoolLang] : SL.spring;
      if (deadlineSpring) deadlineBullets.push(springLabel + ': ' + deadlineSpring);
      if (fallOnly) deadlineBullets.push(SL.fallOnly);
      if (isUW && hasSource) {
        deadlineBullets.push({ ko:'학과별 마감이 별도로 있습니다. 공학 정원 제한 전공은 입학 학기에 따라 가을 입학 학과 마감 4월 5일 또는 봄 입학 학과 마감 1월 15일이며, Allen School 컴퓨터과학·컴퓨터공학 학과 마감도 4월 5일(가을)·1월 15일(봄)입니다. Foster 경영대는 가을·여름 4월 5일, 겨울 10월 5일입니다', en:'Department deadlines apply separately. Capacity-constrained engineering majors close April 5 for autumn entry or January 15 for spring entry, depending on the major; Allen School Computer Science and Computer Engineering use the same April 5 (autumn) and January 15 (spring) department deadlines. Foster School of Business closes April 5 for autumn/summer and October 5 for winter', zh:'各学系另有截止日期。容量受限的工程专业按入学学期秋季入学学系截止 4月5日或春季入学截止 1月15日；Allen School 计算机科学与计算机工程的学系截止同为 4月5日（秋季）·1月15日（春季）。Foster 商学院秋季·夏季截止 4月5日、冬季截止 10月5日' }[schoolLang]);
      }
      if (schoolId === 'georgia-tech-776cb90e' && hasSource) {
        deadlineBullets.push({ ko:'여름학기 지원 마감: 1월 15일 · 필수 과목 이수 마감(가을): 5월 30일', en:'Summer application deadline: January 15 · Course-requirement deadline (fall): May 30', zh:'夏季申请截止：1月15日 · 必修课完成截止（秋季）：5月30日' }[schoolLang]);
      }

      const faqItems = island ? [
        { q: { ko:'지역·거주 정책은 편입에 어떻게 적용되나요?', en:'How does regional and residency policy apply to transfer admission?', zh:'地区与居住政策如何适用于转学录取？' }[schoolLang],
          a: policyBullets.join(' ') },
        { q: { ko:'필수 과목은 어디서 확인하나요?', en:'Where do I check the required courses?', zh:'在哪里查看必修课要求？' }[schoolLang],
          a: isUC
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. CCC 과목의 인정 여부는 ASSIST.org 연계표가 기준이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. CCC course articulation follows ASSIST.org, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。CCC 课程认定以 ASSIST.org 衔接表为准，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'university-of-michigan-cc40378b'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Michigan 공학대학·Ross·School of Information의 편입 요건 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Michigan College of Engineering, Ross, and School of Information transfer requirement pages, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Michigan 工程学院、Ross 与信息学院的转学要求页面，最终认定由大学决定。' }[schoolLang]
            : isUW
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UW 입학처 전공 페이지(admit.washington.edu)와 각 학과 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the UW Admissions major pages (admit.washington.edu) and each department page, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UW 招生办专业页面（admit.washington.edu）与各学系页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'university-of-virginia-uva-d1b41986'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UVA 입학처의 Transfer Course Requirements 페이지이며, 선발은 전공이 아니라 단과대 단위입니다. 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standard is the UVA Admission Transfer Course Requirements page, and admission is by school, not by major. Final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UVA 招生办的 Transfer Course Requirements 页面，录取按学院而非专业。最终认定由大学决定。' }[schoolLang]
            : schoolId === 'columbia-university-fafc3474'
            ? { ko:'Columbia는 전공별 필수 과목이 없어 빠진 과목 목록 대신 단과대 단위 선발과 권장 과목을 확인합니다. 공식 기준은 Columbia 편입 안내 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Columbia has no major-specific required courses, so instead of a missing-course list you check school-level admission and the recommended courses. The official standard is the Columbia transfer page, and final recognition is decided by the university.', zh:'Columbia 没有按专业的必修课，因此不是查看缺少课程清单，而是确认按学院录取与推荐课程。官方标准为 Columbia 转学页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'uiuc-766d754c'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UIUC Transfer Handbook의 전공별 요건이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standard is the UIUC Transfer Handbook requirements by major, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UIUC Transfer Handbook 各专业要求，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'university-of-texas-at-austin-ed8d09cf'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UT Austin 입학처의 단과대·전공별 편입 요건 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standard is the UT Austin Admissions college and major transfer requirements page, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UT Austin 招生办的学院与专业转学要求页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'purdue-39671bc6'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Purdue 입학처 전공 페이지와 공학 편입 기준이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Purdue Admissions major pages and the Engineering Transfer Criteria, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Purdue 招生办专业页面与工程转学标准，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'cornell-university-30aa90f4'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Cornell Duffield Engineering 편입 요건과 CALS 전공 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Cornell Duffield Engineering transfer requirements and CALS major pages, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Cornell Duffield Engineering 转学要求与 CALS 专业页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'new-york-university-4665a194'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 NYU Stern 편입 안내와 Meyers Nursing 편입 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the NYU Stern transfer guidance and the Meyers Nursing transfer page, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 NYU Stern 转学指南与 Meyers Nursing 转学页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'unc-chapel-hill-d480815f'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UNC 입학처 편입 안내와 각 프로그램의 선수과목 페이지이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the UNC transfer admission guidance and each program prerequisite page, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UNC 转学录取指南与各项目先修课页面，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'uw-madison-951baa16'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 UW-Madison 편입 안내와 공식 전공 가이드의 선언 조건이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the UW-Madison transfer guidance and the declaration conditions in the official major guide, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 UW-Madison 转学指南与官方专业指南中的申报条件，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'ohio-state-university-58aaadd5'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Ohio State 편입 등록 기준과 각 단과대의 전공 등록 안내이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Ohio State transfer enrollment criteria and each college major enrollment guidance, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Ohio State 转学注册标准与各学院的专业注册指南，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'texas-a-m-6e734225'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Texas A&M 전공별 Transfer Course Sheet와 학과 편입 안내이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Texas A&M major Transfer Course Sheets and department transfer guidance, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Texas A&M 各专业 Transfer Course Sheet 与学系转学指南，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'virginia-tech-d6de387d'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Virginia Tech 입학처의 전공별 Transfer Roadmap이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Virginia Tech Admissions Transfer Roadmaps by major, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Virginia Tech 招生办各专业 Transfer Roadmap，最终认定由大学决定。' }[schoolLang]
            : schoolId === 'penn-state-f1c5c43f'
            ? { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Penn State 공학대학 entrance-to-major 표와 Undergraduate Bulletin이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standards are the Penn State College of Engineering entrance-to-major table and the Undergraduate Bulletin, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Penn State 工程学院 entrance-to-major 表与 Undergraduate Bulletin，最终认定由大学决定。' }[schoolLang]
            : { ko:'위 전공 표에서 전공별 진단으로 빠진 과목을 확인할 수 있습니다. 공식 기준은 Georgia Tech의 전공별 Course Requirements 표이며, 최종 인정은 대학이 결정합니다.', en:'Use the diagnosis link for each major in the table above to see missing courses. The official standard is Georgia Tech\'s Course Requirements by Major table, and final recognition is decided by the university.', zh:'可通过上方表格中各专业的诊断链接查看缺少的课程。官方标准为 Georgia Tech 各专业 Course Requirements 表，最终认定由大学决定。' }[schoolLang] },
        { q: { ko:'검증 완료 표시는 무슨 뜻인가요?', en:'What does the verified mark mean?', zh:'“已核实”标记是什么意思？' }[schoolLang],
          a: { ko:'공식 대학 페이지와 직접 대조한 전공 요건에만 표시하며, 출처 링크와 검증일(' + island.date + ')을 함께 보여드립니다. 합격 보장이 아니며, 요건은 바뀔 수 있어 지원 전 공식 확인이 필요합니다.', en:'It is shown only for major requirements checked directly against official university pages, with the source link and verification date (' + island.date + '). It is not an admission guarantee, and requirements can change, so confirm on the official page before applying.', zh:'仅标示已与大学官方页面直接核对的专业要求，并附来源链接与核实日期（' + island.date + '）。这不是录取保证，要求可能变化，申请前请在官方页面确认。' }[schoolLang] },
        ...(deadlineBullets.length ? [{ q: { ko:'지원 마감은 언제인가요?', en:'When are the application deadlines?', zh:'申请截止日期是什么时候？' }[schoolLang], a: deadlineBullets.join(' · ') + (schoolLang === 'zh' ? '。' : '. ') + SL.checkOfficial }] : [])
      ] : [];

      const islandLinks = [['ucla','UCLA'],['uc-berkeley-362f972e','UC Berkeley'],['uc-san-diego-bc540bcb','UC San Diego'],['uc-irvine-a176fec7','UC Irvine'],['georgia-tech-776cb90e','Georgia Tech'],['university-of-michigan-cc40378b','University of Michigan'],['university-of-washington-2fde0bf4','University of Washington'],['university-of-virginia-uva-d1b41986','University of Virginia'],['columbia-university-fafc3474','Columbia University'],['uiuc-766d754c','UIUC (University of Illinois Urbana-Champaign)'],['university-of-texas-at-austin-ed8d09cf','University of Texas at Austin'],['purdue-39671bc6','Purdue University'],['cornell-university-30aa90f4','Cornell University'],['new-york-university-4665a194','New York University'],['unc-chapel-hill-d480815f','UNC-Chapel Hill'],['uw-madison-951baa16','UW-Madison'],['ohio-state-university-58aaadd5','Ohio State University'],['texas-a-m-6e734225','Texas A&M University'],['virginia-tech-d6de387d','Virginia Tech'],['penn-state-f1c5c43f','Penn State University']]
        .filter(([id]) => id !== schoolId)
        .map(([id, name]) => `<a href="/schools/${id}${langSuffix}" style="color:#818cf8;">${name} ${SL.transferReq}</a>`).join(' · ');

      const statsCards = (hasSource && island) ? [
        schoolData.usNewsRank && schoolData.usNewsRank < 999 ? `<div class="stat-card"><div class="stat-label">${SL.rank}</div><div class="stat-value">#${escHtml(schoolData.usNewsRank)}</div></div>` : '',
        gpaText ? `<div class="stat-card"><div class="stat-label">${SL.gpa}</div><div class="stat-value">${escHtml(gpaText)}</div></div>` : '',
        schoolData.applicants ? `<div class="stat-card"><div class="stat-label">${SL.applicants}</div><div class="stat-value">${escHtml(Number(schoolData.applicants).toLocaleString())}${SL.unit}</div></div>` : '',
        schoolData.accepted ? `<div class="stat-card"><div class="stat-label">${SL.accepted}</div><div class="stat-value">${escHtml(Number(schoolData.accepted).toLocaleString())}${SL.unit}</div></div>` : ''
      ].join('') : '';

      const detailItems = (hasSource && island) ? [
        schoolData.rateOverall ? `<li><strong>${SL.overall}:</strong> ${escHtml(localizeDates(schoolData.rateOverall))}</li>` : '',
        deadlineFall ? `<li><strong>${SL.fall}:</strong> ${escHtml(deadlineFall)}</li>` : '',
        deadlineSpring ? `<li><strong>${springLabel}:</strong> ${escHtml(deadlineSpring)}</li>` : '',
        fallOnly ? `<li>${SL.fallOnly}</li>` : ''
      ].join('') : '';

      const majorRows = island ? island.majors.map(([name, source]) =>
        `<tr><td>${escHtml(name)}</td><td>${island.date}</td><td><a href="${diagHref(name)}" style="color:#818cf8;">${SL.diagLink}</a></td><td><a href="${escHtml(source)}" rel="noopener" style="color:#818cf8;">${SL.officialLink}</a></td></tr>`
      ).join('') : '';
      const uniqueSources = island ? [...new Set(island.majors.map(([, s]) => s))] : [];

      const islandSections = island ? `
    <h2 class="section-title">${SL.verifiedMajors} (${island.majors.length})</h2>
    <div class="table-wrap"><table class="major-table">
      <thead><tr><th>${SL.majorCol}</th><th>${SL.dateCol}</th><th>${SL.diagCol}</th><th>${SL.sourceCol}</th></tr></thead>
      <tbody>${majorRows}</tbody>
    </table></div>
    <h2 class="section-title">${SL.policyTitle}</h2>
    <div class="content-text"><ul>${policyBullets.map(b => `<li>${escHtml(b)}</li>`).join('')}</ul></div>
    <h2 class="section-title">${SL.englishTitle}</h2>
    <p class="content-text">${escHtml(englishNote)}</p>
    ${deadlineBullets.length ? `<h2 class="section-title">${SL.deadlineTitle}</h2>
    <div class="content-text"><ul>${deadlineBullets.map(b => `<li>${escHtml(b)}</li>`).join('')}</ul></div>` : ''}
    <h2 class="section-title">${SL.faqTitle}</h2>
    <div class="content-text">${faqItems.map(f => `<h3 class="faq-q">${escHtml(f.q)}</h3><p>${escHtml(f.a)}</p>`).join('')}</div>
    <h2 class="section-title">${SL.sourcesTitle}</h2>
    <div class="content-text"><ul>
      ${hasSource ? `<li>${escHtml(schoolData.source)}</li>` : ''}
      ${uniqueSources.map(s => `<li><a href="${escHtml(s)}" rel="noopener" style="color:#818cf8;">${escHtml(s)}</a></li>`).join('')}
      ${isUC ? `<li><a href="https://assist.org" rel="noopener" style="color:#818cf8;">ASSIST.org</a></li><li><a href="https://admission.universityofcalifornia.edu/admission-requirements/transfer-requirements/" rel="noopener" style="color:#818cf8;">UC Transfer Requirements</a></li>` : schoolId === 'university-of-michigan-cc40378b' ? `<li><a href="https://admissions.umich.edu/apply/transfer-applicants" rel="noopener" style="color:#818cf8;">Michigan Transfer Admission</a></li>` : isUW ? `<li><a href="https://admit.washington.edu/apply/transfer/" rel="noopener" style="color:#818cf8;">UW Transfer Admission</a></li>` : schoolId === 'university-of-virginia-uva-d1b41986' ? `<li><a href="https://admission.virginia.edu/transfer" rel="noopener" style="color:#818cf8;">UVA Transfer Admission</a></li>` : schoolId === 'columbia-university-fafc3474' ? `<li><a href="https://undergrad.admissions.columbia.edu/apply/transfer" rel="noopener" style="color:#818cf8;">Columbia Transfer Admission</a></li>` : schoolId === 'uiuc-766d754c' ? `<li><a href="https://transferhandbook.illinois.edu/" rel="noopener" style="color:#818cf8;">UIUC Transfer Handbook</a></li>` : schoolId === 'university-of-texas-at-austin-ed8d09cf' ? `<li><a href="https://admissions.utexas.edu/explore/colleges-degrees" rel="noopener" style="color:#818cf8;">UT Austin Colleges and Degrees</a></li>` : schoolId === 'purdue-39671bc6' ? `<li><a href="https://admissions.purdue.edu/" rel="noopener" style="color:#818cf8;">Purdue Admissions</a></li>` : schoolId === 'cornell-university-30aa90f4' ? `<li><a href="https://admissions.cornell.edu/apply/transfer-applicants" rel="noopener" style="color:#818cf8;">Cornell Transfer Applicants</a></li>` : schoolId === 'new-york-university-4665a194' ? `<li><a href="https://bulletins.nyu.edu/undergraduate/business/admissions" rel="noopener" style="color:#818cf8;">NYU Stern Admissions</a></li>` : schoolId === 'unc-chapel-hill-d480815f' ? `<li><a href="https://admissions.unc.edu/apply/types-of-applications/transfer/" rel="noopener" style="color:#818cf8;">UNC Transfer Admission</a></li>` : schoolId === 'uw-madison-951baa16' ? `<li><a href="https://admissions.wisc.edu/apply-as-a-transfer" rel="noopener" style="color:#818cf8;">UW-Madison Transfer Admission</a></li>` : schoolId === 'ohio-state-university-58aaadd5' ? `<li><a href="https://undergrad.osu.edu/apply/transfer/admission-criteria/enrollment-criteria" rel="noopener" style="color:#818cf8;">Ohio State Transfer Enrollment Criteria</a></li>` : schoolId === 'texas-a-m-6e734225' ? `<li><a href="https://admissions.tamu.edu/resources/future-students/transfer-students.html" rel="noopener" style="color:#818cf8;">Texas A&M Transfer Course Sheets</a></li>` : schoolId === 'virginia-tech-d6de387d' ? `<li><a href="https://www.vt.edu/admissions/transfer/requirements.html" rel="noopener" style="color:#818cf8;">Virginia Tech Transfer Requirements</a></li>` : schoolId === 'penn-state-f1c5c43f' ? `<li><a href="https://www.psu.edu/resources/transfer-students/eligibility" rel="noopener" style="color:#818cf8;">Penn State Transfer Eligibility</a></li>` : `<li><a href="https://admission.gatech.edu/transfer" rel="noopener" style="color:#818cf8;">Georgia Tech Transfer Admission</a></li>`}
    </ul><p>${SL.checkOfficial}</p></div>` : '';

      const unverifiedSections = island ? '' : `
    <h2 class="section-title">${SL.unverifiedTitle}</h2>
    <p class="content-text">${SL.unverifiedBody}</p>
    ${schoolLang === 'en' && schoolData.apPolicy ? `<h2 class="section-title">${SL.ap}</h2><p class="content-text">${escHtml(schoolData.apPolicy)}</p>` : ''}
    ${schoolLang === 'en' && schoolData.advisingNote ? `<h2 class="section-title">${SL.note}</h2><p class="content-text" style="white-space: pre-line;">${escHtml(schoolData.advisingNote)}</p>` : ''}`;

      const jsonLdGraph = [
        {"@type":"WebPage","name":schoolNameFormatted+" "+SL.title,"url":"https://transfercheck.vercel.app/schools/"+schoolId,"inLanguage":schoolLang,"isPartOf":{"@type":"WebSite","name":"TransferCheck","url":"https://transfercheck.vercel.app/"}},
        {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"TransferCheck","item":"https://transfercheck.vercel.app/"},{"@type":"ListItem","position":2,"name":schoolNameFormatted+" "+SL.title,"item":"https://transfercheck.vercel.app/schools/"+schoolId}]}
      ];
      if (island && faqItems.length) {
        jsonLdGraph.push({"@type":"FAQPage","mainEntity":faqItems.map(f => ({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))});
      }

      const htmlResponse = `<!DOCTYPE html>
<html lang="${schoolLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escHtml(schoolNameFormatted)} ${SL.title} | TransferCheck</title>
  <meta name="description" content="${escHtml(schoolNameFormatted)} ${SL.desc}">
  <meta name="robots" content="${island ? 'index, follow' : 'noindex, follow'}">
  <link rel="canonical" href="https://transfercheck.vercel.app/schools/${schoolId}${langSuffix}">
  <link rel="alternate" hreflang="ko" href="https://transfercheck.vercel.app/schools/${schoolId}">
  <link rel="alternate" hreflang="en" href="https://transfercheck.vercel.app/schools/${schoolId}?lang=en">
  <link rel="alternate" hreflang="zh" href="https://transfercheck.vercel.app/schools/${schoolId}?lang=zh">
  <link rel="alternate" hreflang="x-default" href="https://transfercheck.vercel.app/schools/${schoolId}">
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escHtml(schoolNameFormatted)} ${SL.title} | TransferCheck" />
  <meta property="og:description" content="${escHtml(schoolNameFormatted)} ${SL.desc}" />
  <meta property="og:image" content="https://transfercheck.vercel.app/preview.png" />
  <meta property="og:url" content="https://transfercheck.vercel.app/schools/${schoolId}" />
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escHtml(schoolNameFormatted)} ${SL.title} | TransferCheck">
  <meta name="twitter:description" content="${escHtml(schoolNameFormatted)} ${SL.desc}">
  <meta name="twitter:image" content="https://transfercheck.vercel.app/preview.png">
  <script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":jsonLdGraph})}</script>
  <link rel="stylesheet" href="../styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;700;800&display=swap" rel="stylesheet">
  <style>
    .school-seo-container { max-width: 800px; margin: 24px auto; padding: 32px; background: #1e1b4b; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); box-sizing: border-box; }
    .back-btn:hover { background: none; }
    .back-btn { display: inline-flex; align-items: center; gap: 8px; width: auto; height: auto; border: none; background: none; text-decoration: none; color: #818cf8; font-size: 15px; font-weight: 700; margin-bottom: 24px; }
    .school-title { font-size: clamp(24px, 4vw, 36px); font-weight: 900; color: #ffffff; margin-bottom: 20px; line-height: 1.3; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 32px; }
    .stat-card { padding: 16px; background: rgba(255,255,255,0.05); border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); }
    .stat-label { font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-value { font-size: 22px; font-weight: 800; color: #818cf8; margin-top: 6px; overflow-wrap: anywhere; }
    .section-title { font-size: 20px; font-weight: 800; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; margin-top: 32px; margin-bottom: 16px; }
    .content-text { font-size: 15px; line-height: 1.75; color: #cbd5e1; overflow-wrap: anywhere; }
    .content-text ul { padding-left: 20px; }
    .content-text li { margin-bottom: 8px; }
    .table-wrap { overflow-x: auto; }
    .major-table { width: 100%; border-collapse: collapse; font-size: 14.5px; color: #cbd5e1; }
    .major-table th, .major-table td { text-align: left; padding: 10px 8px; border-bottom: 1px solid rgba(255,255,255,0.08); vertical-align: top; }
    .major-table th { color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; }
    .faq-q { font-size: 16px; color: #ffffff; margin: 20px 0 6px; }
    .cta-box { margin-top: 48px; padding: 32px; background: linear-gradient(135deg, rgba(99,102,241,0.15), rgba(30,27,75,0.8)); border-radius: 16px; border: 1px solid rgba(129,140,248,0.3); text-align: center; }
    .cta-box h3 { font-size: 20px; color: #ffffff; margin-bottom: 12px; }
    .cta-box p { font-size: 14.5px; color: #94a3b8; line-height: 1.6; margin-bottom: 20px; }
    .cta-btn { display: inline-block; padding: 12px 28px; background: #4f46e5; color: #ffffff; text-decoration: none; font-weight: 800; border-radius: 8px; box-shadow: 0 4px 12px rgba(79,70,229,0.4); }
    @media (max-width: 480px) { .school-seo-container { padding: 20px 16px; } .cta-box { padding: 24px 16px; } }
  </style>
</head>
<body style="background: #0f0c29; color: #cbd5e1; font-family: 'Inter', 'Noto Sans KR', sans-serif; padding: 20px; margin: 0;">
  <div class="school-seo-container">
    <a href="/?lang=${schoolLang}" class="back-btn">${SL.back}</a>
    <h1 class="school-title">${escHtml(schoolNameFormatted)} ${SL.title}</h1>
    ${statsCards ? `<div class="stats-grid">${statsCards}</div>` : ''}
    ${detailItems ? `<h2 class="section-title">${SL.detail}</h2>
    <div class="content-text"><ul>${detailItems}</ul>
    <p style="font-size:13px;color:#94a3b8;">${SL.sourceLabel}: ${escHtml(schoolData.source)}</p></div>` : ''}
    ${islandSections}
    ${unverifiedSections}
    <h2 class="section-title">${SL.moreVerified}</h2>
    <p class="content-text">${islandLinks}</p>
    <div class="cta-box">
      <h3>${island ? SL.ctaTitle : SL.unverifiedTitle}</h3>
      <p>${island ? SL.ctaBody : SL.unverifiedBody}</p>
      <a href="${island ? diagHref(null) : "/?school=" + schoolId + "&utm_medium=seo#pricing"}" class="cta-btn">${island ? SL.ctaBtn : SL.alertBtn}</a>
    </div>
  </div>
</body>
</html>`;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(htmlResponse);
      return;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 대학교 정보를 찾을 수 없습니다.');
      return;
    }
  }

  const filePath = path.join(__dirname, safeUrl);

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 파일을 찾을 수 없습니다.');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 서버 내부 오류');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`To open main page: http://localhost:${PORT}/index.html`);
    console.log(`To open legal page: http://localhost:${PORT}/terms-privacy-pricing.html`);
  });
}
module.exports = server;

function sendEmailViaSmtp({ user, pass, to, subject, body }) {
  return new Promise((resolve, reject) => {
    const socket = tls.connect(465, 'smtp.gmail.com', {}, () => {
      // Connected successfully
    });

    let step = 0;
    const send = (data) => {
      socket.write(data + '\r\n');
    };

    socket.on('data', (data) => {
      const msg = data.toString();
      
      if (step === 0 && msg.startsWith('220')) {
        send('EHLO localhost');
        step = 1;
      } else if (step === 1 && msg.includes('250')) {
        send('AUTH LOGIN');
        step = 2;
      } else if (step === 2 && msg.startsWith('334')) {
        send(Buffer.from(user).toString('base64'));
        step = 3;
      } else if (step === 3 && msg.startsWith('334')) {
        send(Buffer.from(pass).toString('base64'));
        step = 4;
      } else if (step === 4 && msg.startsWith('235')) {
        send(`MAIL FROM:<${user}>`);
        step = 5;
      } else if (step === 5 && msg.startsWith('250')) {
        send(`RCPT TO:<${to}>`);
        step = 6;
      } else if (step === 6 && msg.startsWith('250')) {
        send('DATA');
        step = 7;
      } else if (step === 7 && msg.startsWith('354')) {
        const emailData = [
          `From: "TransferCheck Feedback" <${user}>`,
          `To: <${to}>`,
          `Subject: ${subject}`,
          'MIME-Version: 1.0',
          'Content-Type: text/plain; charset=utf-8',
          '',
          body,
          '.'
        ].join('\r\n');
        send(emailData);
        step = 8;
      } else if (step === 8 && msg.startsWith('250')) {
        send('QUIT');
        step = 9;
      } else if (step === 9 || msg.startsWith('221')) {
        socket.end();
        resolve(true);
      } else {
        if (msg.startsWith('5') || msg.startsWith('4')) {
          socket.end();
          reject(new Error(`SMTP Error: ${msg}`));
        }
      }
    });

    socket.on('error', (err) => {
      reject(err);
    });
  });
}
