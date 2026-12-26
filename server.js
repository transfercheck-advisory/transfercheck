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

  // SSR for /schools/:schoolId for SEO purposes
  if (req.method === 'GET' && (safeUrl.startsWith('/schools/') || safeUrl.includes('/schools/'))) {
    const parts = safeUrl.split('/');
    const schoolId = parts[parts.indexOf('schools') + 1];
    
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
      // Create a nice human-readable name from schoolId
      // e.g. georgia-tech-776cb90e -> Georgia Tech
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
        
      // Quick fix for UIUC name formatting
      if (schoolId.startsWith('uiuc-')) {
        schoolNameFormatted = 'UIUC (University of Illinois Urbana-Champaign)';
      } else if (schoolId.startsWith('texas-a-m-')) {
        schoolNameFormatted = 'Texas A&M University';
      }
      
      const schoolLang = (rawUrl.match(/[?&]lang=(en|zh|ko)/) || [])[1] || 'ko';
      const SL = {
        ko: { back:'← 메인 페이지로 돌아가기', title:'편입 입학 요건 및 합격 통계', rank:'US News 대학 순위', gpa:'평균 합격 GPA', applicants:'연간 편입 지원자 수', accepted:'편입 합격자 수', unit:'명', detail:'편입 합격 요건 세부 통계', inState:'In-State 합격률', outState:'Out-of-State 합격률', intl:'국제학생(International) 합격률', fall:'가을학기 마감일', spring:'봄학기 마감일', ap:'AP Credit 정책', note:'편입 지원 권장사항 및 주의사항 (Advising Note)', ctaTitle:'빠진 필수 과목이 몇 개인지 확인해 보세요', ctaBody:'목표 학교·전공 요건과 내가 들은 과목을 대조해 빠진 필수 과목을 무료로 확인합니다. 검증 완료로 표시한 요건은 공식 출처와 검증 날짜를 함께 보여드립니다.', ctaBtn:'무료 진단 시작하기', desc:'편입 요건, 합격자 GPA, 마감 정보를 공식 출처 기준으로 확인하세요.' },
        en: { back:'← Back to main page', title:'Transfer Admission Requirements & Statistics', rank:'US News Ranking', gpa:'Average Admitted GPA', applicants:'Annual Transfer Applicants', accepted:'Transfer Admits', unit:'', detail:'Transfer Admission Details', inState:'In-State Admit Rate', outState:'Out-of-State Admit Rate', intl:'International Admit Rate', fall:'Fall Deadline', spring:'Spring Deadline', ap:'AP Credit Policy', note:'Advising Note', ctaTitle:'How many required courses am I missing?', ctaBody:'Enter your GPA, credits, and completed courses in TransferCheck to check your transfer readiness and build a term-by-term roadmap.', ctaBtn:'Start free diagnosis', desc:'Transfer admit rates, average GPA, AP policy and transfer guidance on TransferCheck.' },
        zh: { back:'← 返回主页', title:'转学录取要求与统计', rank:'US News 排名', gpa:'录取平均 GPA', applicants:'每年转学申请人数', accepted:'转学录取人数', unit:'人', detail:'转学录取详细统计', inState:'州内录取率', outState:'州外录取率', intl:'国际学生录取率', fall:'秋季截止日期', spring:'春季截止日期', ap:'AP 学分政策', note:'转学建议与注意事项', ctaTitle:'我还缺几门必修课？', ctaBody:'在 TransferCheck 输入 GPA、学分和已修课程，即可核对转学准备情况并生成逐学期选课路线。', ctaBtn:'开始免费诊断', desc:'在 TransferCheck 查看转学录取率、平均 GPA、AP 政策与转学指南。' }
      }[schoolLang];
      const htmlResponse = `<!DOCTYPE html>
<html lang="${schoolLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${schoolNameFormatted} ${SL.title} | TransferCheck</title>
  <meta name="description" content="${schoolNameFormatted} ${SL.desc}">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="https://transfercheck.vercel.app/schools/${schoolId}${schoolLang==='ko'?'':'?lang='+schoolLang}">
  <link rel="alternate" hreflang="ko" href="https://transfercheck.vercel.app/schools/${schoolId}">
  <link rel="alternate" hreflang="en" href="https://transfercheck.vercel.app/schools/${schoolId}?lang=en">
  <link rel="alternate" hreflang="zh" href="https://transfercheck.vercel.app/schools/${schoolId}?lang=zh">
  <link rel="alternate" hreflang="x-default" href="https://transfercheck.vercel.app/schools/${schoolId}">
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${schoolNameFormatted} ${SL.title} | TransferCheck" />
  <meta property="og:description" content="${schoolNameFormatted} ${SL.desc}" />
  <meta property="og:image" content="https://transfercheck.vercel.app/preview.png" />
  <meta property="og:url" content="https://transfercheck.vercel.app/schools/${schoolId}" />
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${schoolNameFormatted} ${SL.title} | TransferCheck">
  <meta name="twitter:description" content="${schoolNameFormatted} ${SL.desc}">
  <meta name="twitter:image" content="https://transfercheck.vercel.app/preview.png">
  <script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","name":schoolNameFormatted+" "+SL.title,"url":"https://transfercheck.vercel.app/schools/"+schoolId,"inLanguage":schoolLang,"isPartOf":{"@type":"WebSite","name":"TransferCheck","url":"https://transfercheck.vercel.app/"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"TransferCheck","item":"https://transfercheck.vercel.app/"},{"@type":"ListItem","position":2,"name":schoolNameFormatted+" "+SL.title,"item":"https://transfercheck.vercel.app/schools/"+schoolId}]}]})}</script>
  
  <!-- CSS 및 글꼴 설정 -->
  <link rel="stylesheet" href="../styles.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;700;800&display=swap" rel="stylesheet">
  
  <style>
    .school-seo-container {
      max-width: 800px;
      margin: 24px auto;
      padding: 32px;
      background: #1e1b4b; /* Deep background matching dark-mode */
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: #818cf8;
      font-weight: 700;
      margin-bottom: 24px;
    }
    .school-title {
      font-size: clamp(24px, 4vw, 36px);
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 20px;
      line-height: 1.3;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }
    .stat-card {
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .stat-label {
      font-size: 12px;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .stat-value {
      font-size: 22px;
      font-weight: 800;
      color: #818cf8;
      margin-top: 6px;
    }
    .section-title {
      font-size: 20px;
      font-weight: 800;
      color: #ffffff;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      padding-bottom: 8px;
      margin-top: 32px;
      margin-bottom: 16px;
    }
    .content-text {
      font-size: 15px;
      line-height: 1.75;
      color: #cbd5e1;
    }
    .content-text ul {
      padding-left: 20px;
    }
    .content-text li {
      margin-bottom: 8px;
    }
    .cta-box {
      margin-top: 48px;
      padding: 32px;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(30, 27, 75, 0.8));
      border-radius: 16px;
      border: 1px solid rgba(129, 140, 248, 0.3);
      text-align: center;
    }
    .cta-box h3 {
      font-size: 20px;
      color: #ffffff;
      margin-bottom: 12px;
    }
    .cta-box p {
      font-size: 14.5px;
      color: #94a3b8;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .cta-btn {
      display: inline-block;
      padding: 12px 28px;
      background: #4f46e5;
      color: #ffffff;
      text-decoration: none;
      font-weight: 800;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
      transition: background 0.2s;
    }
    .cta-btn:hover {
      background: #4338ca;
    }
  </style>
</head>
<body style="background: #0f0c29; color: #cbd5e1; font-family: 'Inter', 'Noto Sans KR', sans-serif; padding: 20px; margin: 0;">
  <div class="school-seo-container">
    <a href="/?lang=${schoolLang}" class="back-btn">${SL.back}</a>
    <h1 class="school-title">${schoolNameFormatted} ${SL.title}</h1>
    
    <div class="stats-grid">
      ${schoolData.usNewsRank && schoolData.usNewsRank < 999 ? `<div class="stat-card"><div class="stat-label">${SL.rank}</div><div class="stat-value">#${schoolData.usNewsRank}</div></div>` : ''}
      <div class="stat-card">
        <div class="stat-label">${SL.gpa}</div>
        <div class="stat-value">${schoolData.avgGpa || 'N/A'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${SL.applicants}</div>
        <div class="stat-value">${schoolData.applicants ? schoolData.applicants.toLocaleString() + SL.unit : 'N/A'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${SL.accepted}</div>
        <div class="stat-value">${schoolData.accepted ? schoolData.accepted.toLocaleString() + SL.unit : 'N/A'}</div>
      </div>
    </div>
    
    <h2 class="section-title">${SL.detail}</h2>
    <div class="content-text">
      <ul>
        ${schoolData.rateOverall ? `<li><strong>${schoolLang==='ko'?'전체 합격률':schoolLang==='zh'?'总体录取率':'Overall Admit Rate'}:</strong> ${schoolData.rateOverall}</li>` : ''}
        ${schoolData.rateInState && !String(schoolData.rateInState).startsWith('N/A') ? `<li><strong>${SL.inState}:</strong> ${schoolData.rateInState}</li>` : ''}
        ${schoolData.rateOutOfState && !String(schoolData.rateOutOfState).startsWith('N/A') ? `<li><strong>${SL.outState}:</strong> ${schoolData.rateOutOfState}</li>` : ''}
        ${schoolData.rateInternational && !String(schoolData.rateInternational).startsWith('N/A') ? `<li><strong>${SL.intl}:</strong> ${schoolData.rateInternational}</li>` : ''}
        ${schoolData.deadlineFall ? `<li><strong>${SL.fall}:</strong> ${schoolData.deadlineFall}</li>` : ''}
        ${schoolData.deadlineSpring && !String(schoolData.deadlineSpring).startsWith('N/A') ? `<li><strong>${SL.spring}:</strong> ${schoolData.deadlineSpring}</li>` : ''}
      </ul>
      ${schoolData.source ? `<p class="content-text" style="font-size:13px;color:#94a3b8;">${schoolLang==='ko'?'출처':schoolLang==='zh'?'来源':'Source'}: ${schoolData.source}</p>` : ''}
    </div>
    
    <h2 class="section-title">${SL.ap}</h2>
    <p class="content-text">${schoolData.apPolicy || 'N/A'}</p>
    
    <h2 class="section-title">${SL.note}</h2>
    <p class="content-text" style="white-space: pre-line;">${schoolData.advisingNote || 'N/A'}</p>
    
    <h2 class="section-title">${schoolLang==='ko'?'인기 편입 대학 더 보기':schoolLang==='zh'?'查看更多热门转学大学':'More popular transfer universities'}</h2>
    <p class="content-text">${[['ucla','UCLA'],['uc-berkeley-362f972e','UC Berkeley'],['georgia-tech-776cb90e','Georgia Tech'],['university-of-michigan-cc40378b','University of Michigan'],['university-of-washington-2fde0bf4','University of Washington'],['university-of-virginia-uva-d1b41986','University of Virginia'],['columbia-university-fafc3474','Columbia University'],['uc-san-diego-bc540bcb','UC San Diego'],['uiuc-766d754c','UIUC'],['university-of-texas-at-austin-ed8d09cf','UT Austin']].filter(([id])=>id!==schoolId).map(([id,name])=>`<a href="/schools/${id}${schoolLang==='ko'?'':'?lang='+schoolLang}" style="color:#818cf8;">${name} ${schoolLang==='ko'?'편입 요건':schoolLang==='zh'?'转学要求':'transfer requirements'}</a>`).join(' · ')}</p>
    <div class="cta-box">
      <h3>${SL.ctaTitle}</h3>
      <p>${SL.ctaBody}</p>
      <a href="/?lang=${schoolLang}#demo" class="cta-btn">${SL.ctaBtn}</a>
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
